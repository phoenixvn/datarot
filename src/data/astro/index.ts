/** Accessors for authored astrology copy. Missing entries return '' (never throw) so the UI can skip them. */
import type { AspectType, Locale, PlanetId, PointId, SignId } from '@/core/types';
import aspectsEn from './aspects.en';
import aspectsVi from './aspects.vi';
import housesEn, { HOUSE_PROFILES as houseProfilesEn } from './houses.en';
import housesVi, { HOUSE_PROFILES as houseProfilesVi } from './houses.vi';
import { PLANET_IDS, getAspect } from './meta';
import coreEn from './placements-core.en';
import coreVi from './placements-core.vi';
import restEn from './placements-rest.en';
import restVi from './placements-rest.vi';
import profilesEn from './profiles.en';
import profilesVi from './profiles.vi';
import type { AspectTexts, HouseTexts, PlacementTexts, SignProfile } from './types';

export * from './meta';
export type * from './types';

const PROFILES: Record<Locale, Partial<Record<SignId, SignProfile>>> = { vi: profilesVi, en: profilesEn };
const PLACEMENTS: Record<Locale, PlacementTexts> = { vi: { ...coreVi, ...restVi }, en: { ...coreEn, ...restEn } };
const HOUSES: Record<Locale, HouseTexts> = { vi: housesVi, en: housesEn };
const HOUSE_PROFILES: Record<Locale, string[]> = { vi: houseProfilesVi, en: houseProfilesEn };
const ASPECTS: Record<Locale, AspectTexts> = { vi: aspectsVi, en: aspectsEn };

export function getSignProfile(sign: SignId, locale: Locale): SignProfile | null {
  return PROFILES[locale][sign] ?? null;
}

/** e.g. Moon in Scorpio */
export function getPlacementText(point: PointId, sign: SignId, locale: Locale): string {
  return PLACEMENTS[locale][point]?.[sign] ?? '';
}

/** e.g. Venus in the 7th house */
export function getHouseText(point: PointId, house: number, locale: Locale): string {
  return HOUSES[locale][point]?.[house] ?? '';
}

export function getHouseProfile(house: number, locale: Locale): string {
  return HOUSE_PROFILES[locale][house] ?? '';
}

/** Reading for an aspect between two planets (order-insensitive). '' when either point is not a planet. */
export function getAspectText(a: PointId, b: PointId, type: AspectType, locale: Locale): string {
  const ia = PLANET_IDS.indexOf(a as PlanetId);
  const ib = PLANET_IDS.indexOf(b as PlanetId);
  if (ia < 0 || ib < 0 || ia === ib) return '';
  const key = ia < ib ? `${a}-${b}` : `${b}-${a}`;
  return ASPECTS[locale][key]?.[getAspect(type).nature] ?? '';
}
