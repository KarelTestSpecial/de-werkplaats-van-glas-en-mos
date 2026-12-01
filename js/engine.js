/**
 * engine.js
 * ---------------------------------------------------------------------------
 * Volledige Visual Novel & Narrative RPG Engine voor
 * "De Werkplaats van Glas en Mos".
 *
 * Ondersteunt:
 * - automatische detectie van echte 2D-illustraties (.png/.jpg/.webp) + SVG fallback
 * - levende video-achtergronden (<video autoplay muted loop>) & fullscreen video-cutscenes
 * - procedurele fantasy-muziek, ambient soundscapes, SFX & Nederlandse TTS per personage
 * - Banden-systeem (Sylva, Mireille, Isolde, Bram), Tas, Lore & Kompas
 * - Reiskaart met echte locatie-thumbnails, Illustratie- & Filmpjesgalerij + Lightbox
 * - localStorage autosave + 3 handmatige save-slots
 */

(() => {
  "use strict";

  const DATA = window.STORY_DATA;
  const ART = window.ART_PLACEHOLDERS;
  const AUDIO = window.AUDIO_ENGINE;

  const STORAGE_PREFIX = "glas_en_mos_v3_";
  const AUTOSAVE_KEY = `${STORAGE_PREFIX}autosave`;
  const MANUAL_SLOTS = [1, 2, 3];

  const el = {
    root: document.getElementById("game-root"),
    bgA: document.getElementById("bg-layer-a"),
    bgB: document.getElementById("bg-layer-b"),
    bgSpecBadge: document.getElementById("bg-spec-badge"),
    particles: document.getElementById("ambient-particles"),
    slots: {
      left: document.getElementById("slot-left"),
      center: document.getElementById("slot-center"),
      right: document.getElementById("slot-right")
    },
    locationBanner: document.getElementById("location-banner"),
    locationBannerTitle: document.getElementById("location-banner-title"),
    locationBannerSubtitle: document.getElementById("location-banner-subtitle"),
    toastContainer: document.getElementById("toast-container"),

    // Cutscene
    cutsceneOverlay: document.getElementById("cutscene-overlay"),
    cutsceneVideo: document.getElementById("cutscene-video"),
    cutsceneCaption: document.getElementById("cutscene-caption"),
    btnSkipCutscene: document.getElementById("btn-skip-cutscene"),

    // HUD
    hudLocationName: document.getElementById("hud-location-name"),
    btnHome: document.getElementById("btn-home"),
    btnMap: document.getElementById("btn-map"),
    badgeMap: document.getElementById("badge-map"),
    btnJournal: document.getElementById("btn-journal"),
    badgeJournal: document.getElementById("badge-journal"),
    btnGallery: document.getElementById("btn-gallery"),
    btnLog: document.getElementById("btn-log"),
    btnSave: document.getElementById("btn-save"),
    btnMusic: document.getElementById("btn-music"),
    btnTts: document.getElementById("btn-tts"),
    btnArtSpecs: document.getElementById("btn-art-specs"),
    btnHideUi: document.getElementById("btn-hide-ui"),
    btnRestoreUi: document.getElementById("btn-restore-ui"),

    // Dialoog & keuzes
    choicesContainer: document.getElementById("choices-container"),
    dialogueBox: document.getElementById("dialogue-box"),
    speakerPlate: document.getElementById("speaker-plate"),
    speakerName: document.getElementById("speaker-name"),
    speakerRole: document.getElementById("speaker-role"),
    expressionPill: document.getElementById("expression-pill"),
    btnSpeakLine: document.getElementById("btn-speak-line"),
    dialogueText: document.getElementById("dialogue-text"),
    dialogueHint: document.getElementById("dialogue-hint"),
    nextIndicator: document.getElementById("dialogue-next-indicator"),

    // Zijbalk: Dagboek & Banden
    drawerJournal: document.getElementById("drawer-journal"),
    tabBonds: document.getElementById("tab-bonds"),
    tabInventory: document.getElementById("tab-inventory"),
    tabLore: document.getElementById("tab-lore"),
    tabCompass: document.getElementById("tab-compass"),
    panelBonds: document.getElementById("panel-bonds"),
    panelInventory: document.getElementById("panel-inventory"),
    panelLore: document.getElementById("panel-lore"),
    panelCompass: document.getElementById("panel-compass"),
    bondsList: document.getElementById("bonds-list"),
    countInventory: document.getElementById("count-inventory"),
    countLore: document.getElementById("count-lore"),
    inventoryList: document.getElementById("inventory-list"),
    loreList: document.getElementById("lore-list"),
    compassStats: document.getElementById("compass-stats"),

    // Modals & Galerij
    modalMap: document.getElementById("modal-map"),
    mapGrid: document.getElementById("map-grid"),
    modalGallery: document.getElementById("modal-gallery"),
    galleryGrid: document.getElementById("gallery-grid"),
    lightbox: document.getElementById("gallery-lightbox"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxVideo: document.getElementById("lightbox-video"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    btnCloseLightbox: document.getElementById("btn-close-lightbox"),
    modalSave: document.getElementById("modal-save"),
    saveSlotsList: document.getElementById("save-slots-list"),
    modalLog: document.getElementById("modal-log"),
    logEntries: document.getElementById("log-entries"),

    // Titelscherm
    titleScreen: document.getElementById("title-screen"),
    titleBackdropImg: document.getElementById("title-backdrop-img"),
    btnTitleContinue: document.getElementById("btn-title-continue"),
    btnTitleNew: document.getElementById("btn-title-new"),
    btnTitleLoad: document.getElementById("btn-title-load")
  };

  /* =========================================================================
     SPELSTATUS
     ========================================================================= */
  function createFreshState() {
    return {
      sceneId: DATA.meta.startScene,
      stepIndex: 0,
      locationId: "archive",
      bgKey: "bg_archive",
      flags: {},
      items: [],
      lore: [],
      bonds: {
        sylva: 0,
        mireille: 0,
        isolde: 0,
        bram: 0
      },
      compass: {
        restraint: 0,
        clarity: 0,
        care: 0
      },
      history: [],
      unreadJournal: 0,
      appliedSteps: {}
    };
  }

  let state = createFreshState();
  let activeBgLayer = "a";
  let currentBgKey = null;
  let typewriterTimer = null;
  let isTyping = false;
  let fullLineText = "";
  let currentSpeakerId = null;
  let awaitingChoice = false;
  let bannerTimeout = null;
  let activeOverlayId = null;
  let cutsceneDoneCallback = null;

  /* =========================================================================
     SLIMME ASSET-DETECTIE (.png eerst voor transparante portretten, dan .jpg/.webp)
     ========================================================================= */
  async function resolveSmartAsset(basePath) {
    if (!basePath) return null;
    const direct = await ART.resolveAssetImage(basePath);
    if (direct) return direct;

    const stem = basePath.replace(/\.(png|jpg|jpeg|webp)$/i, "");
    for (const ext of [".png", ".jpg", ".webp"]) {
      const candidate = `${stem}${ext}`;
      if (candidate === basePath) continue;
      const found = await ART.resolveAssetImage(candidate);
      if (found) return found;
    }
    return null;
  }

  /* =========================================================================
     INITIALISATIE
     ========================================================================= */
  function init() {
    createAmbientParticles();
    syncAudioButtons();
    bindEvents();
    refreshTitleScreenButtons();
    loadTitleArt();
    setBackground("bg_forest", true);
    renderJournal();
    updateHudBadges();
  }

  function syncAudioButtons() {
    if (!AUDIO) return;
    const prefs = AUDIO.getPrefs();
    el.btnMusic.classList.toggle("is-toggled", prefs.music);
    el.btnMusic.setAttribute("aria-pressed", String(prefs.music));
    el.btnTts.classList.toggle("is-toggled", prefs.tts);
    el.btnTts.setAttribute("aria-pressed", String(prefs.tts));
  }

  async function loadTitleArt() {
    const titleBg = DATA.backgrounds.bg_title;
    const path = titleBg ? await resolveSmartAsset(`assets/backgrounds/${titleBg.file}`) : null;
    if (path) {
      el.titleBackdropImg.innerHTML = `<img src="${path}" alt="Het Dal van Aurelia">`;
    } else {
      el.titleBackdropImg.innerHTML = ART.renderBackgroundSVG("bg_bridge");
    }
  }

  function createAmbientParticles() {
    el.particles.innerHTML = "";
    const count = 22;
    for (let i = 0; i < count; i++) {
      const mote = document.createElement("span");
      mote.className = "particle-mote";
      const size = 3.5 + Math.random() * 6.5;
      mote.style.width = `${size}px`;
      mote.style.height = `${size}px`;
      mote.style.left = `${Math.random() * 100}%`;
      mote.style.top = `${22 + Math.random() * 75}%`;
      mote.style.setProperty("--dur", `${9 + Math.random() * 11}s`);
      mote.style.setProperty("--delay", `${-Math.random() * 14}s`);
      mote.style.setProperty("--drift-x", `${-46 + Math.random() * 92}px`);
      mote.style.setProperty("--max-opacity", `${0.34 + Math.random() * 0.48}`);
      el.particles.appendChild(mote);
    }
  }

  function bindEvents() {
    // Eerste gebruikersinteractie ontgrendelt Web Audio
    const primeAudio = () => {
      if (AUDIO) AUDIO.unlockAudio(state.locationId || "title");
    };
    document.addEventListener("pointerdown", primeAudio, { once: true });
    document.addEventListener("keydown", primeAudio, { once: true });

    // Titelscherm
    el.btnTitleNew.addEventListener("click", () => {
      if (AUDIO) {
        AUDIO.unlockAudio("archive");
        AUDIO.playSfx("choice");
      }
      startNewGame();
    });
    el.btnTitleContinue.addEventListener("click", () => {
      if (AUDIO) AUDIO.playSfx("choice");
      if (loadFromKey(AUTOSAVE_KEY)) {
        hideTitleScreen();
        showToast("Voortgang geladen vanaf autosave.");
      }
    });
    el.btnTitleLoad.addEventListener("click", () => {
      if (AUDIO) AUDIO.playSfx("click");
      openOverlay("modal-save");
    });

    // HUD
    el.btnHome.addEventListener("click", () => {
      if (AUDIO) {
        AUDIO.stopSpeech();
        AUDIO.playSfx("click");
        AUDIO.setMood("title");
      }
      closeAllOverlays();
      refreshTitleScreenButtons();
      el.titleScreen.classList.add("is-visible");
    });
    el.btnMap.addEventListener("click", () => {
      if (AUDIO) AUDIO.playSfx("click");
      toggleOverlay("modal-map");
    });
    el.btnJournal.addEventListener("click", () => {
      if (AUDIO) AUDIO.playSfx("click");
      toggleOverlay("drawer-journal");
    });
    el.btnGallery.addEventListener("click", () => {
      if (AUDIO) AUDIO.playSfx("click");
      toggleOverlay("modal-gallery");
    });
    el.btnLog.addEventListener("click", () => {
      if (AUDIO) AUDIO.playSfx("click");
      toggleOverlay("modal-log");
    });
    el.btnSave.addEventListener("click", () => {
      if (AUDIO) AUDIO.playSfx("click");
      toggleOverlay("modal-save");
    });

    el.btnMusic.addEventListener("click", () => {
      if (!AUDIO) return;
      const on = AUDIO.toggleMusic();
      syncAudioButtons();
      showToast(on ? "🎵 Sfeermuziek & omgevingsgeluid aan." : "🔇 Muziek gedempt.");
    });

    el.btnTts.addEventListener("click", () => {
      if (!AUDIO) return;
      const on = AUDIO.toggleTts();
      syncAudioButtons();
      if (on && fullLineText) {
        AUDIO.speakLine(fullLineText, currentSpeakerId, true);
      }
      showToast(on ? "🗣 Nederlandse stem (TTS) ingeschakeld." : "🗣 Automatisch voorlezen uit.");
    });

    el.btnSpeakLine.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!AUDIO || !fullLineText) return;
      const ok = AUDIO.speakLine(fullLineText, currentSpeakerId, true);
      if (!ok) {
        showToast("Spraaksynthese wordt in deze browser niet ondersteund.");
      }
    });

    el.btnArtSpecs.addEventListener("click", () => {
      const current = el.root.getAttribute("data-show-art-specs") === "true";
      const next = !current;
      el.root.setAttribute("data-show-art-specs", String(next));
      el.btnArtSpecs.classList.toggle("is-toggled", next);
      el.btnArtSpecs.setAttribute("aria-pressed", String(next));
      showToast(next ? "Asset-specs zichtbaar." : "Asset-specs verborgen.");
    });

    el.btnHideUi.addEventListener("click", () => setUiHidden(true));
    el.btnRestoreUi.addEventListener("click", () => setUiHidden(false));

    // Cutscene skip
    el.btnSkipCutscene.addEventListener("click", () => finishCutscene());
    el.cutsceneVideo.addEventListener("ended", () => finishCutscene());
    el.cutsceneVideo.addEventListener("error", () => finishCutscene());

    // Lightbox
    el.btnCloseLightbox.addEventListener("click", closeLightbox);
    el.lightbox.addEventListener("click", (e) => {
      if (e.target === el.lightbox) closeLightbox();
    });

    // Dialoog doorklikken
    el.dialogueBox.addEventListener("click", () => advanceDialogue());
    el.dialogueBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        advanceDialogue();
      }
    });

    // Sluitknoppen & backdrop-klik
    document.querySelectorAll("[data-close-overlay]").forEach((btn) => {
      btn.addEventListener("click", () => closeAllOverlays());
    });
    [el.modalMap, el.modalGallery, el.modalSave, el.modalLog].forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeAllOverlays();
      });
    });

    // Zijbalk-tabs
    const tabPairs = [
      [el.tabBonds, el.panelBonds],
      [el.tabInventory, el.panelInventory],
      [el.tabLore, el.panelLore],
      [el.tabCompass, el.panelCompass]
    ];
    tabPairs.forEach(([tabBtn, panelEl]) => {
      tabBtn.addEventListener("click", () => {
        if (AUDIO) AUDIO.playSfx("click");
        tabPairs.forEach(([b, p]) => {
          const active = b === tabBtn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
          p.classList.toggle("is-active", active);
          p.hidden = !active;
        });
      });
    });

    // Globale sneltoetsen
    document.addEventListener("keydown", (e) => {
      if (el.cutsceneOverlay.classList.contains("is-open")) {
        if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
          e.preventDefault();
          finishCutscene();
        }
        return;
      }

      if (el.lightbox.classList.contains("is-open")) {
        if (e.key === "Escape") closeLightbox();
        return;
      }

      if (el.titleScreen.classList.contains("is-visible")) {
        if (e.key === "Escape" && activeOverlayId) closeAllOverlays();
        return;
      }

      if (e.key === "Escape") {
        if (el.root.getAttribute("data-ui-hidden") === "true") {
          setUiHidden(false);
        } else if (activeOverlayId) {
          closeAllOverlays();
        }
        return;
      }

      const keyLower = e.key.toLowerCase();
      if (keyLower === "h") { setUiHidden(el.root.getAttribute("data-ui-hidden") !== "true"); return; }
      if (el.root.getAttribute("data-ui-hidden") === "true") return;

      if (keyLower === "a") { el.btnMusic.click(); return; }
      if (keyLower === "v") { el.btnTts.click(); return; }
      if (keyLower === "m") { toggleOverlay("modal-map"); return; }
      if (keyLower === "i") { toggleOverlay("drawer-journal"); return; }
      if (keyLower === "g") { toggleOverlay("modal-gallery"); return; }
      if (keyLower === "l") { toggleOverlay("modal-log"); return; }
      if (keyLower === "s") { toggleOverlay("modal-save"); return; }

      if (activeOverlayId) return;

      if (e.key === " " || e.key === "Enter") {
        if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
        e.preventDefault();
        advanceDialogue();
        return;
      }

      if (awaitingChoice && ["1", "2", "3", "4", "5", "6"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const buttons = el.choicesContainer.querySelectorAll("button.choice-btn");
        if (buttons[idx]) buttons[idx].click();
      }
    });
  }

  /* =========================================================================
     VIDEO-CUTSCENES
     ========================================================================= */
  function playCutscene(cutsceneObj, onDone) {
    if (!cutsceneObj || !cutsceneObj.file) {
      if (onDone) onDone();
      return;
    }

    if (AUDIO) {
      AUDIO.stopSpeech();
      AUDIO.playSfx("portal");
    }

    cutsceneDoneCallback = onDone;
    el.cutsceneCaption.textContent = cutsceneObj.caption || "";
    el.cutsceneVideo.src = `assets/videos/${cutsceneObj.file}`;
    el.cutsceneVideo.currentTime = 0;
    el.cutsceneVideo.muted = false;
    el.cutsceneOverlay.classList.add("is-open");
    el.cutsceneOverlay.setAttribute("aria-hidden", "false");

    const playPromise = el.cutsceneVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Fallback als autoplay met geluid geblokkeerd wordt
        el.cutsceneVideo.muted = true;
        el.cutsceneVideo.play().catch(() => finishCutscene());
      });
    }
  }

  function finishCutscene() {
    if (!el.cutsceneOverlay.classList.contains("is-open")) return;
    el.cutsceneVideo.pause();
    el.cutsceneVideo.removeAttribute("src");
    el.cutsceneOverlay.classList.remove("is-open");
    el.cutsceneOverlay.setAttribute("aria-hidden", "true");
    const cb = cutsceneDoneCallback;
    cutsceneDoneCallback = null;
    if (cb) cb();
  }

  /* =========================================================================
     STARTEN, SCÈNES & STAPPEN
     ========================================================================= */
  function startNewGame() {
    state = createFreshState();
    currentBgKey = null;
    closeAllOverlays();
    hideTitleScreen();
    renderJournal();
    goToScene(DATA.meta.startScene, 0, true);
  }

  function hideTitleScreen() {
    el.titleScreen.classList.remove("is-visible");
  }

  function goToScene(sceneId, stepIndex = 0, showBanner = false) {
    const scene = DATA.scenes[sceneId];
    if (!scene) {
      console.error(`Onbekende scène: ${sceneId}`);
      return;
    }

    const previousLocation = state.locationId;
    state.sceneId = sceneId;
    state.stepIndex = stepIndex;
    state.locationId = scene.location || state.locationId;

    const loc = DATA.locations[state.locationId];
    if (loc) {
      el.hudLocationName.textContent = loc.name;
      if (showBanner || previousLocation !== state.locationId) {
        flashLocationBanner(loc.name, loc.subtitle);
        if (AUDIO && previousLocation !== state.locationId) {
          AUDIO.playSfx("travel");
        }
      }
    }

    if (AUDIO) {
      AUDIO.setMood(state.locationId);
    }

    if (scene.bg) {
      setBackground(scene.bg);
    }

    renderCurrentStep();
    saveToKey(AUTOSAVE_KEY, true);
    updateHudBadges();
  }

  function findNextValidStepIndex(scene, startIndex) {
    let idx = startIndex;
    while (idx < scene.steps.length) {
      const candidate = scene.steps[idx];
      if (!candidate || typeof candidate.condition !== "function" || candidate.condition(state)) {
        return idx;
      }
      idx += 1;
    }
    return scene.steps.length;
  }

  function renderCurrentStep() {
    const scene = DATA.scenes[state.sceneId];
    if (!scene) return;

    state.stepIndex = findNextValidStepIndex(scene, state.stepIndex);
    const step = scene.steps[state.stepIndex];
    if (!step) {
      finishScene(scene);
      return;
    }

    awaitingChoice = false;
    el.choicesContainer.hidden = true;
    el.choicesContainer.innerHTML = "";

    if (step.bg) {
      setBackground(step.bg);
    }

    const stepKey = `${state.sceneId}#${state.stepIndex}`;
    if (!state.appliedSteps[stepKey]) {
      state.appliedSteps[stepKey] = true;
      applyEffects(step);
    }

    currentSpeakerId = step.speaker || null;
    renderCharacters(step);
    renderSpeakerHeader(step);
    typeDialogueText(step.text, !step.speaker);
    if (AUDIO) {
      AUDIO.speakLine(step.text, currentSpeakerId, false);
    }
    pushHistory(step);
    updateHudBadges();
  }

  function applyEffects(effectSource) {
    if (!effectSource) return;

    if (effectSource.setFlag) {
      const flags = Array.isArray(effectSource.setFlag)
        ? effectSource.setFlag
        : [effectSource.setFlag];
      flags.forEach((f) => { state.flags[f] = true; });
    }

    if (effectSource.compass) {
      Object.entries(effectSource.compass).forEach(([axis, delta]) => {
        state.compass[axis] = (state.compass[axis] || 0) + delta;
      });
    }

    if (effectSource.bond) {
      Object.entries(effectSource.bond).forEach(([charId, delta]) => {
        state.bonds[charId] = Math.max(0, Math.min(5, (state.bonds[charId] || 0) + delta));
        const charDef = DATA.characters[charId];
        if (charDef && delta > 0) {
          state.unreadJournal += 1;
          showToast(`✦ Band met ${charDef.name} verdiept`, "bond");
          if (AUDIO) AUDIO.playSfx("bond");
        }
      });
    }

    if (effectSource.giveItem && !state.items.includes(effectSource.giveItem)) {
      const item = DATA.items[effectSource.giveItem];
      if (item) {
        state.items.push(effectSource.giveItem);
        state.unreadJournal += 1;
        showToast(`${item.icon} Nieuw voorwerp: ${item.name}`, "item");
        if (AUDIO) AUDIO.playSfx("item");
      }
    }

    if (effectSource.addLore && !state.lore.includes(effectSource.addLore)) {
      const lore = DATA.lore[effectSource.addLore];
      if (lore) {
        state.lore.push(effectSource.addLore);
        state.unreadJournal += 1;
        showToast(`📖 Dagboek bijgewerkt: ${lore.title}`, "lore");
        if (AUDIO) AUDIO.playSfx("lore");
      }
    }

    renderJournal();
  }

  function advanceDialogue() {
    if (awaitingChoice) return;

    if (isTyping) {
      finishTypingImmediate();
      return;
    }

    if (AUDIO) {
      AUDIO.stopSpeech();
      AUDIO.playSfx("click");
    }

    const scene = DATA.scenes[state.sceneId];
    if (!scene) return;

    const nextIdx = findNextValidStepIndex(scene, state.stepIndex + 1);
    if (nextIdx < scene.steps.length) {
      state.stepIndex = nextIdx;
      renderCurrentStep();
      saveToKey(AUTOSAVE_KEY, true);
    } else {
      finishScene(scene);
    }
  }

  function finishScene(scene) {
    if (scene.choices && scene.choices.length > 0) {
      const visibleChoices = scene.choices.filter(
        (c) => typeof c.condition !== "function" || c.condition(state)
      );
      if (visibleChoices.length > 0) {
        renderChoices(visibleChoices);
        return;
      }
    }

    if (scene.nextScene) {
      goToScene(scene.nextScene, 0, false);
      return;
    }

    if (scene.openMap) {
      openOverlay("modal-map");
    }
  }

  function renderChoices(choices) {
    awaitingChoice = true;
    el.choicesContainer.innerHTML = "";
    el.choicesContainer.hidden = false;
    el.dialogueHint.textContent = `Kies een antwoord (klik of toets 1–${choices.length})`;
    el.nextIndicator.style.visibility = "hidden";

    choices.forEach((choice, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";

      const keySpan = document.createElement("span");
      keySpan.className = "choice-key";
      keySpan.textContent = String(index + 1);

      const mainSpan = document.createElement("span");
      mainSpan.className = "choice-main";
      mainSpan.textContent = choice.label;

      // Afspeelknop: leest enkel deze optie voor, zonder iets te kiezen.
      const playBtn = document.createElement("button");
      playBtn.type = "button";
      playBtn.className = "choice-play";
      playBtn.title = "Lees deze optie voor";
      playBtn.setAttribute("aria-label", `Lees optie ${index + 1} voor`);
      playBtn.textContent = "🔊";
      playBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (AUDIO && AUDIO.speakOnce) {
          AUDIO.unlockAudio();
          AUDIO.speakOnce(choice.label, "narrator");
        }
      });

      btn.appendChild(keySpan);
      btn.appendChild(mainSpan);
      btn.appendChild(playBtn);

      if (choice.tag) {
        const tagSpan = document.createElement("span");
        tagSpan.className = `choice-tag${choice.bond ? " is-bond" : ""}`;
        tagSpan.textContent = choice.tag;
        btn.appendChild(tagSpan);
      }

      btn.addEventListener("click", () => {
        if (AUDIO) {
          AUDIO.stopSpeech();
          AUDIO.playSfx("choice");
        }
        applyEffects(choice);
        state.history.push({ speaker: "Jouw keuze", text: choice.label });
        awaitingChoice = false;
        el.choicesContainer.hidden = true;
        saveToKey(AUTOSAVE_KEY, true);

        const proceed = () => {
          if (choice.restartGame) {
            startNewGame();
          } else if (choice.openMap) {
            openOverlay("modal-map");
          } else if (choice.nextScene) {
            goToScene(choice.nextScene, 0, Boolean(choice.showBanner));
          }
        };

        if (choice.cutscene) {
          playCutscene(choice.cutscene, proceed);
        } else {
          proceed();
        }
      });

      el.choicesContainer.appendChild(btn);
    });
  }

  /* =========================================================================
     ACHTERGRONDEN (2D + LEVENDE VIDEO-LOOPS) & KARAKTERPORTRETTEN
     ========================================================================= */
  async function setBackground(bgKey, instant = false) {
    if (!bgKey || bgKey === currentBgKey) return;
    const bgInfo = DATA.backgrounds[bgKey];
    if (!bgInfo) return;

    currentBgKey = bgKey;
    state.bgKey = bgKey;

    if (bgInfo.particles) {
      el.root.setAttribute("data-particles", bgInfo.particles);
    }

    const incoming = activeBgLayer === "a" ? el.bgB : el.bgA;
    const outgoing = activeBgLayer === "a" ? el.bgA : el.bgB;

    const realPath = await resolveSmartAsset(`assets/backgrounds/${bgInfo.file}`);
    if (currentBgKey !== bgKey) return;

    if (bgInfo.video) {
      const posterAttr = realPath ? ` poster="${realPath}"` : "";
      incoming.innerHTML = `
        <video autoplay muted loop playsinline${posterAttr} aria-hidden="true">
          <source src="assets/videos/${bgInfo.video}" type="video/mp4">
        </video>`;
      const vid = incoming.querySelector("video");
      if (vid) {
        vid.play().catch(() => {
          if (realPath) incoming.innerHTML = `<img src="${realPath}" alt="${bgInfo.label}">`;
        });
      }
      el.bgSpecBadge.textContent = `BG (video + art): ${bgInfo.video} [${bgInfo.dimensions}]`;
    } else if (realPath) {
      incoming.innerHTML = `<img src="${realPath}" alt="${bgInfo.label}">`;
      el.bgSpecBadge.textContent = `BG: ${bgInfo.file} [${bgInfo.dimensions}]`;
    } else {
      incoming.innerHTML = ART.renderBackgroundSVG(bgKey);
      el.bgSpecBadge.textContent = `BG placeholder: assets/backgrounds/${bgInfo.file} [${bgInfo.dimensions}]`;
    }

    if (instant) {
      incoming.style.transition = "none";
      incoming.classList.add("is-visible");
      outgoing.classList.remove("is-visible");
      requestAnimationFrame(() => { incoming.style.transition = ""; });
    } else {
      incoming.classList.add("is-visible");
      outgoing.classList.remove("is-visible");
    }

    activeBgLayer = activeBgLayer === "a" ? "b" : "a";
  }

  function renderCharacters(step) {
    const castList = Array.isArray(step.cast)
      ? step.cast
      : step.speaker
        ? [{ id: step.speaker, expression: step.expression || "neutral", position: step.position || "center" }]
        : [];

    const usedPositions = new Set();

    castList.forEach((member) => {
      const pos = member.position || "center";
      usedPositions.add(pos);
      const slot = el.slots[pos];
      if (!slot) return;

      const charDef = DATA.characters[member.id];
      if (!charDef) return;

      const exprKey = member.expression || Object.keys(charDef.expressions)[0];
      const exprDef = charDef.expressions[exprKey] || Object.values(charDef.expressions)[0];
      const isSpeaking = !step.speaker || step.speaker === member.id;
      const charToken = `${member.id}:${exprKey}`;

      slot.setAttribute("data-active", "true");
      slot.setAttribute("data-speaking", String(isSpeaking));
      slot.classList.add("is-visible");

      const visualEl = slot.querySelector(".char-visual");
      const badgeEl = slot.querySelector(".art-spec-char");

      if (slot.dataset.signature !== charToken) {
        slot.dataset.signature = charToken;
        const assetPath = `assets/characters/${exprDef.file}`;
        resolveSmartAsset(assetPath).then((realPath) => {
          if (slot.dataset.signature !== charToken) return;
          if (realPath) {
            visualEl.innerHTML = `<img src="${realPath}" alt="${charDef.name} — ${exprDef.label}">`;
            badgeEl.textContent = `${exprDef.file} [${exprDef.dimensions}]`;
          } else {
            visualEl.innerHTML = ART.renderCharacterSVG(member.id, exprKey);
            badgeEl.textContent = `${exprDef.file} [${exprDef.dimensions}]`;
          }
        });
      }
    });

    ["left", "center", "right"].forEach((pos) => {
      if (!usedPositions.has(pos)) {
        const slot = el.slots[pos];
        slot.setAttribute("data-active", "false");
        slot.classList.remove("is-visible");
      }
    });
  }

  function renderSpeakerHeader(step) {
    if (!step.speaker) {
      el.dialogueBox.removeAttribute("data-speaker");
      el.speakerPlate.hidden = true;
      el.expressionPill.hidden = true;
      return;
    }

    const charDef = DATA.characters[step.speaker];
    if (!charDef) return;

    el.dialogueBox.setAttribute("data-speaker", step.speaker);
    el.speakerPlate.hidden = false;
    el.speakerName.textContent = charDef.name;
    el.speakerRole.textContent = charDef.role;

    const exprKey = step.expression || Object.keys(charDef.expressions)[0];
    const exprDef = charDef.expressions[exprKey];
    if (exprDef) {
      el.expressionPill.hidden = false;
      el.expressionPill.textContent = exprDef.label;
    } else {
      el.expressionPill.hidden = true;
    }
  }

  /* =========================================================================
     TYPEWRITER-EFFECT
     ========================================================================= */
  function typeDialogueText(text, isNarration) {
    clearInterval(typewriterTimer);
    fullLineText = text;
    isTyping = true;
    el.dialogueText.classList.toggle("is-narration", isNarration);
    el.dialogueText.textContent = "";
    el.dialogueHint.textContent = "Klik of druk op Spatie om zin af te maken";
    el.nextIndicator.style.visibility = "hidden";

    let idx = 0;
    typewriterTimer = setInterval(() => {
      idx += 2;
      el.dialogueText.textContent = fullLineText.slice(0, idx);
      if (idx >= fullLineText.length) {
        finishTypingImmediate();
      }
    }, 18);
  }

  function finishTypingImmediate() {
    clearInterval(typewriterTimer);
    isTyping = false;
    el.dialogueText.textContent = fullLineText;
    el.dialogueHint.textContent = "Klik of druk op Spatie om verder te gaan";
    el.nextIndicator.style.visibility = "visible";
  }

  /* =========================================================================
     REISKAART, DAGBOEK, GALERIJ (INCL. FILMPJES), LOG & SAVE/LOAD
     ========================================================================= */
  async function renderMap() {
    el.mapGrid.innerHTML = "";
    const locations = Object.values(DATA.locations).filter((l) => !l.hiddenOnMap);

    for (const loc of locations) {
      const unlocked =
        typeof loc.isUnlocked === "function" ? loc.isUnlocked(state) : Boolean(loc.unlockedByDefault);
      const isCurrent = state.locationId === loc.id;
      const hasNew = unlocked && typeof loc.hasNewContent === "function" && loc.hasNewContent(state);

      const bgInfo = DATA.backgrounds[loc.bg];
      const thumbPath = bgInfo ? await resolveSmartAsset(`assets/backgrounds/${bgInfo.file}`) : null;
      const thumbHtml = thumbPath
        ? `<img src="${thumbPath}" alt="${loc.name}">`
        : ART.renderBackgroundSVG(loc.bg);

      let pillHtml = "";
      if (!unlocked) {
        pillHtml = `<span class="map-pill map-pill-locked">Vergrendeld</span>`;
      } else if (isCurrent) {
        pillHtml = `<span class="map-pill map-pill-current">Hier ben je</span>`;
      } else if (hasNew) {
        pillHtml = `<span class="map-pill map-pill-new">✦ Nieuw</span>`;
      }

      const card = document.createElement("button");
      card.type = "button";
      card.className = `map-card${isCurrent ? " is-current" : ""}`;
      card.disabled = !unlocked;

      card.innerHTML = `
        <div class="map-card-thumb">
          ${thumbHtml}
          <div class="map-card-badges">
            <span class="map-card-icon" aria-hidden="true">${loc.icon}</span>
            ${pillHtml}
          </div>
        </div>
        <div class="map-card-body">
          <div>
            <h3 class="map-card-title">${loc.name}</h3>
            <p class="map-card-desc">${unlocked ? loc.description : loc.lockHint}</p>
          </div>
          <div class="map-card-footer">
            ${unlocked ? `Aanwezig: ${loc.occupants || "—"}` : "Ontgrendel door verder te verkennen"}
          </div>
        </div>
      `;

      if (unlocked) {
        card.addEventListener("click", () => {
          if (AUDIO) AUDIO.stopSpeech();
          closeAllOverlays();
          const targetScene = loc.getSceneId(state);
          goToScene(targetScene, 0, true);
        });
      }

      el.mapGrid.appendChild(card);
    }
  }

  async function renderJournal() {
    const bondTargets = DATA.bondProfiles || [];
    const bondCards = await Promise.all(
      bondTargets.map(async (profile) => {
        const charDef = DATA.characters[profile.id];
        const score = state.bonds[profile.id] || 0;
        const met = Boolean(state.flags[profile.metFlag]);
        const defaultExpr = Object.values(charDef.expressions)[0];
        const imgPath = await resolveSmartAsset(`assets/characters/${defaultExpr.file}`);
        const avatarHtml = imgPath
          ? `<img src="${imgPath}" alt="${charDef.name}">`
          : ART.renderCharacterSVG(profile.id, Object.keys(charDef.expressions)[0]);

        const hearts = Array.from({ length: 5 }, (_, i) =>
          `<span class="${i < score ? "" : "bond-heart-empty"}">✦</span>`
        ).join("");

        const stageText = !met
          ? "Nog niet ontmoet in Aurelia."
          : score >= 4
            ? profile.highNote
            : score >= 2
              ? profile.midNote
              : profile.lowNote;

        return `
          <article class="entry-card bond-card">
            <div class="bond-avatar">${avatarHtml}</div>
            <div class="bond-info">
              <h3 class="entry-title">${charDef.name}</h3>
              <div class="entry-meta">${charDef.role}</div>
              <div class="bond-hearts" aria-label="Band: ${score} van 5">${hearts}</div>
              <p class="entry-body">${stageText}</p>
            </div>
          </article>`;
      })
    );
    el.bondsList.innerHTML = bondCards.join("");

    // Inventory
    el.countInventory.textContent = String(state.items.length);
    if (state.items.length === 0) {
      el.inventoryList.innerHTML = `<div class="empty-state">Je tas is nog leeg. Onderzoek je omgeving en spreek met de bewoners van Aurelia.</div>`;
    } else {
      el.inventoryList.innerHTML = state.items
        .map((id) => {
          const item = DATA.items[id];
          if (!item) return "";
          return `
            <article class="entry-card">
              <div class="entry-card-head">
                <span class="entry-icon" aria-hidden="true">${item.icon}</span>
                <div>
                  <h3 class="entry-title">${item.name}</h3>
                  <div class="entry-meta">${item.tag}</div>
                </div>
              </div>
              <p class="entry-body">${item.description}</p>
            </article>`;
        })
        .join("");
    }

    // Lore
    el.countLore.textContent = String(state.lore.length);
    if (state.lore.length === 0) {
      el.loreList.innerHTML = `<div class="empty-state">Je dagboek wacht op je eerste ontdekking in het dal van Aurelia.</div>`;
    } else {
      el.loreList.innerHTML = state.lore
        .map((id) => {
          const entry = DATA.lore[id];
          if (!entry) return "";
          return `
            <article class="entry-card">
              <div class="entry-card-head">
                <span class="entry-icon" aria-hidden="true">${entry.icon}</span>
                <div>
                  <h3 class="entry-title">${entry.title}</h3>
                  <div class="entry-meta">${entry.category}</div>
                </div>
              </div>
              <p class="entry-body">${entry.text}</p>
            </article>`;
        })
        .join("");
    }

    // Kompas
    el.compassStats.innerHTML = DATA.compassAxes
      .map((axis) => {
        const val = state.compass[axis.key] || 0;
        const pct = Math.min(100, Math.round((val / 8) * 100));
        return `
          <div class="compass-row">
            <div class="compass-row-top">
              <strong>${axis.label}</strong>
              <span>${val}</span>
            </div>
            <div class="compass-bar-track">
              <div class="compass-bar-fill" style="width: ${pct}%"></div>
            </div>
            <p class="entry-body" style="margin-top: 8px; font-size: 0.82rem;">${axis.desc}</p>
          </div>`;
      })
      .join("");
  }

  async function renderGallery() {
    el.galleryGrid.innerHTML = "";
    const entries = [];

    // Korte filmpjes eerst!
    for (const vid of DATA.videos || []) {
      const poster = vid.posterBg && DATA.backgrounds[vid.posterBg]
        ? await resolveSmartAsset(`assets/backgrounds/${DATA.backgrounds[vid.posterBg].file}`)
        : null;
      entries.push({
        type: "video",
        src: `assets/videos/${vid.file}`,
        thumb: poster,
        title: vid.title,
        subtitle: "Kort Filmpje · 720p",
        isPortrait: false
      });
    }

    for (const bgInfo of Object.values(DATA.backgrounds)) {
      const path = await resolveSmartAsset(`assets/backgrounds/${bgInfo.file}`);
      if (path) {
        entries.push({
          type: "image",
          src: path,
          thumb: path,
          title: bgInfo.label,
          subtitle: "Locatie-illustratie",
          isPortrait: false
        });
      }
    }

    for (const charDef of Object.values(DATA.characters)) {
      for (const exprDef of Object.values(charDef.expressions)) {
        const path = await resolveSmartAsset(`assets/characters/${exprDef.file}`);
        if (path) {
          entries.push({
            type: "image",
            src: path,
            thumb: path,
            title: charDef.name,
            subtitle: `${charDef.role} · ${exprDef.label}`,
            isPortrait: true
          });
        }
      }
    }

    entries.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "gallery-card";
      card.innerHTML = `
        <div class="gallery-thumb${item.isPortrait ? " is-portrait" : ""}">
          ${item.thumb ? `<img src="${item.thumb}" alt="${escapeHtml(item.title)}">` : ""}
          ${item.type === "video" ? `<span class="gallery-video-badge">▶ Film</span>` : ""}
        </div>
        <div class="gallery-label">
          <strong>${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.subtitle)}</span>
        </div>
      `;
      card.addEventListener("click", () => openLightbox(item));
      el.galleryGrid.appendChild(card);
    });
  }

  function openLightbox(item) {
    el.lightboxCaption.textContent = `${item.title} — ${item.subtitle}`;
    if (item.type === "video") {
      el.lightboxImg.hidden = true;
      el.lightboxVideo.hidden = false;
      el.lightboxVideo.src = item.src;
      el.lightboxVideo.currentTime = 0;
      el.lightboxVideo.play().catch(() => {});
    } else {
      el.lightboxVideo.pause();
      el.lightboxVideo.hidden = true;
      el.lightboxImg.hidden = false;
      el.lightboxImg.src = item.src;
      el.lightboxImg.alt = item.title;
    }
    el.lightbox.classList.add("is-open");
    el.lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    el.lightboxVideo.pause();
    el.lightboxVideo.removeAttribute("src");
    el.lightbox.classList.remove("is-open");
    el.lightbox.setAttribute("aria-hidden", "true");
  }

  function renderLog() {
    if (state.history.length === 0) {
      el.logEntries.innerHTML = `<div class="empty-state">Nog geen dialogen in deze sessie.</div>`;
      return;
    }

    el.logEntries.innerHTML = state.history
      .slice(-60)
      .reverse()
      .map(
        (entry) => `
          <div class="log-item">
            <div class="log-speaker">${escapeHtml(entry.speaker)}</div>
            <p class="log-text">${escapeHtml(entry.text)}</p>
          </div>`
      )
      .join("");
  }

  function pushHistory(step) {
    const speakerName = step.speaker && DATA.characters[step.speaker]
      ? DATA.characters[step.speaker].name
      : "Verteller";
    const last = state.history[state.history.length - 1];
    if (last && last.speaker === speakerName && last.text === step.text) return;
    state.history.push({ speaker: speakerName, text: step.text });
    if (state.history.length > 120) state.history.shift();
  }

  /* =========================================================================
     SAVE / LOAD (localStorage)
     ========================================================================= */
  function readSlotData(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveToKey(key, silent = false) {
    try {
      const loc = DATA.locations[state.locationId];
      const payload = {
        savedAt: new Date().toISOString(),
        locationName: loc ? loc.name : state.locationId,
        itemCount: state.items.length,
        loreCount: state.lore.length,
        state
      };
      localStorage.setItem(key, JSON.stringify(payload));
      if (!silent) showToast("💾 Voortgang opgeslagen.");
      refreshTitleScreenButtons();
      return true;
    } catch (err) {
      console.warn("Kon niet opslaan in localStorage:", err);
      if (!silent) showToast("Opslaan mislukt (browseropslag niet beschikbaar).");
      return false;
    }
  }

  function loadFromKey(key) {
    const data = readSlotData(key);
    if (!data || !data.state) return false;
    state = Object.assign(createFreshState(), data.state);
    state.bonds = Object.assign({ sylva: 0, mireille: 0, isolde: 0, bram: 0 }, data.state.bonds || {});
    currentBgKey = null;
    closeAllOverlays();
    hideTitleScreen();
    renderJournal();
    goToScene(state.sceneId, state.stepIndex, false);
    return true;
  }

  function deleteSlotKey(key) {
    try {
      localStorage.removeItem(key);
      renderSaveSlots();
      refreshTitleScreenButtons();
      showToast("Save-slot gewist.");
    } catch {
      // negeer
    }
  }

  function renderSaveSlots() {
    el.saveSlotsList.innerHTML = "";
    const isInGame = !el.titleScreen.classList.contains("is-visible");

    const slotsConfig = [
      { key: AUTOSAVE_KEY, title: "Automatische Save", canManualSave: false },
      ...MANUAL_SLOTS.map((n) => ({
        key: `${STORAGE_PREFIX}slot_${n}`,
        title: `Save-slot ${n}`,
        canManualSave: true
      }))
    ];

    slotsConfig.forEach((slotCfg) => {
      const saved = readSlotData(slotCfg.key);
      const row = document.createElement("div");
      row.className = "save-slot";

      const metaText = saved
        ? `${saved.locationName} · ${formatDate(saved.savedAt)} · ${saved.itemCount} voorwerpen, ${saved.loreCount} lore`
        : "Leeg slot";

      row.innerHTML = `
        <div class="save-slot-info">
          <h3 class="save-slot-name">${slotCfg.title}</h3>
          <p class="save-slot-meta">${metaText}</p>
        </div>
        <div class="save-slot-actions"></div>
      `;

      const actions = row.querySelector(".save-slot-actions");

      if (slotCfg.canManualSave) {
        const saveBtn = document.createElement("button");
        saveBtn.type = "button";
        saveBtn.className = "small-btn";
        saveBtn.textContent = saved ? "Overschrijven" : "Opslaan";
        saveBtn.disabled = !isInGame;
        saveBtn.addEventListener("click", () => {
          saveToKey(slotCfg.key, false);
          renderSaveSlots();
        });
        actions.appendChild(saveBtn);
      }

      const loadBtn = document.createElement("button");
      loadBtn.type = "button";
      loadBtn.className = "small-btn small-btn-secondary";
      loadBtn.textContent = "Laden";
      loadBtn.disabled = !saved;
      loadBtn.addEventListener("click", () => {
        if (loadFromKey(slotCfg.key)) showToast(`📂 ${slotCfg.title} geladen.`);
      });
      actions.appendChild(loadBtn);

      if (saved) {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "small-btn small-btn-danger";
        delBtn.textContent = "Wissen";
        delBtn.addEventListener("click", () => deleteSlotKey(slotCfg.key));
        actions.appendChild(delBtn);
      }

      el.saveSlotsList.appendChild(row);
    });
  }

  function refreshTitleScreenButtons() {
    el.btnTitleContinue.hidden = !readSlotData(AUTOSAVE_KEY);
  }

  /* =========================================================================
     OVERLAYS, BADGES, TOASTS & HELPERS
     ========================================================================= */
  function toggleOverlay(id) {
    if (activeOverlayId === id) closeAllOverlays();
    else openOverlay(id);
  }

  function openOverlay(id) {
    closeAllOverlays();
    activeOverlayId = id;

    if (id === "modal-map") {
      renderMap();
      el.modalMap.classList.add("is-open");
      el.modalMap.setAttribute("aria-hidden", "false");
    } else if (id === "drawer-journal") {
      state.unreadJournal = 0;
      updateHudBadges();
      renderJournal();
      el.drawerJournal.classList.add("is-open");
      el.drawerJournal.setAttribute("aria-hidden", "false");
    } else if (id === "modal-gallery") {
      renderGallery();
      el.modalGallery.classList.add("is-open");
      el.modalGallery.setAttribute("aria-hidden", "false");
    } else if (id === "modal-save") {
      renderSaveSlots();
      el.modalSave.classList.add("is-open");
      el.modalSave.setAttribute("aria-hidden", "false");
    } else if (id === "modal-log") {
      renderLog();
      el.modalLog.classList.add("is-open");
      el.modalLog.setAttribute("aria-hidden", "false");
    }
  }

  function closeAllOverlays() {
    activeOverlayId = null;
    [el.modalMap, el.modalGallery, el.modalSave, el.modalLog, el.drawerJournal].forEach((node) => {
      node.classList.remove("is-open");
      node.setAttribute("aria-hidden", "true");
    });
  }

  function setUiHidden(hidden) {
    el.root.setAttribute("data-ui-hidden", String(hidden));
    el.btnRestoreUi.hidden = !hidden;
    if (hidden) closeAllOverlays();
  }

  function updateHudBadges() {
    const newLocs = Object.values(DATA.locations).filter((loc) => {
      if (loc.hiddenOnMap) return false;
      const unlocked =
        typeof loc.isUnlocked === "function" ? loc.isUnlocked(state) : Boolean(loc.unlockedByDefault);
      return unlocked && typeof loc.hasNewContent === "function" && loc.hasNewContent(state);
    }).length;

    el.badgeMap.hidden = newLocs === 0;
    el.badgeMap.textContent = String(newLocs);

    el.badgeJournal.hidden = state.unreadJournal === 0;
    el.badgeJournal.textContent = String(state.unreadJournal);
  }

  function flashLocationBanner(title, subtitle) {
    clearTimeout(bannerTimeout);
    el.locationBannerTitle.textContent = title;
    el.locationBannerSubtitle.textContent = subtitle || "";

    // Op smalle of lage schermen is er geen ruimte voor banner én toasts naast
    // elkaar; de locatiepil in de bovenbalk blijft de locatie permanent tonen.
    if (window.innerWidth <= 820 || window.innerHeight <= 520) {
      el.locationBanner.classList.remove("is-visible");
      el.locationBanner.setAttribute("aria-hidden", "true");
      return;
    }

    el.locationBanner.classList.add("is-visible");
    el.locationBanner.setAttribute("aria-hidden", "false");

    bannerTimeout = setTimeout(() => {
      el.locationBanner.classList.remove("is-visible");
      el.locationBanner.setAttribute("aria-hidden", "true");
    }, 3200);
  }

  function showToast(message, kind = "default") {
    const item = document.createElement("div");
    const kindClass = kind === "lore" ? " toast-lore" : kind === "bond" ? " toast-bond" : "";
    item.className = `toast-item${kindClass}`;
    item.textContent = message;
    el.toastContainer.appendChild(item);

    // Nooit meer dan drie meldingen tegelijk: de oudste wijkt.
    while (el.toastContainer.children.length > 3) {
      el.toastContainer.firstElementChild.remove();
    }

    setTimeout(() => {
      item.style.opacity = "0";
      item.style.transition = "opacity 0.35s ease";
      setTimeout(() => item.remove(), 360);
    }, 3400);
  }

  function formatDate(iso) {
    try {
      return new Intl.DateTimeFormat("nl-BE", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  init();
})();
