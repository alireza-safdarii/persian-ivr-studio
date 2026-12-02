(() => {
  "use strict";

  const VOICES = [
    { id: "Aoede", index: 1, gender: "زن", style: "سبک و روان", styleEn: "Breezy", labelFa: "صدای ۱ (زن - سبک و روان)" },
    { id: "Autonoe", index: 2, gender: "زن", style: "روشن و درخشان", styleEn: "Bright", labelFa: "صدای ۲ (زن - روشن و درخشان)" },
    { id: "Callirrhoe", index: 3, gender: "زن", style: "آرام و خودمانی", styleEn: "Easy-going", labelFa: "صدای ۳ (زن - آرام و خودمانی)" },
    { id: "Despina", index: 4, gender: "زن", style: "نرم و روان", styleEn: "Smooth", labelFa: "صدای ۴ (زن - نرم و روان)" },
    { id: "Vindemiatrix", index: 5, gender: "زن", style: "ملایم", styleEn: "Gentle", labelFa: "صدای ۵ (زن - ملایم)" },
    { id: "Leda", index: 6, gender: "زن", style: "جوان", styleEn: "Youthful", labelFa: "صدای ۶ (زن - جوان)" },
    { id: "Erinome", index: 7, gender: "زن", style: "شفاف", styleEn: "Clear", labelFa: "صدای ۷ (زن - شفاف)" },
    { id: "Sulafat", index: 8, gender: "زن", style: "گرم", styleEn: "Warm", labelFa: "صدای ۸ (زن - گرم)" },
    { id: "Kore", index: 9, gender: "زن", style: "قاطع", styleEn: "Firm", labelFa: "صدای ۹ (زن - قاطع)" },
    { id: "Zephyr", index: 10, gender: "زن", style: "روشن و درخشان", styleEn: "Bright", labelFa: "صدای ۱۰ (زن - روشن و درخشان)" },
    { id: "Laomedeia", index: 11, gender: "زن", style: "شاد و پرانرژی", styleEn: "Upbeat", labelFa: "صدای ۱۱ (زن - شاد و پرانرژی)" },
    { id: "Achernar", index: 12, gender: "زن", style: "نرم", styleEn: "Soft", labelFa: "صدای ۱۲ (زن - نرم)" },
    { id: "Gacrux", index: 13, gender: "زن", style: "بالغ", styleEn: "Mature", labelFa: "صدای ۱۳ (زن - بالغ)" },
    { id: "Pulcherrima", index: 14, gender: "زن", style: "پیشرو", styleEn: "Forward", labelFa: "صدای ۱۴ (زن - پیشرو)" },
    { id: "Puck", index: 15, gender: "مرد", style: "شاد و پرانرژی", styleEn: "Upbeat", labelFa: "صدای ۱۵ (مرد - شاد و پرانرژی)" },
    { id: "Charon", index: 16, gender: "مرد", style: "آموزنده", styleEn: "Informative", labelFa: "صدای ۱۶ (مرد - آموزنده)" },
    { id: "Fenrir", index: 17, gender: "مرد", style: "هیجانی", styleEn: "Excitable", labelFa: "صدای ۱۷ (مرد - هیجانی)" },
    { id: "Orus", index: 18, gender: "مرد", style: "قاطع", styleEn: "Firm", labelFa: "صدای ۱۸ (مرد - قاطع)" },
    { id: "Enceladus", index: 19, gender: "مرد", style: "نفس‌دار", styleEn: "Breathy", labelFa: "صدای ۱۹ (مرد - نفس‌دار)" },
    { id: "Iapetus", index: 20, gender: "مرد", style: "شفاف", styleEn: "Clear", labelFa: "صدای ۲۰ (مرد - شفاف)" },
    { id: "Umbriel", index: 21, gender: "مرد", style: "آرام و خودمانی", styleEn: "Easy-going", labelFa: "صدای ۲۱ (مرد - آرام و خودمانی)" },
    { id: "Algieba", index: 22, gender: "مرد", style: "نرم و روان", styleEn: "Smooth", labelFa: "صدای ۲۲ (مرد - نرم و روان)" },
    { id: "Algenib", index: 23, gender: "مرد", style: "خش‌دار", styleEn: "Gravelly", labelFa: "صدای ۲۳ (مرد - خش‌دار)" },
    { id: "Rasalgethi", index: 24, gender: "مرد", style: "آموزنده", styleEn: "Informative", labelFa: "صدای ۲۴ (مرد - آموزنده)" },
    { id: "Alnilam", index: 25, gender: "مرد", style: "قاطع", styleEn: "Firm", labelFa: "صدای ۲۵ (مرد - قاطع)" },
    { id: "Schedar", index: 26, gender: "مرد", style: "یکنواخت", styleEn: "Even", labelFa: "صدای ۲۶ (مرد - یکنواخت)" },
    { id: "Achird", index: 27, gender: "مرد", style: "دوستانه", styleEn: "Friendly", labelFa: "صدای ۲۷ (مرد - دوستانه)" },
    { id: "Zubenelgenubi", index: 28, gender: "مرد", style: "خودمانی", styleEn: "Casual", labelFa: "صدای ۲۸ (مرد - خودمانی)" },
    { id: "Sadachbia", index: 29, gender: "مرد", style: "سرزنده", styleEn: "Lively", labelFa: "صدای ۲۹ (مرد - سرزنده)" },
    { id: "Sadaltager", index: 30, gender: "مرد", style: "دانا و آموزشی", styleEn: "Knowledgeable", labelFa: "صدای ۳۰ (مرد - دانا و آموزشی)" }
  ];

  const FEATURED_VOICE_IDS = ["Kore", "Zephyr", "Aoede", "Puck", "Charon", "Rasalgethi"];

  const PRESETS = [
    {
      id: "emergency_transfer",
      title: "تماس اضطراری و ارجاع به موبایل",
      text: "برای تماسهای اضطراری، لطفاً شماره داخلی را وارد کنید، تا به تلفن همراهِ همکارِ مورد نظر تماس گرفته شود.",
      style: "Warm, gentle, and professional female voice suitable for a corporate IVR system. Maintain a calm, reassuring pace with clear articulation and natural pauses at punctuation marks in standard Persian.",
      recommendedVoice: "Kore"
    },
    {
      id: "welcome_main_menu",
      title: "خوش‌آمدگویی رسمی شرکت و منوی اصلی",
      text: "با سلام، به شرکت ارتباطات نوین خوش آمدید. جهت ارتباط با واحد پشتیبانی، عدد یک، واحد فروش، عدد دو، و یا شماره داخلیِ مورد نظر را وارد نمایید.",
      style: "Clear, welcoming, and elegant professional female corporate receptionist with polished Persian articulation.",
      recommendedVoice: "Kore"
    },
    {
      id: "queue_holding",
      title: "پیام صف انتظار و اولویت پاسخگویی",
      text: "تمامی کارشناسان در حال پاسخگویی می‌باشند. لطفاً شکیبا باشید، تماس شما در اولویت قرار دارد و به زودی متصل خواهد شد.",
      style: "Soothing, calm, and reassuring female voice with gentle breathing cadence and empathy.",
      recommendedVoice: "Zephyr"
    },
    {
      id: "after_hours",
      title: "پیام خارج از ساعات کاری و ایام تعطیل",
      text: "ساعات کاری شرکت از شنبه تا چهارشنبه، هشت الی هفده می‌باشد. برای ثبت پیام صوتی یا تماس اضطراری با مسئول کشیک، کلید نه را فشار دهید.",
      style: "Informative, clear, standard corporate phone attendant with calm pace and distinct number pronunciation.",
      recommendedVoice: "Kore"
    },
    {
      id: "satisfaction_survey",
      title: "نظرسنجی کیفیت مکالمه در پایان تماس",
      text: "لطفاً جهت ارتقای سطح خدمات، میزان رضایت خود از مکالمه با همکارمان را با فشردن امتیازی از یک تا پنج اعلام فرمایید.",
      style: "Courteous, warm, and polite female voice in Persian.",
      recommendedVoice: "Aoede"
    }
  ];

  const ARCHITECT_SCENARIOS = {
    emergency: {
      badge: "Emergency IVR Output",
      script:
        "برای تماس‌های اضطراری، لطفاً شمارهٔ داخلی را وارد کنید، تا به تلفنِ همراهِ همکارِ موردِ نظر تماس گرفته شود.",
      phonetic:
        "Phonetic / Stress Guide: Barāye tamāshāye eżterārī, lotfan shomāreye dākhelī rā vāred konīd, tā be telefone hamrāhe hamkāre mowrede nazar tamās gerefte shavad.",
      pacing: "آرام و یکنواخت (۱۱۰ کلمه در دقیقه)",
      clarity: "۹۷٪",
      load: "بسیار کم — بهینه برای شرایط تنش و اورژانس",
      pauses: "مکث‌های طبیعی پس از حروف ربط و علائم نگارشی",
      dtmf: [
        { key: "۱۰۱", action: "فوروارد خودکار به همراه مدیر بحران" },
        { key: "۱۰۲", action: "فوروارد خودکار به سرپرست زیرساخت" },
        { key: "۲۰۴", action: "فوروارد خودکار به پزشک کشیک" },
        { key: "صفر", action: "اتصال فوری به دیسپاچینگ مرکزی" }
      ],
      recommendation:
        "در تماس‌های اضطراری، کلید اتصال مستقیم (مانند صفر) و راهنمای وارد کردن شماره داخلی را پیش از توضیحات اضافی بیان کنید و نرخ نمونه‌برداری خروجی را روی ۸ کیلوهرتز مونو با فیلتر G.711 بسنجید."
    },
    corporate: {
      badge: "Corporate Menu Dialplan",
      script:
        "با سلام، به شرکتِ ارتباطاتِ نوین خوش آمدید. جهتِ ارتباط با واحدِ پشتیبانی، عددِ یک، واحدِ فروش، عددِ دو، و یا شمارهٔ داخلیِ موردِ نظر را وارد نمایید.",
      phonetic:
        "Phonetic / Stress Guide: Bā salām, be sherkat-e ertebātāt-e novīn khosh āmadīd. Jahat-e ertebāt bā vāhed-e poshtībānī, adad-e yek, vāhed-e forūsh, adad-e do, va yā shomāreye dākhelī-ye mowrede nazar rā vāred namāyīd.",
      pacing: "شمرده و رسمی (۱۱۸ کلمه در دقیقه)",
      clarity: "۹۵٪",
      load: "کم — تفکیک روشن عنوان واحد و عدد کلید",
      pauses: "مکث ۲۵۰ms پیش از هر عدد کلید و ۶۰۰ms پس از خوش‌آمدگویی",
      dtmf: [
        { key: "۱", action: "صف کارشناسان پشتیبانی فنی و تیکتینگ" },
        { key: "۲", action: "واحد فروش سازمانی و صدور پیش‌فاکتور" },
        { key: "۳", action: "امور مالی و پیگیری قراردادها" },
        { key: "۰", action: "اتصال به اپراتور مرکزی شرکت" }
      ],
      recommendation:
        "همیشه ابتدا نام واحد را بگویید و سپس شماره کلید را اعلام کنید تا تماس‌گیرنده قبل از شنیدن عدد تصمیم بگیرد و نیازی به تکرار منو نداشته باشد."
    },
    queue: {
      badge: "Calm Queue Holding",
      script:
        "تمامیِ کارشناسان در حالِ پاسخ‌گویی می‌باشند. <breath> لطفاً شکیبا باشید، تماسِ شما در اولویت قرار دارد و به زودی متصل خواهد شد.",
      phonetic:
        "Phonetic / Stress Guide: Tamāmī-ye kārshenāsān dar hāl-e pāsokhgūyī mībāshand. Lotfan shakībā bāshīd, tamās-e shomā dar owlaviyat qarār dārad va be zūdī mottasel khāhad shod.",
      pacing: "بسیار آرام و مطمئن (۹۸ کلمه در دقیقه)",
      clarity: "۹۸٪",
      load: "حداقل — لحن همدلانه با مکث تنفسی طبیعی",
      pauses: "تنفس طبیعی پیش از «لطفاً شکیبا باشید»",
      dtmf: [
        { key: "۱", action: "درخواست تماس مجدد خودکار (Callback) بدون انتظار در صف" },
        { key: "۹", action: "ثبت پیام صوتی در صندوق کارشناسان" },
        { key: "*", action: "بازگشت به منوی اصلی سازمان" }
      ],
      recommendation:
        "برای پیام‌های صف انتظار از گویندگان Zephyr یا Kore با سبک گویش آرام استفاده کنید و پیام را هر ۳۰ ثانیه با یک گزینه Callback کوتاه همراه نمایید."
    }
  };

  const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  function toPersianDigits(value) {
    return String(value).replace(/[0-9]/g, (d) => PERSIAN_DIGITS[parseInt(d, 10)]);
  }

  function estimateDuration(text, rate = 1) {
    if (!text.trim()) return 0;
    const words = text.trim().split(/\s+/).filter(Boolean);
    const commas = (text.match(/،|,/g) || []).length;
    const stops = (text.match(/[.؛:؟!]/g) || []).length;
    const seconds = (words.length * 0.52 + commas * 0.45 + stops * 0.75) / Math.max(0.5, rate);
    return Math.round(seconds * 10) / 10;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${toPersianDigits(m)}:${s < 10 ? "۰" : ""}${toPersianDigits(s)}`;
  }

  // Synthesize an authentic PCM 16-bit 8000Hz Mono WAV preview
  function encodeWav16(samples, sampleRate = 8000) {
    const byteRate = sampleRate * 2;
    const dataLength = samples.length * 2;
    const buffer = new ArrayBuffer(44 + dataLength);
    const view = new DataView(buffer);
    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + dataLength, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, dataLength, true);

    let offset = 44;
    for (let i = 0; i < samples.length; i++, offset += 2) {
      view.setInt16(offset, samples[i], true);
    }
    return buffer;
  }

  function buildTelephonyPreviewBlob(durationSec = 3.2) {
    const sampleRate = 8000;
    const totalSamples = Math.floor(sampleRate * durationSec);
    const pcm = new Int16Array(totalSamples);

    for (let i = 0; i < totalSamples; i++) {
      const t = i / sampleRate;
      let val = 0;

      // Opening corporate IVR chime (rich harmonics so G.711 filter difference is audible)
      if (t < 0.45) {
        const env = Math.sin((t / 0.45) * Math.PI);
        val =
          (Math.sin(2 * Math.PI * 523.25 * t) * 0.35 +
            Math.sin(2 * Math.PI * 659.25 * t) * 0.25 +
            Math.sin(2 * Math.PI * 1046.5 * t) * 0.12 +
            Math.sin(2 * Math.PI * 130.81 * t) * 0.18) *
          env;
      } else if (t >= 0.72 && t < 2.95) {
        // Telephony cadence & ringback pulse simulation
        const dt = t - 0.72;
        const env = Math.abs(Math.sin(dt * 4.2)) * Math.exp(-dt * 0.45);
        val =
          (Math.sin(2 * Math.PI * 440 * dt) * 0.28 +
            Math.sin(2 * Math.PI * 350 * dt) * 0.22 +
            Math.sin(2 * Math.PI * 180 * dt) * 0.15) *
          env;
      }

      pcm[i] = Math.max(-32767, Math.min(32767, Math.floor(val * 32767)));
    }

    const wavBuffer = encodeWav16(pcm, sampleRate);
    return new Blob([wavBuffer], { type: "audio/wav" });
  }

  // State
  let selectedVoiceId = "Kore";
  let currentPromptText = PRESETS[0].text;
  let currentVoiceFilter = "all";
  let isPlaying = false;
  let isG711Active = false;
  let playbackSpeed = 1;
  let audioCtx = null;
  let dryGain = null;
  let wetGain = null;
  let audioEl = null;
  let audioUrl = null;
  let animPhase = 0;
  let animRafId = null;
  let toastTimer = null;

  // DOM Elements
  const heroVoiceLabel = document.getElementById("heroVoiceLabel");
  const heroVoiceGender = document.getElementById("heroVoiceGender");
  const heroVoiceStyle = document.getElementById("heroVoiceStyle");
  const heroActivePrompt = document.getElementById("heroActivePrompt");
  const g711ToggleBtn = document.getElementById("g711ToggleBtn");
  const downloadDemoWavBtn = document.getElementById("downloadDemoWavBtn");
  const waveformCanvas = document.getElementById("waveformCanvas");
  const audioScrubber = document.getElementById("audioScrubber");
  const currentTimeLabel = document.getElementById("currentTimeLabel");
  const totalTimeLabel = document.getElementById("totalTimeLabel");
  const playDemoBtn = document.getElementById("playDemoBtn");
  const playIcon = document.getElementById("playIcon");
  const pauseIcon = document.getElementById("pauseIcon");
  const restartDemoBtn = document.getElementById("restartDemoBtn");
  const speedButtons = document.querySelectorAll(".speed-btn");

  const presetSelect = document.getElementById("presetSelect");
  const promptInput = document.getElementById("promptInput");
  const styleInput = document.getElementById("styleInput");
  const wordCountLabel = document.getElementById("wordCountLabel");
  const estDurationLabel = document.getElementById("estDurationLabel");
  const featuredVoicesGrid = document.getElementById("featuredVoicesGrid");
  const previewAudioActionBtn = document.getElementById("previewAudioActionBtn");

  const voicesCatalogGrid = document.getElementById("voicesCatalogGrid");
  const voiceFilterPills = document.querySelectorAll("[data-voice-filter]");
  const voiceCountStatus = document.getElementById("voiceCountStatus");

  const tabStudioBtn = document.getElementById("tabStudioBtn");
  const tabArchitectBtn = document.getElementById("tabArchitectBtn");
  const panelStudio = document.getElementById("panelStudio");
  const panelArchitect = document.getElementById("panelArchitect");

  const architectScenarioPills = document.querySelectorAll("[data-arch-scenario]");
  const architectOutputBadge = document.getElementById("architectOutputBadge");
  const architectScriptText = document.getElementById("architectScriptText");
  const architectPhoneticText = document.getElementById("architectPhoneticText");
  const architectPacing = document.getElementById("architectPacing");
  const architectClarity = document.getElementById("architectClarity");
  const architectLoad = document.getElementById("architectLoad");
  const architectPauses = document.getElementById("architectPauses");
  const architectDtmfBody = document.getElementById("architectDtmfBody");
  const architectRecommendation = document.getElementById("architectRecommendation");

  const copyScriptCmdBtn = document.getElementById("copyScriptCmdBtn");
  const copyScriptCmdLabel = document.getElementById("copyScriptCmdLabel");
  const toastEl = document.getElementById("toast");

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("visible");
    }, 2400);
  }

  function setupAudioElement() {
    if (audioEl) return;
    const blob = buildTelephonyPreviewBlob(3.2);
    audioUrl = URL.createObjectURL(blob);
    audioEl = new Audio(audioUrl);
    audioEl.preload = "auto";

    audioEl.addEventListener("loadedmetadata", () => {
      const dur = audioEl.duration || 3.2;
      audioScrubber.max = String(dur);
      totalTimeLabel.textContent = formatTime(dur);
    });

    audioEl.addEventListener("timeupdate", () => {
      audioScrubber.value = String(audioEl.currentTime);
      currentTimeLabel.textContent = formatTime(audioEl.currentTime);
      if (!isPlaying) drawWaveform();
    });

    audioEl.addEventListener("ended", () => {
      setPlayingState(false);
    });
  }

  function ensureAudioRouting() {
    if (!audioEl) setupAudioElement();
    if (audioCtx) {
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      audioCtx = new AudioCtx();
      const source = audioCtx.createMediaElementSource(audioEl);

      dryGain = audioCtx.createGain();
      wetGain = audioCtx.createGain();

      // Authentic PSTN / ITU-T G.711 bandpass (320Hz - 3.3kHz) with midrange phone presence
      const highpass = audioCtx.createBiquadFilter();
      highpass.type = "highpass";
      highpass.frequency.value = 320;
      highpass.Q.value = 0.75;

      const lowpass = audioCtx.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.value = 3300;
      lowpass.Q.value = 0.75;

      const presence = audioCtx.createBiquadFilter();
      presence.type = "peaking";
      presence.frequency.value = 1450;
      presence.Q.value = 1.1;
      presence.gain.value = 2.5;

      dryGain.gain.value = isG711Active ? 0 : 1;
      wetGain.gain.value = isG711Active ? 1.2 : 0;

      source.connect(dryGain);
      dryGain.connect(audioCtx.destination);

      source.connect(highpass);
      highpass.connect(lowpass);
      lowpass.connect(presence);
      presence.connect(wetGain);
      wetGain.connect(audioCtx.destination);
    } catch {
      // Fallback safely to native HTMLAudioElement playback
    }
  }

  function updateFilterGains() {
    if (dryGain && wetGain && audioCtx) {
      const now = audioCtx.currentTime;
      dryGain.gain.setTargetAtTime(isG711Active ? 0 : 1, now, 0.02);
      wetGain.gain.setTargetAtTime(isG711Active ? 1.2 : 0, now, 0.02);
    }
  }

  function setPlayingState(playing) {
    isPlaying = playing;
    playDemoBtn.classList.toggle("playing", playing);
    playDemoBtn.setAttribute("aria-label", playing ? "توقف پخش" : "پخش پیش‌نمایش مخابراتی");
    playIcon.style.display = playing ? "none" : "block";
    pauseIcon.style.display = playing ? "block" : "none";

    if (playing) {
      startWaveformLoop();
    } else {
      stopWaveformLoop();
      drawWaveform();
    }
  }

  function togglePlay() {
    ensureAudioRouting();
    if (!audioEl) return;

    if (isPlaying) {
      audioEl.pause();
      setPlayingState(false);
    } else {
      audioEl.playbackRate = playbackSpeed;
      audioEl
        .play()
        .then(() => setPlayingState(true))
        .catch(() => {
          showToast("پخش صوتی توسط مرورگر متوقف شد؛ دوباره کلیک کنید.");
        });
    }
  }

  function restartPlay() {
    ensureAudioRouting();
    if (!audioEl) return;
    audioEl.currentTime = 0;
    audioScrubber.value = "0";
    currentTimeLabel.textContent = "۰:۰۰";
    audioEl.playbackRate = playbackSpeed;
    audioEl
      .play()
      .then(() => setPlayingState(true))
      .catch(() => {});
  }

  function resizeWaveformCanvas() {
    if (!waveformCanvas) return;
    const rect = waveformCanvas.getBoundingClientRect();
    const cssWidth = Math.max(240, Math.round(rect.width || 640));
    const cssHeight = 64;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(cssWidth * dpr);
    const targetH = Math.round(cssHeight * dpr);
    if (waveformCanvas.width !== targetW || waveformCanvas.height !== targetH) {
      waveformCanvas.width = targetW;
      waveformCanvas.height = targetH;
    }
  }

  function drawWaveform() {
    if (!waveformCanvas) return;
    resizeWaveformCanvas();
    const ctx = waveformCanvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = waveformCanvas.width / dpr;
    const height = waveformCanvas.height / dpr;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const bars = 48;
    const gap = 2;
    const barW = Math.max(2, (width - gap * (bars - 1)) / bars);
    const duration = (audioEl && audioEl.duration) || 3.2;
    const current = (audioEl && audioEl.currentTime) || 0;
    const progress = duration > 0 ? current / duration : 0;

    for (let i = 0; i < bars; i++) {
      // Draw right-to-left so waveform progress stays synchronized with the RTL scrubber
      const x = width - (i + 1) * barW - i * gap;
      let barH = 6;

      if (isPlaying) {
        const activeIdx = Math.floor(progress * bars);
        const dist = Math.abs(i - activeIdx);
        const wave = Math.sin(i * 0.3 + animPhase) * Math.cos(i * 0.15 - animPhase * 0.5);
        const boost = dist < 8 ? 1.5 : 0.8;
        barH = Math.max(6, Math.abs(wave) * 34 * boost + Math.sin(animPhase * 4 + i) * 6);
      } else {
        const norm = i / bars;
        barH = Math.max(4, Math.sin(norm * Math.PI) * 22 + (i % 3 === 0 ? 7 : 2));
      }

      const playedBar = (isPlaying || current > 0) && i / bars <= progress;
      ctx.fillStyle = playedBar ? (isG711Active ? "#f59e0b" : "#10b981") : "#334155";
      const y = (height - barH) / 2;
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(x, y, barW, barH, 2);
      } else {
        ctx.rect(x, y, barW, barH);
      }
      ctx.fill();
    }

    ctx.restore();
  }

  function startWaveformLoop() {
    stopWaveformLoop();
    const tick = () => {
      if (!isPlaying) return;
      animPhase += 0.08;
      drawWaveform();
      animRafId = requestAnimationFrame(tick);
    };
    animRafId = requestAnimationFrame(tick);
  }

  function stopWaveformLoop() {
    if (animRafId !== null) {
      cancelAnimationFrame(animRafId);
      animRafId = null;
    }
  }

  function selectVoice(voiceId, showFeedback = false) {
    const voice = VOICES.find((v) => v.id === voiceId);
    if (!voice) return;
    selectedVoiceId = voice.id;
    heroVoiceLabel.textContent = voice.id;
    heroVoiceGender.textContent = voice.gender;
    heroVoiceStyle.textContent = voice.style;
    renderFeaturedVoices();
    renderCatalogVoices();
    if (showFeedback) {
      showToast(`گوینده ${voice.id} (${voice.gender} • ${voice.style}) انتخاب شد.`);
    }
  }

  function updatePromptMetrics() {
    currentPromptText = promptInput.value;
    const words = currentPromptText.trim() ? currentPromptText.trim().split(/\s+/).filter(Boolean).length : 0;
    const duration = estimateDuration(currentPromptText, 1);

    wordCountLabel.textContent = `${toPersianDigits(words)} کلمه`;
    estDurationLabel.textContent = `مدت تقریبی: ${toPersianDigits(duration)} ثانیه`;
    const clipped =
      currentPromptText.length > 52 ? `${currentPromptText.slice(0, 52)}...` : currentPromptText || "بدون متن";
    heroActivePrompt.textContent = `متن فعال: «${clipped}»`;
  }

  function insertAtCursor(snippet) {
    const start = promptInput.selectionStart ?? promptInput.value.length;
    const end = promptInput.selectionEnd ?? promptInput.value.length;
    const before = promptInput.value.slice(0, start);
    const after = promptInput.value.slice(end);
    promptInput.value = `${before}${snippet}${after}`;
    const nextPos = start + snippet.length;
    promptInput.focus();
    promptInput.setSelectionRange(nextPos, nextPos);
    updatePromptMetrics();
  }

  function renderPresets() {
    presetSelect.innerHTML = "";
    PRESETS.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.title;
      presetSelect.appendChild(opt);
    });
    presetSelect.value = PRESETS[0].id;
    promptInput.value = PRESETS[0].text;
    styleInput.value = PRESETS[0].style;
    updatePromptMetrics();
  }

  function renderFeaturedVoices() {
    featuredVoicesGrid.innerHTML = "";
    FEATURED_VOICE_IDS.forEach((id) => {
      const v = VOICES.find((item) => item.id === id);
      if (!v) return;
      const isSelected = v.id === selectedVoiceId;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `voice-mini-card${isSelected ? " selected" : ""}`;
      btn.innerHTML = `
        <div class="voice-mini-top">
          <span class="voice-mini-title">${v.labelFa}</span>
          <span class="gender-tag">${v.gender}</span>
        </div>
        <span class="voice-mini-sub">سبک گویش: ${v.style} • <span class="font-mono">${v.id}</span></span>
      `;
      btn.addEventListener("click", () => selectVoice(v.id, true));
      featuredVoicesGrid.appendChild(btn);
    });
  }

  function renderCatalogVoices() {
    voicesCatalogGrid.innerHTML = "";
    let filtered = VOICES;
    if (currentVoiceFilter === "زن" || currentVoiceFilter === "مرد") {
      filtered = VOICES.filter((v) => v.gender === currentVoiceFilter);
    } else if (currentVoiceFilter === "featured") {
      filtered = VOICES.filter((v) => FEATURED_VOICE_IDS.includes(v.id));
    }

    voiceCountStatus.textContent = `نمایش ${toPersianDigits(filtered.length)} از ۳۰ گوینده`;

    filtered.forEach((v) => {
      const isSelected = v.id === selectedVoiceId;
      const card = document.createElement("button");
      card.type = "button";
      card.className = `voice-catalog-card${isSelected ? " active" : ""}`;
      card.innerHTML = `
        <div class="voice-cat-top">
          <span class="voice-cat-id">${v.id}</span>
          <span class="voice-cat-gender ${v.gender === "زن" ? "female" : "male"}">${v.gender}</span>
        </div>
        <div class="voice-cat-style">${v.style} (${v.styleEn})</div>
        <div class="voice-cat-index">صدای شماره ${toPersianDigits(v.index)}</div>
      `;
      card.addEventListener("click", () => {
        selectVoice(v.id, true);
        document.getElementById("heroPlayer")?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      voicesCatalogGrid.appendChild(card);
    });
  }

  function renderArchitectScenario(key) {
    const data = ARCHITECT_SCENARIOS[key];
    if (!data) return;
    if (architectOutputBadge) architectOutputBadge.textContent = data.badge;
    if (architectScriptText) architectScriptText.textContent = data.script;
    if (architectPhoneticText) architectPhoneticText.textContent = data.phonetic;
    if (architectPacing) architectPacing.textContent = data.pacing;
    if (architectClarity) architectClarity.textContent = data.clarity;
    if (architectLoad) architectLoad.textContent = data.load;
    if (architectPauses) architectPauses.textContent = data.pauses;
    if (architectRecommendation) architectRecommendation.textContent = data.recommendation;

    if (architectDtmfBody) {
      architectDtmfBody.innerHTML = "";
      data.dtmf.forEach((row) => {
        const tr = document.createElement("tr");
        const tdKey = document.createElement("td");
        tdKey.className = "dtmf-key";
        tdKey.textContent = row.key;
        const tdAction = document.createElement("td");
        tdAction.textContent = row.action;
        tr.appendChild(tdKey);
        tr.appendChild(tdAction);
        architectDtmfBody.appendChild(tr);
      });
    }

    architectScenarioPills.forEach((pill) => {
      const isSelected = pill.dataset.archScenario === key;
      pill.classList.toggle("active", isSelected);
      pill.setAttribute("aria-selected", String(isSelected));
    });
  }

  // Event Wiring
  setupAudioElement();
  drawWaveform();
  renderPresets();
  renderFeaturedVoices();
  renderCatalogVoices();
  renderArchitectScenario("emergency");

  window.addEventListener("resize", () => {
    if (!isPlaying) drawWaveform();
  });

  playDemoBtn.addEventListener("click", togglePlay);
  waveformCanvas.addEventListener("click", togglePlay);
  restartDemoBtn.addEventListener("click", restartPlay);

  audioScrubber.addEventListener("input", (e) => {
    if (!audioEl) return;
    const t = parseFloat(e.target.value);
    audioEl.currentTime = t;
    currentTimeLabel.textContent = formatTime(t);
    if (!isPlaying) drawWaveform();
  });

  g711ToggleBtn.addEventListener("click", () => {
    ensureAudioRouting();
    isG711Active = !isG711Active;
    g711ToggleBtn.classList.toggle("active", isG711Active);
    g711ToggleBtn.setAttribute("aria-pressed", String(isG711Active));
    updateFilterGains();
    if (!isPlaying) drawWaveform();
    showToast(
      isG711Active
        ? "فیلتر خط تلفن G.711 (300Hz–3.4kHz) فعال شد."
        : "فیلتر G.711 غیرفعال شد (حالت صدای کامل)."
    );
  });

  speedButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const rate = parseFloat(btn.dataset.speed || "1");
      playbackSpeed = rate;
      if (audioEl) audioEl.playbackRate = rate;
      speedButtons.forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  downloadDemoWavBtn.addEventListener("click", () => {
    if (!audioUrl) setupAudioElement();
    const a = document.createElement("a");
    a.href = audioUrl;
    a.download = "ivr_preview_8khz.wav";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast("فایل نمونه PCM 16-bit 8000Hz WAV دانلود شد.");
  });

  presetSelect.addEventListener("change", (e) => {
    const preset = PRESETS.find((p) => p.id === e.target.value);
    if (!preset) return;
    promptInput.value = preset.text;
    styleInput.value = preset.style;
    selectVoice(preset.recommendedVoice, false);
    updatePromptMetrics();
    showToast(`قالب «${preset.title}» بارگذاری شد.`);
  });

  promptInput.addEventListener("input", updatePromptMetrics);

  document.querySelectorAll("[data-insert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      insertAtCursor(btn.dataset.insert || "");
    });
  });

  previewAudioActionBtn.addEventListener("click", () => {
    document.getElementById("heroPlayer")?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      restartPlay();
    }, 220);
  });

  architectScenarioPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      renderArchitectScenario(pill.dataset.archScenario || "emergency");
    });
  });

  voiceFilterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      currentVoiceFilter = pill.dataset.voiceFilter || "all";
      voiceFilterPills.forEach((p) => p.classList.toggle("active", p === pill));
      renderCatalogVoices();
    });
  });

  // Product Tour Tabs
  function switchTourTab(tab) {
    const isStudio = tab === "studio";
    tabStudioBtn.classList.toggle("active-studio", isStudio);
    tabArchitectBtn.classList.toggle("active-architect", !isStudio);
    tabStudioBtn.setAttribute("aria-selected", String(isStudio));
    tabArchitectBtn.setAttribute("aria-selected", String(!isStudio));
    panelStudio.classList.toggle("active", isStudio);
    panelArchitect.classList.toggle("active", !isStudio);
  }

  tabStudioBtn.addEventListener("click", () => switchTourTab("studio"));
  tabArchitectBtn.addEventListener("click", () => switchTourTab("architect"));

  // Copy PBX Script Command
  copyScriptCmdBtn.addEventListener("click", () => {
    const cmd = "chmod +x scripts/convert-to-pbx.sh\n./scripts/convert-to-pbx.sh ivr_audio_8khz.wav";
    navigator.clipboard?.writeText(cmd).then(() => {
      copyScriptCmdLabel.textContent = "کپی شد!";
      showToast("دستور تبدیل فرمت PBX در کلیپ‌بورد کپی شد.");
      setTimeout(() => {
        copyScriptCmdLabel.textContent = "کپی دستور";
      }, 2000);
    }).catch(() => {
      showToast("امکان کپی خودکار نبود؛ متن را دستی انتخاب کنید.");
    });
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Mobile Menu Drawer
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (mobileMenuToggle && mobileDrawer) {
    mobileMenuToggle.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Lightbox Modal
  const lightbox = document.getElementById("screenshotLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
  }

  document.querySelectorAll(".zoomable-img").forEach((img) => {
    img.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.getAttribute("src") || "";
      lightboxImg.alt = img.getAttribute("alt") || "";
      if (lightboxCaption) lightboxCaption.textContent = img.dataset.caption || "";
      lightbox.classList.add("open");
    });
  });

  closeLightboxBtn?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
})();
