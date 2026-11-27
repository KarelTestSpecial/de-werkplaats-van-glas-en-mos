/**
 * artPlaceholders.js
 * ---------------------------------------------------------------------------
 * Schilderachtige, gelaagde SVG-placeholders voor achtergronden (1920x1080)
 * en karakterportretten (800x1200) met zichtbare gezichtsuitdrukkingen.
 *
 * Zodra een echt afbeeldingsbestand (bijv. assets/backgrounds/bg_tavern.png
 * of assets/characters/char_lina_neutral.png) bestaat, laadt de engine
 * automatisch het echte bestand in plaats van de placeholder.
 */

window.ART_PLACEHOLDERS = (() => {
  "use strict";

  const imageExistsCache = new Map();

  /**
   * Controleert (eenmalig per sessie) of een echt art-bestand beschikbaar is.
   * Werkt zowel via file:// als via een lokale webserver.
   */
  function resolveAssetImage(relativePath) {
    if (!relativePath) return Promise.resolve(null);
    if (imageExistsCache.has(relativePath)) {
      return Promise.resolve(imageExistsCache.get(relativePath));
    }
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        imageExistsCache.set(relativePath, relativePath);
        resolve(relativePath);
      };
      img.onerror = () => {
        imageExistsCache.set(relativePath, null);
        resolve(null);
      };
      img.src = relativePath;
    });
  }

  /**
   * Achtergrond-illustraties (1920x1080 viewBox)
   */
  function renderBackgroundSVG(bgKey) {
    switch (bgKey) {
      case "bg_archive":
        return `
          <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="archSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#141a24"/>
                <stop offset="55%" stop-color="#1e2530"/>
                <stop offset="100%" stop-color="#101318"/>
              </linearGradient>
              <radialGradient id="archLamp" cx="62%" cy="48%" r="42%">
                <stop offset="0%" stop-color="#f2c478" stop-opacity="0.48"/>
                <stop offset="45%" stop-color="#a8793e" stop-opacity="0.16"/>
                <stop offset="100%" stop-color="#101318" stop-opacity="0"/>
              </radialGradient>
              <linearGradient id="rainGlass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#48637d" stop-opacity="0.5"/>
                <stop offset="100%" stop-color="#192433" stop-opacity="0.8"/>
              </linearGradient>
            </defs>
            <rect width="1920" height="1080" fill="url(#archSky)"/>
            <!-- Regenraam links -->
            <rect x="130" y="90" width="420" height="580" rx="18" fill="url(#rainGlass)" stroke="#2c3a4a" stroke-width="10"/>
            <line x1="340" y1="90" x2="340" y2="670" stroke="#232e3b" stroke-width="8"/>
            <line x1="130" y1="380" x2="550" y2="380" stroke="#232e3b" stroke-width="8"/>
            <g stroke="#9ec0dc" stroke-opacity="0.28" stroke-width="2">
              <line x1="210" y1="130" x2="185" y2="230"/><line x1="280" y1="160" x2="255" y2="275"/>
              <line x1="420" y1="140" x2="395" y2="250"/><line x1="490" y1="220" x2="465" y2="340"/>
              <line x1="240" y1="410" x2="215" y2="540"/><line x1="450" y1="430" x2="425" y2="570"/>
            </g>
            <!-- Hoge archiefkasten rechts -->
            <g fill="#191d25" stroke="#2a303d" stroke-width="3">
              <rect x="740" y="60" width="320" height="760"/>
              <rect x="1100" y="60" width="320" height="760"/>
              <rect x="1460" y="60" width="340" height="760"/>
            </g>
            <!-- Dossiers en planken -->
            <g fill="#2b2f38">
              <rect x="765" y="160" width="270" height="14"/><rect x="765" y="310" width="270" height="14"/>
              <rect x="765" y="460" width="270" height="14"/><rect x="765" y="610" width="270" height="14"/>
              <rect x="1125" y="160" width="270" height="14"/><rect x="1125" y="310" width="270" height="14"/>
              <rect x="1125" y="460" width="270" height="14"/><rect x="1125" y="610" width="270" height="14"/>
              <rect x="1485" y="160" width="290" height="14"/><rect x="1485" y="310" width="290" height="14"/>
            </g>
            <!-- Gloeiende kier achter losse plank (het portaal / kompas) -->
            <rect x="1140" y="476" width="220" height="128" fill="#0d1e22"/>
            <ellipse cx="1250" cy="540" rx="95" ry="48" fill="#6ad5b4" fill-opacity="0.34"/>
            <circle cx="1250" cy="540" r="24" fill="#f5d58c" fill-opacity="0.85"/>
            <circle cx="1250" cy="540" r="36" fill="none" stroke="#8bd4b8" stroke-width="3" stroke-dasharray="8 6"/>
            <!-- Bureau met bureaulamp -->
            <polygon points="0,840 1920,840 1920,1080 0,1080" fill="#171411"/>
            <rect x="520" y="740" width="840" height="110" rx="6" fill="#2a221c" stroke="#3c3027" stroke-width="4"/>
            <circle cx="1185" cy="520" r="460" fill="url(#archLamp)"/>
          </svg>`;

      case "bg_forest":
        return `
          <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="forSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0b1d26"/>
                <stop offset="48%" stop-color="#173a42"/>
                <stop offset="100%" stop-color="#0c1c1e"/>
              </linearGradient>
              <radialGradient id="moonGlow" cx="52%" cy="28%" r="40%">
                <stop offset="0%" stop-color="#d7f7eb" stop-opacity="0.72"/>
                <stop offset="35%" stop-color="#69bfa6" stop-opacity="0.26"/>
                <stop offset="100%" stop-color="#0b1d26" stop-opacity="0"/>
              </radialGradient>
              <linearGradient id="mistGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#8bd4b8" stop-opacity="0"/>
                <stop offset="55%" stop-color="#8bd4b8" stop-opacity="0.22"/>
                <stop offset="100%" stop-color="#0a1618" stop-opacity="0.85"/>
              </linearGradient>
            </defs>
            <rect width="1920" height="1080" fill="url(#forSky)"/>
            <rect width="1920" height="1080" fill="url(#moonGlow)"/>
            <!-- Maan en lichtstralen door het bladerdak -->
            <circle cx="995" cy="245" r="88" fill="#eafaf3" fill-opacity="0.88"/>
            <polygon points="880,180 1120,180 1440,1080 540,1080" fill="#9ee5cd" fill-opacity="0.06"/>
            <!-- Verre heuvels en boslagen -->
            <path d="M0,690 Q420,560 920,660 T1920,610 L1920,1080 L0,1080 Z" fill="#10272c"/>
            <g fill="#0c1f24" opacity="0.9">
              <path d="M120,1080 L170,180 L230,1080 Z"/>
              <path d="M360,1080 L410,120 L480,1080 Z"/>
              <path d="M1420,1080 L1490,140 L1560,1080 Z"/>
              <path d="M1670,1080 L1745,200 L1815,1080 Z"/>
            </g>
            <!-- Voorgrond oeroude bomen met lichtend mos -->
            <g fill="#071317">
              <path d="M-40,1080 L20,0 L165,0 L110,1080 Z"/>
              <path d="M1745,1080 L1805,0 L1960,0 L1910,1080 Z"/>
              <path d="M230,1080 Q270,560 245,0 L315,0 Q330,560 350,1080 Z"/>
              <path d="M1550,1080 Q1585,540 1605,0 L1665,0 Q1640,560 1675,1080 Z"/>
            </g>
            <!-- Bemoste stenen cirkel & bospad -->
            <path d="M840,1080 Q950,860 990,715 Q1025,860 1150,1080 Z" fill="#183436" opacity="0.8"/>
            <ellipse cx="705" cy="795" rx="68" ry="26" fill="#234d47"/>
            <ellipse cx="1220" cy="825" rx="84" ry="30" fill="#1f4641"/>
            <!-- Zwevende lichtsporen -->
            <g fill="#f6de9c">
              <circle cx="660" cy="540" r="5" opacity="0.85"/><circle cx="780" cy="430" r="4" opacity="0.7"/>
              <circle cx="1160" cy="490" r="6" opacity="0.8"/><circle cx="1310" cy="610" r="4" opacity="0.75"/>
              <circle cx="940" cy="620" r="5" opacity="0.9"/><circle cx="1050" cy="390" r="3.5" opacity="0.65"/>
            </g>
            <rect y="560" width="1920" height="520" fill="url(#mistGrad)"/>
          </svg>`;

      case "bg_tavern":
        return `
          <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="tavWall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#22150e"/>
                <stop offset="55%" stop-color="#342014"/>
                <stop offset="100%" stop-color="#190f0a"/>
              </linearGradient>
              <radialGradient id="hearthGlow" cx="50%" cy="56%" r="48%">
                <stop offset="0%" stop-color="#ffbe6b" stop-opacity="0.78"/>
                <stop offset="40%" stop-color="#cf6f29" stop-opacity="0.3"/>
                <stop offset="100%" stop-color="#1b100b" stop-opacity="0"/>
              </radialGradient>
              <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#ffe5a3" stop-opacity="0.9"/>
                <stop offset="45%" stop-color="#e39d42" stop-opacity="0.28"/>
                <stop offset="100%" stop-color="#e39d42" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="1920" height="1080" fill="url(#tavWall)"/>
            <!-- Houten dakbalken -->
            <g fill="#1b110b" stroke="#422a1b" stroke-width="3">
              <rect x="0" y="0" width="1920" height="90"/>
              <rect x="190" y="80" width="66" height="920"/>
              <rect x="1664" y="80" width="66" height="920"/>
              <polygon points="190,150 480,80 480,120 190,200"/>
              <polygon points="1730,150 1440,80 1440,120 1730,200"/>
            </g>
            <!-- Stenen open haard in het midden -->
            <rect x="750" y="340" width="420" height="460" rx="14" fill="#2c2521" stroke="#473c35" stroke-width="6"/>
            <path d="M845,760 L845,560 Q960,460 1075,560 L1075,760 Z" fill="#170d08"/>
            <ellipse cx="960" cy="690" rx="95" ry="62" fill="#f79a3e" fill-opacity="0.88"/>
            <ellipse cx="960" cy="705" rx="58" ry="38" fill="#ffe7a6"/>
            <rect width="1920" height="1080" fill="url(#hearthGlow)"/>
            <!-- Hangende gouden lantaarns -->
            <g>
              <line x1="510" y1="80" x2="510" y2="275" stroke="#150d08" stroke-width="5"/>
              <circle cx="510" cy="300" r="145" fill="url(#lanternGlow)"/>
              <rect x="488" y="272" width="44" height="58" rx="8" fill="#ffe29c" stroke="#5c3a1b" stroke-width="5"/>

              <line x1="1410" y1="80" x2="1410" y2="275" stroke="#150d08" stroke-width="5"/>
              <circle cx="1410" cy="300" r="145" fill="url(#lanternGlow)"/>
              <rect x="1388" y="272" width="44" height="58" rx="8" fill="#ffe29c" stroke="#5c3a1b" stroke-width="5"/>
            </g>
            <!-- Boekenplank / kruidenrek links en bar rechts -->
            <rect x="290" y="380" width="380" height="22" fill="#3a2416"/>
            <rect x="290" y="490" width="380" height="22" fill="#3a2416"/>
            <g fill="#5b3922">
              <rect x="315" y="330" width="34" height="50" rx="4"/><rect x="362" y="320" width="42" height="60" rx="6"/>
              <rect x="420" y="338" width="28" height="42" rx="4"/><rect x="470" y="326" width="38" height="54" rx="5"/>
            </g>
            <!-- Houten herbergvloer & tafels -->
            <rect x="0" y="785" width="1920" height="295" fill="#1d120c"/>
            <ellipse cx="480" cy="840" rx="230" ry="44" fill="#3b2416" stroke="#563520" stroke-width="4"/>
            <ellipse cx="1445" cy="850" rx="240" ry="46" fill="#3b2416" stroke="#563520" stroke-width="4"/>
          </svg>`;

      case "bg_ruins":
        return `
          <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="ruinSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0d1828"/>
                <stop offset="52%" stop-color="#1d3549"/>
                <stop offset="100%" stop-color="#11222a"/>
              </linearGradient>
              <radialGradient id="crystalCore" cx="50%" cy="52%" r="38%">
                <stop offset="0%" stop-color="#baf7e8" stop-opacity="0.88"/>
                <stop offset="35%" stop-color="#60b8c9" stop-opacity="0.34"/>
                <stop offset="100%" stop-color="#0d1828" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="1920" height="1080" fill="url(#ruinSky)"/>
            <!-- Sterrenhemel door het open koepeldak -->
            <g fill="#f4ecd8" opacity="0.72">
              <circle cx="480" cy="140" r="2.5"/><circle cx="640" cy="95" r="2"/><circle cx="820" cy="175" r="3"/>
              <circle cx="1110" cy="115" r="2.5"/><circle cx="1310" cy="160" r="2"/><circle cx="1470" cy="110" r="3"/>
              <circle cx="960" cy="70" r="3.5"/>
            </g>
            <!-- Gebroken gotische kristal- en steenbogen -->
            <g fill="none" stroke="#2f4a59" stroke-width="26">
              <path d="M260,920 L260,390 Q260,150 560,130"/>
              <path d="M1660,920 L1660,390 Q1660,150 1360,130"/>
              <path d="M510,880 L510,430 Q510,235 960,195 Q1410,235 1410,430 L1410,880"/>
            </g>
            <!-- Mosranken over de ruïnebogen -->
            <g fill="#2b6b59" opacity="0.82">
              <ellipse cx="265" cy="360" rx="52" ry="26"/><ellipse cx="330" cy="240" rx="44" ry="20"/>
              <ellipse cx="1655" cy="400" rx="56" ry="28"/><ellipse cx="1410" cy="480" rx="48" ry="24"/>
              <ellipse cx="515" cy="520" rx="42" ry="22"/>
            </g>
            <!-- Lichtgloed van het Glazen Register & de Verzegelde Bron -->
            <rect width="1920" height="1080" fill="url(#crystalCore)"/>
            <polygon points="960,340 1055,540 960,670 865,540" fill="#9de8dc" fill-opacity="0.38" stroke="#d9fff7" stroke-width="3"/>
            <polygon points="960,385 1018,535 960,625 902,535" fill="#e6fff9" fill-opacity="0.58"/>
            <!-- Stenen sokkel en trappen -->
            <polygon points="730,780 1190,780 1290,940 630,940" fill="#192a34" stroke="#3c5d6b" stroke-width="3"/>
            <rect x="850" y="705" width="220" height="80" rx="6" fill="#233a47" stroke="#6aa9b5" stroke-width="2"/>
            <!-- Stenen vloer -->
            <rect y="900" width="1920" height="180" fill="#101d24"/>
          </svg>`;

      case "bg_bridge":
        return `
          <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="dawnSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#111d36"/>
                <stop offset="42%" stop-color="#2c4460"/>
                <stop offset="76%" stop-color="#b98664"/>
                <stop offset="100%" stop-color="#292634"/>
              </linearGradient>
              <radialGradient id="sunRise" cx="50%" cy="68%" r="45%">
                <stop offset="0%" stop-color="#ffe7b0" stop-opacity="0.88"/>
                <stop offset="40%" stop-color="#e59e67" stop-opacity="0.34"/>
                <stop offset="100%" stop-color="#111d36" stop-opacity="0"/>
              </radialGradient>
            </defs>
            <rect width="1920" height="1080" fill="url(#dawnSky)"/>
            <rect width="1920" height="1080" fill="url(#sunRise)"/>
            <!-- Ochtendsterren hoog in de lucht -->
            <g fill="#fff5dd" opacity="0.8">
              <circle cx="320" cy="120" r="2.5"/><circle cx="670" cy="95" r="3"/><circle cx="1290" cy="130" r="2.5"/>
              <circle cx="1580" cy="180" r="2"/><circle cx="960" cy="150" r="3.5"/>
            </g>
            <!-- Verre bergketen rond het dal van Aurelia -->
            <path d="M0,740 L310,560 L640,680 L960,515 L1290,670 L1640,545 L1920,710 L1920,1080 L0,1080 Z" fill="#1e2a3b" opacity="0.82"/>
            <!-- Glinsterende rivier in het dal -->
            <path d="M890,720 Q970,790 920,880 Q870,960 990,1080 L1140,1080 Q1010,960 1050,870 Q1090,790 990,720 Z" fill="#f3cf95" fill-opacity="0.45"/>
            <!-- Oude stenen brug met lantaarnpalen -->
            <path d="M0,760 Q960,645 1920,760 L1920,1080 L0,1080 Z" fill="#171d29"/>
            <path d="M0,760 Q960,645 1920,760" fill="none" stroke="#d9b77c" stroke-opacity="0.45" stroke-width="6"/>
            <g fill="#ffe2a3">
              <circle cx="420" cy="685" r="14" opacity="0.9"/>
              <circle cx="1500" cy="685" r="14" opacity="0.9"/>
            </g>
          </svg>`;

      default:
        return `<svg viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg"><rect width="1920" height="1080" fill="#101822"/></svg>`;
    }
  }

  /**
   * Karakterportretten (800x1200 viewBox) met dynamische gezichtsuitdrukking
   */
  const CHAR_PALETTES = {
    lina: {
      cloak: "#284c5e",
      cloakAccent: "#d9a95b",
      shirt: "#efe5d3",
      hair: "#3c261d",
      hairHighlight: "#694534",
      skin: "#f2d1bc",
      eye: "#355d6e",
      aura: "#8bd4b8",
      accessory: "compass"
    },
    sylva: {
      cloak: "#1e4b40",
      cloakAccent: "#92e0c4",
      shirt: "#d8efe5",
      hair: "#cfd8d3",
      hairHighlight: "#f0f7f4",
      skin: "#e8d8cd",
      eye: "#479c84",
      aura: "#92e0c4",
      accessory: "leafcrown"
    },
    bram: {
      cloak: "#4b2c20",
      cloakAccent: "#c98548",
      shirt: "#c7b8a3",
      hair: "#4d3c34",
      hairHighlight: "#7d6b61",
      skin: "#e3bc9f",
      eye: "#5b4232",
      aura: "#e8a863",
      accessory: "beard"
    },
    aldrik: {
      cloak: "#2b3048",
      cloakAccent: "#d7b56d",
      shirt: "#e6dfd1",
      hair: "#8c939e",
      hairHighlight: "#cfd5de",
      skin: "#ebd0be",
      eye: "#3d4c6b",
      aura: "#d7b56d",
      accessory: "medallion"
    }
  };

  function getFaceFeatures(expression, eyeColor) {
    // Ogen, wenkbrauwen en mond per expressie
    const map = {
      neutral: {
        brows: `<path d="M334,300 Q358,292 382,299" /><path d="M418,299 Q442,292 466,300" />`,
        eyes: `<ellipse cx="358" cy="328" rx="13" ry="11" fill="#fff"/><circle cx="358" cy="328" r="7.5" fill="${eyeColor}"/><circle cx="361" cy="325" r="2.5" fill="#fff"/>
               <ellipse cx="442" cy="328" rx="13" ry="11" fill="#fff"/><circle cx="442" cy="328" r="7.5" fill="${eyeColor}"/><circle cx="445" cy="325" r="2.5" fill="#fff"/>`,
        mouth: `<path d="M380,404 Q400,411 420,404" />`
      },
      surprised: {
        brows: `<path d="M332,286 Q358,274 382,286" /><path d="M418,286 Q442,274 468,286" />`,
        eyes: `<ellipse cx="358" cy="328" rx="15" ry="15" fill="#fff"/><circle cx="358" cy="328" r="7.5" fill="${eyeColor}"/><circle cx="361" cy="324" r="3" fill="#fff"/>
               <ellipse cx="442" cy="328" rx="15" ry="15" fill="#fff"/><circle cx="442" cy="328" r="7.5" fill="${eyeColor}"/><circle cx="445" cy="324" r="3" fill="#fff"/>`,
        mouth: `<ellipse cx="400" cy="408" rx="11" ry="13" fill="#8b4d46" stroke="#5b2d29" stroke-width="3"/>`
      },
      determined: {
        brows: `<path d="M332,295 L384,307" /><path d="M468,295 L416,307" />`,
        eyes: `<ellipse cx="358" cy="328" rx="14" ry="9.5" fill="#fff"/><circle cx="360" cy="328" r="7.5" fill="${eyeColor}"/><circle cx="362" cy="325" r="2.4" fill="#fff"/>
               <ellipse cx="442" cy="328" rx="14" ry="9.5" fill="#fff"/><circle cx="440" cy="328" r="7.5" fill="${eyeColor}"/><circle cx="442" cy="325" r="2.4" fill="#fff"/>`,
        mouth: `<path d="M377,406 Q400,403 423,406" />`
      },
      thoughtful: {
        brows: `<path d="M334,296 Q358,288 382,298" /><path d="M418,302 Q442,296 466,300" />`,
        eyes: `<ellipse cx="358" cy="328" rx="13" ry="9" fill="#fff"/><circle cx="362" cy="327" r="7" fill="${eyeColor}"/><circle cx="364" cy="325" r="2.2" fill="#fff"/>
               <ellipse cx="442" cy="328" rx="13" ry="9" fill="#fff"/><circle cx="446" cy="327" r="7" fill="${eyeColor}"/><circle cx="448" cy="325" r="2.2" fill="#fff"/>`,
        mouth: `<path d="M384,407 Q402,404 416,408" />`
      },
      warm: {
        brows: `<path d="M334,294 Q358,284 382,294" /><path d="M418,294 Q442,284 466,294" />`,
        eyes: `<path d="M343,328 Q358,318 373,328" fill="none" stroke="#2d2622" stroke-width="5" stroke-linecap="round"/>
               <path d="M427,328 Q442,318 457,328" fill="none" stroke="#2d2622" stroke-width="5" stroke-linecap="round"/>`,
        mouth: `<path d="M374,400 Q400,420 426,400" />`
      },
      solemn: {
        brows: `<path d="M334,302 Q358,296 382,292" /><path d="M418,292 Q442,296 466,302" />`,
        eyes: `<ellipse cx="358" cy="330" rx="13" ry="9" fill="#fff"/><circle cx="358" cy="331" r="7" fill="${eyeColor}"/>
               <ellipse cx="442" cy="330" rx="13" ry="9" fill="#fff"/><circle cx="442" cy="331" r="7" fill="${eyeColor}"/>`,
        mouth: `<path d="M382,410 Q400,404 418,410" />`
      },
      weary: {
        brows: `<path d="M332,306 Q358,298 384,292" /><path d="M416,292 Q442,298 468,306" />`,
        eyes: `<ellipse cx="358" cy="332" rx="13" ry="7.5" fill="#fff"/><circle cx="358" cy="333" r="6.5" fill="${eyeColor}"/>
               <ellipse cx="442" cy="332" rx="13" ry="7.5" fill="#fff"/><circle cx="442" cy="333" r="6.5" fill="${eyeColor}"/>`,
        mouth: `<path d="M380,412 Q400,404 420,412" />`
      },
      defensive: {
        brows: `<path d="M330,294 L384,309" /><path d="M470,294 L416,309" />`,
        eyes: `<ellipse cx="358" cy="328" rx="14" ry="8.5" fill="#fff"/><circle cx="358" cy="328" r="7" fill="${eyeColor}"/>
               <ellipse cx="442" cy="328" rx="14" ry="8.5" fill="#fff"/><circle cx="442" cy="328" r="7" fill="${eyeColor}"/>`,
        mouth: `<path d="M378,412 Q400,402 422,411" />`
      },
      hopeful: {
        brows: `<path d="M334,292 Q358,284 382,294" /><path d="M418,294 Q442,284 466,292" />`,
        eyes: `<ellipse cx="358" cy="327" rx="14" ry="12" fill="#fff"/><circle cx="358" cy="327" r="7.5" fill="${eyeColor}"/><circle cx="362" cy="323" r="3" fill="#fff"/>
               <ellipse cx="442" cy="327" rx="14" ry="12" fill="#fff"/><circle cx="442" cy="327" r="7.5" fill="${eyeColor}"/><circle cx="446" cy="323" r="3" fill="#fff"/>`,
        mouth: `<path d="M376,401 Q400,418 424,401" />`
      },
      composed: {
        brows: `<path d="M334,298 Q358,294 382,298" /><path d="M418,298 Q442,294 466,298" />`,
        eyes: `<ellipse cx="358" cy="328" rx="13" ry="10" fill="#fff"/><circle cx="358" cy="328" r="7" fill="${eyeColor}"/><circle cx="360" cy="325" r="2.2" fill="#fff"/>
               <ellipse cx="442" cy="328" rx="13" ry="10" fill="#fff"/><circle cx="442" cy="328" r="7" fill="${eyeColor}"/><circle cx="444" cy="325" r="2.2" fill="#fff"/>`,
        mouth: `<path d="M380,406 L420,406" />`
      },
      concerned: {
        brows: `<path d="M334,304 Q358,295 384,290" /><path d="M416,290 Q442,295 466,304" />`,
        eyes: `<ellipse cx="358" cy="329" rx="13" ry="10.5" fill="#fff"/><circle cx="358" cy="329" r="7" fill="${eyeColor}"/><circle cx="360" cy="326" r="2.2" fill="#fff"/>
               <ellipse cx="442" cy="329" rx="13" ry="10.5" fill="#fff"/><circle cx="442" cy="329" r="7" fill="${eyeColor}"/><circle cx="444" cy="326" r="2.2" fill="#fff"/>`,
        mouth: `<path d="M380,411 Q400,404 420,411" />`
      },
      respectful: {
        brows: `<path d="M334,295 Q358,288 382,295" /><path d="M418,295 Q442,288 466,295" />`,
        eyes: `<ellipse cx="358" cy="328" rx="13" ry="10.5" fill="#fff"/><circle cx="358" cy="328" r="7" fill="${eyeColor}"/><circle cx="361" cy="325" r="2.5" fill="#fff"/>
               <ellipse cx="442" cy="328" rx="13" ry="10.5" fill="#fff"/><circle cx="442" cy="328" r="7" fill="${eyeColor}"/><circle cx="445" cy="325" r="2.5" fill="#fff"/>`,
        mouth: `<path d="M377,402 Q400,415 423,402" />`
      }
    };
    return map[expression] || map.neutral;
  }

  function renderCharacterSVG(charId, expression = "neutral") {
    const p = CHAR_PALETTES[charId] || CHAR_PALETTES.lina;
    const face = getFaceFeatures(expression, p.eye);
    const uid = `ch_${charId}_${expression}`;

    let accessorySVG = "";
    if (p.accessory === "compass") {
      accessorySVG = `
        <line x1="400" y1="520" x2="400" y2="612" stroke="${p.cloakAccent}" stroke-width="4"/>
        <circle cx="400" cy="634" r="24" fill="#233742" stroke="${p.cloakAccent}" stroke-width="5"/>
        <polygon points="400,616 406,634 400,652 394,634" fill="#8bd4b8"/>`;
    } else if (p.accessory === "leafcrown") {
      accessorySVG = `
        <path d="M295,245 Q400,192 505,245" fill="none" stroke="#8bd4b8" stroke-width="6"/>
        <ellipse cx="330" cy="222" rx="18" ry="8" transform="rotate(-24 330 222)" fill="#78caa9"/>
        <ellipse cx="400" cy="204" rx="22" ry="9" fill="#aef0d6"/>
        <ellipse cx="470" cy="222" rx="18" ry="8" transform="rotate(24 470 222)" fill="#78caa9"/>`;
    } else if (p.accessory === "beard") {
      accessorySVG = `
        <path d="M312,378 Q318,465 400,484 Q482,465 488,378 Q465,428 400,432 Q335,428 312,378 Z" fill="${p.hair}" opacity="0.86"/>`;
    } else if (p.accessory === "medallion") {
      accessorySVG = `
        <path d="M335,515 L400,605 L465,515" fill="none" stroke="${p.cloakAccent}" stroke-width="5"/>
        <polygon points="400,582 424,612 400,642 376,612" fill="${p.cloakAccent}" stroke="#fff2cf" stroke-width="2"/>`;
    }

    const hairBack =
      charId === "lina" || charId === "sylva"
        ? `<path d="M268,285 Q245,510 286,650 L514,650 Q555,510 532,285 Q518,140 400,136 Q282,140 268,285 Z" fill="${p.hair}"/>`
        : `<path d="M286,275 Q282,150 400,144 Q518,150 514,275 Q504,225 400,222 Q296,225 286,275 Z" fill="${p.hair}"/>`;

    return `
      <svg viewBox="0 0 800 1200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${charId} (${expression})">
        <defs>
          <radialGradient id="${uid}_aura" cx="50%" cy="40%" r="50%">
            <stop offset="0%" stop-color="${p.aura}" stop-opacity="0.3"/>
            <stop offset="100%" stop-color="${p.aura}" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="${uid}_cloak" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${p.cloak}"/>
            <stop offset="100%" stop-color="#0e1620"/>
          </linearGradient>
        </defs>

        <!-- Zachte lichtaura achter het silhouet -->
        <ellipse cx="400" cy="460" rx="310" ry="380" fill="url(#${uid}_aura)"/>

        <!-- Achterste haarlaag -->
        ${hairBack}

        <!-- Schouders, mantel & onderkleed -->
        <path d="M135,1200 Q155,705 245,575 Q315,510 400,510 Q485,510 555,575 Q645,705 665,1200 Z" fill="url(#${uid}_cloak)"/>
        <path d="M320,515 L400,720 L480,515 Z" fill="${p.shirt}" opacity="0.92"/>
        <path d="M245,575 Q400,665 555,575" fill="none" stroke="${p.cloakAccent}" stroke-width="8" stroke-linecap="round"/>

        <!-- Hals -->
        <rect x="364" y="438" width="72" height="92" rx="28" fill="${p.skin}"/>
        <path d="M364,458 Q400,482 436,458" fill="rgba(0,0,0,0.14)"/>

        <!-- Gezicht -->
        <ellipse cx="400" cy="336" rx="108" ry="128" fill="${p.skin}"/>
        <!-- Zachte wangen -->
        <ellipse cx="338" cy="364" rx="18" ry="10" fill="#d98c7c" opacity="0.22"/>
        <ellipse cx="462" cy="364" rx="18" ry="10" fill="#d98c7c" opacity="0.22"/>

        <!-- Voorste haarpartij -->
        <path d="M292,312 Q302,190 400,182 Q498,190 508,312 Q475,248 408,242 Q342,248 292,312 Z" fill="${p.hair}"/>
        <path d="M335,205 Q400,192 465,208" fill="none" stroke="${p.hairHighlight}" stroke-width="6" stroke-linecap="round" opacity="0.55"/>

        <!-- Gezichtsuitdrukking -->
        <g fill="none" stroke="#3c2a21" stroke-width="6" stroke-linecap="round">
          ${face.brows}
        </g>
        <g>${face.eyes}</g>
        <!-- Neus -->
        <path d="M400,340 Q406,365 397,374" fill="none" stroke="#b58872" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Baard of ornament op gezicht/hoofd -->
        ${p.accessory === "beard" ? accessorySVG : ""}
        <g fill="none" stroke="#7d443d" stroke-width="5" stroke-linecap="round">
          ${face.mouth}
        </g>

        <!-- Overige accessoires -->
        ${p.accessory !== "beard" ? accessorySVG : ""}
      </svg>`;
  }

  return {
    resolveAssetImage,
    renderBackgroundSVG,
    renderCharacterSVG
  };
})();
