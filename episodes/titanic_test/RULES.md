# Episode Rules: RMS Titanic Act 1A/1B Test (`episodes/titanic_test/`)

Every rule below is strictly enforced by `episodes/titanic_test/checks.ts` and `STRICT_LONGFORM_CONTRACT.md`:

1. **R01 - Native 16:9 Widescreen:** `1920x1080`, `30 fps`, `2250 frames` (`75.0 s`), `228` spoken words (~`3.04 w/s`).
2. **R02 - Real Kit Engine (Zero Stubs):** Every character uses `kit/character/build.ts` (`buildCharacter`), every prop/set uses `kit/builder.ts`, `kit/painted_wood.ts`, `kit/materials.ts`, and `kit/ink.ts`. Zero `<capsuleGeometry>` / `<circleGeometry>` dummy characters.
3. **R03 - Zero Literal Room Signboards:** No text room-label signboards (`"CABIN"`, `"BOILER ROOM"`). Only historically authentic diegetic artifacts: brass `"APRIL 14, 1912"` calendar plate, museum vitrine plaque, dial numbers, and sci-fi `#00E5FF` IQ wireframe HUD callouts.
4. **R04 - Procedural PBR Wear:** Every bulkhead, plank, blanket, brass fitting, watch dial, and hull plate uses deterministic Canvas PBR textures (`map`, `bumpMap`/`roughnessMap`), never flat solid-color walls.
5. **R05 - Era & Class Dress Lock (1912 Steerage):** Protagonist (19): coarse charcoal herringbone wool coat with damp shoulders, frayed cuffs, cream shirt, corduroy trousers, scuffed muddy boots. Tommy (8, `size: 0.72`): oversized faded navy knit sweater with rolled sleeves, brown tweed flat-cap, patched wool shorts, knit stockings, scuffed boots.
6. **R06 - Grounding & Contact Shadows:** Characters cast `50%+` dark contact shadows directly under boots (`<= 2 mm` gap), directional warm/cool lighting (`2000–2400K` lantern vs `7500K` porthole rim), zero pure-black `#000` shadows.
7. **R07 - Expressions & Quoted Lip-Sync:** Real `Character3` face expressions + `talk()` syllable lip-sync exclusively on Tommy's two quoted lines (`"Can't sleep either?"` and `"My name's Tommy. My dad's waiting for us in New York."`).
8. **R08 - 4–6 Second Visual Beat Cadence:** `16` continuous beats covering `f0..f2249` with `0` uncovered frames; every beat `<= 175 frames` (`<= 5.83 s`).
9. **R09 - Camera Hygiene:** `checkCamera({ height: 1080, maxCuts: 18, maxFov: 72, maxRoll: 20, maxStillPct: 8 })` passes with `0` NaN, exact declared cuts, smooth continuous motion.
10. **R10 - Visual Approval Gate:** Render `ContactSheet16x9`, `CharacterSheet16x9`, `PropsSheet16x9`, and hero `1080p` stills on GitHub Actions parallel runners first. STOP for user approval before any full MP4 render.
