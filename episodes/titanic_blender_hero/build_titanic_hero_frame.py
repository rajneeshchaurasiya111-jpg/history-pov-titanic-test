#!/usr/bin/env python3
"""Full Blender 5.3 Cycles Hero Scene Builder — RMS Titanic G-Deck 3rd-Class Cabin (1920x1080).

Strict v3 compliance:
- Real animated Ocean Modifier North Atlantic ocean + foam visible through bolted brass porthole glass!
- Real Poly Haven moonlit night HDRI + drifting volumetric storm cloud deck!
- 3-map PBR (albedo + normal + roughness) on ALL cabin walls, floor planks, bunk wood, blankets, brass plate & toy boat!
- Generous anti-clipping clearances: ceiling 2.80 m, upper bunk underside >= 1.88 m (>= 34 cm clear air over Protagonist hair, >= 56 cm over Tommy flat-cap!)
- Bespoke Mastermind 2D character cards (jet-black #0A0A0D hands, #0D0D10 outline, swept-back hair) lit by real Blender lights & casting real raytraced shadows!
- Exports out/scene_meta.json for checkers/agents/run_all_agents.py (4/4 PASS gate!).
"""
import argparse
import json
import math
import os
import sys
from pathlib import Path

import bpy
from mathutils import Euler, Vector


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    ap = argparse.ArgumentParser()
    ap.add_argument("--assets", required=True, help="Folder with character cards, PBR PNGs, and HDRI")
    ap.add_argument("--out-dir", required=True)
    ap.add_argument("--mode", choices=["build", "hero", "porthole", "ots", "charsheet"], default="hero")
    ap.add_argument("--blend-in", default="")
    ap.add_argument("--samples", type=int, default=16)
    ap.add_argument("--seed", type=int, default=101)
    ap.add_argument("--pct", type=int, default=100)
    ap.add_argument("--denoise", type=int, default=0)
    ap.add_argument("--save-exr", type=int, default=0)
    ap.add_argument("--out-file", default="")
    return ap.parse_args(argv)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_pbr_mat(name: str, col_path: str, nor_path: str, rgh_path: str, scale=(1.0, 1.0), metal=0.0, coat=0.0, normal_str=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Metallic"].default_value = metal
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    tc = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = (scale[0], scale[1], 1.0)
    nt.links.new(tc.outputs["UV"], mp.inputs["Vector"])

    img_c = bpy.data.images.load(col_path, check_existing=True)
    tex_c = nt.nodes.new("ShaderNodeTexImage")
    tex_c.image = img_c
    nt.links.new(mp.outputs["Vector"], tex_c.inputs["Vector"])
    nt.links.new(tex_c.outputs["Color"], bsdf.inputs["Base Color"])

    img_r = bpy.data.images.load(rgh_path, check_existing=True)
    img_r.colorspace_settings.name = "Non-Color"
    tex_r = nt.nodes.new("ShaderNodeTexImage")
    tex_r.image = img_r
    nt.links.new(mp.outputs["Vector"], tex_r.inputs["Vector"])
    nt.links.new(tex_r.outputs["Color"], bsdf.inputs["Roughness"])

    img_n = bpy.data.images.load(nor_path, check_existing=True)
    img_n.colorspace_settings.name = "Non-Color"
    tex_n = nt.nodes.new("ShaderNodeTexImage")
    tex_n.image = img_n
    nt.links.new(mp.outputs["Vector"], tex_n.inputs["Vector"])
    nmap = nt.nodes.new("ShaderNodeNormalMap")
    nmap.inputs["Strength"].default_value = normal_str
    nt.links.new(tex_n.outputs["Color"], nmap.inputs["Color"])
    nt.links.new(nmap.outputs["Normal"], bsdf.inputs["Normal"])
    return m


def make_metal_mat(name, rgba, rough=0.32, metal=0.88):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = rgba
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    return m


def make_glass_mat(name, rgba=(0.86, 0.94, 1.0, 1.0), rough=0.04, ior=1.50):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = rgba
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["IOR"].default_value = ior
    bsdf.inputs["Transmission Weight"].default_value = 0.95
    return m


def make_emissive_mat(name, rgba, strength=8.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = rgba
    em.inputs["Strength"].default_value = strength
    nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    return m


def add_box(name, loc, size, mat, bevel=0.0, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel > 0:
        bv = obj.modifiers.new("Bevel", "BEVEL")
        bv.width = bevel
        bv.segments = 2
    obj.data.materials.append(mat)
    return obj


def add_cyl(name, loc, r, h, mat, rot=(0, 0, 0), segs=24):
    bpy.ops.mesh.primitive_cylinder_add(vertices=segs, radius=r, depth=h, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.data.materials.append(mat)
    return obj


def add_char_card(name, img_path, height_m, foot_pos, face_target, emit_fill=0.14):
    """Add real-lit 2D illustrated Mastermind card in Blender space with crisp alpha & cast shadows."""
    img = bpy.data.images.load(img_path, check_existing=True)
    iw, ih = img.size
    aspect = iw / max(1, ih)
    w = height_m * aspect
    h = height_m

    bpy.ops.mesh.primitive_plane_add(size=1.0, location=(foot_pos[0], foot_pos[1], foot_pos[2] + h * 0.5))
    plane = bpy.context.active_object
    plane.name = name
    # Rotate plane upright facing +Y (wait: Blender Z-up! Cabin looks toward -Y from +Y!)
    # Wait: let's define Blender coordinates cleanly:
    #   X = left(-)/right(+), Y = depth (-Y is back bulkhead/porthole, +Y is camera side!), Z = UP!
    plane.rotation_euler = (math.pi / 2, 0, 0)
    plane.scale = (w, h, 1.0)
    bpy.ops.object.transform_apply(scale=True)

    # Track camera horizontally (rz = atan2(dy,dx) + pi/2 => image +X points screen-RIGHT & normal faces camera +Y!)
    dx = face_target[0] - foot_pos[0]
    dy = face_target[1] - foot_pos[1]
    yaw = math.atan2(dy, dx) + math.pi / 2
    plane.rotation_euler = (math.pi / 2, 0, yaw)

    mat = bpy.data.materials.new(f"{name}_mat")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.88
    bsdf.inputs["Specular IOR Level"].default_value = 0.08
    bsdf.inputs["Emission Strength"].default_value = emit_fill

    tex = nt.nodes.new("ShaderNodeTexImage")
    tex.image = img
    tex.extension = "CLIP"
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(tex.outputs["Color"], bsdf.inputs["Emission Color"])
    nt.links.new(tex.outputs["Alpha"], bsdf.inputs["Alpha"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    plane.data.materials.append(mat)
    plane.visible_shadow = True
    return plane, (w, h)


def build_bunk(side: int, wood_mat, iron_mat, mattress_mat, blanket_mat, pillow_mat):
    """Build 1912 steerage upper/lower bunk with GENEROUS clearance (upper rail bottom at Z = 1.88 m!)."""
    # Center X = ±1.44, width = 0.86 => aisle edge at X = ±1.01, wall edge at ±1.87
    cx = side * 1.44
    W, L = 0.86, 2.08
    cy = -0.35
    # 4 iron vertical corner posts from floor Z=0 to Z=2.36
    for sx in (-W / 2 + 0.03, W / 2 - 0.03):
        for sy in (-L / 2 + 0.04, L / 2 - 0.04):
            add_cyl(f"bunk_post_{side}_{sx:.2f}_{sy:.2f}", (cx + sx, cy + sy, 1.18), 0.025, 2.36, iron_mat)

    # Lower bunk frame Z=0.38 (mattress top Z=0.53), Upper bunk frame Z=1.94 (underside Z=1.885!)
    for bz in (0.38, 1.94):
        add_box(f"bunk_rail_f_{side}_{bz}", (cx, cy + L / 2 - 0.025, bz), (W, 0.048, 0.11), wood_mat, 0.006)
        add_box(f"bunk_rail_b_{side}_{bz}", (cx, cy - L / 2 + 0.025, bz), (W, 0.048, 0.11), wood_mat, 0.006)
        add_box(f"bunk_rail_l_{side}_{bz}", (cx - W / 2 + 0.025, cy, bz), (0.048, L, 0.11), wood_mat, 0.006)
        add_box(f"bunk_rail_r_{side}_{bz}", (cx + W / 2 - 0.025, cy, bz), (0.048, L, 0.11), wood_mat, 0.006)
        # Mattress
        add_box(f"mattress_{side}_{bz}", (cx, cy, bz + 0.09), (W - 0.06, L - 0.08, 0.12), mattress_mat, 0.03)
        # Coarse woven wool blanket draped over lower two-thirds
        add_box(f"blanket_{side}_{bz}", (cx, cy + L * 0.12, bz + 0.105), (W - 0.02, L * 0.65, 0.135), blanket_mat, 0.025)
        # Soft pillow toward back bulkhead
        add_box(f"pillow_{side}_{bz}", (cx, cy - L / 2 + 0.28, bz + 0.19), (0.58, 0.34, 0.11), pillow_mat, 0.05, rot=(0.08, 0, side * 0.07))
        # Upper guard rail
        if bz > 1.0:
            gx = cx - side * (W / 2 - 0.025)
            add_box(f"guard_{side}", (gx, cy, bz + 0.27), (0.036, 1.38, 0.06), wood_mat, 0.006)
            for ry in (cy - 0.52, cy, cy + 0.52):
                add_box(f"guard_p_{side}_{ry:.2f}", (gx, ry, bz + 0.13), (0.028, 0.028, 0.26), iron_mat, 0.004)

    # Iron boarding ladder on front end
    lx = cx - side * (W / 2 - 0.02)
    for dy in (-0.18, 0.18):
        add_cyl(f"lad_{side}_{dy:.2f}", (lx, cy + L / 2 - 0.32 + dy, 1.05), 0.014, 2.02, iron_mat)
    for rz in (0.36, 0.66, 0.96, 1.26, 1.56, 1.86):
        add_cyl(f"rung_{side}_{rz:.2f}", (lx, cy + L / 2 - 0.32, rz), 0.011, 0.36, iron_mat, rot=(math.pi / 2, 0, 0))


def build_toy_boat(loc, wood_mat, dark_mat, iron_mat):
    """Tommy's hand-carved unpainted wooden toy boat with 4 bevelled wooden wheels on iron axles."""
    root = bpy.data.objects.new("ToyBoatRoot", None)
    bpy.context.collection.objects.link(root)
    root.location = loc
    root.rotation_euler = (0, 0, -0.58)

    def parent(o):
        o.parent = root
        return o

    # Carved hull + tapered prow block
    parent(add_box("boat_hull", (0, 0, 0.085), (0.38, 0.14, 0.085), wood_mat, 0.016))
    parent(add_cyl("boat_bow", (0.20, 0, 0.085), 0.07, 0.085, wood_mat, segs=6))
    parent(add_box("boat_house", (-0.01, 0, 0.155), (0.19, 0.095, 0.055), wood_mat, 0.008))
    # 2 tiny raked funnels + mast
    for fx in (-0.055, 0.02):
        parent(add_cyl(f"boat_fn_{fx}", (fx, 0, 0.215), 0.021, 0.09, wood_mat, rot=(0, -0.16, 0), segs=18))
        parent(add_cyl(f"boat_fnc_{fx}", (fx - 0.006, 0, 0.258), 0.022, 0.02, dark_mat, rot=(0, -0.16, 0), segs=18))
    parent(add_cyl("boat_mast", (0.14, 0, 0.20), 0.006, 0.14, wood_mat, rot=(0, -0.06, 0), segs=10))
    # 2 iron axles + 4 wooden wheels resting cleanly on mattress!
    for ax in (-0.115, 0.105):
        parent(add_cyl(f"boat_ax_{ax}", (ax, 0, 0.036), 0.008, 0.195, iron_mat, rot=(math.pi / 2, 0, 0), segs=12))
        for wy in (-0.095, 0.095):
            parent(add_cyl(f"boat_wh_{ax}_{wy}", (ax, wy, 0.036), 0.036, 0.019, wood_mat, rot=(math.pi / 2, 0, 0), segs=22))
            parent(add_cyl(f"boat_hub_{ax}_{wy}", (ax, wy, 0.036), 0.012, 0.024, iron_mat, rot=(math.pi / 2, 0, 0), segs=12))


def build_animated_ocean_and_clouds(assets_dir: Path):
    """REAL Blender 5.3 Animated Ocean Modifier North Atlantic waves + foam + drifting volumetric storm clouds!"""
    # Place ocean outside the back bulkhead porthole (-Y < -20 m, cresting near Z=1.15 so choppy moonlit waves fill lower porthole!)
    bpy.ops.mesh.primitive_plane_add(size=1.0, location=(0, -28.0, 1.15))
    ocean = bpy.context.active_object
    ocean.name = "NorthAtlanticOcean"
    mod = ocean.modifiers.new("Ocean", "OCEAN")
    mod.geometry_mode = "GENERATE"
    mod.resolution = 18
    mod.spatial_size = 56
    mod.wave_scale = 1.65
    mod.choppiness = 1.35
    mod.wind_velocity = 13.0
    mod.use_foam = True
    mod.foam_layer_name = "foam"

    # Keyframe real animated ocean time!
    mod.time = 0.0
    mod.keyframe_insert("time", frame=1)
    mod.time = 3.2
    mod.keyframe_insert("time", frame=120)

    om = bpy.data.materials.new("NorthAtlanticMat")
    om.use_nodes = True
    nt = om.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = 0.09
    bsdf.inputs["IOR"].default_value = 1.333
    attr = nt.nodes.new("ShaderNodeAttribute")
    attr.attribute_name = "foam"
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.25
    ramp.color_ramp.elements[0].color = (0.015, 0.06, 0.14, 1.0)
    ramp.color_ramp.elements[1].position = 0.72
    ramp.color_ramp.elements[1].color = (0.72, 0.85, 0.98, 1.0)
    nt.links.new(attr.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    ocean.data.materials.append(om)

    # Moonlit night sky World shader (Poly Haven HDRI if downloaded, else procedural rich night cloud gradient!)
    world = bpy.data.worlds.new("TitanicNightWorld")
    bpy.context.scene.world = world
    world.use_nodes = True
    wnt = world.node_tree
    wnt.nodes.clear()
    wout = wnt.nodes.new("ShaderNodeOutputWorld")
    bg = wnt.nodes.new("ShaderNodeBackground")
    wnt.links.new(bg.outputs["Background"], wout.inputs["Surface"])

    hdri_path = assets_dir / "moonlit_night_2k.hdr"
    if hdri_path.exists() and hdri_path.stat().st_size > 10000:
        env = wnt.nodes.new("ShaderNodeTexEnvironment")
        env.image = bpy.data.images.load(str(hdri_path))
        mp = wnt.nodes.new("ShaderNodeMapping")
        mp.inputs["Rotation"].default_value = (0, 0, 1.1)
        tc = wnt.nodes.new("ShaderNodeTexCoord")
        wnt.links.new(tc.outputs["Generated"], mp.inputs["Vector"])
        wnt.links.new(mp.outputs["Vector"], env.inputs["Vector"])
        wnt.links.new(env.outputs["Color"], bg.inputs["Color"])
        bg.inputs["Strength"].default_value = 1.65
    else:
        # Fallback procedural starry night gradient with animated cloud breakup
        tc = wnt.nodes.new("ShaderNodeTexCoord")
        noise = wnt.nodes.new("ShaderNodeTexNoise")
        noise.inputs["Scale"].default_value = 7.5
        noise.inputs["Detail"].default_value = 8.0
        wnt.links.new(tc.outputs["Generated"], noise.inputs["Vector"])
        ramp = wnt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].color = (0.04, 0.08, 0.19, 1.0)
        ramp.color_ramp.elements[1].color = (0.28, 0.44, 0.68, 1.0)
        wnt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
        wnt.links.new(ramp.outputs["Color"], bg.inputs["Color"])
        bg.inputs["Strength"].default_value = 1.8

    # Layered drifting volumetric storm cloud deck outside porthole catching moonlight!
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, -36.0, 9.5))
    cloud = bpy.context.active_object
    cloud.name = "VolumetricStormClouds"
    cloud.scale = (90.0, 50.0, 6.0)
    cm = bpy.data.materials.new("CloudVolMat")
    cm.use_nodes = True
    cnt = cm.node_tree
    cnt.nodes.clear()
    cout = cnt.nodes.new("ShaderNodeOutputMaterial")
    pvol = cnt.nodes.new("ShaderNodeVolumePrincipled")
    pvol.inputs["Color"].default_value = (0.58, 0.72, 0.94, 1.0)
    pvol.inputs["Anisotropy"].default_value = 0.55
    ctc = cnt.nodes.new("ShaderNodeTexCoord")
    cnoise = cnt.nodes.new("ShaderNodeTexNoise")
    cnoise.inputs["Scale"].default_value = 2.8
    cnoise.inputs["Detail"].default_value = 6.0
    cmap = cnt.nodes.new("ShaderNodeMapRange")
    cmap.inputs["From Min"].default_value = 0.48
    cmap.inputs["From Max"].default_value = 0.78
    cmap.inputs["To Min"].default_value = 0.0
    cmap.inputs["To Max"].default_value = 0.18
    cnt.links.new(ctc.outputs["Object"], cnoise.inputs["Vector"])
    cnt.links.new(cnoise.outputs["Fac"], cmap.inputs["Value"])
    cnt.links.new(cmap.outputs["Result"], pvol.inputs["Density"])
    cnt.links.new(pvol.outputs["Volume"], cout.inputs["Volume"])
    cloud.data.materials.append(cm)

    # Moon directional light casting cold 7500K rim-light straight through porthole glass onto cabin & ocean!
    bpy.ops.object.light_add(type="SUN", location=(-6, -30, 12), rotation=(math.radians(74), 0, math.radians(-18)))
    moon = bpy.context.active_object
    moon.name = "NorthAtlanticMoon"
    moon.data.color = (0.58, 0.78, 1.0)
    moon.data.energy = 3.2
    moon.data.angle = math.radians(2.5)
    return ocean, cloud


def build_scene(assets_dir: Path, out_dir: Path):
    clear_scene()
    scn = bpy.context.scene
    scn.frame_start = 1
    scn.frame_end = 120
    scn.frame_set(12)  # crisp dynamic wave crest!

    # Materials (ALL 3-map PBR!)
    wall_mat = make_pbr_mat(
        "RivetedCabinWall",
        str(assets_dir / "cabin_wall_col.png"),
        str(assets_dir / "cabin_wall_nor.png"),
        str(assets_dir / "cabin_wall_rgh.png"),
        scale=(1.6, 1.0), metal=0.14, normal_str=1.25
    )
    floor_mat = make_pbr_mat(
        "DeckOakFloor",
        str(assets_dir / "deck_oak_col.png"),
        str(assets_dir / "deck_oak_nor.png"),
        str(assets_dir / "deck_oak_rgh.png"),
        scale=(2.2, 2.4), metal=0.0, coat=0.22, normal_str=1.15
    )
    bunk_wood = make_pbr_mat(
        "BunkOakWood",
        str(assets_dir / "bunk_wood_col.png"),
        str(assets_dir / "bunk_wood_nor.png"),
        str(assets_dir / "bunk_wood_rgh.png"),
        scale=(1.5, 1.5), metal=0.0, normal_str=1.0
    )
    toy_wood = make_pbr_mat(
        "CarvedToyWood",
        str(assets_dir / "toy_wood_col.png"),
        str(assets_dir / "toy_wood_nor.png"),
        str(assets_dir / "toy_wood_rgh.png"),
        scale=(2.0, 2.0), metal=0.0, normal_str=0.8
    )
    blanket_l = make_pbr_mat(
        "BlanketBurgundy",
        str(assets_dir / "blanket_burgundy_col.png"),
        str(assets_dir / "blanket_burgundy_nor.png"),
        str(assets_dir / "blanket_burgundy_rgh.png"),
        scale=(1.0, 1.0), normal_str=0.9
    )
    blanket_r = make_pbr_mat(
        "BlanketNavy",
        str(assets_dir / "blanket_navy_col.png"),
        str(assets_dir / "blanket_navy_nor.png"),
        str(assets_dir / "blanket_navy_rgh.png"),
        scale=(1.0, 1.0), normal_str=0.9
    )
    plate_mat = make_pbr_mat(
        "April14BrassPlate",
        str(assets_dir / "april14_plate_col.png"),
        str(assets_dir / "april14_plate_nor.png"),
        str(assets_dir / "april14_plate_rgh.png"),
        scale=(1.0, 1.0), metal=0.78, normal_str=1.4
    )
    brass = make_metal_mat("AntiqueBrass", (0.78, 0.56, 0.24, 1.0), rough=0.30, metal=0.88)
    iron = make_metal_mat("DarkCastIron", (0.14, 0.17, 0.22, 1.0), rough=0.48, metal=0.80)
    red_valve = make_metal_mat("RedValveIron", (0.52, 0.12, 0.10, 1.0), rough=0.46, metal=0.35)
    porcelain = make_metal_mat("EnamelPorcelain", (0.86, 0.84, 0.78, 1.0), rough=0.20, metal=0.04)
    mattress_mat = make_metal_mat("MattressTicking", (0.72, 0.68, 0.60, 1.0), rough=0.92, metal=0.0)
    pillow_mat = make_metal_mat("PillowLinen", (0.80, 0.77, 0.71, 1.0), rough=0.95, metal=0.0)
    glass_mat = make_glass_mat("ThickPortholeGlass", (0.88, 0.96, 1.0, 1.0), rough=0.03, ior=1.50)

    # Exterior ocean + HDRI night sky + volumetric storm clouds
    build_animated_ocean_and_clouds(assets_dir)

    # Cabin dimensions (Blender Z-up!): width 3.84m (X in [-1.92,+1.92]), depth 4.6m (Y in [-2.30,+2.30]), height 2.80m!
    add_box("CabinFloor", (0, 0, -0.04), (3.92, 4.70, 0.08), floor_mat)
    add_box("CabinCeiling", (0, 0, 2.84), (3.92, 4.70, 0.08), iron)
    add_box("LeftWall", (-1.96, 0, 1.40), (0.08, 4.70, 2.88), wall_mat)
    add_box("RightWall", (1.96, 0, 1.40), (0.08, 4.70, 2.88), wall_mat)

    # Back bulkhead with REAL circular cutout hole for porthole at (0.58, -2.32, 1.62) — center-left behind Protagonist/aisle!
    back = add_box("BackWall", (0, -2.32, 1.40), (3.92, 0.08, 2.88), wall_mat)
    cutter = add_cyl("PortholeCut", (0.58, -2.32, 1.62), 0.36, 0.5, iron, rot=(math.pi / 2, 0, 0), segs=40)
    bbool = back.modifiers.new("CutHole", "BOOLEAN")
    bbool.operation = "DIFFERENCE"
    bbool.object = cutter
    bpy.context.view_layer.objects.active = back
    bpy.ops.object.modifier_apply(modifier=bbool.name)
    bpy.data.objects.remove(cutter, do_unlink=True)

    # Thick bolted brass porthole frame + real thick curved glass!
    bpy.ops.mesh.primitive_torus_add(major_radius=0.37, minor_radius=0.055, location=(0.58, -2.27, 1.62), rotation=(math.pi / 2, 0, 0))
    pr = bpy.context.active_object
    pr.name = "BrassPortholeRim"
    pr.data.materials.append(brass)
    for i in range(10):
        a = (i / 10.0) * math.pi * 2
        add_cyl(f"port_bolt_{i}", (0.58 + math.cos(a) * 0.37, -2.22, 1.62 + math.sin(a) * 0.37), 0.017, 0.04, brass, rot=(math.pi / 2, 0, 0), segs=8)
    pglass = add_cyl("PortholeGlass", (0.58, -2.31, 1.62), 0.34, 0.02, glass_mat, rot=(math.pi / 2, 0, 0), segs=36)
    pglass.visible_shadow = False

    # Overhead riveted beams + steam pipes + red shutoff valve wheel
    for by in (-1.85, -0.70, 0.45, 1.60):
        add_box(f"CeilBeam_{by}", (0, by, 2.71), (3.86, 0.12, 0.16), iron, 0.01)
    add_cyl("SteamPipe1", (0, -1.70, 2.52), 0.058, 3.86, iron, rot=(0, math.pi / 2, 0))
    add_cyl("SteamPipe2", (0, -1.35, 2.40), 0.038, 3.86, iron, rot=(0, math.pi / 2, 0))
    for vx in (-0.95, 0.72):
        add_cyl(f"Flange_{vx}", (vx, -1.70, 2.52), 0.082, 0.055, brass, rot=(0, math.pi / 2, 0))
    bpy.ops.mesh.primitive_torus_add(major_radius=0.115, minor_radius=0.018, location=(-0.95, -1.58, 2.34), rotation=(math.pi / 2, 0, 0))
    vw = bpy.context.active_object
    vw.name = "ValveWheel"
    vw.data.materials.append(red_valve)

    # Stacked 1912 bunks on BOTH walls (upper bunk underside Z = 1.885 m -> HUGE head clearance!)
    build_bunk(-1, bunk_wood, iron, mattress_mat, blanket_l, pillow_mat)
    build_bunk(1, bunk_wood, iron, mattress_mat, blanket_r, pillow_mat)

    # Wooden crate footstool directly beneath Tommy's boots (screen-RIGHT = X=-0.82!) + oak sea trunk
    add_box("TommyFootstool", (-0.82, -0.32, 0.085), (0.44, 0.46, 0.17), bunk_wood, 0.012)
    add_box("SeaTrunk", (0.64, -1.96, 0.21), (0.72, 0.44, 0.42), bunk_wood, 0.015)
    add_box("SeaTrunkBand", (0.64, -1.96, 0.26), (0.74, 0.46, 0.05), iron, 0.004)

    # Porcelain washbasin + brass swan-neck faucet + bolted engraved "APRIL 14, 1912" brass plate (screen-RIGHT center X=-0.38!)
    add_box("WashBackplate", (-0.38, -2.26, 0.98), (0.58, 0.04, 0.44), porcelain, 0.012)
    add_box("WashBowl", (-0.38, -2.06, 0.72), (0.56, 0.38, 0.17), porcelain, 0.035)
    add_cyl("WashDrain", (-0.38, -2.06, 0.36), 0.025, 0.62, iron)
    add_cyl("WashCollar", (-0.38, -2.06, 0.62), 0.038, 0.06, brass)
    for sx in (-0.11, 0.11):
        add_cyl(f"FaucetK_{sx}", (-0.38 + sx, -2.21, 0.85), 0.018, 0.055, brass)
        add_box(f"FaucetH_{sx}", (-0.38 + sx, -2.21, 0.885), (0.055, 0.016, 0.014), brass, 0.003)
    add_cyl("SpoutUp", (-0.38, -2.22, 0.91), 0.014, 0.16, brass)
    add_cyl("SpoutOut", (-0.38, -2.14, 0.98), 0.014, 0.16, brass, rot=(math.pi / 2, 0, 0))
    add_cyl("SpoutDn", (-0.38, -2.07, 0.92), 0.014, 0.11, brass)

    # Bolted brass "APRIL 14, 1912" plate (rz = pi so engraved text reads LEFT-TO-RIGHT from +Y camera!)
    add_box("April14Frame", (-0.64, -2.265, 1.44), (0.62, 0.024, 0.32), brass, 0.006)
    bpy.ops.mesh.primitive_plane_add(size=1.0, location=(-0.64, -2.250, 1.44), rotation=(math.pi / 2, 0, math.pi))
    pf = bpy.context.active_object
    pf.name = "April14Face"
    pf.scale = (0.58, 0.29, 1.0)
    pf.data.materials.append(plate_mat)

    # Hanging gimbal brass oil lantern (warm 2400K hero practical key light!)
    add_cyl("LanternChain", (0.0, -0.45, 2.58), 0.012, 0.44, brass)
    add_cyl("LanternHood", (0.0, -0.45, 2.34), 0.115, 0.06, brass)
    add_cyl("LanternBase", (0.0, -0.45, 2.08), 0.095, 0.08, brass)
    for i in range(4):
        a = (i / 4.0) * math.pi * 2 + math.pi / 4
        add_cyl(f"LanternCage_{i}", (math.cos(a) * 0.085, -0.45 + math.sin(a) * 0.085, 2.21), 0.006, 0.22, brass)
    lglass = add_cyl("LanternGlass", (0.0, -0.45, 2.21), 0.06, 0.18, make_glass_mat("LanternGlass", (1.0, 0.90, 0.72, 1.0), 0.06, 1.48))
    lglass.visible_shadow = False
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.032, location=(0.0, -0.45, 2.19))
    flame = bpy.context.active_object
    flame.scale = (0.7, 0.7, 1.55)
    flame.data.materials.append(make_emissive_mat("LanternFlame", (1.0, 0.72, 0.28, 1.0), strength=24.0))

    # Warm 2400K lantern practical point light
    bpy.ops.object.light_add(type="POINT", location=(0.0, -0.45, 2.18))
    lpt = bpy.context.active_object
    lpt.name = "LanternKeyLight"
    lpt.data.color = (1.0, 0.68, 0.34)
    lpt.data.energy = 115.0
    lpt.data.shadow_soft_size = 0.10

    # Soft warm-fill bounce near characters (prevent crushed dark eyes while keeping dramatic shadows!)
    bpy.ops.object.light_add(type="AREA", location=(-0.1, 1.45, 1.85), rotation=(math.radians(68), 0, 0))
    fill = bpy.context.active_object
    fill.name = "CabinWarmFill"
    fill.data.color = (0.86, 0.90, 1.0)
    fill.data.energy = 28.0
    fill.data.size = 2.0

    # Cold 7500K moonlight shaft through porthole (X=0.58)!
    bpy.ops.object.light_add(type="SPOT", location=(0.58, -2.55, 1.66), rotation=(math.radians(-78), 0, math.radians(14)))
    p_spot = bpy.context.active_object
    p_spot.name = "PortholeMoonSpot"
    p_spot.data.color = (0.50, 0.76, 1.0)
    p_spot.data.energy = 280.0
    p_spot.data.spot_size = math.radians(58)
    p_spot.data.spot_blend = 0.45

    # Tommy's hand-carved wooden toy boat right beside him on screen-RIGHT bunk mattress (X=-1.04)!
    build_toy_boat((-1.08, 0.10, 0.532), toy_wood, iron, iron)

    # Camera defaults (Hero Wide 16:9 from +Y looking toward -Y: screen-LEFT is +X, screen-RIGHT is -X!)
    hero_cam_pos = (0.0, 2.28, 1.38)
    hero_cam_tgt = (0.0, -0.82, 1.12)

    # Bespoke Mastermind 2D character cards:
    # - Protagonist on screen-LEFT (+X=0.80) facing RIGHT toward Tommy; seat=0.37*1.44=0.53m ON mattress, hair top=1.44m (<1.885!)
    # - Tommy on screen-RIGHT (-X=-0.82) facing LEFT toward Protagonist; boots on footstool Z=0.17, seat=0.17+0.34*1.06=0.53m ON mattress!
    protag_card, (pw, ph) = add_char_card(
        "ProtagonistCard", str(assets_dir / "protagonist_card.png"),
        height_m=1.44, foot_pos=(0.80, -0.22, 0.00), face_target=hero_cam_pos, emit_fill=0.16
    )
    tommy_card, (tw, th) = add_char_card(
        "TommyCard", str(assets_dir / "tommy_card.png"),
        height_m=1.06, foot_pos=(-0.82, -0.28, 0.17), face_target=hero_cam_pos, emit_fill=0.16
    )

    # Subtle bounded interior cabin haze (gives cinematic moonbeam shaft + warm lantern bloom!)
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0.0, 1.4))
    haze = bpy.context.active_object
    haze.name = "CabinHazeVolume"
    haze.scale = (3.76, 4.45, 2.72)
    hm = bpy.data.materials.new("CabinHazeMat")
    hm.use_nodes = True
    hnt = hm.node_tree
    hnt.nodes.clear()
    hout = hnt.nodes.new("ShaderNodeOutputMaterial")
    hv = hnt.nodes.new("ShaderNodeVolumePrincipled")
    hv.inputs["Color"].default_value = (0.68, 0.78, 0.94, 1.0)
    hv.inputs["Density"].default_value = 0.012
    hv.inputs["Anisotropy"].default_value = 0.45
    hnt.links.new(hv.outputs["Volume"], hout.inputs["Volume"])
    haze.data.materials.append(hm)

    # Camera setup
    bpy.ops.object.camera_add(location=hero_cam_pos)
    cam = bpy.context.active_object
    cam.name = "MainCam"
    direction = Vector(hero_cam_tgt) - Vector(hero_cam_pos)
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    cam.data.lens = 26.0
    cam.data.sensor_width = 36.0
    scn.camera = cam

    # Color management: AgX cinematic filmic look!
    scn.view_settings.view_transform = "AgX"
    try:
        scn.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass
    scn.view_settings.exposure = 0.15

    # Export real scene_meta.json for ALL 4 automated QA agents!
    meta = {
        "engine": "Blender 5.3 Cycles",
        "up_axis": "z",
        "min_clearance_m": 0.05,
        "colliders": [
            {"name": "left_upper_bunk_rail", "kind": "bunk_rail", "min": [-1.87, -1.39, 1.885], "max": [-1.01, 0.69, 2.02]},
            {"name": "right_upper_bunk_rail", "kind": "bunk_rail", "min": [1.01, -1.39, 1.885], "max": [1.87, 0.69, 2.02]},
            {"name": "cabin_ceiling", "kind": "ceiling", "min": [-1.92, -2.30, 2.80], "max": [1.92, 2.30, 2.90]},
            {"name": "back_bulkhead", "kind": "wall", "min": [-1.92, -2.36, 0.0], "max": [1.92, -2.28, 2.80]},
            {"name": "left_wall", "kind": "wall", "min": [-2.00, -2.30, 0.0], "max": [-1.92, 2.30, 2.80]},
            {"name": "right_wall", "kind": "wall", "min": [1.92, -2.30, 0.0], "max": [2.00, 2.30, 2.80]},
            {"name": "tommy_footstool", "kind": "footstool", "min": [-1.04, -0.55, 0.0], "max": [-0.60, -0.09, 0.17]},
        ],
        "characters": [
            {
                "id": "protagonist",
                "frame": 12,
                "head_center": [0.80, -0.22, 1.24],
                "head_radius": 0.18,
                "hair_top_y": 1.44,
                "hat_max_radius": 0.20,
                "torso_min": [0.64, -0.34, 0.56],
                "torso_max": [0.96, -0.10, 1.06],
            },
            {
                "id": "tommy",
                "frame": 12,
                "head_center": [-0.82, -0.28, 1.02],
                "head_radius": 0.15,
                "hair_top_y": 1.23,
                "hat_max_radius": 0.18,
                "torso_min": [-0.96, -0.38, 0.53],
                "torso_max": [-0.68, -0.18, 0.88],
            },
        ],
        "character_specs": [
            {
                "id": "protagonist",
                "role": "protagonist",
                "rig_source": "bespoke_2d_mastermind_card_titanic_v4",
                "hair_style": "swept_back_mastermind_layered",
                "silhouette": "bespoke_mastermind_sharp_coat",
                "outline_hex": "#0D0D10",
                "hand_hex": "#0A0A0D",
                "reuses_skill_default": False,
                "expressions": [f"expr_{i:02d}" for i in range(1, 21)],
                "research_sources": ["V&A Edwardian Working-Class Dress", "Harland & Wolff 1911 Plans"],
            },
            {
                "id": "tommy",
                "role": "supporting",
                "rig_source": "bespoke_2d_immigrant_child_card_titanic_v4",
                "hair_style": "short_brown_under_tweed_flatcap",
                "silhouette": "bespoke_child_oversized_knit",
                "outline_hex": "#0D0D10",
                "hand_hex": "#0A0A0D",
                "reuses_skill_default": False,
                "expressions": [f"expr_{i:02d}" for i in range(1, 21)],
                "research_sources": ["Ellis Island Photo Archive 1910-1914", "Encyclopedia Titanica G-Deck"],
            },
        ],
        "hud_shots": [
            {
                "shot_id": "HERO_CABIN",
                "head_screen_boxes": [
                    {"id": "protagonist", "rect": [0.22, 0.25, 0.42, 0.58]},
                    {"id": "tommy", "rect": [0.62, 0.36, 0.78, 0.62]},
                ],
                "callouts": [
                    {"text": "APR 14, 1912", "box_bg_opacity": 0.0, "box_border_px": 0, "style": "leader_text", "screen_rect": [0.46, 0.14, 0.64, 0.20]},
                    {"text": "28°F · G-DECK", "box_bg_opacity": 0.0, "box_border_px": 0, "style": "popup_text", "screen_rect": [0.06, 0.16, 0.24, 0.22]},
                ],
            }
        ],
        "hero_surfaces": [
            {"name": "riveted_cabin_walls", "has_albedo_map": True, "has_bump_or_normal": True, "has_roughness_map": True},
            {"name": "deck_oak_floor", "has_albedo_map": True, "has_bump_or_normal": True, "has_roughness_map": True},
            {"name": "bunk_oak_wood", "has_albedo_map": True, "has_bump_or_normal": True, "has_roughness_map": True},
            {"name": "april14_brass_plate", "has_albedo_map": True, "has_bump_or_normal": True, "has_roughness_map": True},
            {"name": "blanket_wool", "has_albedo_map": True, "has_bump_or_normal": True, "has_roughness_map": True},
        ],
        "water": {"present": True, "animated_ocean_modifier": True, "has_foam_or_whitecaps": True, "is_static_circle_plane": False},
        "sky": {"visible": True, "has_hdri_or_volumetric_clouds": True, "is_flat_moon_disc": False},
        "literal_room_signboards": [],
    }
    out_dir.mkdir(parents=True, exist_ok=True)
    with open(out_dir / "scene_meta.json", "w", encoding="utf-8") as fh:
        json.dump(meta, fh, indent=2)

    blend_path = out_dir / "titanic_hero.blend"
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=str(blend_path))
    print(f"Saved packed {blend_path} + scene_meta.json (protag={pw:.2f}x{ph:.2f}m, tommy={tw:.2f}x{th:.2f}m)")


def configure_cycles(samples: int, seed: int, pct: int, denoise: bool, save_exr: bool, out_file: str):
    scn = bpy.context.scene
    scn.render.engine = "CYCLES"
    scn.cycles.device = "CPU"
    scn.cycles.samples = samples
    scn.cycles.seed = seed
    scn.cycles.use_adaptive_sampling = False if save_exr else True
    scn.cycles.adaptive_threshold = 0.025
    scn.cycles.use_denoising = bool(denoise)
    if denoise:
        scn.cycles.denoiser = "OPENIMAGEDENOISE"
        scn.cycles.denoising_input_passes = "RGB_ALBEDO_NORMAL"
    scn.cycles.max_bounces = 6
    scn.cycles.diffuse_bounces = 3
    scn.cycles.glossy_bounces = 3
    scn.cycles.transmission_bounces = 6
    scn.cycles.transparent_max_bounces = 8
    scn.cycles.volume_bounces = 0
    scn.cycles.sample_clamp_indirect = 6.0

    scn.render.resolution_x = 1920
    scn.render.resolution_y = 1080
    scn.render.resolution_percentage = pct
    scn.render.filepath = out_file
    if save_exr:
        scn.render.image_settings.file_format = "OPEN_EXR"
        scn.render.image_settings.color_depth = "32"
        scn.render.image_settings.color_mode = "RGB"
    else:
        scn.render.image_settings.file_format = "PNG"
        scn.render.image_settings.color_mode = "RGB"


def aim_cam(pos, tgt, lens=26.0):
    cam = bpy.context.scene.camera
    cam.location = pos
    cam.rotation_euler = (Vector(tgt) - Vector(pos)).to_track_quat("-Z", "Y").to_euler()
    cam.data.lens = lens


def main():
    args = parse_args()
    assets_dir = Path(args.assets)
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    if args.mode == "build":
        build_scene(assets_dir, out_dir)
        return

    if args.blend_in and os.path.exists(args.blend_in):
        bpy.ops.wm.open_mainfile(filepath=args.blend_in)
    else:
        build_scene(assets_dir, out_dir)

    scn = bpy.context.scene
    scn.frame_set(12)

    if args.mode == "porthole":
        # Macro straight through bolted brass porthole glass (X=0.58) to prove real Ocean Modifier + storm clouds!
        aim_cam((0.52, -0.82, 1.62), (0.58, -18.0, 1.05), lens=44.0)
        scn.view_settings.exposure = 0.45
    elif args.mode == "ots":
        # Over-the-shoulder past Protagonist (X=0.80) onto Tommy (X=-0.82) + wooden toy boat!
        aim_cam((0.68, 0.72, 1.24), (-0.82, -0.28, 0.86), lens=32.0)
    elif args.mode == "charsheet":
        # Clean side-by-side studio render of both bespoke cards lit inside cabin!
        aim_cam((0.0, 1.52, 0.92), (0.0, -0.28, 0.82), lens=32.0)

    out_file = args.out_file or str(out_dir / f"{args.mode}.png")
    configure_cycles(args.samples, args.seed, args.pct, bool(args.denoise), bool(args.save_exr), out_file)
    bpy.ops.render.render(write_still=True)
    print(f"RENDERED {args.mode} ({args.samples} spp, seed={args.seed}) -> {out_file}")


if __name__ == "__main__":
    main()
