# E se diventassi il ragazzo più attraente della scuola… per 7 giorni? — Toon25D / Remotion

Italian dark-teen drama (11 min 28 s, 1080p30) built on the **Toon25D** style kit (2-D hand-inked characters inside real three.js sets).
This repo = the engine (unchanged art direction, v15 rules) + the episode:

| What | Where |
|---|---|
| Storyboard (transcript-locked beats) | `episodes/it-nico7.json` (built by `scripts/build-nico-storyboard.mjs`) |
| STT timing of the real narration | `episodes/it-nico7.transcript.tsv`, `episodes/it-nico7.words.tsv` |
| Production documents | `docs/episode/*.md` (67-shot storyboard, error-prevention bible) |
| New sets | `src/style/envs/italy9.tsx` — `liceo_aula`, `liceo_corridor`, `camera_nico`, `bagno_nico`, `casa_party` |
| Cast (identity-locked, before/after Nico) | `src/style/characterCanvas.ts` → `nicoBefore/After(+Phone)`, `sofia`, `leo`, `lorenzo`, `primoAnno`, teen extras |
| Phone UI inserts + phone-video frame | `src/style/PhoneInsert.tsx` |
| CI (check → stills → palette gate → 20-chunk render → stitch) | `.github/workflows/nico.yml` |

The narration audio is **private** and is not in this repo. It lives in a private repo, where it is muxed onto the muted render (`muted-run*` release asset).
All rendering happens on GitHub Actions; nothing here is rendered locally.
