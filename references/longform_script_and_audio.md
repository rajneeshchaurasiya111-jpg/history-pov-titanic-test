# Long-Form Script Blueprint, ElevenLabs Direction & Audio Mix Rules

Print `READ OK: references/longform_script_and_audio.md` before writing a script, tagging voice directions, or mixing audio via `audio/sound.py`.

---

## 1. The 5-Step Master Script Blueprint (12-16 Minutes | 1,950-2,400 Words)

Every episode follows this exact narrative architecture so viewers stay hooked from second 1 to the final comment prompt:

1. **Act 1A - The "You" Pressure Hook (`0:00 - 0:45`):**
   - Zero channel intros or greetings. Drop the viewer into present-tense second-person (`"You"`) danger with a specific age, role, historical date, and ticking countdown.
2. **Act 1B - The Anchor Object, Companion & First Deduction (`0:45 - 3:30`):**
   - Introduce the recurring **crooked brass coin**, an early emotional companion (e.g., 8-year-old Tommy), and win the first confrontation using **visible physical clues** (never unexplained mind-reading).
3. **Act 2 - Authority Confrontation & Historical Turning Point (`3:30 - 7:00`):**
   - Escalate to a powerful historical figure (e.g., Captain Smith and First Officer Murdoch). Present real historical physics/tactics; watch pride or rigid rules reject your warning just as the historical catastrophe strikes.
4. **Act 3 - The Impossible Trap & Rising Stakes (`7:00 - 11:00`):**
   - Trap the protagonist in a lethal historical predicament (e.g., locked underwater brig), escape using real physics (e.g., thermal shock on cast iron), navigate secondary barriers, and reach the peak crisis where saving yourself vs. saving your companion collides.
5. **Act 4 - Callback Climax, Earned Survival & Moral Choice (`11:00 - 14:30`):**
   - Resolve the climax using the **crooked brass coin** planted in Act 1, pull off an earned physics-based survival (e.g., tapping metallic Morse SOS on a brass oarlock over calm freezing water), and end with a two-option moral dilemma question to drive comments.

---

## 2. Dual-File Script Deliverable Rule

Whenever generating a script, always output two synchronized versions:

1. **Clean Voice Script (`voice_en.txt`):** Plain spoken English sentences (1 sentence per line, zero brackets, zero headings) ready for `wc -w` verification and `audio/voice_prep.py` forced alignment.
2. **ElevenLabs Directed Script (`voice_en_directed.txt`):** Exact same words with square-bracket emotion, pacing, and character voice tags placed before lines and at emotional pivots:
   - Narrator mood tags: `[tense, low voice]`, `[analytical, sharp]`, `[urgent, accelerating]`, `[eerie, quiet, slow]`, `[warm, uplifting]`, `[pause]`.
   - Character differentiation tags: `[young boy's voice, timid, whispering]`, `[gruff, deep British man's voice, intimidating]`, `[sharp Scottish-British officer's voice, barking]`, `[deep elderly British captain's voice, calm, dismissive]`.

---

## 3. 3-Track Audio & Loudness Specification (`audio/sound.py`)

Build every episode's soundscape with three distinct layers:

1. **Track 1 - Constant Room Tone / Ambient Bed (`--ambience-lu 26`):** Low 60Hz boiler rumble, howling freezing wind, lapping ocean water, or crackling torches.
2. **Track 2 - Hard Foley & Punctuation SFX (`>= 0.8 SFX/sec`):** Match strikes, metallic coin flips, heavy iron gate clanks, chalk scratching wood, pressurized steam hiss, rope snaps, and rhythmic coin-on-brass SOS taps. **Zero voice-like SFX** (never use fake crowd laughs or gasps).
3. **Track 3 - Dynamic Score & Tactical Silence (`--music-lu 20 --duck-db 8`):** Minimalist ticking pulse during deductions, low cello/brass tension during escalation, and **3 seconds of total dead silence** right before major impacts (such as the 11:40 PM iceberg collision).

### Mandatory Audio Command & Targets

```bash
python audio/sound.py --voice voice_en.wav --cues cues.json --sfx-lib my_sfx \
  --music bed.mp3 --music-lu 20 --duck-db 8 --ambience-lu 26 --fps 30 \
  --target -14 --ceiling -1 --out mix_en.wav
ffmpeg -i mix_en.wav -af ebur128=peak=true -f null - 2>&1 | tail -12
```
- **Target Integrated Loudness:** `-14.0 LUFS` (`±0.5 LU`)
- **True Peak Ceiling:** `<= -1.0 dBTP`
- **Loudness Range (LRA):** `<= 4.0 LU`

---

## 4. 16:9 High-CTR Thumbnail Specification

- **Layout:** Clean 50/50 or 40/60 high-contrast split.
  - **Left Side:** Close-up 2D vector Protagonist with sharp cyan-lit analytical eyes holding the notched crooked brass coin.
  - **Right Side:** Dramatic 3D historical disaster in progress (e.g., vertical sinking stern of the Titanic against a glowing blue iceberg).
- **Text Rule:** Maximum **2 words** (`200 IQ` or `37 MINS`) in bold white sans-serif (`Montserrat ExtraBold`) with heavy dark drop-contrast.
