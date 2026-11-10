# DATAROT

A static single-page web app: 3D tarot (draw & spreads), astronomy-driven horoscope, natal chart ("bản đồ sao"),
live star map with AR, and fortune (xin xăm, crystal ball). Vietnamese first (`vi`), English second (`en`).

## Stack

- Vite 8 + TypeScript 7 (strict) + Preact 11 with `@preact/signals`. No other UI/animation/state libraries.
- three.js r187 **classic `WebGLRenderer`** for the whole scene (works in WebXR); a raw **WebGPU** compute layer for
  particles with a WebGL fallback. `astronomy-engine` for all ephemeris maths.
- No backend, no API keys, no network calls at runtime. Everything is computed or drawn on the device.

## Commands

- `npm run dev:ensure` — start (or reuse) THE shared dev server at http://127.0.0.1:5173. Never start another one.
- `npm run typecheck` · `npm test` (vitest) · `npm run build`
- `node scripts/shot.mjs <path> <out.png> [--mobile] [--wait ms] [--eval js] [--webgpu] …` — headless screenshot;
  prints console/page errors. Read the header of the script for all options. Look at the PNG you produce.
- Dev harness pages (dev server only): `/dev/stage.html?stage=<id>&q=high` (one 3D stage, no UI; exposes
  `window.engine`, `window.stage`), `/dev/cards.html?group=major&w=280` (card-art contact sheet).

## Layout

- `src/core/` — domain types (`types.ts`), seeded RNG, tween/easing/math helpers, global signals (`state.ts`), glyph paths.
- `src/engine/api.ts` — **contracts and world conventions for every 3D module. Read it before touching engine code.**
- `src/engine/` — `Engine.ts` (the only renderer + frame loop), `CameraRig.ts`, `boot.ts`, shared services
  (`sky/`, `cards/`, `fx/particles/`, `audio/`, `xr/`), procedural card art (`art/`), stages (`stages/<id>/`).
- `src/astro/` — astronomy/astrology computation (pure TS, unit-tested).
- `src/data/` — static content: tarot (`tarot/`), astrology copy (`astro/`), fortune (`fortune/`), sky catalogue (`sky/`).
- `src/features/` — feature logic that is neither rendering nor UI (reading synthesis, horoscope generator, …).
- `src/app/` — Preact UI: `App.tsx` shell, `routes.ts`, `screens/`, `components/`, `i18n/`, `styles/`.

## Rules

- **Units are meters, Y up; a card is 0.07 × 0.12 m.** See the conventions block at the top of `src/engine/api.ts`.
- One renderer, one loop. Stages implement `Stage` and live entirely under `stage.root`.
- Custom fragment shaders end with `#include <tonemapping_fragment>` and `#include <colorspace_fragment>`.
- Animate with `@/core/tween` (`tween`, `wait`, `Ease`, `damp`) driven by the engine clock — no `setTimeout`
  choreography, no extra animation library. Honour `ctx.reducedMotion`.
- Randomness that affects results goes through `@/core/rng` (seeded); `Math.random()` only for cosmetic noise.
- Dispose GPU resources you create (`dispose()` on geometries, materials, textures, render targets).
- Mobile first: must work at 390 × 844 touch and at 1440 × 900 mouse. Target 60 fps on a mid-range phone;
  respect `ctx.quality` (`low` | `medium` | `high`).
- Every user-facing string exists in **both** `vi` and `en`. Vietnamese must be natural, warm and correctly
  accented — never unaccented, never word-for-word translation. Use `defineStrings`/`makeT` (`src/app/i18n`) for UI
  strings and `L10n` objects for content.
- Tone of all readings: reflective and empowering; never fatalistic, never medical/legal/financial advice.
- No new npm dependencies without a strong reason. No `any` unless unavoidable (comment why). No stray `console.log`.
- Keep modules focused; comments explain *why*, not *what*.
