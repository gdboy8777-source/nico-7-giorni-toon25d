# TOON25D — ITALIAN DARK TEEN STORY
## Ultra-detailed cinematic storyboard + animation and lighting direction

**Titolo:** *E se diventassi il ragazzo più attraente della scuola… per 7 giorni?*  
**Formato:** YouTube 16:9 · Toon25D / Remotion · 30 fps · Italian narration  
**Tono:** dark teen drama, social manipulation, psychological tension, mystery  
**Base visiva obbligatoria:** `gdboy8777-source/toon25d-remotion-style` — current `main` / SKILL v15  
**Storyboard version:** production-planning draft, audio-locked timing to be added from the final Italian TTS transcript.

---

# 0. READ THIS FIRST — PRODUCTION CONTRACT

This document is the visual and animation source of truth for this episode. It is not permission to redesign the Toon25D style kit. Reuse the repository's existing Stage, Actor, characterCanvas, camera, Post, acting, environment, channel and QA systems. Extend the engine only where the storyboard explicitly identifies a missing environment, prop or action.

## Non-negotiable style lock

- 2D hand-inked procedural characters must live inside real 3D Three.js environments. Keep true perspective, parallax, world-space camera movement, depth-aware DOF, environment tint, cast shadows and contact shadows.
- Preserve the repository's current character proportions, dark ink outline, line boil, hair treatment, facial language and Italian gesture vocabulary.
- **Do not add a white, pale or blurred sticker halo outside a character silhouette.** Current v15 SKILL rule 35 explicitly prohibits it. The supported warm inner rim is composited *inside* the character silhouette; use that, real 3D lighting, scene tint, world ink integration, cast shadow and DOF to seat the character in the set.
- Do not use generative-AI stills as character sprites or backgrounds. Build procedural/painted textures and geometry in the existing code-based pipeline.
- No flat slideshow backgrounds, no fake CSS zoom as a substitute for camera movement, no generic 3D human characters, no speech bubbles.
- Keep the drama grounded. No exaggerated anime hearts, floating symbols, childish comedy FX, overdone glow, melodramatic posing or soap-opera facial expressions.
- Use Italian cultural details in the environment and props, not a different art style. This is a contemporary Italian *liceo*, not an American high school with rows of lockers and a cafeteria by default.

## Timing and phrase synchronization

The final Italian TTS audio has not been supplied with this request. Therefore this storyboard deliberately contains **no fabricated timecodes, frame counts or fixed per-shot durations**.

When the final narration audio is available:

1. Run the repository's Italian transcription pipeline: `python3 scripts/transcribe.py <audio-file> <analysis-dir> --lang it --model medium`.
2. Inspect the transcript and correct speaker names, punctuation, phrase boundaries and any STT errors manually.
3. Create one beat per narration phrase or compact phrase unit. Cuts should land on phrase boundaries, not at arbitrary equal intervals.
4. Merge fragments that are too short to carry a visual idea; split long narration phrases into multiple different framings/actions rather than holding one static shot.
5. Keep every generated shot at or below the Italian channel's `grammar.maxShot` of 5 seconds. Aim for the channel's median range of 1.6–3.4 seconds, but let the actual audio phrase determine the duration.
6. Use the `storyboard.json` schema from `src/episode/types.ts`. `start` and `end` are transcript-derived narration seconds; beats must be contiguous. Do not invent them in advance.
7. Run `scripts/storyboard-lint.mjs`, then render stills, inspect the complete sequence, and review the actual MP4 with sound.

The repository's Italian channel configuration specifies 30 fps, 6.3% letterbox, no burned-in captions by default, close/OTS/two-shot dominance, restrained wide-shot use, and Italian audio levels. Keep those settings as the baseline unless the owner intentionally changes the channel config.

## Voice and lip-sync rule

- The narrator reads narration and all character dialogue in one consistent Italian voice track, unless a separate voice track is supplied later.
- During **voice-over narration**, characters do not perform dialogue lip-sync. They act physically and emotionally in response to what is being narrated.
- During **direct dialogue**, the character whose line is being spoken is the active speaker: use the existing speaking-mouth mode and matching expression. The listener remains alive, attentive and reactive; do not make both characters mouth-flap together.
- For dialogue heard from a phone video, Sofia is visibly speaking inside the phone screen and must lip-sync to her recorded dialogue. Nico outside the phone does not lip-sync.
- Mouth shape must retain the emotion. A fearful line must not become a cheerful talking mouth; a restrained sarcastic line must not become a round surprised “O”.

---

# 1. STORY CONTINUITY LOCK

## Timeline — preserve exactly

The cold open occurs on the final Friday night at a party, shortly before midnight. The story then rewinds to the previous Friday night, when Nico activates the seven-day trial. The transformation begins at midnight. The seven-day period runs through the following Friday night and ends at midnight.

- **Flashback Friday night:** Nico sees the mysterious app advertisement and schedules the transformation for midnight.
- **Saturday:** Nico wakes transformed, arrives at school and experiences the first wave of attention. The first party at Matteo's house happens that Saturday night.
- **Monday:** Nico overhears Sofia admitting she used him to make Lorenzo jealous.
- **Tuesday:** The meme spreads, classmates photograph Nico, and his friendship with Leo deteriorates.
- **Following Friday night:** The second party at Matteo's house. This is the cold-open party revisited. Nico's seven-day transformation expires at midnight.
- **Following Monday:** Nico returns to his old appearance. The app reveals that the next transformation can be assigned to someone else. A first-year student activates it.

**Important continuity repair for the visual edit:** In the final party sequence, do not jump directly from “7 minutes remaining” to “30 seconds remaining” without showing elapsed story time. Add a short visual time-passage montage inside the party (clock / song change / guests leaving / drinks and cups moving / lighting shift) before the bathroom countdown reaches 30 seconds. Do not imply that seven minutes pass in a single camera shot.

## Character bible

### NICO — protagonist, 17
- Before: ordinary appearance, slightly untidy hair, simple hoodie/jacket, backpack, shoulders mildly rounded, gaze tends to avoid direct eye contact. He is not grotesque, dirty or a caricatured “loser”. He should look like a believable Italian teenager.
- After: same identity, same skin tone, same head silhouette family, same clothing logic and recognizable facial identity. Hair is neater; facial proportions are subtly more attractive; posture becomes more open; eye contact is more confident. Do not replace him with a different-looking person.
- Arc: self-conscious → surprised → intoxicated by attention → complicit in using the attention → humiliated → isolated → quietly disturbed.
- Performance rule: keep acting restrained. Let eye focus, micro head turns, shoulder tension, hands, weight shifts and delayed reactions communicate emotion.

### SOFIA — 17
- Socially confident, polished but believable, phone-aware, used to being noticed.
- She is not an over-the-top evil villain. Her manipulation is casual and socially plausible; she laughs with friends, uses Nico as a prop in a jealousy game, then dismisses him when confronted.
- Before/after emotional range: neutral social confidence, brief genuine curiosity, strategic warmth, amused calculation, dismissive irritation.
- Do not give her a constant smile. Her eyes and phone attention should reveal when her mind is elsewhere.

### LEO — 17
- Nico's existing friend. Casual clothes, relaxed but observant.
- Begins amused and supportive; gradually becomes disappointed; final Monday he does not seek Nico out.
- His hurt should read through reduced eye contact, fewer gestures and physical distance, not angry shouting.

### LORENZO — 17
- Previously the socially dominant boy and Sofia's ex.
- Controlled, self-assured, slightly competitive. Avoid making him a cartoon bully.
- He notices Sofia using Nico and responds with a cutting but quiet remark.

### FIRST-YEAR STUDENT — 14/15
- Brief final-scene role only. Visually distinct from Nico, understated, alone without being mocked.
- The final parallel should imply the cycle is repeating, not celebrate the transformation.

## Character identity / asset requirements

Before animation, inspect the actual `LOOKS` registry and current Italian cast. Map the roles to existing look keys only after visual inspection. Do not invent look IDs in the storyboard JSON. If no suitable key exists, add a named look through the existing characterCanvas registry and render its close, wide and OTS tests.

Create two controlled Nico states:
- `NICO_BEFORE`: original hair and posture, original clothes.
- `NICO_AFTER`: approved altered hair/face details and more open posture, but shared identity, wardrobe base and recognizable facial design.

Do not change Nico's head shape, eye spacing, skin tone or ink weight between states. The transformation is a visual refinement, not a recast.

---

# 2. VISUAL LANGUAGE — LIGHT, SHADOW, HIGHLIGHT, DEPTH

## 2.1 Overall grade progression

The visual grade must follow the emotional arc but remain inside the Italian channel's measured palette range. Do not simply make every scene darker. Dark means controlled contrast, selective light and negative space—not crushed blacks or unreadable faces.

| Story phase | Dominant palette | Emotional purpose |
|---|---|---|
| Before transformation | desaturated navy, muted violet, cool grey, weak amber practicals | invisibility and low social energy |
| Transformation / first reveal | cool bathroom blue + restrained warm skin highlights | discovery and uncanny change |
| New popularity | richer violet, cleaner neutral highlights, selective amber practicals | attention feels exciting but unstable |
| Party / manipulation | dark violet shadows, amber practical pools, small cyan/blue bounce | social performance and hidden motives |
| Betrayal / meme | colder navy-violet, reduced saturation, sharper contrast | exposure, embarrassment, paranoia |
| Final party | familiar amber-violet lighting, but Nico placed in darker negative space | visual callback; the same room now feels hostile |
| Monday / next victim | cold neutral school light, low saturation, final screen glow | cycle repeats without resolution |

Italian channel configuration is the source of truth for numeric palette thresholds. Run the existing palette gate after adding or modifying any environment. Do not copy guessed thresholds into new scripts.

## 2.2 Lighting architecture — every shot must specify these layers

For each shot, the lighting note must identify:

1. **Key light:** dominant source, direction, height, colour and purpose. Usually a window, ceiling panel, practical lamp, phone screen or party fixture.
2. **Fill light:** low-intensity fill to preserve face readability. It must not flatten the key direction. In dark scenes, let the shadow side remain darker.
3. **Rim / edge separation:** use the repository's supported *inner rim light* on the lit edge of the 2D character. It must remain clipped inside the character silhouette. Warm amber near party bulbs, cooler blue-violet near windows or phone-lit night interiors. Never draw a pale outline outside the dark ink contour.
4. **Cast shadow:** a directional shadow from the character onto the floor / wall / desk, projected away from the key light. It should change with the character's position and the set light.
5. **Contact shadow:** a darker tight contact core under shoes, chair legs, hand-to-desk contact and objects. It prevents floating. Do not use one circular blob beneath the whole character.
6. **Bounce light:** subtle colour reflected from nearby walls, floor, desk, phone or practical lamp. Use sparingly and make the direction obvious.
7. **Specular / highlight:** small controlled highlights on hair strands, eyes, phone glass, polished desk edges, window glass and metal. Highlights must describe materials, not decorate the frame.
8. **Bloom:** only for actual bright practicals or luminous UI accents. Preserve the source shape. No giant glowing discs behind characters; respect the repository's v15 glow-size limits.
9. **Atmosphere:** dust or subtle haze only where motivated by an actual light beam or room. Do not add floating particles in every scene.

## 2.3 Character integration rules

- Every character must receive scene tint and the character's directional scene-shadow treatment.
- The 2D sprite must receive both a cast shadow and a contact core. Shadow direction must agree with the 3D set's key light.
- Use the existing source-atop warm inner rim system when the character is near a warm lamp. The rim is not an outer glow.
- The character's feet must sit on the actual floor plane. Check shoe-to-floor contact in wide and medium shots.
- At 1:1 crop, the ink contour must be crisp and readable. Avoid a blurred edge, white fringe, low-resolution sprite texture or DOF blur on the hero's face.
- DOF must focus on the active subject's world-space head / eye target. Keep the hero's eyes and mouth sharp during dialogue.
- For OTS, the foreground character must be a true back-of-head treatment (`back: true` supported by the v15 system), dark enough not to compete with the speaker. Never put a front-facing face sprite into the OTS foreground and merely turn its gaze away.

## 2.4 Camera / lens grammar

- Dialogue: eye-level camera, approximately the repository's dialogue FOV range (roughly 27–36° vertical), head-and-shoulders or OTS, shallow DOF.
- Tight phone / insert: closer interior lens range, but avoid distortion that makes the phone or fingers look deformed.
- Establishing wide: modest camera height, enough floor and architectural depth to prove the 3D set. Wides are punctuation, not the default.
- Use real dolly, truck, pedestal, controlled arc, short handheld, rack focus or pull-back. Do not simulate every move with a scale zoom.
- Never use the same camera-move category in two consecutive shots. The repository camera recipe system already supports a larger move vocabulary; use it rather than hand-repeating identical pushes.
- Camera must remain inside room geometry. Validate against walls, doors and desks. Do not “fix” a bad camera by moving architecture randomly.
- Avoid arbitrary Dutch angles. Use a slight tilt only for a motivated loss-of-control beat.

## 2.5 Post-processing

Use the existing Post pipeline and order. The intended look is crisp ink, controlled depth-aware bokeh, gentle HDR bloom on real lights, subtle grain, restrained vignette and the Italian channel's letterbox. Avoid chromatic aberration as a constant effect. Reserve stronger whip blur / chroma split for an intentional transition only.

---

# 3. ENVIRONMENT AND PROP BUILD PLAN

The current registry already documents sets such as `cafeteria`, `hallway`, `bus`, `stage`, `caffe`, `piazza`, `vicolo`, `trattoria`, `mercato`, `stazione`, `canale`, `gelateria`, `pizzeria`, `terrazza`, `lungomare`, `enoteca`, `cucina` and `palco`. However, this story needs a believable Italian high-school classroom, domestic bathroom/bedroom and a private house party. Do not assume those sets already exist.

## Required episode environments

### A. `liceo_corridor` — new or carefully adapted from `hallway`
- Italian public/private liceo corridor: painted plaster walls, classroom doors with narrow wired-glass panels, noticeboard, radiator, fire-safety signage, ceiling fluorescent / LED panels, terrazzo or matte tile floor, school timetable board, scattered backpacks.
- Avoid a long American locker wall. If the current `hallway` is reused, rework the visible locker-like geometry so it reads as an Italian school corridor.
- Add depth layers: near doorframe, Nico's walking lane, two conversational student groups, far stairwell / window.
- Extras must be in small groups of 2–3, staggered in depth, talking / listening / walking naturally. No long row of identical students.

### B. `liceo_aula` — new
- Desks in realistic rows or small clusters, chairs, blackboard / interactive board, wall clock, windows with blinds, radiator, bags and pencil cases.
- Desk surfaces must show restrained wood / laminate texture, edge wear and contact shadows.
- The rear window supplies a directional key; ceiling lights supply weak fill. Do not light every face identically.
- A small number of background students may whisper, take notes, turn pages or glance toward the door. Never animate every extra at once.

### C. `camera_nico` — new
- Modest Italian teenager bedroom: bed, desk, chair, backpack, shelf, poster without copyrighted brand art, charger, curtains, ordinary clutter with believable placement.
- Night version: phone screen is a motivated cool key, a weak warm hall spill from the door or desk practical is a secondary source.
- Keep the phone's screen readable and free from fake UI glyphs.

### D. `bagno_nico` — new
- Small domestic bathroom with mirror, sink, tap, tile, overhead practical, towel and cabinet.
- Mirror geometry must be controlled. If the engine cannot produce a physically accurate reflection of the billboard character, use a deliberate matched reflection sprite / reflection plane with synchronized pose and correct horizontal reversal. Do not show a random duplicated character, wrong gaze, delayed blink or inconsistent hand position.
- Mirror must not become a portal or warp unless the script explicitly says so.

### E. `casa_matteo_party` — new
- Contemporary Italian home living room / kitchen connection. Sofa, coffee table, kitchen counter, balcony/window, practical table lamp, ceiling pendant, speaker, glasses/cups, coats near entrance.
- Party ambience is suggested by small groups, background conversation, music and motivated practical pools—not a packed dance-club crowd.
- Keep principal character paths clear. No background extra may occlude Nico, Sofia or Lorenzo on a key beat.
- Reuse the exact same geometry and furniture placement for the first and final party. The emotional difference comes from camera position, blocking, grade and acting—not a different room.

## Props and UI

- One smartphone prop model with consistent proportions, rounded screen, dark bezel and controllable screen emissive.
- The transformation app is fictional. Build a clean, legible in-world UI with a single icon, one clear CTA and countdown. Do not reproduce an existing app brand.
- Instagram may be mentioned in narration, but avoid copying the exact Instagram logo. Use a generic social-profile interface with readable post / comment overlays, follower count and message bubbles.
- Text on phone screens should be composed as Remotion / 3D UI overlays rather than relying on tiny raster text.
- Keep phone screen brightness believable. It can light Nico's cheek and fingertips, but not flood the whole room.
- Party props: cups, phone, jacket, small speaker, lamp, sofa, side table. Each prop must be grasped with an appropriate hand pose; no floating or intersecting fingers.

---

# 4. SHOT-BY-SHOT ULTRA-DETAILED STORYBOARD

**Notation used below:**
- **Audio cue** = exact or near-exact Italian narration / dialogue anchor from the current screenplay. It is a phrase locator, not a timecode.
- **Set** = environment identifier to use or create. New sets are marked `NEW`.
- **Frame / camera** = framing, perspective and camera move.
- **Blocking / acting** = character position, body orientation, gaze, gesture and reaction.
- **Light / shade** = key, fill, inner rim, cast/contact shadow, highlights and bloom.
- **Sound / transition** = optional non-verbal audio bed and cut treatment. Narration remains dominant.

All durations are to be derived from the final Italian TTS transcript. Every shot must stay within the channel max shot length. If one audio cue is longer, divide it into the listed sub-shots or create another motivated angle; do not hold a static pose.

---

## SEQUENCE 01 — COLD OPEN: THE VIDEO THAT BREAKS HIM

### SHOT 001 — Party establishes the social world
**Audio cue:** “Venerdì, sono le undici e cinquantatré di sera.”  
**Set:** `casa_matteo_party` — NEW.  
**Frame / camera:** Start with a medium-wide from behind a foreground guest's shoulder, not a flat room overview. Slow lateral truck reveals the room depth: sofa in near plane, a small group at mid-depth, kitchen opening and warm practicals in the back. Keep Nico visible at the edge of frame, separated from the main group.  
**Blocking / acting:** Background guests form two or three clusters, each cluster has a conversational focus. One guest checks a phone, another raises a cup, a pair laugh naturally. Nico is still, but not frozen: tiny weight shift, eyes scan the room, phone held low near chest.  
**Light / shade:** Warm pendant and table lamp are the motivated amber keys. Add cool violet-blue ambient fill from the room / window side. Nico receives less key than the groups; his far cheek falls into controlled cool shadow. Warm inner rim only where the practical actually catches his outline. Cast shadow falls away from the lamp; shoe contact shadow remains tight. Bloom only on bulb cores.  
**Sound / transition:** Muffled party music, room chatter, one cup set down. Narration clear and dominant. Hard cut to phone.

### SHOT 002 — Nico receives the clip
**Audio cue:** “Sul telefono hai appena ricevuto un video.”  
**Set:** Same party.  
**Frame / camera:** Tight insert over Nico's hand and phone, angled enough to show glass reflection without hiding the interface. Use a small controlled push / focus pull from notification preview to play icon.  
**Blocking / acting:** Thumb pauses above the notification before tapping. Fingers wrap naturally; screen is not facing away from camera. Nico's hand shows slight tension.  
**Light / shade:** Phone screen becomes a cool local key on fingertips and the underside of chin at the edge of frame. Keep the real room amber visible as soft bokeh. No giant blue screen glow. Phone glass gets a narrow specular highlight.  
**Sound / transition:** One restrained notification ping. Cut on tap to the video content.

### SHOT 003 — Sofia's recorded confession
**Audio cue:** “No, ragazze, ma secondo voi mi piace davvero Nico? Era solo per far ingelosire Lorenzo.”  
**Set:** Video insert presented on phone screen; use a controlled portrait-video frame.  
**Frame / camera:** The phone screen fills most of frame. Sofia is a medium close-up in the recorded party / earlier conversation setting. Slight handheld phone-video feel, but stable enough for lip sync.  
**Blocking / acting:** Sofia speaks casually to two friends, amused and unguarded. Her lips sync only to her recorded dialogue. One friend leans into frame and laughs; the second looks between Sofia and the camera. Sofia's eyes glance to her friends, not to an imaginary off-screen boyfriend.  
**Light / shade:** Recorded video has soft warm room key and gentle shadow under chin. Keep it visually distinct from the present party: slightly warmer and more evenly exposed, but not a completely different art style.  
**Sound / transition:** Phone-video audio is slightly compressed / filtered; do not bury the words under party music. Cut at “Lorenzo”.

### SHOT 004 — The laugh lands
**Audio cue:** “Qualcuno ride. Il video è già stato condiviso decine di volte.”  
**Set:** Present party.  
**Frame / camera:** Close-up on Nico, with phone glow low in frame. Focus on his eyes, then rack focus to the reflection of the video in the phone glass.  
**Blocking / acting:** Nico's expression does not explode. The smile drains in stages: eyes stop tracking, jaw tightens slightly, thumb stops moving, shoulders lose their open posture. He replays nothing; he simply remains on the finished clip.  
**Light / shade:** Cool phone key on the near cheek; warm party practical behind him turns into soft amber bokeh. Shadow side deepens but eye and mouth remain readable. Very subtle cool rim from the room edge; no outline glow.  
**Sound / transition:** The party track becomes briefly muffled through subjective audio treatment. Hard cut to countdown.

### SHOT 005 — The seven-minute warning
**Audio cue:** “Trasformazione in scadenza: sette minuti.”  
**Set:** Phone insert / present party.  
**Frame / camera:** Extreme close-up of the fictional app's expiry message. Keep the UI typography crisp and large enough to read. A small screen reflection contains an indistinct portion of Nico's face.  
**Blocking / acting:** Nico's thumb hovers but does not touch the interface.  
**Light / shade:** Screen is the only sharp highlight; preserve a clean dark bezel and subtle finger shadow over the lower screen edge.  
**Sound / transition:** Low digital tick begins very quietly. Smash cut to a matching phone rectangle in the earlier bedroom; use a visual match cut to move into the flashback.

---

## SEQUENCE 02 — THE INVISIBLE BOY

### SHOT 006 — Classroom hierarchy
**Audio cue:** “Hai diciassette anni. Ti chiami Nico e frequenti la quarta superiore.”  
**Set:** `liceo_aula` — NEW.  
**Frame / camera:** Modest elevated establishing medium-wide from the rear corner. Show desk rows, windows, board and classmates at varied depths. Nico sits at the back near the window. Keep no more than a small handful of clearly designed extras in the wide.  
**Blocking / acting:** Two small student groups converse; one writes, one turns a page, one packs a pencil case. Nico looks out the window, shifts his pencil, then glances toward the social group when he hears “sabato”.  
**Light / shade:** Cool daylight key from window side, weak neutral ceiling fill. Long soft desk shadows agree with window direction. Dust only if a real beam is visible.  
**Sound / transition:** Low classroom murmur, chair scrape, pencil on paper. Hard cut to Nico's isolation.

### SHOT 007 — He is present but not included
**Audio cue:** “Non sei uno sfigato. Non sei nemmeno particolarmente antipatico. Semplicemente, non sei uno di quelli che attirano l'attenzione.”  
**Set:** `liceo_aula`.  
**Frame / camera:** OTS from behind a classmate's back-of-head foreground, framing Nico at the edge of the social group. Use shallow DOF to keep Nico sharp and the group slightly soft.  
**Blocking / acting:** Nico considers turning toward the group, lifts his chin slightly, then decides not to interrupt. No slumped caricature. The foreground classmate uses true back-of-head rendering, not a front face turned away.  
**Light / shade:** Window key grazes one side of Nico's hair; cool fill maintains facial readability. Desk contact shadows and chair legs must anchor in space.  
**Sound / transition:** Classroom chatter continues. Cut to corridor / Sofia.

### SHOT 008 — Sofia passes through his world
**Audio cue:** “E poi c'è Sofia. La conosci da quasi due anni.”  
**Set:** `liceo_corridor` — NEW or adapted from `hallway`.  
**Frame / camera:** Medium tracking shot parallel to Sofia as she walks with two friends. Nico appears deep in the background near a classroom door. Maintain foreground/midground/background parallax.  
**Blocking / acting:** Sofia checks her phone and speaks to a friend; she does not look at Nico. The friends turn toward her while walking. Nico notices her, shifts his weight forward, then stops.  
**Light / shade:** Daylight from corridor windows, cool neutral fill from ceiling panels. Use window highlights on hair and a subtle inner rim on the lit side. Floor reflections should be matte and restrained.  
**Sound / transition:** Footsteps, distant classroom voices. Cut to the attempted greeting.

### SHOT 009 — The unanswered social opening
**Audio cue / dialogue:** “Ehi, Sofia.” / “Sì?” / “Niente, volevo chiederti se avevi capito l'ultimo esercizio di matematica.” / “Ah, no. Chiedi a Lorenzo, lui era riuscito a farlo.”  
**Set:** `liceo_corridor`.  
**Frame / camera:** Shot-reverse-shot pair. Start OTS behind Nico toward Sofia; cut to Sofia's medium close-up with Nico's shoulder softly foregrounded; return to Nico for the dismissive answer.  
**Blocking / acting:** Nico initiates with a small hand lift, not a full wave. Sofia stops briefly but keeps the phone in her hand and her body partly angled toward her friends. She answers without cruelty, glances toward the corridor where Lorenzo is, then moves away. Nico's raised hand lowers.  
**Light / shade:** The two characters share the same daylight key but their positions create different shadow values. Sofia is not glam-lit; keep her natural. OTS foreground must be back-of-head, dark-tinted and inside the frame.  
**Sound / transition:** Natural corridor ambience. Hard cut to phone at home.

### SHOT 010 — The strange advertisement
**Audio cue:** “Venerdì sera sei a casa, sdraiato sul letto, mentre scorri Instagram.”  
**Set:** `camera_nico` — NEW.  
**Frame / camera:** Medium side angle from desk height. Phone is near foreground, Nico's face and upper body midground, bedroom depth visible behind. Slow truck toward screen.  
**Blocking / acting:** Nico scrolls with one thumb, shifts on the bed, briefly scratches his eyebrow. He is relaxed but bored.  
**Light / shade:** Cool phone spill on lower face and fingers; weak warm desk lamp practical as background accent, not a second strong key. Bed and wall carry soft cast shadows. Phone specular reflection small and controlled.  
**Sound / transition:** Soft thumb swipes, room tone, faint outside traffic. Cut to ad insert.

### SHOT 011 — “Vuoi diventare…?”
**Audio cue:** “Vuoi diventare la persona più attraente della tua scuola?”  
**Set:** Phone UI insert.  
**Frame / camera:** Straight-on insert with slight perspective angle to retain physical screen depth. UI is clean and fictional: dark violet background, simple face-analysis icon, large readable question.  
**Blocking / acting:** Nico's thumb pauses. Only screen UI animates subtly; do not add a generic floating hologram.  
**Light / shade:** Screen emissive lights the thumb edge; phone bezel catches a thin highlight. Background desk / bedding remains dark and soft.  
**Sound / transition:** Minimal UI chime. Cut to the seven-day offer.

### SHOT 012 — The trial offer
**Audio cue:** “Prova gratuita. Sette giorni.” / “Scopri cosa succede quando nessuno riesce più a ignorarti.”  
**Set:** Phone UI insert and Nico's face.  
**Frame / camera:** Insert of the CTA, then close-up on Nico's eyes over the top edge of the phone. Rack focus from the phrase to his eyes.  
**Blocking / acting:** He gives a short, disbelieving laugh, then stops when the second phrase appears. The expression shifts from amused dismissal to reluctant curiosity.  
**Light / shade:** Cool UI key, weak warm practical in hair edge; inner rim only where desk lamp light truly reaches the character.  
**Sound / transition:** Single soft UI tone. Cut on his thumb pressing the app.

---

## SEQUENCE 03 — ACTIVATION

### SHOT 013 — Uploading the photo
**Audio cue:** “Carichi una tua foto. L'app analizza il tuo viso.”  
**Set:** `camera_nico` / phone insert.  
**Frame / camera:** Tight insert of the phone held in both hands; interface scans the portrait. Slight move around the phone edge to show the screen has real thickness.  
**Blocking / acting:** Both thumbs hold the phone securely. The scan line passes over the portrait once, not endlessly. Nico's reflection is faint in the glass.  
**Light / shade:** Phone screen creates cool highlights on fingertips; hands cast a small shadow over the lower bezel.  
**Sound / transition:** Restrained electronic scan sound. Cut to prompt.

### SHOT 014 — He accepts
**Audio cue / dialogue:** “Vuoi attivare la trasformazione?” / “Ma sì, vediamo che succede.”  
**Set:** `camera_nico`.  
**Frame / camera:** OTS from behind Nico, phone central, his cheek and one eye visible at frame edge. Slight push-in as thumb presses SÌ.  
**Blocking / acting:** Nico makes a half-shrug with one shoulder and taps once. The thumb must make visible contact with the screen, not hover through it.  
**Light / shade:** Screen highlights the thumb pad and nearby cheek; dim warm room practical remains out of focus.  
**Sound / transition:** Soft click followed by a low descending digital tone. Cut to black screen.

### SHOT 015 — Scheduled activation
**Audio cue:** “Trasformazione programmata. Attivazione: ore zero zero. Durata: sette giorni.”  
**Set:** Phone UI insert.  
**Frame / camera:** Static insert for legibility; tiny push only. The UI displays the activation schedule and trial duration as two clear lines.  
**Blocking / acting:** Phone remains in Nico's hand; no extra gestures.  
**Light / shade:** Screen is the only bright object. Keep white UI text below clipping; dark room detail remains visible.  
**Sound / transition:** One low confirmation tone. Fade to black, then cut to morning bathroom.

---

## SEQUENCE 04 — THE TRANSFORMATION / THE NEW NICO

### SHOT 016 — Mirror reveal, before he understands
**Audio cue:** “La mattina successiva ti svegli e vai in bagno. Ti guardi allo specchio. Ti blocchi.”  
**Set:** `bagno_nico` — NEW.  
**Frame / camera:** Begin behind Nico at shoulder height; mirror occupies the centre. Do not show the full transformed reflection before the reveal beat. Use a slow controlled push as he raises his head.  
**Blocking / acting:** Nico enters sleepy, turns tap on, wets face, wipes water from his eyes, then looks up and stops. The reflection must match his exact pose and timing.  
**Light / shade:** Cool overhead bathroom practical is the key, slightly above and camera-left. Weak neutral wall bounce opens the shadow side. Mirror glass has a faint real reflection highlight. Add a narrow inner warm rim only if a warm corridor spill exists; otherwise keep the edge cool and subtle.  
**Sound / transition:** Tap water, towel movement, then a short drop in ambience at the reveal. Hard cut to reflected face.

### SHOT 017 — The changed face
**Audio cue:** “Il tuo viso è completamente diverso. I capelli sembrano appena usciti da un salone. La pelle è perfetta.”  
**Set:** `bagno_nico`.  
**Frame / camera:** Mirror close-up, slight low-to-eye-level move. Hold the reflection sharp; real Nico's shoulder remains soft in foreground.  
**Blocking / acting:** Nico leans closer, turns his head a few degrees left and right, touches one cheek, then brushes the new hair. Every gesture must be reflected correctly.  
**Light / shade:** Overhead key creates a soft forehead / hair highlight; under-chin shadow stays present. Avoid glossy plastic skin. Hair gets fine strand shine, not a broad white strip.  
**Sound / transition:** Water drip fades. Cut to phone countdown.

### SHOT 018 — Seven days begin
**Audio cue:** “Sei giorni e ventitré ore rimanenti.”  
**Set:** Phone insert in bathroom.  
**Frame / camera:** Close insert; timer is clear and readable. Nico's reflection sits blurred behind the phone.  
**Blocking / acting:** His thumb holds the phone steady; he glances between timer and mirror.  
**Light / shade:** Cool screen highlight across fingertips; bathroom practical stays the key on the blurred reflection.  
**Sound / transition:** Small UI confirmation click. Hard cut to school entrance.

### SHOT 019 — First entrance into the corridor
**Audio cue:** “Arrivi a scuola.”  
**Set:** `liceo_corridor`.  
**Frame / camera:** Low-to-medium tracking from front three-quarter as Nico crosses through the entrance and into the corridor. Camera retreats smoothly; corridor lines create depth.  
**Blocking / acting:** Nico walks with a natural foot-plant cycle and subtle arm swing. He is not posing like a runway model. Students at mid-depth begin noticing him one at a time.  
**Light / shade:** Daylight window key from one side, practical ceiling fill. New Nico's hair receives a modest highlight; face remains in the same scene light as other students. Cast shadow travels with him; feet plant correctly.  
**Sound / transition:** Footsteps, distant bell, low corridor ambience. Cut on the first stopped conversation.

### SHOT 020 — The first whisper
**Audio cue / dialogue:** “Ma quello è Nico?” / “Aspetta, davvero?”  
**Set:** `liceo_corridor`.  
**Frame / camera:** Medium close-up two-shot of the two girls, then cut to Nico passing in soft background.  
**Blocking / acting:** Girl 1's eyes track Nico; Girl 2 leans slightly to see him better. Their mouth movement matches the two short lines. Nico does not acknowledge them yet.  
**Light / shade:** Corridor daylight key; girls have natural side shadows. Avoid glamour spotlights or beauty filters.  
**Sound / transition:** Their dialogue is clear but under narrator / TTS as required. Cut to classroom.

### SHOT 021 — Leo notices
**Audio cue / dialogue:** “Fra, che hai combinato?” / “In che senso?” / “Ma ti sei visto allo specchio stamattina?”  
**Set:** `liceo_aula`.  
**Frame / camera:** Medium two-shot at desk height, then OTS on Leo for his question. Keep both torsos readable; camera is not dead frontal.  
**Blocking / acting:** Leo looks Nico over once, eyebrows lift, he leans forward with a short open-palm gesture. Nico sits down, turns his torso toward Leo, then gives a half-smile.  
**Light / shade:** Window key with cool fill; desk edge catches a thin highlight. Both actors cast distinct shadows over desk / floor.  
**Sound / transition:** Chair creak, classroom murmur. Cut toward Sofia's approach.

### SHOT 022 — Sofia initiates contact
**Audio cue / dialogue:** “Ehi, Nico.” / “Ciao.” / “Hai cambiato qualcosa? Stai benissimo.” / “Grazie.”  
**Set:** `liceo_aula`.  
**Frame / camera:** OTS from behind Nico toward Sofia as she stops beside his desk; reverse close-up on Nico; final two-shot as she turns away. Use shallow DOF, focus always on the active speaker.  
**Blocking / acting:** Sofia approaches with a casual half-step, phone in hand, smiles briefly. Nico's eyes widen a fraction, then he controls his reaction and answers. Sofia leaves naturally; Nico follows her with his eyes for a beat.  
**Light / shade:** Soft daylight key; small warm reflected highlight from wood desk on lower face. No artificial beauty rim.  
**Sound / transition:** Classroom ambience. Cut on Leo's incredulous reaction.

### SHOT 023 — Leo's reaction
**Audio cue / dialogue:** “Aspetta un secondo. Sofia ti ha appena fatto un complimento?” / “Sembra proprio di sì.”  
**Set:** `liceo_aula`.  
**Frame / camera:** Close two-shot with Leo in foreground three-quarter and Nico in focus behind; rack focus from Leo's amused disbelief to Nico's restrained smile.  
**Blocking / acting:** Leo leans closer, eyes stay on Nico. Nico glances toward Sofia's empty path, then back to Leo.  
**Light / shade:** Maintain same window key. Slight increase of face exposure only through camera framing, not a sudden lighting change.  
**Sound / transition:** Natural room tone, hard cut to phone montage.

---

## SEQUENCE 05 — SUDDEN POPULARITY

### SHOT 024 — Requests and messages
**Audio cue:** “Ricevi richieste di amicizia da ragazze che non hai mai visto.”  
**Set:** `liceo_corridor` with phone UI insert.  
**Frame / camera:** Tight phone insert in Nico's hand; background corridor becomes soft bokeh. Display three or four notifications at once, not an unreadable flood.  
**Blocking / acting:** Nico's thumb scrolls once, stops at a message, then scrolls again.  
**Light / shade:** Screen key on fingers; cool corridor fill; phone glass specular line.  
**Sound / transition:** Two low notification pings only. Cut to the in-person approach.

### SHOT 025 — A girl knows his name
**Audio cue / dialogue:** “Nico, vero? Ti seguo su Instagram.” / “Ah, davvero?” / “Sì. Hai delle belle foto.” / “Grazie.”  
**Set:** `liceo_corridor`.  
**Frame / camera:** Medium OTS from behind Nico, then a close two-shot. Background student cluster is staggered, not lined up.  
**Blocking / acting:** The girl approaches with mild confidence, not aggressive flirtation. Nico turns his body toward her, listens, smiles politely. She returns to her friends.  
**Light / shade:** Daylight key, gentle corridor bounce, controlled highlights on hair; no pink romantic glow.  
**Sound / transition:** Corridor movement. Cut to social follower count.

### SHOT 026 — The number rises
**Audio cue:** “Il tuo profilo passa da poche centinaia a migliaia di follower.”  
**Set:** Phone insert.  
**Frame / camera:** Insert with the follower number incrementing in two or three controlled updates, then rack focus to Nico's eye reflected in the glass.  
**Blocking / acting:** Nico's eyebrows rise; he tries not to look too pleased, but the corner of his mouth lifts.  
**Light / shade:** Screen highlights stay local. Keep UI readable; no giant floating numbers in the 3D world.  
**Sound / transition:** Subtle ticks as the number updates. Cut to Sofia's DM.

### SHOT 027 — Sofia writes first
**Audio cue:** “Che fai sabato sera?” / “Non lo so ancora. Perché?” / “Vieni alla festa di Matteo. Ci sarò anch'io.”  
**Set:** `liceo_aula`, phone insert.  
**Frame / camera:** Start on phone at desk level; tilt / rack focus to Nico's face after the second message.  
**Blocking / acting:** Nico rereads the invitation; his thumb types, stops, edits, then sends. His shoulders rise slightly with anticipation.  
**Light / shade:** Window key still provides the main direction; screen adds a subtle cool under-light.  
**Sound / transition:** Message sent tick. Cut to Leo noticing.

### SHOT 028 — Leo sees the change
**Audio cue / dialogue:** “È Sofia?” / “Forse.” / “Ah. Capito.” / “Che c'è?” / “Niente. Solo che fino alla settimana scorsa non ti rispondeva nemmeno.”  
**Set:** `liceo_aula`.  
**Frame / camera:** OTS from Leo toward Nico, then reverse OTS from Nico toward Leo. Keep a little negative space between them.  
**Blocking / acting:** Leo asks without hostility; he gives a tiny knowing head tilt. Nico shields the phone slightly and dismisses the point. Leo raises both hands briefly, then returns to his work.  
**Light / shade:** Same daylight set; no dramatic color shift yet. Their separate desk shadows reinforce the physical gap.  
**Sound / transition:** Pencil / page turn. Cut to first party.

---

## SEQUENCE 06 — THE FIRST PARTY / SOFIA'S GAME

### SHOT 029 — Exterior arrival
**Audio cue:** “Sabato sera arrivi alla festa.”  
**Set:** `casa_matteo_party` — exterior threshold / entry extension.  
**Frame / camera:** Medium-wide from across the entrance, then lateral move following Nico toward the door. The party room is visible as layered warm light through the doorway.  
**Blocking / acting:** Nico checks his phone once, takes a breath, straightens his jacket and enters. No heroic slow motion.  
**Light / shade:** Cool outdoor night ambience; warm interior practical spill paints the doorframe and one side of Nico. Ground shadow connects his shoes to pavement.  
**Sound / transition:** Distant music grows as the door opens. Cut inside on the music beat.

### SHOT 030 — The room sees him
**Audio cue:** “Ci sono praticamente tutti quelli del liceo.”  
**Set:** `casa_matteo_party`.  
**Frame / camera:** Medium-wide interior reveal with foreground guest crossing frame for parallax; Nico enters midground. Do not make every guest turn toward him at once.  
**Blocking / acting:** A few glances register him; most people continue their conversations. Two students shift to make room. Nico scans the room and finds Sofia.  
**Light / shade:** Amber practical pools on sofa and kitchen counter, cool violet room fill, restrained bloom on lamp bulb. Characters have warm inner rim only on lit edges. Cast and contact shadows remain directional.  
**Sound / transition:** Party music and soft chatter, ducked under narration. Cut to Sofia approaching.

### SHOT 031 — Sofia chooses him as a prop
**Audio cue / dialogue:** “Pensavo non venissi.” / “Avevo detto che sarei venuto.” / “Vieni, ti presento alcune persone.”  
**Set:** `casa_matteo_party`.  
**Frame / camera:** Medium two-shot near the living-room threshold; camera makes a short arc to reveal the group Sofia is leading him toward.  
**Blocking / acting:** Sofia closes distance first and lightly gestures him to follow. Nico matches her pace. Their feet remain grounded and movement does not intersect furniture.  
**Light / shade:** Practical lamp creates warm key on Sofia's near cheek; Nico receives mixed amber key and cool fill. Keep both faces readable.  
**Sound / transition:** Music remains low under dialogue. Cut to Lorenzo's reveal.

### SHOT 032 — Lorenzo in the background
**Audio cue:** “Hai presente Lorenzo?”  
**Set:** `casa_matteo_party`.  
**Frame / camera:** OTS behind Sofia toward Nico; rack focus past Nico to Lorenzo in the deep background. Lorenzo is in a separate social cluster, not a lonely villain pose.  
**Blocking / acting:** Nico turns his head toward Lorenzo after Sofia names him. Sofia keeps her gaze on Nico while she speaks. Lorenzo laughs with one friend, then notices them.  
**Light / shade:** Lorenzo is caught by a warm practical edge but remains slightly lower contrast than the speaking pair. Use depth and focus, not a glow.  
**Sound / transition:** Party ambience continues. Cut back to Sofia's request.

### SHOT 033 — Sofia explains her problem
**Audio cue / dialogue:** “Mi sta scrivendo di nuovo. Non lo sopporto. Continua a comportarsi come se fossi ancora interessata a lui.” / “E io cosa c'entro?”  
**Set:** `casa_matteo_party`.  
**Frame / camera:** Shot-reverse-shot close-ups, but keep the eyelines consistent. Use a shallow DOF and modest camera drift.  
**Blocking / acting:** Sofia's expression shifts from casual complaint to deliberate request. She gives a small head tilt and holds Nico's gaze. Nico listens, then slightly pulls his chin back and opens one palm in question.  
**Light / shade:** Warm key, violet fill. Sofia's expression is clearly readable; keep eye highlights small.  
**Sound / transition:** Music dips slightly so dialogue is clear. Cut to the proposal.

### SHOT 034 — The fake-couple proposal
**Audio cue / dialogue:** “Potresti aiutarmi a fargli capire che sono andata avanti.” / “Vuoi che facciamo finta di stare insieme?” / “Solo per stasera. Dai, che problema c'è?”  
**Set:** `casa_matteo_party`.  
**Frame / camera:** Tight two-shot with Sofia foreground three-quarter and Nico just off-centre. Slightly lower eye-level than the previous shot, but no glam low angle.  
**Blocking / acting:** Sofia speaks easily, as if the request is harmless. Nico's face changes: he understands the implication, glances toward Lorenzo, then returns to Sofia. Sofia does not touch his face or force physical intimacy.  
**Light / shade:** One practical amber key from camera-right; cooler fill on shadow side. Add a narrow inner rim on the side closest to lamp. Cast shadows fall onto nearby wall and floor.  
**Sound / transition:** Background music momentarily softens. Hard cut on Nico's acceptance.

### SHOT 035 — Nico accepts the role
**Audio cue:** “Va bene.”  
**Set:** `casa_matteo_party`.  
**Frame / camera:** Close-up of Nico; slow short push. Keep Sofia's shoulder as soft foreground to preserve their spatial relationship.  
**Blocking / acting:** Nico hesitates, checks Lorenzo's direction with his eyes, then gives a small nod. This is the choice point: do not make him look purely innocent. He wants the social attention.  
**Light / shade:** Split between warm practical and cooler shadow. The warm side feels seductive, shadow side foreshadows consequence.  
**Sound / transition:** Subtle low-frequency hit under the nod, not a loud trailer boom. Cut to selfie.

### SHOT 036 — The staged social post
**Audio cue:** “Sofia pubblica una storia. Una vostra foto.”  
**Set:** Party / phone insert.  
**Frame / camera:** Tight phone UI. Sofia's hand holds the phone; Nico appears in the live photo beside her. Keep both faces framed naturally. Text overlay: “Finalmente qualcuno che mi capisce.”  
**Blocking / acting:** Sofia taps post with a practiced thumb action. Nico leans in for the photo, attempting a relaxed smile. Hands must wrap the phone correctly.  
**Light / shade:** Phone UI is bright but not clipped; party lamps blur behind. A tiny warm specular line travels across phone glass as it tilts.  
**Sound / transition:** Camera shutter / post confirmation as restrained SFX. Cut to Lorenzo seeing the post.

### SHOT 037 — Lorenzo understands
**Audio cue:** “Lorenzo vede la storia sul telefono.”  
**Set:** Same party, same geometry.  
**Frame / camera:** Close insert of Lorenzo's phone, then close-up on his face. Rack focus from the posted story to his eyes.  
**Blocking / acting:** His jaw tightens slightly. He locks the phone, exhales, looks once toward Sofia and Nico, then turns away. No fist clenching or exaggerated rage.  
**Light / shade:** Warm lamp highlight on one temple, cool fill on face. Let him move from the warm pool toward a darker exit lane.  
**Sound / transition:** Music remains, but a small jacket / chair movement becomes audible. Cut to him leaving.

### SHOT 038 — Sofia's smile is not for Nico
**Audio cue:** “Sofia guarda le notifiche e sorride. Tu pensi che stia sorridendo per te. Non è così.”  
**Set:** `casa_matteo_party`.  
**Frame / camera:** Medium close two-shot. Nico is in the near plane, Sofia slightly behind and sharp after a rack focus.  
**Blocking / acting:** Nico looks at Sofia with hopeful uncertainty. Sofia smiles at her phone notification, not at Nico; her eyes stay on the screen. Nico slowly realizes her attention is elsewhere, but does not fully understand yet.  
**Light / shade:** Screen glow on Sofia's lower face; warm practical stays as general key. Nico's face is slightly softer and darker. No glamour sparkle.  
**Sound / transition:** Notification ping. Hard cut to Monday corridor.

---

## SEQUENCE 07 — THE OVERHEARD CONFESSION

### SHOT 039 — Monday corridor and vending machines
**Audio cue:** “Lunedì mattina sei in corridoio.”  
**Set:** `liceo_corridor`.  
**Frame / camera:** Follow shot from behind Nico as he approaches the vending-machine zone. Use doorframes / a noticeboard as foreground depth. Sofia and her friends are visible ahead.  
**Blocking / acting:** Nico walks with a light, confident step at first. He sees Sofia and begins to angle toward her. Background students pass naturally in a separate lane.  
**Light / shade:** Cool morning daylight, overhead panel fill. Slight reflected highlight on vending machine glass; do not make it neon-bright.  
**Sound / transition:** Corridor ambience, vending compressor hum. Cut to gossip pair.

### SHOT 040 — The conversation before Nico arrives
**Audio cue / dialogue:** “Allora? Tu e Nico state insieme?” / “Ma no, dai.”  
**Set:** `liceo_corridor`.  
**Frame / camera:** Medium two-shot of Sofia and her friends, framed with vending machine edge on one side. Nico is not yet visible.  
**Blocking / acting:** Friend asks while holding a drink; Sofia answers casually, glancing at her phone. The friend watches her face, not the camera. Speaker lip-sync follows each line.  
**Light / shade:** Soft corridor key, mild cool shadow under the vending machine canopy. Keep faces clean and readable.  
**Sound / transition:** Their voices are natural, not whispered theatrically. Cut to Nico entering listening position.

### SHOT 041 — The truth reaches him
**Audio cue / dialogue:** “Mi serviva solo per far ingelosire Lorenzo. E ha funzionato benissimo.” / “E Nico? Ci è cascato?” / “Secondo te?”  
**Set:** `liceo_corridor`.  
**Frame / camera:** OTS behind a foreground student / doorframe toward Sofia's group, then cut to Nico in close profile, partially concealed by corridor architecture. Do not show an impossible camera through a wall.  
**Blocking / acting:** Sofia laughs softly, friend joins. Nico freezes mid-step. His eyes shift toward them; his hand lowers from a greeting that never happens. No dramatic gasp.  
**Light / shade:** Sofia's group remains in even daylight; Nico's face is partly crossed by a natural doorframe shadow. Do not use a theatrical spotlight. His eyes must remain visible.  
**Sound / transition:** Corridor ambience briefly narrows around Nico; no horror sting. Cut to his withdrawal.

### SHOT 042 — He leaves without confronting her
**Audio cue:** “Nico rimane fermo. Non dice niente. Si allontana senza farsi vedere.”  
**Set:** `liceo_corridor`.  
**Frame / camera:** Medium tracking from the side as Nico backs away one step, turns and walks in the opposite direction. Camera does not chase aggressively.  
**Blocking / acting:** He swallows, eyes lower for a moment, then he composes himself and moves. Keep walk cycle foot-planted and speed realistic.  
**Light / shade:** Nico moves from daylight into a cooler corridor patch. Cast shadow follows ground plane; contact shadow remains tight.  
**Sound / transition:** Footsteps and distant bell. Cut to phone.

### SHOT 043 — Sofia's message and Nico's reply
**Audio cue / dialogue:** “Ehi, stasera ci sei?” / “Lascia perdere.” / “Ma che ti prende?” / “Lo sai benissimo.” / “Non montarti la testa.”  
**Set:** Phone insert / `liceo_corridor` or quiet stair landing.  
**Frame / camera:** Insert sequence of incoming and outgoing messages; alternate with Nico's close-up after the final message. Do not put tiny illegible message text on the phone.  
**Blocking / acting:** Nico types slowly, stops once, sends. His grip tightens after Sofia's reply. He does not throw the phone.  
**Light / shade:** Cool screen key on hand and lower face, neutral school fill. Keep phone text high contrast and large.  
**Sound / transition:** Soft haptic / message tick only. Cut to Lorenzo entering frame.

### SHOT 044 — Lorenzo's quiet knife
**Audio cue / dialogue:** “Allora, nuovo arrivato.” / “Che vuoi?” / “Volevo solo ringraziarti.” / “Per cosa?” / “Per avermi fatto capire quanto facilmente Sofia possa usare qualcuno.”  
**Set:** `liceo_corridor`.  
**Frame / camera:** Two-shot from side with clear eyelines, then OTS from behind Lorenzo toward Nico, then Nico's restrained reaction.  
**Blocking / acting:** Lorenzo enters Nico's path without touching him. He speaks calmly, one hand in pocket or holding backpack strap. Nico turns chest and head toward him, guarded. Lorenzo gives a small knowing smile and leaves. Nico stays still one beat after he exits.  
**Light / shade:** Side daylight makes a clean cheek shadow. Lorenzo moves through a light patch; Nico stays in cooler shade. No villain backlight halo.  
**Sound / transition:** Quiet footstep exit. Hard cut to Tuesday social-media pressure.

---

## SEQUENCE 08 — THE INTERNET TURNS ON HIM

### SHOT 045 — The meme appears
**Audio cue:** “Qualcuno ha pubblicato un meme. Aggiornamento disponibile: Nico due punto zero.”  
**Set:** Phone insert.  
**Frame / camera:** Full-frame phone insert with a clean before/after comparison. Make sure Nico's before and after pictures match the actual designed character. Use restrained typography, not oversized meme stickers.  
**Blocking / acting:** Nico gives a brief reflex laugh, then scrolls down to the comments.  
**Light / shade:** Phone screen is the key. Room/corridor behind remains dark enough for focus but not crushed.  
**Sound / transition:** A quiet social notification, then low room hum. Cut to comments.

### SHOT 046 — The comments are no longer funny
**Audio cue:** “Ma è davvero lui? Sembra un'altra persona. Secondo me usa qualche filtro.”  
**Set:** Phone insert / close face.  
**Frame / camera:** Insert of comments, then close-up on Nico with phone just below frame. Rack focus to the eye that stops moving.  
**Blocking / acting:** His smile fades. Thumb slows, then stops. He lowers the phone a few centimetres as if wanting to hide it.  
**Light / shade:** Screen catchlight remains but becomes less flattering; cool shadow covers more of the face. Avoid over-crushing cheek and jaw.  
**Sound / transition:** Notification sounds reduce rather than multiply. Cut to corridor photos.

### SHOT 047 — Everyone has a phone
**Audio cue:** “Ogni volta che entri in una stanza, qualcuno ha già il telefono in mano.”  
**Set:** `liceo_corridor`.  
**Frame / camera:** Moving medium shot tracking beside Nico. One foreground phone briefly crosses the near edge of frame, another student lifts a phone at mid-depth, a small group glance and whisper. Keep Nico's face unobstructed.  
**Blocking / acting:** Nico changes path slightly to avoid a student, notices a phone aimed at him, then looks down and keeps walking. The students' gestures are small and individual.  
**Light / shade:** Cool school lighting; phone screens create tiny local highlights only. Character shadows remain consistent with ceiling panels / windows.  
**Sound / transition:** Camera-shutter tick, murmurs, footsteps. Cut outside school.

### SHOT 048 — Leo has had enough
**Audio cue / dialogue:** “Oh, tutto a posto?” / “Adesso ti ricordi che esisto?” / “Dai, non fare così.”  
**Set:** `liceo_corridor` entrance / exterior threshold.  
**Frame / camera:** Medium two-shot near the school gate. Frame Nico on one side and Leo on the other with a visible gap. Use a gentle lateral truck, not a push-in.  
**Blocking / acting:** Nico approaches with a casual hand lift; Leo does not match it. Leo's shoulders stay turned partly away. Nico notices and lowers his hand.  
**Light / shade:** Overcast / late-day neutral key with cool ambient fill. Avoid golden-hour sentimentality. Ground shadows are soft, direction consistent.  
**Sound / transition:** Exterior street ambience, distant traffic. Cut to Leo's explanation.

### SHOT 049 — The friendship breaks
**Audio cue / dialogue:** “Quando ti cercavo io, non avevi tempo. Adesso che ti stanno tutti dietro, hai bisogno di un amico?” / “Ci vediamo.”  
**Set:** Same exterior threshold.  
**Frame / camera:** OTS behind Nico toward Leo for the main accusation; reverse close-up on Nico; then medium shot of Leo leaving.  
**Blocking / acting:** Leo's voice stays controlled. He looks at Nico for the first half, then breaks eye contact before leaving. Nico's mouth opens slightly but no answer comes. Leo picks up / adjusts his backpack and walks out of frame.  
**Light / shade:** Keep Leo in the brighter side for the first lines, then he crosses out of the lit pool. Nico remains where he is, in a cooler shadow. No symbolic spotlight.  
**Sound / transition:** Footsteps fade. Cut to phone countdown.

### SHOT 050 — The remaining time
**Audio cue:** “Un giorno e dodici ore rimanenti.”  
**Set:** Phone insert, exterior.  
**Frame / camera:** Tight screen insert; shallow DOF focuses on the remaining-time label. The school gate and Leo's retreat are blurred in the background.  
**Blocking / acting:** Nico's thumb does not tap. He just stares.  
**Light / shade:** Screen is cool and local. Use a soft natural sky fill.  
**Sound / transition:** A subdued digital tick. Hard cut to final party night.

---

## SEQUENCE 09 — THE FINAL PARTY / THE TIMER EXPIRES

### SHOT 051 — Revisit the same party space
**Audio cue:** “Venerdì sera. Sono quasi le undici e cinquantatré.”  
**Set:** Exactly the same `casa_matteo_party` geometry used for SHOT 001 and first party.  
**Frame / camera:** Match the opening angle / visual geometry, but reverse the emotional emphasis: Nico enters the composition in a darker edge zone, while Sofia and Lorenzo occupy the warm practical pool.  
**Blocking / acting:** The party continues around them. Nico does not move toward Sofia. He sees her with Lorenzo and stops.  
**Light / shade:** Preserve the same practicals but lower the perceived warmth on Nico through position and grade. His face remains readable. Warm inner rim occurs only where a real practical edge reaches him.  
**Sound / transition:** Reuse the party ambience motif from SHOT 001, slightly filtered and less welcoming. Cut to Sofia and Lorenzo.

### SHOT 052 — Sofia chooses Lorenzo
**Audio cue:** “Sofia è lì. Ti vede, ma non viene a salutarti. È impegnata a parlare con Lorenzo.”  
**Set:** `casa_matteo_party`.  
**Frame / camera:** Medium two-shot Sofia/Lorenzo in the warm zone; Nico is a soft silhouette / separated plane in the background or edge of frame. Rack focus from Nico to Sofia and Lorenzo.  
**Blocking / acting:** Lorenzo places an arm around Sofia's shoulders. Sofia does not pull away, but do not make the gesture sensual or celebratory. They continue their conversation. Sofia notices Nico briefly and then turns back.  
**Light / shade:** Warm practical key on Sofia/Lorenzo, cool ambient fill; Nico's zone is darker and less saturated. Shadows remain grounded.  
**Sound / transition:** Party chatter and music. Cut to the video again.

### SHOT 053 — The repeated video, now with full context
**Audio cue:** “No, ragazze, ma secondo voi mi piace davvero Nico? Era solo per far ingelosire Lorenzo.”  
**Set:** Phone video insert, matching SHOT 003.  
**Frame / camera:** Same portrait framing and same clip as the cold open. Repeat exactly enough visual information for recognition, but this time hold on the friend asking “Ma lui ci ha creduto?” and Sofia's answer.  
**Blocking / acting:** Sofia is relaxed and amused; no villain grin. Friend leans in; another friend glances at Sofia. Lip-sync only within phone video.  
**Light / shade:** Same recorded-video warm key and colour temperature as first appearance. The consistency makes the video feel real, not a newly invented clip.  
**Sound / transition:** Same phone-video compression texture; cut to Nico's hand.

### SHOT 054 — The message hits again
**Audio cue:** “Il tuo telefono vibra. Trasformazione in scadenza: sette minuti.”  
**Set:** Party / phone insert.  
**Frame / camera:** Phone close-up, then Nico's face reflected in screen.  
**Blocking / acting:** Nico reads the warning, turns the screen off and slowly looks toward the bathroom corridor.  
**Light / shade:** Screen briefly lights the fingertips and nose / lower cheek. Warm party light stays behind him.  
**Sound / transition:** Single vibration pulse and soft warning tone. Cut to time-passage montage.

### SHOT 055 — Show the seven-minute passage
**Audio cue:** The narration moves from the warning to Nico leaving the room and reaching the bathroom.  
**Set:** `casa_matteo_party`.  
**Frame / camera:** A compact montage of three motivated visual time markers: (1) wall clock hand / phone timer moves forward; (2) one group leaves and the room cluster changes; (3) a cup is moved from a full table to a nearly empty table while the party light shifts subtly. Use separate shots, not one accelerated artificial clock graphic.  
**Blocking / acting:** Nico remains in the room only as a recurring background anchor, progressively more detached. No character teleportation.  
**Light / shade:** Same practical sources, but the room becomes slightly quieter and darker as people leave. Do not turn the party into a different location.  
**Sound / transition:** Song changes / fades, footsteps to corridor, one low tick. Cut to bathroom.

### SHOT 056 — Alone with the mirror
**Audio cue:** “Vai in bagno. Ti guardi allo specchio.”  
**Set:** `bagno_nico` if the intended home bathroom is used; for Matteo's party, create a matching `bagno_matteo` variant or a coherent party-house bathroom extension. Do not teleport from Matteo's party into Nico's home bathroom.  
**Frame / camera:** Medium rear three-quarter shot, Nico enters, closes door and faces mirror. Camera remains inside the room; mirror reflection must match pose exactly.  
**Blocking / acting:** He braces both hands on the sink, looks at his reflection, then relaxes one hand. He is not crying or shouting.  
**Light / shade:** Cold overhead practical as key; weak warm spill from the door gap as a tiny secondary edge. Shadow under brow and chin. Mirror highlight is narrow; skin remains matte.  
**Sound / transition:** Party music becomes muffled through the door. Sink / room tone. Cut to timer.

### SHOT 057 — Thirty seconds
**Audio cue:** “Ti restano trenta secondi.”  
**Set:** Bathroom phone insert.  
**Frame / camera:** Extreme close-up of timer; use a clean digital overlay with readable digits. Then cut to Nico's eye reflected in the screen glass.  
**Blocking / acting:** His fingers grip the phone edge. A tiny tremor is acceptable; avoid uncontrolled shaking.  
**Light / shade:** Screen cool key, overhead practical fill. Keep the display emissive but below clipping.  
**Sound / transition:** Sparse low ticks, each quiet. Cut to mirror close-up.

### SHOT 058 — Countdown and transformation reversal
**Audio cue:** “Dieci secondi. Il tuo viso inizia a cambiare. Tre. Due. Uno.”  
**Set:** `bagno_matteo`.  
**Frame / camera:** Mirror close-up. Use a restrained slow push that stops before the face fills the frame. The transformation reversal is a sequence of subtle controlled design changes: hair silhouette returns, facial proportions return, skin detail returns. Do not morph randomly or distort the skull.  
**Blocking / acting:** Nico watches without moving his head. At “uno”, he exhales and lowers his eyes slightly. The reflection is perfectly synchronized.  
**Light / shade:** Keep the same bathroom key and shadow direction before and after; only the character design changes. The lighting must not pretend to cause the transformation. No magical beam, particles or glitter.  
**Sound / transition:** Soft digital shutdown, then near-silence for a beat. Cut to door opening.

### SHOT 059 — Nobody stops him
**Audio cue:** “Torni in sala. Qualcuno ti guarda. Una ragazza sussurra: ‘Aspetta... ma non era Nico?’”  
**Set:** `casa_matteo_party`.  
**Frame / camera:** Medium shot as Nico exits the bathroom corridor into the party. A foreground guest briefly crosses the frame, revealing Nico's old appearance.  
**Blocking / acting:** One girl glances, whispers to a friend; another student gives a short laugh. Sofia looks once, then turns back to Lorenzo. Nico stands just long enough to register their response, then moves toward exit.  
**Light / shade:** Party practicals stay warm but do not spotlight Nico. His face is partly in cool ambient shadow; the old appearance is still fully legible.  
**Sound / transition:** Party track returns to normal level; chatter continues as if nothing happened. Cut to exterior / Monday.

---

## SEQUENCE 10 — MONDAY / THE NEXT TRANSFORMATION

### SHOT 060 — Back in the old classroom position
**Audio cue:** “Lunedì mattina. Sei seduto in fondo alla classe.”  
**Set:** `liceo_aula`.  
**Frame / camera:** Match the composition of SHOT 006, but use a slightly more closed frame and more negative space around Nico. The same seat, desk and window establish visual continuity.  
**Blocking / acting:** Nico sits in the same place. He is not dramatically collapsed; he writes one line, stops and looks toward Leo. Leo is on the other side of the classroom, occupied with another student.  
**Light / shade:** Cool daylight similar to the opening classroom shot, but subtly lower saturation. Desk shadows are consistent with the earlier scene.  
**Sound / transition:** Page turn and classroom murmur. Cut to phone.

### SHOT 061 — Followers disappear
**Audio cue:** “Il tuo profilo Instagram sta perdendo follower. Il video di Sofia ha superato centomila visualizzazioni.”  
**Set:** Phone insert.  
**Frame / camera:** Insert with follower count reducing in restrained increments; a visible view count on the video. Keep the UI large and readable.  
**Blocking / acting:** Nico scrolls once, stops, then closes the app. No frantic swiping.  
**Light / shade:** Cool screen glow, neutral classroom fill. Face reflection in phone glass is faint.  
**Sound / transition:** One quiet notification and then none. Cut to Leo.

### SHOT 062 — The distance remains
**Audio cue:** “Leo è seduto dall'altra parte dell'aula. Non vi parlate più.”  
**Set:** `liceo_aula`.  
**Frame / camera:** Long-lens-feeling two-plane composition: Nico foreground out of focus, Leo mid-background in focus with another student. Rack focus briefly from Nico to Leo, then let it return to Nico.  
**Blocking / acting:** Leo laughs at something another student says, but does not look toward Nico. Nico glances, waits, then looks down.  
**Light / shade:** Window key from side; keep Leo readable, not hidden. Foreground DOF is deliberate, not accidental blur.  
**Sound / transition:** Classroom noise remains normal. Cut to app notification.

### SHOT 063 — Assignment offer
**Audio cue:** “La tua prova è terminata. Vuoi assegnare la prossima trasformazione a qualcun altro?”  
**Set:** Phone insert.  
**Frame / camera:** Straight-on screen insert with clean fictional app UI. First line appears, then second line. Do not animate an excessive glow.  
**Blocking / acting:** Nico's thumb remains off the screen. He studies the message and locks the phone.  
**Light / shade:** Cold screen key; narrow specular line on glass; hand shadow over lower bezel.  
**Sound / transition:** Single low digital ping. Cut to first-year student.

### SHOT 064 — Someone else is invisible
**Audio cue:** “Qualche banco più avanti c'è un ragazzo del primo anno. È uno di quelli che nessuno nota.”  
**Set:** `liceo_aula`.  
**Frame / camera:** Medium shot down the desk row. Foreground students talk in pairs; the first-year student sits slightly behind them, separated by a natural gap. Camera slowly tracks toward him.  
**Blocking / acting:** He watches classmates interact, looks down at his phone, then notices the advertisement. His body language echoes Nico's opening but is not a copy-paste pose.  
**Light / shade:** Cool window light, soft top fill; leave a little negative space around him. No spotlight or exaggerated isolation.  
**Sound / transition:** Pencil / notebook sounds. Cut to the same ad.

### SHOT 065 — The cycle repeats
**Audio cue:** “Vuoi diventare il ragazzo più attraente della tua scuola?” / “Trasformazione programmata. Attivazione: ore zero zero. Durata: sette giorni.”  
**Set:** Phone UI insert.  
**Frame / camera:** Close insert, match composition and UI of SHOT 011 / SHOT 015. The first-year student's thumb enters frame and hesitates before pressing.  
**Blocking / acting:** He looks once toward his classmates, sees nobody noticing him, then taps SÌ.  
**Light / shade:** Same cool phone glow as Nico's activation, but with a slightly darker surrounding falloff. Preserve UI clarity.  
**Sound / transition:** Reuse the same activation tone from the earlier scene. Cut to black.

### SHOT 066 — Final sting
**Audio cue:** “Nuova trasformazione attivata. Perché, a quanto pare, non eri il primo. E non sarai nemmeno l'ultimo.”  
**Set:** Black / minimal UI.  
**Frame / camera:** Full black for a short phrase pause, then the words appear in controlled type. No camera movement.  
**Blocking / acting:** None. This is the only intentional full visual pause in the ending.  
**Light / shade:** No glow cloud. Text is crisp; use a restrained low-intensity accent only if matching the app's UI language.  
**Sound / transition:** Low confirmation tone. Let the final narration breathe, then end cleanly.

### SHOT 067 — Final audience question
**Audio cue:** “Quanto saresti disposto a cambiare per essere desiderato?”  
**Set:** Black title card.  
**Frame / camera:** Minimal full-frame title. Highlight only one key phrase, not every word.  
**Blocking / acting:** None.  
**Light / shade:** Typography only. No particle FX.  
**Sound / transition:** Music resolves into a quiet, unresolved note. End after the spoken question; the comment CTA can follow if present in the final narration audio.

---

# 5. CHARACTER ACTING DIRECTIVES — SHOT PERFORMANCE

Use the repository's acting system (`emo`, `gaze`, `react`, `gesture`, `speaker`) rather than manually keyframing random blinks or unrelated mouth flaps.

## Nico — acting progression

| Phase | Face / eye behaviour | Body / gesture | Avoid |
|---|---|---|---|
| Invisible | attentive but inward; gaze often down or toward social group | small weight shifts, hands on pencil / phone, shoulders relaxed but closed | slumped caricature, constant sad face |
| Before activation | bored-curious scroll; eyes track ad | thumb scroll, one eyebrow lift, short laugh | exaggerated surprise |
| New appearance | surprise → self-check → cautious confidence | touch hair / cheek, straighten posture, walk more openly | runway model swagger, broad grin |
| First attention | curious, pleased, slightly self-conscious | brief eye contact, phone check, half-smile | constant smirk |
| Fake relationship | tempted, calculating, hopeful | glance to Lorenzo, then Sofia; small nod | passive innocence; Nico is choosing to participate |
| Betrayal | stunned / wounded / controlled anger | hand lowers, breath catches, no immediate confrontation | screaming, tears too early, huge jaw drop |
| Social pressure | guarded / suspicious / tired | phone close to body, path changes, gaze down | panic animation on every notification |
| Leo confrontation | defensive, then ashamed | hand gesture stops midway, shoulders drop slightly | shouting match |
| Expiration | resigned, tense, observing | grips phone, braces at sink, stillness at countdown | dramatic shaking / magic beam |
| Monday | quiet, emotionally contained | looks at Leo, does not approach; closes app | instant emotional recovery |

## Sofia — acting progression

- School first approach: genuinely curious for a beat; social smile, eyes remain alert.
- Party: controlled warmth, casual physical proximity, easy phone use.
- Fake-couple request: the smile becomes strategic; keep her posture open and her tone casual.
- Corridor confession: no awareness of Nico; she laughs naturally with friends. Do not make her look at camera.
- Final party: she notices Nico briefly but chooses the social conversation with Lorenzo. No guilt performance.

## Leo — acting progression

- Early classroom: surprised, amused, teasing but supportive.
- After Nico receives Sofia's attention: quiet observation, not jealousy.
- Outside school: his body turns partly away before he speaks. Voice / expression controlled.
- Monday: normal interaction with another student, deliberately not seeking Nico's eyes.

## Lorenzo — acting progression

- First party: he sees the social post, notices the tactic and chooses to leave.
- Corridor: he speaks in a calm, slightly cutting manner. No physical intimidation.
- Final party: he is at ease beside Sofia. He is not required to gloat at Nico.

---

# 6. LIGHTING RECIPES — APPLY PER ENVIRONMENT

These are artistic recipes, not fixed hardcoded RGB values. Keep final values under the current `channels/italiano.json` palette gate and test with the repo's `scripts/palette.mjs`.

## L1 — Italian liceo daylight
- **Key:** large soft window source from camera-left or camera-right, motivated by actual window location.
- **Fill:** low neutral ceiling bounce; never equal to the key.
- **Shadow:** soft directional desk / shoe / chair shadows; stronger contact core under feet and furniture.
- **Inner rim:** cool-violet / soft neutral only on the edge facing the window; keep it within the sprite silhouette.
- **Highlights:** narrow hair-strand highlight, small eye catchlight, slight reflection on floor and board.
- **Atmosphere:** no visible fog inside normal classroom unless windows show a strong shaft.

## L2 — Nico bedroom night
- **Key:** phone screen cool blue, local and close.
- **Fill:** very weak warm desk lamp / hallway spill.
- **Shadow:** face shadow from brow / nose and phone-holding hand; bed and wall contact shadows.
- **Inner rim:** only where the warm lamp or door spill catches a silhouette edge.
- **Highlights:** phone glass, eye catchlight, one or two hair strands.
- **Bloom:** none on phone UI; text stays crisp.

## L3 — Bathroom mirror
- **Key:** overhead bathroom practical, cool-neutral.
- **Fill:** soft wall bounce from tile; keep a shadow under chin and brow.
- **Rim:** narrow edge from door spill if visible; no fake white outline.
- **Highlights:** mirror edge, tap metal, small wet-skin specular only at the water droplets; skin otherwise matte.
- **Reflection:** synchronized pose and correct left/right orientation.

## L4 — Party house amber/violet
- **Key:** practical lamp / pendant, warm amber.
- **Fill:** low violet-blue ambient from room / night window.
- **Rim:** warm inner rim on the lamp-facing contour; if the character moves out of the lamp pool, rim fades accordingly.
- **Shadows:** distinct chair / sofa / shoe contact; practical-lit cast shadows to the side opposite the lamp.
- **Highlights:** glass rim, phone edge, hair glints, small lamp core.
- **Bloom:** lamp bulbs and any small decorative string lights only. Never bloom the entire character.

## L5 — Betrayal corridor
- **Key:** cool ceiling / window light, slightly more directional than earlier corridor scenes.
- **Fill:** reduced; keep both eyes visible.
- **Rim:** cool edge from far window where motivated.
- **Shadows:** Nico may stand partly in a doorframe shadow, but the shadow line must be produced by geometry / lighting rather than painted arbitrarily across the face.
- **Highlights:** phone screen and vending-machine glass, controlled.

## L6 — Final countdown
- **Key:** bathroom overhead practical plus cool phone screen.
- **Fill:** low; preserve the face silhouette and eye line.
- **Rim:** a very narrow warm door-spill inner rim, fading as Nico closes the door / moves away from it.
- **Shadows:** mirror frame, sink, jaw / brow, hand-to-phone contact.
- **Bloom:** none on timer digits; do not blur the countdown.

---

# 7. ENVIRONMENTAL ANIMATION — NO DEAD BACKGROUNDS

Every set must feel occupied, but background motion must not steal focus.

### Classroom
- One student writes / turns a page, one adjusts a backpack, one quietly talks to a desk partner, one looks toward the door.
- The wall clock moves subtly if visible.
- Window curtain / blind movement only if there is a believable breeze and geometry allows it.
- No loop where all extras blink or turn at the same frame.

### Corridor
- Small clusters with distinct conversational turns.
- One student crosses the frame in a separate lane, never through a principal character.
- Noticeboard papers remain fixed unless a person touches them.
- Do not fill the corridor with random walkers during close dialogue.

### Bedroom
- Phone screen changes only when the UI changes.
- A desk practical is stable; no flickering bulb unless story-motivated.
- Curtains and objects do not move without a source.

### Party
- Background groups move conversationally, not like a dance-club loop.
- One guest gets a drink, another puts a cup down, a third checks their phone.
- Keep background loops phase-offset and seeded per shot.
- Do not reuse the same extras in duplicated positions or with identical accessories.
- Do not let any extra occlude Nico, Sofia or Lorenzo on a dialogue beat.

### Phone / UI
- Notification appears once per scripted event.
- Screen contents never jump to unrelated messages.
- Follower count changes in a small number of readable steps.
- No arbitrary random message generation.

---

# 8. SOUND AND EDITING DIRECTION

The narration must remain the dominant audio source. Follow the Italian channel configuration: narration at 1.0, SFX and ambience at the configured low levels; the v15 SKILL also sets a ceiling of 10% of narration and requires ducking under voice.

## Sound motifs

- **Transformation app:** one restrained two-note digital confirmation motif; reuse identically at activation and final student's activation.
- **Phone messages:** quiet vibration / tick, not repeated notification spam.
- **Classroom:** room tone, chair movement, pencil, page, distant bell.
- **Corridor:** shoes, distant voices, vending-machine hum, door movement.
- **Party:** low music bed, crowd murmur, cup placement, occasional laugh. No lyric music that competes with Italian narration.
- **Betrayal:** do not use horror stingers. Let the dialogue / silence create the discomfort.
- **Countdown:** sparse low ticks, no loud alarm.
- **Final reveal:** the app activation sound should be the same as the protagonist's first activation. That sonic repetition communicates the cycle.

## Cutting rules

- Cut on Italian phrase / clause boundaries wherever possible.
- Use hard cuts as default. Use whip only for motivated scene transitions, not every time the story changes location.
- Avoid repeating camera move categories back-to-back.
- Keep OTS and two-shots in dialogue scenes; use inserts for phone information only when it advances the plot.
- Do not cover every sentence with a new shot if a connected action is still playing. Conversely, never leave a character frozen through a long narration phrase.
- A wide shot must have blocking: characters enter, meet, cross or separate. No statue lineup.

---

# 9. REMOTION IMPLEMENTATION NOTES

## Authoring model

- Build the episode as a storyboard first, then map beats into the existing Episode / recipes / Stage architecture.
- Use `channel: "italiano"` and the repo's 30 fps setting.
- `storyboard.json` must contain transcript-derived contiguous start/end values. The prose storyboard IDs above are not JSON beat indices or timecodes.
- Existing `Beat` types support environment, framing, cast, time-of-day, face, emotion, speaker, reaction, gaze, gesture, insert, transition, camera direction and seed. Use these existing fields first.
- If a beat requires a prop, extra light or a custom UI overlay not expressible in `Beat`, implement it through the current `ShotSpec` / Stage extras path or a minimal typed extension. Do not build a parallel animation framework.
- Reuse existing camera and acting utilities. Keep per-shot randomness seeded; do not use one shared random seed for every shot.

## Environment registration

Create and register missing sets only after inspecting the current `ENVS` registry. Proposed new sets:
- `liceo_corridor`
- `liceo_aula`
- `camera_nico`
- `bagno_nico`
- `casa_matteo_party`
- `bagno_matteo` (may be a variant of the party-house environment)

Every new set must have:
- real geometry with floor, walls, door openings and visible depth;
- environment-specific background colour and fog range;
- `grade` with exposure / contrast / saturation / tint / vignette tuned to Italian palette;
- `light` with `rim`, `shade`, `shadeAmt`, `lightDir` set coherently;
- character tint;
- an `AMBIENCE` key;
- a wide camera test and close / OTS still tests;
- a passing palette gate.

## Episode build order

1. Verify the current repository's SKILL and actual runtime; do not rely on stale documentation.
2. Inspect / map existing character looks and set assets.
3. Build the new environments and render wide still tests first.
4. Lock the lighting and grade before creating all shot beats.
5. Create the final Italian TTS transcript and phrase timings.
6. Author `storyboard.json` from phrase timings, using this document's shot order and visual direction.
7. Run TypeScript checks and storyboard lint.
8. Render stills for every beat / every important expression.
9. Review all faces in FaceLab and inspect close, OTS and wide framing.
10. Render low-resolution preview and check the whole video with narration.
11. Fix acting / lighting / camera / continuity issues, then render final MP4.

---

# 10. QUALITY-ASSURANCE GATES — DO NOT SKIP

A video is not complete because TypeScript compiles. The actual stills and MP4 must be inspected.

## A. Story and continuity
- [ ] The cold-open party and final party are recognizably the same room and furniture layout.
- [ ] The cold open and repeated Sofia video are the same clip, not two different recordings.
- [ ] The seven-day activation / expiry timeline is consistent.
- [ ] The passage from seven minutes remaining to thirty seconds remaining is shown with a time-passage montage.
- [ ] Nico's before / after / reverted design is the same character identity.
- [ ] The mirror reflection matches head turn, hand pose, timing and gaze.
- [ ] Sofia's behaviour is manipulative but grounded; she is not suddenly a different character.
- [ ] Nico's choice to fake a relationship is visibly his own decision.
- [ ] Leo's disappointment develops gradually and remains consistent.
- [ ] The first-year student's activation mirrors the first activation without looking like a duplicate Nico.

## B. Character / rig / acting
- [ ] No face is constantly smiling during sad, hostile or anxious narration.
- [ ] No dialogue mouth-flap during pure voice-over narration.
- [ ] Direct dialogue speaker is the only active lip-sync character.
- [ ] Listener eye contact and body orientation are correct.
- [ ] Turns rotate the entire face: eyes, brows, mouth and nose.
- [ ] Hands have real pose orientation and follow forearms.
- [ ] Phone grip / cup grip / backpack strap grip is plausible.
- [ ] No detached hands / feet, intersecting limbs, wall clipping or object penetration.
- [ ] Shoes stay planted; no foot sliding or floating.
- [ ] Walks have anticipation, weight transfer, foot contact and purposeful destination.
- [ ] No random arm swings, repeated idle loops or simultaneous identical blinks.

## C. Lighting / rendering
- [ ] Key-light direction is consistent with cast-shadow direction.
- [ ] Every standing character has a cast shadow and tight contact core.
- [ ] No character floats above the floor or desk.
- [ ] Inner rim is clipped inside the sprite silhouette; no white/pale outer halo.
- [ ] Highlights describe material (hair, phone glass, metal, eye catchlight), not random decoration.
- [ ] Bloom appears only on practical light cores / justified emissive elements.
- [ ] Faces stay readable in dark scenes.
- [ ] Hero eyes and mouth remain crisp under DOF.
- [ ] No DOF halo, green ghosting, soft sprite alpha or low-resolution ink edges.
- [ ] No overexposed phone screen, lamp, window or forehead highlight.
- [ ] Palette gate passes after every new environment / grade change.

## D. Camera / composition
- [ ] Camera is physically inside each set, never outside a wall.
- [ ] OTS foreground is a back-of-head silhouette and does not compete with speaker.
- [ ] No row of extras at one depth; stagger background groups.
- [ ] Wide shots have movement / blocking and no more than the channel's permitted number of extras.
- [ ] Close / OTS / two-shot balance meets Italian channel config.
- [ ] No identical camera move category on consecutive shots.
- [ ] Every phone insert is readable and correctly oriented.
- [ ] Every character remains within frame during gestures and turns.

## E. Audio / edit
- [ ] Italian narration is the dominant track and correctly synchronized.
- [ ] All cuts are checked against the transcript phrase boundaries.
- [ ] No shot exceeds the channel maxShot setting.
- [ ] SFX and ambience stay under the configured mix limits and duck beneath speech.
- [ ] No SFX masks a consonant, name, punchline or reveal.
- [ ] Party music never competes with narration.
- [ ] Final activation audio motif matches the first activation motif.

## F. Final deliverables
- [ ] `storyboard.json` with real transcript timings.
- [ ] Episode registered in `src/Root.tsx` using the existing naming convention.
- [ ] Still contact sheet for the full episode.
- [ ] FaceLab sheet for the used cast / expressions.
- [ ] Palette gate report.
- [ ] TypeScript and storyboard-lint PASS.
- [ ] Preview MP4 reviewed visually and audibly from beginning to end.
- [ ] Final MP4 rendered from the reviewed storyboard.

---

# 11. FINAL ART-DIRECTION PRINCIPLE

The episode must look like one coherent cinematic world, not a collection of unrelated pretty shots.

Before transformation, Nico is framed as part of the room but not part of the social groups. After transformation, the room begins to look toward him, but the camera must gradually reveal that this attention is superficial. During betrayal, the same spaces become emotionally colder through blocking, focus and lighting—not through arbitrary filters. At the final party, return to the opening composition so the audience recognizes the same world, now from Nico's changed emotional position. The final first-year student repeats Nico's original isolation in a new frame.

**Core visual idea:** the camera first shows Nico wanting to be seen; later it shows him being watched; finally it shows him being ignored again. Let composition, gaze, spatial separation and motivated lighting tell that story.

---

# 12. REPOSITORY REFERENCES USED

The following are the implementation sources checked while preparing this storyboard. The current repository files are the technical authority; if the branch changes, re-read them before production.

- Repository: https://github.com/gdboy8777-source/toon25d-remotion-style
- `SKILL.md` (v15): https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/SKILL.md
- Italian channel config: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/channels/italiano.json
- Style bible: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/docs/STYLE_BIBLE.md
- Storyboard beat types: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/src/episode/types.ts
- Shot recipes: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/src/episode/recipes.ts
- Stage: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/src/style/Stage.tsx
- Environment registry: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/src/style/envs/index.tsx
- Character rendering / inner rim: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/src/style/characterCanvas.ts
- v15 audit: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/docs/AUDIT_V15.md

**Verification note:** The repository's current README, v15 SKILL, Italian channel JSON, `Beat` type, `Stage`, environment registry, character renderer and v15 audit were inspected. The repository was not cloned, dependencies were not installed, and no render was run as part of writing this storyboard. This document is a production blueprint, not a claim that the new sets or episode have already been implemented or tested.
