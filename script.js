const BIRTHDAY_PASSWORD = "07302006";
const HOME_ANCHOR = "home";
const ADOBO_POPUP_TEXT = "AHA! You Choose Langga🥰";
const LANGGA_GIF_URL = "https://media.tenor.com/HcAhDGxI0PAAAAAM/running-cat-cat-run.gif";
const ADOBO_GIF_URL = "https://media.tenor.com/qs7Xd9rvjnsAAAAM/kiss-blow-kiss.gif";
const LANGGA_POPUP_TEXT = "OTW";
const CHOICE_POPUP_DURATION = 5000;
const GALLERY_COUNT = 10;
const LOCK_ERROR_TEXT = "Oops! That's not your birthday.";
const STITCH_MESSAGES = [
  "Happy Birthday!",
  "I love you!",
  "You deserve everything!",
  "Smile!",
  "Make a wish!",
];

const LETTER_TEXT = [
  "I am so thankful for you and for every little moment that makes my life brighter.",
  "You are beautiful, kind, and endlessly inspiring. I hope you always see yourself the way I see you.",
  "I am proud of everything you do and the dreams you keep chasing. I will always support you.",
  "May your birthday bring you happiness, success, peace, good health, and endless smiles.",
  "Thank you for making my life brighter. I hope we celebrate many more birthdays together.",
  "I love you forever. Happy Birthday, My Love.",
  "Love, Elger",
].join("\n\n");

const tracks = [
  { name: "Happy Birthday", tempo: 118, wave: "sine", octave: 0 },
  { name: "Dreamy Bells", tempo: 106, wave: "triangle", octave: 12 },
  { name: "Soft Waltz", tempo: 126, wave: "sawtooth", octave: -12 },
];

const melody = [
  ["C4", 0.45], ["C4", 0.18], ["D4", 0.62], ["C4", 0.62], ["F4", 0.62], ["E4", 1.0],
  ["C4", 0.45], ["C4", 0.18], ["D4", 0.62], ["C4", 0.62], ["G4", 0.62], ["F4", 1.0],
  ["C4", 0.45], ["C4", 0.18], ["C5", 0.62], ["A4", 0.62], ["F4", 0.62], ["E4", 0.62], ["D4", 1.0],
  ["Bb4", 0.45], ["Bb4", 0.18], ["A4", 0.62], ["F4", 0.62], ["G4", 0.62], ["F4", 1.0],
];

const MEDIA_ITEMS = [
  { src: "pic.jpg", type: "image" },
  { src: "vid.mp4", type: "video" },
];

const state = {
  unlocked: false,
  candlesOut: false,
  musicPlaying: false,
  muted: false,
  currentTrack: 0,
  highlightTimer: null,
  randomEffectTimer: null,
  stitchTimer: null,
  fireworksTimer: null,
  visualizerFrame: null,
  songTimer: null,
  noteIndex: 0,
  audioReady: false,
  volume: 0.8,
  carouselIndex: 0,
  carouselScrollFrame: null,
  choiceSequenceTimer: null,
  choiceSequenceRedirectTimer: null,
};

const els = {
  lockScreen: document.getElementById("lockScreen"),
  appMain: document.getElementById("home"),
  unlockForm: document.getElementById("unlockForm"),
  birthdayCode: document.getElementById("birthdayCode"),
  lockFeedback: document.getElementById("lockFeedback"),
  lockFeedbackTitle: document.getElementById("lockFeedbackTitle"),
  lockFeedbackCopy: document.getElementById("lockFeedbackCopy"),
  floatField: document.getElementById("floatField"),
  twinkles: document.getElementById("twinkles"),
  fireworksLayer: document.getElementById("fireworksLayer"),
  sparkleLayer: document.getElementById("sparkleLayer"),
  heartLayer: document.getElementById("heartLayer"),
  roomDim: document.getElementById("roomDim"),
  carouselViewport: document.getElementById("carouselViewport"),
  carouselTrack: document.getElementById("carouselTrack"),
  carouselPrev: document.getElementById("carouselPrev"),
  carouselNext: document.getElementById("carouselNext"),
  carouselDots: document.getElementById("carouselDots"),
  carouselCounter: document.getElementById("carouselCounter"),
  carouselCaption: document.getElementById("carouselCaption"),
  lightboxOverlay: document.getElementById("lightboxOverlay"),
  lightboxImage: document.getElementById("lightboxImage"),
  lightboxCaption: document.getElementById("lightboxCaption"),
  lightboxClose: document.getElementById("lightboxClose"),
  cakeButton: document.getElementById("cakeButton"),
  cakeMessage: document.getElementById("cakeMessage"),
  wishVideo: document.querySelector(".wish-video"),
  candles: document.getElementById("candles"),
  stitchWidget: document.getElementById("stitchWidget"),
  stitchBubble: document.getElementById("stitchBubble"),
  envelopeCard: document.getElementById("envelopeCard"),
  letterCopy: document.getElementById("letterCopy"),
  foodModal: document.getElementById("foodModal"),
  foodOptions: document.getElementById("foodOptions"),
  favoriteFoodNote: document.getElementById("favoriteFoodNote"),
  choiceSequenceModal: document.getElementById("choiceSequenceModal"),
  choiceSequenceMessage: document.getElementById("choiceSequenceMessage"),
  choiceSequenceOtwText: document.getElementById("choiceSequenceOtwText"),
  choiceSequenceGif: document.getElementById("choiceSequenceGif"),
  playPause: document.getElementById("playPause"),
  prevTrack: document.getElementById("prevTrack"),
  nextTrack: document.getElementById("nextTrack"),
  muteToggle: document.getElementById("muteToggle"),
  volumeSlider: document.getElementById("volumeSlider"),
  musicStatus: document.getElementById("musicStatus"),
  musicNow: document.getElementById("musicNow"),
  trackName: document.getElementById("trackName"),
  visualizer: document.getElementById("visualizer"),
  heroTitle: document.getElementById("heroTitle"),
  letterScroll: document.getElementById("letterScroll"),
};

let audioContext = null;
let masterGain = null;
let musicGain = null;
let effectGain = null;
let musicNodes = [];
let musicTimer = null;
let visualizerLevels = new Array(12).fill(0.2);
let letterTypingStarted = false;

function initTextAnimation() {
  const title = els.heroTitle;
  const words = title.textContent.trim().split(/\s+/);
  const main = words.shift();
  const name = words.join(" ");
  title.innerHTML = `${main} <span>${name}</span>`;
  Array.from(title.childNodes).forEach((node, index) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const span = document.createElement("span");
      span.className = "hero-word";
      span.textContent = node.textContent;
      span.style.setProperty("--word-index", index);
      title.replaceChild(span, node);
    }
  });
}

function createTwinkles() {
  const total = 54;
  for (let i = 0; i < total; i += 1) {
    const dot = document.createElement("span");
    dot.className = "twinkle";
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.animationDelay = `${Math.random() * 4}s`;
    dot.style.animationDuration = `${3 + Math.random() * 4}s`;
    dot.style.transform = `scale(${0.6 + Math.random() * 1.4})`;
    els.twinkles.appendChild(dot);
  }
}

function createFloatingDecorations() {
  const symbols = ["cake", "heart", "balloon", "gift", "sparkle", "stars", "flowers", "stitch"];
  const count = 180;
  for (let i = 0; i < count; i += 1) {
    const item = document.createElement("span");
    const type = symbols[i % symbols.length];
    item.className = `float-item ${type}`;
    item.style.left = `${Math.random() * 100}%`;
    item.style.setProperty("--size", `${14 + Math.random() * 26}px`);
    item.style.setProperty("--opacity", `${0.16 + Math.random() * 0.45}`);
    item.style.setProperty("--duration", `${16 + Math.random() * 16}s`);
    item.style.setProperty("--drift", `${-50 + Math.random() * 100}px`);
    item.style.animationDelay = `${-Math.random() * 24}s`;
    els.floatField.appendChild(item);
  }
}

function createMediaCarousel() {
  if (!els.carouselTrack || !els.carouselDots || !els.carouselCounter || !els.carouselCaption) {
    return;
  }

  els.carouselTrack.innerHTML = "";
  els.carouselDots.innerHTML = "";

  MEDIA_ITEMS.forEach((item, index) => {
    const slide = document.createElement("article");
    slide.className = "carousel-slide";
    slide.dataset.index = String(index);

    const frame = document.createElement("div");
    frame.className = "carousel-frame";
    let media;
    if (item.type === "video") {
      media = document.createElement("video");
      media.className = "carousel-media carousel-video";
      media.src = item.src;
      media.muted = true;
      media.loop = true;
      media.playsInline = true;
      media.autoplay = true;
      media.preload = "metadata";
    } else {
      media = document.createElement("img");
      media.className = "carousel-media carousel-image";
      media.src = item.src;
      media.alt = "my Baby";
      media.loading = "lazy";
    }

    const caption = document.createElement("div");
    caption.className = "carousel-slide-caption";
    caption.textContent = "my Baby";

    frame.append(media, caption);
    slide.appendChild(frame);
    els.carouselTrack.appendChild(slide);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Go to memory ${index + 1}`);
    dot.addEventListener("click", () => setCarouselIndex(index, true));
    els.carouselDots.appendChild(dot);
  });

  setCarouselIndex(0, false);
}

function stopCarouselVideos(exceptIndex = -1) {
  if (!els.carouselTrack) {
    return;
  }

  Array.from(els.carouselTrack.querySelectorAll("video")).forEach((video) => {
    const slide = video.closest(".carousel-slide");
    const index = slide ? Number(slide.dataset.index) : -1;
    if (index === exceptIndex) {
      return;
    }
    video.pause();
  });
}

function setCarouselIndex(index, shouldScroll = false) {
  if (!els.carouselTrack) {
    return;
  }

  const slides = Array.from(els.carouselTrack.children);
  if (!slides.length) {
    return;
  }

  const clampedIndex = Math.max(0, Math.min(index, slides.length - 1));
  state.carouselIndex = clampedIndex;

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === clampedIndex);
  });

  const dots = Array.from(els.carouselDots.children);
  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === clampedIndex);
  });

  if (els.carouselCounter) {
    els.carouselCounter.textContent = `${clampedIndex + 1} / ${slides.length}`;
  }

  if (els.carouselCaption) {
    els.carouselCaption.textContent = "my Baby";
  }

  if (shouldScroll) {
    const slide = slides[clampedIndex];
    if (slide) {
      slide.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  const activeSlide = slides[clampedIndex];
  const activeVideo = activeSlide ? activeSlide.querySelector("video") : null;
  stopCarouselVideos(clampedIndex);
  if (activeVideo) {
    activeVideo.currentTime = 0;
    activeVideo.play().catch(() => {});
  }
}

function syncCarouselFromScroll() {
  if (state.carouselScrollFrame) {
    return;
  }

  state.carouselScrollFrame = window.requestAnimationFrame(() => {
    state.carouselScrollFrame = null;
    if (!els.carouselViewport || !els.carouselTrack) {
      return;
    }

    const slides = Array.from(els.carouselTrack.children);
    if (!slides.length) {
      return;
    }

    const viewportCenter = els.carouselViewport.scrollLeft + els.carouselViewport.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    slides.forEach((slide, index) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const distance = Math.abs(slideCenter - viewportCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    if (closestIndex !== state.carouselIndex) {
      setCarouselIndex(closestIndex, false);
    }
  });
}

function scrollCarouselBy(direction) {
  const nextIndex = (state.carouselIndex + direction + MEDIA_ITEMS.length) % MEDIA_ITEMS.length;
  setCarouselIndex(nextIndex, true);
}

function showFoodQuestion() {
  els.foodModal.classList.remove("hidden");
  els.foodModal.setAttribute("aria-hidden", "false");
  const firstFoodOption = els.foodOptions ? els.foodOptions.querySelector(".food-option") : null;
  if (firstFoodOption) {
    firstFoodOption.focus();
  }
}

function hideFoodQuestion() {
  els.foodModal.classList.add("hidden");
  els.foodModal.setAttribute("aria-hidden", "true");
}

function setFavoriteFood(food) {
  els.favoriteFoodNote.textContent = `Her favorite food: ${food}`;
  els.favoriteFoodNote.classList.remove("hidden");
}

function clearChoiceSequenceTimers() {
  if (state.choiceSequenceTimer) {
    window.clearTimeout(state.choiceSequenceTimer);
    state.choiceSequenceTimer = null;
  }
  if (state.choiceSequenceRedirectTimer) {
    window.clearTimeout(state.choiceSequenceRedirectTimer);
    state.choiceSequenceRedirectTimer = null;
  }
}

function hideChoiceSequence() {
  clearChoiceSequenceTimers();
  els.choiceSequenceModal.classList.remove("is-open");
  els.choiceSequenceModal.classList.remove("mode-adobo", "mode-langga");
  els.choiceSequenceModal.setAttribute("aria-hidden", "true");
  els.choiceSequenceMessage.classList.remove("hidden");
  els.choiceSequenceOtwText.classList.add("hidden");
}

function goHomePage() {
  hideChoiceSequence();
  els.foodModal.classList.add("hidden");
  window.location.hash = HOME_ANCHOR;
  const homeTarget = document.getElementById("home");
  if (homeTarget) {
    window.requestAnimationFrame(() => {
      homeTarget.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
}

function showChoiceSequence(food, isLangga) {
  clearChoiceSequenceTimers();
  els.choiceSequenceModal.classList.remove("mode-adobo", "mode-langga");
  els.choiceSequenceModal.classList.add(isLangga ? "mode-langga" : "mode-adobo");
  els.choiceSequenceGif.src = isLangga ? LANGGA_GIF_URL : ADOBO_GIF_URL;
  els.choiceSequenceMessage.textContent = isLangga
    ? `AHA! You Choose Langga🥰`
    : `AHA! you chooose Langga🥰`;
  els.choiceSequenceMessage.classList.toggle("hidden", isLangga);
  els.choiceSequenceOtwText.textContent = LANGGA_POPUP_TEXT;
  els.choiceSequenceOtwText.classList.toggle("hidden", !isLangga);
  els.choiceSequenceModal.classList.add("is-open");
  els.choiceSequenceModal.setAttribute("aria-hidden", "false");

  state.choiceSequenceTimer = window.setTimeout(() => {
    goHomePage();
  }, CHOICE_POPUP_DURATION);
}

function openLightbox(src, caption) {
  els.lightboxImage.src = src;
  els.lightboxCaption.textContent = caption;
  els.lightboxOverlay.classList.remove("hidden");
  els.lightboxOverlay.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  els.lightboxOverlay.classList.add("hidden");
  els.lightboxOverlay.setAttribute("aria-hidden", "true");
}

function ensureAudio() {
  if (state.audioReady) {
    if (audioContext.state === "suspended") {
      audioContext.resume().catch(() => {});
    }
    return;
  }

  const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
  audioContext = new AudioContextCtor();
  masterGain = audioContext.createGain();
  musicGain = audioContext.createGain();
  effectGain = audioContext.createGain();

  musicGain.connect(masterGain);
  effectGain.connect(masterGain);
  masterGain.connect(audioContext.destination);
  audioContext.resume().catch(() => {});

  state.audioReady = true;
  setVolume(Number(els.volumeSlider.value));
}

function midiToFreq(note, transpose = 0) {
  const names = {
    C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6,
    Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11,
  };
  const match = note.match(/^([A-G][b#]?)(-?\d)$/);
  if (!match) {
    return 440;
  }
  const pitch = names[match[1]];
  const octave = Number(match[2]) + 1;
  const midi = pitch + octave * 12 + transpose;
  return 440 * (2 ** ((midi - 69) / 12));
}

function stopMusic() {
  state.musicPlaying = false;
  document.body.classList.remove("music-playing");
  els.musicStatus.textContent = "Paused";
  els.musicNow.textContent = "Paused";
  els.playPause.textContent = "▶";
  if (musicTimer) {
    clearTimeout(musicTimer);
    musicTimer = null;
  }
  musicNodes.forEach((node) => {
    try {
      node.oscillator.stop();
    } catch (error) {
      // Oscillators may already be stopped.
    }
  });
  musicNodes = [];
}

function setVolume(value) {
  if (!state.audioReady) {
    return;
  }
  masterGain.gain.value = 1;
  musicGain.gain.value = value;
  effectGain.gain.value = Math.max(0.12, value * 0.75);
  els.playPause.textContent = state.musicPlaying ? "⏸" : "▶";
}

function toggleMute() {
  state.muted = !state.muted;
  els.muteToggle.textContent = state.muted ? "🔇" : "🔊";
  if (state.audioReady) {
    masterGain.gain.value = state.muted ? 0 : 1;
  }
}

function playTone(freq, duration, waveform, gainValue, destination, startAt = 0, detune = 0) {
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = waveform;
  osc.frequency.value = freq;
  osc.detune.value = detune;
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(gainValue, startAt + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  osc.connect(gain);
  gain.connect(destination);
  osc.start(startAt);
  osc.stop(startAt + duration + 0.05);
  return { oscillator: osc, gain };
}

function playNoise(duration, destination, startAt = 0, intensity = 0.28) {
  const bufferSize = Math.max(1, Math.floor(audioContext.sampleRate * duration));
  const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) {
    data[i] = (Math.random() * 2 - 1) * intensity;
  }
  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();
  filter.type = "highpass";
  filter.frequency.value = 500;
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(intensity, startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  source.buffer = buffer;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  source.start(startAt);
  source.stop(startAt + duration + 0.05);
  return { source, gain };
}

function playEffect(type) {
  if (!state.audioReady || state.muted) {
    return;
  }
  const now = audioContext.currentTime;
  const base = effectGain;

  if (type === "unlock") {
    playTone(660, 0.18, "triangle", 0.22, base, now);
    playTone(880, 0.22, "triangle", 0.18, base, now + 0.08);
    return;
  }

  if (type === "blow") {
    playNoise(0.45, base, now, 0.18);
    playTone(180, 0.35, "sine", 0.12, base, now, -4);
    return;
  }

  if (type === "paper") {
    playNoise(0.22, base, now, 0.09);
    playTone(520, 0.14, "triangle", 0.08, base, now + 0.03);
    return;
  }

  if (type === "confetti") {
    for (let i = 0; i < 4; i += 1) {
      playTone(780 + i * 110, 0.12 + i * 0.03, "triangle", 0.08, base, now + i * 0.03);
    }
    return;
  }

  if (type === "fireworks") {
    playNoise(0.32, base, now, 0.1);
    playTone(980, 0.18, "sawtooth", 0.07, base, now);
    playTone(1320, 0.22, "triangle", 0.05, base, now + 0.04);
    return;
  }

  if (type === "clap") {
    playNoise(0.14, base, now, 0.16);
    playNoise(0.1, base, now + 0.08, 0.12);
  }
}

function startTrack(index = state.currentTrack) {
  if (!state.audioReady || state.muted) {
    return;
  }

  stopMusic();
  state.currentTrack = index;
  const track = tracks[state.currentTrack];
  els.trackName.textContent = track.name;
  els.musicStatus.textContent = "Playing";
  els.musicNow.textContent = "Live";
  els.playPause.textContent = "⏸";
  document.body.classList.add("music-playing");
  state.musicPlaying = true;
  state.noteIndex = 0;

  const scheduleNext = () => {
    if (!state.musicPlaying) {
      return;
    }

    const currentTrack = tracks[state.currentTrack];
    const [note, beats] = melody[state.noteIndex % melody.length];
    const baseFreq = midiToFreq(note, currentTrack.octave);
    const beatSeconds = (60 / currentTrack.tempo) * beats;
    const startAt = audioContext.currentTime + 0.02;

    musicNodes.push(playTone(baseFreq, Math.max(0.15, beatSeconds * 0.92), currentTrack.wave, 0.18, musicGain, startAt));
    if (Math.random() > 0.7) {
      musicNodes.push(playTone(baseFreq * 1.01, Math.max(0.08, beatSeconds * 0.55), "sine", 0.06, musicGain, startAt + 0.01, 8));
    }

    state.noteIndex += 1;
    musicTimer = window.setTimeout(scheduleNext, beatSeconds * 1000);
  };

  scheduleNext();
}

function pauseTrack() {
  if (!state.musicPlaying) {
    return;
  }
  stopMusic();
}

function togglePlayPause() {
  ensureAudio();
  if (state.musicPlaying) {
    pauseTrack();
  } else {
    startTrack(state.currentTrack);
  }
}

function updateVisualizer() {
  if (state.musicPlaying) {
    for (let i = 0; i < visualizerLevels.length; i += 1) {
      const target = 0.2 + Math.random() * 0.8;
      visualizerLevels[i] += (target - visualizerLevels[i]) * 0.22;
      const bar = els.visualizer.children[i];
      if (bar) {
        bar.style.height = `${18 + visualizerLevels[i] * 52}px`;
      }
    }
  } else {
    for (let i = 0; i < visualizerLevels.length; i += 1) {
      visualizerLevels[i] += (0.14 - visualizerLevels[i]) * 0.08;
      const bar = els.visualizer.children[i];
      if (bar) {
        bar.style.height = `${14 + visualizerLevels[i] * 18}px`;
      }
    }
  }
  state.visualizerFrame = window.requestAnimationFrame(updateVisualizer);
}

function createParticle(symbol, className) {
  const particle = document.createElement("span");
  particle.className = className;
  particle.textContent = symbol;
  const x = 15 + Math.random() * 70;
  const y = 12 + Math.random() * 34;
  const driftX = -120 + Math.random() * 240;
  const driftY = -80 - Math.random() * 140;
  particle.style.setProperty("--x", `${x}%`);
  particle.style.setProperty("--y", `${y}%`);
  particle.style.setProperty("--dx", `${driftX}px`);
  particle.style.setProperty("--dy", `${driftY}px`);
  return particle;
}

function triggerConfetti(amount = 18) {
  for (let i = 0; i < amount; i += 1) {
    const burst = document.createElement("span");
    burst.className = "sparkle-burst";
    burst.style.setProperty("--x", `${20 + Math.random() * 60}%`);
    burst.style.setProperty("--y", `${14 + Math.random() * 34}%`);
    burst.style.setProperty("--dx", `${-80 + Math.random() * 160}px`);
    burst.style.setProperty("--dy", `${-70 - Math.random() * 130}px`);
    burst.style.setProperty("--color", `hsl(${Math.floor(Math.random() * 360)}, 95%, 70%)`);
    els.sparkleLayer.appendChild(burst);
    window.setTimeout(() => burst.remove(), 1100);
  }
  playEffect("confetti");
}

function triggerHearts(amount = 10) {
  for (let i = 0; i < amount; i += 1) {
    const heart = createParticle("♥", "heart-burst");
    heart.style.setProperty("--dx", `${-50 + Math.random() * 100}px`);
    heart.style.setProperty("--dy", `${-100 - Math.random() * 120}px`);
    els.heartLayer.appendChild(heart);
    window.setTimeout(() => heart.remove(), 1200);
  }
}

function triggerFireworks(amount = 5) {
  for (let i = 0; i < amount; i += 1) {
    const firework = document.createElement("span");
    firework.className = "firework-burst";
    firework.style.setProperty("--x", `${15 + Math.random() * 70}%`);
    firework.style.setProperty("--y", `${10 + Math.random() * 42}%`);
    firework.style.setProperty("--size", `${80 + Math.random() * 130}px`);
    firework.style.setProperty("--color", `hsl(${Math.floor(Math.random() * 360)}, 92%, 70%)`);
    els.fireworksLayer.appendChild(firework);
    window.setTimeout(() => firework.remove(), 1400);
  }
  playEffect("fireworks");
}

function triggerCakeRain() {
  for (let i = 0; i < 8; i += 1) {
    const cake = document.createElement("span");
    cake.className = "float-item cake";
    cake.style.left = `${Math.random() * 100}%`;
    cake.style.setProperty("--size", `${18 + Math.random() * 22}px`);
    cake.style.setProperty("--duration", `${7 + Math.random() * 4}s`);
    cake.style.setProperty("--drift", `${-70 + Math.random() * 140}px`);
    cake.style.animationDirection = "reverse";
    cake.style.top = "-10vh";
    els.floatField.appendChild(cake);
    window.setTimeout(() => cake.remove(), 12000);
  }
}

function triggerBalloonRelease() {
  for (let i = 0; i < 8; i += 1) {
    const balloon = document.createElement("span");
    balloon.className = "float-item balloon";
    balloon.style.left = `${Math.random() * 100}%`;
    balloon.style.setProperty("--size", `${18 + Math.random() * 26}px`);
    balloon.style.setProperty("--duration", `${12 + Math.random() * 5}s`);
    balloon.style.setProperty("--drift", `${-40 + Math.random() * 80}px`);
    balloon.style.top = "110vh";
    els.floatField.appendChild(balloon);
    window.setTimeout(() => balloon.remove(), 17000);
  }
}

function triggerRandomEffect() {
  const effects = [
    () => triggerHearts(12),
    () => triggerConfetti(18),
    () => triggerFireworks(3),
    () => triggerCakeRain(),
    () => triggerBalloonRelease(),
  ];
  const effect = effects[Math.floor(Math.random() * effects.length)];
  effect();
}

function updateStitch(action, message) {
  els.stitchWidget.dataset.action = action;
  els.stitchBubble.textContent = message;
  window.setTimeout(() => {
    els.stitchWidget.dataset.action = "idle";
  }, 1150);
}

function randomStitchAnimation() {
  const actions = ["wave", "smile", "kiss", "jump", "dance", "sleep"];
  const action = actions[Math.floor(Math.random() * actions.length)];
  const message = STITCH_MESSAGES[Math.floor(Math.random() * STITCH_MESSAGES.length)];
  updateStitch(action, message);
}

function showLockError() {
  els.lockFeedback.classList.remove("hidden");
  els.lockFeedbackTitle.textContent = LOCK_ERROR_TEXT;
  els.lockFeedbackCopy.textContent = "Stitch says: Oops! That's not your birthday.";
  els.birthdayCode.classList.add("invalid");
  els.lockScreen.querySelector(".lock-card").classList.add("shake");
  updateStitch("wave", "Oops! That's not your birthday.");
  window.setTimeout(() => {
    els.lockScreen.querySelector(".lock-card").classList.remove("shake");
    els.birthdayCode.classList.remove("invalid");
  }, 500);
  window.setTimeout(() => {
    els.lockFeedback.classList.add("hidden");
  }, 2800);
}

function revealLetter() {
  if (letterTypingStarted) {
    return;
  }
  letterTypingStarted = true;
  els.letterCopy.textContent = "";
  const chars = LETTER_TEXT.split("");
  let index = 0;
  const typeNext = () => {
    els.letterCopy.textContent += chars[index];
    index += 1;
    if (index < chars.length) {
      window.setTimeout(typeNext, chars[index] === "\n" ? 24 : 42);
    }
  };
  typeNext();
  playEffect("paper");
}

function openEnvelope() {
  const isOpen = els.envelopeCard.classList.toggle("open");
  if (isOpen && !els.letterCopy.textContent) {
    revealLetter();
  }
}

function fadeRoomTemporarily() {
  els.roomDim.classList.add("active");
  window.setTimeout(() => {
    els.roomDim.classList.remove("active");
  }, 1100);
}

function launchWishSequence(event) {
  if (event && event.target && event.target.closest(".wish-video")) {
    return;
  }
  if (state.candlesOut) {
    return;
  }
  state.candlesOut = true;
  els.cakeButton.classList.add("wished");
  els.cakeMessage.classList.remove("hidden");
  fadeRoomTemporarily();
  playEffect("blow");
  triggerConfetti(34);
  triggerHearts(10);
  triggerBalloonRelease();
  triggerFireworks(5);

  const candleNodes = Array.from(els.candles.querySelectorAll(".candle"));
  candleNodes.forEach((candle, index) => {
    window.setTimeout(() => {
      candle.classList.add("out");
      const smoke = document.createElement("span");
      smoke.className = "smoke-puff";
      smoke.style.left = "50%";
      candle.appendChild(smoke);
      window.setTimeout(() => smoke.remove(), 2000);
    }, index * 110);
  });

  window.setTimeout(() => {
    triggerBalloonRelease();
    triggerFireworks(8);
    triggerConfetti(20);
    triggerHearts(16);
    playEffect("clap");
    updateStitch("dance", "You did it! Make another wish.");
  }, 850);

  if (!state.fireworksTimer) {
    state.fireworksTimer = window.setInterval(() => {
      if (state.unlocked) {
        triggerFireworks(3 + Math.floor(Math.random() * 4));
        if (Math.random() > 0.4) {
          triggerBalloonRelease();
        }
      }
    }, 4200);
  }
  if (els.wishVideo) {
    els.wishVideo.currentTime = 0;
    els.wishVideo.play().catch(() => {});
  }

  window.setTimeout(() => {
    openLightbox("cake-popup.png", "Happy Birthday, My Love");
  }, 1250);
}

function unlockExperience() {
  state.unlocked = true;
  document.body.classList.add("unlocked");
  els.lockScreen.classList.add("hidden");
  els.appMain.classList.remove("hidden");
  window.requestAnimationFrame(() => {
    els.appMain.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  try {
    ensureAudio();
  } catch (error) {
    // Keep the experience visible even if audio init is blocked.
  }

  playEffect("unlock");
  triggerConfetti(24);
  triggerHearts(12);
  createFloatingDecorations();
  createMediaCarousel();
  updateStitch("wave", "Happy Birthday!");
  letterTypingStarted = false;
  els.letterCopy.textContent = "";
  if (els.letterScroll) {
    els.letterScroll.scrollTop = 0;
  }
  els.envelopeCard.classList.remove("open");
  showFoodQuestion();
  if (!state.visualizerFrame) {
    updateVisualizer();
  }

  state.randomEffectTimer = window.setInterval(triggerRandomEffect, 9200);
  state.stitchTimer = window.setInterval(randomStitchAnimation, 5200);
}

function handleFoodSelection(event) {
  const button = event.target.closest(".food-option");
  if (!button) {
    return;
  }

  const food = button.dataset.food || "your favorite food";
  setFavoriteFood(food);
  hideFoodQuestion();
  showChoiceSequence(food, button.dataset.langga === "true");
}

function onUnlockSubmit(event) {
  event.preventDefault();
  const code = els.birthdayCode.value.trim().replace(/[^\d]/g, "");
  const acceptedCodes = new Set([
    BIRTHDAY_PASSWORD,
    "7/30/2006".replace(/[^\d]/g, ""),
    "07/30/2006".replace(/[^\d]/g, ""),
    "07-30-2006".replace(/[^\d]/g, ""),
    "0730206",
  ]);
  if (acceptedCodes.has(code)) {
    unlockExperience();
    return;
  }
  showLockError();
}

function cycleTrack(direction) {
  if (!els.trackName || !els.musicNow || !els.musicStatus) {
    return;
  }
  ensureAudio();
  state.currentTrack = (state.currentTrack + direction + tracks.length) % tracks.length;
  els.trackName.textContent = tracks[state.currentTrack].name;
  els.musicNow.textContent = tracks[state.currentTrack].name;
  if (state.musicPlaying) {
    startTrack(state.currentTrack);
  } else {
    els.musicStatus.textContent = "Paused";
  }
}

function initialize() {
  initTextAnimation();
  createTwinkles();
  els.birthdayCode.value = "";
  els.unlockForm.addEventListener("submit", onUnlockSubmit);
  els.cakeButton.addEventListener("click", launchWishSequence);
  els.cakeButton.addEventListener("click", () => ensureAudio());
  els.envelopeCard.addEventListener("click", openEnvelope);
  els.foodOptions.addEventListener("click", handleFoodSelection);
  els.lightboxClose.addEventListener("click", closeLightbox);
  els.lightboxOverlay.addEventListener("click", (event) => {
    if (event.target === els.lightboxOverlay) {
      closeLightbox();
    }
  });
  if (els.playPause) {
    els.playPause.addEventListener("click", togglePlayPause);
  }
  if (els.prevTrack) {
    els.prevTrack.addEventListener("click", () => cycleTrack(-1));
  }
  if (els.nextTrack) {
    els.nextTrack.addEventListener("click", () => cycleTrack(1));
  }
  if (els.muteToggle) {
    els.muteToggle.addEventListener("click", toggleMute);
  }
  if (els.volumeSlider) {
    els.volumeSlider.addEventListener("input", (event) => setVolume(Number(event.target.value)));
  }
  if (els.carouselPrev) {
    els.carouselPrev.addEventListener("click", () => scrollCarouselBy(-1));
  }
  if (els.carouselNext) {
    els.carouselNext.addEventListener("click", () => scrollCarouselBy(1));
  }
  if (els.carouselViewport) {
    els.carouselViewport.addEventListener("scroll", syncCarouselFromScroll, { passive: true });
    els.carouselViewport.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollCarouselBy(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollCarouselBy(1);
      }
    });
  }

  if (els.wishVideo) {
    const stopCakePropagation = (event) => {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
    };
    els.wishVideo.addEventListener("pointerdown", stopCakePropagation);
    els.wishVideo.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      ensureAudio();
      els.wishVideo.play().catch(() => {});
    });
  }

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });

  window.addEventListener("pointerdown", () => {
    if (state.audioReady && audioContext.state === "suspended") {
      audioContext.resume().catch(() => {});
    }
  }, { once: true });

  if (els.volumeSlider) {
    setVolume(Number(els.volumeSlider.value));
  }
}

function setVolume(value) {
  state.volume = value;
  if (!state.audioReady || !els.playPause || !els.muteToggle) {
    return;
  }
  if (!state.muted) {
    masterGain.gain.value = 1;
    musicGain.gain.cancelScheduledValues(audioContext.currentTime);
    musicGain.gain.setTargetAtTime(value, audioContext.currentTime, 0.03);
    effectGain.gain.cancelScheduledValues(audioContext.currentTime);
    effectGain.gain.setTargetAtTime(Math.max(0.12, value * 0.75), audioContext.currentTime, 0.03);
  }
  els.playPause.textContent = state.musicPlaying ? "⏸" : "▶";
}

function startTrack(index = state.currentTrack, fadeInMs = 3200) {
  if (!state.audioReady || state.muted || !els.playPause || !els.trackName || !els.musicStatus || !els.musicNow || !els.visualizer) {
    return;
  }

  stopMusic();
  state.currentTrack = index;
  const track = tracks[state.currentTrack];
  els.trackName.textContent = track.name;
  els.musicStatus.textContent = "Playing";
  els.musicNow.textContent = "Live";
  els.playPause.textContent = "⏸";
  document.body.classList.add("music-playing");
  state.musicPlaying = true;
  state.noteIndex = 0;

  const now = audioContext.currentTime;
  musicGain.gain.cancelScheduledValues(now);
  musicGain.gain.setValueAtTime(0.0001, now);
  musicGain.gain.linearRampToValueAtTime(Math.max(0.0001, state.volume), now + fadeInMs / 1000);

  const scheduleNext = () => {
    if (!state.musicPlaying) {
      return;
    }

    const currentTrack = tracks[state.currentTrack];
    const [note, beats] = melody[state.noteIndex % melody.length];
    const baseFreq = midiToFreq(note, currentTrack.octave);
    const beatSeconds = (60 / currentTrack.tempo) * beats;
    const startAt = audioContext.currentTime + 0.02;

    musicNodes.push(playTone(baseFreq, Math.max(0.15, beatSeconds * 0.92), currentTrack.wave, 0.18, musicGain, startAt));
    if (Math.random() > 0.7) {
      musicNodes.push(playTone(baseFreq * 1.01, Math.max(0.08, beatSeconds * 0.55), "sine", 0.06, musicGain, startAt + 0.01, 8));
    }

    state.noteIndex += 1;
    musicTimer = window.setTimeout(scheduleNext, beatSeconds * 1000);
  };

  scheduleNext();
}

function revealLetter() {
  if (letterTypingStarted) {
    return;
  }
  letterTypingStarted = true;
  els.letterCopy.textContent = "";
  const chars = LETTER_TEXT.split("");
  let index = 0;
  const typeNext = () => {
    els.letterCopy.textContent += chars[index];
    if (els.letterScroll) {
      els.letterScroll.scrollTop = els.letterScroll.scrollHeight;
    }
    index += 1;
    if (index < chars.length) {
      window.setTimeout(typeNext, chars[index] === "\n" ? 24 : 42);
    }
  };
  typeNext();
  playEffect("paper");
}

function unlockExperience() {
  state.unlocked = true;
  document.body.classList.add("unlocked");
  els.lockScreen.classList.add("hidden");
  els.appMain.classList.remove("hidden");
  window.requestAnimationFrame(() => {
    els.appMain.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  try {
    ensureAudio();
  } catch (error) {
    // Keep the home experience visible even if audio init is blocked.
  }

  playEffect("unlock");
  triggerConfetti(24);
  triggerHearts(12);
  createFloatingDecorations();
  createMediaCarousel();
  updateStitch("wave", "Happy Birthday!");
  letterTypingStarted = false;
  els.letterCopy.textContent = "";
  if (els.letterScroll) {
    els.letterScroll.scrollTop = 0;
  }
  els.envelopeCard.classList.remove("open");
  showFoodQuestion();
  if (!state.visualizerFrame) {
    updateVisualizer();
  }

  state.randomEffectTimer = window.setInterval(triggerRandomEffect, 9200);
  state.stitchTimer = window.setInterval(randomStitchAnimation, 5200);
}

initialize();
