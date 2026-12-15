# Known errors (symptom → cause → fix)

Purpose: every row came from a real failure; read it when setting up a project and again at review.

## Environment and render
| Symptom | Cause | Fix |
|---|---|---|
| The EffectComposer draws nothing | newer library versions | use the exact versions pinned in the kit's `package.json`; `npm install --legacy-peer-deps` |
| Black screen or WebGL error on a machine without GPU | Chromium without GPU | `--gl=swangle` (WebGL on the CPU). If there is no WebGL at all, it cannot render on that machine: tell the user |
| The render never finishes | one minute of 1080x1920 video on the CPU is very slow | first time 10 frames at 540x960 (`--frames=0-9`), compute s/frame × total × 1.3 before launching; if it does not fit, tell the user the number |
| Disk full | every bundle copies `public/` to the temp folder | keep only what the video uses in `public/`; delete old bundles at the end |
| Two languages rendered at once: one dies with SIGTERM | both bundle at the same time | one language, then the other, never in parallel |
| Remotion writes a silent audio track | render without audio | when muxing: `-map 0:v:0 -map 1:a:0` |
| `tsc` breaks on draft files | stray `.ts` files inside `out/` | name drafts `.txt` |

## Engine
| Symptom | Cause | Fix |
|---|---|---|
| A second-language render crashes on one frame with `createLinearGradient non-finite` | a retimed cut gives fractional frames (`canon(f)`); an array indexed with a decimal gives `undefined` → NaN | `Math.floor` on every index by frame, phase or step |
| Black squares | NaN in an effect or in the sound | find the division or the index; never a zero-length fade or tail |
| Blotches on a varnish or lacquer layer | `polygonOffset` −1/−1 loses the depth test | `polygonOffset` −2/−24 |
| Ink lines flicker on cars and smooth objects | crease lines on noisy normals | only silhouette and depth-jump lines, smoothed normals, minimum roughness on the specular |
| "The lamp flickers" | animated intensity by default | fixed lights; only flames flicker ±4 % |
| First frame of a cross-fade burnt to white | the fade's start | check the frames of every transition |
| Huge flares and blotches at the edge | shiny props within 2 m of the lens | move the camera away; the foreground frames, it never sweeps |
| A hit lands on another word | the hit's word is not in `words_<lang>.json` | list the beats whose word was not found; fix the word or the beat |

## Image
| Symptom | Cause | Fix |
|---|---|---|
| A strip flickering in a corner or on the floor | two faces on the same plane (z-fighting) | walls 6 mm shorter, slabs 1 cm above the floor, decals at 3-4 mm |
| Sky or a cut wall visible inside an interior | the set was closed only for the first camera key | check the whole camera path |
| Empty or model-kit background | everything dressed the same, or nothing | dress what each shot's camera sees; ≥ 2 living things per shot |
| Copy-paste panels | the same piece unvaried | ±5 % value, ±3° hue, rotation and scale from a fixed seed |
| Texture looks like dirt | strong texture on smooth painted surfaces | calm smooth surfaces; strong texture only on wood, rock and joints |
| Milky glass | glass with roughness or haze | clear, ~4 % haze; what is behind stays visible |
| Sepia or single-colour image | warm light without a cool counterpoint | colour families (`look_and_light.md` §1): no family > 80 % in a wide shot |
| Black or purple night | no visible sources; badly tinted fill | ≥ 2 sources in frame (≥ 3 outdoors), cool and warm; black ≤ 3 % |
| Dull or over-tinted face | the card receives all the light of the place | raise the character's tint/shade gain; a limited coloured light near the face |
| Sign washed out by the light | text with a lit material | emissive text |
| Twinkling motes | many, small and fast | few, big and slow |
| Blur in the centre ("zombies") | aperture or depth blur on | depth blur off; everything sharp |
| Flicker or one-frame pops in the final video | a piece appears, vanishes or blinks | `checkers/flaw_scan.py` on the render; look at every sheet |
| A character inside a set piece | stage positions or paths collide | debug render with HIT logging + `checkers/cam_dump.cjs` + `checkers/hit_scan.py` |

## Characters
| Symptom | Cause | Fix |
|---|---|---|
| Hand passing through an object or the face | pose reused with another object or distance | change the pose, the placement or the object size |
| An object "in the hand" floats | not attached to the hand | 0 px gap, thumb in front, with its shadow |
| Seated character floats or sinks into the seat | different seat height | seat at 0.30 × the character |
| Small, unreadable characters on a phone | camera far or lens too tight | `fov` 85-88°, camera at chest height and close, head at 45 % of the height |
| Features shifted or deformed | look offset out of range | feature offset ≤ 0.2 D |
| "Meaningless" gestures | a pose added just for variety | every pose comes from a row of the production sheet |
| Extras reappear or collide | repeated paths | one pass per scene, ≤ 1.3 m/s, ≥ 0.3 m clearance |

## Process
| Symptom | Cause | Fix |
|---|---|---|
| A wrong shot accepted | nobody looked | nothing counts until it is seen on the contact sheet |
| Rounds on the same piece | changes nobody asked for | what is approved is not touched; at most 2 rounds and only for a serious fault |
| The end does not close the loop | the last shot was planned without looking at f0 | last row of the sheet = same subject, centre, size and speed as f0 |
| Fixing what no longer failed | outdated review list | confirm the fault is still there before touching it |
| Effort spent on reading | whole guides, logs or images | grep sections, `tail` logs, look at ~800 px sheets and full-res crops |

## Long-Form v1–v3 Titanic Audit & Blender 5.3 Upgrade (2026-12-15)
| Symptom | Cause | Fix |
|---|---|---|
| Protagonist's hair spikes pierce upper bunk rail & Tommy's flat-cap grazes bunk underside | No head/hair/hat vs solid furniture AABB collision checker existed | Run `checkers/agents/agent_geometry_clipping.py` (`>= 5 cm` hard gap, `>= 12 cm` target) + set upper bunk rail `>= 1.68 m` & cabin ceiling `2.65–2.80 m` |
| Character reads like recycled pirate kit with brownish hands & plum outline | Reused `kit/character/build.ts` bean/cone-tuft hair + hardcoded `INK="#321D26"` & `HAND_INK="#2E1415"` | Enforce **Agent 2 `agent_character_style.py`**: bespoke Mastermind swept-back hairstyle (no cone tufts!), **jet-black hands `#0A0A0D`**, **jet-black outline `#0D0D10`**, `>= 20` drawn expressions |
| Boxy filled dark HUD rectangles clutter shots & overlap faces | `hudCardMat` drew solid filled boxes with `5 px` borders | Enforce **Agent 3 `agent_hud_clutter.py`**: ZERO box fill/borders — borderless floating pop-up text + thin leader line (`<= 2` callouts/shot, clear of head boxes) |
| Flat blue wall behind museum pocket watch (`B01`), static blue circle & flat white moon disc in porthole | Flat untextured `MeshStandardMaterial` wall & fake 2D porthole disc | Switch to **Full Blender 5.3** (`references/blender_longform_pipeline.md`) + **Agent 4 `agent_environment_depth.py`**: 3-map PBR (`albedo+normal+roughness`) on all hero walls, animated `Ocean Modifier` + foam, HDRI/volumetric drifting clouds |
| `npm run typecheck` fails immediately on untouched zip | Shipped stub `episodes/ep01_titanic/` imported `ThreeCanvas` from `@react-three/fiber` (wrong package) | Exclude broken legacy stub from `tsconfig.json`; never use `ep01_titanic/` as template |
| `scanRing` rotates vertically straight across cutaway camera (`B15`) | Applied `.rotation.z` to a torus already rotated by `.rotateX(Math.PI/2)` | Rotate horizontal ring via `.rotation.y` |
| `flaw_scan.py` distorts `16:9` frames | Hardcoded `216x384` vertical analysis grid | Auto-detect `384x216` (landscape) vs `216x384` (portrait) from `probe_size()` |
| `CharacterSheet` expression rows clipped behind crop masks & labels | Added `spineLen (1.28)` instead of `chin (1.08) + 0.455 = 1.535 D` to `hips_y` | Derive bust/mask/label Y strictly from `head_D = hips_D + 1.535` |
