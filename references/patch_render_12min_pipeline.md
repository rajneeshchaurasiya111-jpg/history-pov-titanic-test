# 12-Minute Patch-Render Chunk Pipeline (`Three.js + Remotion`, `max-parallel: 20`)

> **Problem Solved:** Rendering a `12-minute` (`21,600 f @ 30 fps`) video as one giant job wastes hours whenever a single shot has a mistake. This architecture ensures **you NEVER restart from frame 0!**

---

## 1. Chunk Architecture (`72 × 10-Second Chunks`)
- Split `12 min` (`21,600 f @ 30 fps`) into **`72` independent `300-frame` (`10 s`) chunks**: `chunk_000.mp4` … `chunk_071.mp4`.
- **GitHub Free Tier:** **`20` concurrent Ubuntu runners** (`--gl=swangle --concurrency=1`) run waves of 20 chunks simultaneously!
- **Estimated Wall-Clock Timing (`1920x1080`):**
  - Gate 1 (`run_all_agents.py` + `typecheck` + `checks.ts`): **`~30 sec`**
  - Gate 2 (Full-video Contact Sheet stills, `20` parallel runners): **`~2–3 min`**
  - Gate 3 (Full `72` chunks across `20` parallel runners): **`~45–75 min`** total (or Act-by-Act `18` chunks/Act ≈ **`~12–18 min` per Act**!).
  - **Patch ANY bad chunk (`only_chunks: "31"`):** **`~1.5–2 min` render + `~20 sec` FFmpeg stitch!**

---

## 2. Smart Resume / Patch Workflow Inputs (`render-longform-chunks.yml`)
```yaml
on:
  workflow_dispatch:
    inputs:
      mode:
        description: 'stills | render_all | patch_chunks | stitch_only'
        required: true
        default: 'stills'
      only_chunks:
        description: 'Comma-separated chunk indices to re-render (e.g. "31,44")'
        required: false
        default: ''
```
1. **Store every rendered silent `NoCaptions` chunk** (`chunk_000.mp4` … `chunk_071.mp4`) as a **GitHub Release asset** (or persistent artifact + `manifest.json` containing SHA-256 hash of each chunk's shot range).
2. **`patch_chunks` mode:**
   - Downloads existing good chunks from the last release/artifact,
   - Re-renders **ONLY** the listed `only_chunks` indices (`5-frame` early start + `-ss 0.1667` trim for uniform lighting!),
   - Overwrites just those chunk files and runs **`ffmpeg -f concat -c copy`** + audio/subtitle remux (`-c:v copy`)!
3. **Subtitle / Audio Tweaks (`stitch_only` mode):**
   - **0 frames re-rendered!** Re-burns updated subtitles or re-muxes `-14.0 LUFS` audio in **`~20–30 seconds`**.

---

## 3. Zero-Restart Safety Checklist
1. Always pass **Gate 1** (`python3 checkers/agents/run_all_agents.py out/scene_meta.json --min-expressions 20` → **`5/5 PASS`**).
2. Always pass **Gate 2** (`mode=stills` Contact Sheet + Character Sheet approved by user **AND** Agent 5 Blind Critic!).
3. Always render **silent `NoCaptions` chunks** first; mux captions & 3-track audio separately with **`ffmpeg -c:v copy`**.
4. Run patched `16:9` `checkers/flaw_scan.py` (`384×216`) + `freezedetect` + `ebur128` (`-14.0 ± 0.5 LUFS`, `<= -1.0 dBTP`, `alimiter=level=0`) on the stitched master!
