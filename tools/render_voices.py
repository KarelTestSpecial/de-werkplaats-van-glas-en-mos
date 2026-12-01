#!/usr/bin/env python3
"""
Exporteert de dialoogregels van "De Werkplaats van Glas en Mos" als TTS-manifest
en laat ze renderen door de MACCHA-tool `tts-render`.

Dit script is bewust DUN: het is eigenaar van de projectspecifieke keuzes
(teksten uit storyData, stem per personage, acteerregie, bestandsnaam-hash) en
besteedt het eigenlijke synthetiseren uit aan `~/bin/maccha/tts-render`, zodat
elk project dezelfde provider-, kosten- en quotumlogica gebruikt.

Gebruik:
  python3 tools/render_voices.py                          # alle ontbrekende regels
  python3 tools/render_voices.py --provider gemini --limit 3
  python3 tools/render_voices.py --provider chirp3 --dry-run
  python3 tools/render_voices.py --export-only            # enkel manifest schrijven

De bestandsnaam is <personage>_<fnv1a-hash8>.mp3; dezelfde hash wordt in
js/audioEngine.js berekend, zodat de engine zonder manifest het juiste bestand
vindt — een gewijzigde tekst krijgt automatisch een nieuwe opname.

Providers (zie `tts-render --help`):
  gemini   acteerregie per personage; gratis tier = 10 verzoeken/dag/model
  chirp3   1.000.000 tekens/maand gratis, nl-NL + nl-BE, GEEN regie
  edge     gratis, geen sleutel, geen regie (grijze zone)
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "assets" / "audio" / "voices"
MANIFEST = ROOT / "tmp" / "voices-manifest.jsonl"
TTS_RENDER = Path(os.environ.get("TTS_RENDER", Path.home() / "bin" / "maccha" / "tts-render"))

# stem + korte acteerregie (wordt NIET uitgesproken)
VOICES = {
    "narrator": ("Erinome", "rustige, warme verteller; natuurlijke ademhaling, zachte pauzes, geen theatrale nadruk"),
    "lina": ("Callirrhoe", "jonge vrouw, helder en praktisch, licht nieuwsgierig, warm en dingelijk"),
    "sylva": ("Vindemiatrix", "zachte, mysterieuze woudwachter; traag, teder, bijna fluisterend"),
    "mireille": ("Zephyr", "hartelijke herbergierster; levendig, glimlach in de stem, licht ondeugend"),
    "isolde": ("Kore", "vorstelijke, beheerste vrouw; kalm, formeel, ijzeren rust met een zachtere ondertoon"),
    "bram": ("Charon", "oudere glassmid; diep, rauw, zwijgzaam, warm in de kern"),
}


def utf16_units(text: str):
    for ch in text:
        cp = ord(ch)
        if cp <= 0xFFFF:
            yield cp
        else:
            cp -= 0x10000
            yield 0xD800 + (cp >> 10)
            yield 0xDC00 + (cp & 0x3FF)


def voice_hash(text: str) -> str:
    """FNV-1a 32-bit over genormaliseerde tekst — identiek aan JS in audioEngine.js."""
    h = 0x811C9DC5
    for unit in utf16_units(" ".join(text.split())):
        h ^= unit
        h = (h * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


def load_steps():
    script = (
        'global.window={};require("./js/storyData.js");'
        'const d=window.STORY_DATA,out=[];'
        'for(const [sid,s] of Object.entries(d.scenes))'
        'for(let i=0;i<(s.steps||[]).length;i++){const st=s.steps[i];'
        'if(typeof st.text!=="string")continue;'
        'out.push({scene:sid,index:i,speaker:st.speaker||"narrator",text:st.text});}'
        'process.stdout.write(JSON.stringify(out));'
    )
    data = subprocess.check_output(["node", "-e", script], cwd=ROOT, text=True)
    return json.loads(data)


def load_choices():
    """Keuze-labels zijn ook voorleesbaar (afspeelknop) → narrator-stem."""
    script = (
        'global.window={};require("./js/storyData.js");'
        'const d=window.STORY_DATA,out=[];'
        'for(const [sid,s] of Object.entries(d.scenes))'
        'for(const c of (s.choices||[])){if(typeof c.label!=="string")continue;'
        'out.push({scene:sid,speaker:"narrator",text:c.label});}'
        'process.stdout.write(JSON.stringify(out));'
    )
    data = subprocess.check_output(["node", "-e", script], cwd=ROOT, text=True)
    return json.loads(data)


def build_manifest(steps, provider):
    """Schrijft ALLE regels als JSONL; overslaan gebeurt in tts-render batch."""
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    rows, existing = [], 0
    seen = set()
    for step in steps + load_choices():
        speaker, text = step["speaker"], step["text"]
        name = f"{speaker}_{voice_hash(text)}"
        if name in seen:          # dubbel label → één opname
            continue
        seen.add(name)
        voice, direction = VOICES.get(speaker, VOICES["narrator"])
        out = OUT_DIR / f"{name}.mp3"
        if out.exists() and out.stat().st_size > 1000:
            existing += 1
        row = {"out": name, "text": text, "voice": voice}
        if provider == "gemini":
            row["direction"] = direction
        rows.append(row)
    MANIFEST.write_text(
        "".join(json.dumps(r, ensure_ascii=False) + "\n" for r in rows), encoding="utf-8"
    )
    return rows, existing


def main():
    ap = argparse.ArgumentParser(
        description="exporteer dialoogregels als TTS-manifest en render via tts-render"
    )
    ap.add_argument("--provider", choices=["chirp3", "gemini", "edge"], default="chirp3",
                    help="chirp3 = default (gratis, kwaliteit volstaat); gemini alleen gratis tier")
    ap.add_argument("--lang", default="nl-BE", help="chirp3: nl-BE of nl-NL (default nl-BE)")
    ap.add_argument("--key-file", type=Path, default=None,
                    help="expliciete .env met de sleutel (standaard van tts-render)")
    ap.add_argument("--delay", type=float, default=2.0, help="seconden tussen aanvragen")
    ap.add_argument("--limit", type=int, default=0, help="max. aantal NIEUWE opnames (0 = alle)")
    ap.add_argument("--max-cost", type=float, default=None, help="plafond in USD (verplicht boven gratis quotum)")
    ap.add_argument("--force", action="store_true", help="bestaande opnames opnieuw maken")
    ap.add_argument("--export-only", action="store_true", help="alleen manifest schrijven, niet renderen")
    ap.add_argument("--dry-run", action="store_true", help="toon enkel wat er zou gebeuren")
    args = ap.parse_args()

    steps = load_steps()
    rows, existing = build_manifest(steps, args.provider)
    pending = len(rows) if args.force else len(rows) - existing
    if args.limit:
        pending = min(pending, args.limit)
    chars = sum(len(r["text"]) for r in rows)
    print(f"{len(rows)} opnames in manifest ({len(steps)} dialoog + {len(rows) - len(steps)} keuzes) · "
          f"{existing} al gerenderd · {pending} te maken ({chars} tekens totaal)", flush=True)
    print(f"manifest: {MANIFEST.relative_to(ROOT)}", flush=True)
    if args.export_only:
        return 0
    if pending <= 0:
        print("niets te doen.")
        return 0

    if not TTS_RENDER.exists():
        print(f"tts-render niet gevonden op {TTS_RENDER}", file=sys.stderr)
        print("  verwacht de MACCHA-tool; of zet TTS_RENDER=<pad>", file=sys.stderr)
        return 2

    # Let op: de bestandsnaam is provider-blind, dus een eerder gerenderde regel
    # uit een ANDERE provider wordt hergebruikt. `tts-render batch` waarschuwt
    # daarvoor; detail per provider: `tts-render check`.

    cmd = [str(TTS_RENDER), "batch", "--provider", args.provider,
           "--manifest", str(MANIFEST), "--out-dir", str(OUT_DIR),
           "--delay", str(args.delay), "--lang", args.lang]
    if args.limit:
        cmd += ["--limit", str(args.limit)]
    if args.max_cost is not None:
        cmd += ["--max-cost", str(args.max_cost)]
    if args.force:
        cmd.append("--force")
    if args.dry_run:
        cmd.append("--dry-run")

    try:
        return subprocess.call(cmd)
    except KeyboardInterrupt:
        print("\nonderbroken — bestaande opnames blijven staan, herstart hervat.", file=sys.stderr)
        return 130


if __name__ == "__main__":
    sys.exit(main())
