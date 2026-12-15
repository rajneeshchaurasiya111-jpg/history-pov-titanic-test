#!/usr/bin/env python3
"""Agent 2: Character Originality, Jet-Black Hands, Jet-Black Ink & Mastermind Style Auditor.

Enforces the locked user character standard:
- Hands MUST be pure jet black (RGB <= 18, e.g. #0A0A0D) — NO brown/maroon (#2E1415) hands!
- Outline ink MUST be jet black or near-black (RGB <= 22, e.g. #0D0D10) — NO plum/burgundy (#321D26)!
- ZERO recycled pirate-kit rigs/presets (RED_PIRATE, BLUE_PIRATE, bean-only stick pirate, cone-tuft hair spikes).
- Bespoke episode hair & silhouette (e.g. swept-back / layered mastermind hair for protagonist).
- >= 20 actually defined & wired expressions per long-form episode (or >= 6 for short test).
"""
import argparse
import json
import sys

BANNED_PRESETS = {"RED_PIRATE", "BLUE_PIRATE", "pirate_bean", "default_cone_tuft", "makeHair_cones"}
BANNED_HAIR_STYLES = {"cone_tufts", "spiky_cones", "pirate_bandana", "default"}
BANNED_HEX_COLORS = {"#321d26", "#2e1415", "#2b1820"}


def hex_to_rgb(hx: str):
    h = hx.strip().lstrip("#")
    if len(h) != 6:
        raise ValueError(f"Invalid hex color: {hx}")
    return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)


def check_characters(meta: dict, min_expressions: int = 20):
    errors = []
    chars = meta.get("character_specs", [])
    if not chars:
        return ["FAIL [NO_CHARACTER_SPECS]: scene_meta.json missing character_specs[]"]

    for ch in chars:
        cid = ch.get("id", "unknown")
        rig = ch.get("rig_source", "")
        hair = ch.get("hair_style", "")
        ink_hex = ch.get("outline_hex", "")
        hand_hex = ch.get("hand_hex", "")
        exprs = ch.get("expressions", [])
        sources = ch.get("research_sources", [])

        # 1. Ban pirate-kit reuse / cone-tuft spikes
        if rig in BANNED_PRESETS or "pirate" in rig.lower():
            errors.append(f"FAIL [RECYCLED_RIG] {cid}: rig_source='{rig}' reuses banned cartoon/pirate preset!")
        if hair in BANNED_HAIR_STYLES or "cone" in hair.lower():
            errors.append(f"FAIL [BANNED_HAIR] {cid}: hair_style='{hair}' (use bespoke swept/layered/period hairstyle, zero cone spikes!)")
        if ch.get("reuses_skill_default", False):
            errors.append(f"FAIL [REUSED_DEFAULT] {cid}: character must be designed specifically for this script, not reused from skill defaults!")

        # 2. Enforce pure jet-black outline ink (no plum #321D26 / brown #2E1415)
        try:
            r, g, b = hex_to_rgb(ink_hex)
            if ink_hex.lower() in BANNED_HEX_COLORS or max(r, g, b) > 22:
                errors.append(f"FAIL [INK_NOT_BLACK] {cid}: outline_hex='{ink_hex}' RGB=({r},{g},{b}) — must be jet black (e.g. #0D0D10, max RGB <= 22)!")
        except Exception as exc:
            errors.append(f"FAIL [BAD_INK_HEX] {cid}: {exc}")

        # 3. Enforce pure jet-black hands (no brownish maroon #2E1415!)
        try:
            r, g, b = hex_to_rgb(hand_hex)
            if hand_hex.lower() in BANNED_HEX_COLORS or max(r, g, b) > 18:
                errors.append(f"FAIL [HAND_NOT_BLACK] {cid}: hand_hex='{hand_hex}' RGB=({r},{g},{b}) — hands MUST be jet black (e.g. #0A0A0D, max RGB <= 18)!")
        except Exception as exc:
            errors.append(f"FAIL [BAD_HAND_HEX] {cid}: {exc}")

        # 4. Unique silhouette & expression count
        if ch.get("role") == "protagonist" and "swept" not in hair.lower() and "mastermind" not in ch.get("silhouette", "").lower() and "bespoke" not in ch.get("silhouette", "").lower():
            errors.append(f"FAIL [PROTAG_SILHOUETTE] {cid}: protagonist needs bespoke sharp/mastermind silhouette & swept/layered hair (got hair='{hair}', silhouette='{ch.get('silhouette','')}')")
        if len(exprs) < min_expressions:
            errors.append(f"FAIL [FEW_EXPRESSIONS] {cid}: expressions={len(exprs)} (< {min_expressions})")
        if len(sources) < 2:
            errors.append(f"FAIL [MISSING_RESEARCH] {cid}: research_sources={len(sources)} (need >= 2 historical sources!)")

    return errors


def main():
    ap = argparse.ArgumentParser(description="Audit character originality, jet-black hands/ink, and bespoke hairstyles.")
    ap.add_argument("scene_meta")
    ap.add_argument("--min-expressions", type=int, default=20)
    args = ap.parse_args()
    with open(args.scene_meta, encoding="utf-8") as fh:
        meta = json.load(fh)
    errors = check_characters(meta, args.min_expressions)
    for e in errors:
        print(e)
    if errors:
        print(f"AGENT_CHARACTER_STYLE: FAIL ({len(errors)} violation(s))")
        sys.exit(1)
    print(f"AGENT_CHARACTER_STYLE: PASS ({len(meta.get('character_specs',[]))} bespoke characters verified)")


if __name__ == "__main__":
    main()
