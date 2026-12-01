# Auto Saathi — External Audio Asset Production Guide & Missing-Asset Report

## 1. Currently Live (Built-In Web Audio API Native — Zero External Files Needed)
All **18 digital UI sounds & original Auto Saathi brand musical motif cues** (in D Major Pentatonic / Bhupali-inspired `D5–F#5–A5–B5–D6`) are live right now via `src/audio/uiSynth.ts`:
- **Dark App (`RIDEORA`)**: `ui_dark_booking_request`, `ui_dark_driver_accepted`, `ui_dark_driver_arrived`, `ui_dark_cancel_sheet`, `ui_dark_cancel_tap`, `ui_dark_ride_cancelled`
- **Auto Saathi Brand & UI**: `ui_as_tap`, `brand_splash_signature` (1.4s), `ui_as_booking_request`, `brand_accept_chime`, `ui_as_arrived`, `ui_as_destination_reached`, `ui_as_ride_completed`, `ui_as_payment_processing`, `brand_payment_success` (720ms), `ui_as_rating_stars` (5 sequential notes), `ui_as_done`, `cinematic_final_reveal`

## 2. External Studio Recordings Required (Drop-In Ready)
Per production quality standards, no robotic browser TTS or synthetic sine-wave engines were faked. Drop the recorded `.mp3` files into `public/audio/...` at the exact paths below — `AutoSaathiAudioEngine` automatically loads, decodes, ducks, and plays them with zero code changes.

### A. 11 Isolated Character Voiceovers (`48kHz Mono`, clean dry room)
| ID | Speaker | Exact Drop-In Path | Spoken Hindi/Hinglish (Devanagari Guide) | Delivery Direction |
| :--- | :--- | :--- | :--- | :--- |
| `scene1-deepa` | Deepa (F, 26–30) | `public/audio/dialogue/deepa/scene1-deepa.mp3` | गांधी चौक… अस्सी रुपये, ठीक है। | Relaxed, light smile |
| `scene3a-driver` | First Driver (M, 38–44) | `public/audio/dialogue/first-driver/scene3a-driver.mp3` | मैडम, चालीस रुपये एक्स्ट्रा लगेंगे। | Casual, matter-of-fact, not villainous |
| `scene3b-deepa` | Deepa | `public/audio/dialogue/deepa/scene3b-deepa.mp3` | एक्स्ट्रा? भैया, ऐप पे तो अस्सी रुपये दिखा रहा है! | Genuine surprise, questioning |
| `scene4-deepa` | Deepa | `public/audio/dialogue/deepa/scene4-deepa.mp3` | अच्छा, रहने दीजिए भैया। | Calm, polite, firm |
| `scene6a-raju` | Raju Bhaiya (M, 36–44) | `public/audio/dialogue/raju/scene6a-raju.mp3` | जी मैडम, आ रहा हूँ। | Warm, cheerful local driver |
| `scene6b-deepa` | Deepa | `public/audio/dialogue/deepa/scene6b-deepa.mp3` | भैया, एक्स्ट्रा तो नहीं लेंगे ना? | Slightly cautious, hopeful |
| `scene6c-raju` | Raju Bhaiya | `public/audio/dialogue/raju/scene6c-raju.mp3` | अरे नहीं मैडम, ऐप वाला किराया ही लगेगा। | Friendly, reassuring, smiling |
| `scene7a-raju` | Raju Bhaiya | `public/audio/dialogue/raju/scene7a-raju.mp3` | आइए मैडम, बैठिए। | Welcoming, respectful |
| `scene7b-deepa` | Deepa | `public/audio/dialogue/deepa/scene7b-deepa.mp3` | अच्छा, चलिए फिर! | Relieved, happy |
| `scene9a-deepa` | Deepa | `public/audio/dialogue/deepa/scene9a-deepa.mp3` | थैंक यू, भैया! | Warm, grateful |
| `scene9b-raju` | Raju Bhaiya | `public/audio/dialogue/raju/scene9b-raju.mp3` | जी मैडम, फिर मिलेंगे! | Warm, friendly farewell |

### B. Synchronized Indian Instrumental Music Stems (`100 BPM`, Key of **D Major / Bhupali**)
- `public/audio/music/stems/music_bansuri.mp3` — Warm Indian bamboo flute carrying the 5-note `D5–F#5–A5–B5–D6` motif.
- `public/audio/music/stems/music_tanpura.mp3` — Soft acoustic D–A tanpura drone.
- `public/audio/music/stems/music_sitar.mp3` — Gentle sitar harmonic plucks & hopeful ascending phrases.
- `public/audio/music/stems/music_tabla.mp3` & `music_dholak.mp3` — Light joyful 100 BPM Indian groove for the journey.
- `public/audio/music/stems/music_assamese_accent.mp3` — Tasteful pepa & gogona folk accents for the journey & finale.
- `public/audio/music/finale/music_finale.mp3` — Seamless 30s uplifting festive instrumental loop for the Final CTA.

### C. Authentic 3-Wheeler Engines, Street Ambience & Boarding Foley
- `public/audio/vehicles/black-auto/engine_idle.mp3` & `engine_drive.mp3` — Real Indian 3-wheeler auto-rickshaw (low-speed city RPM, seamless loops).
- `public/audio/vehicles/green-auto/engine_idle.mp3` & `engine_drive.mp3` — Distinct second 3-wheeler recording variation (different combustion timbre).
- `public/audio/ambience/residential/daytime_residential.mp3` & `public/audio/ambience/bazaar/daytime_bazaar.mp3` — Daytime Indian neighborhood birds, breeze, distant bicycle bells, soft market chatter.
- `public/audio/foley/boarding/deepa_boarding_step.mp3` — Sandal step on dusty asphalt + light step onto auto floor + vinyl seat settle.
