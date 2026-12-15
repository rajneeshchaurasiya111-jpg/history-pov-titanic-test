---
name: history-pov-longform-kit
description: Full Blender 5.3 16:9 widescreen (1920x1080) Long-Form Historical "What If" POV production studio with bespoke Mastermind 2D character cards (jet-black #0A0A0D hands, #0D0D10 outline, swept-back hair), animated Ocean Modifier water, volumetric/HDRI storm clouds, borderless floating pop-up text, and 5 permanent active QA agents. Use whenever creating, planning, scripting, building, or auditing 12-20 min 16:9 Historical What-If POV videos against STRICT_LONGFORM_CONTRACT.md.
---
# History POV Longform Kit (v3 — Full Blender 5.3 + 5 Active QA Agents)

Complete production system for **16:9 Widescreen (`1920x1080`, `24/30 fps`, `12–20 min`) Historical "What If" POV Thrillers** built in **Full Blender 5.3 (`EEVEE Next` / `Cycles CPU + OIDN`)** with **bespoke 2D illustrated Mastermind character cards** acting inside real-lit PBR 3D worlds (real animated ocean waves, volumetric/HDRI drifting storm clouds, raytraced museum glass, Poly Haven CC0 textures).

## Mandatory Reference Map (Read Before Acting & Print `READ OK: <path>`)
1. **Contract & Zero-Shortcut Rules (v3):** `strict_rules/STRICT_LONGFORM_CONTRACT.md`
2. **Blender 5.3 Engine, Ocean, Clouds & Meta Exporter:** `references/blender_longform_pipeline.md`
3. **Bespoke Mastermind Character Spec (Black Hands/Ink, Zero Pirate Rig):** `references/mastermind_character_spec.md`
4. **Script, 5-Step Blueprint, Voice Tags & Audio Mix:** `references/longform_script_and_audio.md`
5. **16:9 Camera Blocking, 4–6 s Visual Pacing & Storyboard Strip:** `references/camera_and_longform_pacing.md`
6. **Known Bugs & Verified Fixes:** `references/known_errors.md`
7. **5 Active QA Agents:** `checkers/agents/` (`run_all_agents.py`, `agent_geometry_clipping.py`, `agent_character_style.py`, `agent_hud_clutter.py`, `agent_environment_depth.py`, `agent_blind_critic.md`)

## Locked Standards (v3)
- **Engine:** **Full Blender 5.3** (`EEVEE Next` for long-form dialogue/interiors; `Cycles CPU + OIDN 24–48 samples` for hero macro/ocean/cutaway plates), rendered on **GitHub Actions** (`max-parallel: 20`, `<= 25–30 min`/shard).
- **Characters:** **ZERO pirate-kit reuse / ZERO cone-tuft hair spikes!** Pure jet-black hands **`#0A0A0D`**, pure jet-black outlines **`#0D0D10`**, bespoke sleek swept-back Mastermind hairstyle, `>= 20` drawn expressions, lip-sync ONLY on quoted lines.
- **Pop-Up Typography:** **Borderless floating pop-up text ONLY** (thin `#00E5FF` leader line + glowing dot + crisp drop-shadow, **ZERO chunky filled boxes**, `<= 2` callouts/shot, clear of faces).
- **Water, Sky & Hero Walls:** Real animated **`Ocean Modifier`** + foam, **HDRI / volumetric drifting clouds** (no flat moon discs!), and **3-map PBR (`albedo + normal/bump + roughness`)** on every hero close-up wall (e.g. museum watch wall).
- **Clearances:** Hard minimum **`>= 5 cm`** (`>= 12 cm` target) head/hair/hat clearance from upper bunks, ceilings, pipes, and walls!

## Automated QA Gate (MUST PASS BEFORE ANY BLENDER RENDER SHARDS!)
```bash
python3 checkers/agents/run_all_agents.py out/scene_meta.json --min-expressions 20
```
Followed by **Agent 5 Blind Critic** (`checkers/agents/agent_blind_critic.md`) pixel-by-pixel inspection of Character Sheet, Props Sheet, 16:9 Contact Sheet, and full-res `1920x1080` MP4 frames.

## 5 Hard User Approval Stops
1. **Stop 1:** Topic, hook, historical premise, anchor object (crooked V-notched brass coin).
2. **Stop 2:** `research_brief.json` (2-source facts) + dual script (`voice_en.txt` `1,950–2,400 w` + `voice_en_directed.txt`).
3. **Stop 3:** `run_all_agents.py PASS` + Blender Character Sheet + Props Sheet + 16:9 Contact Sheet + Agent 5 Blind Critic sign-off.
4. **Stop 4:** Act 1 moving test (`300–600 f`) proving ocean/cloud motion, lip-sync, borderless pop-up text, camera pacing (`<= 180 f`).
5. **Stop 5:** Final `1080p` MP4 + Thumbnail + `flaw_scan.py` (`384x216`) + `ebur128` (`-14.0 LUFS`, `alimiter=level=0`) + `freezedetect`. Never publish automatically.
