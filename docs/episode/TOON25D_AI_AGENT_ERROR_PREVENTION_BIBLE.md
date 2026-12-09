# TOON25D — AI AGENT ERROR PREVENTION BIBLE
## Production safeguards for the Italian Dark Teen episode

**Episode:** *E se diventassi il ragazzo più attraente della scuola… per 7 giorni?*  
**Engine:** `gdboy8777-source/toon25d-remotion-style`  
**Target:** Remotion + Three.js 2.5D world, procedural 2D inked characters  
**Channel:** `italiano`  
**Frame rate:** 30 fps, read from the channel configuration  
**Purpose:** Prevent visual, animation, storytelling, lighting, continuity, audio, implementation, rendering and delivery failures before they appear in the final MP4.

---

# 0. ABSOLUTE PRODUCTION CONTRACT

This document is a prevention layer, not a replacement for the repository. The repository's current `SKILL.md`, channel configuration, TypeScript types, registered components, existing QA scripts and this episode's approved storyboard are the implementation authorities.

## Priority order when instructions conflict

Use this order. Never silently choose the easier or older instruction.

1. Current source code and TypeScript types on the checked-out branch.
2. Current `SKILL.md` and the selected `channels/italiano.json` configuration.
3. Current executable lint / QA gates and their actual behavior.
4. The approved episode storyboard and character bible.
5. Current audit documents that match the checked-out version.
6. Older README sections, old demos, old screenshots and old audit notes.
7. General animation conventions.

**Important repository-version warning:** The current `SKILL.md` identifies itself as v15, while the introductory README text still contains older version descriptions. The repository also contains historical implementation notes. Do not copy a rule from an older README/audit if the current v15 SKILL or live code has superseded it. In particular, never reintroduce a pale/white outer character halo. The supported warm rim treatment is internal to the character silhouette; verify the current renderer before using any lighting field.

## Non-negotiable rules

- Do not redesign the Toon25D art direction.
- Do not replace the 2D inked character rigs with generic 3D humans.
- Do not flatten the 3D world into static 2D backgrounds or use CSS scale as a fake camera.
- Do not use generative-AI images as final character sprites or environment backgrounds. Follow the repository's procedural/code-based workflow.
- Do not invent undocumented schema fields, enum values, component names, look IDs, environment IDs, camera properties or lighting controls.
- Do not guess missing audio timecodes. Derive timing from the final Italian TTS audio and transcript.
- Do not claim a visual or technical gate passed unless it was actually run and its output inspected.
- Do not declare the video finished after TypeScript compilation alone. Review stills and the full rendered MP4 with sound.
- Do not fix one shot by breaking continuity in another shot.
- If a check fails, stop and fix it. Do not hide, bypass, weaken, delete or hard-code around a failing gate.

## Fail-closed policy

When the agent is uncertain about a character look, emotion enum, environment, hand pose, prop, camera field, renderer option or lighting behavior:

1. Inspect the current implementation and type definitions.
2. Search for a working existing example.
3. Test the smallest isolated example.
4. Render and inspect it.
5. Only then use it in the episode.

If a feature is unsupported, report the limitation and use a supported alternative. Never fabricate a feature or silently substitute a low-quality approximation.

---

# 1. REPOSITORY, VERSION AND IMPLEMENTATION ERRORS

| ID | Possible mistake | Prevention rule |
|---|---|---|
| R01 | Agent follows an outdated README example instead of current code. | Read the current `SKILL.md`, `channels/italiano.json`, `src/episode/types.ts`, `src/episode/recipes.ts`, `Stage`, `Actor`, `Post`, `characterCanvas` and environment registry before implementation. |
| R02 | Old halo guidance is copied back into the character renderer. | No white, pale, blurred or sticker-like outline outside the silhouette. Use only the currently implemented internal rim treatment and verified scene integration. |
| R03 | Agent invents a new `look`, `env`, `face`, `gesture`, `cam` or `emo` value. | Verify every identifier against the current registry or TypeScript union. Unknown values must fail before rendering. |
| R04 | Storyboard JSON uses a field from an old example that the current schema does not support. | Treat `src/episode/types.ts` as the schema authority. Validate all episode data against it. |
| R05 | A documented behavior has no actual caller. | For each required feature, trace it from storyboard field → compiler → recipe → renderer. Grep for the field and verify it is consumed. |
| R06 | A new field is added but ignored by the renderer. | Add a focused test or a before/after still that proves the field changes the render. A comment or documentation statement is not proof. |
| R07 | Duplicate object keys silently overwrite characters or settings. | Search for existing keys before adding IDs; run TypeScript and inspect registries after edits. |
| R08 | Duplicate emotion mappings make two emotions visually identical. | Search `EMOTION_FACE` / emotion maps for aliases. Each used emotion must have a distinct visible expression and motion. |
| R09 | New environment is missing from one registry. | Register it consistently in environment registry, framing recipes, channel mapping, ambience map, QA and episode data. |
| R10 | A new set renders but has no ambience. | Add and verify a matching `AMBIENCE` key for every new environment. Do not allow an indoor room tone to leak into another location. |
| R11 | A new character accessory breaks close-ups or OTS shots. | Render every new look with close, medium, wide and OTS recipes before using it. Check face visibility, head framing, hands and props. |
| R12 | Agent edits engine code unnecessarily and destabilizes existing episodes. | Reuse existing architecture. Make the smallest isolated extension. Run regression stills for current demos and channel examples after engine changes. |
| R13 | A code path passes TypeScript but crashes at render time. | Run `npm run check`, render the affected test composition, render a still sheet and run the actual episode. Type safety is necessary but not sufficient. |
| R14 | A config threshold is copied into several scripts and drifts. | Keep one source of truth in `channels/italiano.json`. Read values from config rather than duplicating numeric thresholds. |
| R15 | Agent reports success without evidence. | Maintain an evidence log: command, exit code, output file, frames inspected, problems found and fixes applied. State explicitly what was not verified. |

---

# 2. STORY, SCRIPT AND CONTINUITY ERRORS

## Narrative integrity

| ID | Possible mistake | Prevention rule |
|---|---|---|
| S01 | Visuals contradict what the Italian narration says. | Every shot must link to the exact narration phrase or dialogue line it illustrates. Do not add a different action because it looks more cinematic. |
| S02 | A shot shows a character reacting before they know the information. | Track who knows what and when. Reaction starts only after the character sees, hears or infers the relevant event. |
| S03 | The same event is shown twice as if it happened twice. | Mark flashbacks, replays and callbacks explicitly. The cold-open video and the later repeated video must be the same recording. |
| S04 | The cold open and the final party look like different houses. | Reuse the same party geometry, furniture, practical lights and entrance paths. Change only camera, blocking, grade and acting to change the emotional meaning. |
| S05 | Seven-day transformation timing becomes confusing. | Preserve the approved timeline: previous Friday activation scheduled for midnight; Saturday transformed; first party Saturday; Monday confession; Tuesday meme and fallout; following Friday final party; expiry at midnight; following Monday next activation. |
| S06 | Countdown jumps from seven minutes to thirty seconds without elapsed time. | Add a visible time-passage montage: clock, song change, guests leaving, cups moved, room energy changing. Do not imply seven minutes elapsed in one continuous shot. |
| S07 | Character changes clothes, hairstyle or props between adjacent shots without a reason. | Maintain a continuity sheet per scene. Track wardrobe, backpack, phone, jacket, cup, screen state, hair and transformation state. |
| S08 | Nico's transformed face looks like a different actor. | Preserve core identity: head silhouette family, eye spacing, skin tone, facial identity, ink weight and recognizable features. Change only approved attractiveness details and posture. |
| S09 | Nico's emotional arc skips steps. | Preserve the approved progression: self-conscious → surprised → intoxicated by attention → complicit → humiliated → isolated → disturbed. |
| S10 | Sofia turns into a cartoon villain. | Keep manipulation casual and socially plausible. Use phone focus, timing, brief smiles, eye direction and dismissive micro-reactions; avoid exaggerated evil expressions. |
| S11 | Leo suddenly becomes hostile without a build-up. | Show progressive withdrawal: fewer gestures, shorter eye contact, more physical distance, delayed responses. Do not jump straight to shouting. |
| S12 | Lorenzo becomes a caricatured bully. | Keep him controlled and socially confident. Use a short cutting line, restrained posture and a measured look. |
| S13 | The first-year student looks like a duplicate Nico. | Give the student a distinct silhouette, hair, clothes, proportions and staging while echoing Nico's original isolation. |
| S14 | Ending accidentally becomes happy or redemptive. | Do not add a romantic reconciliation, hug, apology payoff or comforting reunion. The ending must remain unsettling and imply the cycle repeats. |
| S15 | The final hook promises something absent from the video. | Final question must refer to the actual seven-day transformation premise. Do not promise a sequel or reveal not supported by the story. |
| S16 | Visuals over-explain a line and remove the mystery. | Let one clear visual carry the beat. Avoid adding explanatory icons, text, arrows and symbols when expression or staging can communicate it. |
| S17 | A character acts outside their established motivation. | Before every important action, ask: what does this character want in this moment, what are they hiding, and what visible behavior reveals it? |
| S18 | Scene order changes during editing and breaks chronology. | Use scene IDs and a locked story timeline. If a sequence is moved, re-check all props, countdowns, day labels, character states and knowledge continuity. |

## Episode-specific continuity locks

- The first and final party are the same location and same night-space design, separated by the seven-day story interval.
- The video sent to Nico is the same Sofia recording that is later referenced; do not generate a second contradictory take.
- The transformation countdown starts and ends at the scheduled midnight boundary.
- The transformation lasts seven days. The final reversal happens at midnight on the following Friday.
- The first party happens on the first Saturday after transformation; the final party is the following Friday.
- Monday is the overheard confession. Tuesday is the meme / social fallout. Following Monday is the old appearance and next-user activation.
- Phone UI and follower counts must not contradict the narration or each other.
- Nico's old, transformed and reverted states must remain unmistakably the same person.

---

# 3. AUDIO, TTS AND PHRASE-SYNCHRONIZATION ERRORS

| ID | Possible mistake | Prevention rule |
|---|---|---|
| A01 | Shot timings are invented before the final TTS exists. | Do not assign final frame ranges until the final audio is supplied and transcribed. Use transcript-derived phrase timings. |
| A02 | STT mishears Italian names or dialogue. | Manually verify Nico, Sofia, Leo, Lorenzo, Matteo and every punctuation / speaker boundary against the audio. |
| A03 | English-only model or wrong language setting is used. | Use the Italian pipeline and explicit `--lang it --model medium` as documented in the current repository. |
| A04 | Cuts occur in the middle of a word or clause. | Use phrase boundaries as the cut grammar. Check cuts with `narration-law.py` and the channel's tolerance. |
| A05 | A shot stays static for a long sentence. | Split long phrases into multiple visual beats / framings while preserving phrase meaning. Respect `maxShot` from channel config. |
| A06 | Very short fragments produce flicker-like edits. | Merge fragments that are too short to express a visual idea, respecting the configured `minBeat`; do not force one cut per tiny STT fragment. |
| A07 | Shot durations ignore the configured target distribution. | Read live `channels/italiano.json`; target its median shot range and maximum, then run storyboard lint. Do not hard-code a conflicting target. |
| A08 | Mouth moves during voice-over narration. | During narration-only voice-over, no dialogue lip-sync. Character performs emotion-appropriate physical acting only. |
| A09 | Listener lip-syncs while another character is speaking. | Only the active visible speaker lip-syncs. Listener remains alive with listening expression and natural micro-reactions. |
| A10 | Phone-video Sofia is not animated as the speaker. | Within the phone video, Sofia is the visible speaker and must lip-sync to the recorded line. Nico outside the phone does not lip-sync. |
| A11 | Dialogue mouth uses one generic open shape for every emotion. | Use emotion-shaped talk: smile-talk, sad-talk, angry-talk, restrained / sarcastic talk. Validate each in FaceLab and in motion. |
| A12 | Lip-sync starts late or ends after the audio. | Align mouth envelope to the dialogue interval, including first phoneme and final closure. Test at normal speed and frame-by-frame. |
| A13 | Mouth is open between dialogue lines. | Close or settle mouth naturally at line end; do not leave idle jaw movement during pauses. |
| A14 | Narrator voice and character dialogue sound like separate unrelated recordings. | Keep one consistent Italian narrator voice if that is the chosen production design. Dialogue character lip-sync follows the words even when one narrator voices all roles. |
| A15 | Italian names / contractions / punctuation are pronounced unnaturally. | Listen to the final TTS. Correct text and pronunciation in the source script; do not patch timing visually around an incorrect TTS. |
| A16 | Narration is clipped at the beginning or end. | Check first and last audio frames, fades, mux offsets and final duration. The opening must begin cleanly; final CTA must not be cut off. |
| A17 | SFX masks consonants, names or the twist. | Narration is primary. Follow current channel audio levels; duck all ambience / SFX under speech. No transient may cover a word or reveal. |
| A18 | Party music competes with narrator. | Keep music as low, filtered bed; side-chain / duck beneath narration. Check on laptop speakers and headphones. |
| A19 | Every action has an unnecessary sound effect. | Use sparse, motivated SFX only for scene changes, phone UI, meaningful movement or emotional transition. No constant cartoon pings. |
| A20 | Missing environment ambience silently reuses the wrong room tone. | Add and verify one correct ambience key per new set, then listen to each environment transition. |
| A21 | Audio is not actually embedded in the final render. | Follow the repository's documented mux process. Verify the exported MP4 has audible narration and correct total duration. |
| A22 | Captions are enabled accidentally or use broken Italian glyphs. | Respect `captions:false` unless captions are explicitly requested. If enabled, test accented characters, apostrophes, punctuation and safe margins. |

---

# 4. CHARACTER DESIGN, IDENTITY AND ANATOMY ERRORS

## Character consistency

- Nico must remain recognizable before, after and after reversal.
- Never change face shape, eye spacing, skin color, body scale or outline thickness between adjacent shots without story reason.
- Do not let clothing, hair, backpack or accessories randomly change between cuts.
- Sofia, Leo and Lorenzo must keep consistent hairstyles, outfits, colors, proportions and signature accessories.
- Keep all school characters age-appropriate. Do not sexualize teenage characters or use adult-coded body proportions / poses.
- Do not make Nico grotesque, filthy or a humiliating caricature before transformation. He is an ordinary teenager, not a joke design.
- Do not make transformed Nico look like a different ethnicity, age or character.

## Anatomy and rig checks

| ID | Possible mistake | Prevention rule |
|---|---|---|
| C01 | Head is a perfect circle and lacks jaw / chin. | Follow the repository's current egg-head construction and proportion rules. Verify close crops against existing approved character looks. |
| C02 | Neck is a flat tube or disappears into shirt. | Use tapered neck, collar overlap and directional neck shadow. Check front, 3/4 and profile. |
| C03 | Eyes are different sizes or one eye fills white. | Render all used faces together with FaceLab. Inspect both eyes, pupil placement, lids, highlight and canvas state reset. |
| C04 | Eyes stare through the other character or at camera without reason. | Use explicit gaze targets and body-facing direction. Dialogue partners look at each other unless the script indicates avoidance. |
| C05 | Head turns but mouth / nose / brows stay front-facing. | A head turn must transform the entire face as one coherent perspective system: eyes, brows, nose, mouth and facial hair. |
| C06 | Hair becomes a flat polygon or changes between angles. | Build readable strands, clumps, direction, highlights and consistent back/profile representation. Test close, medium, OTS and wide. |
| C07 | Eyebrows float, flatten or detach from expression. | Attach brows to the face orientation and expression state. Verify in rotated-head frames. |
| C08 | Mouth disappears behind moustache, beard or accessory. | Test all accessories with talking, smiling and profile faces. Keep the mouth readable. |
| C09 | Sunglasses / hats hide emotion in an important beat. | Avoid face-obscuring accessories in critical emotional close-ups. If required, design an alternate angle. |
| C10 | Body and head proportions drift between shots. | Reuse the same look key and approved scale. Do not redraw proportions per shot. |
| C11 | Character size changes due to camera framing and is mistaken for body scale. | Keep world scale fixed; solve framing with camera position / lens, not arbitrary actor rescaling. |
| C12 | Limbs detach, intersect or bend backward. | Render gesture tests from front, 3/4 and side. Check joint placement and limb continuity frame-by-frame. |
| C13 | Hands are circles with thumb stubs. | Use actual supported hand shapes and correctly oriented fingers / palm. Match hand pose to gesture and forearm direction. |
| C14 | Left and right hands swap or mirror incorrectly. | Track character-local left/right through body turns and camera reversals. Verify in screen space after camera movement. |
| C15 | Feet are generic blobs and slide. | Use readable sneaker / shoe construction, sole and heel; follow planted-foot rules. |
| C16 | Feet detach from lower legs during turns. | Keep ankle, shoe and leg transforms connected. Render full-body turn tests. |
| C17 | Body floats or has a single circular shadow. | Use both cast shadow and tight contact core, consistent with the set key light. |
| C18 | Character intersects another character. | Run body separation / `declump` on every compiled shot. Principals do not overlap through torso / head unless intentional physical contact is storyboarded. |
| C19 | Character clips into desks, doors, walls or furniture. | Validate all actor world coordinates against collision / clearance volumes and render the full movement path. |
| C20 | Character changes height because of accidental `y` or seating convention. | Confirm world coordinate semantics for standing vs seated actors. Test one known reference shot before creating the full scene. |

---

# 5. HANDS, PROPS AND PHYSICAL INTERACTION ERRORS

| ID | Possible mistake | Prevention rule |
|---|---|---|
| P01 | Phone floats near hand rather than being held. | Define exact grip, wrist angle, contact point and prop parent / transform. Keep the phone's center of mass visually supported. |
| P02 | Fingers pass through phone or cup. | Use correct grip pose and hand depth order. Inspect close-up frames at 1:1. |
| P03 | Phone appears on the wrong side of Nico after a cut. | Track hand ownership and screen direction in continuity notes. |
| P04 | Phone screen faces away from the viewer during an insert. | Stage the hand / phone for readable screen plane without unnatural wrist twist. |
| P05 | Cup changes location or fill level randomly. | Track cup state and owner between shots. Do not teleport props between cuts. |
| P06 | Backpack straps pass through fingers / shoulder. | Ensure strap contact and shoulder overlap are clear. |
| P07 | Door handle, chair, desk or sink is touched without contact. | Animate hand reach, contact, grip / release and object response. No hand stops short of an object. |
| P08 | Character holds a prop with an open palm when it needs a grip. | Use the supported grip / fist pose whenever holding a phone, cup or other object. |
| P09 | Prop disappears during hand change. | Maintain prop owner / parent through transfer; render the handoff and every cut around it. |
| P10 | Tall prop is hidden behind head due to draw order. | Follow the renderer's prop ordering. Place tall props beside the head or use a world-space prop when needed. Test a close-up. |
| P11 | Prop silhouette is unclear. | Ask an uninformed viewer to identify it from the shot. Rebuild if it reads as the wrong object. |
| P12 | Repeated props have different scale or design. | Use one approved prop asset / dimensions per recurring object. |
| P13 | Phone UI is gibberish or microscopic. | Render UI as controlled Remotion / 3D overlay text. Use short, legible strings and verify at actual output resolution. |
| P14 | Fake social-media UI resembles a copyrighted exact app screen. | Use a neutral fictional social interface. Avoid exact Instagram logo / branded assets. |
| P15 | Screen brightness illuminates the whole set unrealistically. | Phone emissive is a local motivated light on fingers, chin and nearby surfaces only. Avoid full-room blue wash. |

---

# 6. ACTING, EMOTION AND PERFORMANCE ERRORS

**Act feelings, not isolated frames.** Every beat should communicate what a character wants, notices, hides or fears.

| ID | Possible mistake | Prevention rule |
|---|---|---|
| AC01 | Nico smiles constantly, including during humiliation. | Face, body, gaze and timing must match the current emotional beat. Never reuse smile as a universal default. |
| AC02 | Sofia has the same smile in every shot. | Give her distinct neutral confidence, strategic warmth, amusement, calculation and dismissal. |
| AC03 | Leo looks angry too early. | His disappointment is restrained and accumulates gradually. |
| AC04 | Lorenzo looks like a villain. | Use confidence and mild contempt, not cartoon rage. |
| AC05 | Character stands frozen while narration says they act. | During VO, give purposeful business: checking phone, shifting weight, listening, walking, putting away a cup, scanning the room, etc. |
| AC06 | Random arm / leg motion with no intent. | Every gesture must have a motivation and target. Use anticipation → action → follow-through / settle. |
| AC07 | Movement begins or stops abruptly. | Use controlled easing, anticipation and overshoot. Avoid abrupt linear start / stop unless a shock beat intentionally requires it. |
| AC08 | Every character blinks simultaneously. | Use per-shot seeded variation and independent blink timing. Avoid synchronized blinking. |
| AC09 | Idle loop repeats identically in every shot. | Use deterministic but varied per-shot idle patterns: breath, gaze, subtle weight shift, micro head motion. No repeated identical take. |
| AC10 | Listener stares blankly while another speaks. | Listener maintains active listening: gaze, small nod, breath, expression change after a beat. |
| AC11 | Both characters move their mouths simultaneously. | Only active speaker mouths. Listener reacts silently. |
| AC12 | Emotion changes before the spoken information arrives. | Time reaction to the phrase / sound event. Do not pre-react unless anticipation is intentional. |
| AC13 | Gesture has no anticipation or follow-through. | Every important gesture should have readable preparation, contact / emphasis and settle. |
| AC14 | Gesture is too large for restrained teen drama. | Use the minimum expressive amplitude that reads at frame size. No soap-opera poses. |
| AC15 | Italian gestures are wrong or stereotyped. | Use the channel's supported Italian gesture vocabulary only when motivated. Do not insert stereotypical hand gestures into every line. |
| AC16 | Character faces camera during private conversation. | Set body yaw and gaze to the partner. Avoid billboard-front posing. |
| AC17 | Character turns only the eyes while body remains pointed away. | Body orientation and gaze are separate channels; stage torso and feet toward the interaction, with eye direction as a secondary cue. |
| AC18 | Character does not look at the phone / person / object they react to. | Give every gaze a world-space target and verify its screen direction. |
| AC19 | Character emotion is conveyed by only the face. | Combine face + torso + head + hand + gaze + movement timing. |
| AC20 | Too many extras perform at once. | Animate a few meaningful background actions per shot. Keep principal acting readable. |

## Required acting validation

For each principal character, render and inspect:

- neutral-attentive idle;
- happy / amused;
- surprise;
- embarrassment;
- suspicion / calculation;
- disappointment;
- anger / irritation where needed;
- sad / hurt;
- speaking versions of every important face;
- turned-head and OTS versions;
- listening versions.

Do not assume an expression works because it looks acceptable in a static front-facing FaceLab cell. It must also work during speech, head turn, camera angle and scene lighting.

---

# 7. WALKING, SITTING AND BODY MECHANICS ERRORS

| ID | Possible mistake | Prevention rule |
|---|---|---|
| M01 | Feet slide while the character walks. | Walk phase must derive from traveled distance, not just elapsed time. Measure planted foot displacement in world space. |
| M02 | Wrong foot swings forward. | Validate gait direction: lifted foot is the one moving forward; check the current walk-cycle implementation. |
| M03 | Legs cycle while body stays stationary. | No walk cycle unless actor actually translates, except a deliberate in-place walk exercise. |
| M04 | Actor glides across floor. | Use acceleration, weight transfer, stride and deceleration. Do not linearly interpolate root position with no body mechanics. |
| M05 | Walk has no destination. | Every walk begins with a target and ends with a stop / turn / interaction. Avoid wandering. |
| M06 | Arms swing randomly or opposite to gait incorrectly. | Coordinate arm swing with leg phase and movement direction. Reduce swing for holding props or emotional tension. |
| M07 | Character stops without foot plant. | Finish the stride, plant the stance foot, transfer weight and settle. |
| M08 | Shoes float above floor. | Verify shoe sole contact through the full gait cycle. Cast shadow and contact core must stay attached. |
| M09 | Character walks through a desk / person. | Define a clear path with enough clearance; check all intermediate frames, not just the start and end. |
| M10 | Sitting character floats above chair or clips through seat. | Align pelvis, thighs, knees, feet and seat height. Check parented shadows after the sitting offset. |
| M11 | Seated torso uses an incompatible back view. | Use supported seated body / back variant. Do not tint a front torso and call it a back view. |
| M12 | Character turns without weight shift. | Add foot pivot / hips / torso / head sequencing. Avoid instant 180° sprite flip in a 3D world. |
| M13 | Walking direction and facing disagree. | Confirm body facing, gaze and movement vector intentionally; do not let actor walk backward by accident. |
| M14 | Two characters pass through each other. | Use path planning and separation. Stage pass-bys at different depths or on distinct lanes. |

---

# 8. DIALOGUE, EYE CONTACT AND SCREEN DIRECTION ERRORS

- Two people in conversation should be staged 3/4 toward one another, not both square to camera.
- Keep a clear conversational axis. Do not cross the 180-degree line between shot/reverse-shot unless the camera move visibly motivates the crossing.
- Match eyelines between close-up and reverse close-up. If Nico looks screen-right in one shot, Sofia's look-back must plausibly land screen-left in the reverse shot.
- Keep the speaker's eyes and mouth sharp under DOF.
- OTS foreground must be the actual back of a head (`back: true` where supported), dark enough not to compete. A front-facing face simply turned away reads as a ghost.
- OTS foreground must not cover the speaker's eyes, mouth or essential hand action.
- Verify OTS foreground head is inside frame; do not crop it accidentally or let it dominate half the image.
- Do not place both characters on the same screen side in reverse angles unless deliberately motivated.
- Do not change the partner's position between cuts without a movement or time cut.
- For phone-video dialogue, show Sofia inside the phone as the speaker; do not lip-sync Nico in the outer scene.

---

# 9. 2D CHARACTER INTEGRATION INTO THE 3D WORLD

| ID | Possible mistake | Prevention rule |
|---|---|---|
| I01 | Character looks like a sticker pasted on a photograph. | Integrate through scene tint, world ink interaction, directional light response, cast/contact shadow, depth and perspective. Never add a white border to solve integration. |
| I02 | Character perspective does not match the room. | Use correct world position, scale, camera perspective and horizon. Compare foot plane and head scale against nearby furniture. |
| I03 | Character does not move with 3D camera parallax. | Confirm actor is positioned in world space and reacts correctly to camera truck / dolly / orbit. No screen-space fake camera for normal acting shots. |
| I04 | Character is lit from a different direction than the environment. | Define one key-light direction per set / shot and apply it coherently to character shading and cast shadow. |
| I05 | Character outline is too thick or too thin. | Match the current approved ink-to-head-width ratio and inspect at 1:1 output crop. Do not adjust per shot to hide another issue. |
| I06 | Character texture becomes blurred / aliased. | Use sufficient adaptive sprite resolution, antialiased alpha and correct DOF dead zone. Inspect ink edges at final output size. |
| I07 | Character depth-of-field blur differs from environment. | Use the same world-space depth logic for the actor and 3D set. Avoid separate arbitrary blur values. |
| I08 | Sprite looks sharp in still but flickers in motion. | Test moving camera and moving actor at adjacent frames. Check resolution changes, alpha edges and texture disposal. |
| I09 | Character shadow is detached or floats. | Keep shadow transform coupled to actor root / foot plane. If parent offsets change for sitting, correct shadow height / placement. |
| I10 | Character is incorrectly occluded by a desk, wall or prop. | Validate depth ordering and world geometry in motion. Fix the actual geometry / layer relationship, not by painting over the issue. |
| I11 | Scene tint changes skin color unnaturally. | Apply subtle controlled scene response; compare before/after character close-ups under every grade. |
| I12 | Character has an outer glow / fringe. | Inspect both focused and defocused frames. Check alpha, DOF and bloom sources for accidental halo regeneration. |

---

# 10. LIGHTING, SHADOW, HIGHLIGHT AND POST-PROCESS ERRORS

**Lighting is a system, not a pile of effects.** Every light must have a source, direction, purpose, intensity and material response.

## Required lighting plan for every shot

Specify and verify:

1. Time of day.
2. Primary key-light source and direction.
3. Fill source and relative intensity.
4. Practical lights visible in frame.
5. Motivated rim / edge response.
6. Character cast-shadow direction.
7. Contact shadow / contact core.
8. Material highlights (hair, phone glass, metal, eye catchlight, tile, window).
9. Fog / haze only if motivated by the environment and light path.
10. Post effects: DOF, bloom, vignette, grain and tone mapping.

## Lighting error prevention

| ID | Possible mistake | Prevention rule |
|---|---|---|
| L01 | Key light direction changes randomly between consecutive shots in the same room. | Lock a lighting diagram per environment. Camera changes do not move the practical sources. |
| L02 | Shadow falls toward the key light. | Cast shadow must extend away from the actual key source. Check in world coordinates and on the floor plane. |
| L03 | Character has one round blob shadow. | Use a directional cast shadow plus a tight contact core. The contact core must be darkest nearest the shoe / body contact. |
| L04 | Character floats above floor. | Check shoe-to-floor contact, contact shadow and foot height in every walking / standing shot. |
| L05 | Contact shadow is too large or too soft. | Keep the contact core tight. Let the cast shadow stretch and soften according to source size / distance. |
| L06 | Cast shadow is detached from moving actor. | Parent / transform it correctly and inspect during walk, turn, sit and camera motion. |
| L07 | Shadow direction differs across people under one light. | Use the same set key direction for all actors and props unless a local practical light visibly affects them. |
| L08 | Rim light becomes a white/pale outer border. | Forbidden. Use the repository's supported inner rim treatment only, clipped inside the character silhouette. |
| L09 | Rim light appears on the side opposite the practical. | Match rim placement to a real back / side light. Do not add edge light for decoration. |
| L10 | Every object receives the same rim light. | Use selective material-aware edge response; do not uniformly outline every object. |
| L11 | Highlight looks like a white painted stripe. | Shape highlights according to material curvature and roughness. Hair shine follows locks; metal is sharp; skin is soft; glass is narrow and directional. |
| L12 | Forehead, nose, cheek or hair is overexposed. | Keep highlight range below clipping. Inspect face details at final resolution and under phone / party / bathroom lighting. |
| L13 | Eye catchlights appear in both eyes from impossible directions. | Choose one motivated eye-light source. Keep catchlight size and placement consistent across cuts. |
| L14 | Phone emissive lights the entire room. | Make screen light local and weak. It may affect nearby fingers, chin and cheek, not the whole background. |
| L15 | Bulb glow is enormous and looks like a sun. | Use the repository's v15 glow-size limits and inspect against character height. No giant ghost-light discs. |
| L16 | Bloom washes out the whole frame. | Bloom only motivated emissive sources / bright cores. Keep threshold and intensity restrained; inspect ink and facial detail after bloom. |
| L17 | Bloom creates a halo around characters. | Never bloom the character silhouette. Check defocused edges and post shader sampling. |
| L18 | Dark grade crushes black detail. | Preserve readable shadow information in face, hair, clothes and environment. Dark does not mean black-on-black. |
| L19 | Everything has the same purple wash. | Use the channel's measured grade as baseline; let practical warm and environmental cool sources coexist. Do not tint every pixel identically. |
| L20 | Daytime scene is graded as night. | Set the correct `tod` state for each beat and verify sun / window / ceiling light balance. |
| L21 | Warm party practicals create orange skin clipping. | Control saturation and exposure; preserve skin tone under amber. |
| L22 | Cool corridor lighting turns faces grey / dead. | Use subtle fill / bounce and preserve skin readability while maintaining cool ambience. |
| L23 | Volumetric beams appear without a source. | Add haze / dust beams only where a visible lamp, window or spotlight motivates them. |
| L24 | Dust particles cover faces or look like pimples. | Keep particles outside the head radius and out of key facial / dialogue zones. |
| L25 | Fog hides skyline / background geometry. | Use proper fog settings for sky / distant meshes. Check whether non-fog materials need `fog={false}` or appropriate far distance. |
| L26 | Reflection does not match object / character. | Verify reflection direction, timing, pose, gaze and handedness. Never use a random duplicated character in a mirror. |
| L27 | Mirror reflection behaves like a portal. | Reflection must be a matched representation of the same room and character. No delay or independent expression. |
| L28 | DOF blurs hero eyes or lip-sync mouth. | Focus on the active subject's world-space eye / head target. Maintain a suitable focus dead zone. |
| L29 | DOF focus target is measured by wrong depth metric. | Follow the current camera / post pipeline's focus metric. Test with near, hero and far objects. |
| L30 | Bokeh discs are too large or distract from acting. | Use restrained lens settings. Never allow bokeh to erase faces, UI or important props. |
| L31 | Foreground blur re-creates pale halos. | Inspect blurred character edges after DOF. Fix alpha / sampling / highlight weighting, not with another outline. |
| L32 | Color-channel post effect creates green / colored ghosting. | Never mix blurred and unblurred samples incorrectly. Test per-channel offsets from base samples and inspect high-contrast edges. |
| L33 | Lens vignette closes too much around faces. | Keep central facial performance readable. Vignette is subtle and motivated, not a black tunnel. |
| L34 | Grain obscures fine ink lines. | Grain remains subtle and stable. Check at output resolution and avoid temporal crawling. |
| L35 | Highlights / shadows flicker between frames. | Ensure light values, exposure, noise and random values are stable over time. Seed animation per shot. |
| L36 | New environment is too bright / too saturated. | Run the palette gate after every new environment and after major grade changes. Do not judge by monitor appearance alone. |

## Material highlight guide

- **Skin:** broad, soft, low-intensity highlights; no plastic forehead shine.
- **Hair:** directional strand / clump highlights; maintain the established ink language.
- **Phone glass:** narrow specular streak and controlled reflection; keep UI legible.
- **Metal handles / fixtures:** compact sharper highlight, correct metallic response.
- **Wood / laminate desks:** subtle grain and broad sheen; do not make every desk glossy.
- **Tile / bathroom surfaces:** controlled specular response, never mirror-like unless wet / polished.
- **Fabric / hoodie:** mostly matte, slight fold shadow; avoid latex-like highlights.
- **Eyes:** small catchlights with consistent source direction; preserve pupil visibility.

---

# 11. CAMERA, LENS AND COMPOSITION ERRORS

| ID | Possible mistake | Prevention rule |
|---|---|---|
| CAM01 | Camera is actually a CSS zoom / scale change. | Use the real 3D camera system for world-space dolly, truck, orbit, crane or other supported move. |
| CAM02 | Camera moves through walls or outside the room. | Validate camera endpoints and full interpolation path against set bounds. Render a top / side debug view if needed. |
| CAM03 | Camera passes through a character / prop. | Check the complete camera path, not only start and end positions. Add collision-aware route or change framing. |
| CAM04 | Same camera move repeats back-to-back. | Track `camKind` across cuts and use a different supported move category for consecutive shots. Do not add random movement just to satisfy variety. |
| CAM05 | Move feels like a motorized linear tween. | Use the repository's operator easing / snap language. Motivate start, settle and end. |
| CAM06 | Handheld shakes every shot. | Handheld is purposeful and seeded per shot. Do not use the same shake amplitude / pattern on every cut. |
| CAM07 | Dutch angle is decorative. | Use only for motivated loss of control / disorientation. Keep normal conversations level. |
| CAM08 | FOV distortion enlarges face or phone unnaturally. | Use appropriate lens / FOV for framing. Keep phone inserts and close-ups natural. |
| CAM09 | Focus is on background instead of the active speaker. | Target the active speaker's eyes / head. Re-check focus after camera move or actor movement. |
| CAM10 | DOF makes all background unreadable. | Retain enough environmental context. DOF isolates, not erases, the scene. |
| CAM11 | Wide shots look like a static character lineup. | Build group blocking, clear paths, staggered depth and environmental activity. |
| CAM12 | Every shot is a close-up and geography disappears. | Add purposeful establishing / geography shots within the channel's wide-shot limit. Match-screen position across adjacent shots. |
| CAM13 | Overhead / top-down crane used without story reason. | Avoid high-angle spectacle unless the narrative explicitly calls for vulnerability or geography. |
| CAM14 | Character head is clipped during a turn or gesture. | Check motion overshoot and all key poses within frame; allow head / hand safe margins. |
| CAM15 | Phone insert is too small to read. | Use a dedicated insert or tracked UI close-up. Keep text large enough at actual 1080p output. |
| CAM16 | OTS foreground shows the wrong side of a head. | Use true back-of-head treatment where supported, dark tint and hair-cap / whorl detail. Never use a front face simply rotated away. |
| CAM17 | OTS foreground hides the speaker. | Keep foreground head edge controlled and speaker eyes / mouth fully visible. |
| CAM18 | Shot/reverse-shot reverses screen direction. | Maintain the conversational axis and consistent left/right eyelines. |
| CAM19 | Camera reframes after actor movement with no motivation. | Give camera a reason to follow, reveal, isolate or reorient. Avoid automatic face-tracking on every shot. |
| CAM20 | Camera path causes parallax inconsistent with the set. | Use world geometry and real perspective; compare foreground / midground / background motion. |

---

# 12. ENVIRONMENT, ITALIAN CULTURE AND BACKGROUND ACTING ERRORS

## Italian school authenticity

Do not accidentally build an American high school. A believable contemporary Italian liceo can include:

- ordinary painted corridors and classroom doors;
- noticeboards, timetable sheets and school notices;
- radiators, windows, blinds and ceiling fixtures;
- desks, chairs, bags, pencil cases and notebooks;
- terrazzo / tile / worn school flooring;
- realistic classroom board / interactive screen;
- vending-machine or hallway interaction only where appropriate;
- Italian signage and natural school clutter.

Do not insert long locker walls, giant sports banners, American cafeteria trays, prom decor or US-style school architecture unless a specific story element justifies it.

## Environment error list

| ID | Possible mistake | Prevention rule |
|---|---|---|
| ENV01 | Set looks like a generic empty box. | Build layered depth, architectural detail, furniture, material variation and motivated practical sources. |
| ENV02 | Environment contains random decorative clutter. | Every visible object must support location, story or lived-in realism. Avoid detail with no design logic. |
| ENV03 | New room has incorrect scale. | Compare door heights, desk dimensions, chair height, human scale and camera eye line. |
| ENV04 | Door / window / furniture is duplicated or intersects. | Use one authoritative environment layout. Inspect wide view and actor paths. |
| ENV05 | Italian school looks American. | Use Italian liceo details and avoid default locker / cafeteria / prom stereotypes. |
| ENV06 | Bedroom looks like a luxury influencer set. | Nico's room should feel plausible for a 17-year-old student: modest, lived-in and coherent. |
| ENV07 | Party looks like a nightclub. | Keep it a private home gathering: living room, kitchen connection, sofa, cups, lamp, speaker, coats, balcony / window. |
| ENV08 | Background people form a straight row. | Stage groups of 2–3, face one another, stagger depth / height / scale. Avoid a clone line. |
| ENV09 | Too many extras obscure principal action. | Respect current wide-shot crowd limits, keep hero clear and use depth-staggered clusters. |
| ENV10 | Same extra repeated with identical face / outfit. | Use cast pool variation, distinct accessories, scale and orientation. Check hats / hair / jackets for clone effect. |
| ENV11 | Extras all stare at Nico. | Only a motivated subset notices him. Some keep talking, walking, checking phones or looking elsewhere. |
| ENV12 | Background extras move in sync. | Per-shot deterministic seeds and independent action timing. No synchronized blinks / turns / gestures. |
| ENV13 | Extras are frozen statues. | Add restrained breathing, conversation, glances, page turns and small environmental actions. |
| ENV14 | Every extra is constantly animated. | Animate only a few relevant actions. Leave some background motion subtle; protect visual hierarchy. |
| ENV15 | Crowd cast is wrong for the environment. | Use each set's appropriate cast pool. Stage/backstage extras belong on stage; school students belong at school; party guests belong at party. |
| ENV16 | Background animal / passer-by appears without context. | Use animals / walkers only if the set and story support them. Do not add decorative pedestrians to an indoor school. |
| ENV17 | Environmental animation repeats on every cut. | Animate clocks, curtains, lights, phone screens, music ambience and small props only when appropriate; vary phase deterministically. |
| ENV18 | Ambient animation becomes distracting. | Keep it below principal acting hierarchy. No moving object may compete with a dialogue close-up. |
| ENV19 | Light / shadow changes although time and room are unchanged. | Keep environment lighting state consistent across connected shots. |
| ENV20 | Set camera hides important geometry behind wall. | Render a wide first and adjust camera position / height. Do not randomly move walls or hero props to rescue a bad camera. |
| ENV21 | New environment has no material texture. | Use restrained procedural texture for wood, paint, tile, fabric and floor; avoid flat unbroken colors. |
| ENV22 | Texture scale is implausible. | Keep grain / wear proportional to real object size. Do not use giant wood grain or noisy microtexture. |

## Background motion policy

- Classroom: occasional writing, page turns, looking at board, quiet whisper, chair shift; avoid every student moving at once.
- Corridor: small conversational groups, one or two walkers, a student checking a phone, distant door movement.
- Bedroom: curtain movement only if a window / airflow motivates it; phone screen changes only on a real UI event.
- Party: guests talk in small clusters, one cup lift, subtle music rhythm, occasional phone recording; no full-room synchronized dancing unless the story calls for it.

---

# 13. SCREEN UI, PHONE INSERTS AND GRAPHIC ERRORS

- Do not let UI float in arbitrary screen space if the storyboard requires a phone in-world. Match the phone plane and perspective.
- Do not show the same notification multiple times unless the script says so.
- Use readable Italian strings; never use gibberish microtext.
- Ensure text is not reversed in mirror reflections unless the reflection naturally reverses it.
- Keep phone screen brightness and reflection physically plausible.
- Keep the UI in safe title areas; no overlap with face, mouth or crucial action.
- Show follower changes only when narratively relevant. A continuously spinning count is not meaningful acting.
- Do not show invented personal information, real phone numbers, private accounts or unrelated real-world identities.
- Use a fictional generic social UI, not copied brand-specific assets.
- UI transitions should be timed to the narration / tap / notification sound. A message should not appear before the phone buzz or interaction.
- Make sure text is readable at 100% output size, not only in a zoomed editor view.
- Avoid UI collisions with other overlays. If two elements compete, declutter or move one.
- If a tracked label / UI follows a 3D object, confirm it receives the same camera perspective and DOF behavior as other in-world objects.

---

# 14. VISUAL EFFECTS AND PARTICLE ERRORS

- No random hearts, sparkles, sweat marks, anger symbols or anime FX unless explicitly approved by the established channel art direction and story beat.
- Do not add comic marks to every emotion. The tone is dark teen psychological drama, not children's slapstick.
- Particles must have a physical source: dust in a light beam, subtle haze, screen pixels / UI transition, etc.
- No particles may land on the face or look like skin blemishes.
- Effects must not obscure the actor's eyes, mouth, phone screen or prop contact.
- No excessive chromatic aberration, lens flare, bloom, shake, glitch or speed lines.
- Whip blur / chroma split is reserved for a motivated transition, not a permanent filter.
- Do not add shockwave, smoke or magic energy to the transformation unless it is explicitly part of the design. Keep the transformation visual language restrained and eerie.
- Do not let particles cross a solid wall or ignore depth / occlusion.
- Use deterministic seeds; never generate random particles differently on each render of the same frame.

---

# 15. REMOTION, TIMELINE AND CODE IMPLEMENTATION ERRORS

| ID | Possible mistake | Prevention rule |
|---|---|---|
| T01 | `start` / `end` values leave gaps or overlaps. | Keep beats contiguous and validate with storyboard lint. Every frame belongs to the intended sequence. |
| T02 | Seconds converted to frames with inconsistent rounding. | Use one frame conversion helper and the configured FPS. Check cumulative boundaries and final duration. |
| T03 | Off-by-one frame at a cut. | Verify first / last frame of adjacent `Sequence` blocks; no black frame, duplicate frame or one-frame flash. |
| T04 | Sequence length exceeds audio / composition length. | Compare total frames, audio duration and composition duration automatically. |
| T05 | Animation uses wall-clock / random data and is non-deterministic. | Use `useCurrentFrame` / deterministic frame-based values and per-shot seeded randomness. Never use uncontrolled `Math.random()` for render state. |
| T06 | Random seed is constant for every shot. | Use a stable distinct seed per shot / actor / background system. Same shot must re-render identically; different shots should not look like the same take. |
| T07 | React state / browser timers create inconsistent render frames. | Keep animation deterministic and frame-driven. Avoid runtime clock / event dependencies in render code. |
| T08 | Canvas context style leaks between drawing operations. | Reset fill, stroke, line width, alpha, transform, compositing mode and clip state before each independent draw path. |
| T09 | Canvas transform accumulates across frames. | Save / restore drawing state and reset transforms. Test both eyes, both hands and multiple character iterations. |
| T10 | Texture / material / geometry leaks memory. | Dispose resources correctly when replaced or unmounted. Check long renders and multi-shot playback for memory growth. |
| T11 | Component props mutate between shots. | Treat shot specs as immutable. Avoid shared object mutation and state leaking from previous beat. |
| T12 | Character animation drifts because it uses global composition time incorrectly. | Use shot-local time for local actions and absolute time only for intentionally continuous elements. Document which is used. |
| T13 | Handwritten easing differs across actors. | Reuse existing motion / operator curves. Do not invent a new easing function without comparing it to the kit's motion language. |
| T14 | Render uses wrong channel config. | Set `channel: "italiano"` / correct channel field exactly as current schema requires. Verify config is loaded in runtime, lint and palette gate. |
| T15 | New beat uses invalid enum and lint does not catch it. | Extend / correct lint to validate all enums against current source-of-truth unions. A lint PASS must not allow a renderer crash. |
| T16 | Episode not registered in `src/Root.tsx`. | Register composition using repository naming convention and verify it appears in Remotion Studio. |
| T17 | Episode path / audio path is wrong. | Confirm source audio exists under the repository's expected local, git-ignored audio path and is referenced by the episode. |
| T18 | Audio is not muxed after render. | Follow current repository mux pipeline; inspect final container streams and listen to output. |
| T19 | Font or accented Italian glyph missing. | Use installed / bundled font with correct glyph coverage. Render a text test for è, à, ì, ò, ù, apostrophes and curly quotes. |
| T20 | Software WebGL renderer produces different output or fails. | Use documented GPU / software GL path. Run a small render smoke test before the full episode. |
| T21 | Environment camera recipe is missing. | Add a supported recipe / explicit Stage shot for the new environment. Do not silently fall back to an unrelated set. |
| T22 | An unused prop / lighting field is assumed to work. | Trace the field to a live reader and verify in render. |
| T23 | Long final render fails near the end. | Render in tested chunks or use the documented CI / GPU process. Confirm all chunks have no frame gap / duplication. |
| T24 | Composition uses stale build output. | Clear / rebuild the relevant generated artifacts and confirm the current source hash / latest stills. |
| T25 | CSS / browser viewport changes layout unexpectedly. | Keep canvas / stage dimensions explicit and test exact target composition resolution. |

## Timing and channel constraints

Read `channels/italiano.json` at runtime. The current checked-in configuration includes:

- FPS: 30.
- Letterbox: 0.063.
- Captions: false by default.
- Median shot target: 1.6–3.4 seconds.
- Maximum shot: 5 seconds.
- Minimum beat: 0.5 seconds.
- Close / OTS / two-shot minimum share: 0.55.
- Wide shot maximum share: 0.20.
- Insert cadence: every 40 seconds.
- Narration WPM maximum: 205.
- Cut-on-words tolerance: 0.4 seconds.
- Audio configuration: narration 1.0, SFX 0.06, ambience 0.04.
- Grade target bands: value 0.24–0.53, saturation 0.10–0.38; mean value 0.38 and mean saturation 0.21.
- Acting configuration: blink interval 2.2–5.2 seconds, saccade 0.14 seconds, face blend 0.2 seconds, gesture boost 1.6.

These are the current config values, not permission to duplicate them as hard-coded constants. If the owner updates the channel config, the config wins.

---

# 16. RENDER, EXPORT AND DELIVERY ERRORS

| ID | Possible mistake | Prevention rule |
|---|---|---|
| OUT01 | Preview looks good but final resolution exposes bad edges. | Inspect at the exact final render resolution and 1:1 crop. Never approve only half-resolution previews. |
| OUT02 | Black / blank frames appear at scene boundaries. | Inspect every cut and the first / last frame of the composition. Run frame scans for low-luma / empty frames. |
| OUT03 | MP4 has wrong aspect ratio or letterbox. | Verify actual file dimensions, 16:9 frame and configured letterbox percentage. |
| OUT04 | Export has wrong FPS. | Inspect media metadata. It must match the configured channel FPS. |
| OUT05 | Final file has missing audio or wrong mix. | Verify audio stream, duration, loudness and listen to the entire MP4. |
| OUT06 | Audio and visuals drift over the episode. | Check sync at beginning, middle and end; inspect mux offsets and frame boundaries. |
| OUT07 | Final render differs from reviewed stills. | Render from the exact reviewed source / storyboard state. Record source revision and command. |
| OUT08 | One chunk is missing or repeated. | Verify chunk ranges are contiguous, non-overlapping and complete. Compare frame counts. |
| OUT09 | Color changes after export / encoding. | Review compressed MP4, not only source frames. Check dark gradients, banding, crushed blacks and saturation shifts. |
| OUT10 | Subtitle / graphic text is cut by letterbox. | Respect title-safe and subtitle-safe areas. Test at actual output aspect ratio. |
| OUT11 | Delivery includes wrong version or temporary file. | Use an explicit final filename and verify timestamp, file size, duration, resolution and checksum if available. |
| OUT12 | Agent says complete though no full MP4 was reviewed. | Completion is blocked until full MP4 has been visually and audibly reviewed. If not reviewed, report it as an unverified render, not final. |

---

# 17. AUTOMATED QA AND HUMAN REVIEW — REQUIRED GATES

Run in the repository's documented order. Confirm exact command syntax from the current `package.json` and scripts before execution.

## Gate 1 — Input integrity

- [ ] Final Italian narration file exists and plays.
- [ ] Final script matches the recorded TTS; no stale line or alternate ending.
- [ ] Transcript language is Italian.
- [ ] STT transcript manually corrected.
- [ ] Audio duration is known.
- [ ] Episode timeline matches the approved story continuity lock.

## Gate 2 — Schema / code integrity

- [ ] Current branch / `SKILL.md` version read.
- [ ] `channels/italiano.json` loaded.
- [ ] All enum values and look / environment IDs validated.
- [ ] `npm run check` passes.
- [ ] TypeScript reports zero errors.
- [ ] Storyboard lint passes.
- [ ] No duplicate registry keys.
- [ ] No dead / unread fields for new features.
- [ ] Episode is registered and visible in Remotion Studio.

## Gate 3 — Character / acting QA

- [ ] FaceLab sheet reviewed for all used characters / emotions.
- [ ] All speaking emotions reviewed.
- [ ] Close / wide / OTS look tests reviewed for each principal.
- [ ] Walk and stop cycle tested in motion.
- [ ] Hand / prop grip close-ups reviewed.
- [ ] Mirror reflection pose / gaze / handedness reviewed.
- [ ] Listener acting and dialogue eye lines reviewed.
- [ ] No identical extras / clone rows.

## Gate 4 — Environment / lighting QA

- [ ] Wide still for each new environment reviewed.
- [ ] Camera inside geometry in every shot.
- [ ] Key direction and shadow direction agree.
- [ ] Cast + contact shadows present.
- [ ] No floating shoes / bodies.
- [ ] No pale outer halo; inner rim is correctly clipped.
- [ ] Material highlights are motivated.
- [ ] Bloom does not wash faces or create giant discs.
- [ ] Fog / DOF / reflections behave correctly.
- [ ] Palette gate passes after each new environment / grade change.

## Gate 5 — Storyboard / motion QA

- [ ] Every shot corresponds to the correct narration phrase.
- [ ] No shot exceeds channel max duration.
- [ ] Channel framing shares pass.
- [ ] Cuts land within configured phrase-boundary tolerance.
- [ ] Camera move kinds do not repeat consecutively.
- [ ] Shot/reverse-shot pair reads correct eyeline / emotion.
- [ ] No action discontinuity between adjacent shots.
- [ ] No held static shot used to cover a long phrase.
- [ ] Phone inserts, video replay and app countdown are readable.

## Gate 6 — Audio QA

- [ ] Narration dominant and intelligible.
- [ ] SFX / ambience stay within configured values.
- [ ] All SFX duck under speech.
- [ ] No music masks dialogue or reveals.
- [ ] TTS pronunciation and Italian pacing checked.
- [ ] Lip-sync only on visible active speaker.
- [ ] Phone-video Sofia lip-sync correct.
- [ ] Start / end audio not clipped.

## Gate 7 — Final MP4 QA

- [ ] Full episode rendered.
- [ ] MP4 reviewed from beginning to end with sound.
- [ ] First 30 seconds reviewed frame-by-frame at cuts.
- [ ] All key reveals reviewed frame-by-frame.
- [ ] Every environment transition reviewed.
- [ ] Midpoint reviewed for quality drift.
- [ ] Last 90 seconds reviewed for timeline and final twist.
- [ ] Media metadata verified: dimensions, FPS, duration, audio stream.
- [ ] Final render came from the exact reviewed storyboard / source.

**A single failed critical gate means the episode is not final.**

---

# 18. EPISODE-SPECIFIC HIGH-RISK SHOTS

These shots have a higher error probability and must receive special manual inspection.

## H01 — Cold-open party establishing shot

Check: same party house used later; furniture layout consistent; Nico isolated but visible; crowd clusters natural; no extra obscures him; lamps motivate warm highlights; cool fill does not flatten faces.

## H02 — Phone video of Sofia

Check: phone is correctly gripped; screen readable; Sofia visibly speaks and lip-syncs; Nico outside the phone does not lip-sync; screen perspective correct; UI not mirrored or garbled; recording has a subtle phone-video look without excessive distortion.

## H03 — Nico's before / after mirror reveal

Check: reflection exactly matches Nico's pose, hand, gaze, expression and timing; horizontal reversal correct; same identity; no delayed reflection; no duplicate ghost; no hand passes through glass; bathroom light remains motivated.

## H04 — Transformation continuity

Check: activation is scheduled at midnight; transformed appearance is present on Saturday morning; countdown duration is coherent; hair, face and posture change only as approved; clothes remain continuous.

## H05 — Corridor popularity reveal

Check: background students react individually, not in unison; some do not notice him; whisperers are positioned plausibly; body / gaze orientation matches; no American-style generic hallway unless redesigned as Italian liceo.

## H06 — Sofia asks Nico to fake a relationship

Check: Sofia uses strategic warmth, not villain acting; Nico first hesitates then agrees; Lorenzo is visible / positioned as the target of jealousy; eye lines match the dialogue axis; hand / phone / body positions are continuous.

## H07 — Overheard confession

Check: Nico is not visible to Sofia's group if he is meant to overhear secretly; he pauses at a believable distance; audio source is spatially plausible; Sofia's casual laugh contrasts with Nico's reaction; do not make the friends overact.

## H08 — Leo confrontation

Check: physical distance is clear; Leo's hurt is restrained; Nico cannot appear amused; both body and gaze face each other; no accidental smile or angry shout.

## H09 — Meme / social backlash

Check: phone text is readable; meme does not use a real user's image or copied brand UI; reactions do not appear before the post; Nico's face remains visible and focused; screen brightness local.

## H10 — Seven-minute to thirty-second countdown

Check: time passes visibly; party activity changes; the same room layout remains; countdown values never go backward; phone / app numbers stay consistent; sound motif matches activation.

## H11 — Transformation reversal

Check: countdown reaches zero exactly; face reverts to approved `NICO_BEFORE` appearance; no sudden new identity; no one-frame glitch unless intentionally designed; reflection updates at the same moment; room lighting unchanged.

## H12 — Final first-year activation

Check: student is distinct from Nico; age-appropriate; not an identical model; app UI matches previous activation; final reveal is quiet and unsettling; do not add a comedic sting.

---

# 19. FAILURE SEVERITY — WHAT MUST STOP THE RENDER

## Critical — block final render / release

- Wrong story order, wrong seven-day timeline or wrong ending.
- Wrong character identity / recast / face continuity.
- Missing narration, misaligned dialogue or broken lip-sync on key shot.
- Character / prop collision, detached limb, wrong hand, floating body or severe foot sliding.
- Mirror reflection mismatch on the transformation reveal.
- White / pale outer character halo or sticker compositing.
- Camera outside / through environment geometry.
- Severe exposure clipping, crushed faces or unreadable dark scene.
- Audio missing, clipped, masked or out of sync.
- Failed TypeScript, lint, palette or required QA gate.
- Unreviewed full MP4 represented as final.

## Major — fix before final delivery

- Repeated camera move, static posing, unnatural walk, incorrect eyelines.
- Inconsistent cast / props / wardrobe / screen UI.
- Bad background crowd staging or excessive duplicate extras.
- Bloom, grain, vignette, fog or DOF too strong.
- Italian set feels culturally generic or Americanized.
- Emotion does not match narration / dialogue.
- Insert text too small or phone interface unreadable.

## Minor — polish if time allows, but do not ignore

- Small secondary prop alignment issue.
- Slightly repetitive background loop not affecting attention.
- Minor texture repetition at a distance.
- Slightly weak but still legible ambient motion.

Severity is based on viewer impact, not code difficulty. A one-line continuity fix may be more important than a complex shader upgrade.

---

# 20. REQUIRED AGENT WORK METHOD

The agent must work in controlled stages. Do not jump directly from reading the script to rendering the full episode.

1. **Inspect:** Read the current repository and this prevention bible. Confirm branch, version, config, schemas, registry and working commands.
2. **Ingest:** Read final TTS audio, screenplay and storyboard. Resolve mismatches before creating shots.
3. **Transcribe:** Run Italian STT and manually correct transcript / phrase boundaries.
4. **Continuity pass:** Build a timeline, wardrobe / prop state sheet, character knowledge sheet and location reuse sheet.
5. **Asset audit:** Inspect existing cast looks, faces, environments, props, recipes and lighting support. Reuse before adding.
6. **Prototype:** Render one close, one OTS, one wide, one phone insert, one mirror shot, one walk / stop test and one party two-shot.
7. **Approve look:** Review character identity, line quality, lighting, shadow, DOF, camera, environment and palette before scaling.
8. **Storyboard compile:** Create transcript-locked beat JSON using only supported schema fields and enums.
9. **Lint:** Run current checks; resolve all warnings that affect quality. No bypassing.
10. **Stills:** Render all stills / contact sheets, not only selected hero frames. Inspect every shot for composition and character errors.
11. **Motion tests:** Render short clips around walking, turns, phone interactions, mirror reflection, dialogue, camera moves and countdown.
12. **Full render:** Render in a reproducible documented way. Preserve chunk continuity.
13. **Audio mux:** Apply the repository's audio pipeline and verify the resulting MP4 stream.
14. **Full review:** Watch and listen to the entire MP4; inspect high-risk frames in slow motion.
15. **Fix / rerender:** Any critical or major defect returns to the relevant stage. Re-run affected QA gates after every fix.
16. **Deliver:** Provide final MP4, source episode JSON, transcript / timing file, storyboard, contact sheet, QA report and a truthful list of unverified items.

---

# 21. COPY-AND-PASTE MASTER INSTRUCTION FOR THE AI AGENT

You are the animation director, cinematographer, character animator, lighting artist, technical director and QA supervisor for this Toon25D Remotion episode.

**Your first priority is not speed. It is preventing visible errors before they enter the render.**

Before implementation, read the current repository `SKILL.md`, `channels/italiano.json`, `src/episode/types.ts`, `src/episode/recipes.ts`, `Stage`, `Actor`, `characterCanvas`, `Post`, the environment registry, current QA scripts, the approved storyboard and this Error Prevention Bible.

Treat the current repository code as the source of truth. Do not use obsolete examples or invent unsupported fields. Preserve the 2D inked characters inside real 3D environments. Do not use flat backgrounds, generic 3D humans, AI-generated final sprites, fake CSS camera zoom, speech bubbles or white / pale outer character halos.

For every shot, verify:
- correct narration phrase and story event;
- correct character identity, wardrobe, props and timeline;
- correct body direction, gaze, eye contact and emotional performance;
- believable anatomy, hand poses, object contact, walk cycle, foot planting and body separation;
- physically plausible camera position, framing, lens and move;
- coherent key, fill, motivated internal rim, cast shadow, contact core, material highlights, exposure, DOF and bloom;
- correct 2D-to-3D integration, perspective, parallax, occlusion and focus;
- natural, culturally appropriate Italian school / home / party environment;
- readable phone / UI inserts and consistent screen state;
- accurate Italian phrase timing, dialogue lip-sync and sound hierarchy.

Use transcript-derived timing. Do not invent timestamps. Use the configured 30 fps, shot grammar, palette, letterbox and audio settings from `channels/italiano.json`; do not hard-code duplicated thresholds.

Run TypeScript, storyboard lint, palette QA, FaceLab, still rendering and motion tests. Inspect all stills and the complete MP4 with sound. Do not claim a PASS without actual output evidence. A failed critical or major gate must be fixed and re-tested. If an issue cannot be verified or fixed, state it explicitly rather than hiding it.

**Never sacrifice physical correctness, emotional clarity, continuity or visual integration for extra effects or faster completion.**

---

# 22. REPOSITORY SOURCES AND VERSION NOTES

Use these current repository sources when implementing or updating this document:

- Repository: https://github.com/gdboy8777-source/toon25d-remotion-style
- Current SKILL v15: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/SKILL.md
- Italian channel config: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/channels/italiano.json
- v15 audit: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/docs/AUDIT_V15.md
- Storyboard types: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/src/episode/types.ts
- Shot recipes: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/src/episode/recipes.ts
- Stage: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/src/style/Stage.tsx
- Character rendering: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/src/style/characterCanvas.ts
- Environment registry: https://github.com/gdboy8777-source/toon25d-remotion-style/blob/main/src/style/envs/index.tsx

**Version note:** This prevention bible was aligned to the live `main` branch's current SKILL v15 and Italian channel configuration at the time of writing. If the repository changes, inspect the current files again and update the rules. Runtime config and source code always outrank hard-coded values in this document.

**Scope note:** This document is a comprehensive prevention checklist, not a mathematical guarantee that no defects can occur. The only valid proof is deterministic tests, rendered stills, motion tests and a full audio-visual review of the final MP4.
