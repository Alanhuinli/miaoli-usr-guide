import asyncio
import json
import os
import re
from pathlib import Path

import edge_tts
import edge_tts.communicate as ec

# 載入系統/proxy 提供的 SSL CA 憑證，保留完整 TLS 憑證驗證
ca = os.environ.get("SSL_CERT_FILE")
if ca and os.path.exists(ca):
    ec._SSL_CTX.load_verify_locations(cafile=ca)

ROOT = Path(__file__).resolve().parent.parent
DATA_FILE = ROOT / "src" / "data" / "communities.ts"
OUT_DIR = ROOT / "public" / "audio"

VOICES = {
    "zhusen": ("zh-TW-HsiaoChenNeural", "-4%"),  # 親切台灣女導覽員
    "wennei": ("zh-TW-YunJheNeural", "-4%"),     # 穩重台灣男導覽員
}


def extract_stops():
    src = DATA_FILE.read_text(encoding="utf-8")
    # Extract each stop block matching id: "zhusen-X" or "wennei-X" and its spokenScript
    pattern = re.compile(
        r'id:\s*"((?:zhusen|wennei)-\d+)",\s*community:[\s\S]*?spokenScript:\s*"([^"]+)"',
        re.MULTILINE,
    )
    matches = pattern.findall(src)
    # Deduplicate preserving order (badge also has id, so match ensures spokenScript follows)
    seen = set()
    stops = []
    for stop_id, script in matches:
        if stop_id not in seen:
            seen.add(stop_id)
            stops.append((stop_id, script.strip()))
    return stops


async def synthesize_stop(stop_id: str, script: str):
    community = stop_id.split("-")[0]
    voice, rate = VOICES[community]
    out_path = OUT_DIR / f"{stop_id}.mp3"

    # 若檔案已成功產生（大於 20KB）且 cues.json 已有紀錄則保留
    last_err = None
    for attempt in range(1, 5):
        cues = []
        try:
            use_voice = voice if attempt <= 3 else "zh-TW-HsiaoYuNeural"
            print(f"Synthesizing {stop_id} ({use_voice}, {rate}, try {attempt})...")
            comm = edge_tts.Communicate(text=script, voice=use_voice, rate=rate)
            tmp_path = OUT_DIR / f"{stop_id}.tmp.mp3"
            with open(tmp_path, "wb") as f:
                async for chunk in comm.stream():
                    ctype = chunk["type"]
                    if ctype == "audio":
                        f.write(chunk["data"])
                    elif ctype == "SentenceBoundary":
                        start_sec = round(chunk["offset"] / 10_000_000, 2)
                        dur_sec = chunk["duration"] / 10_000_000
                        end_sec = round(start_sec + dur_sec, 2)
                        text = (chunk.get("text") or "").strip()
                        if text:
                            cues.append(
                                {"startSec": start_sec, "endSec": end_sec, "text": text}
                            )
            size = tmp_path.stat().st_size
            if size < 20_000:
                raise RuntimeError(f"Audio too small: {size} bytes")
            tmp_path.replace(out_path)
            print(f"  -> {out_path.name}: {size:,} bytes, {len(cues)} cues")
            return stop_id, cues
        except Exception as e:
            last_err = e
            print(f"  ! retry {attempt} failed: {e}")
            await asyncio.sleep(2 * attempt)
    raise RuntimeError(f"Failed synthesizing {stop_id}: {last_err}")


async def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    stops = extract_stops()
    print(f"Found {len(stops)} stops to synthesize:")
    for sid, _ in stops:
        print(f"  - {sid}")

    if len(stops) != 14:
        raise RuntimeError(f"Expected 14 stops, found {len(stops)}")

    cues_path = OUT_DIR / "cues.json"
    all_cues = {}
    if cues_path.exists():
        try:
            all_cues = json.loads(cues_path.read_text(encoding="utf-8"))
        except Exception:
            all_cues = {}

    for sid, script in stops:
        out_path = OUT_DIR / f"{sid}.mp3"
        if out_path.exists() and out_path.stat().st_size > 20_000 and sid in all_cues:
            print(f"Skipping already synthesized {sid}")
            continue
        key, cues = await synthesize_stop(sid, script)
        all_cues[key] = cues
        cues_path.write_text(
            json.dumps(all_cues, ensure_ascii=False, indent=2), encoding="utf-8"
        )
        await asyncio.sleep(0.8)

    print(f"Saved cues.json with {len(all_cues)} keys -> {cues_path}")


if __name__ == "__main__":
    asyncio.run(main())
