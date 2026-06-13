// ─── Content Sections — HelloHospital Light Mode, Fully Data-Driven ──────────
// Every section reads from doctor/clinic props. Graceful degradation built in.

// ─── About ────────────────────────────────────────────────────────────────────
function About({ t, doctor }) {
  if (!doctor) return null;
  const ab = doctor.about || {};
  const photoUrl = doctor.photoUrl || '';
  const firstName = doctor.firstName || 'Doctor';
  const practiceSince = doctor.practiceSince;
  const patients = doctor.patientsTreated;
  const langs = doctor.languagesSpoken || [];
  const qualStr = doctor.qualifications || '';

  const headline   = t(ab.headline    || 'Dentistry that respects', ab.headlineHi);
  const headlineHl = t(ab.headlineHl  || 'your time, fears, and budget.', ab.headlineHlHi);
  const body       = t(ab.body        || '', ab.bodyHi);
  const pullQuote  = t(ab.pullQuote   || '', ab.pullQuoteHi);
  const philosophy = t(ab.philosophy  || '', ab.philosophyHi);

  const factCards = [
    philosophy ? { i: <I.Heart size={18} />, k: t('My philosophy', 'मेरा दर्शन'), v: philosophy } : null,
    patients   ? { i: <I.Users size={18} />, k: t('Patients seen', 'मरीज़ देखे'), v: Number(patients).toLocaleString('en-IN') + '+' } : null,
    qualStr    ? { i: <I.GraduationCap size={18} />, k: t('Specialisation', 'विशेषज्ञता'), v: qualStr } : null,
    langs.length > 0 ? { i: <I.Globe size={18} />, k: t('Languages', 'भाषाएँ'), v: langs.map(l => t(l.en, l.hi)).join(', ') } : null,
  ].filter(Boolean);

  return (
    <section id="about" data-screen-label="02 About" style={{ background: '#fff', paddingBlock: 100 }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 64, alignItems: 'center' }} className="about-grid">

          {/* Photo side */}
          <div className="reveal" style={{ position: 'relative' }}>
            <div style={{
              aspectRatio: '4/5', borderRadius: 24, overflow: 'hidden',
              background: `var(--teal-light)${photoUrl ? ` url(${photoUrl}) center 15% / cover` : ''}`,
              border: '1px solid var(--slate-100)',
            }}>
              {!photoUrl && (
                <div className="avatar-init" style={{ width: '100%', height: '100%', fontSize: 96 }}>
                  {firstName[0]}
                </div>
              )}
            </div>
            {/* Signature card */}
            {practiceSince && (
              <div style={{
                position: 'absolute', bottom: -22, right: -22,
                background: '#fff', borderRadius: 18, padding: 18,
                border: '1px solid var(--slate-100)',
                boxShadow: '0 16px 36px -16px rgba(15,23,42,0.18)',
                maxWidth: 220,
              }}>
                <div className="label" style={{ color: 'var(--teal)' }}>{t('Practising since', 'अभ्यासरत')}</div>
                <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--slate-900)', letterSpacing: '-0.03em', marginTop: 4, fontFamily: "'Fraunces', serif" }}>{practiceSince}</div>
                <div style={{ fontSize: 12, color: 'var(--slate-500)', marginTop: 2 }}>
                  {t(`That's ${new Date().getFullYear() - practiceSince} years of smiles.`, `${new Date().getFullYear() - practiceSince} साल की मुस्कानें।`)}
                </div>
              </div>
            )}
          </div>

          {/* Copy side */}
          <div className="reveal delay-1">
            <span className="section-eyebrow"><I.Smile size={12} />{t('About', 'परिचय')}</span>
            <h2 className="section-title" style={{ maxWidth: 540 }}>
              {headline}<br />
              <span className="hl">{headlineHl}</span>
            </h2>
            {body && (
              <p style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--slate-600)', marginTop: 20, maxWidth: 580 }}>{body}</p>
            )}

            {factCards.length > 0 && (
              <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {factCards.map((c, i) => (
                  <div key={i} className="card" style={{ padding: 18 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--teal-light)', color: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{c.i}</div>
                    <div style={{ marginTop: 12, fontSize: 11, fontWeight: 800, color: 'var(--slate-500)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{c.k}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--slate-900)', marginTop: 4 }}>{c.v}</div>
                  </div>
                ))}
              </div>
            )}

            {pullQuote && (
              <div style={{
                marginTop: 28, padding: 22, borderRadius: 18,
                background: 'var(--teal-50)', border: '1px solid rgba(13,148,136,0.15)',
              }}>
                <I.Quote size={20} color="var(--teal)" style={{ marginBottom: 6 }} />
                <div className="serif" style={{ fontSize: 19, lineHeight: 1.5, color: 'var(--slate-900)' }}>"{pullQuote}"</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--slate-500)', marginTop: 8, letterSpacing: '0.06em' }}>— {firstName}</div>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 880px){ .about-grid{ grid-template-columns: 1fr !important; gap: 48px !important; } }`}</style>
    </section>
  );
}

// ─── Qualifications & Experience ──────────────────────────────────────────────
function Qualifications({ t, doctor }) {
  const items = Array.isArray(doctor?.education) ? doctor.education : [];
  const memberships = doctor?.memberships || [];
  if (!items.length && !memberships.length) return null;

  const qh = doctor?.qualificationsSection || {};
  const eyebrow = t(qh.eyebrow || 'Qualifications', qh.eyebrowHi || 'योग्यता');
  const title = t(qh.title || "Trained at India's", qh.titleHi || 'भारत के');
  const titleHl = t(qh.titleHl || 'finest institutions.', qh.titleHlHi || 'श्रेष्ठ संस्थानों में।');

  return (
    <section data-screen-label="03 Qualifications" style={{ background: 'var(--slate-50)', paddingBlock: 100, position: 'relative' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 56, alignItems: 'start' }} className="quals-grid">
          <div className="reveal">
            <span className="section-eyebrow"><I.GraduationCap size={12} />{eyebrow}</span>
            <h2 className="section-title">
              {title}<br />
              <span className="hl">{titleHl}</span>
            </h2>
            {memberships.length > 0 && (
              <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {memberships.map((m, i) => (
                  <div key={i} className="chip" style={{ background: '#fff', borderColor: 'var(--slate-200)', padding: '10px 14px' }}>
                    <span style={{ color: 'var(--teal)' }}><I.Briefcase size={15} /></span>{m}
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="reveal delay-1">
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: 18, top: 8, bottom: 8, width: 2, background: 'linear-gradient(180deg, var(--teal) 0%, var(--slate-200) 100%)' }} />
                {items.map((it, i) => (
                  <div key={i} style={{ position: 'relative', paddingLeft: 56, paddingBottom: i === items.length - 1 ? 0 : 28 }}>
                    <div style={{
                      position: 'absolute', left: 8, top: 4, width: 22, height: 22, borderRadius: 999,
                      background: '#fff', border: '3px solid var(--teal)',
                      boxShadow: '0 0 0 4px rgba(13,148,136,0.10)',
                    }} />
                    <div className="label" style={{ color: 'var(--teal)' }}>{it.years || it.yr}</div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--slate-900)', marginTop: 4, letterSpacing: '-0.01em' }}>{it.title}</div>
                    <div style={{ fontSize: 14, color: 'var(--slate-600)', marginTop: 2 }}>{it.org || it.organization}</div>
                    {it.detail && <div style={{ fontSize: 12.5, color: 'var(--slate-500)', marginTop: 4, fontStyle: 'italic' }}>{it.detail}</div>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <style>{`@media (max-width: 880px){ .quals-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

// ─── Services (LIGHT) ─────────────────────────────────────────────────────────
function Services({ t, doctor, clinic }) {
  const services = doctor?.services || [];
  if (!services.length) return null;

  const whatsapp = (clinic?.whatsapp || '').replace(/\D/g, '');
  const iconMap = {
    Sparkles: <I.Sparkles size={22} />, Activity: <I.Activity size={22} />,
    Smile: <I.Smile size={22} />, Stethoscope: <I.Stethoscope size={22} />,
    Heart: <I.Heart size={22} />, Shield: <I.Shield size={22} />,
    Award: <I.Award size={22} />, Star: <I.Star size={22} />,
  };

  return (
    <section id="services" data-screen-label="04 Services" style={{
      background: 'var(--slate-50)', paddingBlock: 100,
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Subtle line grid */}
      <div className="line-grid" style={{ position: 'absolute', inset: 0, opacity: 1 }} />
      <div style={{
        position: 'absolute', top: '35%', right: '10%', width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(13,148,136,0.07), transparent 60%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="reveal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 24, marginBottom: 44 }}>
          <div>
            <span className="section-eyebrow"><I.Sparkles size={12} />{t('Services', 'सेवाएँ')}</span>
            <h2 className="section-title" style={{ maxWidth: 640 }}>
              {t('Every treatment, ', 'हर इलाज ')}
              <span className="hl">{t('planned with you first.', 'पहले आपसे सहमति।')}</span>
            </h2>
          </div>
          <p style={{ fontSize: 15, color: 'var(--slate-600)', maxWidth: 360, lineHeight: 1.6 }}>
            {t('Transparent pricing before the chair. Detailed plans shared on WhatsApp after consultation.', 'पारदर्शी मूल्य। परामर्श के बाद पूरी योजना व्हाट्सऐप पर।')}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }} className="svc-grid">
          {services.map((s, i) => {
            const icon = iconMap[s.icon] || <I.Heart size={22} />;
            const name = t(s.name, s.nameHi);
            const desc = t(s.description, s.descriptionHi);
            return (
              <div key={i} className="svc reveal" style={{
                gridColumn: s.span === 2 ? 'span 2' : 'span 1',
                animationDelay: `${i * 60}ms`,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--teal-50)', color: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(13,148,136,0.14)' }}>
                    {icon}
                  </div>
                  {s.priceFrom && (
                    <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--teal)', padding: '5px 12px', borderRadius: 999, background: 'var(--teal-50)', border: '1px solid rgba(13,148,136,0.18)', whiteSpace: 'nowrap' }}>
                      {s.priceFrom}
                    </div>
                  )}
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--slate-900)', marginTop: 18, letterSpacing: '-0.01em' }}>{name}</h3>
                <p style={{ fontSize: 14, color: 'var(--slate-600)', marginTop: 6, lineHeight: 1.6 }}>{desc}</p>
              </div>
            );
          })}
        </div>

        {/* WhatsApp CTA banner */}
        {whatsapp && (
          <div className="reveal" style={{
            marginTop: 28, padding: 22, borderRadius: 20,
            background: '#fff', border: '1px solid var(--slate-200)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap',
          }}>
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--slate-900)' }}>
                {t('Not sure what you need?', 'पता नहीं क्या चाहिए?')}
              </div>
              <div style={{ fontSize: 14, color: 'var(--slate-600)', marginTop: 4 }}>
                {t('Send a photo on WhatsApp. Dr. ' + (doctor?.firstName || '') + ' will guide you before your visit.', 'व्हाट्सऐप पर फ़ोटो भेजें। विज़िट से पहले जवाब।')}
              </div>
            </div>
            <a href={`https://wa.me/${whatsapp}`} className="btn-whatsapp" style={{ flexShrink: 0 }}>
              <WaIcon />{t('Ask on WhatsApp', 'व्हाट्सऐप पर पूछें')}
            </a>
          </div>
        )}
      </div>
      <style>{`
        @media (max-width: 980px){ .svc-grid{ grid-template-columns: 1fr 1fr !important; } .svc-grid > * { grid-column: span 1 !important; } }
        @media (max-width: 600px){ .svc-grid{ grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

// ─── Reviews ──────────────────────────────────────────────────────────────────
function Reviews({ t, doctor }) {
  const rv = doctor?.reviews || {};
  const items = rv.items || [];
  const googleUrl = rv.googlePlaceUrl || 'https://www.google.com/maps';
  const googleWriteUrl = rv.googleWriteReviewUrl || 'https://www.google.com/maps';

  return (
    <section id="reviews" data-screen-label="05 Reviews" style={{ background: '#fff', paddingBlock: 100 }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 48, alignItems: 'center', marginBottom: 48 }} className="rev-head">
          <div>
            <span className="section-eyebrow"><I.Star size={12} />{t('Reviews & Feedback', 'समीक्षा और प्रतिक्रिया')}</span>
            <h2 className="section-title" style={{ maxWidth: 520 }}>
              {t('What our patients say,', 'हमारे मरीज़ क्या कहते हैं,')}<br />
              <span className="hl">{t('stories of care.', 'देखभाल की कहानियाँ।')}</span>
            </h2>
          </div>

          {/* Google feedback hub card */}
          <div style={{
            background: '#fff', borderRadius: 20, padding: 24,
            border: '1px solid var(--slate-100)',
            boxShadow: '0 20px 50px -20px rgba(15,23,42,0.12)',
            display: 'flex', flexDirection: 'column', gap: 16
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <GoogleG size={28} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--slate-900)' }}>{t('Google reviews listing', 'गूगल समीक्षाएं')}</div>
                <div style={{ fontSize: 11.5, color: 'var(--slate-500)', marginTop: 2 }}>{t('Read verified patient reviews or leave one yourself.', 'सत्यापित मरीज़ों की समीक्षाएँ पढ़ें या अपनी समीक्षा लिखें।')}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
              <a href={googleUrl} target="_blank" rel="noreferrer" className="btn-primary" style={{ flex: 1, padding: '10px 14px', fontSize: 12.5, boxShadow: 'none' }}>
                <GoogleG size={14} /> {t('Read Reviews', 'समीक्षाएँ पढ़ें')}
              </a>
              <a href={googleWriteUrl} target="_blank" rel="noreferrer" className="btn-ghost" style={{ flex: 1, padding: '10px 14px', fontSize: 12.5, justifyContent: 'center' }}>
                <I.Edit size={14} style={{ marginRight: 4 }} /> {t('Write a Review', 'समीक्षा लिखें')}
              </a>
            </div>
          </div>
        </div>

        {items.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }} className="rev-grid">
            {items.map((r, i) => (
              <div key={i} className="review-card reveal" style={{ animationDelay: `${i * 80}ms` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 999, background: r.color || 'var(--teal)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 16 }}>
                      {r.initial || r.name?.[0] || '?'}
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--slate-900)' }}>{r.name}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--slate-500)' }}>{t(r.when, r.whenHi)}</div>
                    </div>
                  </div>
                  <I.Heart size={16} color="var(--teal)" style={{ fill: 'var(--teal-50)' }} />
                </div>
                <div className="stars" style={{ marginBottom: 10 }}>
                  {Array.from({ length: r.stars || 5 }, (_, i) => <I.Star key={i} size={13} color="#f5a623" style={{ fill: '#f5a623' }} />)}
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--slate-700)' }}>{t(r.text, r.textHi)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <style>{`
        @media (max-width: 880px){ .rev-head{ grid-template-columns: 1fr !important; } .rev-grid{ grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function GoogleG({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

// Helper to resolve regular google maps links into embed map links
function getMapEmbedUrl(url, address, fallbackLat, fallbackLng) {
  if (!url) {
    if (fallbackLat && fallbackLng) {
      return `https://maps.google.com/maps?q=${fallbackLat},${fallbackLng}&z=15&output=embed`;
    }
    if (address) {
      return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=15&output=embed`;
    }
    return '';
  }
  
  const trimmed = url.trim();
  
  // If it's already an embed URL containing '/embed' or 'output=embed', use it
  if (trimmed.includes('/embed') || trimmed.includes('output=embed')) {
    return trimmed;
  }
  
  // If it is an iframe snippet <iframe src="..."/>, extract the src
  if (trimmed.startsWith('<iframe')) {
    const match = trimmed.match(/src="([^"]+)"/);
    if (match && match[1]) return match[1];
  }
  
  // If it is a standard Google Maps place/search URL, try to extract the place name after '/place/'
  const placeMatch = trimmed.match(/\/maps\/place\/([^/]+)/);
  if (placeMatch && placeMatch[1]) {
    const placeName = decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
    return `https://maps.google.com/maps?q=${encodeURIComponent(placeName)}&z=15&output=embed`;
  }
  
  // Default fallback
  return `https://maps.google.com/maps?q=${encodeURIComponent(trimmed)}&z=15&output=embed`;
}

// ─── Clinic + Map ─────────────────────────────────────────────────────────────
function Clinic({ t, clinic }) {
  if (!clinic) return null;
  const name = clinic.name || '';
  const addr1 = clinic.addressLine1 || '';
  const addr2 = clinic.addressLine2 || '';
  const city  = clinic.city || '';
  const state = t(clinic.state, clinic.stateHi) || '';
  const pin   = clinic.pincode || '';
  const phone = clinic.phoneReception || '';
  const email = clinic.email || '';
  const amenities = clinic.amenities || [];
  const hours = clinic.hours || [];
  const photos = clinic.photos || [];
  
  const addressString = [addr1, addr2, city, state, pin].filter(Boolean).join(', ');
  const resolvedMapUrl = getMapEmbedUrl(clinic.mapEmbedUrl, addressString, clinic.mapLat, clinic.mapLng);
  
  const mapsLink = clinic.mapLat && clinic.mapLng
    ? `https://maps.google.com/?q=${clinic.mapLat},${clinic.mapLng}`
    : 'https://maps.google.com';

  const hasContact = phone || email;
  const hasAddress = addr1 || city;
  const hasPhotos  = photos.some(p => p.url);
  const hasHours   = hours.length > 0;

  return (
    <section id="clinic" data-screen-label="07 Clinic" style={{ background: 'var(--slate-50)', paddingBlock: 100 }}>
      <div className="container">
        <div className="reveal" style={{ marginBottom: 40, maxWidth: 640 }}>
          <span className="section-eyebrow"><I.Building size={12} />{t('Clinic', 'क्लिनिक')}</span>
          <h2 className="section-title">
            {name.split('&')[0].trim()}<br />
            {name.includes('&') && <span className="hl">{'& ' + name.split('&')[1].trim()}</span>}
          </h2>
          {clinic.tagline && (
            <p className="section-sub">{t(clinic.tagline, clinic.taglineHi)}</p>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }} className="clinic-grid">
          {/* Map */}
          <div className="reveal map" style={{ aspectRatio: '16/10', position: 'relative' }}>
            {resolvedMapUrl ? (
              <iframe src={resolvedMapUrl} width="100%" height="100%" style={{ border: 0, borderRadius: 'var(--radius-lg)' }} loading="lazy" allowFullScreen />
            ) : (
              <>
                <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} preserveAspectRatio="none">
                  <path d="M0,180 Q200,140 420,200 T800,160" stroke="rgba(15,23,42,0.15)" strokeWidth="14" fill="none" strokeLinecap="round" />
                  <path d="M120,0 Q150,150 200,300 T280,500" stroke="rgba(15,23,42,0.08)" strokeWidth="8" fill="none" strokeLinecap="round" />
                  <path d="M580,0 Q500,160 650,360" stroke="rgba(15,23,42,0.08)" strokeWidth="8" fill="none" strokeLinecap="round" />
                  {addr1 && <text x="60" y="165" fontSize="11" fill="rgba(15,23,42,0.35)" fontWeight="700">{city}</text>}
                </svg>
                <div style={{ position: 'absolute', left: '46%', top: '48%', transform: 'translate(-50%, -100%)', zIndex: 5 }}>
                  <div style={{
                    background: '#fff', padding: '10px 14px', borderRadius: 14,
                    boxShadow: '0 14px 30px -10px rgba(15,23,42,0.20)',
                    border: '1px solid var(--slate-100)', minWidth: 180, marginBottom: 6,
                  }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--slate-900)' }}>{clinic.name || 'Clinic'}</div>
                    <div style={{ fontSize: 10.5, color: 'var(--slate-500)', marginTop: 1 }}>{city}</div>
                  </div>
                  <div style={{ width: 36, height: 36, borderRadius: '50% 50% 50% 0', background: 'var(--teal)', transform: 'rotate(-45deg)', boxShadow: '0 8px 18px -6px rgba(13,148,136,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginInline: 'auto' }}>
                    <I.Stethoscope size={16} color="#fff" style={{ transform: 'rotate(45deg)' }} />
                  </div>
                  <div style={{ width: 12, height: 4, borderRadius: 999, background: 'rgba(15,23,42,0.15)', filter: 'blur(2px)', margin: '4px auto 0' }} />
                </div>
              </>
            )}
            <a href={mapsLink} target="_blank" rel="noreferrer" style={{
              position: 'absolute', top: 14, right: 14, padding: '8px 12px',
              background: '#fff', borderRadius: 10, fontSize: 12, fontWeight: 800,
              color: 'var(--slate-900)', display: 'inline-flex', alignItems: 'center', gap: 8,
              boxShadow: '0 4px 12px rgba(0,0,0,0.10)', zIndex: 10,
            }}>
              <GoogleG size={14} />{t('Open in Maps', 'मैप में खोलें')}
            </a>
          </div>

          {/* Info card */}
          <div className="reveal delay-1 card" style={{ padding: 26 }}>
            <I.MapPin size={20} color="var(--teal)" />
            {name && <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--slate-900)', marginTop: 12 }}>{name}</h3>}
            {hasAddress && (
              <p style={{ fontSize: 14, color: 'var(--slate-600)', marginTop: 4, lineHeight: 1.6 }}>
                {addr1}{addr2 ? <><br />{addr2}</> : null}<br />
                {[city, state, pin].filter(Boolean).join(', ')}
              </p>
            )}

            {hasHours && (
              <div style={{ marginTop: 18, paddingTop: 18, borderTop: '1px solid var(--slate-100)' }}>
                <div className="label" style={{ color: 'var(--slate-500)' }}>{t('Clinic hours', 'क्लिनिक का समय')}</div>
                <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {hours.map((h, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13.5 }}>
                      <span style={{ color: 'var(--slate-700)', fontWeight: 600 }}>{t(h.day, h.dayHi)}</span>
                      <span style={{ color: h.closed ? 'var(--danger)' : 'var(--slate-900)', fontWeight: 700 }}>
                        {h.closed ? t('Closed', 'बंद') : `${h.open} – ${h.close}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(hasContact || amenities.length > 0) && (
              <div style={{ marginTop: 18, paddingTop: 18, borderTop: '1px solid var(--slate-100)', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {phone && (
                  <a href={`tel:${phone}`} style={{ display: 'flex', gap: 10 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--teal-light)', color: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><I.Phone size={15} /></div>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--slate-500)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{t('Reception', 'रिसेप्शन')}</div>
                      <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--slate-900)', marginTop: 2 }}>{phone}</div>
                    </div>
                  </a>
                )}
                {email && (
                  <a href={`mailto:${email}`} style={{ display: 'flex', gap: 10 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--teal-light)', color: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><I.Mail size={15} /></div>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--slate-500)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{t('Email', 'ईमेल')}</div>
                      <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--slate-900)', marginTop: 2 }}>{email}</div>
                    </div>
                  </a>
                )}
                {amenities.length > 0 && (
                  <div style={{ display: 'flex', gap: 10 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--teal-light)', color: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><I.Camera size={15} /></div>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--slate-500)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{t('Amenities', 'सुविधाएँ')}</div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--slate-700)', marginTop: 2 }}>{amenities.map(a => t(a.en, a.hi)).join(' · ')}</div>
                    </div>
                  </div>
                )}
              </div>
            )}

            <a href={mapsLink} target="_blank" rel="noreferrer" className="btn-ghost" style={{ width: '100%', marginTop: 18 }}>
              <I.MapPin size={14} />{t('Get directions', 'रास्ता बताएँ')}
            </a>
          </div>
        </div>

        {/* Photo strip — only if photos have URLs */}
        {hasPhotos && (
          <div className="reveal" style={{ marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
            {photos.map((p, i) => (
              <div key={i} style={{
                aspectRatio: '4/3', borderRadius: 14,
                background: p.url ? `url(${p.url}) center / cover` : p.bg || 'var(--slate-100)',
                position: 'relative', overflow: 'hidden', border: '1px solid var(--slate-100)',
              }}>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(15,23,42,0.65))' }} />
                <div style={{ position: 'absolute', bottom: 10, left: 12, color: '#fff', fontSize: 11.5, fontWeight: 800, letterSpacing: '0.05em' }}>{t(p.label, p.labelHi)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      <style>{`@media (max-width: 880px){ .clinic-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

// ─── Awards / Insurance / Emergency (ALL LIGHT) ───────────────────────────────
function AwardsRow({ t, clinic, doctor }) {
  const awards   = clinic?.awards || [];
  const insurance = clinic?.insurances || [];
  const payments  = clinic?.paymentMethods || [];
  const emergency = clinic?.phoneEmergency || '';

  const hasAwards    = awards.length > 0;
  const hasPayInfo   = insurance.length > 0 || payments.length > 0;
  const hasEmergency = !!emergency;
  if (!hasAwards && !hasPayInfo && !hasEmergency) return null;

  const cols = [hasAwards, hasPayInfo, hasEmergency].filter(Boolean).length;
  const gridCols = cols === 3 ? '1.1fr 1fr 1fr' : cols === 2 ? '1fr 1fr' : '1fr';

  return (
    <section data-screen-label="08 Awards" style={{ background: '#fff', paddingBlock: 80 }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: gridCols, gap: 18 }} className="awards-grid">

          {/* Awards (LIGHT) */}
          {hasAwards && (
            <div className="reveal awards-card-light">
              <div style={{ position: 'relative' }}>
                <I.Award size={22} color="var(--teal)" />
                <div className="label" style={{ color: 'var(--teal)', marginTop: 12 }}>{t('Awards & Press', 'पुरस्कार और प्रेस')}</div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--slate-900)', marginTop: 6, letterSpacing: '-0.01em' }}>
                  {t('Recognised by peers, ', 'सहकर्मियों ने सम्मानित किया, ')}
                  <span style={{ color: 'var(--teal)' }}>{t('trusted by press.', 'प्रेस पर चर्चित।')}</span>
                </h3>
                <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {awards.map((a, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10 }}>
                      <span style={{ fontSize: 11, fontWeight: 900, color: 'var(--teal)', letterSpacing: '0.1em', minWidth: 40 }}>{a.year}</span>
                      <span style={{ fontSize: 13, color: 'var(--slate-700)', lineHeight: 1.5 }}>{t(a.text, a.textHi)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Insurance / Payment */}
          {hasPayInfo && (
            <div className="reveal delay-1 card" style={{ padding: 28 }}>
              <I.CreditCard size={22} color="var(--teal)" />
              <div className="label" style={{ color: 'var(--slate-500)', marginTop: 12 }}>{t('Insurance & Payment', 'बीमा और भुगतान')}</div>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--slate-900)', marginTop: 4, letterSpacing: '-0.01em' }}>{t('No surprise bills.', 'कोई छुपी फ़ीस नहीं।')}</h3>
              <p style={{ fontSize: 13.5, color: 'var(--slate-600)', marginTop: 8, lineHeight: 1.6 }}>
                {t('Estimates shared on WhatsApp before treatment. Receipts issued instantly.', 'इलाज से पहले अनुमान, तुरंत रसीदें।')}
              </p>
              <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {[...payments, ...insurance].map(p => (
                  <span key={p} className="chip" style={{ fontSize: 11.5, padding: '5px 10px' }}>{p}</span>
                ))}
              </div>
              <div style={{ marginTop: 16, padding: '10px 12px', borderRadius: 10, background: 'var(--teal-light)', border: '1px solid rgba(13,148,136,0.18)', fontSize: 12.5, color: 'var(--teal-dark)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                <I.Check size={14} />{t('Cashless claims supported via partner TPAs', 'कैशलेस क्लेम TPA के माध्यम से')}
              </div>
            </div>
          )}

          {/* Emergency */}
          {hasEmergency && (
            <div className="reveal delay-2 card" style={{ padding: 28, background: 'linear-gradient(135deg, #fef2f2 0%, #fff 100%)', border: '1px solid rgba(239,68,68,0.15)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 999, background: 'var(--danger)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <I.AlertCircle size={18} />
                </div>
                <div className="label" style={{ color: 'var(--danger)' }}>{t('Dental emergency', 'दंत आपातकाल')}</div>
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--slate-900)', marginTop: 12, letterSpacing: '-0.01em' }}>
                {t('Severe pain, swelling, knocked-out tooth?', 'तेज़ दर्द, सूजन, टूटा दाँत?')}
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--slate-600)', marginTop: 8, lineHeight: 1.6 }}>
                {t('Same-day emergency slots are held aside. Reach us directly.', 'आपातकाल के लिए स्लॉट हमेशा सुरक्षित।')}
              </p>
              <div style={{ marginTop: 16 }}>
                <a href={`tel:${emergency}`} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '12px 14px', borderRadius: 12, background: '#fff',
                  border: '1px solid var(--slate-100)',
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <I.Phone size={16} color="var(--danger)" />
                    <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--slate-900)' }}>{emergency}</span>
                  </span>
                  <span className="chip" style={{ background: 'var(--danger)', color: '#fff', border: 'none', fontSize: 10, padding: '3px 8px', letterSpacing: '0.1em' }}>24/7</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
      <style>{`@media (max-width: 980px){ .awards-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ({ t, doctor, clinic }) {
  const items = doctor?.faqs || [];
  if (!items.length) return null;
  const whatsapp = (clinic?.whatsapp || '').replace(/\D/g, '');

  return (
    <section id="faq" data-screen-label="09 FAQ" style={{ background: '#fff', paddingBlock: 100 }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 56 }} className="faq-grid">
          <div className="reveal">
            <span className="section-eyebrow"><I.MessageCircle size={12} />FAQ</span>
            <h2 className="section-title">
              {t('Patient questions,', 'मरीज़ों के सवाल,')}<br />
              <span className="hl">{t('clear answers.', 'स्पष्ट जवाब।')}</span>
            </h2>
            <p className="section-sub">{t("Can't find what you need? Ask on WhatsApp — replies usually within an hour.", 'जो चाहिए न मिले? व्हाट्सऐप पर भेजें।')}</p>
            {whatsapp && (
              <a href={`https://wa.me/${whatsapp}`} className="btn-whatsapp" style={{ marginTop: 22, padding: '12px 18px', fontSize: 13 }}>
                <I.MessageCircle size={14} />{t('Ask on WhatsApp', 'व्हाट्सऐप पर पूछें')}
              </a>
            )}
          </div>
          <div className="reveal delay-1">
            {items.map((it, i) => (
              <details key={i} className="faq-item" open={i === 0}>
                <summary>
                  <span className="q">{t(it.q, it.qHi)}</span>
                  <span className="chev"><I.ChevronDown size={20} /></span>
                </summary>
                <div className="a">{t(it.a, it.aHi)}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 880px){ .faq-grid{ grid-template-columns: 1fr !important; gap: 36px !important; } }`}</style>
    </section>
  );
}

// ─── Footer (LIGHT) ───────────────────────────────────────────────────────────
function Footer({ t, doctor, clinic }) {
  const name = doctor
    ? `${doctor.salutation || 'Dr.'} ${doctor.firstName || ''} ${doctor.lastName || ''}`.trim()
    : clinic?.name || '';
  const sub = doctor
    ? [doctor.specialty, clinic?.city].filter(Boolean).join(' · ')
    : clinic?.tagline || '';
  const phone   = clinic?.phoneReception || '';
  const waRaw   = (clinic?.whatsapp || '').replace(/\D/g, '');
  const email   = clinic?.email || '';
  const mapsLink = clinic?.mapLat ? `https://maps.google.com/?q=${clinic.mapLat},${clinic.mapLng}` : '#';
  const photoUrl = doctor?.photoUrl || '';
  const firstName = doctor?.firstName || 'D';
  const clinicName = clinic?.name || 'Clinic';
  const year = new Date().getFullYear();

  return (
    <footer className="footer-light" style={{ paddingBlock: 64, position: 'relative', overflow: 'hidden' }}>
      <div className="container" style={{ position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40 }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {photoUrl ? (
                <div style={{ width: 44, height: 44, borderRadius: 12, overflow: 'hidden', background: `var(--teal-light) url(${photoUrl}) center 25% / cover`, border: '1px solid var(--slate-200)' }} />
              ) : (
                <div className="avatar-init" style={{ width: 44, height: 44, borderRadius: 12, fontSize: 18 }}>{firstName[0]}</div>
              )}
              <div>
                <div style={{ fontSize: 17, fontWeight: 900, letterSpacing: '-0.02em', color: 'var(--slate-900)' }}>{name}</div>
                {sub && <div style={{ fontSize: 12, color: 'var(--slate-500)' }}>{sub}</div>}
              </div>
            </div>
            <p style={{ fontSize: 14, color: 'var(--slate-600)', marginTop: 16, lineHeight: 1.6, maxWidth: 360 }}>
              {t('Compassionate care, planned with you first.', 'दयालु देखभाल। हर इलाज पहले आपसे सहमत।')}
            </p>
            <div style={{ marginTop: 18, display: 'flex', gap: 10 }}>
              {phone && <a href={`tel:${phone}`} style={{ width: 36, height: 36, borderRadius: 999, background: 'var(--slate-100)', color: 'var(--slate-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--slate-200)' }}><I.Phone size={14} /></a>}
              {waRaw && <a href={`https://wa.me/${waRaw}`} style={{ width: 36, height: 36, borderRadius: 999, background: 'rgba(37,211,102,0.10)', color: 'var(--whatsapp)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(37,211,102,0.20)' }}><WaIcon /></a>}
              {email && <a href={`mailto:${email}`} style={{ width: 36, height: 36, borderRadius: 999, background: 'var(--slate-100)', color: 'var(--slate-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--slate-200)' }}><I.Mail size={14} /></a>}
              {clinic?.mapLat && <a href={mapsLink} target="_blank" rel="noreferrer" style={{ width: 36, height: 36, borderRadius: 999, background: 'var(--slate-100)', color: 'var(--slate-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--slate-200)' }}><I.MapPin size={14} /></a>}
            </div>
          </div>

          <FooterCol t={t} title={t('Visit', 'विज़िट')} items={[
            { l: t('Book appointment', 'अपॉइंटमेंट'), h: '#book' },
            { l: t('Clinic location', 'क्लिनिक स्थान'), h: '#clinic' },
            { l: t('Services', 'सेवाएँ'), h: '#services' },
            ...(clinic?.phoneEmergency ? [{ l: t('Emergency', 'आपातकाल'), h: `tel:${clinic.phoneEmergency}` }] : []),
          ]} />

          <FooterCol t={t} title={t('About', 'परिचय')} items={[
            { l: t('Doctor', 'डॉक्टर'), h: '#about' },
            { l: t('Qualifications', 'योग्यता'), h: '#about' },
            { l: t('Reviews', 'समीक्षाएँ'), h: '#reviews' },
            { l: t('Awards', 'पुरस्कार'), h: '#' },
          ]} />

          <FooterCol t={t} title={t('Trust', 'विश्वास')} items={[
            { l: t('DPDP Act', 'DPDP अधिनियम'), h: '#' },
            { l: t('Privacy', 'गोपनीयता'), h: '#' },
            { l: t('Sterilization', 'स्वच्छता'), h: '#' },
            { l: 'FAQ', h: '#faq' },
          ]} />
        </div>

        {/* Bottom bar */}
        <div style={{
          marginTop: 48, paddingTop: 24, borderTop: '1px solid var(--slate-200)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 18,
        }}>
          <div style={{ fontSize: 12.5, color: 'var(--slate-500)' }}>
            © {year} {clinicName} · {t('All rights reserved', 'सर्वाधिकार सुरक्षित')}
          </div>
          <a href="https://hellohospital.in" target="_blank" rel="noreferrer" className="hh-powered">
            <HHMark size={18} />
            <span><span style={{ color: 'var(--slate-900)' }}>Hello</span><span style={{ color: 'var(--teal)' }}>Hospital</span></span>
            <span className="hh-verified" style={{ padding: '3px 8px', fontSize: 10 }}>
              <I.Verified size={11} />{t('Verified', 'सत्यापित')}
            </span>
          </a>
        </div>
      </div>
      <style>{`@media (max-width: 880px){ .footer-grid{ grid-template-columns: 1fr 1fr !important; gap: 32px !important; } }`}</style>
    </footer>
  );
}

function FooterCol({ t, title, items }) {
  return (
    <div>
      <div className="label" style={{ color: 'var(--teal)' }}>{title}</div>
      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map(i => (
          <a key={i.l} href={i.h} style={{ fontSize: 13.5, color: 'var(--slate-600)', transition: 'color 0.15s' }}
            onMouseEnter={e => e.target.style.color = 'var(--teal)'}
            onMouseLeave={e => e.target.style.color = 'var(--slate-600)'}>{i.l}</a>
        ))}
      </div>
    </div>
  );
}

window.About         = About;
window.Qualifications = Qualifications;
window.Services      = Services;
window.Reviews       = Reviews;
window.Clinic        = Clinic;
window.AwardsRow     = AwardsRow;
window.FAQ           = FAQ;
window.Footer        = Footer;
window.GoogleG       = GoogleG;
