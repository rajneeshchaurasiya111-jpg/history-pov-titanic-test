# STRICT_LONGFORM_CONTRACT.md — `history-pov-longform-kit` (v3 Full Blender 5.3 + 5-Agent Edition)
> Bulletproof Anti-Shortcut Production Contract for **16:9 Widescreen (`1920x1080`, `24/30 fps`, `12–20 min` Long-Form) Historical "What If" POV Videos** built with **FULL BLENDER 5.3 (`EEVEE Next` / `Cycles CPU + OIDN`)** + **Bespoke Mastermind 2D Character Cards** + **Borderless Pop-Up Text Overlay**.
>
> *(Skill Separation — NEVER mix contracts: `strict-rule.md` = `rick-style-short` 9:16 60s Blender · `sea_water_strict_rule.md` = `cartoon-shorts-kit` 9:16 60s Three.js · **`STRICT_LONGFORM_CONTRACT.md` = `history-pov-longform-kit` v3 16:9 Full Blender 5.3 Long-Form**.)*

---

## 0. Hard Lessons Baked In (From Real Titanic v1–v3 Audits — NEVER Repeat!)
Every rule below blocks a **real defect actually caught in this project**:

1. **NO Head / Hair / Hat Clipping Into Bunks or Ceilings:** Protagonist's hair spikes pierced the upper bunk rail and Tommy's flat-cap grazed the bunk underside because no geometry collider check existed. → **NOW ENFORCED BY `checkers/agents/agent_geometry_clipping.py` (`>= 5 cm` hard gap, `>= 12 cm` target!).**
2. **NO Reused Pirate-Kit Characters / NO Brown Hands / NO Plum Ink:** Legacy `kit/character/paint.ts` used plum `#321D26` ink, brown `#2E1415` hands, and pirate cone-tuft hair spikes. → **NOW ENFORCED BY `checkers/agents/agent_character_style.py`: jet-black hands `#0A0A0D` (`max RGB <= 18`), jet-black outline `#0D0D10` (`max RGB <= 22`), bespoke swept-back Mastermind hairstyle, `>= 20` drawn expressions!**
3. **NO Chunky Boxy HUD Text:** Filled rectangular dark boxes made `B14`/`B15` cluttered and crowded. → **NOW ENFORCED BY `checkers/agents/agent_hud_clutter.py`: ZERO box fills (`opacity = 0`), ZERO borders (`0 px`), borderless floating pop-up text + thin leader line only, `<= 2` callouts/shot, never over faces!**
4. **NO Flat Untextured Watch/Clock Walls, NO Still Water, NO Flat Moon Discs:** `B01` had a flat blue wall behind the pocket watch; the porthole had a static blue circle + white disc moon. → **NOW ENFORCED BY Full Blender 5.3 + `checkers/agents/agent_environment_depth.py` (`albedo + normal/bump + roughness` on every hero/bg wall, real animated `Ocean Modifier` + foam, real HDRI / volumetric drifting clouds, raytraced museum glass)!**
5. **Read First, Print Proof:** Read every required file for the active step and print **`READ OK: <path>`**.
6. **ZERO Local Termux Heavy Renders:** Run ALL Blender renders, contact sheets, and `1080p` video shards on **GitHub Actions** (`max-parallel: 20`, each shard **`<= 25–30 min`** to prevent runner drops!). Never install Termux packages (`pkg`, `apt`) without user permission.
7. **Every User Note Becomes an Executable Test:** Add every new mistake & fix to `episodes/<name>/RULES.md`, `references/known_errors.md`, and the 4 Python QA agents under `checkers/agents/`.

---

## 1. Engine Lock: FULL BLENDER 5.3 (`references/blender_longform_pipeline.md`)

| Scene / Shot Class | Locked Blender 5.3 Engine | Quality / Speed Gate |
|---|---|---|
| **Long-form dialogue, cabins, museums, corridors (`12–15 min`)** | **Blender 5.3 `EEVEE Next`** | Raytraced GI/SSR on, `64` TAA samples, soft shadows, volumetric fog tile `4 px` (keeps `20` shards fast & under timeout!) |
| **Hero macro plates, exterior ocean, glass refraction, Titanic cutaway** | **Blender 5.3 `Cycles CPU + OIDN`** | `24–48` samples, `adaptive_sampling=True`, `noise_threshold=0.02`, `RGB_ALBEDO_NORMAL` denoising |

- **Cost Test FIRST:** Always render a **`10`-frame `960x540` cost test** on GitHub Actions, compute `(s/frame × total_frames / 20) × 1.35`, and report exact ETA before launching shards!
- **Real Ocean & Water:** Animated **`Ocean Modifier`** (`resolution >= 16`, `use_foam = True`, linear `time` keyframed across entire shot/episode) — **ZERO** static blue circles or flat planes!
- **Real Sky & Clouds:** **Poly Haven CC0 HDRI** + **drifting volumetric / noise cloud layers** — **ZERO** flat white 2D moon discs!
- **Real Museum / Interior Glass:** Thin `Principled BSDF` glass (`Transmission 0.96`, `IOR 1.50`, `Roughness 0.03`) + floating spotlight dust motes + textured fluted marble/stone/plaster back-walls behind hero props!
- **Clearances:** G-Deck / cramped cabin ceilings **`>= 2.65–2.80 m`**, upper bunk rails **`>= 1.68 m`** above floor whenever a seated character sits underneath (`>= 12 cm` head clearance target!).

---

## 2. Locked Character Standard: Bespoke Mastermind 2D Cards (`references/mastermind_character_spec.md`)

- **Outline / Ink:** **`#0D0D10` jet black** (`max RGB <= 22`) — BANNED: `#321D26` plum, `#2B1820`.
- **Hands / Gloves / Limbs:** **`#0A0A0D` pure jet black** (`max RGB <= 18`) — BANNED: `#2E1415` brown/maroon.
- **Protagonist Design:** **Bespoke original 2D vector illustration card** (`>= 1024x1536` transparent PNG atlas or layered SVG/Grease Pencil) — **sleek swept-back / side-parted layered Mastermind hair**, sharper jawline, tailored coat lapels/collar seated into neck, analytical eyes (`#00E5FF` cyan iris glint during IQ scan beats ONLY). **ZERO pirate-kit bean body, ZERO cone-tuft hair spikes, ZERO recycled presets!**
- **Cast & Era Lock:** Every supporting/child character (e.g. Tommy, Age 8, `0.68–0.72×` height, brown tweed flat-cap, oversized knit sweater, footstool) gets **2-source historical verification** in `research_brief.json` and a brand-new silhouette.
- **20+ Drawn Expressions:** All 20+ expressions actually drawn & rendered (not empty dict names!). Mouth moves **ONLY** on quoted character speech (`talk()` syllable shapes); listeners stay closed.
- **Lighting & Shadows on 2D Cards in Blender:** Flat to camera (`Track To` Y-axis / billboard), lit by real Blender lights (no washed-out pure emission), casting real raytraced/EEVEE ground contact shadows (`45–60%`) + projected directional shadows + `15%` rim light.

---

## 3. The 5 Permanent Active QA Agents (`checkers/agents/`)

Run **ALL 4 automated agents** BEFORE launching ANY Blender render shards (plus **Agent 5 Blind Critic** on every rendered still strip!):

```bash
python3 checkers/agents/run_all_agents.py out/scene_meta.json --min-expressions 20
```

| # | Agent | Script / File | Blocks |
|---|---|---|---|
| 1 | **Geometry & Clipping Agent** | `checkers/agents/agent_geometry_clipping.py` | Head, hair, hat, or torso `< 5 cm` from / clipping upper bunks, ceilings, pipes, walls, vitrines, or props |
| 2 | **Character Style & Ink Agent** | `checkers/agents/agent_character_style.py` | Recycled pirate-kit rigs, cone-tuft hair spikes, non-black hands (`max RGB > 18`), non-black ink (`max RGB > 22`), `< 20` expressions, `< 2` historical sources |
| 3 | **HUD & Pop-Up Text Agent** | `checkers/agents/agent_hud_clutter.py` | Filled rectangular HUD boxes (`opacity > 0`), box borders (`> 0 px`), `> 2` simultaneous callouts, `> 6` words/callout, overlap with character heads |
| 4 | **Environment Depth & Water Agent** | `checkers/agents/agent_environment_depth.py` | Non-Blender engine, flat walls missing albedo/normal/roughness maps, static water circles, flat 2D moon discs, missing HDRI/volumetric clouds, literal room signboards |
| 5 | **Blind Critic Agent** | `checkers/agents/agent_blind_critic.md` | Independent pixel-by-pixel visual audit on Character Sheet, Props Sheet, Contact Sheet & full `1920x1080` MP4 frame extracts |

---

## 4. Mandatory 5 User Approval Stops

1. **Stop 1 — Topic, Hook & Premise:** Event, unfair advantage, emotional stakes, anchor object (notched crooked brass coin), sub-genre rotation.
2. **Stop 2 — `research_brief.json` + Dual Script (`wc -w` = `1,950–2,400 w`):** 2-source historical cast/world sheet + plain `voice_en.txt` + exact-matching `voice_en_directed.txt` (ElevenLabs emotion/voice tags).
3. **Stop 3 — Blender Character Sheet + Props Sheet + 16:9 Contact Sheet + `run_all_agents.py PASS`:** Must visually pass **Agent 5 Blind Critic** with **zero clipping, jet-black hands/ink, bespoke Mastermind hair, borderless pop-up text, textured watch wall, real animated ocean & clouds** — approved **before** full video render!
4. **Stop 4 — Act 1 Moving Test (`300–600 f`):** Proves real ocean motion, drifting clouds, acting, lip-sync, borderless kinetic pop-ups, camera pacing (`<= 180 f` / `4–6 s` beats, `0` uncovered frames), and audio sync.
5. **Stop 5 — Final Master `1080p` MP4 + Thumbnail + QC:** Full `ebur128` (`-14.0 ± 0.5 LUFS`, `<= -1.0 dBTP`, `alimiter=level=0`), patched `16:9` `flaw_scan.py` (`384x216`), `freezedetect` (`0` frozen spans), full-res `1920x1080` PNG extracts across Acts 1–4. **Never publish or upload.**

---

## 5. Audio, Subtitles & Borderless Typography Standard
- **Clean Master First:** Render Blender `NoText` silent master first (`1920x1080`, `H.264 CRF 16`), then composite **borderless floating pop-up callouts** + synced word subtitles + mux audio with **`ffmpeg -c:v copy`** (never re-render 3D frames just to tweak text or audio!).
- **3-Track Audio Mix:** Ambient room tone + real ocean/ship foley (`>= 0.8 SFX/sec`, zero voice-like SFX) + dynamic score (`--music-lu 20 --duck-db 8 --ambience-lu 26 --target -14 --ceiling -1`) + **3 s dead silence** before peak crisis impact. Always set `alimiter=level=0`!
- **Pacing:** `1,950–2,400` spoken words (`~145 WPM`, `13–16 min`), `0` uncovered frames, every beat **`<= 6.0 s`**, Dutch tilts (`8°–20°`) on crises, impact-only camera shake (`3–14 f`, single axis), **zero literal room signboards**.

---

## 6. Continuous Improvement & Reporting Checklist
- After every build or fix, append new bugs + root causes + fixes to `references/known_errors.md` and `episodes/<name>/RULES.md`.
- Always end replies with: **defects fixed**, **files updated**, **`run_all_agents.py` result (`4/4 PASS`)**, **Blind Critic verdict**, **exact verified render time/run ID**, and **remaining risks**.
