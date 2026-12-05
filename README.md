<div align="center">

# 🎙️ Persian IVR Studio — استودیوی صدای تلفنی پارس

**Zero-Backend Persian IVR Text-to-Speech Studio & AI Call Architect • سامانه تحت وب تولید صدای تلفن گویا و طراحی سناریوی IVR فارسی**

[![Landing Page](https://img.shields.io/badge/Landing_Page-ivr.alirezasafdari.ir-0d9488?style=for-the-badge&logo=googlechrome&logoColor=white)](https://ivr.alirezasafdari.ir/)
[![Live Studio](https://img.shields.io/badge/Open_Studio-%2Fstudio%2F-10b981?style=for-the-badge&logo=rocket&logoColor=white)](https://ivr.alirezasafdari.ir/studio/)
[![Gemini AI](https://img.shields.io/badge/Powered_by-Google_Gemini_API-f59e0b?style=for-the-badge&logo=googlegemini&logoColor=white)](https://aistudio.google.com/)
[![PBX Ready](https://img.shields.io/badge/PBX_Ready-Asterisk_%7C_Issabel_%7C_FreePBX-3b82f6?style=for-the-badge)](#)
[![Telephony Audio](https://img.shields.io/badge/Audio_Spec-8kHz_16--bit_Mono_WAV-6366f1?style=for-the-badge)](#)
[![Zero Backend](https://img.shields.io/badge/Architecture-100%25_Client--Side-64748b?style=for-the-badge)](#)

**[🇮🇷 نسخه فارسی (Persian)](#persian-docs)** &nbsp;|&nbsp; **[🇬🇧 English Documentation](#english-docs)**

</div>

---

<a id="persian-docs"></a>

<div dir="rtl">

## 🎙️ استودیوی صدای تلفنی پارس (مستندات فارسی)

**Persian IVR Studio** یک ابزار تحت وب رایگان (برای استفاده غیرتجاری)، متن‌باز و **کاملاً سمت کاربر (100% Client-Side)** برای مدیران سیستم‌های تلفنی (**VoIP**)، مراکز تماس (**Call Center**) و ادمین‌های **Asterisk، Issabel، FreePBX، Elastix، Cisco CUCM و 3CX** است. این سامانه با بهره‌گیری از هوش مصنوعی **Google Gemini**، متن‌های فارسی را با **اعراب‌گذاری دقیق کسره اضافه (`ِ`)**، کنترل مکث طبیعی و لحن حرفه‌ای به فایل صوتی استاندارد خطوط تلفن (`PCM 16-bit, 8000Hz Mono WAV`) تبدیل می‌کند.

> 🚀 **آدرس نسخه آنلاین (بدون نیاز به نصب یا سرور):**
> هم‌اکنون از طریق صفحه معرفی **[https://ivr.alirezasafdari.ir/](https://ivr.alirezasafdari.ir/)** یا لینک مستقیم اپلیکیشن استودیو **[https://ivr.alirezasafdari.ir/studio/](https://ivr.alirezasafdari.ir/studio/)** وارد شوید، کلید رایگان Google Gemini API خود را در هدر ذخیره کنید و صدای استاندارد سانترال بسازید. *(آینه GitHub Pages نیز در [alireza-safdarii.github.io/persian-ivr-studio](https://alireza-safdarii.github.io/persian-ivr-studio/) در دسترس است).*

---

### 🧩 دیاگرام گرافیکی معماری پردازش صدا و دیال‌پلن

```mermaid
flowchart LR
    A["متن پیام فارسی + قالب IVR"] -->|"1. تحلیل و اعراب‌گذاری (اختیاری)"| B["معمار تماس (gemini-3.8-flash)"]
    B -->|"کسره اضافه (ِ)، راهنمای فونتیک و ماتریس DTMF"| C["استودیوی ضبط (gemini-3.8-flash-tts)"]
    A -->|"ورود مستقیم به ویرایشگر"| C
    C -->|"2. خروجی خام 24kHz + Resampling در مرورگر"| D["فایل استاندارد 8000Hz 16-bit Mono WAV"]
    D -->|"3. پیش‌شنود با فیلتر G.711 (300Hz-3.4kHz)"| E["آپلود مستقیم در Issabel / Asterisk / FreePBX"]
    D -.->|"تبدیل اختیاری با convert-to-pbx.sh"| F["فرمت‌های .ulaw / .alaw / .gsm"]
```

---

### 📸 پیش‌نمایش محیط برنامه

| استودیوی ضبط و تولید صدا (Recording Studio) | معمار تماس و اعراب‌گذاری هوشمند (Call Architect) |
| :---: | :---: |
| ![استودیوی ضبط](./screenshots/studio.png) | ![معماری تماس](./screenshots/architect.png) |

---

### ✨ ویژگی‌ها و امکانات کلیدی

* **🎧 خروجی استاندارد مخابراتی (`PCM 16-bit, 8000Hz Mono WAV`):** تبدیل خودکار نرخ نمونه‌برداری (Resampling) از `24kHz` به **۸ کیلوهرتز ۱۶ بیتی مونو** مستقیماً داخل مرورگر و کدگذاری هدر استاندارد `RIFF/WAVE`؛ آماده آپلود بدون خطا در **System Recordings** ایزابل، استریسک و FreePBX.
* **☎️ شبیه‌ساز فیلتر خط تلفن (`PSTN / G.711 Bandpass`):** اعمال فیلتر میان‌گذر **Web Audio API** (`BiquadFilterNode` با بازه فرکانسی `300Hz - 3.4kHz`) همراه با تغییر سرعت پخش (`0.8x`، `1x`، `1.2x`) و موج صوتی ۴۸ ستونی روی Canvas برای تست شفافیت واقعی صدا پشت خط تلفن شهری.
* **🗣️ ۳۰ گوینده رسمی خانم و آقا + کنترل لحن (`Speech Metadata Style`):** دسترسی به ۳۰ صدای طبیعی Gemini (**۱۴ صدای خانم و ۱۶ صدای آقا** از جمله `Kore`، `Zephyr`، `Aoede`، `Puck` و `Charon`) همراه با کادر دستورالعمل لحن گفتار (مانند *آرام و رسمی*، *گرم و صمیمی* یا *شمرده*).
* **✍️ ابزارهای اعراب فارسی، مکث و تنفس طبیعی (`<breath>`):** درج سریع **کسره اضافه (`ِ`)** جهت جلوگیری از اشتباه‌خوانی ترکیب‌های اضافی (مانند *تلفن همراهِ همکارِ*)، کامای کوتاه (`250ms`)، نقطه مکث کامل (`600ms`) و تگ `<breath>` به‌همراه محاسبه زنده تعداد کلمات و مدت تقریبی پیام.
* **🧠 معمار سناریوی تلفنی (`AI Call Architect`):** تحلیل بار شناختی تماس‌گیرنده با مدل `gemini-3.8-flash` (برای تماس‌های اضطراری، منوهای چندسطحی، کاهش استرس یا اعراب‌گذاری دقیق)، ارائه راهنمای واج‌شناسی (Phonetic Guide) و تولید خودکار ماتریس کلیدهای `DTMF Dialplan`.
* **📋 ۵ قالب آماده سازمانی:** شامل سناریوهای پیش‌فرض *تماس اضطراری و ارجاع به موبایل*، *خوش‌آمدگویی رسمی شرکت*، *صف انتظار*، *خارج از ساعات کاری* و *نظرسنجی کیفیت مکالمه*.
* **🔒 معماری ۱۰۰٪ سمت کاربر و بدون سرور:** کلید `GEMINI_API_KEY` فقط در `localStorage` مرورگر شما ذخیره شده و ارتباط مستقیماً با API رسمی گوگل (`generativelanguage.googleapis.com`) برقرار می‌شود.

---

### 📊 مشخصات فنی و استانداردهای خروجی

| ویژگی فنی | مقدار استاندارد در سیستم | سازگاری و کاربرد |
| :--- | :--- | :--- |
| **فرمت فایل خروجی** | `WAV (RIFF)` | تمامی سانترال‌ها، مراکز تماس و نرم‌افزارهای VoIP |
| **کدک صوتی پایه** | `Uncompressed PCM` | کیفیت مرجع بدون افت فشرده‌سازی |
| **عمق بیت (Bit Depth)** | `16-bit Signed` | فرمت بومی Asterisk / Issabel / FreePBX / 3CX |
| **نرخ نمونه‌برداری** | `8000 Hz (8 kHz)` | مطابق استاندارد خطوط تلفن شهری (PSTN / G.711) |
| **تعداد کانال** | `Mono (1 Channel)` | بهینه‌شده برای پخش در سیستم‌های تلفنی |
| **مدل‌های هوش مصنوعی** | `gemini-3.8-flash-tts` · `gemini-3.8-flash` | تولید صوت فارسی و استدلال معماری تماس |
| **اسکریپت کمکی سرور** | `scripts/convert-to-pbx.sh` (`ffmpeg`) | تولید خروجی‌های `.wav`، `.ulaw`، `.alaw` و `.gsm` |

---

### 🧭 مقایسه دو بخش اصلی استودیو

| قابلیت | استودیوی ضبط (`Recording Studio`) | معمار تماس (`AI Call Architect`) |
| :--- | :--- | :--- |
| **هدف اصلی** | ویرایش متن، انتخاب گوینده، تولید و دانلود فایل `8000Hz WAV` | تحلیل متن از نظر بار شناختی، اعراب‌گذاری و طراحی درخت تماس |
| **مدل Gemini** | `gemini-3.8-flash-tts` | `gemini-3.8-flash` (خروجی ساختاریافته JSON) |
| **ابزارهای تخصصی** | ۳۰۰ هرتز–۳.۴ کیلوهرتز `G.711`، کسره اضافه `ِ`، `<breath>`، `0.8x–1.2x` | امتیاز شفافیت، راهنمای فونتیک، جدول کلیدهای `DTMF`، اعمال یک‌کلیکی |
| **حالت پیش‌نمایش بدون کلید** | تولید موج و بوق مخابراتی شبیه‌سازی‌شده (`8000Hz WAV`) | نمایش ساختار کامل نمونه خروجی استدلالی و ماتریس دیال‌پلن |

---

### 📖 راهنمای گام‌به‌گام استفاده

1. **دریافت و ثبت کلید رایگان Gemini API:** وارد [Google AI Studio](https://aistudio.google.com/api-keys) شوید، یک کلید API بسازید و آن را در کادر بالای صفحه استودیو (`https://ivr.alirezasafdari.ir/studio/`) وارد کرده و روی **«ذخیره کلید»** بزنید تا وضعیت به «فعال» تغییر یابد.
2. **بهینه‌سازی متن و اعراب‌گذاری (اختیاری اما پیشنهادی):** در تب **«معماری تماس»** هدف سناریو را انتخاب کرده و **«اجرای تحلیل عمیق مهندسی صدا و دیال‌پلن با هوش مصنوعی»** را بزنید؛ سپس با دکمه **«اعمال به استودیوی ضبط»** متن اعراب‌گذاری‌شده را به ویرایشگر منتقل کنید.
3. **تنظیم گوینده و تولید صوت فارسی:** در تب **«استودیوی ضبط»** یکی از ۳۰ گوینده (مانند `Kore`، `Zephyr` یا `Aoede`) و در صورت نیاز لحن دلخواه را تعیین کرده و دکمه **«تولید و ضبط صدای گوینده IVR فارسی»** را کلیک کنید.
4. **تست مخابراتی و آپلود در سانترال:** دکمه **«فیلتر خط تلفن (G.711)»** را برای بررسی کیفیت واقعی پشت خط روشن کنید، سپس فایل `ivr_audio_8khz.wav` را دانلود و در بخش **System Recordings** ایزابل یا FreePBX آپلود نمایید.

---

### 🛠️ راه‌اندازی محلی و تبدیل فرمت‌های Asterisk / Issabel

```bash
# ۱. دریافت سورس از مخزن گیت‌هاب
git clone https://github.com/alireza-safdarii/persian-ivr-studio.git
cd persian-ivr-studio

# ۲. اجرای محلی لندینگ و استودیو بدون نیاز به Node.js یا Build
python -m http.server 8080
# سپس http://localhost:8080/ و http://localhost:8080/studio/ را باز کنید
```

```bash
# تبدیل خروجی 8kHz WAV به فرمت‌های فشرده سرورهای Asterisk / Issabel (نیازمند ffmpeg)
chmod +x scripts/convert-to-pbx.sh
./scripts/convert-to-pbx.sh ivr_audio_8khz.wav

# فایل‌های تولیدشده:
# ivr_audio_8khz_pbx.wav  |  ivr_audio_8khz.ulaw  |  ivr_audio_8khz.alaw  |  ivr_audio_8khz.gsm
```

---

### ❓ سوالات متداول (FAQ)

**آیا فایل خروجی بدون تبدیل فرمت در ایزابل (Issabel) و استریسک (Asterisk) کار می‌کند؟**
بله؛ فایل دانلودشده دقیقاً با مشخصات `PCM 16-bit, 8000Hz, Mono WAV` تولید می‌شود که فرمت استاندارد و بومی سیستم‌های مبتنی بر Asterisk است. در صورت نیاز به فرمت‌های فشرده `.alaw`، `.ulaw` یا `.gsm` می‌توانید از اسکریپت `scripts/convert-to-pbx.sh` استفاده کنید.

**آیا برای اجرای این برنامه نیاز به سرور بک‌اند، Node.js یا پایتون است؟**
خیر؛ کل برنامه به‌صورت ۱۰۰٪ سمت کاربر (Client-Side) در مرورگر اجرا می‌شود و می‌توانید مستقیم از آدرس آنلاین [ivr.alirezasafdari.ir/studio/](https://ivr.alirezasafdari.ir/studio/) استفاده کنید یا فایل‌های استاتیک مخزن را روی هر وب‌سروری قرار دهید.

**چرا در اولین ورود صدای بوق یا شبیه‌ساز پخش می‌شود؟**
تا زمانی که کلید `GEMINI_API_KEY` در هدر برنامه ذخیره نشده باشد، پخش‌کننده برای نمایش عملکرد موج صوتی و تست فیلتر `G.711` در «حالت پیش‌نمایش مخابراتی» قرار دارد. با ثبت کلید API، صدای واقعی هوش مصنوعی تولید می‌شود.

---

### 🤝 مشارکت و لایسنس

پیشنهادها، گزارش باگ‌ها و Pull Requestهای شما برای بهبود کیفیت تلفظ فارسی و افزودن سناریوهای جدید IVR ارزشمند است. اگر این پروژه برای شما مفید بود، با دادن **ستاره (⭐ Star)** از آن حمایت کنید.

📄 این پروژه تحت مجوز **[Non-Commercial License](./LICENSE)** منتشر شده است (استفاده، کپی و ویرایش برای اهداف شخصی، آموزشی و غیرتجاری آزاد است؛ برای استفاده تجاری با صاحب اثر تماس بگیرید).

</div>

---

<a id="english-docs"></a>
<div dir="ltr">

## 🌍 Persian IVR Studio (English Documentation)

**Persian IVR Studio** is an open-source (Non-Commercial License), **zero-backend, 100% client-side web studio** built specifically for **Persian corporate telephony, VoIP, and IVR systems** (**Asterisk, Issabel, FreePBX, Elastix, Cisco CUCM, and 3CX**). Powered by Google Gemini (`gemini-3.8-flash-tts` and `gemini-3.8-flash`), it converts Persian scripts with accurate **Ezafeh diacritics (`ِ`)**, natural cadence, and instant client-side resampling into telephony-grade `PCM 16-bit, 8000Hz Mono WAV` audio files.

> 🚀 **Live Web App (Zero Backend, Client-Side Only):**
> Visit the landing page at **[https://ivr.alirezasafdari.ir/](https://ivr.alirezasafdari.ir/)** or launch the studio directly at **[https://ivr.alirezasafdari.ir/studio/](https://ivr.alirezasafdari.ir/studio/)** (also mirrored on [GitHub Pages](https://alireza-safdarii.github.io/persian-ivr-studio/)). Save your free Google Gemini API key in the header and generate PBX-ready Persian IVR prompts in seconds.

---

### 🧩 Audio & Dialplan Processing Flow

```mermaid
flowchart LR
    A["Persian IVR Script & Preset"] -->|"1. Optional AI Optimization"| B["Call Architect (gemini-3.8-flash)"]
    B -->|"Ezafeh (ِ), Phonetic Guide & DTMF Tree"| C["Recording Studio (gemini-3.8-flash-tts)"]
    A -->|"Direct Studio Edit"| C
    C -->|"2. 24kHz TTS -> Client-Side Resampling"| D["PCM 16-bit 8000Hz Mono WAV"]
    D -->|"3. Preview via PSTN / G.711 Bandpass"| E["Upload to Issabel / Asterisk / FreePBX"]
    D -.->|"Optional scripts/convert-to-pbx.sh"| F[".ulaw / .alaw / .gsm Formats"]
```

---

### 📸 Screenshots

| Recording Studio | AI Call Architect |
| :---: | :---: |
| ![Recording Studio](./screenshots/studio.png) | ![AI Call Architect](./screenshots/architect.png) |

---

### ✨ Key Features

* **🎧 Native Telephony Audio Export (`PCM 16-bit, 8000Hz Mono WAV`):** Automatically resamples `24kHz` Gemini TTS output down to **8000Hz 16-bit Mono** inside the browser with a standard `RIFF/WAVE` header ready for direct upload into **Issabel, FreePBX, and Asterisk System Recordings**.
* **☎️ Real-Time PSTN / G.711 Line Simulator:** Web Audio API `BiquadFilterNode` (`300Hz – 3.4kHz` bandpass) with playback speed controls (`0.8x`, `1x`, `1.2x`) and a 48-bar Canvas waveform visualizer to verify telephone-line intelligibility before deployment.
* **🗣️ 30 Official Gemini Voices & Style Metadata:** Choose from **30 voices** (**14 female, 16 male**, including `Kore`, `Zephyr`, `Aoede`, `Puck`, and `Charon`) and customize delivery via `Speech Metadata Style` (e.g., calm corporate receptionist, warm, or informative).
* **✍️ Persian Ezafeh (`ِ`), Pause & `<breath>` Controls:** One-click insertion of Persian Ezafeh diacritics (`ِ`), `250ms` comma pauses, `600ms` full-stop pauses, and `<breath>` cadence markers alongside live word counts and estimated prompt duration.
* **🧠 AI Call Architect (`gemini-3.8-flash`):** Evaluates caller cognitive load (especially for emergency IVRs), adds Ezafeh diacritics, outputs a Latin phonetic stress guide, and generates structured **DTMF Dialplan routing matrices**.
* **📋 5 Ready-to-Use Enterprise Presets:** Emergency transfer to mobile, corporate welcome menu, queue holding, after-hours routing, and post-call satisfaction survey.
* **🔒 100% Client-Side Privacy:** No intermediary backend server; your Gemini API key stays strictly inside browser `localStorage` and requests go directly to Google's official API.

---

### 📊 Audio & Telephony Specifications

| Specification | Standard Output Value | Compatibility & Notes |
| :--- | :--- | :--- |
| **Container Format** | `WAV (RIFF)` | Universal PBX & VoIP compatibility |
| **Audio Codec** | `Uncompressed PCM` | Lossless reference baseline |
| **Bit Depth** | `16-bit Signed` | Native Asterisk / Issabel / FreePBX / 3CX |
| **Sample Rate** | `8000 Hz (8 kHz)` | Standard PSTN / G.711 telephony bandwidth |
| **Channels** | `Mono (1 Channel)` | Optimized for telephone line playback |
| **AI Models** | `gemini-3.8-flash-tts` · `gemini-3.8-flash` | Persian voice synthesis & call architecture |
| **PBX Helper Script** | `scripts/convert-to-pbx.sh` (`ffmpeg`) | Generates `_pbx.wav`, `.ulaw`, `.alaw`, `.gsm` |

---

### 🧭 Module Comparison (Recording Studio vs AI Call Architect)

| Capability | Recording Studio (`/studio/`) | AI Call Architect |
| :--- | :--- | :--- |
| **Primary Role** | Script editing, voice/style selection, WAV export | Cognitive load analysis, Ezafeh marking, dialplan design |
| **Gemini Model** | `gemini-3.8-flash-tts` | `gemini-3.8-flash` (structured JSON response) |
| **Specialized Controls** | `G.711` bandpass filter, `ِ` / `<breath>` chips, `0.8x–1.2x` speed | Clarity score, phonetic stress guide, `DTMF` matrix, 1-click apply |
| **No-Key Fallback Mode** | Synthesized `8000Hz` telephony chime preview | Sample emergency IVR analysis & dialplan preview |

---

### 📖 Step-by-Step Usage Guide

1. **Add Your Free Gemini API Key:** Generate a key in [Google AI Studio](https://aistudio.google.com/api-keys), open **[https://ivr.alirezasafdari.ir/studio/](https://ivr.alirezasafdari.ir/studio/)**, paste the key into the header bar, and click **Save Key** (`localStorage`).
2. **Optimize Script & Ezafeh (Optional):** Switch to **Call Architect**, choose your scenario goal, run the AI analysis, inspect the diacritized text and DTMF routing table, and apply it directly to the Recording Studio.
3. **Select Voice, Tone & Generate Audio:** Pick one of the 30 Gemini voices (`Kore`, `Zephyr`, or `Aoede` work great for calm Persian receptionists), set an optional `Speech Metadata Style`, and generate the prompt.
4. **Verify Over G.711 & Export:** Toggle the **G.711 PSTN Filter** to test real telephone clarity, download `ivr_audio_8khz.wav`, and upload it straight to **System Recordings** in Issabel or FreePBX.

---

### 🛠️ Self-Hosted Deployment & PBX Format Conversion

```bash
# 1. Clone the repository
git clone https://github.com/alireza-safdarii/persian-ivr-studio.git
cd persian-ivr-studio

# 2. Serve locally as a pure static site (no Node.js or build step required)
python -m http.server 8080
# Open http://localhost:8080/ (landing page) or http://localhost:8080/studio/ (app)
```

```bash
# Convert 8kHz WAV to compressed Asterisk / Issabel / FreePBX formats (requires ffmpeg)
chmod +x scripts/convert-to-pbx.sh
./scripts/convert-to-pbx.sh ivr_audio_8khz.wav

# Outputs:
# ivr_audio_8khz_pbx.wav  |  ivr_audio_8khz.ulaw  |  ivr_audio_8khz.alaw  |  ivr_audio_8khz.gsm
```

---

### ❓ Frequently Asked Questions (FAQ)

**Does the exported WAV work directly in Issabel and Asterisk without re-encoding?**
Yes. The browser outputs exact `PCM 16-bit, 8000Hz, Mono WAV` files natively expected by Asterisk-based PBXs. If you also need `.ulaw`, `.alaw`, or `.gsm` files, run `./scripts/convert-to-pbx.sh`.

**Do I need Node.js, Python, or a backend server to run Persian IVR Studio?**
No. Both the landing page (`/`) and the full studio (`/studio/`) run completely client-side as static web assets.

**Why does a synthesized chime play on initial load?**
Until a `GEMINI_API_KEY` is saved in the header, the player enters a built-in telephony preview mode so you can test the waveform and `G.711` bandpass filter immediately.

---

### 🤝 Contributing & License

Contributions, bug reports, and pull requests for Persian pronunciation improvements and new IVR presets are welcome. If you find this project useful, please support it with a **Star ⭐**.

📄 Licensed under the **[Non-Commercial License](./LICENSE)** (free for personal, educational, and non-commercial use; commercial use requires prior written permission).

</div>
