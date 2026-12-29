/**
 * Civil time ↔ instant conversions for birth data.
 *
 * Offsets come from the platform's IANA time-zone database through `Intl.DateTimeFormat`, so historical rules
 * (war-time offsets, abolished DST, local mean time before standard time) are honoured without shipping tz data.
 * Everything here is pure and deterministic for a given platform tz database.
 */
import type { BirthData, Place } from '@/core/types';

export interface ZonedParts {
  year: number;
  /** 1..12 */
  month: number;
  day: number;
  /** 0..23 */
  hour: number;
  minute: number;
  second: number;
}

const MINUTE_MS = 60_000;
const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;

// Constructing a DateTimeFormat costs far more than using one, and charts convert many instants per zone.
const formatters = new Map<string, Intl.DateTimeFormat>();

function formatterFor(tz: string): Intl.DateTimeFormat {
  let f = formatters.get(tz);
  if (!f) {
    // Throws RangeError for an unknown zone — let it surface, a silently wrong offset would corrupt a chart.
    f = new Intl.DateTimeFormat('en-US-u-ca-gregory-nu-latn', {
      timeZone: tz,
      hourCycle: 'h23',
      era: 'short',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    });
    formatters.set(tz, f);
  }
  return f;
}

/** Proleptic-Gregorian civil fields → epoch ms, as if the fields were UTC (safe for years 0–99, unlike Date.UTC). */
function civilToMs(year: number, month: number, day: number, hour: number, minute: number, second: number): number {
  const d = new Date(0);
  d.setUTCFullYear(year, month - 1, day);
  d.setUTCHours(hour, minute, second, 0);
  return d.getTime();
}

function assertValid(utc: Date): number {
  const ms = utc.getTime();
  if (!Number.isFinite(ms)) throw new RangeError('Invalid Date');
  return ms;
}

/** Wall-clock fields of an instant in an IANA zone. */
export function utcToZonedParts(utc: Date, tz: string): ZonedParts {
  assertValid(utc);
  const out: ZonedParts = { year: 0, month: 0, day: 0, hour: 0, minute: 0, second: 0 };
  let bce = false;
  for (const part of formatterFor(tz).formatToParts(utc)) {
    switch (part.type) {
      case 'era':
        bce = part.value.startsWith('B');
        break;
      case 'year':
      case 'month':
      case 'day':
      case 'minute':
      case 'second':
        out[part.type] = Number(part.value);
        break;
      case 'hour':
        // Some engines print midnight as "24" even with an h23 cycle.
        out.hour = Number(part.value) % 24;
        break;
      default:
        break;
    }
  }
  if (bce) out.year = 1 - out.year; // astronomical year numbering: 1 BC = year 0
  return out;
}

function offsetMs(tz: string, ms: number): number {
  const p = utcToZonedParts(new Date(ms), tz);
  const wall = civilToMs(p.year, p.month, p.day, p.hour, p.minute, p.second);
  // Wall fields carry whole seconds; compare against the instant floored to the second.
  return wall - Math.floor(ms / 1000) * 1000;
}

/**
 * Minutes east of UTC for an IANA zone at an instant.
 * Usually an integer; fractional for pre-standard-time local mean time (e.g. 426.5 for Sài Gòn before 1911).
 */
export function tzOffsetMinutes(tz: string, utc: Date): number {
  return offsetMs(tz, assertValid(utc)) / MINUTE_MS;
}

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TIME_RE = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/;

/** `YYYY-MM-DD` + `HH:mm[:ss]` → epoch ms of those fields read as UTC. Throws RangeError on malformed input. */
function parseCivil(date: string, time: string): number {
  const dm = DATE_RE.exec(date.trim());
  if (!dm) throw new RangeError(`Invalid date "${date}" (expected YYYY-MM-DD)`);
  const tm = TIME_RE.exec(time.trim());
  if (!tm) throw new RangeError(`Invalid time "${time}" (expected HH:mm)`);
  const year = Number(dm[1]);
  const month = Number(dm[2]);
  const day = Number(dm[3]);
  const hour = Number(tm[1]);
  const minute = Number(tm[2]);
  const second = tm[3] === undefined ? 0 : Number(tm[3]);
  if (hour > 23 || minute > 59 || second > 59) throw new RangeError(`Invalid time "${time}"`);
  const ms = civilToMs(year, month, day, hour, minute, second);
  // Reject 31 February and friends instead of letting Date roll them into the next month.
  const check = new Date(ms);
  if (month < 1 || month > 12 || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) {
    throw new RangeError(`Invalid date "${date}"`);
  }
  return ms;
}

function localToInstantMs(local: number, tz: string): number {
  // The offsets in force a day either side bracket any single transition near `local`;
  // the two derived instants catch the rare zone with a second transition inside that window.
  const before = offsetMs(tz, local - DAY_MS);
  const after = offsetMs(tz, local + DAY_MS);
  const offsets = new Set([before, after]);
  offsets.add(offsetMs(tz, local - before));
  offsets.add(offsetMs(tz, local - after));

  let best = Infinity;
  for (const off of offsets) {
    const instant = local - off;
    if (offsetMs(tz, instant) === off && instant < best) best = instant; // overlap → the earlier instant
  }
  if (best !== Infinity) return best;
  // The wall time was skipped (DST gap): read it with the pre-transition offset,
  // which lands after the jump, later by exactly the size of the gap.
  return local - before;
}

/**
 * Local civil time in an IANA zone → instant.
 * A time inside a DST gap is shifted forward by the gap (02:30 → 03:30 on a spring-forward night);
 * a time inside a DST overlap resolves to the earlier of the two instants.
 */
export function zonedToUtc(date: string, time: string, tz: string): Date {
  return new Date(localToInstantMs(parseCivil(date, time), tz));
}

/**
 * IANA merges all of Vietnam into Asia/Ho_Chi_Minh, whose history is Sài Gòn's: UTC+8 from October 1954 to July 1955
 * and again from 1960 until 13 June 1975. The North (Hà Nội) kept UTC+7 throughout — tzdata records this only in its
 * `backzone` file as Asia/Hanoi, which browsers do not ship. Without this correction every northern birth in those
 * years would be computed one hour early, moving the Ascendant by about 15°.
 * Windows are instants, taken from tzdata's Asia/Hanoi and Asia/Ho_Chi_Minh entries.
 */
const NORTH_VIETNAM_UTC7: ReadonlyArray<readonly [number, number]> = [
  [Date.UTC(1954, 8, 30, 17), Date.UTC(1955, 5, 30, 17)],
  [Date.UTC(1959, 11, 31, 16), Date.UTC(1975, 5, 12, 17)],
];
/** The 17th parallel, the 1954–1975 demarcation line. */
const NORTH_VIETNAM_MIN_LAT = 17;

function northVietnamInstantMs(local: number, place: Place): number | null {
  if (place.tz !== 'Asia/Ho_Chi_Minh' && place.tz !== 'Asia/Saigon') return null;
  if (!(place.lat >= NORTH_VIETNAM_MIN_LAT)) return null;
  const instant = local - 7 * HOUR_MS;
  for (const [from, to] of NORTH_VIETNAM_UTC7) {
    if (instant >= from && instant < to) return instant;
  }
  return null;
}

export interface BirthInstant {
  utc: Date;
  /** False when the birth time is unknown and local noon was assumed. */
  timeKnown: boolean;
  /** UTC offset that was applied to the civil time, minutes east of UTC. */
  offsetMinutes: number;
}

/**
 * The instant of a birth. An unknown time (null or blank) is read as local noon, which keeps every planet
 * within half a day's motion of its true place; houses and angles must then be omitted by the caller.
 */
export function birthInstant(birth: BirthData): BirthInstant {
  const given = birth.time?.trim();
  const timeKnown = !!given;
  const local = parseCivil(birth.date, timeKnown ? given! : '12:00');
  const ms = northVietnamInstantMs(local, birth.place) ?? localToInstantMs(local, birth.place.tz);
  return { utc: new Date(ms), timeKnown, offsetMinutes: (local - ms) / MINUTE_MS };
}

/** Julian Day (UT) of an instant. */
export function julianDay(date: Date): number {
  return assertValid(date) / DAY_MS + 2440587.5;
}
