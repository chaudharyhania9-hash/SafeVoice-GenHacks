# 🛡️ SafeVoice — Global Two-Way Multilingual Emergency & Accessibility Communicator

**SafeVoice** is a mobile-first Progressive Web App (PWA) built for **GenHacks 2026** (*Healthcare & Environmental Track*) that empowers **deaf, mute, color-blind, and anxiety/panic-stricken individuals** to communicate during medical, safety, and everyday emergencies without relying on speech or color vision.

---

## 🌍 The Problem
* **430+ million people** worldwide live with disabling hearing loss (WHO), yet standard emergency helplines rely almost exclusively on two-way voice phone calls.
* **260+ million people** live with anxiety disorders, and severe panic attacks, asthma flare-ups, or trauma frequently trigger acute **speech freeze**, leaving callers unable to speak or dial under stress.
* **300+ million color-blind users** struggle with standard red/green emergency interfaces, while native-language reversion under trauma makes English-only emergency tools hard to use globally.

---

## ✨ Key Features
* **🌐 Global Country & Local Helpline Detection:** Automatically detects the user's country via GPS (with searchable worldwide coverage) and maps exact local numbers—including **Pakistan (`115` Edhi Ambulance, `1020` Chhipa Ambulance, `1122` Rescue, `15` Police)** alongside international helplines.
* **🗣️ Two-Way Live Transcriber & Comfort Language Bridge:** Converts responder speech into large, real-time captions (`SpeechRecognition`) and speaks quick replies or typed messages aloud (`speechSynthesis`) in **100+ world languages** (Urdu, Sindhi, Punjabi, English, Hindi, Arabic, Spanish, French, and more).
* **📞 Live Call & Speakerphone Bridge:** Assists deaf and non-verbal callers during active voice calls using speakerphone voice-proxy prompts, live two-way call captions, and 1-tap silent SMS/WhatsApp dispatch packets with live GPS coordinates.
* **👁️ True Monochrome Color-Safe Mode:** Eliminates reliance on red, green, blue, and yellow completely—using layered charcoal/silver luminance contrast, distinct border patterns, and geometric shape badges (`▲`, `■`, `●`, `★`, `◆`) safe even for complete monochromacy.
* **⏱️ 5-Second False-Alarm Cancel Protection & Panic Mode:** Prevents accidental emergency calls with a 5-second cancel countdown, while providing instant 1-tap calming breathing exercises and Paramedic Medical ID access during panic attacks.

---

## 🛠️ Tech Stack
* **Frontend:** React, TypeScript, Tailwind CSS, Vite
* **Browser APIs:** Web Speech API (`SpeechRecognition` & `speechSynthesis`), Geolocation API (`navigator.geolocation`), LocalStorage API
* **Design & Deployment:** Figma Make, GitHub, Vercel

