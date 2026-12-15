---
name: history-pov-longform-kit
description: End-to-end 16:9 widescreen (1920x1080) Long-Form Historical "What If" POV production studio and Remotion + Three.js 2D-card-in-3D-world engineering skill. Use whenever the user asks to brainstorm historical What-If POV topics, write 12-20 minute English scripts with ElevenLabs voice tags, design custom historical 2D characters and expressions, build textured 3D sets with cinematic lighting, generate 16:9 storyboard strips, or audit code/renders against STRICT_LONGFORM_CONTRACT.md.
---
# History POV Longform Kit

Complete creative, visual, and technical production system for building high-retention **16:9 Widescreen (1920x1080 / 4K, 30 fps) Long-Form Historical "What If" POV Thrillers** (12 to 20 minutes) using stylized 2D vector card characters inside detailed, textured Three.js 3D worlds rendered with Remotion.

## When to Use

- Brainstorming new Historical "What If" POV topics across the 4 sub-genre rotations.
- Writing 12 to 20 minute English scripts using the 5-Step Master Blueprint and ElevenLabs voice tags.
- Designing custom historical 2D card characters with era/class dress codes, 20+ facial expressions, and prop grip geometry.
- Upgrading 3D sets with PBR surface textures, 3-point warm/cold lighting, Act-by-Act color scripts, atmospheric depth fog, and 3-layer parallax.
- Generating scene-by-scene 16:9 storyboard strips and Remotion/Three.js scene files (`episodes/<name>/`).
- Auditing scripts, sets, characters, camera cuts, audio mixes, or renders against `strict_rules/STRICT_LONGFORM_CONTRACT.md`.

## Mandatory Reference Map (Read Before Acting)

Always read the specific reference file for the active step and print `READ OK: <path>` before writing scripts, storyboards, or code:

1. **Contract & Zero-Shortcut Rules:** `strict_rules/STRICT_LONGFORM_CONTRACT.md`
2. **Script, 5-Step Blueprint, Voice Tags & Audio Mix:** `references/longform_script_and_audio.md`
3. **Environment Textures, Lighting, Color Script & Compositing:** `references/visual_detail_and_lighting.md`
4. **Custom Historical Characters, Era Rules & Expressions:** `references/custom_characters_and_expressions.md`
5. **16:9 Camera Blocking, 4-6s Visual Pacing & Storyboard Strip:** `references/camera_and_longform_pacing.md`

## Core Channel Identity & Locked Niche

- **Locked Niche:** Historical "What If" & Second-Person POV Thrillers ("What If You Survived [Historical Event/Era] With [Unfair Advantage]?").
- **Sub-Genre Rotation (Every 4 Episodes):**
  1. Survival / Escape Thriller (e.g., *What If You Woke Up on the Titanic With Infinite IQ?*)
  2. War / Tactical Strategy (e.g., *What If You Commanded 300 Spartans With Modern Tactics?*)
  3. Mystery / Undercover Investigation (e.g., *What If You Were a Detective in Victorian London With Modern Forensics?*)
  4. Moral Dilemma / Emotional Drama (e.g., *What If You Were Trapped in Pompeii 1 Hour Before It Erupted?*)
- **Recurring Channel Easter Egg:** A crooked brass coin with a filed notch on its edge carried across every episode.
- **Shorts-to-Long Dual Growth:** Every 12 to 15 minute script is structured into 4 clear Acts (3 to 4 minutes each) that can be exported individually as teaser chapters or combined into the flagship 16:9 long-form feature.

## Non-Negotiable Production Standards

1. **Zero Shortcuts:** Never build flat untextured walls, never place literal signboard labels on rooms (show location via props and architecture), never leave 2D characters floating without ground contact shadows and directional rim light, and never hold a static camera longer than 6 seconds.
2. **Preserve `kit/` Integrity:** Work inside a project working copy (`episodes/<name>/` at the same folder depth as `examples/pirate_ship/` so `../../kit/` imports stay valid). Never modify `kit/` without explicit user approval.
3. **The 4 User Approval Gates:** Stop and obtain explicit user approval at:
   - **Stop 1 - Topic & Hook:** Verified historical event, unfair advantage, anchor object, and emotional companion/stakes.
   - **Stop 2 - Full Script + Voice Tags:** Complete 12-15 min second-person script verified via `wc -w`, clean voice script, and ElevenLabs tagged script.
   - **Stop 3 - 16:9 Set & Lighting Stills:** One `960x540` preview still + one `1920x1080` full-detail set still per major location before animating.
   - **Stop 4 - Final Master Video:** `episodes/<name>/<name>_en_1080.mp4` + 3-line PASS/FAIL audit summary (`checks.ts`, `flaw_scan.py`, `cam_dump.cjs`, `ebur128`).

## Gotchas

- **Do Not Apply 60s Shorts Word Limits to Long-Form:** Long-form episodes target 1,950 to 2,400 words (13 to 16 minutes at ~145 WPM), NOT 205-235 words.
- **Audio Mixing Default Trap:** When calling `audio/sound.py`, always pass `--music-lu 20 --duck-db 8` explicitly; the default music level is too loud for narrative dialogue.
- **NoCaptions Master Rule:** Always render a silent `NoCaptions` master first and run `flaw_scan.py` on it before burning subtitles or muxing audio via `ffmpeg -c:v copy`.
