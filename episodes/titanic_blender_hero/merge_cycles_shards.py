#!/usr/bin/env python3
"""Merge N parallel linear EXR Cycles renders (e.g. 12 x 16 = 192 effective samples!) inside Blender 5.3,
run ONE crisp OpenImageDenoise + AgX tonemap pass, and composite borderless floating pop-up text (ZERO boxes!).
"""
import argparse
import glob
import os
import sys
from pathlib import Path

import bpy
import numpy as np


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    ap = argparse.ArgumentParser()
    ap.add_argument("--exr-glob", required=True)
    ap.add_argument("--out-clean", required=True)
    ap.add_argument("--out-popup", required=True)
    return ap.parse_args(argv)


def main():
    args = parse_args()
    files = sorted(glob.glob(args.exr_glob))
    if not files:
        raise SystemExit(f"No EXR files matched: {args.exr_glob}")
    print(f"Merging {len(files)} parallel linear EXR Cycles shards...")

    acc = None
    w = h = 0
    for fp in files:
        im = bpy.data.images.load(fp, check_existing=False)
        w, h = im.size
        buf = np.empty(w * h * 4, dtype=np.float32)
        im.pixels.foreach_get(buf)
        arr = buf.reshape((h, w, 4))[:, :, :3]
        acc = arr if acc is None else (acc + arr)
        bpy.data.images.remove(im)

    avg = acc / float(len(files))
    # Save merged linear float EXR
    merged_exr = "/tmp/merged_192spp.exr"
    out_im = bpy.data.images.new("Merged192", width=w, height=h, alpha=False, float_buffer=True)
    rgba = np.ones((h, w, 4), dtype=np.float32)
    rgba[:, :, :3] = np.clip(avg, 0.0, 50.0)
    out_im.pixels.foreach_set(rgba.ravel())
    out_im.filepath_raw = merged_exr
    out_im.file_format = "OPEN_EXR"
    out_im.save()

    # Run crisp Blender Compositor OpenImageDenoise + AgX Medium High Contrast -> 1920x1080 PNG!
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scn = bpy.context.scene
    scn.use_nodes = True
    scn.render.resolution_x = w
    scn.render.resolution_y = h
    scn.render.resolution_percentage = 100
    scn.view_settings.view_transform = "AgX"
    try:
        scn.view_settings.look = "AgX - Medium High Contrast"
    except Exception:
        pass
    scn.view_settings.exposure = 0.25

    nt = scn.node_tree
    nt.nodes.clear()
    src = nt.nodes.new("CompositorNodeImage")
    src.image = bpy.data.images.load(merged_exr)
    den = nt.nodes.new("CompositorNodeDenoise")
    den.use_hdr = True
    comp = nt.nodes.new("CompositorNodeComposite")
    nt.links.new(src.outputs["Image"], den.inputs["Image"])
    nt.links.new(den.outputs["Image"], comp.inputs["Image"])

    scn.render.image_settings.file_format = "PNG"
    scn.render.image_settings.color_mode = "RGB"
    scn.render.filepath = args.out_clean
    bpy.ops.render.render(write_still=True)
    print(f"Saved clean OIDN-denoised {len(files)}-shard merge -> {args.out_clean}")

    # Borderless floating pop-up typography overlay (ZERO solid boxes, thin #00E5FF leader line + glowing dot!)
    from PIL import Image, ImageDraw, ImageFilter, ImageFont

    base = Image.open(args.out_clean).convert("RGBA")
    ov = Image.new("RGBA", base.size, (0, 0, 0, 0))
    glow = Image.new("RGBA", base.size, (0, 0, 0, 0))
    do = ImageDraw.Draw(ov)
    dg = ImageDraw.Draw(glow)

    fp_bold = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
    fp_mono = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"
    f_big = ImageFont.truetype(fp_bold, 38)
    f_sm = ImageFont.truetype(fp_mono, 20)

    def draw_popup(dot_xy, elbow_xy, end_x, title, value, color=(0, 229, 255, 255)):
        # Soft cyan glow halo on dot + thin leader line
        dg.ellipse([dot_xy[0] - 11, dot_xy[1] - 11, dot_xy[0] + 11, dot_xy[1] + 11], fill=(color[0], color[1], color[2], 180))
        dg.line([dot_xy, elbow_xy, (end_x, elbow_xy[1])], fill=(color[0], color[1], color[2], 130), width=4)
        do.ellipse([dot_xy[0] - 5, dot_xy[1] - 5, dot_xy[0] + 5, dot_xy[1] + 5], fill=(235, 255, 255, 255))
        do.line([dot_xy, elbow_xy, (end_x, elbow_xy[1])], fill=color, width=2)
        tx = min(elbow_xy[0], end_x) + 4 if end_x > elbow_xy[0] else end_x
        ty = elbow_xy[1] - 46
        # Pure borderless text with crisp dark drop-shadow (ZERO rectangular boxes!)
        do.text((tx + 2, ty + 2), title, fill=(0, 0, 0, 210), font=f_sm)
        do.text((tx, ty), title, fill=(180, 238, 255, 245), font=f_sm)
        do.text((tx + 2, ty + 24), value, fill=(0, 0, 0, 225), font=f_big)
        do.text((tx, ty + 22), value, fill=(255, 255, 255, 255), font=f_big)

    # Callout 1: floating over empty wall near porthole (top-left)
    draw_popup((660, 255), (560, 145), 145, "NORTH ATLANTIC", "28°F · G-DECK")
    # Callout 2: floating cleanly above washbasin calendar plate (center-right)
    draw_popup((1165, 315), (1250, 150), 1595, "RMS TITANIC", "APRIL 14, 1912")

    glow = glow.filter(ImageFilter.GaussianBlur(6.0))
    comp_im = Image.alpha_composite(Image.alpha_composite(base, glow), ov).convert("RGB")
    comp_im.save(args.out_popup)
    print(f"Saved borderless pop-up overlay version -> {args.out_popup}")


if __name__ == "__main__":
    main()
