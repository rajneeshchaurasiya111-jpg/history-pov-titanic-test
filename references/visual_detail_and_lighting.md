# Visual Detail, PBR Textures, Lighting & Compositing Rules

Print `READ OK: references/visual_detail_and_lighting.md` before writing 3D environment code (`sets.ts`, `world.ts`, `props.ts`, `lights.ts`) or generating visual storyboards.

---

## 1. The 5-Layer Cinematic Upgrade (Replacing Flat Shorts Visuals)

To make a 14-minute historical thriller feel claustrophobic, cold, and physically real while keeping your signature stylized 2D vector characters, enforce these five upgrades in every scene:

| Visual Layer | Old Shorts Style (Banned in Long-Form) | New 16:9 Long-Form Standard |
| :--- | :--- | :--- |
| **1. Surface Textures & Wear** | Flat solid-color walls, smooth untextured wood planks, clean geometric blocks. | **Procedural PBR Surface Detail:** Rusted iron rivets, damp condensation streaks on steel plates, coal soot smudges, salt-crusted oak planks, frayed hemp rope fibers, and tarnished brass plaques. |
| **2. Lighting & Atmosphere** | Single flat overhead light or uniform daytime brightness across indoor/outdoor scenes. | **Three-Point Moody Lighting:** Warm `2400K` amber oil-lantern key lights indoors contrasted against freezing `7500K-8000K` cyan/silver moonlight outdoors, plus volumetric steam/fog plumes. |
| **3. 2D Character Integration** | Flat vector shapes floating disconnected above the 3D floor. | **Integrated 2.5D Rig:** Keep signature oval head + pill torso + plum ink (`#321D26`), add subtle fabric fold lines, a `15%` inner edge rim-light matching scene light color, and a `45-60%` soft contact shadow directly under boots. |
| **4. Camera Framing** | Static 9:16 front-facing medium shots with characters standing in a straight line. | **16:9 Cinematic Blocking:** Rule-of-Thirds placement, Over-the-Shoulder (OTS) shots, Low-Angle power framing, Dutch tilts (`8°-20°`) during disasters, and dynamic push-ins every `4-6 seconds`. |
| **5. Foreground & Depth** | Empty space between the lens and characters. | **3-Layer Depth Parallax:** Out-of-focus foreground pipes/railings/crates passing close to the lens, sharp mid-ground character action, and `10-20%` Z-depth atmospheric haze separating background walls. |

---

## 2. Environment Architecture & Anti-Label Rule

- **Zero Literal Signboard Labels:** Never place giant cartoon text boards on walls (`"DEBTORS CELL"`, `"BOSTON HARBOR"`, `"ENGINE ROOM"`). Establish location through authentic period props: riveted bulkheads, pressure gauges, bolted washbasins, calendar plates (`April 14, 1912`), mahogany chart tables, brass engine telegraphs, and wooden davits.
- **4-6 Dense Corners Rule:** Every indoor and deck set must contain 4 to 6 richly detailed prop clusters (coiled frozen ropes, riveted crates, pipe valves, lanterns, life rings, luggage trunks) so no wide shot ever shows an empty corner.
- **Material Variation:** Vary wood plank value by `±5%` and hue by `±3°` from a deterministic seed so decks and walls look handcrafted and weathered rather than copy-pasted tiles.

---

## 3. Act-by-Act Color Script & Lighting Palette

Shift the dominant color palette smoothly across the 4 Acts of a 14-minute episode to guide viewer emotion:

| Story Act | Dominant Background Hex | Accent / Highlight Hex | Lighting & Mood Rule |
| :--- | :--- | :--- | :--- |
| **Act 1: Setup & Anchor** *(0:00 - 3:30)* | Coal Charcoal (`#1E242B`) & Rust Brown (`#4A3525`) | Lantern Amber (`#D97706`) + Cyan IQ Scan (`#00E5FF`) | Claustrophobic, warm, industrial - makes lower decks feel heavy and trapped. |
| **Act 2: Authority & Crisis** *(3:30 - 7:00)* | Deep Atlantic Navy (`#0B192C`) & Slate Blue (`#1E3A5F`) | Binnacle Emerald (`#10B981`) + Ice Cyan (`#7DD3FC`) | Cold, tense, silent - stark contrast between warm interiors and freezing night air. |
| **Act 3: Escalation & Trap** *(7:00 - 11:00)* | Storm Steel (`#111827`) & Freezing Teal (`#0F4C5C`) | Distress Flare White (`#F8FAFC`) + Alert Red (`#DC2626`) | Urgent, chaotic, disorienting - harsh flare highlights and flickering corridor bulbs. |
| **Act 4: Climax & Resolution** *(11:00 - 14:30)* | Void Black (`#030712`) -> Dawn Mist (`#CBD5E1`) | Starlight Silver (`#E2E8F0`) -> Sunrise Gold (`#F59E0B`) | Total isolation in dark ocean resolving into warm golden relief at sunrise. |

---

## 4. 2D-to-3D Compositing Checklist

1. **Ground Contact Shadow:** Every standing character renders an elliptical dark ambient-occlusion shadow (`opacity 0.50`, soft falloff) directly beneath each boot sole at `y = setFloorY + 0.002` plus a directional projected shadow from the scene's key light.
2. **Directional Edge Rim-Light:** Apply a `15%` inner edge highlight on the side of the 2D character card facing the active light source (`#FBBF24` near oil lanterns, `#38BDF8` in moonlight, `#00E5FF` during IQ neural-scan overlays).
3. **Face Shadow Crescent:** Render a soft crescent shadow (`8-15%` of face area, `12-18 L*` darker than face white, tinted toward `#2C2D3E` at night or `#3F221B` indoors) on the side opposite the key light.
4. **Z-Depth Atmospheric Haze:** Place a subtle `10-20%` exponential distance fog between foreground characters and distant 3D walls so characters pop cleanly while feeling physically embedded in the air of the room.
