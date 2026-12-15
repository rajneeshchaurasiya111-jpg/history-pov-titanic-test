# Reference Style Profile — Full 12-Section Reverse-Engineering Spec
> Measured directly from user-attached `15m 16s` `16:9` reference video (`1280×720`, `25 fps`, `22,919 f`, `h264/aac`) — **STYLE, PACING, RIGGING & CAMERA ONLY** (zero frames, characters, logos, audio, or scripts copied!).

---

## 1. OVERALL VISUAL STYLE & PIPELINE
- **Medium / Engine Match:** **2.5D Vector Character Cards inside Clean-Toon 3D Worlds** (`Three.js + Remotion` exact fit!).
- **Aspect / Target Master:** `16:9` widescreen (`1920×1080`, `25/30 fps`), clean crisp digital aesthetic (`0–2%` minimal grain; zero muddy VHS noise).
- **Hybrid Merge Advantage:** Keep **reference's fast pacing, snappy expressions, sleeved arms/articulated hands, bold pill brows, subtle BG LensBlur/DOF, and minimal floating labels** + **OUR kit's superior PBR world detail** (rivets, wood plank grain, peeling paint, brass patina, engraved dials, animated water waves, volumetric clouds!).
- **Strict DO NOT USE:**
  - Static dead holds `> 5.5 s` without cut/angle/insert change.
  - Bare wire stick-arms with no sleeves or mittens lacking thumb/pose swaps.
  - Chunky dark filled rectangular HUD boxes covering faces/backgrounds.
  - Flat untextured background slabs directly behind hero macro props (e.g. pocket watch).
  - Pure muddy brown hands (`#2E1415`) or plum outlines (`#321D26`) — user lock overrides to **jet black `#0A0A0D` / `#0D0D10`**.

---

## 2. COLOUR PALETTE & LIGHTING BLUEPRINT (Measured RGB/Hex)
| Mood | Luminance Mean | Dark 2% (Ink/Shadow Floor) | Mid 50% | Highlight 98% | Vignette Ratio | Lighting Notes |
|---|---|---|---|---|---|---|
| **Bright Interior / Day Cabin** | `166.6` | `#46277B` *(deep violet shadow)* | `#C1A6C8` | `#FFFFFC` | `1.07` (open) | Crisp daylight fill from windows + clean warm accents |
| **Intimate Close-Up** | `142.9` | `#27006A` *(crisp indigo shadow)* | `#8F7DA7` | `#FFFFFF` | `1.14` (center bright) | Soft ~`4–6 px` BG DOF blur separating face cleanly |
| **Warm Night / Moody Interior** | `101.1` | `#271E15` *(warm umber, NOT `#000`)* | `#7D6648` | `#FFFEF2` | `1.02` | Warm practical lamp (`2400K`) vs cool exterior night blue (`7500K`) |
| **Macro Prop Insert (Label Shot)** | `185.8` | `#1C7343` *(accent)* | `#C7C1B5` | `#FDFFFE` | `0.89` (soft edge shade) | Clean neutral sweep + subtle floating leader-line pill label |

- **User Override Lock:** Replace violet/brown outline/hand tones with **pure jet black `#0D0D10` outlines** and **pure jet black `#0A0A0D` hands** for Mastermind crispness!
- **Rim Light & Shadows:** `15%` directional edge rim matching practical key; `45–55%` soft elliptical ground contact shadow directly under boots/furniture.

---

## 3. REFERENCE CHARACTER DESIGN & ANATOMY LOCK (Hybrid Upgrade)
- **Proportions:** Compact readable stylized ratio (~`1:2.6`–`1:3.0` chibi-clean silhouette in ref; slightly sleeker **`1:3.3`–`1:3.8`** for our bespoke Mastermind protagonist!).
- **Outlines:** Crisp uniform `3–5 px` @ `1080p` outer silhouette (`#0D0D10` jet black locked); inner detail lines `1.5–2.5 px`.
- **Sleeves & Hands (KEY UPGRADE OVER LEGACY `build.ts`!):**
  - Replace bare stick-wire arms with **sleeve-colored curved arms** + **outlined 4-finger/thumb articulated hand swaps** (`relaxed_clasped`, `grip_prop`, `pointing`, `open_shock_palms`, `cover_mouth_laugh`).
- **Brows & Cheeks:** **Bold thick pill-rounded eyebrows** floating cleanly above eyes (high readability even at thumbnail size!) + optional **soft coral-pink cheek blush oval** (`#FF7B8E`, `35–55%` opacity) and **full-head red flush tint** (`#E84848`) for extreme embarrassment/panic beats!
- **Hair & Accessories:** Layered sleek hairstyles (ZERO recycled pirate cone-tuft spikes!), crisp accessories (glasses, collar lapels, buttons, drawstrings, earrings, period flat-caps).

---

## 4. BESPOKE CUSTOM CHARACTER MODULAR KIT SPEC (`assets/characters/<char_name>/`)
Each unique character ships as modular vector/PNG parts (or layered articulated 2D card rig):
- **Body & Limbs:** `torso`, `head_base`, `arm_back_upper/lower` *(sleeved!)*, `arm_front_upper/lower` *(sleeved!)*, `leg_R/L`, `boots_scuffed`.
- **Eyes Kit:** `eyes_neutral_halfmoon`, `eyes_blink_half`, `eyes_blink_closed`, `eyes_wide_shock_O`, `eyes_sparkle_panic`, `eyes_narrow_analytical`, `eyes_iq_cyan_glow`, `eyes_looking_side`.
- **Eyebrows Kit (pill-rounded bold):** `brows_calm`, `brows_analytical`, `brows_scared` (`+18°`), `brows_angry` (`-22°`), `brows_shocked` (`+24°`, raised `+0.06 D`).
- **Mouth Visemes Kit:** `mouth_closed`, `mouth_smirk`, `mouth_A_open`, `mouth_O_round`, `mouth_E_wide`, `mouth_wavy_tense`, `mouth_laugh`.
- **Hand Swaps (`#0A0A0D` jet-black fill or `#0D0D10` outline):** `hand_relaxed`, `hand_pointing`, `hand_gripping`, `hand_open_shock`, `hand_cover_mouth`.
- **Anti-Sticker Lighting Blend:** Scene key/ambient tint multiplier + `15%` directional rim-glow matching active lantern/moonlight + `45–60%` contact shadow + subtle BG LensBlur separation!

---

## 5. LIP-SYNC & SPEECH ANIMATION (Measured from `ref_motion_walk_4x3.jpg`)
- **Style:** **Snappy 4–6 shape viseme swap** (`closed`, `half-open talk`, `open A/O wedge with dark interior/tongue`, `wide smile/E`).
- **Timing:** Instant **`1-frame` hard cut** between shapes (zero rubbery mushy morphing!), average shape hold **`5–10 frames` (`0.20–0.40 s`)**.
- **Rule:** Mouth animates **EXCLUSIVELY on quoted spoken dialogue**; listeners & narration keep expressive closed/reaction mouths!

---

## 6. FACIAL EXPRESSIONS & MICRO-ANIMATION (Measured from `ref_motion_expr_4x3.jpg`)
- **Instant 1-Frame Comedy / Shock Pop:** Peak realization/spill/danger beats execute a **hard `1-frame` snap** (e.g. sleepy half-moon smirk → wide shiny panic eyes + both `hand_open_shock` palms raised beside face + open mouth!).
- **Blink Rhythm:** `4-frame` blink every `2.5–4.5 s` (eyes close/swap inside blink during ordinary mood shifts).
- **Micro-Motion:** Subtle breathing scale (`1.00 → 1.015` ~`2.4 s` cycle), subtle head tilt/bob on stressed syllables, animated brow bounce (`+2–4 px`).

---

## 7. BODY ANIMATION, WALKING, RIGGING & Z-ORDER
- **Effective FPS:** `25/30 fps` smooth camera + snappy `1-frame` expression/hand swaps (`12 fps` / on-2s optional for comedic accents).
- **Walking & Action:** Planted-foot stride cycle (`~10–12 f/step` @ `30 fps`, subtle vertical bounce, alternating sleeve-arm swing, coat/hair drag follow-through), prop grip locked `<= 1 cm` to hand socket.
- **Z-Index Order (back → front):** `BG Set` → `BG Blur/DOF` → `Atmosphere/Fog` → `Rim Glow` → `Contact Shadow` → `Back Arm (sleeved)` → `Legs/Boots` → `Torso/Coat` → `Head + Hair` → `Eyes/Brows/Blush/Mouth` → `Front Arm + Hand Swap + Prop` → `FG Parallax Prop` → `Floating Borderless Pop-Up Text` → `Subtle Vignette`.

---

## 8. ENVIRONMENT, BACKGROUND & GROUNDING
- **3-Layer Depth:** Foreground framing silhouette edge + Midground action plane + Deep textured background.
- **Depth of Field (`LensBlur`):** Soft **`4–8 px` Gaussian BG blur** on close-ups and over-the-shoulder dialogue shots (seen cleanly in `ref_motion_walk_4x3.jpg` museum pillars!) while hero & prop remain razor sharp!
- **OUR Upgrade:** Combine reference's clean readability & DOF blur with **OUR kit's richer 3-map PBR textures** (rivets, plank seams, peeling paint, brass patina, engraved watch dials, animated ocean shader + drifting cloud sky!).
- **Grounding:** `45–60%` soft dark contact shadow under every boot/crate/vitrine (`0 mm` float), AO darkening where bulkheads meet deck.

---

## 9. CAMERA, FRAMING & TRANSITIONS (Measured!)
- **Cut Rhythm (`0:00–3:00` measured):** **`112` cuts / `180 s` = `37.3 cuts/min`!!**
  - **Median shot length:** **`1.44 s`** (`mean: 1.59 s`, **`max: 5.36 s`**) — ZERO dead long holds!
  - **Hybrid Long-Form Target:** **`1.5–3.5 s` average beat** (hook `0:00–1:30`: **`<= 2.5 s`**, never exceeding **`5.5 s`** without cut/insert/angle change!).
- **Shot Pattern Rotation:**
  1. **Tilted Wide Establishing** (e.g. diving down cabin/aisle with moving exterior clouds/waves!)
  2. **Over-the-Shoulder (`OTS`) 2-Shot** (speaker framed left/right thirds)
  3. **Tight Reaction Close-Up (`CU`)** with `4–8 px` BG blur + 1-frame expression snap
  4. **Macro Prop Insert (`ECU`)** (watch, coin, calendar plate, glowing gauge, toy boat)
  5. **Side-View Cutaway Schematic** (e.g. airplane schematic → our **16-compartment Titanic hull cutaway**!)
- **Motion:** Continuous gentle push-in (`scale 1.00 → 1.05` over `1.5–4.0 s`) + single-axis impact-only shake (`3–14 f`).

---

## 10. FINAL COLOR GRADING, POST-FX & TYPOGRAPHY
- **Grading:** Crisp lifted darks (`#1C2438` night blue / `#271E15` warm umber — **NO crushed `#000`!**), balanced warm-vs-cool contrast, gentle vignette (`0.89–0.96` corner/center ratio), minimal `0–1.5%` grain.
- **Pop-Up Callout Labels (Reference `hook_09` Verified!):** Minimal **borderless floating text** or ultra-clean slim pill + thin leader line next to prop (ZERO bulky filled dashboard boxes covering walls/faces!), `<= 2` active callouts, `<= 6` words.

---

## 11. AUDIO-VISUAL SYNC & SOUND DESIGN (Measured `0:00–3:00`)
- **Integrated Loudness:** **`-13.4 LUFS`** *(our YouTube-safe target: **`-14.0 ± 0.5 LUFS`**, ceiling **`-1.0 dBTP`**, `alimiter=level=0`!)*
- **Dynamic Range:** **`LRA: 2.9 LU`** (tight, crisp, phone-speaker intelligible narration — matches our `LRA <= 4.0 LU` rule!).
- **True Peak:** `0.0 dBFS` *(we leave `-1.0 dBTP` safety headroom so YouTube doesn't clip!).*
- **Sync Triggers:** 1-frame expression snaps & hand-shock pops land cleanly on punch SFX / word peaks; `2–3 s` dead silence drop right before major thriller reveals!

---

## 12. READY-TO-PASTE `SKILL.md` LOCK BLOCKS

### Block A: `## Target Reference Style Spec (Hybrid v4)`
- Engine: `Three.js + Remotion` (`16:9`, `1920×1080`, `30 fps`), `72 × 10s` patch-render chunks (`max-parallel: 20`).
- Shot cadence: `1.44 s` ref median → **`1.5–3.5 s` target (`<= 2.5 s` in hook, hard max `5.5 s`)**, `17–38 cuts/min`.
- Shot rotation: `Wide Establishing → OTS 2-Shot → Tight CU (+ 4–8px BG LensBlur) → Macro Prop Insert → Side-View Cutaway`.
- Camera drift: Continuous subtle push-in (`1.00 → 1.05`) on every beat; impact-only single-axis shake (`3–14 f`).
- Lighting: Warm practical (`2400K`) vs cool exterior (`7500K`), lifted darks (`#271E15` / `#1C2438`), vignette `0.89–0.96`.
- World detail: Keep **OUR 3-map PBR surfaces** (rivets, plank grain, peeling paint, brass patina, engraved dials) + animated `kit/sea.ts` ocean + drifting cloud shader.
- Typography: Borderless floating pop-up text + thin leader line (`<= 2` callouts/shot, `<= 6` words, zero bulky boxes!).
- Audio: `-14.0 ± 0.5 LUFS`, `LRA <= 4.0 LU`, `-1.0 dBTP` (`alimiter=level=0`), `3 s` silence drop before climax.

### Block B: `## Custom Character Lock & Asset Registry`
- Outline / Ink: **Pure jet black `#0D0D10`** (`max RGB <= 22`; zero plum `#321D26`!).
- Hands / Limbs: **Pure jet black `#0A0A0D`** (`max RGB <= 18`; zero brown `#2E1415`!) — **sleeved rounded arms + 5 articulated hand swaps (`relaxed`, `grip`, `point`, `open_shock`, `cover_mouth`)**.
- Protagonist silhouette: **Bespoke sleek swept-back/layered Mastermind hair**, sharper jawline, tailored collar lapels (ZERO pirate-kit cone-tuft spikes!).
- Expressions: **`>= 20` drawn expressions**, bold pill-rounded eyebrows, soft cheek blush + red panic flush, **`1-frame` hard shock pops**, snappy `4–6` shape `talk()` lip-sync strictly on quoted speech.
- Grounding & Clearance: `45–60%` soft contact shadow under boots, `>= 5 cm` hard (`>= 12 cm` target) head/hair/hat clearance from upper bunks/ceilings/pipes!
