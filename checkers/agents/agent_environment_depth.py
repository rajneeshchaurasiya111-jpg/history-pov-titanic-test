#!/usr/bin/env python3
"""Agent 4: Environment Depth, Textured Back-Walls, Real Animated Water & Volumetric Clouds Gate.

Prevents:
- Flat untextured background walls behind hero close-ups (e.g. flat blue museum wall behind pocket watch!).
- Static fake blue circles / flat white moon discs outside portholes & exterior shots.
- Unanimated water planes or flat single-color sky domes in Blender 5.3 scenes.
"""
import argparse
import json
import sys


def check_environment(meta: dict):
    errors = []
    engine = meta.get("engine", "").lower()
    if "blender" not in engine:
        errors.append(f"FAIL [WRONG_ENGINE] engine='{meta.get('engine','')}' (STRICT_LONGFORM_CONTRACT v3 locks Full Blender 5.3!)")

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

    # Water check (only when water appears in scene / exterior / porthole)
    water = meta.get("water")
    if water and water.get("present", False):
        if water.get("animated_ocean_modifier", False) is not True and water.get("animated_wave_driver", False) is not True:
            errors.append("FAIL [STILL_WATER] Water is present without an animated Ocean Modifier or animated wave shader driver!")
        if not water.get("has_foam_or_whitecaps", False):
            errors.append("FAIL [FLAT_WATER] Water lacks foam/crest/roughness breakup!")
        if water.get("is_static_circle_plane", False):
            errors.append("FAIL [FAKE_WATER] Static flat blue circle/plane stand-in banned!")

    # Sky / clouds check (exterior or porthole visibility)
    sky = meta.get("sky")
    if sky and sky.get("visible", False):
        if sky.get("has_hdri_or_volumetric_clouds", False) is not True:
            errors.append("FAIL [FLAT_SKY] Visible sky lacks HDRI clouds or volumetric drifting cloud layer!")
        if sky.get("is_flat_moon_disc", False):
            errors.append("FAIL [FAKE_MOON] Flat 2D white disc moon banned — use HDRI/lit textured sphere + atmosphere haze!")

    # Literal room signboard ban
    for lbl in meta.get("literal_room_signboards", []):
        errors.append(f"FAIL [SIGNBOARD_BANNED] Literal room signboard mesh '{lbl}' found!")

    return errors


def main():
    ap = argparse.ArgumentParser(description="Verify Blender 5.3 textured walls, animated water & volumetric/HDRI clouds.")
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
    print("AGENT_ENVIRONMENT_DEPTH: PASS (Blender 5.3 PBR walls, animated water & cloud checks green)")


if __name__ == "__main__":
    main()
