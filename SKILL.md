---
name: history-pov-longform-kit
description: Hybrid v4 16:9 (1920x1080, 30 fps) Long-Form Historical "What If" POV Studio — combines fast Three.js + Remotion (72x10s patch-render chunks, 20 parallel runners), reference-measured viral pacing (1.5-3.5s cuts, sleeved arms, 5 hand swaps, bold pill brows, 1-frame shock pops, 4-8px BG LensBlur/DOF), superior 3-map PBR world detailing (animated sea/clouds, fluted hero walls), jet-black #0A0A0D hands/#0D0D10 outlines, bespoke swept-back Mastermind hair, borderless pop-up text, and 6 permanent active QA agents.
---
# History POV Hybrid Studio (v4 — Three.js + Reference DNA + 6 QA Agents)

Complete production studio for **16:9 Widescreen (`1920×1080`, `30 fps`, `12–20 min`) Historical "What If" POV Thrillers**.
Merges:
- **Fast `Three.js + Remotion`** (`72 × 10s` independent patch-render chunks on `20` GitHub runners — **never restart from frame 0!**)
- **Measured Reference Viral DNA** (`references/reference_style_profile.md`): `1.5–3.5 s` cut cadence (`<= 2.8 s` hook), `Wide → OTS → CU (+ 4–8px BG LensBlur) → Macro ECU → Side-View Cutaway`, **sleeved rounded arms + 5 articulated hand swaps**, **bold pill brows + blush/red flush + 1-frame shock pops**, snappy `4–6` shape lip-sync!
- **OUR Superior 3-Map PBR World Detail**: riveted iron, wood planks, peeling paint, brass patina, engraved dials, animated `kit/sea.ts` water & drifting clouds! *(Optional Blender 5.3 hero plates supported.)*

## Mandatory Reading Map (Print `READ OK: <path>`)
1. `strict_rules/STRICT_LONGFORM_CONTRACT.md` *(v4 Hybrid Studio contract)*
2. `references/reference_style_profile.md` *(12-section measured reference analysis)*
3. `references/patch_render_12min_pipeline.md` *(`72 × 10s` `only_chunks` patch workflow)*
4. `references/mastermind_character_spec.md` *(jet-black `#0A0A0D` hands, `#0D0D10` ink, swept-back hair)*
5. `references/longform_script_and_audio.md` · `references/camera_and_longform_pacing.md` · `references/known_errors.md`
6. `checkers/agents/` *(5 automated Python QA agents + Agent 6 Blind Critic)*

## Automated QA Gate (MUST PASS 5/5 BEFORE ANY RENDER!)
```bash
python3 checkers/agents/run_all_agents.py out/scene_meta.json --min-expressions 20
```
Includes: **1. Geometry Clipping** (`>= 5 cm`), **2. Character Style/Black Hands & Ink** (`#0A0A0D`/`#0D0D10`, zero pirate cone-tufts), **3. Borderless Pop-Up HUD** (`0` boxes), **4. PBR Walls + BG DOF + Animated Water/Clouds**, **5. Reference Pacing + Sleeved Arms + 5 Hand Swaps + 1-Frame Shock Pops**, plus **6. Blind Critic** (`agent_blind_critic.md`).

## 5 Hard User Approval Stops
1. **Stop 1:** Topic, hook, historical premise, crooked V-notched brass coin anchor.
2. **Stop 2:** `research_brief.json` (2-source facts) + `voice_en.txt` (`1,950–2,400 w`) + `voice_en_directed.txt`.
3. **Stop 3:** `run_all_agents.py PASS (5/5)` + Character Sheet + Props Sheet + 16:9 Contact Sheet + Blind Critic sign-off.
4. **Stop 4:** Act 1 chunk test (`10–30 s`) proving pacing, sleeved arms, DOF, water/clouds, borderless pop-ups & lip-sync.
5. **Stop 5:** Final `12–15 min` master (`-c:v copy` stitched chunks) + Thumbnail + `flaw_scan.py` (`384×216`) + `ebur128` (`-14.0 LUFS`, `alimiter=level=0`) + `freezedetect`.
