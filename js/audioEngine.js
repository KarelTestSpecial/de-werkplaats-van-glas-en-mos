/**
 * audioEngine.js
 * ---------------------------------------------------------------------------
 * Volledig client-side Audio-, Muziek-, Geluidseffecten- & Nederlandse TTS-systeem
 * voor "De Werkplaats van Glas en Mos".
 *
 * - Procedurele fantasy-soundtrack per locatie (Web Audio API: harp/luit,
 *   warme pads, kristalbelletjes, regen/haardvuur/bries-ambience)
 * - Zachte, tastbare geluidseffecten voor keuzes, voorwerpen, lore, banden & reizen
 * - Nederlandse Text-to-Speech met een eigen, vooraf gerenderde stem per personage
 *   (MP3's in assets/audio/voices/, gemaakt met Gemini TTS). De Web Speech API
 *   dient enkel als fallback wanneer een bestand ontbreekt. Automatische
 *   muziek-ducking tijdens het voorlezen.
 */

window.AUDIO_ENGINE = (() => {
  "use strict";

  const PREFS_KEY = "glas_en_mos_audio_prefs_v2";

  let ctx = null;
  let masterGain = null;
  let musicGain = null;
  let sfxGain = null;
  let ambienceGain = null;
  let delayNode = null;
  let delayFeedback = null;

  let currentMood = null;
  let musicInterval = null;
  let ambienceInterval = null;
  let activePadNodes = [];
  let activeNoiseNode = null;
  let isDucking = false;
  let voiceAudio = null;

  const prefs = loadPrefs();

  function loadPrefs() {
    try {
      const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
      return {
        music: saved.music !== undefined ? Boolean(saved.music) : true,
        sfx: saved.sfx !== undefined ? Boolean(saved.sfx) : true,
        tts: saved.tts !== undefined ? Boolean(saved.tts) : true
      };
    } catch {
      return { music: true, sfx: true, tts: true };
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // negeer
    }
  }

  function ensureContext() {
    if (ctx) {
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return true;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    ctx = new AudioCtx();

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.85;
    masterGain.connect(ctx.destination);

    musicGain = ctx.createGain();
    musicGain.gain.value = prefs.music ? 0.34 : 0.0001;
    musicGain.connect(masterGain);

    ambienceGain = ctx.createGain();
    ambienceGain.gain.value = prefs.music ? 0.22 : 0.0001;
    ambienceGain.connect(masterGain);

    sfxGain = ctx.createGain();
    sfxGain.gain.value = prefs.sfx ? 0.48 : 0.0001;
    sfxGain.connect(masterGain);

    // Zachte dromerige echo/reverb-lus voor harp & kristallen
    delayNode = ctx.createDelay(1.2);
    delayNode.delayTime.value = 0.38;
    delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.32;
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.value = 2100;

    delayNode.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delayNode);
    delayFilter.connect(musicGain);

    return true;
  }

  /* =========================================================================
     MUZIEKTHEMA'S PER LOCATIE (HARMONISCHE SCHALEN & SFEER)
     ========================================================================= */
  const MOODS = {
    title: {
      pad: [146.83, 220.0, 293.66, 369.99], // Dmaj7 warm & mysterieus
      scale: [293.66, 329.63, 369.99, 440.0, 554.37, 587.33, 659.25],
      tempoMs: 1450,
      wave: "triangle",
      ambience: "breeze"
    },
    archive: {
      pad: [146.83, 220.0, 261.63], // D mineur 7 melancholisch
      scale: [293.66, 329.63, 349.23, 440.0, 523.25, 587.33],
      tempoMs: 1650,
      wave: "sine",
      ambience: "rain"
    },
    forest: {
      pad: [164.81, 246.94, 293.66, 369.99], // E mineur 9 sprookjesachtig
      scale: [329.63, 369.99, 392.0, 493.88, 587.33, 659.25, 739.99],
      tempoMs: 1300,
      wave: "sine",
      ambience: "breeze"
    },
    tavern: {
      pad: [196.0, 246.94, 293.66], // G majeur warm haardvuur
      scale: [293.66, 329.63, 392.0, 440.0, 493.88, 587.33, 659.25],
      tempoMs: 1050,
      wave: "triangle",
      ambience: "hearth"
    },
    conservatory: {
      pad: [185.0, 233.08, 277.18, 349.23], // F# maj7 romantisch dromerig
      scale: [369.99, 415.3, 466.16, 554.37, 622.25, 739.99, 830.61],
      tempoMs: 1500,
      wave: "sine",
      ambience: "water"
    },
    ruins: {
      pad: [130.81, 196.0, 246.94, 329.63], // C maj7 kristalkathedraal
      scale: [261.63, 329.63, 392.0, 493.88, 523.25, 659.25, 783.99],
      tempoMs: 1400,
      wave: "sine",
      ambience: "crystal"
    },
    bridge: {
      pad: [174.61, 220.0, 261.63, 329.63], // F maj9 dageraad
      scale: [349.23, 392.0, 440.0, 523.25, 659.25, 698.46, 783.99],
      tempoMs: 1220,
      wave: "triangle",
      ambience: "breeze"
    }
  };

  function stopCurrentMusic() {
    clearInterval(musicInterval);
    clearInterval(ambienceInterval);
    musicInterval = null;
    ambienceInterval = null;

    if (ctx) {
      const now = ctx.currentTime;
      activePadNodes.forEach(({ osc, gain }) => {
        try {
          gain.gain.cancelScheduledValues(now);
          gain.gain.setTargetAtTime(0.0001, now, 0.45);
          osc.stop(now + 1.6);
        } catch {
          // negeer
        }
      });
      if (activeNoiseNode) {
        try {
          activeNoiseNode.gain.gain.setTargetAtTime(0.0001, now, 0.4);
          activeNoiseNode.src.stop(now + 1.4);
        } catch {
          // negeer
        }
        activeNoiseNode = null;
      }
    }
    activePadNodes = [];
  }

  function startPad(freqs) {
    if (!ctx) return;
    const now = ctx.currentTime;
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.value = f;
      osc.detune.value = idx % 2 === 0 ? -4 : 4;

      filter.type = "lowpass";
      filter.frequency.value = 620 + idx * 90;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.065 / Math.sqrt(freqs.length), now + 2.4);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(musicGain);
      osc.start(now);

      activePadNodes.push({ osc, gain });
    });
  }

  function playPluckedNote(freq, wave = "triangle", duration = 1.9, volume = 0.14) {
    if (!ctx || !prefs.music) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(musicGain);
    gain.connect(delayNode);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  function startNoiseAmbience(kind) {
    if (!ctx) return;
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Zachte roze/bruine ruis
      data[i] = (lastOut + 0.04 * white) / 1.04;
      lastOut = data[i];
      data[i] *= 2.8;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const now = ctx.currentTime;

    if (kind === "rain") {
      filter.type = "bandpass";
      filter.frequency.value = 1100;
      filter.Q.value = 0.6;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 1.8);
    } else if (kind === "hearth") {
      filter.type = "lowpass";
      filter.frequency.value = 340;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.16, now + 1.5);
      // Zachte knetterende vonkjes
      ambienceInterval = setInterval(() => {
        if (!ctx || !prefs.music || Math.random() > 0.55) return;
        playFireCrackle();
      }, 420);
    } else if (kind === "water") {
      filter.type = "bandpass";
      filter.frequency.value = 640;
      filter.Q.value = 1.1;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 1.8);
      ambienceInterval = setInterval(() => {
        if (!ctx || !prefs.music || Math.random() > 0.45) return;
        const f = 920 + Math.random() * 520;
        playPluckedNote(f, "sine", 0.55, 0.035);
      }, 1700);
    } else if (kind === "crystal") {
      filter.type = "highpass";
      filter.frequency.value = 1800;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 2.0);
      ambienceInterval = setInterval(() => {
        if (!ctx || !prefs.music || Math.random() > 0.5) return;
        const notes = [1046.5, 1318.5, 1567.98, 1975.53];
        playPluckedNote(notes[Math.floor(Math.random() * notes.length)], "sine", 2.4, 0.038);
      }, 2400);
    } else {
      // bries
      filter.type = "lowpass";
      filter.frequency.value = 460;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 1.8);
    }

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ambienceGain);
    src.start(now);
    activeNoiseNode = { src, gain };
  }

  function playFireCrackle() {
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(900 + Math.random() * 1400, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.045);
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(gain);
    gain.connect(ambienceGain);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  function setMood(moodKey) {
    const resolved = MOODS[moodKey] ? moodKey : "forest";
    if (resolved === currentMood && activePadNodes.length > 0) return;
    currentMood = resolved;

    if (!prefs.music) return;
    if (!ensureContext()) return;

    stopCurrentMusic();
    const cfg = MOODS[resolved];
    startPad(cfg.pad);
    startNoiseAmbience(cfg.ambience);

    let step = 0;
    const pattern = [0, 2, 4, 3, 5, 4, 2, 6];
    playPluckedNote(cfg.scale[0], cfg.wave, 2.2, 0.12);

    musicInterval = setInterval(() => {
      if (!ctx || !prefs.music) return;
      if (Math.random() < 0.16) return; // af en toe ademruimte
      const idx = pattern[step % pattern.length] % cfg.scale.length;
      const freq = cfg.scale[idx];
      const octaveShift = Math.random() < 0.22 ? 2 : 1;
      playPluckedNote(freq * octaveShift, cfg.wave, 2.1, octaveShift === 2 ? 0.065 : 0.12);
      step += 1;
    }, cfg.tempoMs);
  }

  function unlockAudio(initialMood = "title") {
    if (!ensureContext()) return;
    updateGains();
    if (prefs.music && activePadNodes.length === 0) {
      setMood(currentMood || initialMood);
    }
  }

  function updateGains() {
    if (!ctx) return;
    const now = ctx.currentTime;
    const targetMusic = prefs.music ? (isDucking ? 0.11 : 0.34) : 0.0001;
    const targetAmb = prefs.music ? (isDucking ? 0.08 : 0.22) : 0.0001;
    musicGain.gain.setTargetAtTime(targetMusic, now, 0.22);
    ambienceGain.gain.setTargetAtTime(targetAmb, now, 0.22);
    sfxGain.gain.setTargetAtTime(prefs.sfx ? 0.48 : 0.0001, now, 0.1);
  }

  /* =========================================================================
     GELUIDSEFFECTEN (SFX)
     ========================================================================= */
  function playSfx(kind) {
    if (!prefs.sfx) return;
    if (!ensureContext()) return;
    const now = ctx.currentTime;

    const tone = (freq, startOffset, dur, vol, type = "sine", slideTo = null) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + startOffset + dur);
      }
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.linearRampToValueAtTime(vol, now + startOffset + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);
      osc.connect(gain);
      gain.connect(sfxGain);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur + 0.03);
    };

    switch (kind) {
      case "click":
        tone(520, 0, 0.09, 0.12, "triangle", 420);
        break;
      case "choice":
        tone(440, 0, 0.16, 0.14, "sine");
        tone(659.25, 0.05, 0.26, 0.12, "triangle");
        break;
      case "item":
        tone(587.33, 0, 0.28, 0.16, "triangle");
        tone(739.99, 0.09, 0.32, 0.16, "triangle");
        tone(880.0, 0.18, 0.45, 0.18, "sine");
        tone(1174.66, 0.28, 0.65, 0.14, "sine");
        break;
      case "lore":
        tone(392.0, 0, 0.3, 0.14, "sine");
        tone(587.33, 0.12, 0.48, 0.14, "sine");
        break;
      case "bond":
        // Warm, betoverend romantisch maj7-akkoord
        tone(440.0, 0, 0.9, 0.13, "sine");
        tone(554.37, 0.08, 0.95, 0.12, "sine");
        tone(659.25, 0.16, 1.0, 0.12, "triangle");
        tone(830.61, 0.25, 1.15, 0.11, "sine");
        break;
      case "travel":
        tone(280, 0, 0.45, 0.14, "sine", 560);
        tone(420, 0.12, 0.55, 0.11, "triangle", 640);
        break;
      case "portal":
        tone(220, 0, 1.1, 0.18, "sine", 440);
        tone(329.63, 0.15, 1.2, 0.15, "triangle", 659.25);
        tone(587.33, 0.35, 1.4, 0.12, "sine", 880);
        break;
      default:
        break;
    }
  }

  /* =========================================================================
     NEDERLANDSE TEXT-TO-SPEECH (WEB SPEECH API)
     ========================================================================= */
  const VOICE_PROFILES = {
    narrator: { pitch: 0.97, rate: 0.97, preferMale: false },
    lina: { pitch: 1.08, rate: 1.01, preferMale: false },
    sylva: { pitch: 1.15, rate: 0.9, preferMale: false },
    mireille: { pitch: 1.02, rate: 1.03, preferMale: false },
    isolde: { pitch: 0.93, rate: 0.95, preferMale: false },
    bram: { pitch: 0.76, rate: 0.91, preferMale: true }
  };

  let cachedVoices = [];

  function refreshVoices() {
    if (!("speechSynthesis" in window)) return;
    cachedVoices = window.speechSynthesis.getVoices() || [];
  }

  if ("speechSynthesis" in window) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  function pickDutchVoice(preferMale) {
    if (cachedVoices.length === 0) refreshVoices();
    const dutch = cachedVoices.filter((v) => /^nl(-|_)?/i.test(v.lang));
    if (dutch.length === 0) return null;

    if (preferMale) {
      const maleMatch = dutch.find((v) => /male|maarten|frank|xander|ruben|coen|daan/i.test(v.name));
      if (maleMatch) return maleMatch;
    } else {
      const femaleMatch = dutch.find((v) => /female|claire|ellen|lotte|fenna|colette|google nederlands/i.test(v.name));
      if (femaleMatch) return femaleMatch;
    }
    return dutch[0];
  }

  function stopSpeech() {
    if (voiceAudio) {
      voiceAudio.onended = null;
      voiceAudio.onerror = null;
      voiceAudio.onplaying = null;
      voiceAudio.pause();
      voiceAudio.currentTime = 0;
      voiceAudio = null;
    }
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // negeer
      }
    }
    isDucking = false;
    updateGains();
  }

  /* FNV-1a 32-bit over genormaliseerde tekst — identiek aan
     tools/render_voices.py, zodat de engine het juiste bestand vindt. */
  function voiceHash(text) {
    let h = 0x811c9dc5;
    const s = String(text || "").trim().replace(/\s+/g, " ");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(16).padStart(8, "0");
  }

  function voiceFileFor(text, speakerId) {
    return `assets/audio/voices/${speakerId || "narrator"}_${voiceHash(text)}.mp3`;
  }

  function speakLine(text, speakerId = null, force = false) {
    if (!text) return false;
    if (!force && !prefs.tts) return false;
    stopSpeech();

    let fellBack = false;
    const fallback = () => {
      if (fellBack) return;
      fellBack = true;
      if (voiceAudio) {
        voiceAudio.onended = null;
        voiceAudio.onerror = null;
        voiceAudio.onplaying = null;
        voiceAudio.pause();
        voiceAudio = null;
      }
      speakWithBrowser(text, speakerId, true);
    };

    const audio = new Audio(voiceFileFor(text, speakerId));
    audio.preload = "auto";
    audio.onplaying = () => { isDucking = true; updateGains(); };
    audio.onended = () => {
      isDucking = false;
      voiceAudio = null;
      updateGains();
    };
    audio.onerror = fallback;
    voiceAudio = audio;
    try {
      const p = audio.play();
      if (p && typeof p.catch === "function") p.catch(fallback);
    } catch {
      fallback();
    }
    return true;
  }

  function speakWithBrowser(text, speakerId = null, force = false) {
    if (!("speechSynthesis" in window)) return false;
    if (!force && !prefs.tts) return false;
    if (!text) return false;

    stopSpeech();

    const cleanText = String(text).replace(/[«»„“"']/g, "").trim();
    const utter = new SpeechSynthesisUtterance(cleanText);
    const profile = VOICE_PROFILES[speakerId || "narrator"] || VOICE_PROFILES.narrator;
    const voice = pickDutchVoice(profile.preferMale);

    utter.lang = voice ? voice.lang : "nl-NL";
    if (voice) utter.voice = voice;
    utter.pitch = profile.pitch;
    utter.rate = profile.rate;
    utter.volume = 0.95;

    utter.onstart = () => {
      isDucking = true;
      updateGains();
    };
    utter.onend = () => {
      isDucking = false;
      updateGains();
    };
    utter.onerror = () => {
      isDucking = false;
      updateGains();
    };

    try {
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      return false;
    }
  }

  /* =========================================================================
     TOGGLES & STATUS
     ========================================================================= */
  function toggleMusic() {
    prefs.music = !prefs.music;
    savePrefs();
    if (prefs.music) {
      ensureContext();
      updateGains();
      setMood(currentMood || "forest");
    } else {
      stopCurrentMusic();
      updateGains();
    }
    return prefs.music;
  }

  function toggleSfx() {
    prefs.sfx = !prefs.sfx;
    savePrefs();
    updateGains();
    if (prefs.sfx) playSfx("click");
    return prefs.sfx;
  }

  function toggleTts() {
    prefs.tts = !prefs.tts;
    savePrefs();
    if (!prefs.tts) stopSpeech();
    return prefs.tts;
  }

  function getPrefs() {
    return { ...prefs };
  }

  /* Voorlezen van één losse tekst (keuze-opties), zonder de hoofdvoorlees-
     status te veranderen. Geeft true als er audio gestart is. */
  function speakOnce(text, speakerId = null) {
    return speakLine(text, speakerId, true);
  }

  return {
    unlockAudio,
    setMood,
    playSfx,
    speakLine,
    speakOnce,
    stopSpeech,
    toggleMusic,
    toggleSfx,
    toggleTts,
    getPrefs
  };
})();
