# Bespoke Mastermind Character Spec (`history-pov-longform-kit` v3)

> **STRICT LOCK:** NEVER reuse the generic `cartoon-shorts-kit` pirate bean/cone-tuft rig (`RED_PIRATE`, `BLUE_PIRATE`, `makeHair` cone spikes, plum `#321D26` ink, or brown `#2E1415` hands) in `history-pov-longform-kit`!

---

## 1. Locked Ink & Hand Palette (Verified by `agent_character_style.py`)

| Element | Locked Hex | RGB Rule | Banned Legacy Values |
|---|---|---|---|
| **Character Outline / Ink** | **`#0D0D10`** (jet black; alt ultra-dark espresso `#120E0D` if explicitly requested) | `max(R, G, B) <= 22` | `#321D26` (plum), `#2B1820` |
| **Hands / Gloves / Limbs** | **`#0A0A0D`** (pure jet black) | `max(R, G, B) <= 18` | `#2E1415` (maroon-brown) |
| **Face Fill** | `#FBF6EE` (day `L* >= 95`), lit warmly/coolly inside Blender scene | Clean cel crescent shadow (`12–18 L*` darker) | Muddy brown wash |
| **IQ Neural Glint (Protagonist only)** | **`#00E5FF`** electric cyan iris ring/glow during active calculation beats | Soft additive rim only | Permanent glowing lamps |

---

## 2. Bespoke "Mastermind IQ" Protagonist Silhouette

Replace rounded pirate bean + cone-tuft spikes with a **sleek, sharp, original 2D vector illustration card** (exported at `>= 1024x1536` transparent PNG sprite atlas OR layered Blender grease-pencil/SVG planes):

- **Hairstyle:** **Sleek swept-back / side-parted layered hair** with 2–3 sharp flowing forehead strands framing calm analytical brows — **zero spiky cone tufts!**
- **Face & Posture:** Slightly sharper jawline oval (not featureless white egg ball!), intense narrowed calculating eyes, composed chin-level posture, crisp neck transition cleanly seated into collar.
- **Clothing Silhouette (Era-Locked per `research_brief.json`):**
  - e.g. 1912 Steerage Protagonist: **tailored-yet-worn charcoal herringbone wool overcoat** with distinct **folded collar lapels**, damp darkened shoulders, textured cream collarless cotton shirt, dark brown corduroy trousers, scuffed muddy lace-up leather boots.
  - Zero generic flat-colored tubes, zero recycled pirate sashes/bandanas/tricorns!
- **Hand Props:** Anchored cleanly to jet-black hands (`<= 1 cm` gap) — e.g. crooked V-notched brass coin, 12-inch forged rusted wrench.

---

## 3. Supporting & Child Characters (e.g., Tommy, Age 8)

- Every supporting role gets a **brand-new bespoke silhouette & period hairstyle** sourced from `research_brief.json` (`>= 2` historical sources).
- Authentic age/height ratio (e.g. 8-year-old Tommy `0.68–0.72×` adult height, slightly larger expressive eyes, oversized hand-me-down knit sweater with chunky rolled sleeves, sculpted textured brown tweed flat-cap, patched shorts, thick stockings, boots grounded cleanly on floor or wooden crate footstool).
- Jet-black ink (`#0D0D10`) and jet-black hands (`#0A0A0D`) apply consistently across the ENTIRE cast!

---

## 4. 20+ Actually Drawn & Animated Expressions (Mandatory!)

Every protagonist & lead cast sheet MUST actually draw and render **all 20+ expressions** (`agent_character_style.py --min-expressions 20`), NOT just list names in a dictionary:
1. `neutral_calm` · 2. `analytical_narrow` · 3. `iq_scan_cyan` · 4. `shock_wide` · 5. `disoriented_wake` · 6. `suspicious_side` · 7. `grim_realization` · 8. `calculating_smirk` · 9. `urgent_command` · 10. `whisper_quiet` · 11. `shy_hopeful` · 12. `timid_fear` · 13. `shiver_cold` · 14. `awe_wonder` · 15. `determined_jaw` · 16. `exhausted_breath` · 17. `panic_sweat` · 18. `relief_exhale` · 19. `doubt_brow` · 20. `blink_closed` (+ dedicated lip-sync mouth set `A/E/I/O/U/M/F/L` active **only** on quoted character dialogue!).
