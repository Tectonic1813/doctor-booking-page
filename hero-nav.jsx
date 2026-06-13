// ─── Hero + Nav — HelloHospital Light Mode ───────────────────────────────────
// Reads from window.HH.data (data.js). All strings data-driven.
// Hero: white bg + subtle teal dot-grid + radial glows (no dark bg).

const { useState, useEffect, useRef, useMemo } = React;

// ─── Scroll-reveal hook ──────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.10 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ─── Translation helper ──────────────────────────────────────────────────────
function T(en, hi, lang) { return lang === 'hi' ? (hi || en) : en; }

// ─── HH Logomark ─────────────────────────────────────────────────────────────
function HHMark({ size = 28 }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size}>
      <rect x="24" y="20" width="12" height="60" rx="3" fill="#0f172a" />
      <path d="M36 44H64V54H36V44Z" fill="#0d9488" />
      <path d="M50 44L56 36H64V44H50Z" fill="#0d9488" />
      <rect x="64" y="20" width="12" height="60" rx="3" fill="#0d9488" />
    </svg>
  );
}

// ─── Top Nav ──────────────────────────────────────────────────────────────────
function TopNav({ lang, setLang, t, onShare, doctor, clinic }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const name = `${doctor?.salutation || 'Dr.'} ${doctor?.firstName || ''} ${doctor?.lastName || ''}`.trim();
  const sub  = [doctor?.specialty, doctor?.qualifications].filter(Boolean).join(' · ');

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60,
      background: scrolled ? 'rgba(255,255,255,0.94)' : 'rgba(255,255,255,0.88)',
      backdropFilter: 'blur(16px) saturate(140%)',
      WebkitBackdropFilter: 'blur(16px) saturate(140%)',
      borderBottom: '1px solid var(--slate-100)',
      transition: 'box-shadow 0.3s',
      boxShadow: scrolled ? '0 4px 20px -4px rgba(15,23,42,0.10)' : 'none',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 'var(--header-h, 70px)' }}>
        {/* Brand */}
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {doctor?.photoUrl ? (
            <div style={{
              width: 'var(--avatar-size, 40px)', height: 'var(--avatar-size, 40px)', borderRadius: 12, overflow: 'hidden',
              border: '2px solid var(--slate-100)',
              boxShadow: '0 4px 14px rgba(15,23,42,0.10)',
              background: `var(--teal-light) url(${doctor.photoUrl}) center 25% / cover`,
              flexShrink: 0,
            }} />
          ) : (
            <div className="avatar-init" style={{ width: 'var(--avatar-size, 40px)', height: 'var(--avatar-size, 40px)', borderRadius: 12, fontSize: 16 }}>
              {(doctor?.firstName?.[0] || 'D')}
            </div>
          )}
          <div style={{ lineHeight: 1.15 }}>
            <div style={{ fontWeight: 900, fontSize: 15, letterSpacing: '-0.02em', color: 'var(--slate-900)' }}>
              {name || 'Doctor'}
            </div>
            {sub && (
              <div className="hide-mobile" style={{ fontSize: 11, fontWeight: 600, marginTop: 2, color: 'var(--slate-500)' }}>{sub}</div>
            )}
          </div>
        </a>

        {/* Pill nav */}
        <div className="hide-mobile pill-nav" style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {[
            { l: t('About', 'परिचय'),    h: '#about' },
            { l: t('Services', 'सेवाएं'), h: '#services' },
            { l: t('Reviews', 'समीक्षा'), h: '#reviews' },
            { l: t('Clinic', 'क्लिनिक'), h: '#clinic' },
            { l: 'FAQ', h: '#faq' },
          ].map(n => (
            <a key={n.h} href={n.h} style={{ color: 'var(--slate-700)' }}>{n.l}</a>
          ))}
        </div>

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {/* Language toggle */}
          <div style={{
            display: 'inline-flex', padding: 3, borderRadius: 999,
            background: 'var(--slate-100)', border: '1px solid var(--slate-200)',
          }}>
            {['en', 'hi'].map(l => (
              <button key={l} onClick={() => setLang(l)} style={{
                padding: '4px 10px', borderRadius: 999, fontSize: 11, fontWeight: 800,
                letterSpacing: '0.08em', textTransform: 'uppercase',
                background: lang === l ? 'var(--slate-900)' : 'transparent',
                color: lang === l ? '#fff' : 'var(--slate-600)',
                transition: 'all 0.15s',
              }}>{l === 'en' ? 'EN' : 'हि'}</button>
            ))}
          </div>

          <button onClick={onShare} className="hide-mobile" style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'var(--slate-100)', color: 'var(--slate-700)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '1px solid var(--slate-200)',
          }}><I.Share size={16} /></button>

          {doctor?.sections?.booking !== false && (
            <a href="#book" className="btn-primary hide-mobile" style={{ padding: '11px 18px', fontSize: 13 }}>
              <I.Calendar size={15} />{t('Book appointment', 'अपॉइंटमेंट')}
            </a>
          )}
        </div>
      </div>
    </nav>
  );
}

// ─── Hero (LIGHT) ─────────────────────────────────────────────────────────────
function Hero({ t, tweaks = {}, doctor, clinic }) {
  const greetings = {
    namaste: { en: 'Namaste, I am', hi: 'नमस्ते, मैं हूँ' },
    meet:    { en: 'Meet',          hi: 'मिलिए' },
    hello:   { en: 'Hello, I am',   hi: 'नमस्कार, मैं हूँ' },
  };
  const greeting  = greetings[tweaks.greeting || 'namaste'];
  const showFloats = tweaks.showFloatCards !== false;
  const useSerif   = tweaks.displayFont === 'serif';
  const fontFam    = useSerif ? "'Fraunces', serif" : 'inherit';

  // Data-driven values
  const salutation  = doctor?.salutation || 'Dr.';
  const firstName   = doctor?.firstName  || '';
  const lastName    = doctor?.lastName   || '';
  const quals       = doctor?.qualifications || '';
  const specialty   = doctor?.specialty  || '';
  const subSpec     = doctor?.subSpecialty || '';
  const tagline     = t(doctor?.hero?.tagline || '', doctor?.hero?.taglineHi);
  const clinicName  = clinic?.name || '';
  const cityState   = [clinic?.city, t(clinic?.state, clinic?.stateHi)].filter(Boolean).join(' · ');
  const accepting   = doctor?.acceptingPatients !== false;
  const avgWait     = doctor?.avgWaitTime;
  const practiceSince = doctor?.practiceSince;
  const yearsXP     = practiceSince ? (new Date().getFullYear() - practiceSince) + '+' : null;
  const patients    = doctor?.patientsTreated;

  // Stats — only render non-null
  const stats = [
    yearsXP  ? { v: yearsXP,                          l: t('Years practice', 'वर्षों का अनुभव') } : null,
    patients ? { v: Number(patients).toLocaleString('en-IN'), l: t('Patients treated', 'मरीज़ों का इलाज') } : null,
    avgWait  ? { v: avgWait,                           l: t('Avg. wait', 'औसत प्रतीक्षा') } : null,
  ].filter(Boolean);

  const whatsapp = clinic?.whatsapp?.replace(/\D/g, '') || '';

  return (
    <section id="top" data-screen-label="01 Hero" style={{
      position: 'relative', background: '#ffffff',
      minHeight: '100vh', overflow: 'hidden',
      paddingTop: 'var(--header-h, 70px)',
    }}>
      {/* Subtle dot grid — teal, 8% opacity */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(13,148,136,0.09) 1px, transparent 1px)',
        backgroundSize: '30px 30px',
      }} />
      {/* Radial teal glows */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(circle at 75% 30%, rgba(13,148,136,0.10), transparent 48%), radial-gradient(circle at 12% 80%, rgba(13,148,136,0.06), transparent 44%)',
      }} />
      {/* Soft top-edge shadow to separate from nav */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: 'var(--slate-100)', pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 10, paddingTop: 'clamp(16px, 3.5vw, 40px)', paddingBottom: 80 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.05fr) minmax(0,0.95fr)', gap: 64, alignItems: 'start' }} className="hero-grid">

          {/* ── Left: copy ─────────────────────────────────────────────── */}
          <div>
            {/* Badges row */}
            <div className="reveal in hide-mobile" style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 28 }}>
              <span className="hh-verified">
                <I.Verified size={14} />{t('HelloHospital Verified', 'HelloHospital सत्यापित')}
              </span>
              {accepting && (
                <span className="chip chip-success">
                  <span className="pulse-dot" />
                  {t('Accepting new patients', 'नए मरीज़ ले रहे हैं')}
                </span>
              )}
              {cityState && (
                <span className="chip">
                  <I.MapPin size={12} style={{ color: 'var(--teal)' }} />{cityState}
                </span>
              )}
            </div>

            {/* Greeting + Name */}
            <div className="reveal in delay-1" style={{ marginBottom: 16 }}>
              <div className="hide-mobile" style={{
                fontSize: 15, fontWeight: 600, color: 'var(--teal)',
                letterSpacing: '0.04em', marginBottom: 12,
                fontStyle: useSerif ? 'italic' : 'normal', fontFamily: fontFam,
              }}>{t(greeting.en, greeting.hi)}</div>

              <h1 style={{
                fontSize: 'clamp(1.75rem, 5.5vw, 4.5rem)', fontWeight: useSerif ? 600 : 900,
                lineHeight: 1.05, letterSpacing: '-0.04em', color: 'var(--slate-900)',
                fontFamily: fontFam,
              }}>
                {salutation} {firstName} <span style={{
                  background: 'linear-gradient(135deg, var(--slate-900) 0%, var(--teal) 100%)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>{lastName}</span>
                {quals && (
                  <span className="serif" style={{
                    display: 'inline-block', marginLeft: 10, fontSize: '0.34em',
                    color: 'var(--teal)', verticalAlign: 'middle', fontWeight: 500,
                    WebkitTextFillColor: 'var(--teal)',
                  }}>{quals}</span>
                )}
              </h1>

              {(specialty || subSpec) && (
                <div style={{ marginTop: 8, fontSize: 'clamp(13px, 3.5vw, 17px)', fontWeight: 600, color: 'var(--slate-700)' }}>
                  {[specialty, subSpec].filter(Boolean).join(' · ')}
                </div>
              )}
              {clinicName && (
                <div style={{ fontSize: 'clamp(11.5px, 3vw, 14px)', color: 'var(--slate-500)', marginTop: 4, fontWeight: 500 }}>
                  {clinicName}{cityState ? ' · ' + cityState : ''}
                </div>
              )}
            </div>

            {/* Tagline */}
            {tagline && (
              <p className="reveal in delay-2" style={{
                fontSize: 'clamp(13px, 3.5vw, 17.5px)', lineHeight: 1.5, color: 'var(--slate-600)',
                maxWidth: 560, marginTop: 10, marginBottom: 'clamp(16px, 4vw, 32px)',
              }}>{tagline}</p>
            )}

            {/* CTA row */}
            <div className="reveal in delay-3 hide-mobile" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 44 }}>
              {doctor?.sections?.booking !== false && (
                <a href="#book" className="btn-primary" style={{ padding: '16px 24px' }}>
                  <I.Calendar size={18} />{t('Book appointment', 'अपॉइंटमेंट बुक करें')}<I.ArrowRight size={16} />
                </a>
              )}
              {whatsapp && (
                <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="btn-whatsapp" style={{ padding: '16px 24px' }}>
                  <WaIcon />{t('Chat on WhatsApp', 'व्हाट्सऐप पर बात')}
                </a>
              )}
            </div>

            {/* Stats strip */}
            {stats.length > 0 && (
              <div className="reveal in delay-3 hide-mobile" style={{
                display: 'grid', gridTemplateColumns: `repeat(${Math.min(stats.length, 4)}, 1fr)`, gap: 14,
                padding: '20px 4px', borderTop: '1px solid var(--slate-100)',
              }}>
                {stats.map((s, i) => (
                  <div key={i}>
                    <div style={{ fontSize: 'clamp(1.4rem, 2.6vw, 2rem)', fontWeight: 900, color: 'var(--slate-900)', letterSpacing: '-0.03em' }}>{s.v}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--slate-400)', marginTop: 4 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── Right: Booking Widget (First Fold) ─────────────────────── */}
          <div className="reveal in delay-2" style={{ position: 'relative' }}>
            {window.Booking && doctor?.sections?.booking !== false ? (
              <window.Booking t={t} doctor={doctor} clinic={clinic} />
            ) : (
              <PhotoCard t={t} showFloats={showFloats} doctor={doctor} />
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}

function WaIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.5 14.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2.1-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1 2.9 1.2 3.1c.1.2 2 3.1 4.9 4.3 1.8.6 2.3.6 3.1.5 1.1-.1 2.1-.9 2.5-1.7.3-.7.3-1.4.2-1.6-.1-.2-.3-.3-.6-.5zM12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.5 5.2L2 22l4.9-1.5c1.5.8 3.3 1.3 5.1 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
    </svg>
  );
}

function PhotoCard({ t, showFloats = true, doctor }) {
  const photoUrl = doctor?.photoUrl || '';
  const firstName = doctor?.firstName || 'D';
  const rating   = doctor?.googleRating;
  const revCount = doctor?.googleReviewCount;
  const quote    = doctor?.hero?.testimonialQuote || '';
  const quoteHi  = doctor?.hero?.testimonialQuoteHi || '';
  const quoteBy  = doctor?.hero?.testimonialAuthor || '';

  return (
    <div style={{ position: 'relative', maxWidth: 480, marginInline: 'auto' }}>
      {/* Teal glow behind photo */}
      <div style={{
        position: 'absolute', inset: -30, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(13,148,136,0.18), transparent 60%)',
        filter: 'blur(40px)', zIndex: -1,
      }} />

      {/* Photo frame */}
      <div style={{
        position: 'relative', aspectRatio: '4/5', borderRadius: 28,
        overflow: 'hidden', border: '1px solid var(--slate-200)',
        boxShadow: '0 30px 60px -20px rgba(15,23,42,0.20)',
        background: 'var(--teal-light)',
      }}>
        {photoUrl ? (
          <img src={photoUrl} alt={`Dr. ${firstName}`} style={{
            width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 18%',
          }} />
        ) : (
          <div className="avatar-init" style={{ width: '100%', height: '100%', fontSize: 96 }}>
            {firstName[0]}
          </div>
        )}
        {/* Gradient overlay for quote */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, transparent 50%, rgba(15,23,42,0.80) 100%)',
        }} />

        {/* Quote overlay */}
        <div style={{ position: 'absolute', bottom: 22, left: 22, right: 22 }}>
          {quote && (
            <div className="serif" style={{ fontSize: 17, color: '#fff', lineHeight: 1.35 }}>
              "{t(quote, quoteHi)}"
            </div>
          )}
          {quoteBy && (
            <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 4 }}>{quoteBy}</div>
          )}
        </div>
      </div>

      {/* Floating card 1: Verified */}
      {showFloats && (
        <div style={{
          position: 'absolute', top: 26, left: -28,
          background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(14px)',
          borderRadius: 14, padding: '10px 14px',
          border: '1px solid var(--slate-100)',
          boxShadow: '0 12px 28px -10px rgba(15,23,42,0.18)',
          animation: 'float-y 4s ease-in-out infinite',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--teal)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <I.Verified size={18} />
            </div>
            <div style={{ lineHeight: 1.2 }}>
              <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--teal)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{t('Verified', 'सत्यापित')}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--slate-900)' }}>DPDP {t('Compliant', 'अनुपालित')}</div>
            </div>
          </div>
        </div>
      )}

      {/* Floating card 2: Next slot */}
      {showFloats && (
        <div style={{
          position: 'absolute', bottom: 80, right: -32,
          background: '#fff', borderRadius: 16, padding: 14,
          border: '1px solid var(--slate-100)',
          boxShadow: '0 18px 40px -12px rgba(15,23,42,0.18)',
          animation: 'float-y 4s ease-in-out infinite 1s',
          minWidth: 200,
        }}>
          <div style={{ fontSize: 10, fontWeight: 900, color: 'var(--teal)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>{t('Next available', 'अगला उपलब्ध')}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6 }}>
            <span style={{ fontSize: 22, fontWeight: 900, color: 'var(--slate-900)', letterSpacing: '-0.03em' }}>10:00 AM</span>
          </div>
          <div style={{ fontSize: 13, color: 'var(--slate-500)' }}>{t('Today — Mon–Sat', 'आज — सोम–शनि')}</div>
          <a href="#book" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            marginTop: 10, padding: '8px 12px', borderRadius: 10,
            background: 'var(--teal)', color: '#fff', fontSize: 12, fontWeight: 800,
          }}>{t('Book this slot', 'यह स्लॉट बुक करें')}<I.ArrowRight size={13} /></a>
        </div>
      )}
    </div>
  );
}

window.TopNav    = TopNav;
window.Hero      = Hero;
window.useReveal = useReveal;
window.T         = T;
window.HHMark    = HHMark;
window.WaIcon    = WaIcon;
