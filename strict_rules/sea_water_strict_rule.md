# STRICT_VIDEO_CONTRACT.md — `WinkLore/cartoon-shorts-kit`
> Strict Anti-Shortcut Production Contract redesigned **specifically** for **`cartoon-shorts-kit`** (`https://github.com/WinkLore/cartoon-shorts-kit` — 2D card characters inside a painted-by-code Three.js 3D world, rendered by Remotion at `1080x1920`, `30 fps`, `55–65 s`).
>
> Attach or paste this file at the start of any `cartoon-shorts-kit` chat so the AI follows every exact rule, reads the real reference docs, runs every checker, takes **zero** shortcuts, and gets user approval at every required stop.

---

## 0. Non-Negotiable Ground Rules
1. **Work in a working copy — NEVER edit inside the skills folder.**
   - Copy the skill into a project folder (e.g. `my-shorts/`, without `node_modules/`, `public/`, `out/`).
   - **NEVER rewrite `kit/`**. Copy `examples/pirate_ship/` → `shorts/<name>/` (same folder depth so `../../kit/` imports stay valid) and edit only `shorts/<name>/` files. If `kit/` truly needs a change, **explain it and ask first**.
2. **Read the required doc for the exact step — print `READ OK: <path>` before writing code.**
   - Files over ~300 lines: use `grep -n` + line ranges, never skip key sections, never reread the same file twice.
3. **Never judge your own work.**
   - After each piece (set still, shot blocks, final cut), run a separate reviewer / fresh-context critique (or blind review) against the production sheet and measured targets, producing **one** concrete fix list. At most **2 rounds** per piece; **never touch what the user already approved**.
4. **Every user note becomes a test.**
   - Write each note as a numbered rule in `shorts/<name>/RULES.md` AND, wherever measurable, as a `PASS`/`FAIL` assertion inside `shorts/<name>/checks.ts`. Never say `"done"` on a `FAIL`.
5. **Logs go to a file:** print only `tail -5` + `grep -iE "error|warn"`. Open **~800 px wide contact sheets**, never raw full-res frame spam (crop only the exact detail under audit).
6. **Rendering safety on Termux / low-GPU machines:**
   - Check Node + Chromium/WebGL first. If this environment cannot render WebGL locally (or per user preference), push/run on **GitHub Actions** (or clearly state what runs here vs on user's machine). Never install system packages (`pkg`, `apt`) without user permission.
7. **Be 100% honest.** Checkers only WARN (`PASS`/`FAIL`) — never invent fake fixes or hide a failing number. Show the exact failing line and number.

---

## 1. The 4 Stops With the User (Hard Approval Gates)
Stop and wait for explicit user approval **only** at these 4 gates — do not skip any:
1. **Stop 1 — Idea:** Present verified candidates in a table (real mechanism checked in **2 sources**, passes first **8/10** Idea Test items). User picks one.
2. **Stop 2 — Script + Voice:** Full script passing **every G-list count (`wc -w`, NOT by eye)** + `voice_<lang>.txt` (1 sentence/line, no stage directions) + title + pinned comment. User approves & provides `voice_<lang>.mp3`.
3. **Stop 3 — The Set Still:** One `540x960` check still + one `1080x1920` set still (built complete once — **never** a basic stand-in to "polish later"!). User approves the still **before anything moves or animates**.
4. **Stop 4 — Final Video:** Hand over `name_<lang>_1080.mp4` + 3-line PASS/FAIL summary with exact numbers (flaw scan, loop diff, LUFS/TP/LRA, checks, credits). **Never publish or upload anything.**

---

## 2. Step-by-Step Mandatory Reference Map
Print `READ OK: <path>` for the file(s) of the step you are executing:

| Step | Must Read | Core Output / Gate |
|---|---|---|
| 0. Setup | `SKILL.md` · `package.json` · `references/known_errors.md` | Exact pinned deps (`three 0.169.0`, `remotion 4.0.539`, `@react-three/fiber 8.17.10`), `npm install --legacy-peer-deps`, `npm run fetch-assets`, `npm run typecheck` (empty), `npm run check` (`RESULT: PASS`) |
| 1. Idea & Script | `references/script.md` | Real mechanism (2 sources), I1–I8 = YES, G1–G24 verified via `wc -w`, `voice_<lang>.txt`, `voice_prep.py` → `voice_<lang>.wav` + `words_<lang>.json` |
| 2. Plan | `references/production_sheet.md` | The **ONLY** planning doc: 1 row per script sentence + §4 Sheet Check all ticked |
| 3. Set & Light | `references/look_and_light.md` | Set level spec + `layout.ts` numbers + `ship.ts`/`world.ts`/`props.ts`/`lights.ts` → **Stop 3 approved still** |
| 4. Characters | `references/character_sheet.md` · `references/character_techniques.md` | `cast.ts` (data only, `Style3` + resting `Face`, `D_SCALE`) |
| 5. Acting | `references/acting_and_poses.md` | Pure `f → pose` (`acting.ts`), real object contact math from `layout.ts`, 1 big exaggeration, 8–12 f gesture strip |
| 6. Camera | `references/camera_and_cuts.md` | Pure `f → cam` in `layout.ts`, `fov` 74–113° (base `87.7°`), hook scale jump `< f40`, loop matching `f0` |
| 7. Checkers | `references/known_errors.md` | `npm run check` (`PASS`), `flaw_scan.py` on **NoCaptions** test render, `cam_dump.cjs` + `hit_scan.py` |
| 8. Render & Mix | `references/sound_and_subtitles.md` | Cost test (`--frames=0-9` at `--scale=0.5`), silent master render, `sfxlib.py` + `sound.py` mix, `ebur128`, ffmpeg mux, loop strip, **Stop 4** |

---

## 3. Hard Ban Table (AUTO-REJECT If Any Shortcut Appears)

### A. Script & Voice (`references/script.md`, `sound_and_subtitles.md`)
| BANNED Shortcut | REQUIRED Standard |
|---|---|
| Invented fake physics / unverified facts / loose trivia / "How X works" explainer | Real mechanism verified in **2 sources** ("done wrong, wins by physics"); rival fails, mocker stops laughing |
| Guessing word count by eye | Run `wc -w`: **205–235 words** (ceiling `245`), **14–21 sentences** (longest `<= 31`), hook **`<= 15 words`** ending by `<= 4.2 s` (`"He + past-tense verb + object + absurd detail"`) |
| Dates, people's proper names, CTAs, morals, outros, conversations | **0** dates, **0** proper names, **0** CTAs, **0** morals, `0–4` short character lines (`<= 10` words, none after `72%`), `"You see,"` once before `15%`, viewer's question (`2–9` words) before mechanism (`58–75%`, `41–67` words), dead cut `0.10–0.45 s` after last word |
| Speeding voice with rubberband smoothing or `loudnorm` per take | **ONLY `audio/voice_prep.py`** (fixed gain to `-18 LUFS`, pauses trimmed `4 ms` fades, `ffmpeg atempo` WSOLA if faster, `faster-whisper` word clock `words_<lang>.json`). Target: `3.4–4.0 w/s`, `0–5 s` at `3.8–4.2 w/s` (`>= 19` words), pause `<= 0.7 s`, first sound `< 0.10 s` |

### B. World, Look & Lighting (`references/look_and_light.md`, `known_errors.md`)
| BANNED Shortcut | REQUIRED Standard |
|---|---|
| Building a "basic set first to upgrade later" | Write full level spec and build each set **complete once** using reusable `kit/` helpers (`Builder`, `paintedWood`, `Ropes`, `cloth`, `inkOutline`, `Sea`) |
| Photoreal textures, dirty noise, empty/model-kit backgrounds, copy-paste tiles | **Detailed painted drawing look**: clean saturated shapes, simple readable grain/joints, **4–6 dense corners**, **4–5 depth layers**, **foreground cropped by edge in `>= 7/10` shots**, variation **`±5%` value / `±3°` hue** from fixed seed, **`>= 2` living things/shot** (`>= 3` outdoors, `4–6` night) |
| Sepia/orange wash, purple/black night, grey shadows, unlit signs | Measure **CIELAB** on 1 frame per place + face crop: no hue family **`> 80%`** in wide shots (orange-brown `> 70%` = sepia fix!), **L50** targets (ext day `51–76`, int day `57–64`, warm int `35–46`, ext night `17–26`, int night `8–22`), **`L90 - L50 >= 20`**, **`C90` `25–41`**, **`L* < 5` `<= 3%`**, coloured shadows (`#2c2d3e` night / `#4a293b` day / `#3f221b` warm), **visible light sources** (`>= 2` night, `>= 3` ext night), **emissive** readable English signs (`4–8` signs, `1–4` words) |
| **Depth of field, motion blur, grain, blooming faces, world heavy comic ink** | **OFF** (`DOF = none`, `motion blur = none`, `grain = none`, everything sharp!). Bloom threshold above brightest lit surface. World ink minimal/clean (`2.0–2.5 px` near / `1.0 px` far or none); **no flickering crease lines** |
| Z-fighting strips, cut walls/sky inside interiors, shiny props `< 2 m` from lens | Offset decals `3–4 mm`, slabs `>= 4 cm` (or `>= 1 cm` per `known_errors` table), walls `6 mm` shorter; `polygonOffset` `-2/-24`; verify closed set across **entire** camera path; keep shiny props `>= 2 m` from lens |

### C. Characters & Acting (`character_sheet.md`, `acting_and_poses.md`)
| BANNED Shortcut | REQUIRED Standard |
|---|---|
| Volumetric 3D character puppets, profile views, necks/noses/ears, `#000` ink | **Flat 2D cards** (face always to camera, `D` = head width, `3.3–3.6` heads tall, **plum ink `#321D26`**, no neck/nose/ears, white face **`L* 96–99` day / `86–92` night**, brightest thing in frame `1.06–1.17x` background high!) |
| Squash, stretch, bounce, overshoot, or filler breathing/idle waving | **NONE** on `cartoon-shorts-kit` characters! **In `2–6 f`, hold `7–14 f`, back `5–12 f`**; non-actors move `< 1 px/f`; hands always busy (`<= 30%` rest); `2–4` walks/video max (`<= 36 f`, planted feet `0 px` slide) |
| Blending/melting faces, lips moving during narrator lines, constant blinking | **1-frame hard face snaps** on the word (`±1 f`); lead changes every `12–25 f` (`>= 13` faces in catalogue); **loose blink ~1 per `15 s`** (`2–4 f`); mouths move **ONLY on quoted character lines** (`9` shapes, `~12/s`, listeners closed!) |
| Guessing hand/seat positions by eye, floating props, missing shadow | Compute grip/contact from **real object geometry in `layout.ts`** (`hand <= 1 cm`, never `3 mm` inside, `0 px` gap, seat `0.30 ×` height, `>= 3 cm` clearance between bodies & props, contact shadows) |
| Camera shake for emotions, forgetting the big exaggeration | Shake **ONLY on physical impact** (`1–3`/video, `3–14 f`, 1 axis). Include **1 big exaggeration** (still `6–15 f` → ignition `1–2 f` → hold `20–54 f` no blink → anticlimax `1 f`, ground cracks `0–2 f`, sky reacts `+8..+24 f`) |

### D. Camera, Cuts & Loop (`camera_and_cuts.md`)
| BANNED Shortcut | REQUIRED Standard |
|---|---|
| Tight telephoto lens, tiny characters, empty `f0`, > 12 cuts, cross-fades across wrong beats | Vertical **`fov` `87.7°` base** (`74–113°`, never `< 70°`), chest height `0.6–0.75 ×` height, face at **`45%` height** (**NO eyes/mouth in `67–75%` subtitle band!**), **`<= 10–12` cuts** (`10–18` transitions/min, `63%` hard cuts inside same place), **median shot `2.5–3.4 s`** (never `6 s` same!) |
| Static frozen camera or unmotivated jitter | Already moving on **`f0`** (lead + object + verb + sound hit on `f0` + **new scale before `f40`**!), still **`<= 8%`** of video, **25–45 pushes/min** (move camera, NOT `fov`!), `>= 1` top-down/cross-section on mechanism, `>= 2` object macros, `>= 1` shot-through, roll `<= 18°` |
| Unlooped ending or `Math.floor`-less fractional indexing | **Last frame = same subject, centre, size & camera speed as `f0`** (verify with last-12 + first-6 loop strip & pixel diff!). Always wrap frame/phase/step array indices in **`Math.floor`** |

### E. Render, Sound, Subtitles & Languages (`sound_and_subtitles.md`, `known_errors.md`)
| BANNED Shortcut | REQUIRED Standard |
|---|---|
| Launching full `1080x1920` render without measuring cost | Render **10 frames** at `540x960` (`--scale=0.5 --frames=0-9`), multiply `s/frame × total × 1.3`, **report ETA to user first** |
| **Missing `--gl=angle` / `--gl=swangle`, batch light-pop, parallel 2-language renders** | Use `--gl=angle --concurrency=2 --timeout=120000` (CPU/GitHub Actions: `--gl=swangle --concurrency=1`). Batches: start **5 frames early & drop first 5**. Keep a **silent NoCaptions master**. Render **one language at a time** (parallel causes `SIGTERM`) |
| **Voice-like SFX (laughs, gasps, "whoa", crowd murmur), loud music (`sound.py` default `--music-lu 15.0`!!), manual cue times** | Cues come from animation code (`frame / 30`). **Real CC0 recordings** (`sfxlib.py`), `>= 1.1` SFX/s, gap `<= 4 s`, hit on `f0`, **ZERO voice-like SFX** *(ignore `sound.py` help text mentioning `"crowd"`!)*. **ALWAYS pass `--music-lu 20 --duck-db 8`** (default `15.0` is too loud!). Final mix via `audio/sound.py`: **`-14 LUFS`, `TP <= -1 dBTP`, `LRA <= 3 LU`**, double-check with `ebur128=peak=true` |
| **Missing/animated/colored subtitles or re-rendering video for audio changes** | Hard-cut white **`Montserrat ExtraBold`** word-by-word subtitles with black outline at **`y = 1344` (`70%` height)** (`>= 60%` single-word, `<= 18` chars, `2.75–3.1` cards/s, no animation/color; verify font installed or warn user). Audio fix = `ffmpeg -map 0:v:0 -map 1:a:0 -c:v copy` — **NEVER re-render video!** |
| **Second-language retiming / `public/` bloat / `tsc` crash** | Second language: `<= +25%` syllables/beat, English signs kept, **one picture for both**, `Math.floor()` on every retimed `canon(f)` array index. Keep only used files in `public/` and delete old bundles (each bundle copies `public/`!). Name draft files `.txt`, never `.ts` inside `out/` |

---

## 3B. Exact Character Math & Script `G1–G24` Gate (`character_techniques.md`, `script.md`)

### Character Rendering Formulas (`character_techniques.md`)
- **Face shadow crescent (follows live site light):** opposite key light, `8–15%` of face area, `12–18 L*` below face white (`L* >= 97` day / `>= 80` night), tinted by sky, soft edge `3–5% D`. Test same character under 2 light directions!
- **Invisible cylinder clothes math:** a mark at angle `φ` on a body of radius `R` turned by `θ`: `x = R * sin(φ + θ)`, `width *= cos(φ + θ)`, **hidden when `cos(φ + θ) < 0`**.
- **Shadows:** card receives set shadows + **both** projected ground silhouette shadow **and** contact shadow!
- **Multi-frame big emotional transition** *(use `transition(a, b, f0)` for big shifts; 1-f snap for ordinary beats)*: brows `f0–f3`, mouth `f2–f6`, eyes inside a `4 f` blink, head `+0.03 D` for `6 f`.

### Script `G1–G24` Mandatory Tickbox (`wc -w` on text — report any failure 1 line per item!)
- [ ] **G1** Words `205–235` (ceiling `245`) · **G2** S1 `"He + past-tense verb + object"` (or `"If you…"`) · **G3** Hook `<= 15` words
- [ ] **G4** Object + action visible `<= 1.3 s` · **G5** Paradox or disproportionate consequence · **G6** `"You see,"` once before `15%`
- [ ] **G7** First turn before `~35` words · **G8** Mocker before `40%` (`>= 1`) · **G9** False alarm / false ending (`>= 1`)
- [ ] **G10** Viewer's question aloud (`2–9` words, `1`) · **G11** Mechanism block at `58–75%` (`41–67` words, `2–6` sentences)
- [ ] **G13** Character lines `0–4` (`<= 10` words, none after `72%`) · **G14** Sentences `14–21` (longest `<= 31`)
- [ ] **G15** Connector-starting sentences (`So/But/Then/And/Yet/Still`) `4–9` · **G16** Concrete figures `>= 1` (`<= 6` total)
- [ ] **G17** Dates & proper names `0` · **G18** Plant & payoff `>= 1` · **G19** Simile `"like a…"` `1–2`
- [ ] **G20** Last sentence at `91–97%` (`6–20` words, concrete image/measurement, `0` moral) · **G21** Beats `10–14`
- [ ] **G22** Emotion changes with world effect `>= 9` · **G23** Visual gags `>= 2` · **G24** Real mechanism nameable

### `shorts/<name>/checks.ts` Pattern (CRITICAL: `npm run check` only tests `examples/pirate_ship/`!)
- Always bundle & run **your short's** checker (`esbuild shorts/<name>/checks.ts ...`).
- Model every character with **two upright capsules** via `capsuleAir`: torso (`r = 0.365 * width * D_SCALE`) **AND** wider head (`r = DIM.headR + DIM.inkHead`).
- Use `lathe()` / `plane(ANKLE)` for real hand/toe/foot contact checks (`ANKLE = 0.034 * D_SCALE`), plus `minOnGround: 0.5` during walk spans only.

---

## 4. Mandatory Commands, Flags & `flaw_meta.json` Schema
```bash
# 1. Typecheck + YOUR short's checks.ts (NOT just npm run check, which checks examples/pirate_ship/!)
npm run typecheck
npm run check
npx esbuild shorts/<name>/checks.ts --bundle --platform=node --outfile=out/checks.cjs --log-level=error && node out/checks.cjs

# 2. Voice prep (exact CLI flags; fixed gain -18 LUFS + WSOLA atempo only + faster-whisper clock)
python audio/voice_prep.py voice_en.mp3 --out voice_en.wav --lang en --text voice_en.txt \
  --wps 3.75 --tmax 1.38 --cut 0.22 --hold 0.16 --hold-long 0.30 --fps 30.0

# 3. Cost estimate before full render (10 frames at 540x960 -> multiply s/f * total * 1.3!)
npx remotion render shorts/<name>/index.ts <Comp> out/cost.mp4 --scale=0.5 --frames=0-9 --gl=angle --concurrency=2 --timeout=120000
# CPU / GitHub Actions headless batch render (start 5f early, drop first 5f so tab light stays uniform!):
npx remotion render shorts/<name>/index.ts <CompNoCap> out/b1.mp4 --frames=0-199 --gl=swangle --concurrency=1 --timeout=120000
npx remotion render shorts/<name>/index.ts <CompNoCap> out/b2.mp4 --frames=195-399 --gl=swangle --concurrency=1 --timeout=120000
# Trim first 5 frames of b2+ before concat:
ffmpeg -v error -y -ss 0.1667 -i out/b2.mp4 -c:v libx264 -crf 16 out/b2_trim.mp4

# 4. Flicker & pop check on the NoCaptions render (captions trigger false pops!)
# flaw_meta.json schema: {"shots": [{"a": 0}, {"a": 95}], "xfade": [[310, 322]], "planned": [[64, 72]]}
python checkers/flaw_scan.py out/<name>_nocap.mp4 qa/flaws --meta shorts/<name>/flaw_meta.json

# 5. Camera + visible collision check (if scene logs collisions)
node checkers/cam_dump.cjs out/camera.cjs --out qa/cam.json
python checkers/hit_scan.py out/check_en.log --cam qa/cam.json

# 6. Audio mix (CRITICAL: pass --music-lu 20 explicitly; sound.py defaults to 15.0 which is TOO LOUD!)
python audio/sfxlib.py build-index my_sfx
python audio/sound.py --voice voice_en.wav --cues cues.json --sfx-lib my_sfx \
  --music bed.mp3 --music-lu 20 --duck-db 8 --ambience-lu 26 --fps 30 --target -14 --ceiling -1 --out mix_en.wav
ffmpeg -i mix_en.wav -af ebur128=peak=true -f null - 2>&1 | tail -12

# 7. Silent video + mixed audio mux (-map avoids Remotion's silent audio track!)
ffmpeg -y -i out/<name>_en_1080_silent.mp4 -i mix_en.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest out/<name>_en_1080.mp4
```
Plus visual inspection on **~800 px sheets**:
- Full-video contact sheet (every beat & transition)
- **8–12 consecutive frame strip** of the key gesture / big exaggeration
- **Loop strip** (last 12 frames + first 6 frames + mean pixel diff last↔f0)
- **1080 crop** of any face mark / sign / tight hand grip · check `Montserrat ExtraBold` loaded!
- Cleanup: keep only used files in `public/`, delete old bundles, never leave stray `.ts` drafts inside `out/`.

---

## 5. One-Line Starter Prompt for Any Future `cartoon-shorts-kit` Chat
```text
Follow STRICT_VIDEO_CONTRACT.md (WinkLore/cartoon-shorts-kit edition) strictly. Work in a working copy (never edit the skills folder or kit/), print "READ OK: <path>" for every required reference doc of the active step, zero shortcuts, run npm run typecheck + npm run check + flaw_scan + ebur128, and obey all 4 user stops (Idea → Script+Voice → Set Still → Final Video).
```
