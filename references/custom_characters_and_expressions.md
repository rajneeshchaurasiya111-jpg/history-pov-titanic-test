# Custom Historical Characters, Era Rules & Expression Engine

Print `READ OK: references/custom_characters_and_expressions.md` before building `cast.ts`, `acting.ts`, or custom character outfits/props.

---

## 1. Core Silhouette & Proportion Lock (Brand DNA)

Preserve your signature stylized 2D card character proportions across all historical eras so your channel remains instantly recognizable:

- **Proportions:** Large expressive oval head (`D` = head width, `3.3-3.6` heads total standing height), pill-shaped torso, articulated thin stick limbs with gloved/cuffed hands and shaped historical boots/shoes.
- **Line & Ink Rule:** Clean plum-dark ink outlines (`#321D26`, never pure `#000000`), zero anatomical necks, noses, or ears on the base card; all emotion is driven by oversized expressive eyes, articulated eyebrows, mouth shapes, posture tilt, and costume silhouette.
- **2D Card Orientation:** Characters are rendered as crisp 2.5D upright cards oriented toward the camera plane (`Z-billboard` or controlled `±18°` yaw turn) with layered clothing marks calculated via cylinder projection (`x = R * sin(phi + theta)`, hidden when `cos(phi + theta) < 0`).

---

## 2. Rule-Based Era & Social Class Dress System

Because historical eras and social classes obey strict dress codes, never put two classes in generic outfits. Define every character in `cast.ts` with 4 mandatory layers: **Fabric Texture**, **Silhouette Layer**, **Class Trim**, and **Signature Prop**.

### Reference Class Matrix (Example: 1912 Titanic Roster)

| Character | Historical / Class Rule | Costume & Surface Texture | Signature Props & Visual Clues |
| :--- | :--- | :--- | :--- |
| **Protagonist ("You")** *(Age 19, Steerage)* | 1912 Third-Class Rule: Coarse heavy wool only, no silk or starched white collars. | Charcoal-grey herringbone wool coat (damp shoulders, frayed cuffs), dark brown corduroy trousers, scuffed muddy lace-up boots, wrinkled cream cotton shirt. | Notched crooked brass coin + 12-inch rusted iron wrench; subtle cyan neural-glint in eyes during IQ scans. |
| **Tommy** *(Age 8, Steerage)* | 1912 Immigrant Child Rule: Oversized hand-me-down knitwear for Atlantic crossing. | Oversized faded navy knit sweater with rolled sleeves, brown tweed flat-cap, patched wool shorts, thick wool stockings, scuffed boots. | Hand-carved unpainted wooden toy ship; visible cold breath vapor puffs. |
| **Steward Miller** *(White Star Crew)* | Steward Rule: Crisp navy uniform, brass buttons, zero visible outer pockets. | Double-breasted navy steward jacket with tarnished brass buttons, white cuffs stained with chalky silver-polish residue, stiff left boot shaft bulging with a stolen ladle. | Heavy iron passkey ring + pink Southampton pawnshop receipt corner peeking from vest. |
| **Captain Smith & Officers** *(Bridge Command)* | Royal Naval Reserve Rule: Gold braid sleeve rings, pristine white-topped caps. | Heavy navy greatcoats with gold sleeve stripes (4 rings for Smith, 2 for Murdoch/Lightoller), white officer caps with gold White Star emblems. | Brass dividers, white navigation chalk, heavy leather binoculars case (empty). |
| **First-Class Millionaire** *(A-Deck Elite)* | Edwardian Wealth Rule: Silk top hat, fur-lined overcoat, gold watch chain. | Bulky floor-length black wool overcoat with thick brown beaver-fur collar, white silk scarf, glossy patent-leather dress shoes. | Gold pocket watch chain; flushed cheeks and frantic hand gestures during Boat Deck panic. |

---

## 3. Expanded 20-Expression Catalogue & Acting Rules

Upgrade from basic 3-expression puppets to a **20-State Facial Expression Catalogue** in `cast.ts`:

- **Analytical / IQ States:** `iq_scan` (narrowed eyes + glowing cyan `#00E5FF` iris ring), `calculating` (brows angled inward, slight smirk), `deduction_lock` (sharp single-brow raise + calm steady gaze).
- **Tension & Fear States:** `alert_shock` (wide pupils, raised brows), `cold_shiver` (tight grimace, trembling jaw, breath vapor), `claustrophobic_dread` (wide eyes darting downward toward rising water), `desperate_shout` (open mouth wide, strained brow).
- **Authority & Villain States:** `gruff_glare` (heavy furrowed brow, scowl), `caught_panic` (eyes darting down toward boot, sweat drop, parted lips), `arrogant_sneer` (one-sided smirk, tilted chin), `weary_pride` (heavy eyelids, firm set jaw).
- **Emotional & Relief States:** `protective_warmth` (softened brows, reassuring half-smile), `tearful_goodbye` (glistening lower eyelids, trembling lip), `exhausted_relief` (closed eyes, soft exhale smile).

### Animation Timing & Lip-Sync Rules

1. **Ordinary Beats (1-Frame Hard Snap):** Snap facial expressions cleanly on the exact word boundary (`±1 frame`) - never smear or morph-blend ordinary expressions.
2. **Big Emotional Shifts (`transition(a, b, f0)`):** For major realizations or sacrifices, stagger over `6 frames`: eyebrows shift `f0-f3`, mouth shifts `f2-f6`, eyes blink across `4 frames`, and head lifts `+0.03 D`.
3. **Strict Dialogue Lip-Sync:** Mouth shapes (`9` phoneme shapes at `~12 shapes/sec`) animate **ONLY** on quoted character dialogue lines. During narrator lines, characters hold expressive closed or reactive mouth poses.
4. **Eye Blink Cadence:** Loose blink once every `12-15 seconds` (`2-4 frames`), except during `iq_scan` or `big_exaggeration` holds where eyes stay locked open for intensity.

---

## 4. Exact Prop Grip & Contact Geometry

- **Zero Floating Props:** Every held item (crooked brass coin, iron wrench, wooden toy ship, chalk stick, pocket knife) must attach to the exact hand socket coordinates calculated from `layout.ts` (`<= 1 cm` contact error, `0 px` visual gap).
- **IQ Neural-Scan Overlay:** When the protagonist analyzes a room or villain, render a crisp 3D cyan wireframe/vector HUD (`#00E5FF`) highlighting physical clues (boot bulge, frayed rope strands, pipe pressure, trajectory angles) for `2.5 to 4.5 seconds` without obscuring the character's face.
