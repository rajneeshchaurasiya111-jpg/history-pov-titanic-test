# STRICT_VIDEO_CONTRACT.md
> Universal Anti-Shortcut Production Contract for **every** installed video & animation skill.
> Attach this file (or paste it) at the start of any video/animation chat so the AI follows the skill properly, takes **zero** lazy shortcuts, proves visual quality via stills **before** rendering, and learns from every mistake.

---

## 0. Hard Rule Before Writing a Single Line of Code
1. **Read the active skill completely — NEVER rely on memory or summaries.**
2. Print a 1-line confirmation (`READ OK: <path>`) for **every** required file listed in Section 1 for the active skill before writing any plan, script, shader, or scene file.
3. If the task is ambiguous (topic, style, duration, aspect ratio, captions, voice speed, render resolution), **ask first** instead of guessing.
4. **Never** run local Termux video rendering when a ready project/render workflow applies — always use the **GitHub Actions parallel pipeline** (`max-parallel: 20` on Free public repos, keeping each shard **<= 25–30 min** so hosted runners never drop communication!).

---

## 1. Mandatory Reading Checklist by Skill

Read **all** files under whichever skill(s) match the project:

### A. `rick-style-short` (Blender 5.3 + 2D Hand-Drawn Character Cards)
- `SKILL.md`
- `references/world.md` *(NEVER skip — ground, ink rules, grass counts, Poly Haven IDs!)*
- `references/camera.md`
- `references/animation.md`
- `references/characters.md`
- `references/research.md` *(required when scripting/timing)*
- `references/lessons.md` *(all paid-for bugs & verified fixes)*

### B. `animated-shorts-kit` (Three.js + Remotion 2D-in-3D Viral Shorts)
- `SKILL.md`
- `references/01_WORKFLOW.md`
- `references/02_STORY_FORMULA.md`
- `references/03_CAMERA_GRAMMAR.md`
- `references/04_SHAPE_GUIDE.md`
- `references/05_AGENT_TEAM.md`
- `references/06_CHECKS.md`
- `references/07_BASIC_LIGHT.md`
- `references/08_PREMIUM_LIGHT.md`
- `references/09_V2_STYLE_AND_DIFFERENTIATION.md`

### C. `copy-any-style` (Reverse-Engineered Channel Style Films)
- `SKILL.md`
- `references/routes.md`
- `references/measurements.md`
- `references/profile-template.md`
- `references/blender-rules.md` *(if Blender route)*
- `references/script-and-sound.md`
- `references/wording.md`

### D. `shot-director` (Planning / Shot Lists / AI Video Prompts / Camera Critique)
- `SKILL.md`
- `references/foundations.md`
- `references/moves.md`
- `references/templates.md`
- `references/cheat-sheets.md`
- `references/time-and-space.md`
- `references/review.md`
- `references/instructions.md`

### E. `still-to-film` (2.5D Depth-Parallax Films from Stills)
- `SKILL.md`
- `references/pipeline.md`
- `references/depth-renderer.md`
- `references/blender-route.md` *(if CG inserts used)*
- `references/footage-as-light.md`
- `references/finishing.md`
- `references/pitfalls.md`

### F. `animation-video-skill-by-mridul` (2D Flat-Cartoon VO-Synced Reels/Shorts)
- `SKILL.md`
- `references/api.md`
- `references/font_options.md`
- `references/fontbd_local_installation.md` *(if Bangla/custom fonts)*

### G. `threejs-*` Skills (load every one touched by the scene)
- Always: `threejs-fundamentals`, `threejs-lighting`, `threejs-materials`, `threejs-camera`/controls
- Plus as needed: `threejs-geometry`, `threejs-textures`, `threejs-loaders`, `threejs-animation`, `threejs-shaders`, `threejs-postprocessing`, `threejs-performance`, `threejs-asset-pipeline`, `threejs-react-three-fiber`

---

## 2. Hard Ban on Lazy Shortcuts (AUTO-REJECT If Any Appear)

Every item below caused real rejected renders — **never** ship any of these:

| Area | BANNED Shortcut | REQUIRED Standard |
|---|---|---|
| **Trees & Foliage** | Icosphere/blob/cone trees, flat plastic green/white canopies | Real Poly Haven CC0 branching trees (`tree_small_02`, `island_tree_02`, etc.), shared-mesh instanced via `material_slots[i].link = "OBJECT"`, preserving leaf alpha cutouts & leaf luminance when coated/tinted |
| **Fruit & Hero Props** | Plain UV-spheres or boxy stand-in props | Real CC0 GLB/glTF hero assets (`food_apple_01`, `wicker_basket_01`, etc.) or high-detail sculpted meshes with proper PBR maps; baskets/crates meant to look full must actually be **filled across the whole rim**, not one tiny corner pile |
| **Insects / Small Creatures** | Primitive spheres, flat NGon circle wings, stick cylinders | Hand-drawn `1024x768` RGBA sprite cards (`kit2/vec.py` + `kit2/rick10.py`) per acting state (`hunt`, `brake`, `panic`/`clay`) + OpenGL `_n.png` normal maps lit live via `flatshade` with a far `sun_proxy` empty |
| **Outlines / Ink** | `add_ink()` on trees, fences, grass, rocks, twigs, water, ground, or Poly Haven assets | Ink hulls **only** on code-built stylized buildings/hero cartoon props/characters — **never** on foliage, fences, terrain, or CC0 nature models |
| **Ground / Terrain** | Flat smooth neon-green plane, `hue.Factor = 0.25`, sparse `~50` grass clumps, dark poop-like rocks | `>=160x160` sculpted heightfield (wheel ruts, row berms, micro-fbm), 4 real Poly Haven layers (`hue.Factor >= 0.70`, `normal Strength >= 1.5`), tilled tree-well mulch rings, dense zero-ink scatter (`300+` tall + `200+` low grass kept **out** of wheel-rut centers, shrubs, twigs, fallen fruit, **pale** pebbles) |
| **Mist / Smoke / Rain** | Opaque white icosphere puffs, thick solid white plastic rain rods | Soft feathered translucent mist (`LayerWeight` Facing falloff + `TexNoise` alpha); ultra-thin soft rain (`radius <= 0.003–0.004`, `alpha <= 0.22–0.30`) — never placing thick white rods across hero faces/baskets |
| **Sky & Color Contrast** | Multiplying blue HDRI sky by heavy yellow/orange gradient (turns murky olive-brown!) | Clean separated bright sky palettes (deep-blue night, crisp azure-gold day, clean violet-orange sunset); check background foliage never disappears into muddy sky |
| **Foliage Clarity / Denoising** | Low-res `pct=50` + `samples=6` OIDN on wide distant tree shots (turns leaves into watercolor mush!) | Preview stills can check framing at `pct=50, samples=12`, **but final distant foliage/hero payoff shots MUST render sharp** (`pct=100` or `samples >= 16–24`, relaxed DOF `f/6.3–f/8` on wide establishing shots so background trees stay crisp!) |
| **Camera Motion** | Static parked end holds (`0.03 m` creep), disconnected cuts, tiny distant heroes | Smooth eased **high-to-low drone glides** (`uper se niche`) introducing heroes/sets; **continuous** lateral/forward motion all the way to the final frame; when showing insects/objects on trees, **slide smoothly alongside them right onto the tree/target**; **push smoothly closer** to characters as they speak |
| **Portrait 9:16 Framing** | Guessing focal lengths (cropping faces/hats/baskets/apples at edges) | With `sensor_fit="AUTO"`, `sensor_width=36mm` on `1080x1920`, horizontal width = `20.25mm` ⇒ half-width = `dist * 10.125 / lens_mm`. Verify every edge subject fits with >= 10% margin |
| **Audio & Music** | Ominous/horror music beds on upbeat stories; raw `loudnorm` only on VO; `alimiter` with default `level=1` | Filter out dark/ominous/horror/scary/sad titles on Freesound; run **two-pass `loudnorm=I=-14.1:TP=-2.0:LRA=2.3`** + **`alimiter=limit=0.794:level=0`** (note `level=0`!) **after `amix`**; verify final MP4 hits **`-14.1 ± 0.3 LUFS` / `<= -1.5 dBFS`** |
| **Rig / Kit Bugs** | Blindly copying unpatched kit files | Ensure `mo_teeth=0.0` in `toonrig.py` `DEF` and `V.get("mo_teeth", 0.0)`; watch for vertical shading/shadow seams on camera-facing cards when camera moves low |
| **GitHub Shards** | Overloading one runner for `>50 min` CPU saturation (causes hosted-runner disconnect!) | Keep each shard **`<= 25–30 min`** (`20–30 frames/shard` on heavy 3D foliage sets, `max-parallel: 20`). If 1–2 shards flake, use `gh run rerun <RUN_ID> --failed` rather than throwing away healthy shards |
| **Captions & Grounding** | Floating props/characters; captions covering hero action/baskets | Seat every prop/character/tree/fence post at `hf(x, y)`; keep 1–2 word bold captions clear of key visual reveals |

---

## 3. Mandatory 4-Gate Workflow (NO Gate Skipping!)

### Gate 1 — Plan & Asset Check (Before Coding)
- State exact style, target duration, resolution/samples, asset IDs (verified in Poly Haven JSON / kit library — **never invent asset IDs**), downloadable sizes, and realistic render ETA.
- List every camera move per beat (subject, end framing, drone glide path, speaking push-in, portrait FOV math).

### Gate 2 — Fast `mode=stills` Lookdev Pack (Before ANY Full Render)
- Always run **`mode=stills` FIRST** producing:
  1. **Labeled full-video contact sheet** (`>= 3` key beat frames per slot/scene, `slot | frame | time` header on each tile)
  2. **Zoomed hero close-ups** (`tree green`, `tree coated/variant`, `hero creature/prop`, `low ground micro-detail`) — **ALWAYS save `.blend` first, THEN call `cam.animation_data_clear()`** so close-up cameras never snap back to `FlowCamL`!
  3. **Raw sprite preview sheet** for any new 2D hand-drawn art.

### Gate 3 — Blind Critic Audit + User Approval (`STOP` Gate)
- Open **every** contact sheet, close-up, and sprite preview directly with `read_file`.
- Automated checks (`motion_check: PASS`, `one_shadow_check`, `freezedetect`, bbox clearance) **do NOT prove visual quality**!
- Log every visible defect as `D1, D2, ...` (muddy sky, blurry leaves, dark poop-rocks, cropped edges, vertical card seams, thick rain rods, floating grass, half-empty baskets, parked cameras). Fix **all** real defects first.
- Show the verified stills to the user and **STOP**. **DO NOT launch `mode=full` until the user explicitly approves** (e.g., `"haan look accha hai"` / `"render karo"`).

### Gate 4 — Full Master QC (Before Saying "Done")
- Extract **full-res PNG frames** directly from the final encoded MP4 (especially **distant foliage shots, endings, and fast transitions**) and inspect them with `read_file` — contact sheet thumbnails hide blur!
- Verify directly from command output:
  - `ffprobe` resolution, fps, frame count, duration
  - `freezedetect=n=0.001:d=0.2` (`0` frozen spans)
  - `ebur128=peak=true` (`I: -14.1 ± 0.3 LUFS`, `Peak <= -1.5 dBFS`)
  - `motion_check.py` (explain or fix **every** flag honestly — never hide flags!)
  - `CREDITS_SFX.md` (every track CC0/CC BY and mood-matched to the story)
- Report results honestly, including any remaining imperfections.

---

## 4. Continuous Improvement Rule (Always Active)
Whenever you fix **any** visual, shading, rigging, camera, workflow, or audio defect:
1. Update the **active skill's lessons doc** (e.g., `rick-style-short/references/lessons.md`, or `NEVER_REPEAT.md` for `animated-shorts-kit` projects) with the **exact bug + root cause + verified fix** before finishing your turn.
2. End your reply with a compact checklist:
   - Exact defects fixed (`D1..Dn`)
   - Updated files (clickable links)
   - Verified proof (stills / full-res PNGs / LUFS / freeze / motion numbers / run ID)
   - Any open risk or optional polish

---

## 5. One-Line Starter Prompt to Paste Into Any Future Chat
```text
Follow /data/user/0/ai.antigem/files/home/.gemini/antigravity-cli/scratch/STRICT_VIDEO_CONTRACT.md strictly. Read every required file of the active skill first and print "READ OK: <path>" for each. Zero shortcuts. Run mode=stills contact sheet + hero close-ups first and STOP for my approval ("haan look accha hai") before any full render.
```
