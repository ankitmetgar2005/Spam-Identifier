# LinkedIn Post Draft for Pause

Scammers running "digital arrest" frauds in India don't win because people are foolish. They win because they weaponize fear, isolation, and urgency in the first 90 seconds.

By the time someone realizes a fake "CBI / Mumbai Police / Customs officer" on a WhatsApp video call has no legal power to arrest them over a screen, they've already been kept on the line for hours—told not to tell their family, and pressured into transferring savings to "verify" their account.

So I built **Pause**: a calm, mobile-first web tool designed specifically for non-tech-savvy users and parents in India to interrupt that hook before panic takes over.

**What Pause does when seconds matter:**
1. **Quick Message & Screenshot Check**: Paste a scary text or upload a screenshot, tap any warning signs happening right now ("claims to be police/CBI", "told to keep it secret", "stay on video call", "asked to transfer money"), and get a plain-English verdict.
2. **Live Call Mode**: Put a suspicious caller on speakerphone—Pause listens in real time via Gemini Live, runs instant red-flag checks on every phrase, and coaches you calmly to cut the call if scam hooks appear.
3. **Calm Voice Read-Aloud**: One tap reads the verdict and steps aloud in a steady voice for anxious or older users.
4. **High-Risk Takeover**: Immediately displays **"Hang up. Do not pay."** alongside one-tap dialers for **1930** (India Cyber Helpline), **112** (India Emergency), and **911**, a link to **cybercrime.gov.in**, and privacy-safe **Share Alert with Family**.

**Engineering & safety principles behind the build:**
- **Hybrid Rules + Multimodal AI (`gemini-4-hydrogen`, `gemini-4-live`, `gemini-3.8-flash-lite-tts`)**: Deterministic Indian scam-pattern rules act as a strict safety floor alongside Gemini's screenshot, live audio, and TTS capabilities.
- **Graceful fallback, zero false promises**: If AI fails or is offline, the built-in rule engine and browser speech fallback still deliver full protection—and the app is strictly prohibited from ever claiming anything is "100% safe".
- **Zero data storage**: Text, screenshots, and live call audio are processed statelessly in memory and never saved to a database, disk, or logs.
- **Hardened server boundary**: API key strictly on the Express server, character & 4 MB image limits, PNG/JPG/WEBP magic-byte verification, sliding-window IP rate limiting, and randomized boundary tags for prompt-injection defence.

Real Indian police, CBI, ED, and courts never arrest citizens on a video call—and never ask you to pay money to prove your innocence. Sometimes all someone needs in a terrifying moment is a steady pause button.

#DigitalArrest #CyberSafety #India #AIForGood #TypeScript #WebSecurity #Accessibility
