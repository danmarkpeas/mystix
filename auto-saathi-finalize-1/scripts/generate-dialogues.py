import asyncio
from pathlib import Path
import edge_tts

OUT_ROOT = Path("public/audio/dialogue")

LINES = [
    ("deepa/scene1-deepa.mp3", "hi-IN-SwaraNeural", "+2%", "+1Hz", "गांधी चौक… अस्सी रुपये, ठीक है।"),
    ("first-driver/scene3a-driver.mp3", "hi-IN-MadhurNeural", "-4%", "-7Hz", "मैडम, चालीस रुपये एक्स्ट्रा लगेंगे।"),
    ("deepa/scene3b-deepa.mp3", "hi-IN-SwaraNeural", "+4%", "+3Hz", "एक्स्ट्रा? भैया, ऐप पे तो अस्सी रुपये दिखा रहा है!"),
    ("deepa/scene4-deepa.mp3", "hi-IN-SwaraNeural", "-2%", "-1Hz", "अच्छा, रहने दीजिए भैया।"),
    ("raju/scene6a-raju.mp3", "hi-IN-MadhurNeural", "+3%", "+4Hz", "जी मैडम, आ रहा हूँ।"),
    ("deepa/scene6b-deepa.mp3", "hi-IN-SwaraNeural", "+0%", "+1Hz", "भैया, एक्स्ट्रा तो नहीं लेंगे ना?"),
    ("raju/scene6c-raju.mp3", "hi-IN-MadhurNeural", "+2%", "+4Hz", "अरे नहीं मैडम, ऐप वाला किराया ही लगेगा।"),
    ("raju/scene7a-raju.mp3", "hi-IN-MadhurNeural", "+0%", "+3Hz", "आइए मैडम, बैठिए।"),
    ("deepa/scene7b-deepa.mp3", "hi-IN-SwaraNeural", "+4%", "+2Hz", "अच्छा, चलिए फिर!"),
    ("deepa/scene9a-deepa.mp3", "hi-IN-SwaraNeural", "+2%", "+2Hz", "थैंक यू, भैया!"),
    ("raju/scene9b-raju.mp3", "hi-IN-MadhurNeural", "+2%", "+4Hz", "जी मैडम, फिर मिलेंगे!"),
]

async def main():
    for rel, voice, rate, pitch, text in LINES:
        dest = OUT_ROOT / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        comm = edge_tts.Communicate(text, voice=voice, rate=rate, pitch=pitch)
        await comm.save(str(dest))
        print(f"GENERATED: {dest} ({dest.stat().st_size} bytes)")

asyncio.run(main())
