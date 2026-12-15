# Cartoon Shorts Kit — Complete Upgraded Edition

This archive contains the **complete `WinkLore/cartoon-shorts-kit` skill & 3D engine** **PLUS** every upgrade, reusable painted 3D module, GitHub Actions parallel render workflow, audio mixing pipeline, strict rule contract, and battle-tested bug fix built during **`ice_ship` (*The Ice Ship That Crossed the Equator*, 1080×1920, 30 fps, 64.02 s)**.

---

## What's Inside

### 1. Base Skill & Engine (Unmodified `WinkLore/cartoon-shorts-kit`)
- `SKILL.md`, `README.md`, `CHANGELOG.md`, `LICENSE`, `LICENSE-mr-omi`, `NOTICE.md`, `package.json`, `package-lock.json`, `tsconfig.json`
- `kit/` — Three.js painted world engine, lighting, sea, ropes, cloth, and 2D card character rig (`kit/character/`)
- `audio/` — `voice_prep.py`, `sound.py`, `loudness.py`, `sfxlib.py`
- `checkers/` — `camera_check.ts`, `contacts.ts`, `flaw_scan.py`, `hit_scan.py`, `cam_dump.cjs`
- `references/` — All 9 production reference guides (`script.md`, `production_sheet.md`, `acting_and_poses.md`, `look_and_light.md`, `character_sheet.md`, `character_techniques.md`, `camera_and_cuts.md`, `sound_and_subtitles.md`, `known_errors.md`)
- `examples/pirate_ship/` — Original baseline example short (`npm run check`)
- `scripts/fetch_assets.mjs` — Poly Haven HDRI/texture fetcher

### 2. Strict Rules & Research (`strict_rules/`)
- `STRICT_VIDEO_CONTRACT.md` — Global strict quality contract
- `sea_water_strict_rule.md` — `cartoon-shorts-kit` strict rules edition
- `Cartoon_Shorts_Research.pdf` — 14-page viral shorts script/pace research PDF

### 3. Production Improvements Added
1. **Rich Anti-Boxy Painted 3D Prop & Architecture Library (`shorts/ice_ship/props_ice.ts`)**
   - Cached canvas texture generator (`cachedTex`): pond ice w/ trapped air flecks, fibrous golden pine sawdust w/ 950 curled wood shavings, curved terracotta/slate roof shingles, weathered plaster, brick facades, stratified rock cliffs.
   - Reusable architectural modules: `detailedStorefront`, `colonialWarehouse` (with veranda colonnades & balustrade), `shutterWindow`, `framedDoor`, `buntingLine`, `cloudBank`, `distantIsland` (fixed rounded crown tucked flush inside rock ridge), `sawdustMound` (watertight 3-lobe `SphereGeometry` heap), `woodenCrate` (diagonal brace), `woodenBucket`, `palmTree` (with coconuts), `winterPine` (5 drooping snow tiers), `seagull`, `newspaperCard`, `routeMapCard` (smooth coastlines, lat/lon grid, compass rose), `thermalArrow`, and aged-brass `thermometerCard`.
2. **Realistic Non-Blue 3D Workshop Cutaway Template (`shorts/ice_ship/sets.ts`, `lights_ice.ts`)**
   - Replaced flat blue blueprint wall with an enclosed **`28 m × 22 m × 16 m` weathered charcoal-walnut & espresso shipwright's hold workshop** (`BV = 5.4%`, zero sky strips): deep vertical oak ribs, iron bolted brackets, stone dado wainscot, ceiling rafters, sunlit transom window, 3 hanging brass oil lanterns, depth props (barrels, crates, sawdust mound, coiled rope), layered glowing radiant heat source + curved heat-wave arcs, brass-and-espresso plaques, high-mounted thermometer clear of Hero, and seated comparison ice cube on wooden stool.
3. **Historic Maritime Merchant Flag (`shorts/ice_ship/props.ts`)**
   - Replaced `pirate_ship`'s skull-and-crossbones Jolly Roger with an authentic 1833 Boston merchant flag (crimson/cream stripes + navy canton + gold compass star).
4. **Anti-Swipe Dynamic Camera Engine (`shorts/ice_ship/layout.ts`)**
   - `seg()` multi-keyframe smooth whip-glide helper delivering **26 word-anchored framings across 64.03 s (`~24.4/min`)** + 10 exact hard cuts aligned to narration sentence starts, keeping all signs and faces cleanly inside 9:16 margins.
5. **All-Shot Automated Checker (`shorts/ice_ship/checks.ts`)**
   - Tests camera metrics (`NaN`, `CUTS`, `STILL`, `ROLL`, `FIELD`, `PACE`), planted support feet & free toes for **every active character in every shot**, prop clearances, and `RULES.md` assertions.
6. **Custom Real-Instrument Audio Pipeline (`scripts/build_ice_audio.py`)**
   - Composes a real recorded `meta-nylon-guitar` + `meta-piano` C–G–Am–F maritime bed (`104 BPM`, suspense dip + payoff chord), places 79 clean non-voice/non-horror SFX cues (`f0` hit, gap `<= 4 s`), mixes via `audio/sound.py --music-lu 20 --duck-db 8 --ambience-lu 26`, applies `acompressor` + two-pass `loudnorm=I=-14.1:TP=-2.0:LRA=2.3` + `alimiter=limit=0.794:level=0` (`I: -14.1 LUFS`, `LRA: 2.1 LU`, `Peak: -1.8 dBFS` in final MP4), and generates `CREDITS_SFX.md`.
7. **Complete GitHub Actions Parallel Render & QC Pipeline (`.github/workflows/`)**
   - `prep-voice.yml` — Installs `ffmpeg` + Node deps (`--legacy-peer-deps`) + Poly Haven assets + `voice_prep.py --speed 1.20`
   - `fix-words.yml` — Clean `faster-whisper small.en` (`initial_prompt=None`, `condition_on_previous_text=False`, `vad_filter=False`) preventing skipped openings/hallucinations
   - `build-audio.yml` — Builds `mix_en.wav`, `cues.json`, `CREDITS_SFX.md`
   - `stop3-stills.yml` — **7-parallel-shard** Stop 3 set stills (`540x960` + `1080x1920` hero stills), `bash -eo pipefail`, `Montserrat ExtraBold` font fetch, `checks.ts`, CIELAB audit, contact sheet & hero crops (~3.5–4.5 min)
   - `render-parallel.yml` — **20-parallel-shard** `1080×1920` render (`cost_test` + `full` modes), 5-frame overlap trim, BOTH `IceShip` (captioned) and `IceShipNoCaptions` (for `flaw_scan.py`), **MPEG-TS Annex-B concat** (patched to avoid shard-0 SPS/PPS/timebase mismatch!), **single-pass** FFmpeg PNG extraction, `ffprobe`, `freezedetect`, `ebur128`, `flaw_scan.py`, contact sheet, exaggeration strip & loop strip
   - `assemble-only.yml` — Standalone fast re-assembly & Gate 4 QC from already-rendered shard artifacts (zero re-rendering)
8. **Full Working Example Short (`shorts/ice_ship/` + `audio_in/`)**
   - Complete 223-word verified script (`audio_in/voice_en.txt`), source VO (`audio_in/voice_en_raw.mp3`), `words_en.ts`, `RULES.md` (`R1–R21`), `production_sheet.md`, `flaw_meta.json`, and all 8 painted 3D sets.

---

## Critical Bugs Fixed & Lessons (`RULES.md` `R1–R21`)

1. **`kit/sea.ts` ignores `sea.mesh.position.y`** (vertex shader skips `modelMatrix`, locking waves at world `y = 0 ± 0.43 m`): always raise dock pier groups (`boston`, `tropic_demo`, `calcutta`) + `PLACE_FLOOR_Y` + camera Y by `+1.25 m`.
2. **Whisper `initial_prompt` skipping/hallucination**: run `faster-whisper small.en` with `initial_prompt=None`, `condition_on_previous_text=False`, `vad_filter=False`.
3. **Mutated `ConeGeometry` vertices broke `sawdustMound` into striped wedges**: use watertight 3-lobe `SphereGeometry` domes.
4. **`distantIsland` green crown inverted**: keep `rTop < rBot` so crowns tuck flush into rock ridges.
5. **Remotion raw H.264 shard 0 differs from FFmpeg-trimmed shards 1..19 (`time_base`/SPS/PPS)**: normalize shard 0 (`-video_track_timescale 15360`), convert all shards to MPEG-TS Annex-B (`-bsf:v h264_mp4toannexb`), concat, then run one single-decoder `setpts=N/(30*TB)` pass and assert exact frame count.
6. **Never run 20-stream `filter_complex concat` or 44 separate `ffmpeg select=eq(n\,...)` scans**: use MPEG-TS Annex-B + single-pass `select='eq(n\,...)+...'`.
7. **`Object.assign(new THREE.Mesh(...), { position })` crashes** (`position` is read-only in Three.js): use `mesh.position.set(...)`.
8. **Three.js `Color.getHSL()` uses linear space**, so dark hex `#2e2a26` reads `L = 0.025`: use `#635952` (`L = 0.105 > 0.08`) for non-black dark charcoal interiors.
9. **Audio LRA `> 3.0 LU` / `alimiter` auto-makeup**: add gentle `acompressor` (`ratio=3.0`) before two-pass `loudnorm=I=-14.1:TP=-2.0:LRA=2.3` + `alimiter=limit=0.794:level=0`.
10. **Offset snow eaves `>= 0.04 m` outward** from roof shingle planes (avoids tiny `12×12 px` z-fight shimmer seen on `f857`).
11. **Ubuntu CI runners need `sudo apt-get install -y ffmpeg`**, and pinned `three@0.169` / `remotion@4.0.539` need `npm install --legacy-peer-deps`.

---

## Quick Start — Build a New Short

1. Unzip and push to a GitHub repository.
2. Put your script in `audio_in/voice_en.txt` and voiceover in `audio_in/voice_en_raw.mp3`.
3. Duplicate `shorts/ice_ship/` to `shorts/<your_short>/` and update `RULES.md`, `production_sheet.md`, `cast.ts`, `lights_ice.ts`, `sets.ts`, `acting.ts`, `layout.ts`, and `flaw_meta.json` (reusing `props_ice.ts` architectural helpers!).
4. Run `.github/workflows/prep-voice.yml` (and `fix-words.yml` if Whisper skips any phrase) → update `words_en.ts`.
5. Adapt `scripts/build_ice_audio.py` and run `build-audio.yml` → note its run ID.
6. Push to trigger `stop3-stills.yml` (7 shards, ~4 min). Download `stop3-stills`, inspect `contact_sheet_stop3.jpg` + `1080p` hero PNGs + `cielab_report.txt` + `checks_ice_ship.txt`, fix any defects, and approve before full render.
7. Dispatch `render-parallel.yml` with `mode=cost_test` first to measure `s/frame`, then `mode=full` with `audio_run_id=<build-audio-run-id>`.
8. Download `final-ice-ship-video` artifact and inspect the final MP4, extracted full-res PNGs, `mp4_contact_sheet.jpg`, `exaggeration_strip.jpg`, `loop_strip.jpg`, `flaw_scan.txt`, `ffprobe.txt`, `freezedetect.txt`, and `ebur128.txt`.

> Note: Keep `npm run check` (the baseline `examples/pirate_ship` test) green at all times, and never commit `node_modules/`, `public/`, `audio_out/`, or rendered MP4s into git.
