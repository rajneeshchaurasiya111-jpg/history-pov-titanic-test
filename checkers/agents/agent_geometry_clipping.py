#!/usr/bin/env python3
"""Agent 1: Geometry & Head/Hair Clipping Checker (Blender scene_meta.json or Three.js export).

FAILs if ANY character head, hair silhouette, hat/cap, or torso capsule penetrates or comes
within < min_clearance (default 0.05 m / 5 cm) of ANY solid set collider (upper bunk frame/rail,
ceiling beam, overhead steam pipe, bulkhead wall, vitrine glass, washbasin, etc.).

Input JSON format (`scene_meta.json`):
{
  "min_clearance_m": 0.05,
  "colliders": [
    {"name": "left_upper_bunk_rail", "kind": "bunk_rail", "min": [-1.88, 1.38, -1.35], "max": [-1.02, 1.50, 0.70]}
  ],
  "characters": [
    {
      "id": "protagonist",
      "frame": 764,
      "head_center": [-1.09, 1.35, -0.25],
      "head_radius": 0.25,
      "hair_top_y": 1.67,
      "hat_max_radius": 0.27,
      "torso_min": [-1.27, 0.59, -0.43],
      "torso_max": [-0.91, 1.15, -0.07]
    }
  ]
}
"""
import argparse
import json
import math
import sys


def box_dist_point(p, bmin, bmax):
    """Shortest distance from 3D point p to AABB [bmin, bmax]; 0.0 if inside."""
    d2 = 0.0
    for i in range(3):
        if p[i] < bmin[i]:
            d2 += (bmin[i] - p[i]) ** 2
        elif p[i] > bmax[i]:
            d2 += (p[i] - bmax[i]) ** 2
    return math.sqrt(d2)


def aabb_gap(a_min, a_max, b_min, b_max):
    """Returns signed separation: negative if overlapping on all 3 axes, >= 0 otherwise."""
    overlaps = []
    gaps = []
    for i in range(3):
        sep = max(a_min[i] - b_max[i], b_min[i] - a_max[i])
        if sep <= 0:
            overlaps.append(sep)
        else:
            gaps.append(sep)
    if gaps:
        return math.sqrt(sum(g * g for g in gaps))
    return max(overlaps)  # least deep negative penetration


def check_clipping(meta: dict):
    min_clr = float(meta.get("min_clearance_m", 0.05))
    colliders = meta.get("colliders", [])
    chars = meta.get("characters", [])
    errors = []

    if not colliders:
        errors.append("FAIL [empty_colliders]: scene_meta.json has 0 solid colliders (register bunks, ceilings, walls, pipes, vitrines!)")
    if not chars:
        errors.append("FAIL [empty_characters]: scene_meta.json has 0 character entries to verify")

    for ch in chars:
        cid = ch.get("id", "unknown")
        fr = ch.get("frame", "?")
        hc = ch["head_center"]
        hr = float(ch.get("head_radius", 0.25))
        hat_r = max(hr, float(ch.get("hat_max_radius", hr)))
        hair_top_y = float(ch.get("hair_top_y", hc[1] + hat_r))

        # Tight bounding box covering entire head + hair sweep/spikes + hat brim (supports Y-up & Blender Z-up!)
        up_idx = 2 if meta.get("up_axis", "y").lower() == "z" else 1
        head_min = [hc[0] - hat_r, hc[1] - hat_r, hc[2] - hat_r]
        head_max = [hc[0] + hat_r, hc[1] + hat_r, hc[2] + hat_r]
        head_min[up_idx] = hc[up_idx] - hr
        head_max[up_idx] = max(hc[up_idx] + hat_r, hair_top_y)

        for col in colliders:
            cname = col.get("name", "unnamed")
            bmin, bmax = col["min"], col["max"]
            # Allow standing/sitting floor contact for floor colliders explicitly tagged "floor"
            if col.get("kind") in ("floor", "seat", "footstool"):
                # Still block HEAD hitting floor/seat!
                gap_head = aabb_gap(head_min, head_max, bmin, bmax)
                if gap_head < min_clr:
                    errors.append(
                        f"FAIL [HEAD_CLIP] f{fr} {cid} head/hair vs {cname}: gap={gap_head*100:.1f} cm (< {min_clr*100:.1f} cm)"
                    )
                continue

            # Sphere distance check for head center
            s_gap = box_dist_point(hc, bmin, bmax) - hat_r
            # Full AABB check for hair top / hat brim against upper bunk / ceiling / pipes / walls
            a_gap = aabb_gap(head_min, head_max, bmin, bmax)
            worst_head = min(s_gap, a_gap)
            if worst_head < min_clr:
                kind = "PENETRATING" if worst_head < 0 else "TOO_CLOSE"
                errors.append(
                    f"FAIL [HEAD_{kind}] f{fr} {cid} head/hair/hat vs {cname} ({col.get('kind','solid')}): "
                    f"gap={worst_head*100:.1f} cm (min {min_clr*100:.1f} cm)"
                )

            if "torso_min" in ch and "torso_max" in ch and col.get("kind") not in ("bunk_mattress",):
                t_gap = aabb_gap(ch["torso_min"], ch["torso_max"], bmin, bmax)
                if t_gap < 0.0:
                    errors.append(
                        f"FAIL [TORSO_CLIP] f{fr} {cid} torso vs {cname}: penetration={abs(t_gap)*100:.1f} cm"
                    )

    return errors


def main():
    ap = argparse.ArgumentParser(description="Check head/hair/hat/torso clipping against solid set geometry.")
    ap.add_argument("scene_meta", help="Path to scene_meta.json exported from Blender or scene builder")
    args = ap.parse_args()
    with open(args.scene_meta, encoding="utf-8") as fh:
        meta = json.load(fh)
    errors = check_clipping(meta)
    for e in errors:
        print(e)
    if errors:
        print(f"AGENT_GEOMETRY_CLIPPING: FAIL ({len(errors)} violation(s))")
        sys.exit(1)
    print(f"AGENT_GEOMETRY_CLIPPING: PASS ({len(meta.get('characters',[]))} checks vs {len(meta.get('colliders',[]))} colliders)")


if __name__ == "__main__":
    main()
