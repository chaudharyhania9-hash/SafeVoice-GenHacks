import { useEffect, useMemo, useRef, useState } from "react";

type EmergencyKind = "ambulance" | "fire" | "police";
type ActionKind = EmergencyKind | "contact";
type MedicalProfile = {
  name: string;
  bloodType: string;
  conditions: string;
  contact: string;
};
type ConversationMessage = {
  id: number;
  role: "responder" | "you";
  text: string;
};

const countries = [
  ["PK", "Pakistan"],
  ["AF", "Afghanistan"],
  ["AL", "Albania"],
  ["DZ", "Algeria"],
  ["AD", "Andorra"],
  ["AO", "Angola"],
  ["AG", "Antigua and Barbuda"],
  ["AR", "Argentina"],
  ["AM", "Armenia"],
  ["AU", "Australia"],
  ["AT", "Austria"],
  ["AZ", "Azerbaijan"],
  ["BS", "Bahamas"],
  ["BH", "Bahrain"],
  ["BD", "Bangladesh"],
  ["BB", "Barbados"],
  ["BY", "Belarus"],
  ["BE", "Belgium"],
  ["BZ", "Belize"],
  ["BJ", "Benin"],
  ["BT", "Bhutan"],
  ["BO", "Bolivia"],
  ["BA", "Bosnia and Herzegovina"],
  ["BW", "Botswana"],
  ["BR", "Brazil"],
  ["BN", "Brunei"],
  ["BG", "Bulgaria"],
  ["BF", "Burkina Faso"],
  ["BI", "Burundi"],
  ["CV", "Cabo Verde"],
  ["KH", "Cambodia"],
  ["CM", "Cameroon"],
  ["CA", "Canada"],
  ["CF", "Central African Republic"],
  ["TD", "Chad"],
  ["CL", "Chile"],
  ["CN", "China"],
  ["CO", "Colombia"],
  ["KM", "Comoros"],
  ["CG", "Congo"],
  ["CD", "Congo, Democratic Republic"],
  ["CR", "Costa Rica"],
  ["CI", "Côte d’Ivoire"],
  ["HR", "Croatia"],
  ["CU", "Cuba"],
  ["CY", "Cyprus"],
  ["CZ", "Czechia"],
  ["DK", "Denmark"],
  ["DJ", "Djibouti"],
  ["DM", "Dominica"],
  ["DO", "Dominican Republic"],
  ["EC", "Ecuador"],
  ["EG", "Egypt"],
  ["SV", "El Salvador"],
  ["GQ", "Equatorial Guinea"],
  ["ER", "Eritrea"],
  ["EE", "Estonia"],
  ["SZ", "Eswatini"],
  ["ET", "Ethiopia"],
  ["FJ", "Fiji"],
  ["FI", "Finland"],
  ["FR", "France"],
  ["GA", "Gabon"],
  ["GM", "Gambia"],
  ["GE", "Georgia"],
  ["DE", "Germany"],
  ["GH", "Ghana"],
  ["GR", "Greece"],
  ["GD", "Grenada"],
  ["GT", "Guatemala"],
  ["GN", "Guinea"],
  ["GW", "Guinea-Bissau"],
  ["GY", "Guyana"],
  ["HT", "Haiti"],
  ["HN", "Honduras"],
  ["HU", "Hungary"],
  ["IS", "Iceland"],
  ["IN", "India"],
  ["ID", "Indonesia"],
  ["IR", "Iran"],
  ["IQ", "Iraq"],
  ["IE", "Ireland"],
  ["IL", "Israel"],
  ["IT", "Italy"],
  ["JM", "Jamaica"],
  ["JP", "Japan"],
  ["JO", "Jordan"],
  ["KZ", "Kazakhstan"],
  ["KE", "Kenya"],
  ["KI", "Kiribati"],
  ["KP", "Korea, North"],
  ["KR", "Korea, South"],
  ["KW", "Kuwait"],
  ["KG", "Kyrgyzstan"],
  ["LA", "Laos"],
  ["LV", "Latvia"],
  ["LB", "Lebanon"],
  ["LS", "Lesotho"],
  ["LR", "Liberia"],
  ["LY", "Libya"],
  ["LI", "Liechtenstein"],
  ["LT", "Lithuania"],
  ["LU", "Luxembourg"],
  ["MG", "Madagascar"],
  ["MW", "Malawi"],
  ["MY", "Malaysia"],
  ["MV", "Maldives"],
  ["ML", "Mali"],
  ["MT", "Malta"],
  ["MH", "Marshall Islands"],
  ["MR", "Mauritania"],
  ["MU", "Mauritius"],
  ["MX", "Mexico"],
  ["FM", "Micronesia"],
  ["MD", "Moldova"],
  ["MC", "Monaco"],
  ["MN", "Mongolia"],
  ["ME", "Montenegro"],
  ["MA", "Morocco"],
  ["MZ", "Mozambique"],
  ["MM", "Myanmar"],
  ["NA", "Namibia"],
  ["NR", "Nauru"],
  ["NP", "Nepal"],
  ["NL", "Netherlands"],
  ["NZ", "New Zealand"],
  ["NI", "Nicaragua"],
  ["NE", "Niger"],
  ["NG", "Nigeria"],
  ["MK", "North Macedonia"],
  ["NO", "Norway"],
  ["OM", "Oman"],
  ["PW", "Palau"],
  ["PS", "Palestine"],
  ["PA", "Panama"],
  ["PG", "Papua New Guinea"],
  ["PY", "Paraguay"],
  ["PE", "Peru"],
  ["PH", "Philippines"],
  ["PL", "Poland"],
  ["PT", "Portugal"],
  ["QA", "Qatar"],
  ["RO", "Romania"],
  ["RU", "Russia"],
  ["RW", "Rwanda"],
  ["KN", "Saint Kitts and Nevis"],
  ["LC", "Saint Lucia"],
  ["VC", "Saint Vincent and the Grenadines"],
  ["WS", "Samoa"],
  ["SM", "San Marino"],
  ["ST", "São Tomé and Príncipe"],
  ["SA", "Saudi Arabia"],
  ["SN", "Senegal"],
  ["RS", "Serbia"],
  ["SC", "Seychelles"],
  ["SL", "Sierra Leone"],
  ["SG", "Singapore"],
  ["SK", "Slovakia"],
  ["SI", "Slovenia"],
  ["SB", "Solomon Islands"],
  ["SO", "Somalia"],
  ["ZA", "South Africa"],
  ["SS", "South Sudan"],
  ["ES", "Spain"],
  ["LK", "Sri Lanka"],
  ["SD", "Sudan"],
  ["SR", "Suriname"],
  ["SE", "Sweden"],
  ["CH", "Switzerland"],
  ["SY", "Syria"],
  ["TW", "Taiwan"],
  ["TJ", "Tajikistan"],
  ["TZ", "Tanzania"],
  ["TH", "Thailand"],
  ["TL", "Timor-Leste"],
  ["TG", "Togo"],
  ["TO", "Tonga"],
  ["TT", "Trinidad and Tobago"],
  ["TN", "Tunisia"],
  ["TR", "Türkiye"],
  ["TM", "Turkmenistan"],
  ["TV", "Tuvalu"],
  ["UG", "Uganda"],
  ["UA", "Ukraine"],
  ["AE", "United Arab Emirates"],
  ["GB", "United Kingdom"],
  ["US", "United States"],
  ["UY", "Uruguay"],
  ["UZ", "Uzbekistan"],
  ["VU", "Vanuatu"],
  ["VA", "Vatican City"],
  ["VE", "Venezuela"],
  ["VN", "Vietnam"],
  ["YE", "Yemen"],
  ["ZM", "Zambia"],
  ["ZW", "Zimbabwe"],
] as const;

const languageFallbacks = [
  ["en-US", "English (United States)"],
  ["en-GB", "English (United Kingdom)"],
  ["ur-PK", "Urdu"],
  ["sd-PK", "Sindhi"],
  ["pa-PK", "Punjabi"],
  ["ps-AF", "Pashto"],
  ["hi-IN", "Hindi"],
  ["ar-SA", "Arabic"],
  ["bn-BD", "Bengali"],
  ["ta-IN", "Tamil"],
  ["te-IN", "Telugu"],
  ["mr-IN", "Marathi"],
  ["gu-IN", "Gujarati"],
  ["fa-IR", "Persian / Farsi"],
  ["tr-TR", "Turkish"],
  ["es-ES", "Spanish"],
  ["fr-FR", "French"],
  ["de-DE", "German"],
  ["it-IT", "Italian"],
  ["pt-BR", "Portuguese"],
  ["ru-RU", "Russian"],
  ["uk-UA", "Ukrainian"],
  ["pl-PL", "Polish"],
  ["nl-NL", "Dutch"],
  ["sv-SE", "Swedish"],
  ["ja-JP", "Japanese"],
  ["ko-KR", "Korean"],
  ["zh-CN", "Mandarin Chinese"],
  ["zh-HK", "Cantonese"],
  ["vi-VN", "Vietnamese"],
  ["th-TH", "Thai"],
  ["id-ID", "Indonesian"],
  ["ms-MY", "Malay"],
  ["fil-PH", "Tagalog"],
  ["sw-KE", "Swahili"],
  ["ha-NG", "Hausa"],
  ["yo-NG", "Yoruba"],
  ["zu-ZA", "Zulu"],
  ["am-ET", "Amharic"],
  ["ne-NP", "Nepali"],
  ["si-LK", "Sinhala"],
  ["el-GR", "Greek"],
] as const;

type Numbers = { ambulance: string[]; fire: string[]; police: string[]; verified?: boolean };
const defaults: Numbers = { ambulance: ["112"], fire: ["112"], police: ["112"] };
const emergencyNumbers: Record<string, Numbers> = {
  PK: { ambulance: ["115", "1020"], fire: ["1122"], police: ["15"], verified: true },
  IN: { ambulance: ["102", "108"], fire: ["101"], police: ["100", "112"], verified: true },
  BD: { ambulance: ["999"], fire: ["999"], police: ["999"], verified: true },
  AE: { ambulance: ["998"], fire: ["997"], police: ["999"], verified: true },
  SA: { ambulance: ["997"], fire: ["998"], police: ["999"], verified: true },
  US: { ambulance: ["911"], fire: ["911"], police: ["911"], verified: true },
  CA: { ambulance: ["911"], fire: ["911"], police: ["911"], verified: true },
  GB: { ambulance: ["999", "112"], fire: ["999", "112"], police: ["999", "112"], verified: true },
  AU: { ambulance: ["000"], fire: ["000"], police: ["000"], verified: true },
  NZ: { ambulance: ["111"], fire: ["111"], police: ["111"], verified: true },
  JP: { ambulance: ["119"], fire: ["119"], police: ["110"], verified: true },
  KR: { ambulance: ["119"], fire: ["119"], police: ["112"], verified: true },
  CN: { ambulance: ["120"], fire: ["119"], police: ["110"], verified: true },
  BR: { ambulance: ["192"], fire: ["193"], police: ["190"], verified: true },
  ZA: { ambulance: ["10177"], fire: ["10177"], police: ["10111"], verified: true },
  DE: { ambulance: ["112"], fire: ["112"], police: ["110"], verified: true },
  FR: { ambulance: ["15"], fire: ["18"], police: ["17"], verified: true },
  ES: { ambulance: ["112"], fire: ["112"], police: ["112"], verified: true },
  IT: { ambulance: ["112"], fire: ["112"], police: ["112"], verified: true },
  TR: { ambulance: ["112"], fire: ["112"], police: ["112"], verified: true },
  RU: { ambulance: ["103", "112"], fire: ["101", "112"], police: ["102", "112"], verified: true },
};

const emergencyMeta = {
  ambulance: { icon: "✚", label: "Call ambulance", shape: "▲", className: "ambulance" },
  fire: { icon: "◈", label: "Rescue / fire", shape: "■", className: "fire" },
  police: { icon: "★", label: "Call police", shape: "●", className: "police" },
  contact: { icon: "⌁", label: "Alert close contact", shape: "★", className: "contact" },
};

function IconShield() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 4 41 10v12c0 11-6.8 18.2-17 22C13.8 40.2 7 33 7 22V10l17-6Z" />
      <path d="M16 24h4l2-7 4 14 2-7h5" />
    </svg>
  );
}

function App() {
  const [theme, setTheme] = useState<"dark" | "light">(
    () => (localStorage.getItem("sv-theme") as "dark" | "light") || "dark",
  );
  const [colorSafe, setColorSafe] = useState(
    () => localStorage.getItem("sv-color-safe") === "true",
  );
  const [country, setCountry] = useState(() => localStorage.getItem("sv-country") || "PK");
  const [language, setLanguage] = useState(() => localStorage.getItem("sv-language") || "en-US");
  const [voiceLanguages, setVoiceLanguages] = useState<[string, string][]>([...languageFallbacks]);
  const [location, setLocation] = useState<{ lat: number; lng: number; city?: string } | null>(
    null,
  );
  const [locationStatus, setLocationStatus] = useState("Location not shared");
  const [pending, setPending] = useState<ActionKind | null>(null);
  const [countdown, setCountdown] = useState(5);
  const [active, setActive] = useState<ActionKind | null>(null);
  const [panic, setPanic] = useState(false);
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [interimTranscript, setInterimTranscript] = useState("");
  const [listening, setListening] = useState(false);
  const [micBlocked, setMicBlocked] = useState(false);
  const [speakText, setSpeakText] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [profile, setProfile] = useState<MedicalProfile>(() => {
    const saved = localStorage.getItem("sv-profile");
    return saved ? JSON.parse(saved) : { name: "", bloodType: "", conditions: "", contact: "" };
  });
  const recognitionRef = useRef<any>(null);
  const messageIdRef = useRef(0);

  const numbers = emergencyNumbers[country] || defaults;
  const countryName = countries.find(([code]) => code === country)?.[1] || "your country";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("sv-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.colorSafe = String(colorSafe);
    localStorage.setItem("sv-color-safe", String(colorSafe));
  }, [colorSafe]);

  useEffect(() => {
    localStorage.setItem("sv-country", country);
    localStorage.setItem("sv-language", language);
  }, [country, language]);

  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis?.getVoices() || [];
      const unique = new Map(languageFallbacks);
      voices.forEach((voice) => unique.set(voice.lang, `${voice.lang} — ${voice.name}`));
      setVoiceLanguages(Array.from(unique.entries()).sort((a, b) => a[1].localeCompare(b[1])));
    };
    loadVoices();
    window.speechSynthesis?.addEventListener("voiceschanged", loadVoices);
    return () => window.speechSynthesis?.removeEventListener("voiceschanged", loadVoices);
  }, []);

  useEffect(() => {
    if (!pending) return;
    setCountdown(5);
    const id = window.setInterval(() => {
      setCountdown((value) => {
        if (value <= 1) {
          window.clearInterval(id);
          activateEmergency(pending);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [pending]);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>(".conversation-feed").forEach((feed) => {
      feed.scrollTop = feed.scrollHeight;
    });
  }, [messages, interimTranscript]);

  const mapUrl = location ? `https://www.google.com/maps?q=${location.lat},${location.lng}` : "";
  const locationText = location
    ? `${location.lat.toFixed(5)}, ${location.lng.toFixed(5)}`
    : "Not available";

  function speak(message: string) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = language;
    const voice = window.speechSynthesis
      .getVoices()
      .find((item) => item.lang === language || item.lang.startsWith(language.split("-")[0]));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  }

  function speakReply(message: string, clearInput = false) {
    const cleanMessage = message.trim();
    if (!cleanMessage) return;
    setMessages((current) => [
      ...current,
      { id: ++messageIdRef.current, role: "you", text: cleanMessage },
    ]);
    speak(cleanMessage);
    if (clearInput) setSpeakText("");
  }

  function activateEmergency(kind: ActionKind) {
    setPending(null);
    setActive(kind);
    const helpType =
      kind === "contact" ? "my close contact" : kind === "fire" ? "rescue or fire services" : kind;
    const message = `Emergency. I need ${helpType}. I may not be able to speak. My location is ${locationText}.`;
    speak(message);
  }

  async function detectLocation() {
    if (!navigator.geolocation) {
      setLocationStatus("Geolocation is not supported on this device");
      return;
    }
    setLocationStatus("Finding your live location…");
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const next = { lat: coords.latitude, lng: coords.longitude, city: "" };
        setLocation(next);
        setLocationStatus("Live location ready");
        try {
          const response = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${coords.latitude}&longitude=${coords.longitude}&localityLanguage=en`,
          );
          if (!response.ok) return;
          const data = await response.json();
          setLocation({ ...next, city: data.city || data.locality || "" });
          const detected = countries.find(([code]) => code === data.countryCode);
          if (detected) setCountry(detected[0]);
        } catch {
          setLocationStatus("Coordinates ready; place name unavailable");
        }
      },
      () => setLocationStatus("Location permission denied — select your country manually"),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  async function copyLocation() {
    const message = buildDispatchMessage();
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(message);
      } else {
        const field = document.createElement("textarea");
        field.value = message;
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        field.remove();
      }
      setLocationStatus("Full emergency alert copied");
    } catch {
      setLocationStatus("Copy blocked — select and copy from the call bridge");
    }
  }

  function buildDispatchMessage(kind: ActionKind | "general" = "general") {
    const service =
      kind === "general"
        ? "Emergency help"
        : kind === "contact"
          ? "Immediate assistance"
          : emergencyMeta[kind].label;
    return `[DEAF/NON-VERBAL CALLER — PLEASE RESPOND VIA TEXT]\n${service} needed in ${countryName}.\nLocal helplines: Ambulance ${numbers.ambulance.join(" / ")}, Rescue/Fire ${numbers.fire.join(" / ")}, Police ${numbers.police.join(" / ")}.\nLocation: ${mapUrl || "Not shared"}\nMedical ID: ${profile.name || "Not set"}; Blood type: ${profile.bloodType || "Not set"}; Allergies/conditions: ${profile.conditions || "Not set"}.`;
  }

  function speakProxyMessage() {
    speak(
      `Automated emergency message. The caller is deaf or non-verbal. Please keep this call on speakerphone and do not hang up. Assistance is needed at ${locationText}. They will reply using text-to-speech.`,
    );
  }

  function startListening() {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMicBlocked(true);
      return;
    }
    recognitionRef.current?.stop();
    const recognition = new SpeechRecognition();
    recognition.lang = language;
    recognition.interimResults = true;
    recognition.continuous = true;
    recognition.onresult = (event: any) => {
      const finalMessages: ConversationMessage[] = [];
      let interim = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        const text = result[0].transcript.trim();
        if (!text) continue;
        if (result.isFinal) {
          finalMessages.push({
            id: ++messageIdRef.current,
            role: "responder",
            text,
          });
        } else {
          interim += `${text} `;
        }
      }
      if (finalMessages.length) {
        setMessages((current) => [...current, ...finalMessages]);
      }
      setInterimTranscript(interim.trim());
    };
    recognition.onend = () => {
      setListening(false);
      setInterimTranscript("");
    };
    recognition.onerror = (event: any) => {
      setListening(false);
      setInterimTranscript("");
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        setMicBlocked(true);
      }
    };
    try {
      setMicBlocked(false);
      recognition.start();
    } catch {
      setMicBlocked(true);
      return;
    }
    recognitionRef.current = recognition;
    setListening(true);
  }

  function stopListening() {
    recognitionRef.current?.stop();
    setListening(false);
    setInterimTranscript("");
  }

  function conversationFeed(extraClass = "") {
    return (
      <div className={`conversation-feed ${extraClass}`} aria-live="polite">
        {!messages.length && !interimTranscript && (
          <p className="conversation-empty">
            {listening
              ? "Listening for the responder…"
              : "Start listening, then use quick replies to build the conversation."}
          </p>
        )}
        {messages.map((message) => (
          <div className={`conversation-row ${message.role}`} key={message.id}>
            <span>{message.role === "responder" ? "Responder" : "You"}</span>
            <p>{message.text}</p>
          </div>
        ))}
        {interimTranscript && (
          <div className="conversation-row responder interim">
            <span>Responder · listening</span>
            <p>{interimTranscript}</p>
          </div>
        )}
      </div>
    );
  }

  function saveProfile(event: React.FormEvent) {
    event.preventDefault();
    localStorage.setItem("sv-profile", JSON.stringify(profile));
    setProfileOpen(false);
  }

  const contactMessage = useMemo(
    () => encodeURIComponent(buildDispatchMessage("contact")),
    [mapUrl, country, profile],
  );

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#main" aria-label="SafeVoice home">
          <span className="logo">
            <IconShield />
          </span>
          <span>
            <strong>SafeVoice</strong>
            <small>Emergency communicator</small>
          </span>
        </a>
        <div className="top-actions" aria-label="Display preferences">
          <button
            className="icon-button"
            onClick={() => setColorSafe(!colorSafe)}
            aria-pressed={colorSafe}
            title="Color-blind safe mode"
          >
            <span aria-hidden="true">◉</span>
            <span className="desktop-label">Color safe</span>
          </button>
          <button
            className="icon-button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            title={`Use ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
            <span className="desktop-label">{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
        </div>
      </header>

      <main id="main">
        <section className="control-card" aria-labelledby="setup-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Your setup</span>
              <h1 id="setup-title">Help that speaks for you</h1>
            </div>
            <button className="profile-button" onClick={() => setProfileOpen(true)}>
              Medical ID <span aria-hidden="true">›</span>
            </button>
          </div>
          <div className="select-grid">
            <label>
              Comfort language
              <select value={language} onChange={(event) => setLanguage(event.target.value)}>
                {voiceLanguages.map(([code, name]) => (
                  <option key={`${code}-${name}`} value={code}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Current country
              <select value={country} onChange={(event) => setCountry(event.target.value)}>
                {countries.map(([code, name]) => (
                  <option key={code} value={code}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="location-banner" aria-live="polite">
          <div className="location-icon" aria-hidden="true">
            ⌖
          </div>
          <div className="location-copy">
            <strong>{location?.city ? `${location.city}, ${countryName}` : locationStatus}</strong>
            <span>{location ? locationText : "Share location for faster help"}</span>
          </div>
          <div className="location-actions">
            <button className="small-primary" onClick={detectLocation}>
              Use my GPS
            </button>
            <button className="copy-button" onClick={copyLocation}>
              Copy alert
            </button>
          </div>
        </section>

        <section className="emergency-section" aria-labelledby="emergency-title">
          <div className="section-heading compact">
            <div>
              <span className="eyebrow danger">Emergency actions</span>
              <h2 id="emergency-title">What help do you need?</h2>
            </div>
            <span className="availability">
              <i /> Ready
            </span>
          </div>
          <div className={`emergency-grid ${colorSafe ? "color-safe" : ""}`}>
            {(Object.keys(emergencyMeta) as ActionKind[]).map((kind) => {
              const item = emergencyMeta[kind];
              return (
                <button
                  key={kind}
                  className={`emergency-button ${item.className}`}
                  onClick={() => setPending(kind)}
                >
                  <span className="shape-badge">{item.shape}</span>
                  <span className="emergency-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="emergency-label">{item.label}</span>
                  <span className="emergency-number">
                    {kind === "contact" ? "SMS / WhatsApp" : numbers[kind].join(" / ")}
                  </span>
                </button>
              );
            })}
            <button
              className="emergency-button panic"
              onClick={() => {
                setPanic(true);
                speak(
                  "I am having a panic attack. Please stay with me and help me breathe slowly.",
                );
              }}
            >
              <span className="shape-badge">◆</span>
              <span className="emergency-icon" aria-hidden="true">
                ◎
              </span>
              <span className="emergency-label">Panic / anxiety</span>
              <span className="emergency-number">Calm help now</span>
            </button>
          </div>
          <p className="safety-note">
            <strong>{numbers.verified ? "Local number set" : "Fallback number shown"}:</strong>{" "}
            Emergency numbers can change or vary by region. Verify local numbers before relying on
            SafeVoice.
          </p>
        </section>

        <section className="conversation-section" aria-labelledby="conversation-title">
          <div className="section-heading compact">
            <div>
              <span className="eyebrow">Two-way communication</span>
              <h2 id="conversation-title">Speak, listen & understand</h2>
            </div>
          </div>
          <div className="conversation-grid">
            <article className="panel transcript-panel">
              <div className="panel-title">
                <span className="panel-icon" aria-hidden="true">
                  〽
                </span>
                <div>
                  <h3>Responder transcriber</h3>
                  <p>Speech becomes large live captions</p>
                </div>
              </div>
              {conversationFeed()}
              <button
                className={`listen-button ${listening ? "listening" : ""}`}
                onClick={listening ? stopListening : startListening}
              >
                <span aria-hidden="true">{listening ? "■" : "●"}</span>{" "}
                {listening ? "Stop listening" : "Listen to responder"}
              </button>
              {micBlocked && (
                <p className="mic-note">
                  Live mic requires full browser mode — deploy or open in new tab to transcribe real
                  speech.
                </p>
              )}
            </article>

            <article className="panel speak-panel">
              <div className="panel-title">
                <span className="panel-icon" aria-hidden="true">
                  )))
                </span>
                <div>
                  <h3>Quick reply & type-to-speak</h3>
                  <p>Your words, spoken clearly</p>
                </div>
              </div>
              <div className="quick-replies">
                {[
                  "Yes",
                  "No",
                  "I am Deaf — please speak into the mic",
                  "I am Mute / cannot speak",
                  "Please call my family",
                ].map((text) => (
                  <button key={text} onClick={() => speakReply(text)}>
                    {text}
                  </button>
                ))}
              </div>
              <label className="speak-input">
                <span>Type your message</span>
                <textarea
                  value={speakText}
                  onChange={(event) => setSpeakText(event.target.value)}
                  placeholder="Type what you need to say…"
                  rows={3}
                />
              </label>
              <button
                className="speak-button"
                onClick={() => speakReply(speakText, true)}
                disabled={!speakText.trim()}
              >
                Speak message aloud
              </button>
            </article>
          </div>
        </section>
      </main>

      <footer>
        <IconShield />
        <p>
          <strong>SafeVoice supports communication. It does not replace emergency services.</strong>
          <br />
          If you can, call the displayed local number directly.
        </p>
      </footer>

      {pending && (
        <div className="modal-backdrop" role="presentation">
          <div
            className="modal countdown-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="countdown-title"
          >
            <span className="modal-kicker">Accidental-tap protection</span>
            <div className="countdown-ring">
              <strong>{countdown}</strong>
              <span>seconds</span>
            </div>
            <h2 id="countdown-title">Activating {emergencyMeta[pending].label.toLowerCase()}</h2>
            <p>SafeVoice will open the live call and messaging bridge.</p>
            <button className="activate-now" onClick={() => activateEmergency(pending)}>
              Activate now
            </button>
            <button className="cancel-button" onClick={() => setPending(null)}>
              × Cancel — false alarm
            </button>
          </div>
        </div>
      )}

      {active && (
        <div className="call-bridge-backdrop" role="presentation">
          <div
            className="call-bridge"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="call-bridge-title"
          >
            <header className="call-bridge-header">
              <div>
                <span className="live-pill">
                  <i /> Live emergency bridge
                </span>
                <h2 id="call-bridge-title">{emergencyMeta[active].label}</h2>
                <p>Speakerphone, captions, and silent dispatch in one place</p>
              </div>
              <button onClick={() => setActive(null)} aria-label="Close live call bridge">
                ×
              </button>
            </header>

            <div className="in-call-language">
              <label>
                In-call comfort language
                <select value={language} onChange={(event) => setLanguage(event.target.value)}>
                  {voiceLanguages.map(([code, name]) => (
                    <option key={`call-${code}-${name}`} value={code}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              <span>Updates captions and spoken replies immediately</span>
            </div>

            <div className="bridge-actions">
              {active !== "contact" &&
                numbers[active].map((number) => (
                  <a className="bridge-dial" key={number} href={`tel:${number}`}>
                    <span aria-hidden="true">☎</span> Dial {number}
                  </a>
                ))}
              {active === "contact" && profile.contact ? (
                <a className="bridge-dial" href={`tel:${profile.contact}`}>
                  <span aria-hidden="true">☎</span> Call close contact
                </a>
              ) : active === "contact" ? (
                <button
                  className="bridge-dial"
                  onClick={() => {
                    setActive(null);
                    setProfileOpen(true);
                  }}
                >
                  Add close contact number
                </button>
              ) : null}
              <button className="voice-proxy" onClick={speakProxyMessage}>
                <span aria-hidden="true">)))</span>
                <span>
                  <strong>Speak emergency message</strong>
                  <small>Play voice proxy over speakerphone</small>
                </span>
              </button>
            </div>

            <section className="silent-dispatch" aria-labelledby="dispatch-title">
              <div className="dispatch-heading">
                <span className="panel-icon" aria-hidden="true">
                  ↗
                </span>
                <div>
                  <h3 id="dispatch-title">Silent dispatch packet</h3>
                  <p>Includes non-verbal notice, Medical ID, helplines, and GPS</p>
                </div>
              </div>
              <textarea
                readOnly
                value={buildDispatchMessage(active)}
                aria-label="Dispatch packet"
              />
              <div className="dispatch-buttons">
                {profile.contact && (
                  <>
                    <a
                      href={`sms:${profile.contact}?body=${encodeURIComponent(buildDispatchMessage(active))}`}
                    >
                      Send SMS
                    </a>
                    <a
                      href={`https://wa.me/${profile.contact.replace(/\D/g, "")}?text=${encodeURIComponent(buildDispatchMessage(active))}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Send WhatsApp
                    </a>
                  </>
                )}
                {active !== "contact" && (
                  <a
                    href={`sms:${numbers[active][0]}?body=${encodeURIComponent(buildDispatchMessage(active))}`}
                  >
                    SMS dispatch
                  </a>
                )}
                <button onClick={copyLocation}>Copy packet</button>
              </div>
            </section>

            <section className="call-transcriber" aria-labelledby="call-captions-title">
              <div className="call-section-heading">
                <div>
                  <span className="eyebrow">Live two-way call</span>
                  <h3 id="call-captions-title">Responder captions</h3>
                </div>
                <span className={listening ? "listening-status active" : "listening-status"}>
                  {listening ? "Listening" : "Mic ready"}
                </span>
              </div>
              {conversationFeed("call-conversation-feed")}
              <button
                className={`listen-button ${listening ? "listening" : ""}`}
                onClick={listening ? stopListening : startListening}
              >
                {listening ? "Stop listening" : "Listen to responder"}
              </button>
              {micBlocked && (
                <p className="mic-note">
                  Live mic requires full browser mode — deploy or open in new tab to transcribe real
                  speech.
                </p>
              )}
              <div className="quick-replies bridge-replies">
                {["Yes", "No", "Send help now", "I cannot speak"].map((text) => (
                  <button key={`bridge-${text}`} onClick={() => speakReply(text)}>
                    {text}
                  </button>
                ))}
              </div>
              <div className="bridge-type-reply">
                <input
                  value={speakText}
                  onChange={(event) => setSpeakText(event.target.value)}
                  placeholder="Type a reply to speak aloud…"
                  aria-label="Type an in-call reply"
                />
                <button onClick={() => speakReply(speakText, true)} disabled={!speakText.trim()}>
                  Speak
                </button>
              </div>
            </section>
          </div>
        </div>
      )}

      {panic && (
        <div className="modal-backdrop calm-bg" role="presentation">
          <div
            className="modal calm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="calm-title"
          >
            <span className="modal-kicker">You are not alone</span>
            <h2 id="calm-title">Breathe with the circle</h2>
            <div className="breathing-circle">
              <span>
                Breathe
                <br />
                <strong>4 · 4 · 4</strong>
              </span>
            </div>
            <p>In for 4. Hold for 4. Out for 4.</p>
            <div className="contact-actions">
              {profile.contact ? (
                <>
                  <a href={`sms:${profile.contact}?body=${contactMessage}`}>Text close contact</a>
                  <a
                    href={`https://wa.me/${profile.contact.replace(/\D/g, "")}?text=${contactMessage}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp contact
                  </a>
                </>
              ) : (
                <button
                  onClick={() => {
                    setPanic(false);
                    setProfileOpen(true);
                  }}
                >
                  Add a close contact
                </button>
              )}
            </div>
            <button className="modal-close" onClick={() => setPanic(false)}>
              I feel steadier — close
            </button>
          </div>
        </div>
      )}

      {profileOpen && (
        <div className="modal-backdrop" role="presentation">
          <form className="modal profile-modal" onSubmit={saveProfile}>
            <span className="modal-kicker">Stored only on this device</span>
            <h2>Paramedic Medical ID</h2>
            <label>
              Full name
              <input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </label>
            <label>
              Blood type
              <input
                value={profile.bloodType}
                onChange={(e) => setProfile({ ...profile, bloodType: e.target.value })}
                placeholder="e.g. O+"
              />
            </label>
            <label>
              Allergies / conditions
              <textarea
                value={profile.conditions}
                onChange={(e) => setProfile({ ...profile, conditions: e.target.value })}
                rows={3}
              />
            </label>
            <label>
              Close contact phone
              <input
                type="tel"
                value={profile.contact}
                onChange={(e) => setProfile({ ...profile, contact: e.target.value })}
              />
            </label>
            <button className="activate-now" type="submit">
              Save Medical ID
            </button>
            <button className="modal-close" type="button" onClick={() => setProfileOpen(false)}>
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
