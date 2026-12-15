#!/usr/bin/env python3
"""Agent 3: Borderless Pop-Up Text & HUD Clutter Auditor.

BANS bulky filled rectangular card backgrounds (e.g. chunky dark HUD boxes covering walls/faces).
Enforces:
- Pop-up floating borderless typography ONLY (optional thin leader line + glowing dot + crisp text shadow).
- background_opacity <= 0.0 (no box fill!) and border_width == 0!
- Max <= 2 simultaneous callouts per shot.
- Zero overlap with any character head screen-space bounding box!
"""
import argparse
import json
import sys


def rect_overlaps(a, b):
    # rect = [x0, y0, x1, y1] normalized 0..1
    return not (a[2] <= b[0] or b[2] <= a[0] or a[3] <= b[1] or b[3] <= a[1])


def check_hud(meta: dict):
    errors = []
    shots = meta.get("hud_shots", [])
    for sh in shots:
        sid = sh.get("shot_id", "?")
        callouts = sh.get("callouts", [])
        head_boxes = sh.get("head_screen_boxes", [])

        if len(callouts) > 2:
            errors.append(f"FAIL [HUD_CLUTTER] {sid}: {len(callouts)} simultaneous callouts (max 2 per shot!)")

        for c in callouts:
            lbl = c.get("text", "?")
            if float(c.get("box_bg_opacity", 0.0)) > 0.01:
                errors.append(f"FAIL [BOXY_HUD] {sid} '{lbl}': filled box background opacity={c.get('box_bg_opacity')} (MUST be 0.0 borderless pop-up text!)")
            if float(c.get("box_border_px", 0.0)) > 0.0:
                errors.append(f"FAIL [BOX_BORDER] {sid} '{lbl}': rectangular border_px={c.get('box_border_px')} (MUST be 0 borderless pop-up text!)")
            if c.get("style", "") not in ("popup_text", "leader_text", "minimal_kinetic"):
                errors.append(f"FAIL [HUD_STYLE] {sid} '{lbl}': style='{c.get('style')}' (allowed: popup_text | leader_text | minimal_kinetic)")
            if "screen_rect" in c:
                for hb in head_boxes:
                    if rect_overlaps(c["screen_rect"], hb["rect"]):
                        errors.append(f"FAIL [HUD_OVER_FACE] {sid} '{lbl}' overlaps character head '{hb.get('id','?')}'")
            if len(lbl.split()) > 6:
                errors.append(f"FAIL [HUD_TOO_LONG] {sid} '{lbl}': {len(lbl.split())} words (keep pop-up callouts crisp, <= 6 words!)")

    return errors


def main():
    ap = argparse.ArgumentParser(description="Verify borderless floating pop-up text (zero chunky HUD boxes).")
    ap.add_argument("scene_meta")
    args = ap.parse_args()
    with open(args.scene_meta, encoding="utf-8") as fh:
        meta = json.load(fh)
    errors = check_hud(meta)
    for e in errors:
        print(e)
    if errors:
        print(f"AGENT_HUD_CLUTTER: FAIL ({len(errors)} violation(s))")
        sys.exit(1)
    print(f"AGENT_HUD_CLUTTER: PASS ({len(meta.get('hud_shots',[]))} shots audited, 0 boxy cards)")


if __name__ == "__main__":
    main()
