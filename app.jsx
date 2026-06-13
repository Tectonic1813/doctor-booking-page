// ─── Main App — Data-Driven ───────────────────────────────────────────────────
// Reads from window.HH.data (set in data.js). Subscribes to hh:data-changed events.
// Passes doctor + clinic props to all child components.
const { useState, useEffect } = React;

// ─── useHHData hook ──────────────────────────────────────────────────────────
function useHHData() {
  const [data, setData] = useState(() => {
    // Initialise from HH.data (data.js must load before app.jsx)
    return (window.HH && window.HH.data) ? { ...window.HH.data } : {};
  });

  useEffect(() => {
    const handler = () => {
      if (window.HH && window.HH.data) {
        setData({ ...window.HH.data });
      }
    };
    window.addEventListener('hh:data-changed', handler);
    return () => window.removeEventListener('hh:data-changed', handler);
  }, []);

  return data;
}

// ─── App ─────────────────────────────────────────────────────────────────────
function App() {
  const hhData = useHHData();
  const clinic = hhData.clinic || {};
  // Doctor: use HH.getDoctorFromUrl() which picks ?doc= param or first active doctor
  const doctor = (window.HH && window.HH.getDoctorFromUrl(hhData)) || (hhData.doctors || [])[0] || {};
  const brand  = clinic.brand || {};
  const sections = doctor.sections || {};

  // Lang: initialise from brand or browser preference
  const [lang, setLang] = useState(() => {
    if (brand.bilingualEnabled === false) return 'en';
    return (navigator.language || 'en').startsWith('hi') ? 'hi' : 'en';
  });
  const [shareOpen, setShareOpen] = useState(false);

  // Tweaks: kept for the design-panel overlay (design-time tool)
  const TWEAK_DEFAULTS = { accent: brand.accentColor || 'teal', greeting: 'namaste', showFloatCards: true, displayFont: brand.displayFont || 'inter' };
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Reveal animations
  useReveal();

  // Apply accent palette
  useEffect(() => {
    const accentKey = brand.accentColor || tweaks.accent;
    const palettes = {
      teal:   { c: '#0d9488', d: '#0f766e', a: '#2dd4bf', l: '#f0fdfa' },
      indigo: { c: '#4f46e5', d: '#4338ca', a: '#818cf8', l: '#eef2ff' },
      navy:   { c: '#1e3a8a', d: '#1e40af', a: '#60a5fa', l: '#eff6ff' },
      gold:   { c: '#b48a3c', d: '#92702c', a: '#d4a85c', l: '#fdf8e9' },
      rose:   { c: '#be185d', d: '#9d174d', a: '#f472b6', l: '#fdf2f8' },
    };
    const p = palettes[accentKey] || palettes.teal;
    const root = document.documentElement;
    root.style.setProperty('--teal', p.c);
    root.style.setProperty('--teal-hover', p.d);
    root.style.setProperty('--teal-dark', p.d);
    root.style.setProperty('--teal-400', p.a);
    root.style.setProperty('--teal-light', p.l);
    root.style.setProperty('--teal-50', p.l);
  }, [tweaks.accent, brand.accentColor]);

  // Helper: translate
  const t = (en, hi) => T(en, hi, lang);

  // Helper: section visible?
  const show = (key) => sections[key] !== false;

  return (
    <>
      <TopNav lang={lang} setLang={setLang} t={t} onShare={() => setShareOpen(true)} doctor={doctor} clinic={clinic} />
      <Hero t={t} tweaks={tweaks} doctor={doctor} clinic={clinic} />

      {show('trustStrip') && <TrustStrip t={t} doctor={doctor} clinic={clinic} />}
      {show('about') && <About t={t} doctor={doctor} />}
      {show('qualifications') && <Qualifications t={t} doctor={doctor} />}
      {show('services') && <Services t={t} doctor={doctor} clinic={clinic} />}
      {show('reviews') && <Reviews t={t} doctor={doctor} />}
      {show('clinic') && <Clinic t={t} clinic={clinic} />}
      {show('awards') && <AwardsRow t={t} clinic={clinic} doctor={doctor} />}
      {show('faq') && <FAQ t={t} doctor={doctor} clinic={clinic} />}
      <Footer t={t} doctor={doctor} clinic={clinic} />

      {/* Floating widgets */}
      {show('chatbot') && <Chatbot t={t} doctor={doctor} clinic={clinic} />}
      {show('mobileCTA') && doctor?.sections?.booking !== false && <MobileCTA t={t} doctor={doctor} />}
      {show('shareModal') && <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} t={t} doctor={doctor} clinic={clinic} />}

      {/* Tweaks Panel — design-time overlay */}
      <TweaksPanel title={`${doctor.firstName ? 'Dr. ' + doctor.firstName : 'Clinic'} · Tweaks`}>
        <TweakSection label="Brand" />
        <TweakColor label="Accent color"
          options={['#0d9488', '#4f46e5', '#1e3a8a', '#b48a3c', '#be185d']}
          value={({ teal:'#0d9488', indigo:'#4f46e5', navy:'#1e3a8a', gold:'#b48a3c', rose:'#be185d' })[tweaks.accent] || '#0d9488'}
          onChange={hex => { const map = {'#0d9488':'teal','#4f46e5':'indigo','#1e3a8a':'navy','#b48a3c':'gold','#be185d':'rose'}; setTweak('accent', map[hex] || 'teal'); }} />

        <TweakSection label="Hero" />
        <TweakRadio label="Greeting" value={tweaks.greeting}
          options={['namaste', 'meet', 'hello']}
          onChange={v => setTweak('greeting', v)} />
        <TweakToggle label="Floating cards in hero" value={tweaks.showFloatCards}
          onChange={v => setTweak('showFloatCards', v)} />

        <TweakSection label="Type" />
        <TweakRadio label="Display font" value={tweaks.displayFont}
          options={['inter', 'serif']}
          onChange={v => setTweak('displayFont', v)} />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
