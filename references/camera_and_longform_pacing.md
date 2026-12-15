# 16:9 Camera Blocking, Long-Form Pacing & Storyboard Strip Rules

Print `READ OK: references/camera_and_longform_pacing.md` before writing `production_sheet.md` or coding camera trajectories in `layout.ts`.

---

## 1. Widescreen 16:9 Framing & Composition (`1920x1080` / `3840x2160`)

- **Aspect Ratio & Lens:** Native `16:9` widescreen (`1920x1080` master, `30 fps`). Use a cinematic vertical FOV range of `48°-68°` (`55°` default) for dramatic depth compression and clean Rule-of-Thirds blocking.
- **Rule-of-Thirds Screen Blocking:** Place the Protagonist on the **Left Third** (`x = -0.33`) and the obstacle/villain/companion on the **Right Third** (`x = +0.33`), leaving the center corridor open to showcase 3D architectural depth, rising water, or distant icebergs.
- **Subtitle Safe Zone:** Keep eyes, mouths, and key props inside the middle `18%-78%` vertical band so lower-third subtitles (`y = 84%-90%`) never cover facial expressions or hand props.

---

## 2. The 4-6 Second Visual Beat Rule (Retention Engine)

In a 12 to 20 minute English video, viewers drop off if the camera sits still. **Never hold a static frame longer than 6 seconds (`180 frames`).** Every `4 to 6 seconds`, execute at least one visual beat:

1. **Slow Camera Push-In / Pull-Back (`2-4%` distance delta):** Builds psychological pressure during narration.
2. **Shot-Reverse-Shot / Over-the-Shoulder (OTS) Cut:** Alternates perspective during confrontations (e.g., looking past Protagonist's wool shoulder up at Steward Miller, then cutting to Miller's sweating face).
3. **Macro Prop / Clue Insert (`1.5-3.0s`):** Tight close-up on the notched crooked brass coin flipping, white silver polish on a cuff, a ticking brass clock (`11:03 PM`), or frayed hemp rope fibers.
4. **3D Holographic / IQ Scan Cutaway:** Smooth orbital camera around a translucent 3D blueprint of the ship/arena while cyan physics vectors calculate outcomes.
5. **Dutch Tilt (`8°-20°` camera roll):** Gradually increase camera roll as a ship sinks or a crisis escalates so the viewer physically feels the floor tilting.

---

## 3. Camera Shot Vocabulary for Storyboard Strips

Use these exact shot codes in `production_sheet.md`:

- **`ECU` (Extreme Close-Up):** Eyes during IQ scan, notched brass coin in palm, ticking clock hands, cracking cast-iron latch.
- **`MCU` (Medium Close-Up):** Chest-up framing capturing facial micro-expressions and collar/uniform textures.
- **`OTS` (Over-the-Shoulder):** Camera positioned just behind Character A's shoulder (`0.6m` away, slightly out-of-focus foreground) looking at Character B.
- **`LOW` (Low-Angle Power Shot):** Camera placed below waist height looking upward at an imposing guard, captain, or towering funnel.
- **`DUTCH` (Tilted Horizon Shot):** `8°-20°` roll angle during flooding, sinking, or structural collapse.
- **`TRACK` (Lateral/Follow Tracking Shot):** Camera glides parallel to a running character behind foreground railings or pipes (creating 3-layer parallax).
- **`CRANE` (Sweeping High Wide Shot):** Pulls high and wide to show scale (e.g., the vertical Titanic stern against the starry Atlantic).

---

## 4. Camera Shake & Motion Safety Rules

- **Impact-Only Shake:** Camera shake is strictly banned during dialogue or emotional scenes. Trigger shake (`3-14 frames`, single primary axis, decaying amplitude) ONLY on physical impacts: iceberg hull collision, pressurized steam valve burst, door smash, or funnel splashdown.
- **No Motion Blur / No Artificial Grain:** Keep rendered 2D card edges razor-sharp (`motionBlur = false`); achieve depth exclusively through Z-depth haze, lighting contrast, and focal layering.
