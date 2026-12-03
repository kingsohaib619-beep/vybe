 "use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, Globe2, Languages, MessageCircle, Video, ShieldCheck,
  ChevronDown, Sparkles, Users, Zap, Heart, Menu
} from "lucide-react";

type Mode = "video" | "text";

const copy = {
  en: {
    eyebrow: "A LITTLE LESS STRANGER",
    headline: "Good conversations\nstart with hello.",
    intro: "Meet someone new, share a moment, and let the conversation flow.",
    video: "Video chat", text: "Text chat", country: "Match by country",
    language: "Language", interests: "Interests", start: "Start chatting",
    note: "Free to use · No account needed", age: "For adults 18+",
    online: "A world of people, one hello away", privacy: "Your privacy matters",
    footer: "Be kind. Be curious. Respect each other."
  },
  ar: {
    eyebrow: "مساحة للتعارف والحوار",
    headline: "كل محادثة جميلة\nتبدأ بكلمة مرحباً.",
    intro: "تعرّف على أشخاص جدد، وشارك لحظة لطيفة، ودع الحديث يأخذ مجراه.",
    video: "محادثة فيديو", text: "محادثة كتابية", country: "المطابقة حسب الدولة",
    language: "اللغة", interests: "الاهتمامات", start: "ابدأ المحادثة",
    note: "مجاني · دون إنشاء حساب", age: "للبالغين +18",
    online: "العالم أقرب مما تتخيل", privacy: "خصوصيتك مهمة",
    footer: "كن لطيفاً، فضولياً، واحترم الآخرين."
  },
  fr: {
    eyebrow: "UN PEU MOINS INCONNU",
    headline: "Les belles conversations\ncommencent par bonjour.",
    intro: "Rencontrez quelqu’un, partagez un instant et laissez la conversation suivre son cours.",
    video: "Chat vidéo", text: "Chat écrit", country: "Pays de rencontre",
    language: "Langue", interests: "Centres d’intérêt", start: "Commencer",
    note: "Gratuit · Sans compte", age: "Réservé aux 18+",
    online: "Le monde à portée de bonjour", privacy: "Votre vie privée compte",
    footer: "Soyez bienveillant et respectez les autres."
  }
};

export default function Home() {
  const [locale, setLocale] = useState<"en" | "ar" | "fr">("en");
  const [mode, setMode] = useState<Mode>("video");
  const [country, setCountry] = useState("any");
  const [language, setLanguage] = useState("any");
  const [interest, setInterest] = useState("any");
  const [showOptions, setShowOptions] = useState(false);
  const t = copy[locale];
  const isRtl = locale === "ar";

  const countryLabel = useMemo(() => ({
    any: locale === "ar" ? "أي دولة" : locale === "fr" ? "Tous les pays" : "Anywhere",
    dz: "Algeria", fr: "France", us: "United States", jp: "Japan"
  }[country] || "Anywhere"), [country, locale]);

  function startChat() {
    const params = new URLSearchParams({ mode, country, language, interest, locale });
    window.location.href = `/chat?${params.toString()}`;
  }

  return (
    <main className={isRtl ? "site rtl" : "site"}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="/" aria-label="VYBE home">
          <span className="brand-mark"><span /></span>
          <span>vybe</span>
        </a>
        <div className="top-actions">
          <div className="language-switch">
            <Languages size={15} />
            <select aria-label="Site language" value={locale} onChange={e => setLocale(e.target.value as "en" | "ar" | "fr")}>
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="ar">العربية</option>
            </select>
            <ChevronDown size={13} />
          </div>
          <a className="safety-link" href="#safety"><ShieldCheck size={15} /> {t.privacy}</a>
          <button className="mobile-menu" aria-label="Menu"><Menu size={20} /></button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> {t.eyebrow}</div>
          <h1>{t.headline.split("\n").map((line, i) => <span key={i}>{line}{i === 0 && <br />}</span>)}</h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="social-proof">
            <div className="avatar-stack"><i>J</i><i>M</i><i>A</i><i>+</i></div>
            <span>{t.online}</span>
          </div>
        </div>

        <div className="start-card">
          <div className="card-heading">
            <div>
              <span className="card-kicker"><Sparkles size={13} /> YOUR NEXT HELLO</span>
              <h2>Find your VYBE</h2>
            </div>
            <span className="free-pill"><span /> FREE</span>
          </div>

          <div className="mode-switch" role="tablist" aria-label="Chat mode">
            <button className={mode === "video" ? "mode-option active" : "mode-option"} onClick={() => setMode("video")} role="tab" aria-selected={mode === "video"}>
              <Video size={18} /><span>{t.video}</span>
            </button>
            <button className={mode === "text" ? "mode-option active" : "mode-option"} onClick={() => setMode("text")} role="tab" aria-selected={mode === "text"}>
              <MessageCircle size={18} /><span>{t.text}</span>
            </button>
          </div>

          <button className="filter-toggle" onClick={() => setShowOptions(!showOptions)} aria-expanded={showOptions}>
            <span><Globe2 size={17} /> {t.country}</span>
            <span className="filter-value">{countryLabel} <ChevronDown size={15} /></span>
          </button>

          {showOptions && (
            <div className="filter-panel">
              <label>{t.country}
                <select value={country} onChange={e => setCountry(e.target.value)}>
                  <option value="any">Anywhere / أي دولة</option>
                  <option value="dz">Algeria</option><option value="fr">France</option>
                  <option value="us">United States</option><option value="jp">Japan</option>
                </select>
              </label>
              <label>{t.language}
                <select value={language} onChange={e => setLanguage(e.target.value)}>
                  <option value="any">Any language</option><option value="ar">Arabic</option>
                  <option value="en">English</option><option value="fr">French</option>
                </select>
              </label>
              <label>{t.interests}
                <select value={interest} onChange={e => setInterest(e.target.value)}>
                  <option value="any">Surprise me</option><option value="music">Music</option>
                  <option value="travel">Travel</option><option value="games">Games</option>
                  <option value="culture">Culture</option>
                </select>
              </label>
            </div>
          )}

          <button className="start-button" onClick={startChat}>
            <span>{t.start}</span><ArrowRight size={19} />
          </button>
          <div className="card-foot"><ShieldCheck size={14} /><span>{t.note}</span></div>
        </div>
      </section>

      <section className="benefits">
        <div className="benefit"><span className="benefit-icon"><Zap size={18} /></span><div><b>Simple by design</b><small>One tap to meet someone new</small></div></div>
        <div className="benefit"><span className="benefit-icon"><Globe2 size={18} /></span><div><b>Open to the world</b><small>Connect across languages and borders</small></div></div>
        <div className="benefit"><span className="benefit-icon"><Heart size={18} /></span><div><b>Keep it respectful</b><small>A better space starts with kindness</small></div></div>
      </section>

      <footer id="safety" className="footer">
        <div className="footer-brand"><span className="brand-mark small"><span /></span> vybe <span className="footer-dot">·</span> {t.footer}</div>
        <div className="footer-right"><span><Users size={14} /> {t.age}</span><a href="/safety">Safety</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div>
      </footer>
    </main>
  );
}
