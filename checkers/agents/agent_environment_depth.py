#!/usr/bin/env python3
"""Agent 4: Environment Depth, Textured Back-Walls, BG LensBlur DOF, Animated Water & Clouds Gate.

Hybrid v4 (Three.js + Remotion locked default; also accepts Blender 5.3 if explicitly chosen!).
Prevents:
- Flat untextured background walls behind hero close-ups (e.g. flat blue museum wall behind pocket watch!).
- Static fake blue circles / flat white moon discs outside portholes & exterior shots.
- Missing subtle BG LensBlur/DOF on close-ups & OTS dialogue shots.
- Unanimated water or flat single-color sky domes.
"""
import argparse
import json
import sys


def check_environment(meta: dict):
    errors = []
    engine = meta.get("engine", "").lower()
    if not any(tok in engine for tok in ("three", "remotion", "blender")):
        errors.append(f"FAIL [BAD_ENGINE] engine='{meta.get('engine','')}' (expected Three.js + Remotion or Blender 5.3)")

    surfaces = meta.get("hero_surfaces", [])
    if not surfaces:
        errors.append("FAIL [NO_SURFACES]: scene_meta.json missing hero_surfaces[]")
    for s in surfaces:
        name = s.get("name", "unnamed")
        if not s.get("has_albedo_map", False):
            errors.append(f"FAIL [FLAT_WALL] '{name}' has NO albedo/color texture map!")
        if not s.get("has_bump_or_normal", False):
            errors.append(f"FAIL [FLAT_RELIEF] '{name}' has NO normal/bump relief map!")
        if not s.get("has_roughness_map", False):
            errors.append(f"FAIL [FLAT_SPECULAR] '{name}' has NO roughness variation map!")

    # Subtle BG DOF blur (reference-matched depth separation on close-ups/OTS!)
    if not meta.get("bg_dof_enabled", False):
        errors.append("FAIL [NO_BG_DOF] bg_dof_enabled must be true (4-8px soft BG blur on CU/OTS shots!)")

    # Water check (animated kit/sea.ts wave shader OR Blender Ocean Modifier!)
    water = meta.get("water")
    if water and water.get("present", False):
        has_anim = water.get("animated_ocean_modifier", False) or water.get("animated_wave_driver", False)
        if not has_anim:
            errors.append("FAIL [STILL_WATER] Water is present without animated kit/sea.ts shader or Ocean Modifier!")
        if not water.get("has_foam_or_whitecaps", False):
            errors.append("FAIL [FLAT_WATER] Water lacks foam/crest/roughness breakup!")
        if water.get("is_static_circle_plane", False):
            errors.append("FAIL [FAKE_WATER] Static flat blue circle/plane stand-in banned!")

    # Sky / clouds check (animated cloud shader OR HDRI/volumetric drifting clouds!)
    sky = meta.get("sky")
    if sky and sky.get("visible", False):
        if sky.get("has_hdri_or_volumetric_clouds", False) is not True:
            errors.append("FAIL [FLAT_SKY] Visible sky lacks HDRI, drifting cloud shader, or volumetric clouds!")
        if sky.get("is_flat_moon_disc", False):
            errors.append("FAIL [FAKE_MOON] Flat 2D white disc moon banned — use textured lit sphere + atmospheric halo!")

    for lbl in meta.get("literal_room_signboards", []):
        errors.append(f"FAIL [SIGNBOARD_BANNED] Literal room signboard mesh '{lbl}' found!")

    return errors


def main():
    ap = argparse.ArgumentParser(description="Verify Hybrid v4 PBR walls, BG DOF blur, animated water & clouds.")
    ap.add_argument("scene_meta")
    args = ap.parse_args()
    with open(args.scene_meta, encoding="utf-8") as fh:
        meta = json.load(fh)
    errors = check_environment(meta)
    for e in errors:
        print(e)
    if errors:
        print(f"AGENT_ENVIRONMENT_DEPTH: FAIL ({len(errors)} violation(s))")
        sys.exit(1)
    print(f"AGENT_ENVIRONMENT_DEPTH: PASS ({meta.get('engine')} PBR walls, BG DOF, animated water & cloud checks green)")


if __name__ == "__main__":
    main()
