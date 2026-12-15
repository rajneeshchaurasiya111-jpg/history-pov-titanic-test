#!/usr/bin/env python3
"""Master Runner: executes all 4 automated QA agents against an episode's scene_meta.json.

Exit 0 ONLY when ALL 4 agents return PASS!
"""
import argparse
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent


def main():
    ap = argparse.ArgumentParser(description="Run all 4 History POV Long-Form QA Agents.")
    ap.add_argument("scene_meta", help="Path to scene_meta.json")
    ap.add_argument("--min-expressions", type=int, default=20)
    args = ap.parse_args()

    runs = [
        [sys.executable, str(HERE / "agent_geometry_clipping.py"), args.scene_meta],
        [sys.executable, str(HERE / "agent_character_style.py"), args.scene_meta, "--min-expressions", str(args.min_expressions)],
        [sys.executable, str(HERE / "agent_hud_clutter.py"), args.scene_meta],
        [sys.executable, str(HERE / "agent_environment_depth.py"), args.scene_meta],
    ]

    failed = 0
    for cmd in runs:
        print(f"\n=== RUN: {Path(cmd[1]).name} ===")
        r = subprocess.run(cmd)
        if r.returncode != 0:
            failed += 1

    print("\n====================================")
    if failed:
        print(f"ALL_AGENTS_RESULT: FAIL ({failed}/4 agent(s) rejected the build!)")
        sys.exit(1)
    print("ALL_AGENTS_RESULT: PASS (4/4 automated QA agents green — ready for Blind Critic visual review)")


if __name__ == "__main__":
    main()
