# STRICT_LONGFORM_CONTRACT.md — `history-pov-longform-kit` (v4 Hybrid Studio Edition)
> Bulletproof Anti-Shortcut Production Contract for **16:9 Widescreen (`1920×1080`, `30 fps`, `12–20 min`) Historical "What If" POV Videos**.
> **Hybrid Formula:** Fast **`Three.js + Remotion`** engine (`72 × 10s` patch-render chunks, `20` parallel GitHub runners) **+** **Reference-Measured Viral Pacing, Expressions, Sleeved Arms & BG LensBlur DOF** **+** **OUR Superior 3-Map PBR World Detailing** **+** **6 Permanent Active QA Agents**.
> *(Optional Blender 5.3 Cycles plates also supported for ultra-hero ocean/cutaway clips.)*
>
> *(Skill Separation — NEVER mix contracts: `strict-rule.md` = `rick-style-short` 9:16 60s Blender · `sea_water_strict_rule.md` = `cartoon-shorts-kit` 9:16 60s Three.js · **`STRICT_LONGFORM_CONTRACT.md` = `history-pov-longform-kit` v4 Hybrid 16:9 Long-Form**.)*

---

## 0. Hard Lessons Baked In (Titanic v1–v3 + Reference Analysis — NEVER Repeat!)
1. **NO Head / Hair / Hat Clipping Into Bunks, Ceilings or Pipes:** Enforced by **`agent_geometry_clipping.py`** (`>= 5 cm` hard gap, `>= 12 cm` target; bunk upper rail `>= 1.68 m`, cabin ceiling `2.65–2.80 m`).
2. **NO Recycled Pirate-Kit Rigs / NO Bare Wire Arms / NO Brown Hands / NO Plum Ink:** Enforced by **`agent_character_style.py`** + **`agent_pacing_and_motion.py`**: **jet-black hands `#0A0A0D` (`max RGB <= 18`)**, **jet-black outline `#0D0D10` (`max RGB <= 22`)**, **bespoke swept-back Mastermind hairstyle** (zero cone-tuft spikes!), **sleeved rounded arms + 5 articulated hand swaps (`relaxed`, `grip`, `point`, `open_shock`, `cover_mouth`)**, **`>= 20` drawn expressions**!
3. **NO Chunky Boxy HUD Rectangles:** Enforced by **`agent_hud_clutter.py`**: **borderless floating pop-up text + slim leader line only** (`box_bg_opacity = 0`, `border = 0 px`, `<= 2` callouts/shot, `<= 6` words, clear of faces!).
4. **NO Flat Hero Back-Walls / NO Still Water / NO Flat Moon Discs / NO Flat Unblurred Backgrounds:** Enforced by **`agent_environment_depth.py`**: **3-map PBR** (`albedo + normal/bump + roughness`) on every hero wall (incl. watch/clock back-walls!), **animated `kit/sea.ts` waves + drifting cloud shader**, and **`4–8 px` soft BG LensBlur/DOF** on CU/OTS shots!
5. **NO Dead Slow Shots:** Measured from the 15-min reference video (`112` cuts / `180 s` = `37.3 cuts/min`, median **`1.44 s`**!). Enforced by **`agent_pacing_and_motion.py`**: median **`<= 3.5 s`** (`<= 2.8 s` in `0–90 s` hook, hard max **`5.5 s`**), continuous camera drift (`1.00 → 1.05`), **`1-frame` hard shock/comedy snaps**, snappy `4–6` shape lip-sync strictly on quoted speech!
6. **NO Full Re-Renders on `12-min` Videos:** Use **`72 × 10s` (`300 f`) independent silent `NoCaptions` chunks** (`references/patch_render_12min_pipeline.md`) with `only_chunks` patch re-renders + **`ffmpeg -c:v copy`** stitch/remux!
7. **Read First & Termux Safety:** Print `READ OK: <path>` for every required doc; never run heavy 1080p renders locally on Termux or install `pkg`/`apt` without permission; never modify original uploaded files.

---

## 1. Engine & Pipeline Lock: Hybrid `Three.js + Remotion` (Patch-Render)
- **Format:** `1920×1080` (`16:9`), `30 fps`, **`NoCaptions` silent master first** → borderless pop-ups + synced word subtitles + 3-track audio muxed via **`ffmpeg -c:v copy`**.
- **Parallel Cloud Rendering:** GitHub Actions Free **`max-parallel: 20`**, `--gl=swangle --concurrency=1`, **`72 × 10 s` (`300 f`) chunks** (`5-frame` overlap + `-ss 0.1667` trim), `manifest.json` per chunk, **`only_chunks: "31,44"`** patch mode so fixing 1 mistake takes **`~2 min`** instead of restarting from frame 0!
- **World Detail + DOF Merge:**
  - Keep **OUR kit's rich 3-map PBR textures** (rivets, plank seams, peeling paint, brass patina, engraved dials, fluted marble museum walls, spotlight dust motes).
  - Add **reference's subtle `4–8 px` BG LensBlur/DOF** on CU & OTS shots + **animated `kit/sea.ts` waves + drifting cloud shader**!

---

## 2. Hybrid Character & Motion Lock (`references/reference_style_profile.md` + `mastermind_character_spec.md`)
- **Outline Ink:** **`#0D0D10` jet black** (`max RGB <= 22`). **Hands:** **`#0A0A0D` pure jet black** (`max RGB <= 18`).
- **Arms & Hands (Reference Upgrade!):** **Sleeved rounded arms** (matching coat/sweater!) + **5 articulated hand swaps** (`relaxed`, `grip`, `point`, `open_shock`, `cover_mouth`) — zero bare wire stick arms!
- **Face & Acting (Reference Upgrade!):** **Bold pill-rounded eyebrows** floating above eyes, soft coral-pink cheek blush + red panic flush, **`1-frame` hard shock pops** on peak moments, `4-frame` blinks every `2.5–4.5 s`, snappy `4–6` shape `talk()` lip-sync strictly on quoted lines!
- **Bespoke Identity:** Sleek swept-back/layered Mastermind hair & tailored coat lapels (ZERO pirate-kit cone-tufts!), `>= 20` drawn expressions, 2-source historical dress lock (`research_brief.json`).
- **Grounding:** `45–60%` soft contact shadow under boots, `15%` directional rim light matching practical key (`2400K` indoor vs `7500K` exterior), subtle lifted darks (`#271E15` / `#1C2438`, NO crushed `#000`).

---

## 3. Fast Reference-Matched Camera & Audio Rules
- **Shot Pattern Rotation:** `Tilted Wide Establishing → OTS 2-Shot → Tight CU (+ BG LensBlur) → Macro Prop ECU → Side-View Cutaway Schematic`.
- **Pacing:** Median **`1.5–3.5 s`** (hook `0–90 s`: `<= 2.8 s`, hard max **`5.5 s`**), continuous push-in (`1.00 → 1.05`), impact-only single-axis shake (`3–14 f`), zero literal room signboards.
- **Audio Target (Ref Measured `-13.4 LUFS / 2.9 LU` → YouTube Safe!):**
  - `--music-lu 20 --duck-db 8 --ambience-lu 26 --fps 30 --target -14 --ceiling -1`, **`alimiter=level=0`**, **`LRA <= 4.0 LU`**, `2–3 s` dead silence before peak crisis reveals, `>= 0.8 SFX/sec` (zero voice-like SFX).

---

## 4. The 6 Permanent Active QA Agents (`checkers/agents/`)
Run **ALL 5 automated Python agents** BEFORE launching ANY render shards (plus **Agent 6 Blind Critic** on every rendered sheet!):

```bash
python3 checkers/agents/run_all_agents.py out/scene_meta.json --min-expressions 20
```

| # | Agent | File | Enforces |
|---|---|---|---|
| 1 | **Geometry & Clipping** | `agent_geometry_clipping.py` | Head/hair/hat/torso `>= 5 cm` clear of bunks, ceilings, pipes, walls, vitrines |
| 2 | **Character Style & Ink** | `agent_character_style.py` | Jet-black hands `#0A0A0D`, jet-black ink `#0D0D10`, bespoke swept hair, zero pirate reuse, `>= 20` exprs, `>= 2` sources |
| 3 | **HUD & Pop-Up Text** | `agent_hud_clutter.py` | Borderless floating pop-up text ONLY (0 fill opacity, 0 box border, `<= 2`/shot, `<= 6` words, clear of faces) |
| 4 | **Environment Depth & Water** | `agent_environment_depth.py` | 3-map PBR hero walls, `4–8 px` BG LensBlur/DOF, animated `kit/sea.ts`/Ocean water, drifting clouds, zero flat moon discs/signboards |
| 5 | **Pacing, Arms & Motion** | `agent_pacing_and_motion.py` | Ref-grade `<= 3.5 s` median (`<= 2.8 s` hook, `<= 5.5 s` max), sleeved arms, 5 hand swaps, 1-frame shock pop, bold pill brows, quoted-only lip-sync |
| 6 | **Blind Critic** | `agent_blind_critic.md` | Pixel-by-pixel visual reject audit on Character Sheet, Props Sheet, Contact Sheet & full `1920×1080` MP4 frames |

---

## 5. Mandatory 5 User Approval Stops
1. **Stop 1 — Topic & Hook:** Verified event, unfair advantage, stakes, crooked notched brass coin anchor.
2. **Stop 2 — `research_brief.json` + Dual Script (`wc -w` = `1,950–2,400 w`):** 2-source cast/world + `voice_en.txt` + ElevenLabs `voice_en_directed.txt`.
3. **Stop 3 — `run_all_agents.py PASS (5/5)` + Character/Props/Contact Sheets:** Visually approved by Agent 6 Blind Critic + User BEFORE video chunks!
4. **Stop 4 — Act 1 Chunk Test (`10–30 s`):** Proves fast cuts, sleeved arms, 1-frame shock pop, BG DOF blur, animated water/clouds, borderless pop-ups, & lip-sync.
5. **Stop 5 — Full `12–15 min` Master (`72` chunks stitched `-c:v copy`) + Thumbnail + QC:** Patched `16:9` `flaw_scan.py` (`384×216`), `freezedetect` (`0` frozen spans), `ebur128` (`-14.0 LUFS`), full-res `1080p` PNG extracts. **Never publish/upload automatically.**
