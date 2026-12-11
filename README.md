# CCF 2026 — MOC Remotion edit

Remotion project for the អគ្គនាយកដ្ឋានកបប (CCF) video, MOC Assembly 2026.
Remotion 4.0.549 · React 19 · TypeScript (strict) · 1920×1080 · 25 fps · 14:15 (21 378 frames).

Same architecture and MOC design system as the other department projects in `9_Remotion_From_All_Department`.

## Setup

1. `npm install`
2. The source footage is **not in Git** (6.8 GB). It must be at `public/footage/CCF_Version1.mp4`
   (path set in `src/config/video.ts`). Original file name: `អគ្គនាយកដ្ឋានកបប.mp4`.
   `public/footage/logo-sweep-loop.webm` (MOC logo + light sweep, 250 KB) is shared with the other projects.
3. `npm run dev` — Remotion Studio: main composition `CCF-Broll`, plus one review composition per scene in the **Scenes** folder.

## Scripts

| Command                                     | What it does                                                     |
| ------------------------------------------- | ---------------------------------------------------------------- |
| `npm run dev`                               | Remotion Studio                                                  |
| `npm run render`                            | Full video → `out/CCF_Final.mp4` (≈ 940 MB)                      |
| `npm run render:preview`                    | Half-size quick render → `out/CCF_Broll_Preview.mp4`             |
| `npm run stills -- S01-Intro CCF-Broll@500` | PNG stills → `renders/scenes/` (cleans its temp files when done) |
| `npm run check`                             | Typecheck + lint + formatting check                              |
| `npm run lint`                              | ESLint (Remotion rules)                                          |
| `npm run format`                            | Format every file with Prettier                                  |

## Project structure

```
public/footage/                source video (local only) + logo-sweep-loop.webm
src/
├─ index.ts, Root.tsx          entry point and composition registry
├─ config/video.ts             source video, fps, size, duration, default volume, logo position
├─ theme/                      tokens.ts (MOC colors, gradients, type, motion) · fonts.ts (Kantumruy Pro, Noto Sans Khmer)
├─ data/scenes.ts              ★ every on-screen graphic: text, timings + validation
├─ compositions/               CcfBroll (main) · ScenePreview (one scene with footage around it)
├─ scenes/                     SceneCard (background + graphic + transition) · SceneLayer
├─ transitions/                CardTransition: globe · wave · line · rise · slide · push · cut
├─ components/
│  ├─ cards/                   SectionTitle (add more cards / charts here)
│  └─ primitives/              BrandBackground, ColumnHeader, KhmerReveal, Rich (text markup), LogoSweep
└─ utils/                      timecode (tc / toTc) · khmer (Khmer digits)
scripts/render-stills.mjs      PNG stills from one bundle
docs/                          creative plan, scene map, review notes
out/  renders/                 render outputs (not in Git)
```

## Workflow

1. Put the approved script / SRT in `docs/`.
2. Add scenes to `src/data/scenes.ts` (see the example there). Times use `tc("HH:MM:SS,mmm")` or `tc("MM:SS.FF")`.
3. Review each card in Studio under **Scenes**, then `npm run check` and `npm run render`.

## Conventions

- All colors, sizes and motion come from `src/theme/tokens.ts` — never hard-code them in a component.
- Khmer text is revealed per line (`KhmerReveal`), never per character, so subscripts and vowels keep their shape.
- Deterministic only: use Remotion's `random(seed)`, never `Math.random()`.
- Scene ids are ASCII (`S01-Intro`) because they become composition ids.
