# STRICT_LONGFORM_CONTRACT.md - History POV Longform Kit (16:9 Edition)

> Strict Anti-Shortcut Production Contract upgraded from `WinkLore/cartoon-shorts-kit` specifically for **16:9 Widescreen Long-Form Historical "What If" POV Thrillers** (`1920x1080` or `3840x2160`, `30 fps`, `12-20 minutes`, stylized 2D vector card characters inside textured PBR Three.js 3D worlds rendered via Remotion).
>
> Attach or invoke this contract at the start of every episode build. Every rule is mandatory. Zero shortcuts are permitted.

---

## 0. Non-Negotiable Ground Rules

1. **Work in a working copy - NEVER edit inside the skills folder.**
   - Copy the project into a working directory (without `node_modules/`, `public/`, `out/`).
   - **NEVER rewrite `kit/`**. Create `episodes/<name>/` at the exact same folder depth as `examples/pirate_ship/` (so `../../kit/` imports resolve cleanly) and edit only `episodes/<name>/` files. If `kit/` ever needs an extension, explain why and ask the user first.
2. **Read the required reference doc before executing any step - print `READ OK: <path>`.**
   - Never guess thresholds, hex codes, camera angles, or CLI flags from memory.
3. **Never judge your own work.**
   - After each milestone (set still, character rig sheet, act rough-cut, final master), perform an independent blind audit against `production_sheet.md` and `checks.ts`, generating one concrete fix list. At most 2 revision rounds per piece; never alter elements the user has already approved.
4. **Every user note becomes a permanent automated test.**
   - Record every user feedback rule as a numbered rule in `episodes/<name>/RULES.md` AND as a measurable `PASS`/`FAIL` assertion inside `episodes/<name>/checks.ts`. Never report "done" while any check reports `FAIL`.
5. **Log discipline and contact sheets:**
   - Redirect verbose build/render logs to files (`out/*.log`) and inspect only `tail -10` + `grep -iE "error|warn"`. Inspect visual outputs via `~960x540` contact sheets and targeted `1920x1080` detail crops (hands, eyes, rim-lights, contact shadows).
6. **Hardware and rendering safety:**
   - Verify Node, Chromium/WebGL, and Python dependencies first. Use `--gl=angle` on GPU desktops or `--gl=swangle --concurrency=1` on headless Linux/GitHub Actions. Never install system packages without explicit user permission.
7. **100% honesty:**
   - Checkers only output `PASS` or `FAIL`. Never fake a pass, suppress a warning, or invent unverified historical facts.

---

## 1. The 4 Hard Approval Gates (User Stops)

Stop and wait for explicit user approval at these 4 gates - never skip any gate:

1. **Stop 1 - Episode Concept & Historical Mechanics:**
   - Present the episode title, sub-genre rotation slot, verified historical setting/facts (checked against at least 2 historical sources), unfair advantage, recurring anchor object (crooked brass coin), early emotional companion, and 4-Act escalation outline.
2. **Stop 2 - Master Long-Form Script + Voice Direction:**
   - Deliver the complete 12 to 16 minute second-person (`"You"`) script verified via `wc -w` (1,950 to 2,400 words), clean `voice_en.txt` (1 sentence per line, zero visual tags), ElevenLabs emotion/character-tagged script, and `voice_prep.py` timing alignment. User approves and supplies/confirms `voice_en.mp3`.
3. **Stop 3 - 16:9 Textured Set & Lighting Stills:**
   - Render one `960x540` layout check still and one full-detail `1920x1080` lit still for each primary 3D location (with characters posed in place showing ground contact shadows, 15% rim-light, PBR surface textures, and depth fog). User approves stills before animating any camera or character motion.
4. **Stop 4 - Final 16:9 Master Video:**
   - Deliver `episodes/<name>/<name>_en_1080.mp4` plus a 3-line PASS/FAIL audit summary with exact numbers (`checks.ts`, `flaw_scan.py`, `cam_dump.cjs` + `hit_scan.py`, `ebur128` LUFS/TP/LRA). Never auto-upload or publish.

---

## 2. Step-by-Step Mandatory Reference Map

Print `READ OK: <path>` before starting each step:

| Step | Must Read | Required Output / Gate |
|---|---|---|
| 0. Setup | `SKILL.md` · `strict_rules/STRICT_LONGFORM_CONTRACT.md` | Pinned deps verified, `npm run typecheck` clean, `episodes/<name>/` scaffolded |
| 1. Story & Script | `references/longform_script_and_audio.md` | 4-Act script (`1,950-2,400` words via `wc -w`), `voice_en.txt`, ElevenLabs tagged script, `voice_prep.py` -> `voice_en.wav` + `words_en.json` |
| 2. Production Plan | `references/camera_and_longform_pacing.md` | `episodes/<name>/production_sheet.md` (16:9 scene-by-scene storyboard strip + color/audio map) |
| 3. Textured Sets & Light | `references/visual_detail_and_lighting.md` | PBR surface shaders/textures, 3-point warm/cold lights, depth fog, 3-layer parallax -> **Stop 3 Approved Stills** |
| 4. Custom Characters | `references/custom_characters_and_expressions.md` | `episodes/<name>/cast.ts` (era/class dress rules, 20+ facial expressions, cyan IQ scan overlay, contact shadow + rim-light rigs) |
| 5. Acting & Props | `references/custom_characters_and_expressions.md` | Pure `f -> pose` in `acting.ts`, exact grip geometry from `layout.ts` (`<= 1 cm`), micro-acting every 4-6s |
| 6. 16:9 Camera & Pacing | `references/camera_and_longform_pacing.md` | Pure `f -> cam` in `layout.ts` (`1920x1080`), 4-6s visual beat rule, OTS/Low-Angle/Dutch tilts |
| 7. Automated Checkers | `strict_rules/STRICT_LONGFORM_CONTRACT.md` | `npm run typecheck`, bundled `episodes/<name>/checks.ts` (`PASS`), `flaw_scan.py` on `NoCaptions` master, `cam_dump.cjs` + `hit_scan.py` |
| 8. Render & Audio Mix | `references/longform_script_and_audio.md` | 10-frame cost test (`--scale=0.5`), batched `NoCaptions` render (5-frame overlap trim), 3-track `sound.py` mix (`-14 LUFS`), `ebur128`, ffmpeg mux -> **Stop 4** |

---

## 3. Hard Ban Table (Auto-Reject Any Shortcut)

### A. Script, Storytelling & Voice (`references/longform_script_and_audio.md`)
| BANNED Shortcut | REQUIRED Standard |
|---|---|
| Textbook history lectures, third-person ("He/They") narration, or generic intros ("Welcome to the channel") | Strict present-tense second-person POV (`"You"`). Drop viewer into immediate danger + ticking clock within the first 15 seconds. |
| Mind-reading / magic "Infinite IQ" guesses without evidence | Every deduction must cite 2 to 3 visible physical clues shown on screen first (e.g., polish residue on cuffs, boot bulge, pawnshop receipt). |
| Disconnected climax or sudden stranger sacrifice | Plant an Anchor Object (crooked brass coin) and an emotional companion (e.g., Tommy) in Act 1, and resolve the Act 4 climax using both. |
| Guessing word count by eye or messy stage directions inside TTS input | Verify word count with `wc -w` (`1,950-2,400` words for 13-16 min). Keep `voice_en.txt` 100% clean (1 sentence/line) and generate a separate ElevenLabs bracket-tagged version. |
| Raw unnormalized TTS audio or rubberband time-stretching | Process voice through `audio/voice_prep.py` (fixed gain to `-18 LUFS`, clean pause trimming with 4 ms fades, WSOLA `atempo` only if needed, `faster-whisper` word timestamps). |

### B. 3D Environment Detailing, Textures & Lighting (`references/visual_detail_and_lighting.md`)
| BANNED Shortcut | REQUIRED Standard |
|---|---|
| Flat solid-color walls, clean untextured wood planks, or "placeholder basic sets to polish later" | Build each 3D location complete once with procedural PBR surface detail: weathered wood grain, rusted iron rivets, damp condensation streaks, coal soot, frost crystals, and chipped brass. |
| Literal signboard text labels on rooms/zones (e.g., giant "DEBTORS CELL" or "TROPICS" signs) | Convey location and era through authentic period architecture, props, lighting, and costume rules - never cheap cartoon room labels. |
| Uniform bright daylight across dark/indoor scenes or grey untinted shadows | Three-point moody lighting with Act-by-Act color grading: warm `2400K` amber oil-lantern key lights indoors contrasted against freezing `7500K-8000K` cyan/silver moonlight outdoors, colored shadows (`#2c2d3e` night / `#3f221b` warm), and visible practical light sources. |
| Flat empty space between camera and actors | Mandatory 3-layer depth parallax: out-of-focus foreground pipes/railings/crates near lens, sharp mid-ground character action, and atmospheric Z-depth fog (`10-20%` haze) separating background architecture. |
| Z-fighting decals, open sky gaps inside interiors, or specular glare `< 2 m` from lens | Offset surface plaques/decals `3-4 mm`, keep walls overlapping/closed across the entire camera path, and keep glossy props `>= 2 m` from the camera lens. |

### C. Custom Historical Characters & Expressions (`references/custom_characters_and_expressions.md`)
| BANNED Shortcut | REQUIRED Standard |
|---|---|
| Generic modern outfits or identical clothes across social classes | Enforce strict Era & Social Class Dress Rules in `cast.ts` (fabric weave, collar style, footwear wear, hats, rank stripes, and period props). |
| Floating 2D cards disconnected from the 3D floor | Every character rig must render a soft dark ground contact shadow (`45-60%` opacity directly under boots), a projected directional ground shadow, and a `15%` edge rim-light matching the scene's active light color. |
| Stiff 3-expression puppets or continuous robotic mouth flaps during narration | Use the 20+ Historical Expression Catalogue (`transition(a, b, f0)` over `4-6 f` for big emotional shifts; `1 f` hard snap for fast dialogue). Mouth shapes animate ONLY during quoted character speech; listeners keep mouths closed. |
| Guessing prop/hand positions by eye | Calculate hand grip and seat contact coordinates mathematically from object geometry in `layout.ts` (`hand <= 1 cm` contact tolerance, `0 px` floating gap, `>= 3 cm` body clearance). |

### D. 16:9 Camera Blocking & Visual Pacing (`references/camera_and_longform_pacing.md`)
| BANNED Shortcut | REQUIRED Standard |
|---|---|
| 9:16 vertical framing or flat front-facing "stage line" blocking | Native `1920x1080` (16:9) widescreen composition using Rule-of-Thirds (`Left / Center / Right`), Over-the-Shoulder (OTS) dialogue framing, Low-Angle power shots, and Dutch tilts (`8°-20°`) during crises. |
| Holding any static shot longer than 6 seconds | **4-6 Second Visual Beat Rule:** Every `4-6 seconds` (120-180 frames at 30 fps) must feature a camera push-in/pan (`2-4%`), a cut to a macro prop insert, an IQ neural-scan overlay, or a clear character expression/pose beat. |
| Camera shake during talking or unmotivated jitter | Camera shake is permitted ONLY on physical impacts (hull collision, steam blast, funnel collapse, door slam) over `3-14 frames` on a single primary axis. |
| Fractional array indexing without `Math.floor` | Always wrap frame/phase/expression lookup indices in `Math.floor()` to prevent undefined frame crashes during render. |

### E. Render, Audio Mix & Subtitles (`references/longform_script_and_audio.md`)
| BANNED Shortcut | REQUIRED Standard |
|---|---|
| Launching a 25,000-frame render without a cost test | Run a 10-frame test at `960x540` (`--scale=0.5 --frames=0-9`), multiply `s/frame x total_frames x 1.3`, and report ETA first. |
| Rendering 14 minutes in one giant process or ignoring batch light-pop | Render in 300-600 frame batches starting **5 frames early** and trimming the first 5 frames (`-ss 0.1667`) before concat so renderer warm-up light stays uniform. |
| Loud background music or voice-like SFX | Build a 3-track audio mix via `audio/sound.py` with explicit `--music-lu 20 --duck-db 8 --ambience-lu 26 --target -14 --ceiling -1`. Zero voice-like SFX (no fake crowd laughs/gasps). Verify final loudness with `ffmpeg -af ebur128=peak=true`. |
| Re-rendering video to tweak audio or subtitles | Render a clean silent `NoCaptions` master first. Mux audio via `ffmpeg -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k` without re-encoding video. |

---

## 4. Mandatory Verification Commands

```bash
# 1. Typecheck + Episode-specific checks.ts (never rely only on examples/pirate_ship)
npm run typecheck
npm run check:ep01

# 2. Voice normalization & word-level timestamp alignment
python audio/voice_prep.py voice_en.mp3 --out voice_en.wav --lang en --text episodes/ep01_titanic/voice_en.txt   --wps 2.45 --tmax 1.25 --cut 0.25 --hold 0.18 --hold-long 0.35 --fps 30.0

# 3. 16:9 Cost Test (960x540 preview)
npm run render:ep01:test

# 4. Headless / Batch Render with 5-frame light-stabilization overlap
npx remotion render episodes/ep01_titanic/index.ts TitanicInfiniteIQNoCap out/b1.mp4 --frames=0-599 --gl=swangle --concurrency=1 --timeout=120000
npx remotion render episodes/ep01_titanic/index.ts TitanicInfiniteIQNoCap out/b2.mp4 --frames=595-1199 --gl=swangle --concurrency=1 --timeout=120000
ffmpeg -v error -y -ss 0.1667 -i out/b2.mp4 -c:v libx264 -crf 16 out/b2_trim.mp4

# 5. Visual Flaw & Camera Collision Audit on NoCaptions Master
python checkers/flaw_scan.py out/ep01_titanic_nocap.mp4 qa/flaws --meta episodes/ep01_titanic/flaw_meta.json
node checkers/cam_dump.cjs out/camera.cjs --out qa/cam.json
python checkers/hit_scan.py out/check_en.log --cam qa/cam.json

# 6. 3-Track Audio Mix + EBU R128 Verification
python audio/sfxlib.py build-index my_sfx
python audio/sound.py --voice voice_en.wav --cues cues.json --sfx-lib my_sfx   --music bed.mp3 --music-lu 20 --duck-db 8 --ambience-lu 26 --fps 30 --target -14 --ceiling -1 --out mix_en.wav
ffmpeg -i mix_en.wav -af ebur128=peak=true -f null - 2>&1 | tail -12

# 7. Lossless Video + Mixed Audio Mux
ffmpeg -y -i out/ep01_titanic_en_1080_silent.mp4 -i mix_en.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest out/ep01_titanic_en_1080.mp4
```
