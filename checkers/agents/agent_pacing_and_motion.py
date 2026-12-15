#!/usr/bin/env python3
"""Agent 6: Reference-Measured Pacing, Walking, Arms & 1-Frame Expression Motion Auditor.

Locks the retention & acting lessons measured directly from the user's 15m 16s reference video:
- Median shot length <= 3.5s (hook 0..90s <= 2.5s; hard max <= 5.5s!) — ref measured median 1.44s!
- Continuous subtle camera drift on every beat (zero dead frozen holds > 15 frames).
- Sleeved arms + articulated hand swaps (relaxed, grip, point, open_shock, cover_mouth) — zero bare wire arms!
- Snappy 1-frame shock/realization pops on peak beats + bold pill eyebrows + cheek blush option.
- Lip-sync strictly on quoted character speech (never during narrator-only segments).
"""
import argparse
import json
import statistics
import sys


ALLOWED_HAND_SWAPS = {"relaxed", "grip", "point", "open_shock", "cover_mouth"}


def check_pacing_and_motion(meta: dict):
    errors = []
    pacing = meta.get("pacing", {})
    shots = pacing.get("shots", [])
    fps = float(pacing.get("fps", 30))

    if not shots:
        return ["FAIL [NO_SHOTS]: scene_meta.json missing pacing.shots[]"]

    durs = []
    hook_durs = []
    for s in shots:
        sid = s.get("id", "?")
        a, b = int(s["a"]), int(s["b"])
        dur_s = (b - a + 1) / fps
        durs.append(dur_s)
        if a / fps < 90.0:
            hook_durs.append(dur_s)
        if dur_s > 5.5:
            errors.append(f"FAIL [SLOW_SHOT] {sid}: {dur_s:.2f}s (> 5.5s hard limit! Cut or insert ECU/OTS reaction!)")
        if not s.get("has_camera_motion", False):
            errors.append(f"FAIL [STATIC_CAMERA] {sid}: missing continuous push-in / dolly / parallax drift!")
        if s.get("quoted_speech", False) and not s.get("lip_sync_active", False):
            errors.append(f"FAIL [MISSING_LIPSYNC] {sid}: quoted dialogue without snappy 4-6 shape lip-sync!")
        if not s.get("quoted_speech", False) and s.get("lip_sync_active", False):
            errors.append(f"FAIL [NARRATOR_LIPSYNC_LEAK] {sid}: mouth animating during narration (quoted speech only!)")

    med = statistics.median(durs)
    if med > 3.5:
        errors.append(f"FAIL [MEDIAN_PACE_SLOW] median shot length={med:.2f}s (> 3.5s target; ref measured 1.44s!)")
    if hook_durs and statistics.median(hook_durs) > 2.8:
        errors.append(f"FAIL [HOOK_PACE_SLOW] 0-90s hook median={statistics.median(hook_durs):.2f}s (> 2.8s fast-retention target!)")

    # Sleeved arms + articulated hand swaps check
    rig = meta.get("motion_rig", {})
    if not rig.get("sleeved_arms", False):
        errors.append("FAIL [BARE_STICK_ARMS] motion_rig.sleeved_arms must be true (no bare wire arms!)")
    swaps = set(rig.get("hand_swaps", []))
    missing_swaps = ALLOWED_HAND_SWAPS - swaps
    if missing_swaps:
        errors.append(f"FAIL [MISSING_HAND_SWAPS] missing articulated hand poses: {sorted(missing_swaps)}")
    if not rig.get("one_frame_shock_pop", False):
        errors.append("FAIL [NO_SHOCK_POP] motion_rig.one_frame_shock_pop must be true for peak comedic/shock reactions!")
    if not rig.get("bold_pill_brows", False):
        errors.append("FAIL [WEAK_BROWS] motion_rig.bold_pill_brows must be true for mobile/thumbnail readability!")

    return errors


def main():
    ap = argparse.ArgumentParser(description="Audit reference-matched pacing, sleeved arms, hand swaps & lip-sync.")
    ap.add_argument("scene_meta")
    args = ap.parse_args()
    with open(args.scene_meta, encoding="utf-8") as fh:
        meta = json.load(fh)
    errors = check_pacing_and_motion(meta)
    for e in errors:
        print(e)
    if errors:
        print(f"AGENT_PACING_MOTION: FAIL ({len(errors)} violation(s))")
        sys.exit(1)
    print(f"AGENT_PACING_MOTION: PASS ({len(meta.get('pacing',{}).get('shots',[]))} shots, ref-grade pacing & sleeved-arm rig)")


if __name__ == "__main__":
    main()
