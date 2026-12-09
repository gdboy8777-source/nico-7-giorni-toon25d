---
name: toon25d-video-reverse-engineering
description: Reverse-engineer a reference animated video into a Remotion project that mixes 2D inked characters with real 3D (three.js) sets, camera and lens. Use when asked to "recreate / make more videos in the style of <video>".
---

# Skill — reverse-engineer a 2D+3D animated explainer into Remotion

Read `docs/AUDIT_POSTMORTEM.md` first: it lists the 7 mistakes earlier agents made. This skill is the process that avoids them.

## 0. Principles
1. **Decide the tech from evidence, not from the characters.** Characters being flat does not mean the world is flat.
2. **Style kernel before breadth.** Get ONE shot indistinguishable from the reference, then scale to 100 shots.
3. **Always compare ref-frame vs. your-frame at the same timecode** (side by side) before moving on.
4. **Stills first, video last.** A 13-minute render is the final step, never a debugging step.
5. Never commit someone else's audio/video. Extract narration locally and `.gitignore` it.

## 1. Collect evidence (30 min)
```bash
bash scripts/extract-frames.sh ref.mp4        # 1 frame / 30 s contact sheets  + scene-cut list
bash scripts/extract-frames.sh ref.mp4 burst 125 8   # 8 frames, 0.5 s apart, starting at 125 s  (parallax test)
```
Answer in writing (put in `docs/ANALYSIS.md`):
| Question | How to tell |
|---|---|
| Is the world 3-D? | vanishing points move during a camera move; foreground slides faster than background (burst frames) |
| Are characters 2-D? Sprite or rig? | outline wobble between frames = redrawn "on twos"; limbs bend or stay rigid |
| Lens | bokeh discs? rack focus? how large is the CoC? |
| Light | key colour/direction, rim, volumetrics, bloom sources |
| Grade | sample 5 dark/mid/light pixels → palette; bars? vignette? grain? |
| Shot grammar | `ffmpeg -vf "select='gt(scene,0.25)',showinfo"` → cut times, average shot length, move types |
| UI/typography | font, stroke, animation, anchoring (screen-space vs tracked to 3-D) |

## 2. Choose the stack
Use this repo's kernel (`src/style/*`) when sets are 3-D and characters are 2-D sprites:
* `Stage.tsx` — one shot: set + actors + camera + post + overlays
* `Actor.tsx` + `characterCanvas.ts` — 2-D inked rig drawn each frame, billboarded in 3-D
* `envs/index.tsx` — sets (box geometry + canvas textures + lights)
* `Post.tsx` — DOF/bloom/whip/grade/grain/letterbox
* `camera.ts` — camera spec → state; `Overlays.tsx` — titles/captions/stamps

## 3. Build order (do not skip)
1. **Palette & grade** (`ENVS[*].grade`, `light`). Match mean colour of 5 ref frames.
2. **One character**, close-up, 10 expressions. Match head proportion, eye size, line weight (see `docs/STYLE_BIBLE.md`).
3. **One set**, wide. Match perspective, light pools, fog colour.
4. **One camera move** with DOF. Check parallax with a burst of frames.
5. **Post**: bloom on gold, grain, letterbox.
6. Only now: more sets, props, cast, then storyboard.

## 4. Authoring a shot (the whole DSL)
```tsx
const shot: ShotSpec = {
  env: 'hallway', dur: 4.5, whipIn: 8,
  cam: {a:{pos:[0,1.2,4], look:[0,1.4,-8], fov:34}, b:{pos:[0,1.3,2.6], look:[0,1.4,-8], fov:30},
        handheld: 1, dof: 14, focus:[{t:0,p:[0,1.4,-4]},{t:4.5,p:[0,1.4,-0.4]}]},
  actors:[{look:'bunGirl', at:[-0.3,-9], walk:{to:[-0.3,0.2],t0:0,t1:4.5}, legs:true, face:'smile', orb:{timer:1}}],
  overlay:<SourceTag text="Study, 2016"/>,
};
```
* camera: `a`→`b` (ease) or `orbit`; `dof` = aperture px @1080p (0 = sharp); `focus` keys rack focus to world points.
* actors: `face`/`arms`/`lookX` accept `K([[sec,value],…])` timelines; `talk:[[from,to]]` flaps the mouth; `y<0` = seated/behind table; `res:0.3` for crowd extras.
* orbs: `orb:{timer}` or `{text,timer}` – label is a 2-D element tracked to the 3-D point and blurred with the lens.

## 5. QA loop (every change)
```bash
node scripts/stills.mjs 70 175 380 --scale=0.4     # → out/stills/*.png  (one bundle, many frames)
```
Montage next to the reference frames; check: eye size, line weight, exposure, bars, DOF falloff, orb bloom, label tracking, halo, contact shadow.
Reject a shot if any of the "Common failure signs" below is visible.

### Common failure signs
* camera passes through geometry (seat/ceiling blocking – happened twice while building this kit),
* characters float (no shadow), identical brightness in all scenes (no `tint`/shade),
* everything sharp, or everything blurred equally,
* eyes too big/tall (reads "creepy bars" instead of dot eyes),
* exposure too high → lavender wash (reference is moody: exposure ≈ 0.65–0.85).

## 6. Rendering
* Needs WebGL: `--gl=swangle` on CPU-only boxes; on minimal Linux install NSS/NSPR with `scripts/setup-linux-libs.sh`.
* Preview: `npx remotion render Showcase out/p.mp4 --scale=0.5 --frames=0-120`
* Final: GitHub Actions workflow `render.yml` (chunked), or a GPU machine with `--gl=angle`.

## 7. Audio / captions
Narration: extract locally, `.gitignore` it, mount via `<Audio src={staticFile(...)}/>`. Captions: `Caption` component uses Noto Sans Bengali (Bangla-ready); drive from an SRT by mapping cues to `<Sequence>`s.
