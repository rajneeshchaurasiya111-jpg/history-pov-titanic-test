# Episode 01 Rules: What If You Woke Up on the Titanic With Infinite IQ?

Every rule below is a binding production requirement enforced by `episodes/ep01_titanic/checks.ts`:

1. **R01 - Native 16:9 Widescreen Master:** Composition runs at `1920x1080`, `30 fps`, `26,100 frames` (`14:30` runtime).
2. **R02 - Zero Literal Room Signboards:** No text signboard meshes (`"ENGINE ROOM"`, `"BRIG"`, `"BOAT DECK"`) anywhere in 3D sets; location is established through riveted steel bulkheads, pressure gauges, mahogany chart tables, and wooden davits.
3. **R03 - Procedural PBR Surface Wear:** Every wood, iron, brass, and steel surface applies deterministic grain/rust/dampness variation (`±5%` value, `±3°` hue); zero flat solid-color walls.
4. **R04 - Era & Social Class Dress Lock:** Protagonist and Tommy wear coarse 1912 third-class wool/knitwear; Steward Miller wears double-breasted White Star navy uniform with chalky silver-polish cuffs and bulging left boot; Bridge officers wear Royal Naval Reserve gold-braid greatcoats; First-Class Millionaire wears beaver-fur overcoat and top hat.
5. **R05 - 2.5D Character Grounding:** Every character card renders a `50%` opacity dark contact shadow directly under each boot (`<= 2 mm` above deck), a projected directional ground shadow, and a `15%` directional rim-light matching the active scene key light.
6. **R06 - 20-Expression & Lip-Sync Discipline:** Facial expressions snap in `1 frame` on ordinary dialogue or stagger over `6 frames` via `transition()` on major realizations; mouths animate exclusively on quoted character speech (`~12 shapes/sec`).
7. **R07 - Exact Prop Grip Geometry:** Crooked notched brass coin, 12-inch rusted iron wrench, hand-carved wooden toy boat, navigation chalk, and pocket knife attach to hand sockets within `<= 1.0 cm` tolerance (`0 px` floating gap).
8. **R08 - 4-6 Second Visual Beat Cadence:** No static camera hold exceeds `180 frames` (`6.0 seconds`). Every `120-180 frames` executes a `2-4%` push-in, OTS cut, macro prop insert, IQ cyan wireframe scan, or Dutch tilt (`8°-20°`).
9. **R09 - Impact-Only Camera Shake:** Shake triggers exclusively on physical impacts (11:40 PM iceberg collision, steam valve burst, cast-iron latch snap, forward funnel splashdown) over `3-14 frames` on one primary axis.
10. **R10 - 3-Track Audio & Loudness Target:** Mixed via `audio/sound.py` with `--music-lu 20 --duck-db 8 --ambience-lu 26 --target -14 --ceiling -1`, including 3 seconds of dead silence before the 11:40 PM iceberg impact.
