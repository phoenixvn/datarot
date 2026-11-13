#!/usr/bin/env node
/**
 * Builds src/data/sky/catalog.json from d3-celestial's data (BSD-3-Clause, © Olaf Frohn):
 * stars to magnitude 6 (sorted brightest first), named bright stars, 88 constellations with stick figures.
 * d3-celestial stores right ascension as a longitude in (−180, 180]; we store RA in 0..360°.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const src = (f) => JSON.parse(readFileSync(`${root}node_modules/d3-celestial/data/${f}`, 'utf8'));
const ra = (lon) => Math.round((((lon % 360) + 360) % 360) * 1000) / 1000;
const r3 = (v) => Math.round(v * 1000) / 1000;

const VI = {
  And: 'Tiên Nữ', Ant: 'Tức Đồng', Aps: 'Thiên Yến', Aqr: 'Bảo Bình', Aql: 'Thiên Ưng', Ara: 'Thiên Đàn', Ari: 'Bạch Dương',
  Aur: 'Ngự Phu', Boo: 'Mục Phu', Cae: 'Điêu Cụ', Cam: 'Lộc Báo', Cnc: 'Cự Giải', CVn: 'Lạp Khuyển', CMa: 'Đại Khuyển',
  CMi: 'Tiểu Khuyển', Cap: 'Ma Kết', Car: 'Thuyền Để', Cas: 'Tiên Hậu', Cen: 'Bán Nhân Mã', Cep: 'Tiên Vương', Cet: 'Kình Ngư',
  Cha: 'Yển Diên', Cir: 'Viên Quy', Col: 'Thiên Cáp', Com: 'Hậu Phát', CrA: 'Nam Miện', CrB: 'Bắc Miện', Crv: 'Ô Nha',
  Crt: 'Cự Tước', Cru: 'Nam Thập Tự', Cyg: 'Thiên Nga', Del: 'Hải Đồn', Dor: 'Kiếm Ngư', Dra: 'Thiên Long', Equ: 'Tiểu Mã',
  Eri: 'Ba Giang', For: 'Thiên Lô', Gem: 'Song Tử', Gru: 'Thiên Hạc', Her: 'Vũ Tiên', Hor: 'Thời Chung', Hya: 'Trường Xà',
  Hyi: 'Thủy Xà', Ind: 'Ấn Đệ An', Lac: 'Hiết Hổ', Leo: 'Sư Tử', LMi: 'Tiểu Sư', Lep: 'Thiên Thố', Lib: 'Thiên Bình',
  Lup: 'Sài Lang', Lyn: 'Thiên Miêu', Lyr: 'Thiên Cầm', Men: 'Sơn Án', Mic: 'Hiển Vi Kính', Mon: 'Kỳ Lân', Mus: 'Thương Dăng',
  Nor: 'Củ Xích', Oct: 'Nam Cực', Oph: 'Xà Phu', Ori: 'Lạp Hộ', Pav: 'Khổng Tước', Peg: 'Phi Mã', Per: 'Anh Tiên',
  Phe: 'Phượng Hoàng', Pic: 'Hội Giá', Psc: 'Song Ngư', PsA: 'Nam Ngư', Pup: 'Thuyền Vĩ', Pyx: 'La Bàn', Ret: 'Võng Cổ',
  Sge: 'Thiên Tiễn', Sgr: 'Nhân Mã', Sco: 'Bọ Cạp', Scl: 'Ngọc Phu', Sct: 'Thuẫn Bài', Ser: 'Cự Xà', Sex: 'Lục Phân Nghi',
  Tau: 'Kim Ngưu', Tel: 'Viễn Vọng Kính', Tri: 'Tam Giác', TrA: 'Nam Tam Giác', Tuc: 'Đỗ Quyên', UMa: 'Đại Hùng',
  UMi: 'Tiểu Hùng', Vel: 'Thuyền Phàm', Vir: 'Xử Nữ', Vol: 'Phi Ngư', Vul: 'Hồ Ly',
};
const STAR_VI = { Sirius: 'Thiên Lang', Vega: 'Chức Nữ', Altair: 'Ngưu Lang', Polaris: 'Sao Bắc Cực', Canopus: 'Lão Nhân', Arcturus: 'Đại Giác' };
const ZODIAC = new Set(['Ari', 'Tau', 'Gem', 'Cnc', 'Leo', 'Vir', 'Lib', 'Sco', 'Sgr', 'Cap', 'Aqr', 'Psc']);

const names = src('starnames.json');
const stars = src('stars.6.json').features
  .map((f) => ({ id: f.id, ra: ra(f.geometry.coordinates[0]), dec: r3(f.geometry.coordinates[1]), mag: f.properties.mag, bv: Number(f.properties.bv) || 0.6 }))
  .sort((a, b) => a.mag - b.mag);

const named = [];
stars.forEach((s, i) => {
  const n = names[s.id];
  if (n?.name && s.mag <= 2.6) named.push({ i, name: n.name, vi: STAR_VI[n.name] ?? n.name, con: n.c });
});

const lines = Object.fromEntries(src('constellations.lines.json').features.map((f) => [f.id, f.geometry.coordinates]));
const constellations = src('constellations.json').features
  .filter((f) => f.id !== 'Ser2')
  .map((f) => {
    const abbr = f.id === 'Ser1' ? 'Ser' : f.id;
    const segs = [];
    for (const key of abbr === 'Ser' ? ['Ser', 'Ser1', 'Ser2'] : [abbr]) {
      for (const strip of lines[key] ?? []) {
        for (let i = 0; i < strip.length - 1; i++) segs.push(ra(strip[i][0]), r3(strip[i][1]), ra(strip[i + 1][0]), r3(strip[i + 1][1]));
      }
    }
    return {
      abbr,
      la: f.properties.la || f.properties.name,
      vi: VI[abbr] ?? f.properties.name,
      ra: ra(f.geometry.coordinates[0]),
      dec: r3(f.geometry.coordinates[1]),
      zodiac: ZODIAC.has(abbr),
      lines: segs,
    };
  });

const out = {
  source: 'd3-celestial (BSD-3-Clause, Olaf Frohn) — https://github.com/ofrohn/d3-celestial',
  stars: { ra: stars.map((s) => s.ra), dec: stars.map((s) => s.dec), mag: stars.map((s) => s.mag), bv: stars.map((s) => Math.round(s.bv * 100) / 100) },
  named,
  constellations,
};
mkdirSync(`${root}src/data/sky`, { recursive: true });
writeFileSync(`${root}src/data/sky/catalog.json`, JSON.stringify(out));
console.log(`stars ${stars.length}, named ${named.length}, constellations ${constellations.length}`);
