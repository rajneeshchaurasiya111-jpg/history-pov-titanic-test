# Blender 5.3 Long-Form Production Pipeline (`history-pov-longform-kit` v3)

> **Why Full Blender 5.3:** Real animated ocean waves, volumetric/HDRI storm clouds, raytraced museum glass refraction, warm-lantern practical shadows, and Poly Haven CC0 PBR surface depth — while keeping **bespoke 2D illustrated Mastermind character cards** flat to camera, lit by real Blender lights, casting true shadows.

---

## 1. Honest Render Engine & Speed Budget (GitHub Actions Free `20` Runners)

| Shot / Scene Type | Recommended Engine | Settings | Est. Speed / Frame (`1920x1080` CPU) |
|---|---|---|---|
| **Long-form dialogue, cabin interiors, museum, corridors (`12–15 min`)** | **Blender 5.3 `EEVEE` (`BLENDER_EEVEE_NEXT`)** | Raytraced GI/SSR on, `64` TAA samples, volumetrics tile `4 px`, crisp soft shadows | Fast — ideal for `12–15 min` parallel shards (`<= 25 min`/shard!) |
| **Hero macro shots / exterior ocean / Titanic cutaway / glass refraction** | **Cycles CPU + OIDN** | `24–48` samples, `OpenImageDenoise` (`RGB_ALBEDO_NORMAL`), `use_adaptive_sampling = True`, `noise_threshold = 0.02` | Higher cost — render hero plates or short `<= 4 min` episodes in `20` shards (`<= 25–30 min`/shard!) |

> **Hard Safety Rule:** Always run a **`10`-frame `960x540` cost test FIRST** (`s/frame × total_frames / 20 × 1.35`). **Never** launch shards projected `> 30 min` each on GitHub Actions Ubuntu runners (hosted runners drop around `~53–58 min`).
> **Note:** On headless Ubuntu Linux runners without GPU, verify `EEVEE` (`xvfb-run` + Mesa llvmpipe) vs `Cycles CPU` in the `prepare` job before fanning out `20` shards!

---

## 2. Real Animated Ocean & Water (ZERO Static Blue Circles!)

```python
import bpy

def build_animated_ocean(name="NorthAtlanticOcean", size=120.0, frame_end=2250):
    bpy.ops.mesh.primitive_plane_add(size=size, location=(0, 0, 0))
    obj = bpy.context.active_object
    obj.name = name

    mod = obj.modifiers.new("Ocean", "OCEAN")
    mod.geometry_mode = "GENERATE"
    mod.resolution = 16
    mod.spatial_size = 64
    mod.wave_scale = 1.45
    mod.choppiness = 1.2
    mod.wind_velocity = 11.0
    mod.use_foam = True
    mod.foam_layer_name = "foam"

    # Keyframe real ocean time driver across entire timeline (never static!)
    mod.time = 0.0
    mod.keyframe_insert("time", frame=1)
    mod.time = frame_end / 30.0 * 0.85
    mod.keyframe_insert("time", frame=frame_end)
    for fc in obj.animation_data.action.fcurves:
        for kp in fc.keyframe_points:
            kp.interpolation = "LINEAR"

    mat = bpy.data.materials.new("OceanMat")
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (0.015, 0.055, 0.115, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.08
    bsdf.inputs["IOR"].default_value = 1.333
    # Foam mask from Ocean Modifier attribute -> whitecaps
    attr = nt.nodes.new("ShaderNodeAttribute")
    attr.attribute_name = "foam"
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.inputs["A"].default_value = (0.015, 0.055, 0.115, 1.0)
    mix.inputs["B"].default_value = (0.82, 0.90, 0.98, 1.0)
    nt.links.new(attr.outputs["Fac"], mix.inputs["Factor"])
    nt.links.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
    obj.data.materials.append(mat)
    return obj
```

---

## 3. Volumetric / HDRI Night Clouds (ZERO Flat Moon Discs!)

- Load a **Poly Haven CC0 4K/2K night/storm HDRI** (`Environment Texture` → `World`) rotated to match your key moonlight direction (`7500K` `#A8CDFF`).
- Layer **2 drifting volumetric cloud slabs** (or high-altitude Principled Volume + Noise Texture Z-clamped cloud deck animated on X offset across frames!) so clouds genuinely drift past moonlight across portholes & exterior decks.
- If a moon appears, use a **real lit textured UV sphere** with atmospheric glow bloom — **never** a flat white 2D circle mesh.

---

## 4. Textured Hero Backgrounds (Watch / Museum / Bulkheads / Cabin)

- **ZERO flat untextured `Principled BSDF` walls behind hero close-ups!**
- Every museum wall, marble plinth, riveted hull plate, oak plank deck, wool blanket, and brass dial MUST connect **all 3 maps**:
  1. `Albedo / Color` (Poly Haven CC0 or high-res procedural Canvas/Pillow PNG)
  2. `Normal / Bump` (rivet reliefs, wood grain seams, fluted slate grooves, marble veins)
  3. `Roughness` (wet condensation streaks, polished marble veins, dusty soot vs satin brass)
- **Glass Vitrine (Museum Pocket Watch):** real thin glass box with `Transmission = 0.96`, `IOR = 1.50`, `Roughness = 0.03`, subtle warm spotlight dust motes floating inside beam, fluted dark marble wainscoting behind watch!

---

## 5. Bunk / Ceiling / Pipe Clearance Rule (Zero Clipping!)

- Minimum **head/hair/hat clearance above sitting/standing characters inside bunks or low decks = `>= 0.12 m` recommended (`>= 0.05 m` hard QA gate failure!)**.
- Raise realistic **steerage G-deck ceiling to `2.65–2.80 m`** and **upper bunk rail bottom to `>= 1.68 m`** when a seated `1.35 m` tall character sits directly underneath — **visually verify every character head/hair silhouette never touches an upper rail!**

---

## 6. Borderless Floating Pop-Up Text (Compositor / Remotion Overlay)

- **ZERO filled rectangular HUD boxes** cluttering shots!
- Render Blender passes **clean (`NoText` master)** + export screen-space anchor coordinates (`track_points.json`) → overlay crisp **borderless floating kinetic pop-up text** (thin `#00E5FF` leader line + glowing dot + crisp sans-serif text with soft dark drop-shadow, `<= 2` callouts per shot, never overlapping faces!).

---

## 7. Automatic `scene_meta.json` Export Hook (Runs All 4 QA Agents!)

Every Blender build script MUST export `out/scene_meta.json` containing:
- `engine`: `"Blender 5.3 Cycles"` or `"Blender 5.3 EEVEE"`
- `colliders[]`: exact world-space AABBs (`min`, `max`, `kind`) of every bunk, rail, ceiling beam, pipe, wall, vitrine, washbasin
- `characters[]`: world-space `head_center`, `head_radius`, `hair_top_y`, `hat_max_radius`, `torso_min`, `torso_max` sampled at every key shot frame
- `character_specs[]`: `id`, `role`, `rig_source`, `hair_style`, `silhouette`, `outline_hex` (`#0D0D10`), `hand_hex` (`#0A0A0D`), `expressions[]` (`>= 20`), `research_sources[]` (`>= 2`)
- `hud_shots[]`: every pop-up text callout (`box_bg_opacity: 0`, `box_border_px: 0`, `style: "popup_text"|"leader_text"`, `screen_rect`, `head_screen_boxes`)
- `hero_surfaces[]`: `has_albedo_map`, `has_bump_or_normal`, `has_roughness_map`
- `water`: `present`, `animated_ocean_modifier`, `has_foam_or_whitecaps`, `is_static_circle_plane: false`
- `sky`: `visible`, `has_hdri_or_volumetric_clouds`, `is_flat_moon_disc: false`

Then CI runs **BEFORE** rendering any frame:
```bash
python3 checkers/agents/run_all_agents.py out/scene_meta.json --min-expressions 20
```
If **ANY** of the 4 agents fails → **STOP & FIX immediately!**
