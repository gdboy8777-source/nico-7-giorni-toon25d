---
name: toon25d-video-reverse-engineering
description: Reverse-engineer a reference animated video into a Remotion project that mixes 2D inked characters with real 3D (three.js) sets, camera and lens, then author many new videos in that style. Use when asked to "recreate / make more videos in the style of <video>". Evidence-first, measured, whole-film.
---

# Skill — reverse-engineer a 2D-ink-in-3D animated explainer into Remotion (v2)

Read first: `docs/AUDIT_V2.md` (what the previous agent got wrong and why) and `docs/ANALYSIS.md` (full-film facts for the reference this kit was built from).

## 0. Iron rules (each one exists because an earlier run broke it)
1. **Watch the WHOLE film before concluding anything.** Run `scripts/analyze-video.sh`, then open *every* contact sheet. Sampling every 30 s is not watching. (F1)
2. **Every claim about look, timing or motion needs a number or a frame pair.** "Moody", "4–6 s shots", "orbit camera" are not evidence. (F2, F3, F6)
3. **Measure your own output**: `node scripts/palette.mjs out/stills/*.png` must land inside the targets in §5 before you move on. (F3, F9)
4. **Decide the tech from evidence on the environments, not from the characters.** (flat characters ≠ flat world)
5. **Rules before breadth.** Encode shot-length / framing / grade rules in the kit first; then add sets/props. Never hand-tune a 30 s demo and call it a skill. (F8)
6. **Stills first, video last.** 24 700 frames at ~3 s on 2 CPUs ≈ 20 h; final renders only in CI chunks or on a GPU. (F12)
7. Never commit the reference video/frames/audio. Keep them local and `.gitignore`d; commit numbers and your own renders.
8. Never paste secrets into files/commands that persist. Use a transient remote URL for pushes and tell the user to rotate the token.

## 1. Collect evidence (≈ 45 min)
```bash
bash scripts/analyze-video.sh ref.mp4 analysis      # cuts.csv, sheets/, thumbs/, report.md
bash scripts/extract-frames.sh ref.mp4 burst 770 8  # 0.5 s burst = parallax / acting test
```
Then **read all sheets** (sheet_NN starts at NN×120 s, 1 tile = 4 s, row-major) and write `docs/ANALYSIS.md` with:
| Question | How to tell |
|---|---|
| Is the world 3-D? | vanishing points change during a move; foreground slides faster than background (burst frames) |
| Camera vocabulary | burst frames: *how much* does framing change in 4 s? (the reference: mostly slow push-ins, not orbits) |
| Characters 2-D? rig or sprite? | outline wobble between frames = redrawn "on twos"; limbs bend/rigid; head turns by feature shift |
| Proportions | head height ÷ figure height; outline width ÷ head width (reference ≈ 3.5 %) |
| Lens | bokeh discs? rack focus? how much of the frame is blurred at the foreground? |
| Light / grade | `report.md` mean RGB/V/S + p10/p90; per-set colour key; bloom sources |
| Shot grammar | median shot length, cuts/min, framing mix (close / OTS / wide / insert) — from `cuts.csv`, tallied from sheets |
| UI / type | font, weight, outline, anchoring (screen vs tracked vs in-world), animation (dust-dissolve, pop) |
| Inventory | list *all* sets, props, recurring cast, insert types (see ANALYSIS §4 for the format) |
| Audio | silent-gap count, loudness; STT transcript if available (`whisper`), so the cut can follow the words |

## 2. Stack (this repo's kernel)
`Stage.tsx` one shot · `Actor.tsx` + `characterCanvas.ts` 2-D ink rig billboarded in 3-D · `envs/index.tsx` sets · `Post.tsx` DOF/bloom/whip/grade/saturation/grain/letterbox · `camera.ts` · `Overlays.tsx` titles/captions/stamps.

## 3. Plan from the cut list, not from the script
1. Make `storyboard.md`: one row per **reference beat** (use ANALYSIS §5 as template): `t_ref | set | framing | cast | camera | UI | audio words`.
2. Budget shots from the numbers: `shots ≈ duration / median_shot_length` (reference: 13:44 → 220–310 shots). Two shots under ~1.5 s are fine (whips, flashes).
3. Mix to the reference ratios (tally from sheets): close / over-the-shoulder / medium dominate; wide establishing shots are punctuation; full-body shots rare; inserts (phone, notebook, clipboard, results table) ~ every 20–30 s.

## 4. Build order (do not skip)
1. **Grade** (`ENVS[*].grade`: exposure, `saturation`, tint, vignette). Hit the §5 targets on one set.
2. **One character**, close-up, 10 expressions: head ≈ ½ figure height, ink `INK_K` ≥ 1.3, halo, half-lid eyes.
3. **One set**, shot at eye level (1.1–1.3 m), seated cast, shallow DOF.
4. **One camera move** — slow push (≈ 0.7 m / 4 s) + handheld 0.3–0.5. Compare burst frames with the reference's.
5. Post polish: bloom on gold, grain, 6.3 % bars.
6. Only then: more sets, props, cast, inserts, titles, then the storyboard.

## 5. QA scorecard (must pass before scaling)
| Check | Target (reference) | Tool |
|---|---|---|
| Mean value V | 0.38 overall; per shot 0.30–0.55 | `palette.mjs` |
| Mean saturation S | 0.21 overall; per shot 0.10–0.35 | `palette.mjs` |
| Letterbox | 6.3 % | `uBar` |
| Ink / head width | ≈ 3.5 % | eyeball on a close-up crop, measure in px |
| Median shot length of your cut | 2.3–2.8 s | your own `cuts.csv` from a render |
| Orb timers / stamps | tracked to 3-D, blurred by lens | still check |
| Side-by-side (ref frame @ same beat vs yours) | same framing class, same foreground blur | montage |
Reject a shot if you see: symmetric standing line-ups; characters floating (no contact shadow); everything sharp; eyes too big ("creepy bars"); lavender wash; camera inside geometry.

## 6. Authoring a shot (the whole DSL)
```tsx
const shot: ShotSpec = {
  env: 'cafeteria', dur: 4.5, whipOut: 8,
  cam: {a:{pos:[0.35,1.12,3.2], look:[-0.1,1.15,-3], fov:31}, b:{pos:[0.2,1.12,2.5], look:[-0.1,1.15,-3], fov:31},
        handheld:.35, dof:26, focus:[{t:0,p:[0.5,1.1,-0.4]},{t:4.2,p:[-0.5,1.1,-3.6]}]},
  actors:[{look:'bunGirl', at:[0.5,-0.4], y:-0.4 /* seated */, face:K([[0,'neutral'],[1.6,'smile']]), lookX:-0.45, orb:{timer:239}}],
  overlay:<SourceTag text="University of Kansas, 2016"/>,
};
```
`y<0` = seated behind table · `res:0.3` for crowd extras · `orb:{timer}` tracked label · `K([[sec,value],…])` timelines · camera `a→b` or `orbit`.

## 7. Typography & UI specs to implement next
* **In-world dust title:** small (≈ 3 % frame height), tracked uppercase, appears via particle dissolve in the 3-D scene; final 3-line card, key word gold (see ANALYSIS §3).
* **Age stamp** with ticking `HH:MM:SS`; variants `N YEARS · N MONTHS · N DAYS`, `N DAYS · N HOURS`.
* **Inserts as props**: notebook (handwriting font Caveat-like), phone (article + stamp + video-player UI), clipboard/cue sheet, results table, poster on cork board.

## 8. Backlog (ordered by fidelity gain / effort)
1. Re-frame `Showcase` shots 2–7 to the reference grammar (OTS, seated, eye level); remove the 7 m top-down crane.
2. Sets: classroom/library+projector, auditorium (rows + crowd bokeh), stage (spotlight cone, footlights), music room, bus exterior (dusk + rain), street.
3. Prop/insert components (phone, notebook, clipboard, table, poster).
4. Profile/turned heads; seated torso poses; pencil-in-bun detail; hands holding props.
5. Dust-dissolve title; bokeh crowd of timers.
6. STT transcript → storyboard → `<Sequence>` generator; narration `<Audio>`; captions.
7. CI: render in chunks, still-regression montage (ref ↔ render).

## 9. Rendering
* WebGL: `--gl=swangle` on CPU-only boxes; minimal Linux: `source scripts/setup-linux-libs.sh` **in the same shell** as the render (it exports `LD_LIBRARY_PATH`).
* Stills: `node scripts/stills.mjs 60 175 380 --scale=0.5` (~5 s each). Preview: `npx remotion render Showcase out/p.mp4 --scale=0.5 --frames=0-120`.
* Final: GitHub Actions `render.yml` (chunked) or a GPU box with `--gl=angle`.

## 10. Audio / captions
Narration: extract locally, `.gitignore` it, mount via `<Audio src={staticFile(...)}/>`. Captions: `Caption` uses Noto Sans Bengali (Bangla-ready); drive from an SRT by mapping cues to `<Sequence>`s. The reference narration is continuous (0 silent gaps), so cut on words.
