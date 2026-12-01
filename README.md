# De Werkplaats van Glas en Mos

Een speelbare, filmische Nederlandstalige **verhalende fantasy-RPG / Visual Novel** in pure HTML, CSS en JavaScript — zonder build-stap of externe dependencies, compleet met eigen schilderachtige 2D-illustraties, korte 720p-filmpjes, procedurele fantasy-muziek, geluidseffecten en Nederlandse Text-to-Speech.

## 🎮 Meteen spelen (online)

**👉 https://kareltestspecial.github.io/de-werkplaats-van-glas-en-mos/**

Werkt op pc, tablet en smartphone. Geen installatie nodig. Klik één keer op het
scherm (of op "Nieuw avontuur starten") om muziek en geluid te ontgrendelen —
dat is een beveiligingsregel van je browser, geen fout.

## Direct starten (lokaal)

1. **Aanbevolen (lokale webserver, zodat video's en audio overal soepel starten):**
   ```bash
   cd /home/kareltestspecial/c/c2/de-werkplaats-van-glas-en-mos
   python3 -m http.server 8080
   ```
   Open daarna `http://localhost:8080` in je browser.
2. **Of direct openen:** dubbelklik op `index.html`.

## Wat zit er in deze editie?

- **7 schilderachtige 16:9 locatie-illustraties** (`assets/backgrounds/bg_*.jpg`):
  Het Dal van Aurelia (titelscherm), Het Stadsarchief (Kamer 4B), Het Fluisterwoud, De Gouden Lantaarn, De Maanserres, De Werkplaats van Glas en De Sterrenbrug.
- **5 personages & 14 transparante PNG-portretten met expressiewissel** (`assets/characters/char_*.png`):
  - **Lina Vermeer** (Kaartmaakster — 3 expressies)
  - **Sylva** (Wachter van het Fluisterwoud — 3 expressies)
  - **Mireille** (Herbergierster van De Gouden Lantaarn — 3 expressies)
  - **Isolde van Aurelia** (Bewaarster van de Dalraad — 3 expressies)
  - **Bram** (Meester-Glassmid — 2 expressies)
- **4 korte 720p-filmpjes** (`assets/videos/*.mp4`):
  - `intro_portal.mp4` — fullscreen portaal-cutscene wanneer Lina het dal betreedt
  - `ambient_tavern.mp4` — levend haardvuur & kaarslicht als video-achtergrond in De Gouden Lantaarn
  - `ambient_conservatory.mp4` — zacht spiegelend water & bloesem in De Maanserres
  - `finale_dawn.mp4` — dageraad boven de kristalrivier op De Sterrenbrug
- **Muziek, omgevingsgeluid, SFX & Nederlandse TTS** (`js/audioEngine.js`):
  - Procedurele Web Audio fantasy-soundtrack per locatie (harp/luit, warme pads, regen, haardvuur, waterdruppels, kristalklanken)
  - Tastbare geluidseffecten voor keuzes, voorwerpen, lore, verdiepte banden, reizen en het portaal
  - **Elk personage heeft een eigen, vooraf gerenderde stem** (MP3 in `assets/audio/voices/`): Bram = Charon, Isolde = Kore, Mireille = Zephyr, Lina = Callirrhoe, Sylva = Vindemiatrix, verteller = Erinome. De bestanden zijn gegenereerd met Gemini TTS, inclusief acteerregie per personage; de Web Speech API dient enkel als fallback. Automatische muziek-ducking tijdens het voorlezen.
- **Gelaagd verhaal met 47 scènes, 6 voorwerpen, 9 lore-entries, Banden-systeem, Kompas & 4 eindes** (inclusief het geheime harmonie-einde *Het Zevende Licht* en een voorproefje op Hoofdstuk II).
- **Galerij & Lightbox** (`G`): bekijk alle illustraties, portretten en korte filmpjes op volledig scherm.
- **Autosave + 3 handmatige save-slots** in `localStorage`.

## Bestandsstructuur

```text
de-werkplaats-van-glas-en-mos/
├── index.html                  # UI-structuur (stage, cutscene-speler, HUD, kaart, dagboek/banden, galerij, save/load)
├── README.md                   # Deze handleiding
├── css/
│   └── style.css               # Filmische glas-en-goud UI, animaties, lightbox & responsieve opmaak
├── js/
│   ├── artPlaceholders.js      # SVG-fallback + slimme asset-detectie
│   ├── audioEngine.js          # Web Audio muziek/ambience/SFX + voorlezen met eigen stem per personage
│   ├── storyData.js            # Volledig ontkoppelde verhaaldata (locaties, cast, voorwerpen, lore, 47 scènes)
│   └── engine.js               # Visual Novel engine (typewriter, condities, video's, banden, kaart, save/load)
├── tools/
│   └── render_voices.py        # (her)genereer de ingesproken regels via tts-render (chirp3)
└── assets/
    ├── audio/voices/           # 148 ingesproken regels: <personage>_<fnv1a-hash8>.mp3
    ├── backgrounds/            # 7 schilderachtige 16:9 locatie-illustraties (bg_*.jpg)
    ├── characters/             # 14 transparante PNG-portretten (char_*.png) + bronbestanden (.jpg)
    └── videos/                 # 4 korte 720p MP4-filmpjes
```

## Stemmen her genereren

```bash
python3 tools/render_voices.py                               # alle regels (chirp3, nl-BE)
python3 tools/render_voices.py --limit 3                     # proefbatch van 3
python3 tools/render_voices.py --provider chirp3 --dry-run   # wat zou het kosten?
python3 tools/render_voices.py --export-only                 # enkel tmp/voices-manifest.jsonl
```

**Beleid (1/12/2026):** chirp3 is de standaard — alle 148 regels zijn ermee
gerenderd en de kwaliteit volstaat. Gemini blijft beschikbaar voor regie, maar
uitsluitend op de gratis tier; betaald enkel na expliciete goedkeuring. Edge is
verworpen wegens slechte kwaliteit.

| Provider | Kosten | Acteerregie | Sleutel | Status |
|---|---|---|---|---|
| `chirp3` (default) | **1M tekens/maand gratis** (deze batch = 29.405) | ❌ (wel tempo: `--rate 0.9`) | `google-cloud-tts.env` + GCP-billing | ✅ alle 148 regels |
| `gemini` | gratis tier 10/dag/model · betaald ≈ $0,90 | ✅ per personage | `linuxanalyser.env` (gratis); andere key enkel met `--allow-paid` | optie, gratis-only |
| `edge` | gratis, geen sleutel | ❌ | `edge-tts` op PATH | ❌ verworpen: slechte kwaliteit |

Bestaande MP3'en worden overgeslagen, dus een herstart na een dagplafond hervat
gewoon. De bestandsnaam is `<personage>_<fnv1a-hash8>.mp3`; dezelfde hash wordt in
`js/audioEngine.js` berekend, dus een gewijzigde tekst = automatisch een nieuwe
opname.

## Sneltoetsen

| Toets | Actie |
|---|---|
| `Spatie` / `Enter` | Zin afmaken of volgende dialoogregel (of cutscene overslaan) |
| `1` – `6` | Dialoogkeuze selecteren |
| `M` | Reiskaart openen/sluiten |
| `I` | Dagboek, Banden, Tas & Kompas openen/sluiten |
| `G` | Illustratie- & Filmpjesgalerij openen/sluiten |
| `L` | Dialooggeschiedenis openen/sluiten |
| `S` | Opslaan & Laden openen/sluiten |
| `A` | Sfeermuziek & omgevingsgeluid aan/uit |
| `V` | Automatisch Nederlands voorlezen (TTS) aan/uit |
| `H` | Interface verbergen/tonen om de kunst te bewonderen |
| `Esc` | Actief venster, lightbox of verborgen interface sluiten |

## Delen met vrienden en kennissen

De eenvoudigste manier: stuur gewoon de link
**https://kareltestspecial.github.io/de-werkplaats-van-glas-en-mos/** door via
WhatsApp, Signal, Discord of e-mail. Er is niets te installeren.

Tips die het verschil maken bij het eerste bezoek:

- **Geluid:** de eerste klik op de pagina ontgrendelt muziek. Staat het nog stil?
  Klik op **🎵** in de bovenbalk (of toets `A`).
- **Voorleesstem:** de Nederlandse TTS gebruikt de stemmen die op het toestel
  staan. Op Windows, macOS, Android en iOS is dat doorgaans prima; op Linux moet
  je soms eerst een `nl-NL`-stem installeren. Zonder stem blijft het spel
  volledig speelbaar.
- **Op smartphone:** speel in staande of liggende houding — de layout schaalt
  mee. Zet het toestel in liggende stand voor het mooiste beeld.
- **Voortgang** wordt lokaal in de browser bewaard (autosave + 3 save-slots).
  Wie later op een ander toestel verder wil, gebruikt hetzelfde toestel of
  deelt geen save (saves verlaten de browser niet).

### QR-code

Om ter plaatse te delen (kaartje, affiche, telefoonscherm) staat er een
QR-code naar het spel in
[`assets/share/qr-code.png`](assets/share/qr-code.png). Scan met de camera en
het spel opent in de browser — geen app nodig.

## Licentie

- **Code** (HTML, CSS, JS): [MIT](LICENSE).
- **Illustraties, filmpjes, verhaal en personages**: alle rechten voorbehouden —
  zie [LICENSE-ASSETS.md](LICENSE-ASSETS.md). Spelen, delen via de officiële link,
  screenshots en reviews zijn uiteraard toegestaan; hergebruik van de kunst of
  het verhaal in eigen projecten niet zonder toestemming.
