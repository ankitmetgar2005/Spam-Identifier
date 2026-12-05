# Fraud Protector — Digital Arrest & Scam Protection

**Fraud Protector** is a mobile-first web application designed to help people in India spot **"digital arrest" scam tactics**, fake police calls, AI-cloned voicemails, staged video calls, and fraudulent links before panic or financial loss occurs.

## Implemented Features

1. **22 Recognized Indian Languages + English (Top-Right Picker)**
   - Select English or any of the 22 Eighth Schedule Indian languages (`Assamese`, `Bengali`, `Bodo`, `Dogri`, `Gujarati`, `Hindi`, `Kannada`, `Kashmiri`, `Konkani`, `Maithili`, `Malayalam`, `Manipuri`, `Marathi`, `Nepali`, `Odia`, `Punjabi`, `Sanskrit`, `Santali`, `Sindhi`, `Tamil`, `Telugu`, `Urdu`) from the top-right header.
   - Translates the interface (`POST /api/translate`), returns scam verdicts in the chosen language (`POST /api/analyze`), speaks read-aloud verdicts in that language (`POST /api/speak`), and configures Live Guard coaching in the selected language (`/api/live-coach?lang=...`).
2. **White Text Boxes with Green Typography on a Forest-Green Canvas**
   - Forest-green external backdrop (`#064E3B`) paired with crisp white cards, input boxes, dropzones, and selectors using deep forest-green text (`#064E3B` / `#15803D`) for calm, legible contrast.
3. **Separate Message Check (Paste or Upload File)**
   - Paste WhatsApp/SMS messages or describe what a caller said (up to 5,000 characters), OR upload a `.txt`, `.eml`, `.csv`, or `.log` message/chat export file (up to 256 KB), and click **Check Message** directly.
4. **Fake & Lookalike Link / URL Check (Zero-Fetch)**
   - Paste any suspicious link into **Check a Link or URL**. Fraud Protector inspects the address structure statically on the server—never opening or fetching the untrusted website—to catch fake `.gov.in` / bank lookalikes, subdomain traps, `@` credential spoofing, raw IP URLs, punycode homoglyphs, `.apk` lures, and shorteners.
5. **Fake Voicemail, Call & Video Call Check + Automatic Local Voice & Face Recording**
   - Upload an audio or video clip (up to 8 MB) or record speakerphone audio directly in the browser to inspect AI-cloned voicemails, fake police calls, and staged video calls.
   - Inside **Live Call & Video Guard**, when fraud is detected during a live call or shared video call, Fraud Protector automatically records the caller's audio/video and captures up to 4 JPEG face snapshots strictly in browser memory for instant `.webm` and `.jpg` download.
6. **Separate Screenshot Check & One-Tap Warning Signs**
   - Upload a `PNG`, `JPEG`, or `WEBP` screenshot (up to 4 MB), tap matching digital-arrest warning signs, or combine inputs with **Check Everything Together**.
7. **High-Risk Emergency Takeover (`1930` · `112` · `911`) & National Fraud Detection Agencies Section**
   - High-risk checks trigger a high-contrast **"Hang up. Do not pay."** takeover with direct `1930` / `112` / `911` dialers, WhatsApp/clipboard family alerts, and `cybercrime.gov.in` reporting.
   - A dedicated bottom section (**Report to National Fraud Detection Agencies**) links directly to **1930** (National Cyber Crime Helpline), **cybercrime.gov.in**, and **Chakshu — Sanchar Saathi** (`sancharsaathi.gov.in`).
8. **Session History & Combined Fraud Receipt Downloads (Upper-Right Corner)**
   - **History** stores session checks in `sessionStorage` (cleared when the tab closes) with verdict emojis (`😠` Fraud/High Risk, `🤔` Caution, `😊` Low Risk).
   - **Download Receipt** exports combined PDF (`.pdf`) and plain-text (`.txt`) Fraud Protector assessment receipts including `1930`, `cybercrime.gov.in`, and Chakshu (`sancharsaathi.gov.in`).

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Configure environment** (set `GEMINI_API_KEY` in your environment or AI Studio Secrets panel):
   ```bash
   cp .env.example .env
   ```
3. **Run development server (port 3000)**:
   ```bash
   npm run dev
   ```
4. **Run all tests**:
   ```bash
   npm test
   ```
5. **Typecheck & build**:
   ```bash
   npm run lint && npm run build
   ```
