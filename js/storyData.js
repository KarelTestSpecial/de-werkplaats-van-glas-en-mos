/**
 * storyData.js — Versie Ronde 3 (Finale Literaire Polijst & Dynamische Climax)
 * ---------------------------------------------------------------------------
 * Volledig gerijpt via een 3-ronden self-improvement loop:
 * - Ronde 1: Wereld- & cast-uitbreiding (5 personages, 6 locaties, Banden, 4 eindes)
 * - Ronde 2: Herberg-confrontatie (Mireille/Isolde/Bram), voorwerp-reactiviteit,
 *   interactieve privémomenten in De Maanserres & verdiept glasambacht met Bram
 * - Ronde 3 (eindronde): Literaire stempolijst (optimaal voor Nederlandse TTS),
 *   nooit-misbare Saffieren Laag in de ruïne, volledig reactieve climax op De
 *   Sterrenbrug (reageert op Register-keuze, lens, Saffieren Laag & Maanserres),
 *   filmische meerlaagse epilogen voor alle 4 eindes + Hoofdstuk II-hook.
 */

window.STORY_DATA = {
  meta: {
    title: "De Werkplaats van Glas en Mos",
    chapter: "Hoofdstuk I — De Verzegelde Bron & Het Zevende Licht",
    startScene: "prologue_archive"
  },

  /* =========================================================================
     KORTE FILMPJES (voor cutscenes & de Galerij)
     ========================================================================= */
  videos: [
    {
      id: "intro_portal",
      file: "intro_portal.mp4",
      posterBg: "bg_archive",
      title: "De Kier in het Archief — Portaal naar Aurelia"
    },
    {
      id: "ambient_tavern",
      file: "ambient_tavern.mp4",
      posterBg: "bg_tavern",
      title: "De Gouden Lantaarn — Levend Haardvuur"
    },
    {
      id: "ambient_conservatory",
      file: "ambient_conservatory.mp4",
      posterBg: "bg_conservatory",
      title: "De Maanserres — Spiegelvijver bij Maanlicht"
    },
    {
      id: "finale_dawn",
      file: "finale_dawn.mp4",
      posterBg: "bg_bridge",
      title: "De Sterrenbrug — Dageraad over Aurelia"
    }
  ],

  /* =========================================================================
     ACHTERGRONDEN
     ========================================================================= */
  backgrounds: {
    bg_title: {
      file: "bg_title.jpg",
      dimensions: "1920x1080",
      label: "Het Dal van Aurelia — Schemering",
      particles: "fireflies"
    },
    bg_archive: {
      file: "bg_archive.jpg",
      dimensions: "1920x1080",
      label: "Stadsarchief — Kamer 4B in de Regen",
      particles: "dust"
    },
    bg_forest: {
      file: "bg_forest.jpg",
      dimensions: "1920x1080",
      label: "Het Fluisterwoud — Maanlicht & Lichtmos",
      particles: "fireflies"
    },
    bg_tavern: {
      file: "bg_tavern.jpg",
      video: "ambient_tavern.mp4",
      dimensions: "1920x1080",
      label: "De Gouden Lantaarn — Warme Herberg",
      particles: "embers"
    },
    bg_conservatory: {
      file: "bg_conservatory.jpg",
      video: "ambient_conservatory.mp4",
      dimensions: "1920x1080",
      label: "De Maanserres — Verborgen Kristaltuin",
      particles: "petals"
    },
    bg_ruins: {
      file: "bg_ruins.jpg",
      dimensions: "1920x1080",
      label: "De Werkplaats van Glas — Kathedraalruïne",
      particles: "crystals"
    },
    bg_bridge: {
      file: "bg_bridge.jpg",
      video: "finale_dawn.mp4",
      dimensions: "1920x1080",
      label: "De Sterrenbrug — Dageraad",
      particles: "dawn"
    }
  },

  /* =========================================================================
     PERSONAGES & EXPRESSIES (transparante PNG-portretten)
     ========================================================================= */
  characters: {
    lina: {
      name: "Lina Vermeer",
      role: "Kaartmaakster",
      expressions: {
        neutral: { file: "char_lina_neutral.png", dimensions: "848x1264", label: "Sereen" },
        thoughtful: { file: "char_lina_thoughtful.png", dimensions: "848x1264", label: "Geboeid" },
        determined: { file: "char_lina_determined.png", dimensions: "848x1264", label: "Vastberaden" }
      }
    },
    sylva: {
      name: "Sylva",
      role: "Wachter van het Fluisterwoud",
      expressions: {
        neutral: { file: "char_sylva_neutral.png", dimensions: "848x1264", label: "Mysterieus" },
        warm: { file: "char_sylva_warm.png", dimensions: "848x1264", label: "Stralend" },
        solemn: { file: "char_sylva_solemn.png", dimensions: "848x1264", label: "Kwetsbaar" }
      }
    },
    mireille: {
      name: "Mireille",
      role: "Herbergierster van De Gouden Lantaarn",
      expressions: {
        warm: { file: "char_mireille_warm.png", dimensions: "848x1264", label: "Hartelijk" },
        teasing: { file: "char_mireille_teasing.png", dimensions: "848x1264", label: "Ondeugend" },
        vulnerable: { file: "char_mireille_vulnerable.png", dimensions: "848x1264", label: "Openhartig" }
      }
    },
    isolde: {
      name: "Isolde van Aurelia",
      role: "Bewaarster van de Dalraad",
      expressions: {
        composed: { file: "char_isolde_composed.png", dimensions: "848x1264", label: "Vorstelijk" },
        softened: { file: "char_isolde_softened.png", dimensions: "848x1264", label: "Verteederd" },
        intense: { file: "char_isolde_intense.png", dimensions: "848x1264", label: "Gedreven" }
      }
    },
    bram: {
      name: "Bram",
      role: "Meester-Glassmid",
      expressions: {
        calm: { file: "char_bram_calm.png", dimensions: "848x1264", label: "Rustig" },
        warm: { file: "char_bram_warm.png", dimensions: "848x1264", label: "Warm & Vertrouwd" }
      }
    }
  },

  /* =========================================================================
     BANDEN-PROFIELEN (Dagboek -> Banden)
     ========================================================================= */
  bondProfiles: [
    {
      id: "sylva",
      metFlag: "met_sylva",
      lowNote: "Haar blik blijft lang op je rusten — alsof ze al zeven winters op iemand met jouw kompas heeft gewacht.",
      midNote: "Onder het maanlicht verliest ze haar afstand; haar stem zakt tot een zacht, magnetisch gefluister.",
      highNote: "Ze vertrouwt jou haar zevenjarige offer toe — en in haar zilverlichte ogen glanst voor het eerst verlangen naar een vrije toekomst naast jou."
    },
    {
      id: "mireille",
      metFlag: "talked_mireille",
      lowNote: "Haar warme lach en speelse plagerijen ontwapenen meteen, maar achter haar honingkleurige ogen schuilt scherp inzicht.",
      midNote: "Bij het haardvuur zoekt ze steeds opnieuw jouw blik — half ondeugend, half oprecht betoverd.",
      highNote: "Ze laat haar masker van onbezorgdheid vallen; haar hele warmte, vuur en trouw zijn voor jou opengegaan."
    },
    {
      id: "isolde",
      metFlag: "talked_isolde",
      lowNote: "Vorstelijk, onberispelijk en op haar hoede — maar ze onderschat jouw scherpe kaartmaakstersoog niet.",
      midNote: "De koele glans in haar saffierblauwe ogen smelt zodra de kamer stil wordt en jullie alleen spreken.",
      highNote: "Voor het eerst in zeven jaar legt Isolde het gewicht van het dal neer naast iemand bij wie ze haar harnas durft afdoen."
    },
    {
      id: "bram",
      metFlag: "talked_bram",
      lowNote: "Zijn kalme stem en stille kracht brengen meteen ademruimte in een kamer vol spanning.",
      midNote: "Met rustige zekerheid deelt hij zijn vakmanschap en wat zijn handen die nacht van het stille glas hebben gered.",
      highNote: "Een rotsvast anker van warmte en vertrouwen — zijn glimlach herinnert je eraan waarom dit dal het waard is om te redden."
    }
  ],

  /* =========================================================================
     LOCATIES VOOR DE REISKAART
     ========================================================================= */
  locations: {
    archive: {
      id: "archive",
      name: "Het Stadsarchief",
      subtitle: "Kamer 4B — De grijze werkelijkheid",
      icon: "🗂",
      bg: "bg_archive",
      description: "Een regenachtig kantoor vol stoffige kaarten. Hier opende de kier naar Aurelia.",
      hiddenOnMap: true,
      entryScene: "prologue_archive"
    },
    forest: {
      id: "forest",
      name: "Het Fluisterwoud",
      subtitle: "Maanlicht, lichtend mos en de drempel van Aurelia",
      icon: "🌲",
      bg: "bg_forest",
      description: "Zilversparren, zwevende vuurvliegjes en eeuwenoude stenen. Sylva houdt hier de wacht aan de rand van de mist.",
      occupants: "Sylva",
      unlockedByDefault: true,
      getSceneId(state) {
        if (!state.flags.met_sylva) return "forest_arrival";
        if (state.flags.ruins_resolved && !state.flags.sylva_after_ruins) return "forest_after_ruins";
        return "forest_revisit";
      },
      hasNewContent(state) {
        return !state.flags.met_sylva || (state.flags.ruins_resolved && !state.flags.sylva_after_ruins);
      }
    },
    tavern: {
      id: "tavern",
      name: "De Gouden Lantaarn",
      subtitle: "Haardvuur, kruidenwijn en gefluisterde geheimen",
      icon: "🏮",
      bg: "bg_tavern",
      description: "Gouden filigraanlantaarns werpen een betoverende gloed over fluwelen nissen. Hier kruisen de wegen van Mireille, Isolde en Bram.",
      occupants: "Mireille, Isolde & Bram",
      unlockedByDefault: true,
      getSceneId(state) {
        if (!state.flags.visited_tavern) return "tavern_arrival";
        if (state.flags.talked_mireille && state.flags.talked_isolde && !state.flags.tavern_spark_seen) {
          return "tavern_spark";
        }
        return "tavern_hub";
      },
      hasNewContent(state) {
        if (!state.flags.visited_tavern) return true;
        if (!state.flags.talked_mireille || !state.flags.talked_isolde || !state.flags.talked_bram) return true;
        if (state.flags.talked_mireille && state.flags.talked_isolde && !state.flags.tavern_spark_seen) return true;
        if (state.items.includes("broken_lantern_lens") && !state.flags.bram_helped) return true;
        return false;
      }
    },
    conservatory: {
      id: "conservatory",
      name: "De Maanserres",
      subtitle: "Verborgen kristaltuin & warme spiegelvijver",
      icon: "🌸",
      bg: "bg_conservatory",
      description: "Een overwoekerde glazen koepel vol geurende blauweregen, kaarslicht en warm dampend bronwater onder de sterren.",
      occupants: "Een vertrouwelijke ontmoeting",
      unlockedByDefault: false,
      isUnlocked(state) {
        return Boolean(state.flags.talked_mireille || state.flags.talked_isolde);
      },
      lockHint: "Praat eerst met Mireille of Isolde in De Gouden Lantaarn om de verborgen tuin te ontdekken.",
      getSceneId(state) {
        if (!state.flags.conservatory_visited) return "conservatory_entry";
        return "conservatory_revisit";
      },
      hasNewContent(state) {
        return this.isUnlocked(state) && !state.flags.conservatory_visited;
      }
    },
    ruins: {
      id: "ruins",
      name: "De Werkplaats van Glas",
      subtitle: "Kathedraalruïne onder het noorderlicht",
      icon: "🏛",
      bg: "bg_ruins",
      description: "Gebroken kristalbogen en lichtgevend mos rondom Het Glazen Register — waar de waarheid van zeven jaar geleden sluimert.",
      occupants: "Het Glazen Register",
      unlockedByDefault: true,
      getSceneId(state) {
        if (!state.flags.visited_ruins) return "ruins_arrival";
        if (!state.flags.ruins_resolved) return "ruins_register_choice";
        if (state.items.includes("isolde_seal") && !state.flags.saw_sapphire_layer) return "ruins_sapphire_unlock";
        return "ruins_revisit";
      },
      hasNewContent(state) {
        return !state.flags.ruins_resolved || (state.items.includes("isolde_seal") && !state.flags.saw_sapphire_layer);
      }
    },
    bridge: {
      id: "bridge",
      name: "De Sterrenbrug",
      subtitle: "De dageraad breekt — Finale Hoofdstuk I",
      icon: "🌉",
      bg: "bg_bridge",
      description: "De hoge stenen boogbrug boven de kristalrivier. Zodra de mist stijgt, wacht iedereen hier op jouw besluit.",
      occupants: "Sylva, Mireille, Isolde & Bram",
      unlockedByDefault: false,
      isUnlocked(state) {
        return Boolean(
          state.flags.met_sylva &&
          state.flags.talked_mireille &&
          state.flags.talked_isolde &&
          state.flags.talked_bram &&
          state.flags.ruins_resolved
        );
      },
      lockHint: "Spreek eerst met Sylva, Mireille, Isolde en Bram, en onderzoek Het Glazen Register in De Werkplaats van Glas.",
      getSceneId(state) {
        if (!state.flags.finale_complete) return "bridge_finale_intro";
        return "bridge_epilogue_revisit";
      },
      hasNewContent(state) {
        return this.isUnlocked(state) && !state.flags.finale_complete;
      }
    }
  },

  /* =========================================================================
     INVENTORY (VOORWERPEN)
     ========================================================================= */
  items: {
    compass_no_north: {
      id: "compass_no_north",
      name: "Kompas zonder Noorden",
      icon: "🧭",
      tag: "Reliek",
      description: "Een warm kloppend koperen kompas uit Kamer 4B. De naald zoekt geen windrichting, maar wat onaf en verlangend is."
    },
    velvet_letter: {
      id: "velvet_letter",
      name: "Brief in Smaragdfluweel",
      icon: "💌",
      tag: "Geheim",
      description: "Een handgeschreven briefje met de geur van dennenmos en jasmijn: 'Voor Lina — kom voor de zevende nacht bevriest. — S.'"
    },
    moss_seal: {
      id: "moss_seal",
      name: "Lichtmos-zegel",
      icon: "🌿",
      tag: "Teken van Sylva",
      description: "Een warm gloeiend medaillon van barnsteen en levend mos. Het ademt nog zacht de boswarmte van Sylva's handpalm."
    },
    broken_lantern_lens: {
      id: "broken_lantern_lens",
      name: "Gebarsten Kristallens",
      icon: "🔮",
      tag: "Bewijsstuk",
      description: "Een fijn geslepen lens uit De Werkplaats van Glas. De breuklijn is te zuiver voor ouderdom — en op de koperen rand staat Brams oude meesterteken."
    },
    mireille_comb: {
      id: "mireille_comb",
      name: "Mireilles Gouden Kam",
      icon: "✨",
      tag: "Vertrouwensteken",
      description: "Een verfijnde gouden haarkam met gegraveerde lantaarnbloesem. Mireille schoof haar met een samenzweerderige glimlach in je hand."
    },
    isolde_seal: {
      id: "isolde_seal",
      name: "Saffieren Sleutelzegel",
      icon: "🗝",
      tag: "Raadsteken",
      description: "Isoldes persoonlijke zegelring in goud en nachtblauw email. Het ontgrendelt de verborgen herinneringslaag van Het Glazen Register."
    }
  },

  /* =========================================================================
     DAGBOEK / LORE-ENTRIES
     ========================================================================= */
  lore: {
    silent_frost: {
      id: "silent_frost",
      title: "De Stille Rijp",
      category: "Dreiging",
      icon: "❄️",
      text: "Sinds zeven dagen sluipt een zilveren vorstnevel langs de bergkammen van Aurelia omlaag. Ze bevriest geen water alleen — ze smoort geluiden, gesprekken en warmte. Zonder de Bron valt het dal voor zonsopgang stil."
    },
    sealed_spring: {
      id: "sealed_spring",
      title: "De Verzegelde Bron",
      category: "Mysterie",
      icon: "💧",
      text: "Onder De Werkplaats van Glas klopt een levende kristalader die warmte en overvloed kan schenken. Zeven jaar geleden werd ze abrupt afgesloten — en elk van de drie vroegere hoedsters bewaart slechts een deel van het verhaal."
    },
    night_of_still_glass: {
      id: "night_of_still_glass",
      title: "De Nacht van het Stille Glas",
      category: "Geheim",
      icon: "🪞",
      text: "Toen de Bron zeven jaar geleden te fel oplaaide, nam ze niet alleen kou en pijn weg, maar begon ze ook gemis, begeerte en liefdesverdriet uit harten te poetsen. Mensen glimlachten beleefd als porselein — en herkenden hun eigen verlangen niet meer."
    },
    three_keepers: {
      id: "three_keepers",
      title: "Het Verbroken Drietal",
      category: "Personages",
      icon: "🌹",
      text: "Sylva, Mireille en Isolde waren ooit onafscheidelijke vriendinnen en hoedsters van Aurelia. Na de Nacht van het Stille Glas trok ieder zich terug achter haar eigen harnas: het woud, de herberg en de Raad."
    },
    bram_anchor: {
      id: "bram_anchor",
      title: "De Handen van de Glassmid",
      category: "Bewoners",
      icon: "⚒️",
      text: "De oude werkplaats boven op de klif was het domein van Brams leermeester. Bram hielp de kristallens slijpen en bleef na de breuk zwijgend het dal overeind houden — met het stille vertrouwen dat iemand de draden ooit weer zou samenknopen."
    },
    moon_conservatory: {
      id: "moon_conservatory",
      title: "De Maanserres",
      category: "Schuilplaats",
      icon: "🌸",
      text: "Een verborgen glazen tuin waar het water door de diepe ader nog altijd warm dampt. Vroeger kwamen Sylva, Mireille en Isolde hier bij volle maan samen — zonder kronen, schorten of eden."
    },
    glass_register_truth: {
      id: "glass_register_truth",
      title: "Sylva's Stille Offer",
      category: "Onthulling",
      icon: "✨",
      text: "Het Glazen Register onthulde de waarheid: Sylva sloot de Bron niet uit kilte. Ze ving de helft van de ontwrichte kristalkracht in haar eigen betovering op, zodat Mireille en Isolde hun gevoelens niet zouden verliezen — tegen de prijs van zeven eenzame winters."
    },
    sapphire_memory: {
      id: "sapphire_memory",
      title: "De Saffieren Laag",
      category: "Geheim Bewijs",
      icon: "💎",
      text: "Met Isoldes Saffieren Sleutelzegel opende de diepste laag van het Register: het was Isolde zelf die huilend de lens brak op Sylva's smeekbede — en Bram ving haar op toen ze bijna bezweek. Ze beschermden elkaar met zwijgen."
    },
    gift_of_giving: {
      id: "gift_of_giving",
      title: "Het Zevende Licht",
      category: "Inzicht",
      icon: "🕯",
      text: "Ware overvloed wist het verlangen niet uit — ze geeft mensen de rust om vrijwillig voor elkaar te kiezen. Toen Bram samen met Lina de lens herstelde, deed hij dat niet uit plicht, maar uit liefde voor een levend dal."
    }
  },

  /* =========================================================================
     KOMPAS-ASSEN
     ========================================================================= */
  compassAxes: [
    {
      key: "restraint",
      label: "Fijngevoeligheid",
      desc: "Respect voor grenzen, subtiele aandacht en vertrouwen winnen zonder iets te forceren."
    },
    {
      key: "clarity",
      label: "Moed & Openheid",
      desc: "Geheimen benoemen, recht in iemands ogen kijken en de waarheid uit de schaduw halen."
    },
    {
      key: "care",
      label: "Warmte & Nabijheid",
      desc: "Oog voor wat mensen vandaag nodig hebben — troost, waardigheid en oprechte menselijke warmte."
    }
  ],

  /* =========================================================================
     SCÈNES (RONDE 2)
     ========================================================================= */
  scenes: {
    prologue_archive: {
      location: "archive",
      bg: "bg_archive",
      steps: [
        {
          speaker: null,
          cast: [],
          text: "Middernacht in Kamer 4B van het Stadsarchief. Novemberregen tekent trage, zilveren aders over het hoge spitsboograam terwijl de groene bureaulamp een eenzame cirkel warm licht over Lina's opgerolde landkaarten werpt."
        },
        {
          speaker: "lina",
          expression: "thoughtful",
          cast: [{ id: "lina", expression: "thoughtful", position: "center" }],
          text: "Zevenentwintig jaar oud, en mijn dagen bestaan uit het rechtzetten van grenslijnen voor mensen die nooit een voet buiten hun eigen straat zetten. Alsof de hele wereld al in vakjes is opgemeten..."
        },
        {
          speaker: null,
          cast: [{ id: "lina", expression: "thoughtful", position: "center" }],
          text: "Ze strijkt een losse kastanjebruine lok achter haar oor en schuift het zwaarste register terug op de bovenste plank. Diep achter het eikenhout klinkt een onmogelijke, zachte klik — als een horlogekastje dat na jaren openspringt."
        },
        {
          speaker: null,
          cast: [{ id: "lina", expression: "neutral", position: "center" }],
          text: "De achterwand wijkt een handbreedte open. Geen stof of kou stroomt naar binnen, maar een zijdezachte bries vol nat dennenmos, nachtjasmijn en het zachte gezang van een bergbeek."
        },
        {
          speaker: null,
          cast: [{ id: "lina", expression: "neutral", position: "center" }],
          giveItem: "compass_no_north",
          text: "Op de smalle drempel rust een koperen kompas zonder noordnaald, nog merkbaar warm alsof iemand het pas een tel geleden in haar handpalm hield. Onder de koperen ring schuilt een envelop van smaragdgroen fluweel."
        },
        {
          speaker: "lina",
          expression: "thoughtful",
          cast: [{ id: "lina", expression: "thoughtful", position: "center" }],
          giveItem: "velvet_letter",
          text: "'Voor Lina — omdat jij ziet wat op kaarten ontbreekt. Kom voor de zevende nacht bevriest. — S.' Mijn volledige voornaam, geschreven in vloeiende zilveren inkt... Wie aan de andere kant van deze kier kent mij?"
        },
        {
          speaker: null,
          cast: [{ id: "lina", expression: "determined", position: "center" }],
          text: "Buiten tegen het glas vertragen de regendruppels tot zwevende, zilveren parels. Het kompas klopt één keer warm tegen Lina's sleutelbeen — geen waarschuwing, maar een uitnodiging die haar hart sneller laat slaan."
        }
      ],
      choices: [
        {
          label: "Sluit je vingers vast om het warme kompas en stap recht het zeegroene licht in",
          tag: "Moed · Portaalfilm",
          compass: { clarity: 1 },
          cutscene: {
            file: "intro_portal.mp4",
            caption: "De regen verstilt, het eikenhout wijkt uiteen — en Aurelia ademt jouw naam..."
          },
          nextScene: "forest_arrival"
        },
        {
          label: "Berg de fluwelen brief dicht bij je hart op en betreed behoedzaam de drempel",
          tag: "Fijngevoelig · Portaalfilm",
          compass: { restraint: 1 },
          cutscene: {
            file: "intro_portal.mp4",
            caption: "Met de geur van jasmijn en maanlicht op je huid stap je over de verborgen grens..."
          },
          nextScene: "forest_arrival"
        }
      ]
    },

    /* -----------------------------------------------------------------------
       HET FLUISTERWOUD — SYLVA
       ----------------------------------------------------------------------- */
    forest_arrival: {
      location: "forest",
      bg: "bg_forest",
      steps: [
        {
          speaker: null,
          cast: [{ id: "lina", expression: "thoughtful", position: "left" }],
          text: "De muffe geur van oud papier verdampt in zuiver berglicht. Onder Lina's leren laarzen veert dik, fluweelzacht mos dat bij elke voetstap een zeegroene lichtkring uitzendt. Tussen hoge zilversparren zweven vuurvliegjes als losgeslagen sterren."
        },
        {
          speaker: "sylva",
          expression: "neutral",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "neutral", position: "right" }
          ],
          text: "Je hebt de brief bewaard. En je kijkt om je heen alsof je deze bomen wilt tekenen in plaats van ervoor weg te vluchten... Ik wist dat het kompas niet zou liegen, Lina Vermeer."
        },
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          text: "Uit de zilveren nevel treedt een vrouw van betoverende, tijdloze gratie. Golvend maanwit haar omlijst haar fijngevormde gezicht onder een krans van gloeiende mosbloesem; haar smaragdgroene jurk vangt het schijnsel alsof het woud zelf haar draagt."
        },
        {
          speaker: "sylva",
          expression: "warm",
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          addLore: "silent_frost",
          setFlag: "met_sylva",
          text: "Ik ben Sylva, wachter van Het Fluisterwoud. Vergeef me als ik iets te dichtbij sta — het is zeven lange winters geleden dat iemand het dal van Aurelia binnenstapte zonder oud verdriet in haar ogen."
        },
        {
          speaker: "lina",
          expression: "thoughtful",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "solemn", position: "right" }
          ],
          text: "Zeven winters... En op jouw envelop stond dat ik moest komen voor de zevende nacht bevriest. Waarom koos dat kompas juist mij?"
        },
        {
          speaker: "sylva",
          expression: "solemn",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "sylva", expression: "solemn", position: "right" }
          ],
          addLore: "sealed_spring",
          text: "Omdat een kaartmaakster weet dat een lijn pas klopt wanneer je ook de stilte ertussen hoort. Kijk omhoog naar de kammen: de Stille Rijp kruipt omlaag. Boven in De Werkplaats van Glas sluimert de Verzegelde Bron — genoeg warmte om het dal voor de ochtend te redden."
        },
        {
          speaker: "sylva",
          expression: "solemn",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "solemn", position: "right" }
          ],
          text: "Maar mijn oude betovering bindt mij aan dit woud. Ik kan de Bron niet openen zonder de mensen beneden in het dorp — en twee vrouwen die ik ooit het meest vertrouwde, spreken mijn naam alleen nog achter gesloten deuren uit."
        }
      ],
      choices: [
        {
          label: "\"Je vingers trillen een beetje, Sylva. Maak je je alleen zorgen om het dal — of ben je bang wat er gebeurt als jij weer naast hen staat?\"",
          tag: "✦ Nabijheid · Sylva",
          bond: { sylva: 2 },
          compass: { care: 1 },
          nextScene: "forest_sylva_close"
        },
        {
          label: "\"Vertel me eerlijk wie mij in het dorp zullen wantrouwen — en wat jij zeven jaar geleden hebt verzwegen.\"",
          tag: "Scherp & Direct",
          bond: { sylva: 1 },
          compass: { clarity: 1 },
          nextScene: "forest_sylva_honest"
        },
        {
          label: "\"Dan brengen we deze nacht weer lijn in Aurelia. Waar zet ik mijn eerste stap?\"",
          tag: "Vastberaden",
          bond: { sylva: 1 },
          compass: { restraint: 1 },
          nextScene: "forest_sylva_map"
        }
      ]
    },

    forest_sylva_close: {
      location: "forest",
      bg: "bg_forest",
      steps: [
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          text: "Sylva kijkt op, zichtbaar geraakt door de zachtheid in Lina's stem. Wanneer ze een lichtend medaillon overreikt, blijven haar koele, zijdezachte vingertoppen een halve hartslag langer tegen Lina's pols rusten — een lichte tinteling van boswarmte blijft achter."
        },
        {
          speaker: "sylva",
          expression: "warm",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          giveItem: "moss_seal",
          text: "Niemand vraagt een wachter ooit hoe koud ze het zelf heeft. Neem dit Lichtmos-zegel, Lina. Bezoek De Gouden Lantaarn — daar ontmoet je Mireille, Isolde en Bram. En als het licht daarbinnen je even te fel wordt... je weet onder welke bomen je mij vindt."
        }
      ],
      choices: [{ label: "Open de Reiskaart en verken Aurelia", tag: "Reizen", openMap: true }]
    },

    forest_sylva_honest: {
      location: "forest",
      bg: "bg_forest",
      steps: [
        {
          speaker: "sylva",
          expression: "solemn",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "sylva", expression: "solemn", position: "right" }
          ],
          giveItem: "moss_seal",
          text: "Je spaart me niet — en misschien had ik precies dat nodig. In De Gouden Lantaarn vind je Mireille, die elk geheim weglacht met een blik waar menig hart van overslaat, en Isolde van de Dalraad, die haar verdriet achter marmeren kalmte verbergt."
        },
        {
          speaker: "sylva",
          expression: "neutral",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "neutral", position: "right" }
          ],
          text: "En zoek Bram op bij de haard. Waar iedereen praat over schuld, luistert hij naar het materiaal zelf. Draag dit Lichtmos-zegel naar De Werkplaats van Glas wanneer je klaar bent om te zien wat ik niet hardop kon zeggen."
        }
      ],
      choices: [{ label: "Open de Reiskaart", tag: "Reizen", openMap: true }]
    },

    forest_sylva_map: {
      location: "forest",
      bg: "bg_forest",
      steps: [
        {
          speaker: "sylva",
          expression: "warm",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          giveItem: "moss_seal",
          text: "Een kaartmaakster met vuur in haar ogen en kalmte in haar handen... Aurelia heeft meer geluk verdiend dan ik durfde hopen. Begin beneden in De Gouden Lantaarn en neem dit Lichtmos-zegel mee naar De Werkplaats van Glas op de klif."
        }
      ],
      choices: [{ label: "Open de Reiskaart", tag: "Reizen", openMap: true }]
    },

    forest_after_ruins: {
      location: "forest",
      bg: "bg_forest",
      steps: [
        {
          speaker: "sylva",
          expression: "solemn",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "solemn", position: "right" }
          ],
          setFlag: "sylva_after_ruins",
          text: "Je hebt in Het Glazen Register gekeken... Ik voelde de oude, zilveren trilling door de boomwortels tot tegen mijn enkels opschieten. Dan weet je nu wat ik zeven winters heb verborgen."
        },
        {
          speaker: "lina",
          expression: "determined",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "sylva", expression: "solemn", position: "right" }
          ],
          text: "Je hebt de helft van de ontwrichte Bron in je eigen betovering gevangen, zodat Mireille en Isolde hun gevoelens niet zouden verliezen. En al die tijd liet je hen denken dat jij kil geworden was."
        },
        {
          speaker: "lina",
          expression: "thoughtful",
          condition: (s) => Boolean(s.flags.saw_sapphire_layer),
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "solemn", position: "right" }
          ],
          text: "En ik zag ook de saffieren laag, Sylva. Ik zag hoe Isolde de lens brak omdat jij haar smeekte — en hoe jullie sindsdien allebei dachten dat alleen zwijgen de ander kon sparen."
        },
        {
          speaker: "sylva",
          expression: "warm",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          bond: { sylva: 1 },
          text: "Als ze de waarheid hadden gekend, hadden ze gevochten om mijn plaats in te nemen. Maar jij kijkt dwars door ieders harnas heen, Lina — met zo'n zachte kracht dat zelfs ik niet meer wil vluchten. Ontmoet me op De Sterrenbrug zodra de dageraad gloort."
        }
      ],
      choices: [{ label: "Open de Reiskaart", tag: "Reizen", openMap: true }]
    },

    forest_revisit: {
      location: "forest",
      bg: "bg_forest",
      steps: [
        {
          speaker: "sylva",
          expression: "warm",
          condition: (s) => Boolean(s.flags.conservatory_sylva),
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          text: "De geur van blauweregen uit De Maanserres hangt nog zacht om je mantel, Lina. Sinds ons moment aan de vijver lijkt zelfs het maanlicht hier warmer."
        },
        {
          speaker: "sylva",
          expression: "warm",
          condition: (s) => !s.flags.conservatory_sylva,
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          text: "Even ontsnappen aan het geroezemoes van het dal? Blijf gerust een ademhaling in het maanlicht staan, Lina. Jouw aanwezigheid maakt een wacht van zeven jaar ineens draaglijk."
        }
      ],
      choices: [{ label: "Terug naar de Reiskaart", tag: "Reizen", openMap: true }]
    },

    /* -----------------------------------------------------------------------
       DE GOUDEN LANTAARN — MIREILLE, ISOLDE & BRAM
       ----------------------------------------------------------------------- */
    tavern_arrival: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: null,
          cast: [{ id: "lina", expression: "neutral", position: "left" }],
          setFlag: "visited_tavern",
          text: "Zodra de zware eikenhouten deur openzwaait, omhelst een weelderige golf van warme honingwijn, kaneel en knetterend haardvuur Lina. Onder tientallen hangende filigraanlantaarns glanst De Gouden Lantaarn als een betoverde schuilplaats tegen de oprukkende rijp."
        },
        {
          speaker: "mireille",
          expression: "teasing",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "teasing", position: "right" }
          ],
          text: "Wel, wel... een vreemdelinge met maanlicht op haar wangen en een kompas dat zachter gloeit dan mijn beste vlierbloesemwijn. Kom gauw uit de tocht, schat — het eerste glas is van het huis."
        },
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "warm", position: "right" }
          ],
          text: "Mireille leunt met natuurlijke, betoverende losheid over de gepolijste toog; haar donkere krullen vangen de gloed van het vuur. In een kaarsverlichte hoeknis buigt een vorstelijke blonde vrouw in nachtblauw fluweel zich over perkament, terwijl bij de haard een breed gebouwde man met kalme, zekere handen koperdraad bewerkt."
        }
      ],
      nextScene: "tavern_hub"
    },

    tavern_hub: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "lina",
          expression: "thoughtful",
          cast: [{ id: "lina", expression: "thoughtful", position: "center" }],
          text: "Gouden vonken dansen in de schouw en zacht gelach vult de fluwelen nissen. Bij wie schuif ik aan?"
        }
      ],
      choices: [
        {
          label: "Leun aan de toog bij Mireille en proef haar warme kruidenwijn",
          tag: "✦ Mireille",
          condition: (s) => !s.flags.talked_mireille,
          nextScene: "tavern_mireille_intro"
        },
        {
          label: "Klets opnieuw met Mireille aan de toog",
          condition: (s) => Boolean(s.flags.talked_mireille),
          nextScene: "tavern_mireille_followup"
        },
        {
          label: "Schuif aan bij Isolde in de kaarsverlichte hoeknis",
          tag: "✦ Isolde",
          condition: (s) => !s.flags.talked_isolde,
          nextScene: "tavern_isolde_intro"
        },
        {
          label: "Spreek opnieuw met Isolde over de Raad en het dal",
          condition: (s) => Boolean(s.flags.talked_isolde),
          nextScene: "tavern_isolde_followup"
        },
        {
          label: "Ga naast Bram bij het haardvuur zitten",
          tag: "✦ Bram",
          condition: (s) => !s.flags.talked_bram,
          nextScene: "tavern_bram_intro"
        },
        {
          label: "Laat Bram de Gebarsten Kristallens uit de ruïne herstellen",
          tag: "Voorwerp · Vakwerk",
          condition: (s) => Boolean(s.flags.talked_bram && s.items.includes("broken_lantern_lens") && !s.flags.bram_helped),
          nextScene: "tavern_bram_repair"
        },
        {
          label: "Praat opnieuw met Bram bij het vuur",
          condition: (s) => Boolean(s.flags.talked_bram && (!s.items.includes("broken_lantern_lens") || s.flags.bram_helped)),
          nextScene: "tavern_bram_followup"
        },
        {
          label: "Verlaat De Gouden Lantaarn en open de Reiskaart",
          tag: "Reizen",
          openMap: true
        }
      ]
    },

    tavern_mireille_intro: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "mireille",
          expression: "warm",
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "mireille", expression: "warm", position: "right" }
          ],
          setFlag: "talked_mireille",
          addLore: "moon_conservatory",
          text: "Mireille. Waardin, stoker van het laatste vuur en officieus geheugen van dit dal. En jij bent de vrouw waar Sylva na zeven jaar haar nevel voor doorbrak — dat verraadt dat gloeiende moszegel aan je riem wel."
        },
        {
          speaker: "mireille",
          expression: "teasing",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "teasing", position: "right" }
          ],
          text: "Schuif nog een tikje dichterbij, dan hoef ik niet over het geknetter heen te fluisteren. Je kijkt me aan met zulke serieuze ogen — zonde toch, om zo'n zeldzame, prachtige avond alleen aan oude stenen te verspillen?"
        },
        {
          speaker: "lina",
          expression: "thoughtful",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "vulnerable", position: "right" }
          ],
          addLore: "three_keepers",
          text: "Je houdt deze haard elke avond hoog voor meer dan alleen je gasten, hè Mireille? Ik zag je blik toen je net langs Isolde's tafel liep."
        },
        {
          speaker: "mireille",
          expression: "vulnerable",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "vulnerable", position: "right" }
          ],
          text: "Scherpe ogen, kaartmaakster. Ooit waren Sylva, Isolde en ik onafscheidelijk. Na sluitingstijd slopen we weg naar De Maanserres achter de heuvel — een glazen tuin waar het water warm dampt onder de blauweregen. Tot de Nacht van het Stille Glas ons elk achter een ander masker dreef."
        }
      ],
      choices: [
        {
          label: "\"Met gezelschap zoals jij maak ik heel graag een omweg van mijn kaart, Mireille.\"",
          tag: "✦ Speels · Mireille",
          bond: { mireille: 2 },
          compass: { care: 1 },
          giveItem: "mireille_comb",
          nextScene: "tavern_mireille_flirt"
        },
        {
          label: "\"Laat ik je de fluwelen brief van Sylva tonen — herken je haar haast in dit handschrift?\"",
          tag: "Brief tonen · Waarheid",
          bond: { mireille: 1 },
          compass: { clarity: 1 },
          nextScene: "tavern_mireille_truth"
        }
      ]
    },

    tavern_mireille_flirt: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "mireille",
          expression: "teasing",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "teasing", position: "right" }
          ],
          text: "Oho — ze kijkt mij nog recht in de ogen ook! Pas maar op, Lina Vermeer, straks vergeet ik mijn gasten en schenk ik de hele avond alleen voor jou bij."
        },
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "mireille", expression: "warm", position: "right" }
          ],
          text: "Met een sierlijke beweging trekt Mireille een gouden haarkam met gegraveerde bloesem uit haar krullen en sluit Lina's warme vingers eromheen. De geur van vanille, wijn en bloesem blijft om hen heen hangen."
        },
        {
          speaker: "mireille",
          expression: "warm",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "warm", position: "right" }
          ],
          text: "Een onderpand dat je straks nog bij me terugkomt — of me een teken geeft bij De Maanserres. En als je boven in de ruïne een gebarsten lens vindt: laat niemand behalve Bram haar aanraken."
        }
      ],
      nextScene: "tavern_hub"
    },

    tavern_mireille_truth: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "mireille",
          expression: "vulnerable",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "mireille", expression: "vulnerable", position: "right" }
          ],
          text: "Haar zilveren inkt... Kijk naar de laatste krul van de S — dat deed ze alleen als haar handen koud waren van inspanning. Sylva schrijft geen noodkreten voor zichzelf, Lina. Ze doet het omdat de rijp echt doorbreekt."
        },
        {
          speaker: "mireille",
          expression: "warm",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "warm", position: "right" }
          ],
          text: "Luister goed: de lens van de Bron is die nacht niet vanzelf gesprongen. Iemand brak haar doelbewust — en Bram weet als enige nog hoe het koper en glas in elkaar grepen. Ik heb De Maanserres op je kaart gezet, voor als je straks rust nodig hebt."
        }
      ],
      nextScene: "tavern_hub"
    },

    tavern_mireille_followup: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "mireille",
          expression: "teasing",
          condition: (s) => Boolean(s.flags.conservatory_mireille),
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "teasing", position: "right" }
          ],
          text: "Kijk haar nou glimlachen... Ik zweer dat de kaarsen in deze herberg feller branden sinds ons moment onder de blauweregen, Lina."
        },
        {
          speaker: "mireille",
          expression: "warm",
          condition: (s) => !s.flags.conservatory_mireille,
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "mireille", expression: "warm", position: "right" }
          ],
          text: "Nog een slokje warme honingwijn voor je de kou weer in gaat? De Maanserres wachten achter de heuvel — daar vallen zelfs de strengste maskers vanzelf af."
        }
      ],
      nextScene: "tavern_hub"
    },

    tavern_isolde_intro: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "isolde",
          expression: "composed",
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "isolde", expression: "composed", position: "right" }
          ],
          setFlag: "talked_isolde",
          addLore: "night_of_still_glass",
          text: "Ga zitten, juffrouw Vermeer. Ja, ik ken uw naam al — een vreemdelinge met het kompas van het dal blijft hier geen tien minuten onopgemerkt. Ik ben Isolde van Aurelia, bewaarster van de Dalraad."
        },
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "isolde", expression: "composed", position: "right" }
          ],
          text: "In het dansende kaarslicht oogt Isolde als een vorstin uit een vergeten schilderij: een vlechtkroon van bleek goud, nachtblauw fluweel en saffierblauwe ogen die tegelijk afstand afdwingen en een vreemde, magnetische aantrekkingskracht bezitten."
        },
        {
          speaker: "isolde",
          expression: "softened",
          condition: (s) => s.items.includes("mireille_comb"),
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "En u draagt Mireilles gouden bloesemkam al in uw tas? Zij geeft dat ding niet lichtvaardig weg... Kennelijk bezit u een talent om harten sneller te winnen dan de Dalraad kan bijhouden."
        },
        {
          speaker: "isolde",
          expression: "intense",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "isolde", expression: "intense", position: "right" }
          ],
          text: "Sylva heeft u vast verteld dat ik de Bron uit kille voorzichtigheid gesloten houd. Dan heeft ze vergeten hoe het voelde toen de Bron zeven jaar geleden op hol sloeg: het licht nam niet alleen honger en kou weg, maar ook gemis, begeerte en tranen. Mijn eigen zus keek mij aan met een volmaakte, lege porseleinen glimlach — en wist niet meer waarom ze van mij hield."
        }
      ],
      choices: [
        {
          label: "\"U draagt dat verdriet al zeven jaar in uw eentje, Isolde. Wanneer heeft iemand u voor het laatst gevraagd hoe zwaar die kroon weegt?\"",
          tag: "✦ Ontwapenend · Isolde",
          bond: { isolde: 2 },
          compass: { care: 1, restraint: 1 },
          giveItem: "isolde_seal",
          nextScene: "tavern_isolde_soft"
        },
        {
          label: "\"Toch bevriest het dal voor de dageraad als niemand handelt. Wat houdt u tegen om Sylva eindelijk recht aan te kijken?\"",
          tag: "Recht door zee",
          bond: { isolde: 1 },
          compass: { clarity: 1 },
          giveItem: "isolde_seal",
          nextScene: "tavern_isolde_direct"
        }
      ]
    },

    tavern_isolde_soft: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Even houdt Isolde haar adem in. Haar slanke hand blijft stil boven het perkament hangen, en voor een fractie van een seconde glanst er onder haar koninklijke kalmte een kwetsbare, stralende warmte."
        },
        {
          speaker: "isolde",
          expression: "softened",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "...U bent gevaarlijk ontwapenend, Lina Vermeer. Niemand in dit hele dal durft zo zacht tegen mij te spreken zonder iets terug te eisen."
        },
        {
          speaker: "isolde",
          expression: "softened",
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Neem mijn Saffieren Sleutelzegel. Houd het boven Het Glazen Register in de ruïne — dan toont het kristal u ook de verborgen laag die de Raad nooit mocht zien. En als u straks stilte zoekt in De Maanserres... misschien leg ik mijn pen daar even voor u neer."
        }
      ],
      nextScene: "tavern_hub"
    },

    tavern_isolde_direct: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "isolde",
          expression: "intense",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "isolde", expression: "intense", position: "right" }
          ],
          text: "Omdat ik weet dat één blik van haar genoeg is om mijn schuldgevoel weer open te rijten. Hier — neem mijn Saffieren Sleutelzegel. Ga naar De Werkplaats van Glas en bekijk de diepste laag van het Register met eigen ogen. Dan spreken we verder."
        }
      ],
      nextScene: "tavern_hub"
    },

    tavern_isolde_followup: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "isolde",
          expression: "softened",
          condition: (s) => Boolean(s.flags.conservatory_isolde),
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Je mag me nu wel gewoon Isolde noemen, Lina — zonder 'juffrouw' of titels. Sinds De Maanserres lijken mijn dossiers verrassend minder belangrijk."
        },
        {
          speaker: "isolde",
          expression: "softened",
          condition: (s) => !s.flags.conservatory_isolde,
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Mijn Saffieren Sleutelzegel opent het diepste geheugen van Het Glazen Register, Lina. Zodra u hebt gezien wat daar bewaard bleef, sta ik naast u — dat heeft mijn woord."
        }
      ],
      nextScene: "tavern_hub"
    },

    /* -----------------------------------------------------------------------
       NIEUW IN RONDE 2: HERBERG-CONFRONTATIE (MIREILLE, ISOLDE & BRAM)
       ----------------------------------------------------------------------- */
    tavern_spark: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: null,
          cast: [
            { id: "mireille", expression: "teasing", position: "left" },
            { id: "isolde", expression: "composed", position: "right" }
          ],
          setFlag: "tavern_spark_seen",
          text: "Wanneer Lina terugkeert naar het midden van de gelagkamer, verstilt het geroezemoes rond de toog. Isolde staat kaarsrecht met een lege theekop in haar hand — precies tegenover Mireille, wier glimlach voor het eerst een scherpe rand heeft."
        },
        {
          speaker: "mireille",
          expression: "teasing",
          cast: [
            { id: "mireille", expression: "teasing", position: "left" },
            { id: "isolde", expression: "composed", position: "right" }
          ],
          text: "Kijk eens aan, Hare Hoogheid van de Dalraad waagt zich uit haar hoeknis. Heb je onze gast al gewaarschuwd dat warmte gevaarlijk is, Isolde — of ben je bang dat ze ook door jouw muren heen prikt?"
        },
        {
          speaker: "isolde",
          expression: "intense",
          cast: [
            { id: "mireille", expression: "vulnerable", position: "left" },
            { id: "isolde", expression: "intense", position: "right" }
          ],
          text: "Het is gemakkelijk grappen te maken achter een warme toog, Mireille. Maar toen het kristal zeven jaar geleden zong, moest ík toekijken hoe mensen vergaten van wie ze hielden. Ik bescherm dit dal — ook al kost het me jouw vriendschap."
        },
        {
          speaker: "bram",
          expression: "calm",
          cast: [
            { id: "mireille", expression: "vulnerable", position: "left" },
            { id: "bram", expression: "calm", position: "center" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Rustig, dames. Jullie praten allebei alsof de ander niets verloren heeft die nacht. Kijk naar het raam — de vorst staat al in sterren op het glas. Lina staat tussen jullie in met een helderder blik dan wij alle drie samen."
        }
      ],
      choices: [
        {
          label: "\"Jullie missen elkaar nog steeds — en jullie zijn allebei doodsbang om het als eerste toe te geven.\"",
          tag: "✦ Bemiddelen · Warmte",
          bond: { mireille: 1, isolde: 1 },
          compass: { care: 2 },
          nextScene: "tavern_spark_warm"
        },
        {
          label: "\"Zeven jaar zwijgen heeft niemand beschermd. Geef me tot de dageraad om de volle waarheid uit de ruïne te halen.\"",
          tag: "Moed & Helderheid",
          bond: { isolde: 1, bram: 1 },
          compass: { clarity: 2 },
          nextScene: "tavern_spark_bold"
        }
      ]
    },

    tavern_spark_warm: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "mireille",
          expression: "vulnerable",
          cast: [
            { id: "mireille", expression: "vulnerable", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "...O hemel, ze heeft gelijk ook. Ik schenk elke avond jouw lievelingsthee met kamille en sinaasappelschil, Isolde, gewoon omdat ik hoop dat je ooit weer aan de toog komt zitten."
        },
        {
          speaker: "isolde",
          expression: "softened",
          cast: [
            { id: "mireille", expression: "warm", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "En ik kom elke avond naar deze herberg omdat mijn eigen zaal te stil is geworden. Dank je, Lina... Ik denk niet dat één van ons die zin zonder jou had uitgesproken."
        }
      ],
      nextScene: "tavern_hub"
    },

    tavern_spark_bold: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "isolde",
          expression: "composed",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "isolde", expression: "composed", position: "center" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Een belofte op de dageraad. Goed dan, Lina Vermeer — breng het hele verhaal terug van de klif, zonder nog één geheim tussen ons."
        },
        {
          speaker: "bram",
          expression: "warm",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Goed gesproken, Lina. En onthoud: als de ruïne iets breekt of openlegt, staan mijn werkbank en mijn schouders hier klaar."
        }
      ],
      nextScene: "tavern_hub"
    },

    tavern_bram_intro: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "bram", expression: "calm", position: "right" }
          ],
          setFlag: "talked_bram",
          addLore: "bram_anchor",
          text: "Bij de stenen schouw zit een knappe man van midden dertig met dik kastanjebruin haar, een korte verzorgde baard en diepe, vriendelijke hazelnootbruine ogen. Zodra Lina naast hem plaatsneemt, zakt de spanning uit haar schouders vanzelf weg."
        },
        {
          speaker: "bram",
          expression: "calm",
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "bram", expression: "calm", position: "right" }
          ],
          text: "Adem even uit, Lina. Je hoeft tegenover mij geen rol te spelen en geen partij te kiezen. Ik ben Bram — glassmid, lantaarnmaker en de man die de kieren in Aurelia dichthoudt wanneer de winter vroeg komt."
        },
        {
          speaker: "bram",
          expression: "warm",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "De werkplaats boven op de klif was ooit van mijn leermeester. Ik hielp de grote kristallens slijpen — en ik was erbij in de Nacht van het Stille Glas. Drie buitengewone vrouwen dachten toen dat ze elkaar alleen konden redden door ieder hun eigen verdriet te dragen."
        }
      ],
      choices: [
        {
          label: "\"Bij jou voelt deze hele nacht ineens een stuk lichter, Bram. Wat zagen jouw ogen precies toen de lens brak?\"",
          tag: "✦ Vertrouwen · Bram",
          bond: { bram: 2 },
          compass: { care: 1 },
          nextScene: "tavern_bram_story"
        },
        {
          label: "\"Als ik de gebarsten lens in de ruïne terugvind, kun jij haar dan weer heel maken?\"",
          tag: "Ambacht",
          bond: { bram: 1 },
          compass: { clarity: 1 },
          nextScene: "tavern_bram_craft"
        }
      ]
    },

    tavern_bram_story: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "bram",
          expression: "warm",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Dat doet me goed om te horen. Ik zag geen verraad die nacht, Lina — ik zag zuivere liefde die te bang was om hulp te vragen. Sylva nam de last op zich, Isolde deed wat niemand anders durfde, en Mireille hield het dorp daarna met haar eigen vuur op de been."
        },
        {
          speaker: "bram",
          expression: "warm",
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Als je boven in De Werkplaats van Glas de gebarsten lens vindt, breng haar dan bij mij. Mijn handen kennen nog elke millimeter van dat glas — en voor jou maak ik haar graag weer als nieuw."
        }
      ],
      nextScene: "tavern_hub"
    },

    tavern_bram_craft: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "bram",
          expression: "calm",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "bram", expression: "calm", position: "right" }
          ],
          text: "Zolang de koperen ring heel is, kan ik de breuk met zuiver goudgieten kalmeren. Geen trucjes, geen dwang — gewoon geduld, warmte en vaste handen. Breng haar maar langs zodra je haar vindt, Lina."
        }
      ],
      nextScene: "tavern_hub"
    },

    tavern_bram_repair: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "lina",
          expression: "determined",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "bram", expression: "calm", position: "right" }
          ],
          text: "Ik vond haar op de kristallen treden, Bram. En op de koperen rand zag ik jouw meesterteken staan."
        },
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Bram glimlacht stil en spreidt een leren doek uit bij het haardvuur. Zijn grote, krachtige handen behandelen het ragfijne glas met ontroerende tederheid. Hij vraagt Lina om de koperen vatting stil te houden; even rusten zijn warme vingers geruststellend over de hare terwijl de gouden scharnierpin klikt."
        },
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Wanneer Bram de herstelde lens tegen de vlammen houdt, gloeit de breuklijn op als vloeibaar goud — geen litteken, maar een adertje van warm licht dat de hele kamer even zachter maakt."
        },
        {
          speaker: "bram",
          expression: "warm",
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          setFlag: "bram_helped",
          addLore: "gift_of_giving",
          bond: { bram: 2 },
          compass: { care: 2 },
          text: "Kijk eens wat we samen hebben gemaakt, Lina. Zuiver licht dat niets wegpoetst, maar alleen verwarmt. Ik neem haar straks persoonlijk mee naar De Sterrenbrug — jij draagt deze nacht niet meer alleen."
        }
      ],
      nextScene: "tavern_hub"
    },

    tavern_bram_followup: {
      location: "tavern",
      bg: "bg_tavern",
      steps: [
        {
          speaker: "bram",
          expression: "warm",
          condition: (s) => Boolean(s.flags.conservatory_bram),
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Koffiebonen staan al gemalen voor na de dageraad, Lina. Tot die tijd houd ik het vuur voor je aan — ga maar rustig je weg."
        },
        {
          speaker: "bram",
          expression: "warm",
          condition: (s) => !s.flags.conservatory_bram,
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Haast je niet, Lina. Goed glas barst als je het te snel verhit — en mensen ook. Mijn stoel bij het vuur blijft vrij wanneer je een kalm anker nodig hebt."
        }
      ],
      nextScene: "tavern_hub"
    },

    /* -----------------------------------------------------------------------
       DE MAANSERRES — VERTROUWELIJKE ONTMOETING MET INTERACTIEVE KEUZES
       ----------------------------------------------------------------------- */
    conservatory_entry: {
      location: "conservatory",
      bg: "bg_conservatory",
      steps: [
        {
          speaker: null,
          cast: [{ id: "lina", expression: "thoughtful", position: "center" }],
          setFlag: "conservatory_visited",
          text: "Achter een verborgen smeedijzeren boogpoort opent De Maanserres zich als een vergeten droom: een hoge glazen koepel onder een fluwelen sterrenhemel. Geurende trossen blauweregen en witte nachtjasmijn hangen over een warm dampende spiegelvijver vol drijvende kaarsjes."
        },
        {
          speaker: "lina",
          expression: "thoughtful",
          cast: [{ id: "lina", expression: "thoughtful", position: "center" }],
          text: "Zijdezachte nevel stijgt van het water en omhult de stenen rand met een bijna tastbare intimiteit. Hier buiten het zicht van de wereld mag het hart even spreken... Aan wie stuur ik een stil teken met het licht van mijn kompas?"
        }
      ],
      choices: [
        {
          label: "Roep Sylva — voor een betoverend, stil moment onder het maanlicht",
          tag: "✦ Privémoment · Sylva",
          bond: { sylva: 1 },
          setFlag: "conservatory_sylva",
          nextScene: "conservatory_sylva"
        },
        {
          label: "Nodig Mireille uit — weg van de drukke herberg, tussen de drijvende kaarsjes",
          tag: "✦ Privémoment · Mireille",
          bond: { mireille: 1 },
          setFlag: "conservatory_mireille",
          nextScene: "conservatory_mireille"
        },
        {
          label: "Vraag Isolde om haar papieren neer te leggen en hier eindelijk adem te halen",
          tag: "✦ Privémoment · Isolde",
          bond: { isolde: 1 },
          setFlag: "conservatory_isolde",
          nextScene: "conservatory_isolde"
        },
        {
          label: "Deel de warme stilte met Bram aan de rand van de spiegelvijver",
          tag: "✦ Privémoment · Bram",
          bond: { bram: 1 },
          setFlag: "conservatory_bram",
          nextScene: "conservatory_bram"
        }
      ]
    },

    conservatory_sylva: {
      location: "conservatory",
      bg: "bg_conservatory",
      steps: [
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          text: "Zacht als vallende bloesem verschijnt Sylva tussen de lantaarns. De warme damp van het water kleurt haar wangen zachtroze en laat haar zilveren lokken glanzen als vloeibaar maanlicht langs haar schouders."
        },
        {
          speaker: "sylva",
          expression: "warm",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          text: "Zeven jaar lang durfde ik deze drempel niet over... en toch lok je me terug met één warme gedachte. Kom naast me aan de spiegelvijver staan, Lina."
        },
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          text: "Haar schouder raakt heel licht die van Lina terwijl ze samen naar de weerspiegeling van de sterren kijken. Wanneer Sylva haar hoofd draait, is haar blik zo dichtbij, warm en ontwapenend dat Lina haar adem even inhoudt."
        },
        {
          speaker: "sylva",
          expression: "solemn",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "solemn", position: "right" }
          ],
          text: "Als de Bron morgen weer vrij stroomt, verbreekt mijn betovering met het woud. Dan ben ik niet langer een mythe tussen de bomen, maar gewoon een vrouw die opnieuw moet leren leven. Zeg me eerlijk, Lina... zou je me dan nog steeds willen kennen?"
        }
      ],
      choices: [
        {
          label: "Leg je hand zacht over de hare op de stenen rand: \"Ik wil juist de vrouw achter de wachter leren kennen, Sylva.\"",
          tag: "✦ Hartverwarmend · +Band",
          bond: { sylva: 2 },
          compass: { care: 1 },
          nextScene: "conservatory_sylva_end"
        },
        {
          label: "Glimlach en hef het kompas op: \"Dan tekenen we samen jouw allereerste vrije kaart — waar je ook heen wilt.\"",
          tag: "✦ Belofte · +Band",
          bond: { sylva: 1 },
          compass: { clarity: 1 },
          nextScene: "conservatory_sylva_end"
        }
      ]
    },

    conservatory_sylva_end: {
      location: "conservatory",
      bg: "bg_conservatory",
      steps: [
        {
          speaker: "sylva",
          expression: "warm",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          text: "Voor het eerst in een eeuwigheid ben ik niet bang voor de ochtend, Lina. Omdat ik weet wie er naast me staat als de mist optrekt."
        }
      ],
      choices: [{ label: "Koester dit moment en open de Reiskaart", tag: "Reizen", openMap: true }]
    },

    conservatory_mireille: {
      location: "conservatory",
      bg: "bg_conservatory",
      steps: [
        {
          speaker: "mireille",
          expression: "teasing",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "teasing", position: "right" }
          ],
          text: "Kijk jou nou eens... Je weet akelig precies hoe je een vrouw uit haar herberg lokt. Drijvende kaarsjes, warme nevel, geurende blauweregen — probeer je mijn hart te stelen, kaartmaakster?"
        },
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "warm", position: "right" }
          ],
          text: "Mireille stapt zacht dichterbij, zo dicht dat Lina de warme geur van kruidnagel, honing en nachtjasmijn ruikt. Speels strijken haar vingers langs de koperen ketting van Lina's kompas — en blijven een tedere seconde tegen haar sleutelbeen rusten."
        },
        {
          speaker: "mireille",
          expression: "vulnerable",
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "mireille", expression: "vulnerable", position: "right" }
          ],
          text: "In De Gouden Lantaarn ben ik altijd de vrolijke vrouw die ieders avond redt. Maar wanneer jij naar me kijkt, voel ik me voor het eerst gezien in plaats van nodig. Als we deze nacht overleven, Lina... dooft dit vuurtje tussen ons morgen toch niet meteen weer uit?"
        }
      ],
      choices: [
        {
          label: "Neem haar warme hand en trek haar een halve pas dichterbij: \"Bij jou heb ik voor het eerst het gevoel dat ik niet meer weg wil, Mireille.\"",
          tag: "✦ Betoverend · +Band",
          bond: { mireille: 2 },
          compass: { care: 1 },
          nextScene: "conservatory_mireille_end"
        },
        {
          label: "Raak zacht haar wang aan: \"Je hoeft bij mij nooit sterk te spelen. Morgenochtend schenk ík voor jou.\"",
          tag: "✦ Teder · +Band",
          bond: { mireille: 1 },
          compass: { restraint: 1 },
          nextScene: "conservatory_mireille_end"
        }
      ]
    },

    conservatory_mireille_end: {
      location: "conservatory",
      bg: "bg_conservatory",
      steps: [
        {
          speaker: "mireille",
          expression: "warm",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "warm", position: "right" }
          ],
          text: "Ha... je laat zelfs mij even blozen, Lina Vermeer. Houd die belofte goed vast — ik vergeet nooit een uitnodiging die zo oprecht klinkt."
        }
      ],
      choices: [{ label: "Glimlach warm naar Mireille en open de Reiskaart", tag: "Reizen", openMap: true }]
    },

    conservatory_isolde: {
      location: "conservatory",
      bg: "bg_conservatory",
      steps: [
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Isolde betreedt de kristallen koepel zonder haar zware dossiers of mantelspeld. In het zachte schijnsel van de spiegelvijver lijken de strenge lijnen rond haar schouders eindelijk op te lossen; één gouden lok valt los langs haar kaaklijn."
        },
        {
          speaker: "isolde",
          expression: "softened",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Ik was bijna vergeten hoe verleidelijk rust kan zijn wanneer je haar met de juiste persoon deelt. Je hebt een zeldzame gave, Lina — bij jou vergeet ik om op mijn hoede te zijn."
        },
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Zacht legt Isolde haar hand op de warme stenen rand, precies naast die van Lina, zodat hun vingertoppen elkaar net raken. Haar saffierblauwe ogen glinsteren met een ingehouden, diep oprechte gloed."
        }
      ],
      choices: [
        {
          label: "Strengel je vingers rustig om de hare: \"Hier ben je geen bewaarster van een raad, Isolde — alleen jij.\"",
          tag: "✦ Intiem & Kalm · +Band",
          bond: { isolde: 2 },
          compass: { restraint: 1, care: 1 },
          nextScene: "conservatory_isolde_end"
        },
        {
          label: "Kijk haar open aan: \"Jouw voorzichtigheid kwam uit liefde. Morgen staan jullie alle drie weer naast elkaar.\"",
          tag: "✦ Vertrouwen · +Band",
          bond: { isolde: 1 },
          compass: { clarity: 1 },
          nextScene: "conservatory_isolde_end"
        }
      ]
    },

    conservatory_isolde_end: {
      location: "conservatory",
      bg: "bg_conservatory",
      steps: [
        {
          speaker: "isolde",
          expression: "softened",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Dank je, Lina... Als ik straks op De Sterrenbrug eindelijk mijn muur laat zakken, is dat omdat jij me eraan herinnerde hoe mooi het voelt om weer mens te zijn."
        }
      ],
      choices: [{ label: "Open de Reiskaart", tag: "Reizen", openMap: true }]
    },

    conservatory_bram: {
      location: "conservatory",
      bg: "bg_conservatory",
      steps: [
        {
          speaker: "bram",
          expression: "warm",
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Ik vermoedde al dat je deze tuin zou vinden. De meeste mensen rennen van zorg naar zorg en vergeten even te ademen — maar jij ziet ook de schoonheid die we proberen te redden."
        },
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Bram leunt ontspannen naast Lina tegen de bemoste stenen bank. Zijn kalme ademhaling, warme glimlach en rustige, sterke aanwezigheid vullen de hele glazen koepel met een gevoel van onwankelbare veiligheid."
        },
        {
          speaker: "bram",
          expression: "warm",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Weet je waarom ik nooit uit Aurelia ben weggegaan, Lina? Omdat je pas echt vrij bent wanneer je weet bij wie je mag thuiskomen. Wat er boven in de ruïne ook ligt te wachten — jij hoeft niets alleen te tillen."
        }
      ],
      choices: [
        {
          label: "Leun even zacht tegen zijn schouder: \"Met jou in de buurt durf ik deze hele nacht aan, Bram.\"",
          tag: "✦ Warmte & Anker · +Band",
          bond: { bram: 2 },
          compass: { care: 1 },
          nextScene: "conservatory_bram_end"
        },
        {
          label: "Glimlach oprecht: \"En ik houd je aan die beste koffie van het dal zodra de zon opkomt.\"",
          tag: "✦ Vertrouwd · +Band",
          bond: { bram: 1 },
          compass: { restraint: 1 },
          nextScene: "conservatory_bram_end"
        }
      ]
    },

    conservatory_bram_end: {
      location: "conservatory",
      bg: "bg_conservatory",
      steps: [
        {
          speaker: "bram",
          expression: "warm",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Afgesproken, Lina. Rustige handen, helder hart — we brengen deze dageraad samen thuis."
        }
      ],
      choices: [{ label: "Open de Reiskaart", tag: "Reizen", openMap: true }]
    },

    conservatory_revisit: {
      location: "conservatory",
      bg: "bg_conservatory",
      steps: [
        {
          speaker: null,
          condition: (s) => Boolean(s.flags.conservatory_sylva),
          cast: [{ id: "lina", expression: "thoughtful", position: "center" }],
          text: "Een enkele zilveren mosbloesem drijft tussen de kaarsjes op de spiegelvijver. De zachte warmte van Sylva's blik hangt nog in de bloesemlucht."
        },
        {
          speaker: null,
          condition: (s) => Boolean(s.flags.conservatory_mireille),
          cast: [{ id: "lina", expression: "thoughtful", position: "center" }],
          text: "De geur van blauweregen en kruidnagel blijft zweven boven het warme water — als een zachte echo van Mireilles lach en belofte."
        },
        {
          speaker: null,
          condition: (s) => Boolean(s.flags.conservatory_isolde),
          cast: [{ id: "lina", expression: "thoughtful", position: "center" }],
          text: "Op de warme stenen rand rust nog een enkele witte jasmijnbloesem waar Isoldes vingertoppen die van Lina raakten."
        },
        {
          speaker: null,
          condition: (s) => Boolean(s.flags.conservatory_bram),
          cast: [{ id: "lina", expression: "thoughtful", position: "center" }],
          text: "De rustige stilte van de vijver herinnert aan Brams vaste schouder en zijn warme belofte voor na de dageraad."
        }
      ],
      choices: [{ label: "Terug naar de Reiskaart", tag: "Reizen", openMap: true }]
    },

    /* -----------------------------------------------------------------------
       DE WERKPLAATS VAN GLAS — HET GLAZEN REGISTER & SAFFIEREN LAAG
       ----------------------------------------------------------------------- */
    ruins_arrival: {
      location: "ruins",
      bg: "bg_ruins",
      steps: [
        {
          speaker: null,
          cast: [{ id: "lina", expression: "thoughtful", position: "left" }],
          setFlag: "visited_ruins",
          text: "Hoog boven het dal rijzen de gebroken kristalbogen van De Werkplaats van Glas op tegen een hemel vol golvend smaragdgroen en violet noorderlicht. Zilveren rijp kruipt al langs de buitenste zuilen, maar rond de centrale sokkel klopt nog zacht, lichtgevend mos."
        },
        {
          speaker: "lina",
          expression: "thoughtful",
          cast: [{ id: "lina", expression: "thoughtful", position: "left" }],
          giveItem: "broken_lantern_lens",
          text: "Wacht — op de tweede trede ligt iets te fonkelen in het noorderlicht! De Gebarsten Kristallens... De breuk is haarscherp en op de koperen vatting staat een klein hamertje gegraveerd: Brams meesterteken. Als ik haar bij hem breng, kan hij haar herstellen."
        },
        {
          speaker: null,
          cast: [{ id: "lina", expression: "determined", position: "left" }],
          addLore: "glass_register_truth",
          text: "Lina heft het Lichtmos-zegel boven de kristallen sokkel. Onmiddellijk ontvouwen zich honderden zingende draden van goud en turkoois licht in de lucht: Het Glazen Register ontwaakt, en een heldere herinnering van zeven jaar geleden vult de kathedraalruïne..."
        },
        {
          speaker: null,
          cast: [
            { id: "mireille", expression: "warm", position: "left" },
            { id: "sylva", expression: "warm", position: "center" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "In het kristal ziet Lina hen zoals ze ooit waren — schouder aan schouder, lachend onder een warme sterrenhemel. Dan schiet een verblindende witte golf uit de Bron omhoog; het licht wordt te stil, te koud, en begint hun eigen stemmen en herinneringen leeg te spoelen."
        },
        {
          speaker: "sylva",
          expression: "solemn",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "solemn", position: "right" }
          ],
          text: "Echo uit het kristal: \"Ik vang de halve storm in mijn betovering op! Sluit de Bron, voor jullie vergeten hoe het voelt om lief te hebben — laat hen maar denken dat ik kil ben, als jullie hart maar blijft kloppen!\""
        },
        {
          speaker: null,
          condition: (s) => s.items.includes("isolde_seal"),
          setFlag: "saw_sapphire_layer",
          addLore: "sapphire_memory",
          cast: [
            { id: "isolde", expression: "intense", position: "left" },
            { id: "bram", expression: "calm", position: "right" }
          ],
          text: "Plots licht Isoldes Saffieren Sleutelzegel in Lina's hand diepblauw op! Een tweede, verborgen laag van het Register opent zich: Lina ziet hoe Isolde zelf met tranen op haar wangen de lens met één gerichte slag brak op Sylva's smeekbede — en hoe Bram haar zwijgend opving toen ze bijna bezweek."
        },
        {
          speaker: "lina",
          expression: "thoughtful",
          cast: [{ id: "lina", expression: "thoughtful", position: "center" }],
          text: "Al die jaren dachten ze dat trots hen uiteen had gedreven... terwijl elke muur uit liefde was gebouwd. Maar dieper in het Register gloeien ook de kwetsbare, persoonlijke geheimen en schaamte van het hele dorp. Hoe stem ik dit licht af?"
        }
      ],
      nextScene: "ruins_register_choice"
    },

    ruins_register_choice: {
      location: "ruins",
      bg: "bg_ruins",
      steps: [
        {
          speaker: null,
          cast: [{ id: "lina", expression: "determined", position: "center" }],
          text: "De zwevende lichtdraden van Het Glazen Register wachten op Lina's aanraking."
        }
      ],
      choices: [
        {
          label: "Bescherm ieders persoonlijke geheimen — bewaar enkel het patroon van de kou én de waarheid van Sylva's offer",
          tag: "Fijngevoeligheid",
          setFlag: ["ruins_resolved", "register_sealed"],
          compass: { restraint: 2, care: 1 },
          nextScene: "ruins_choice_seal"
        },
        {
          label: "Laat het hele Register openstralen zodat er nooit meer één halve waarheid in Aurelia bestaat",
          tag: "Radicale Openheid",
          setFlag: ["ruins_resolved", "register_opened"],
          compass: { clarity: 2 },
          nextScene: "ruins_choice_open"
        }
      ]
    },

    ruins_choice_seal: {
      location: "ruins",
      bg: "bg_ruins",
      steps: [
        {
          speaker: null,
          cast: [{ id: "lina", expression: "determined", position: "left" }],
          text: "Lina legt haar hand zacht en vastberaden op de kristallen rand. De intieme geheimen van de dorpsbewoners doven eerbiedig uit als kaarsvlammen in de nacht; enkel het zuivere licht van de noden en de vergeten liefde van zeven jaar geleden blijft helder zingen."
        },
        {
          speaker: "sylva",
          expression: "warm",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          bond: { sylva: 1 },
          text: "Je hebt ieders waardigheid heel gelaten, Lina — zelfs toen je alle macht in één hand hield. Ik ben zo diep dankbaar dat juist jij door de kier in dat regenachtige archief bent gestapt."
        }
      ],
      choices: [{ label: "Open de Reiskaart", tag: "Reizen", openMap: true }]
    },

    ruins_choice_open: {
      location: "ruins",
      bg: "bg_ruins",
      steps: [
        {
          speaker: null,
          cast: [{ id: "lina", expression: "determined", position: "left" }],
          text: "Een machtige golf van witgoud licht spoelt tussen de kristalbogen door. Elke verzwegen gedachte licht één hartslag lang op tegen het noorderlicht — ontwapenend eerlijk, maar ook rauw en zonder schuilplaats."
        },
        {
          speaker: "sylva",
          expression: "solemn",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "solemn", position: "right" }
          ],
          text: "De stilte is voorgoed gebroken, Lina. Ik wend mijn blik af van wat niet van mij is — maar jij hebt moed getoond waar wij zeven jaar lang zwegen. Laten we dit licht op De Sterrenbrug samen in goede banen leiden."
        }
      ],
      choices: [{ label: "Open de Reiskaart", tag: "Reizen", openMap: true }]
    },

    ruins_sapphire_unlock: {
      location: "ruins",
      bg: "bg_ruins",
      steps: [
        {
          speaker: null,
          cast: [{ id: "lina", expression: "thoughtful", position: "left" }],
          text: "Zodra Lina opnieuw tussen de kristalbogen stapt, begint Isoldes Saffieren Sleutelzegel in haar tas zacht te zingen — als een glasrand die door een vinger wordt aangestreken."
        },
        {
          speaker: null,
          setFlag: "saw_sapphire_layer",
          addLore: "sapphire_memory",
          cast: [
            { id: "isolde", expression: "intense", position: "left" },
            { id: "bram", expression: "calm", position: "right" }
          ],
          text: "Ze houdt het zegel boven de sokkel. Een verborgen, diepblauwe herinneringslaag bloeit op onder het noorderlicht: Isolde staat er met betraande wangen en breekt met één gerichte slag de kristallens op Sylva's smeekbede — terwijl Bram haar stil opvangt voordat ze bezwijkt."
        },
        {
          speaker: "lina",
          expression: "determined",
          cast: [{ id: "lina", expression: "determined", position: "center" }],
          text: "Nu klopt de hele kaart pas. Niemand verraadde iemand. Ze droegen elk een derde van dezelfde pijn — en op De Sterrenbrug leg ik alle stukken eindelijk naast elkaar."
        }
      ],
      choices: [{ label: "Terug naar de Reiskaart", tag: "Reizen", openMap: true }]
    },

    ruins_revisit: {
      location: "ruins",
      bg: "bg_ruins",
      steps: [
        {
          speaker: null,
          cast: [{ id: "lina", expression: "thoughtful", position: "center" }],
          text: "Het noorderlicht golft rustig boven de gebroken kristalbogen. De waarheid van het verbroken drietal — én het kompas dat alles verbindt — ligt helder klaar voor de dageraad op De Sterrenbrug."
        }
      ],
      choices: [{ label: "Terug naar de Reiskaart", tag: "Reizen", openMap: true }]
    },

    /* -----------------------------------------------------------------------
       DE STERRENBRUG — FINALE HOOFDSTUK I (RONDE 3: VOLLEDIG REACTIEF & 4 RIJKE EINDES)
       ----------------------------------------------------------------------- */
    bridge_finale_intro: {
      location: "bridge",
      bg: "bg_bridge",
      steps: [
        {
          speaker: null,
          cast: [{ id: "lina", expression: "neutral", position: "center" }],
          text: "Een adembenemende goudroze dageraad scheurt de laatste zilveren rijpnevel open boven de pieken van Aurelia. Onder de hoge stenen boog van De Sterrenbrug schittert de kristalrivier als vloeibaar amber. Ze wachten alle vier al bij de oude kristalsluis."
        },
        {
          speaker: "isolde",
          expression: "softened",
          cast: [
            { id: "isolde", expression: "softened", position: "left" },
            { id: "sylva", expression: "solemn", position: "right" }
          ],
          text: "Sylva... Lina vertelde wat Het Glazen Register al die tijd bewaarde. Zeven winters lang droeg jij de halve storm alleen in je eigen betovering, zodat wij niet zouden verstenen. Waarom liet je ons geloven dat je ons niet meer nodig had?"
        },
        {
          speaker: "sylva",
          expression: "solemn",
          condition: (s) => Boolean(s.flags.saw_sapphire_layer),
          cast: [
            { id: "isolde", expression: "softened", position: "left" },
            { id: "sylva", expression: "solemn", position: "right" }
          ],
          text: "En Lina zag ook de saffieren laag, Isolde... hoe jij met tranen in je ogen de lens brak omdat ik het je smeekte. Ik dacht dat ik jou moest beschermen door weg te blijven — en jij deed precies hetzelfde voor mij."
        },
        {
          speaker: "mireille",
          expression: "vulnerable",
          cast: [
            { id: "mireille", expression: "vulnerable", position: "left" },
            { id: "sylva", expression: "warm", position: "center" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Drie koppige vrouwen met veel te grote harten... Kom hier, allebei. Zeven jaar stilte is genoeg geweest. Vanaf vandaag schenken we niets meer uit angst."
        },
        {
          speaker: "isolde",
          expression: "composed",
          condition: (s) => Boolean(s.flags.register_sealed),
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "En je hebt het Register verzegeld voor de privégeheimen van het dorp, Lina. Je gaf ons de waarheid terug zonder ook maar één mens te vernederen. Dat vergeet dit dal nooit."
        },
        {
          speaker: "isolde",
          expression: "intense",
          condition: (s) => Boolean(s.flags.register_opened),
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "isolde", expression: "intense", position: "right" }
          ],
          text: "Je hebt het hele Register opengelegd, Lina. Het prikt nog in het hele dal — maar voor het eerst sinds zeven jaar fluistert niemand meer achter gesloten luiken. Nu is het aan ons om die eerlijkheid draaglijk te maken."
        },
        {
          speaker: "bram",
          expression: "warm",
          condition: (s) => Boolean(s.flags.bram_helped),
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Ik heb de herstelde kristallens bij me, Lina — de gouden naad gloeit al warm in mijn jaszak. Met jouw vaste kompas en deze lens kunnen we het licht zacht genoeg stemmen voor iedereen."
        },
        {
          speaker: "bram",
          expression: "calm",
          condition: (s) => !s.flags.bram_helped,
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "bram", expression: "calm", position: "right" }
          ],
          text: "Zonder de herstelde lens kunnen we de sluis niet op volle harmonie zetten, maar jouw kompas is sterk genoeg om de Bron één duidelijke richting te geven. Ik sta vlak achter je, wat je ook kiest."
        },
        {
          speaker: "sylva",
          expression: "warm",
          condition: (s) => Boolean(s.flags.conservatory_sylva),
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          text: "Voordat je kiest, fluistert Sylva vlak bij je oor — haar adem zo warm als de vijver in De Maanserres: \"Wat de ochtend ook brengt, mijn hand is de jouwe, Lina.\""
        },
        {
          speaker: "mireille",
          expression: "teasing",
          condition: (s) => Boolean(s.flags.conservatory_mireille),
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "teasing", position: "right" }
          ],
          text: "Mireille strijkt vluchtig langs je vingers en knipoogt warm: \"Vergeet onze belofte onder de blauweregen niet, kaartmaakster. Laat de zon maar opkomen.\""
        },
        {
          speaker: "isolde",
          expression: "softened",
          condition: (s) => Boolean(s.flags.conservatory_isolde),
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Isolde zoekt jouw blik en glimlacht zo zacht dat alleen jij het ziet: \"Ik vertrouw mijn hele wereld toe aan de hand die ik vannacht in de serre vasthield, Lina.\""
        },
        {
          speaker: "bram",
          expression: "warm",
          condition: (s) => Boolean(s.flags.conservatory_bram),
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Bram legt zijn warme hand een seconde geruststellend op je schouder: \"Rustige handen, helder hart. Wat je nu kiest, staat als een huis — en daarna wacht die koffie op ons.\""
        },
        {
          speaker: null,
          cast: [{ id: "lina", expression: "determined", position: "center" }],
          text: "Het Kompas zonder Noorden licht op in Lina's handpalm. De hele vallei houdt haar adem in voor het eerste licht van een nieuw tijdperk."
        }
      ],
      choices: [
        {
          label: "Het Zevende Licht — Plaats Brams herstelde lens en verenig Sylva, Mireille en Isolde in een nieuwe, vrije Bron",
          tag: "✦ Geheim Einde · Volmaakte Harmonie",
          condition: (s) => Boolean(s.flags.bram_helped && s.flags.register_sealed && s.flags.conservatory_visited),
          setFlag: ["finale_complete", "ending_seventh_light"],
          nextScene: "ending_seventh_light"
        },
        {
          label: "De Ontketende Wachter — Verbreek Sylva's zevenjarige betovering en stap samen het zilveren licht binnen",
          tag: "Einde · Sylva's Pad",
          setFlag: ["finale_complete", "ending_sylva"],
          nextScene: "ending_sylva"
        },
        {
          label: "Het Gedeelde Vuur — Kies voor warmte, vrijheid en levendige menselijkheid naast Mireille",
          tag: "Einde · Mireilles Pad",
          setFlag: ["finale_complete", "ending_mireille"],
          nextScene: "ending_mireille"
        },
        {
          label: "De Gouden Balans — Open de Bron behoedzaam en bouw samen met Isolde en Bram aan een veilig dal",
          tag: "Einde · Isoldes & Brams Pad",
          setFlag: ["finale_complete", "ending_isolde"],
          nextScene: "ending_isolde"
        }
      ]
    },

    ending_seventh_light: {
      location: "bridge",
      bg: "bg_bridge",
      steps: [
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Samen knielen Lina en Bram bij de kristalsluis. Bram schuift de met goud herstelde lens in haar vatting, en Lina laat het warme kompas precies in het midden zakken. Een lage, zuivere harptoon rolt over de bergwanden."
        },
        {
          speaker: null,
          cast: [
            { id: "mireille", expression: "warm", position: "left" },
            { id: "sylva", expression: "warm", position: "center" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Geen verblindende golf die gevoelens uitwist, maar een honinggouden zevende licht stroomt als levende dageraad de vallei in. Overal op de daken en sparren smelt de Stille Rijp tot glinsterende dauw; beneden klinken de eerste stemmen en het geklepper van luiken die weer opengaan."
        },
        {
          speaker: "sylva",
          expression: "warm",
          cast: [
            { id: "mireille", expression: "warm", position: "left" },
            { id: "sylva", expression: "warm", position: "center" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "De vorst wijkt... en de betovering van zeven winters valt geluidloos van mijn schouders. Ik voel de wind op mijn huid — echt, warm en vrij. En jullie staan weer naast mij."
        },
        {
          speaker: "mireille",
          expression: "warm",
          cast: [
            { id: "mireille", expression: "warm", position: "left" },
            { id: "isolde", expression: "softened", position: "center" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Kom allemaal naar beneden — vandaag blijft De Gouden Lantaarn open voor het hele dal! En Lina... zeg maar niet dat je ons nu alweer verlaat voor dat regenachtige archief."
        },
        {
          speaker: "bram",
          expression: "warm",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Wacht eens, Lina — kijk naar je kompas. De naald wijst niet meer naar het noorden én niet meer naar de Bron. Hij tekent een nieuwe, gloeiende lijn richting De Oosterpas van Vloeibaar Zilver."
        },
        {
          speaker: "lina",
          expression: "determined",
          cast: [{ id: "lina", expression: "determined", position: "center" }],
          text: "En aan de binnenkant van het dekseltje verschijnen letters die er gisteravond nog niet stonden... 'Aurelia was pas het eerste dal.' Ik denk dat onze kaart nog lang niet af is."
        },
        {
          speaker: null,
          cast: [{ id: "lina", expression: "neutral", position: "center" }],
          text: "✦ GEHEIM EINDE — 'Het Zevende Licht'. Je hebt het verbroken drietal herenigd, Brams meesterwerk voltooid en ieders waardigheid bewaard. Hoofdstuk II — De Oosterpas van Vloeibaar Zilver — wacht achter de horizon."
        }
      ],
      choices: [
        { label: "Blijf nog nagenieten via de Reiskaart", tag: "Vrij verkennen", openMap: true },
        { label: "Opnieuw beginnen voor een ander pad", tag: "Nieuw spel", restartGame: true }
      ]
    },

    ending_sylva: {
      location: "bridge",
      bg: "bg_bridge",
      steps: [
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          text: "Lina drukt het Lichtmos-zegel samen met haar kompas tegen de sluissteen en breekt de oude binding met één heldere, liefdevolle beweging. Een golf van zilvergroen ochtendlicht spoelt door de kloof en doet de vorst uiteenvallen in zwevende vonkjes."
        },
        {
          speaker: "sylva",
          expression: "warm",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          text: "Ik ben vrij... Zeven jaar lang was ik slechts een fluistering tussen de stammen. En nu voelt elke ademhaling zo licht dat ik bijna durf te lachen."
        },
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          text: "Terwijl Mireille en Isolde elkaar beneden bij de boog weer omhelzen en Bram goedkeurend toeknikt, stapt Sylva dicht tegen Lina aan. Haar zilveren haar vangt de gouden morgenzon; zacht strengelt ze haar warme vingers om die van Lina."
        },
        {
          speaker: "sylva",
          expression: "warm",
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "sylva", expression: "warm", position: "right" }
          ],
          text: "Jouw kompas wijst al voorbij de oostelijke bergkammen, Lina Vermeer. Als je een reisgenote zoekt die het maanlicht kent én eindelijk de zon wil leren kennen... neem mij dan mee op je volgende kaart."
        },
        {
          speaker: null,
          cast: [{ id: "lina", expression: "neutral", position: "center" }],
          text: "✦ EINDE — 'De Ontketende Wachter'. De betovering is gebroken, het dal warmt op onder het zilveren morgenlicht, en aan Lina's zijde begint Sylva aan haar allereerste vrije reis richting Hoofdstuk II."
        }
      ],
      choices: [
        { label: "Blijf nog nagenieten via de Reiskaart", tag: "Vrij verkennen", openMap: true },
        { label: "Opnieuw beginnen voor een ander pad", tag: "Nieuw spel", restartGame: true }
      ]
    },

    ending_mireille: {
      location: "bridge",
      bg: "bg_bridge",
      steps: [
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "determined", position: "left" },
            { id: "mireille", expression: "warm", position: "right" }
          ],
          text: "Lina opent de sluis met de warmte van het dal zelf — geen strakke perfectie, maar een levendige, knetterende gloed die langs de rivier omlaag raast en elke haard in Aurelia opnieuw aanwakkert."
        },
        {
          speaker: "mireille",
          expression: "teasing",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "teasing", position: "right" }
          ],
          text: "Kijk naar de schoorstenen daar beneden! Zie je wel? Mensen hebben geen porseleinen paradijs nodig — ze hebben vuur, goede wijn en iemand die hen aankijkt alsof de wereld nog vol verrassingen zit."
        },
        {
          speaker: null,
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "mireille", expression: "warm", position: "right" }
          ],
          text: "Mireille haakt haar arm op een onweerstaanbaar vanzelfsprekende manier door die van Lina en leunt even warm met haar schouder tegen haar aan. Achter hen spreken Sylva en Isolde voor het eerst in zeven jaar weer zacht met elkaar, terwijl Bram lachend de lantaarns op de brug dooft."
        },
        {
          speaker: "mireille",
          expression: "warm",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "mireille", expression: "warm", position: "right" }
          ],
          text: "Kom, kaartmaakster — in De Gouden Lantaarn wachten vers brood, warme honing en een stoel recht naast mij bij het vuur. En als dat rusteloze kompas je straks naar het oosten lokt, pak ik mijn reismantel gewoon mee."
        },
        {
          speaker: null,
          cast: [{ id: "lina", expression: "neutral", position: "center" }],
          text: "✦ EINDE — 'Het Gedeelde Vuur'. Aurelia ontwaakt bruisend van muziek, menselijkheid en warmte — en aan de rand van het dal brandt voortaan een gouden lantaarn die Lina altijd weer thuishaalt."
        }
      ],
      choices: [
        { label: "Blijf nog nagenieten via de Reiskaart", tag: "Vrij verkennen", openMap: true },
        { label: "Opnieuw beginnen voor een ander pad", tag: "Nieuw spel", restartGame: true }
      ]
    },

    ending_isolde: {
      location: "bridge",
      bg: "bg_bridge",
      steps: [
        {
          speaker: null,
          cast: [
            { id: "isolde", expression: "softened", position: "left" },
            { id: "lina", expression: "determined", position: "center" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "Met zorgvuldige precisie stemmen Lina, Isolde en Bram de kristalsluis af op een gestage, zachte stroom. Het goudroze licht vloeit kalm en betrouwbaar over de rivierbedding — genoeg om elke winter te breken, zonder één enkel hart te overstemmen."
        },
        {
          speaker: "isolde",
          expression: "softened",
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Vandaag is het dal veilig — en niemand hoefde zijn gemis, zijn trots of zijn liefde in te leveren voor warmte. Voor het eerst in zeven jaar kan ik uitademen, Lina."
        },
        {
          speaker: "bram",
          expression: "warm",
          cast: [
            { id: "lina", expression: "neutral", position: "left" },
            { id: "bram", expression: "warm", position: "right" }
          ],
          text: "En ik zet de werkplaats boven op de klif weer open — geen ruïne meer, maar een plek waar licht met liefde wordt geslepen. Mijn deur staat altijd voor je open, Lina, wanneer je een rustige haven zoekt."
        },
        {
          speaker: "isolde",
          expression: "softened",
          cast: [
            { id: "lina", expression: "thoughtful", position: "left" },
            { id: "isolde", expression: "softened", position: "right" }
          ],
          text: "Blijf nog even aan mijn zijde op deze brug terwijl de zon hoger klimt. De oude kaarten van Aurelia zijn niet meer genoeg — en er is niemand anders met wie ik de nieuwe grenzen van dit dal wil tekenen."
        },
        {
          speaker: null,
          cast: [{ id: "lina", expression: "determined", position: "center" }],
          text: "✦ EINDE — 'De Gouden Balans'. Onder Isoldes vernieuwde wijsheid en Brams rotsvaste vakmanschap ontwaakt Aurelia in een heldere, duurzame dageraad — terwijl het kompas zacht blijft trillen richting de oostelijke passen van Hoofdstuk II."
        }
      ],
      choices: [
        { label: "Blijf nog nagenieten via de Reiskaart", tag: "Vrij verkennen", openMap: true },
        { label: "Opnieuw beginnen voor een ander pad", tag: "Nieuw spel", restartGame: true }
      ]
    },

    bridge_epilogue_revisit: {
      location: "bridge",
      bg: "bg_bridge",
      steps: [
        {
          speaker: null,
          condition: (s) => Boolean(s.flags.ending_seventh_light),
          cast: [{ id: "lina", expression: "neutral", position: "center" }],
          text: "Het Zevende Licht glinstert nog zacht over de kristalrivier. Beneden stijgt warme rook uit de huizen terwijl de kompasnaald geduldig naar de oostelijke passen van Hoofdstuk II wijst."
        },
        {
          speaker: null,
          condition: (s) => Boolean(s.flags.ending_sylva),
          cast: [{ id: "lina", expression: "neutral", position: "center" }],
          text: "Zilveren morgendauw vonkt op de stenen leuning van De Sterrenbrug. Sylva's oude betovering is voorbij — en de wijde horizon ligt open."
        },
        {
          speaker: null,
          condition: (s) => Boolean(s.flags.ending_mireille),
          cast: [{ id: "lina", expression: "neutral", position: "center" }],
          text: "Warm gelach en de geur van versgebakken brood waaien vanuit het dorp omhoog naar de brug. De Gouden Lantaarn brandt helderder dan ooit."
        },
        {
          speaker: null,
          condition: (s) => Boolean(s.flags.ending_isolde),
          cast: [{ id: "lina", expression: "neutral", position: "center" }],
          text: "De kristalrivier stroomt kalm en betrouwbaar onder de boog. Isolde en Bram bouwen beneden aan een toekomst waarin warmte en vrijheid eindelijk samen gaan."
        }
      ],
      choices: [
        { label: "Terug naar de Reiskaart", tag: "Reizen", openMap: true },
        { label: "Opnieuw beginnen om een ander einde te ontdekken", tag: "Nieuw spel", restartGame: true }
      ]
    }
  }
};
