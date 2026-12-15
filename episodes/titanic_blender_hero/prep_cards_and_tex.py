#!/usr/bin/env python3
"""Prepare bespoke 2D Mastermind character cards (chroma-key #00FF00 -> clean crisp alpha PNG)
+ high-res 3-map procedural PBR texture sets (albedo + normal + roughness) for Blender 5.3.
"""
import argparse
import os
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont


def chroma_key_clean(src_path: str, dst_path: str):
    """Strip solid #00FF00 green background cleanly using border-connected flood + despill."""
    im = Image.open(src_path).convert("RGBA")
    arr = np.array(im, dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    # Green dominance metric: high where background is bright pure chroma green
    mx_rb = np.maximum(r, b)
    green_excess = g - mx_rb
    # Strong green background mask (safe around #0D0D10 ink, #0A0A0D hands, #00E5FF cyan eyes!)
    is_bg = (g > 110.0) & (green_excess > 38.0)

    # Anti-aliased soft alpha transition around edges
    alpha = np.clip(1.0 - (green_excess - 24.0) / 56.0, 0.0, 1.0)
    alpha = np.where(is_bg, 0.0, alpha)

    # Despill ONLY edge pixels that have green excess (never touches navy/cream/black interior!)
    edge = (alpha > 0.0) & (green_excess > 6.0)
    g_despilled = np.where(edge, np.minimum(g, mx_rb + 6.0), g)

    out = np.zeros_like(arr, dtype=np.uint8)
    out[:, :, 0] = np.clip(r, 0, 255).astype(np.uint8)
    out[:, :, 1] = np.clip(g_despilled, 0, 255).astype(np.uint8)
    out[:, :, 2] = np.clip(b, 0, 255).astype(np.uint8)
    out[:, :, 3] = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)

    # Tight crop to visible alpha bounding box with small 16px transparent margin
    res = Image.fromarray(out, mode="RGBA")
    bbox = res.getbbox()
    if bbox:
        pad = 16
        x0 = max(0, bbox[0] - pad)
        y0 = max(0, bbox[1] - pad)
        x1 = min(res.width, bbox[2] + pad)
        y1 = min(res.height, bbox[3] + pad)
        res = res.crop((x0, y0, x1, y1))
    res.save(dst_path)

    # Log quick ink/hand sanity stats
    a_px = np.array(res)[:, :, 3] > 200
    rgb_px = np.array(res)[:, :, :3][a_px]
    dark_pct = float((rgb_px.max(axis=1) <= 26).mean() * 100.0) if len(rgb_px) else 0.0
    print(f"Chroma-keyed {Path(src_path).name} -> {Path(dst_path).name} ({res.size[0]}x{res.size[1]}, dark-ink-coverage={dark_pct:.1f}%)")


def height_to_normal(h: np.ndarray, strength: float = 3.0) -> Image.Image:
    """Convert normalized float heightmap [0..1] to OpenGL tangent-space normal map RGB PNG."""
    gx = np.roll(h, -1, axis=1) - np.roll(h, 1, axis=1)
    gy = np.roll(h, -1, axis=0) - np.roll(h, 1, axis=0)
    nx = -gx * strength
    ny = gy * strength
    nz = np.ones_like(h)
    ln = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-8
    rgb = np.stack([(nx / ln) * 0.5 + 0.5, (ny / ln) * 0.5 + 0.5, (nz / ln) * 0.5 + 0.5], axis=-1)
    return Image.fromarray(np.clip(rgb * 255.0, 0, 255).astype(np.uint8), mode="RGB")


def make_riveted_cabin_wall(out_dir: Path):
    W, H = 2048, 2048
    rng = random.Random(1912)
    col = Image.new("RGB", (W, H), (196, 188, 170))
    d = ImageDraw.Draw(col, "RGBA")
    hmap = Image.new("L", (W, H), 128)
    dh = ImageDraw.Draw(hmap)
    rgh = Image.new("L", (W, H), 185)  # matte enamel
    dr = ImageDraw.Draw(rgh)

    # Lower dado painted dark slate steel (bottom 30%)
    dado_y = int(H * 0.70)
    for y in range(dado_y):
        t = y / dado_y
        c = int(186 + 18 * np.sin(t * 2.4))
        d.line([(0, y), (W, y)], fill=(c + 10, c + 4, c - 12, 255))
    for y in range(dado_y, H):
        t = (y - dado_y) / (H - dado_y)
        r0 = int(68 - 18 * t)
        g0 = int(79 - 20 * t)
        b0 = int(94 - 22 * t)
        d.line([(0, y), (W, y)], fill=(r0, g0, b0, 255))

    # Tonal painterly variation
    for _ in range(110):
        x = rng.randrange(W)
        y = rng.randrange(H)
        rw, rh = rng.randint(80, 260), rng.randint(40, 150)
        tone = (48, 42, 34, 16) if rng.random() < 0.5 else (242, 236, 222, 18)
        d.rectangle([x, y, x + rw, y + rh], fill=tone)

    # Panel seams
    for y in (0, 680, dado_y, 2040):
        d.line([(0, y), (W, y)], fill=(26, 28, 34, 210), width=7)
        d.line([(0, y + 6), (W, y + 6)], fill=(238, 232, 215, 70), width=3)
        dh.line([(0, y), (W, y)], fill=40, width=9)
    for x in (0, 512, 1024, 1536):
        d.line([(x, 0), (x, H)], fill=(26, 28, 34, 195), width=7)
        dh.line([(x, 0), (x, H)], fill=40, width=9)

    # Dado molding bar
    d.rectangle([0, dado_y - 16, W, dado_y + 20], fill=(42, 48, 58, 255))
    d.rectangle([0, dado_y - 20, W, dado_y - 12], fill=(138, 146, 158, 255))
    dh.rectangle([0, dado_y - 20, W, dado_y + 20], fill=225)
    dr.rectangle([0, dado_y - 20, W, dado_y + 20], fill=115)

    # Raised steel rivets along seams
    def rivet(rx, ry, light_rgb):
        d.ellipse([rx - 10, ry - 8, rx + 12, ry + 14], fill=(22, 20, 18, 150))
        d.ellipse([rx - 9, ry - 9, rx + 9, ry + 9], fill=light_rgb)
        d.ellipse([rx - 5, ry - 6, rx, ry - 1], fill=(252, 248, 238, 130))
        dh.ellipse([rx - 10, ry - 10, rx + 10, ry + 10], fill=248)

    for y in (36, 646, 718, dado_y - 36, dado_y + 42, H - 36):
        c_riv = (106, 118, 134, 255) if y > dado_y else (210, 202, 184, 255)
        for x in range(44, W, 92):
            rivet(x, y, c_riv)
    for x in (32, 482, 544, 994, 1056, 1506, 1568, 2016):
        for y in range(64, H, 104):
            c_riv = (106, 118, 134, 255) if y > dado_y else (210, 202, 184, 255)
            rivet(x, y, c_riv)

    # Subtle irregular seam-aligned paint chipping & rust (never polka dots!)
    for _ in range(22):
        base_y = rng.choice([682, dado_y - 6, dado_y + 18, H - 24])
        cx = rng.randrange(W)
        cy = base_y + rng.randint(-36, 36)
        pw, ph = rng.randint(28, 92), rng.randint(10, 28)
        pts_o, pts_i = [], []
        for k in range(12):
            a = k / 12.0 * 6.2832
            rad = 0.6 + rng.random() * 0.55
            pts_o.append((cx + np.cos(a) * pw * rad, cy + np.sin(a) * ph * rad))
            pts_i.append((cx + np.cos(a) * pw * 0.72 * rad, cy + np.sin(a) * ph * 0.72 * rad))
        d.polygon(pts_o, fill=(116, 62, 32, 145))
        d.polygon(pts_i, fill=(58, 66, 78, 205))
        dh.polygon(pts_i, fill=76)
        dr.polygon(pts_o, fill=235)

    # Glossy vertical condensation streaks + delicate rust drips
    for i in range(64):
        sx = rng.randrange(W)
        sy = rng.randrange(0, int(H * 0.62))
        slen = rng.randint(180, 760)
        sw = rng.randint(4, 14)
        is_rust = (i % 4 == 0)
        if is_rust:
            d.rectangle([sx, sy, sx + sw, sy + slen], fill=(118, 62, 28, 72))
        else:
            d.rectangle([sx, sy, sx + sw, sy + slen], fill=(64, 80, 102, 42))
            dr.rectangle([sx, sy, sx + sw, sy + slen], fill=62)  # wet specular streak!

    col.save(out_dir / "cabin_wall_col.png")
    rgh.filter(ImageFilter.GaussianBlur(1.0)).save(out_dir / "cabin_wall_rgh.png")
    h_arr = np.array(hmap.filter(ImageFilter.GaussianBlur(1.4)), dtype=np.float32) / 255.0
    height_to_normal(h_arr, strength=4.5).save(out_dir / "cabin_wall_nor.png")


def make_oak_planks(out_dir: Path, prefix: str, base_rgb=(108, 76, 52), n_rows=10, damp=True):
    W, H = 1024, 1024
    rng = random.Random(hash(prefix) & 0xFFFF)
    col = Image.new("RGB", (W, H), base_rgb)
    d = ImageDraw.Draw(col, "RGBA")
    hmap = Image.new("L", (W, H), 150)
    dh = ImageDraw.Draw(hmap)
    rgh = Image.new("L", (W, H), 128 if damp else 190)
    dr = ImageDraw.Draw(rgh)

    row_h = H // n_rows
    for i in range(n_rows):
        y0 = i * row_h
        y1 = H if i == n_rows - 1 else (i + 1) * row_h
        cut_x = rng.randint(140, W - 140)
        for seg_x0, seg_x1 in ((0, cut_x), (cut_x, W)):
            delta = rng.randint(-14, 14)
            rc = tuple(max(18, min(240, base_rgb[k] + delta)) for k in range(3))
            d.rectangle([seg_x0, y0, seg_x1, y1], fill=rc)
            dr.rectangle([seg_x0, y0, seg_x1, y1], fill=max(55, min(230, (124 if damp else 186) + rng.randint(-22, 22))))
            # Wood grain strokes
            for _ in range(18):
                gy = y0 + rng.randint(4, max(5, (y1 - y0) - 4))
                pts = []
                for x in range(seg_x0, seg_x1 + 1, 24):
                    pts.append((x, gy + 4.0 * np.sin(x * 0.015 + i * 1.7)))
                if len(pts) > 1:
                    d.line(pts, fill=(max(10, rc[0] - 28), max(8, rc[1] - 22), max(6, rc[2] - 18), 110), width=rng.randint(2, 4))
            # Butt seam + nails
            if seg_x0 > 0:
                d.line([(seg_x0, y0), (seg_x0, y1)], fill=(24, 16, 12, 230), width=5)
                dh.line([(seg_x0, y0), (seg_x0, y1)], fill=28, width=7)
                for ny in (y0 + row_h * 0.28, y0 + row_h * 0.72):
                    for nx in (seg_x0 - 14, seg_x0 + 14):
                        d.ellipse([nx - 4, ny - 4, nx + 4, ny + 4], fill=(26, 22, 20, 235))
                        dh.ellipse([nx - 5, ny - 5, nx + 5, ny + 5], fill=70)
        d.line([(0, y0), (W, y0)], fill=(22, 14, 10, 240), width=6)
        dh.line([(0, y0), (W, y0)], fill=22, width=8)

    col.save(out_dir / f"{prefix}_col.png")
    rgh.filter(ImageFilter.GaussianBlur(1.2)).save(out_dir / f"{prefix}_rgh.png")
    h_arr = np.array(hmap.filter(ImageFilter.GaussianBlur(1.2)), dtype=np.float32) / 255.0
    height_to_normal(h_arr, strength=4.2).save(out_dir / f"{prefix}_nor.png")


def make_wool_blanket(out_dir: Path, prefix: str, stripe_rgb=(122, 46, 44)):
    W, H = 1024, 1024
    rng = random.Random(307 + stripe_rgb[0])
    col = Image.new("RGB", (W, H), (72, 78, 92))
    d = ImageDraw.Draw(col, "RGBA")
    hmap = Image.new("L", (W, H), 128)
    dh = ImageDraw.Draw(hmap)
    for y0, h, c in ((110, 78, stripe_rgb), (205, 22, (206, 194, 168)), (820, 78, stripe_rgb), (775, 22, (206, 194, 168))):
        d.rectangle([0, y0, W, y0 + h], fill=c)
    for y in range(0, H, 6):
        alpha = 18 if (y // 6) % 2 == 0 else 28
        d.line([(0, y), (W, y)], fill=(255, 248, 232, alpha) if (y // 6) % 2 == 0 else (18, 16, 14, alpha), width=2)
        dh.line([(0, y), (W, y)], fill=152 if (y // 6) % 2 == 0 else 104, width=2)
    for _ in range(420):
        x, y = rng.randrange(W), rng.randrange(H)
        d.line([(x, y), (x, y + rng.randint(16, 38))], fill=(220, 212, 198, 18), width=2)
    col.save(out_dir / f"{prefix}_col.png")
    Image.new("L", (W, H), 238).save(out_dir / f"{prefix}_rgh.png")
    h_arr = np.array(hmap.filter(ImageFilter.GaussianBlur(0.8)), dtype=np.float32) / 255.0
    height_to_normal(h_arr, strength=2.6).save(out_dir / f"{prefix}_nor.png")


def make_april14_plate(out_dir: Path):
    W, H = 2048, 1024
    col = Image.new("RGB", (W, H), (186, 144, 68))
    d = ImageDraw.Draw(col, "RGBA")
    hmap = Image.new("L", (W, H), 160)
    dh = ImageDraw.Draw(hmap)
    rgh = Image.new("L", (W, H), 92)
    dr = ImageDraw.Draw(rgh)

    # Brushed antique brass vertical vignette
    for y in range(H):
        t = y / H
        r = int(208 - 66 * t)
        g = int(164 - 58 * t)
        b = int(80 - 38 * t)
        d.line([(0, y), (W, y)], fill=(r, g, b, 255))

    rng = random.Random(1412)
    for _ in range(200):
        y = rng.randrange(H)
        d.line([(0, y), (W, y)], fill=(45, 30, 10, 14) if rng.random() < 0.5 else (255, 240, 190, 16), width=2)
        dr.line([(0, y), (W, y)], fill=rng.randint(70, 130), width=2)

    d.rectangle([38, 38, W - 38, H - 38], outline=(58, 38, 14, 255), width=32)
    d.rectangle([76, 76, W - 76, H - 76], outline=(238, 212, 138, 255), width=10)
    dh.rectangle([38, 38, W - 38, H - 38], outline=42, width=32)

    font_path = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
    if not os.path.exists(font_path):
        font_path = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
    f_sm = ImageFont.truetype(font_path, 108)
    f_lg = ImageFont.truetype(font_path, 248)
    f_md = ImageFont.truetype(font_path, 184)

    for txt, yy, fnt in (("SUNDAY", 155, f_sm), ("APRIL 14", 390, f_lg), ("1912", 705, f_md)):
        d.text((W // 2, yy), txt, fill=(40, 26, 10, 255), font=fnt, anchor="mm")
        dh.text((W // 2, yy), txt, fill=48, font=fnt, anchor="mm")
    d.line([(320, 255), (W - 320, 255)], fill=(44, 28, 12, 240), width=8)

    for bx, by in ((135, 135), (W - 135, 135), (135, H - 135), (W - 135, H - 135)):
        d.ellipse([bx - 42, by - 40, bx + 46, by + 48], fill=(45, 30, 12, 190))
        d.ellipse([bx - 38, by - 38, bx + 38, by + 38], fill=(214, 174, 92, 255))
        d.line([(bx - 24, by - 10), (bx + 24, by + 10)], fill=(60, 38, 16, 255), width=10)
        dh.ellipse([bx - 40, by - 40, bx + 40, by + 40], fill=248)

    col.save(out_dir / "april14_plate_col.png")
    rgh.save(out_dir / "april14_plate_rgh.png")
    h_arr = np.array(hmap.filter(ImageFilter.GaussianBlur(1.2)), dtype=np.float32) / 255.0
    height_to_normal(h_arr, strength=4.0).save(out_dir / "april14_plate_nor.png")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--protag-src", required=True)
    ap.add_argument("--tommy-src", required=True)
    ap.add_argument("--out-dir", required=True)
    args = ap.parse_args()

    out = Path(args.out_dir)
    out.mkdir(parents=True, exist_ok=True)
    chroma_key_clean(args.protag_src, str(out / "protagonist_card.png"))
    chroma_key_clean(args.tommy_src, str(out / "tommy_card.png"))

    make_riveted_cabin_wall(out)
    make_oak_planks(out, "deck_oak", base_rgb=(104, 72, 48), n_rows=10, damp=True)
    make_oak_planks(out, "bunk_wood", base_rgb=(122, 82, 50), n_rows=6, damp=False)
    make_oak_planks(out, "toy_wood", base_rgb=(210, 166, 110), n_rows=4, damp=False)
    make_wool_blanket(out, "blanket_burgundy", stripe_rgb=(124, 46, 44))
    make_wool_blanket(out, "blanket_navy", stripe_rgb=(44, 74, 118))
    make_april14_plate(out)
    print(f"Generated all PBR texture sets & chroma-keyed character cards in {out}")


if __name__ == "__main__":
    main()
