// ─── Floating widgets: WhatsApp chatbot, Share/QR, Mobile sticky CTA ──────────
// Wired to doctor/clinic data from HH.data
const { useState, useEffect } = React;

// ─── WhatsApp Chatbot ─────────────────────────────────────────────────────────
function Chatbot({ t, doctor, clinic }) {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState('intro');
  const [history, setHistory] = useState([]);
  const [inputText, setInputText] = useState('');

  const chatbot = doctor?.chatbot || {};
  const enabled = chatbot.enabled !== false && doctor?.sections?.chatbot !== false;
  const whatsapp = (clinic?.whatsapp || '').replace(/\D/g, '') || (clinic?.phoneReception || '').replace(/\D/g, '');
  const firstName = doctor?.firstName || 'the doctor';
  const clinicName = clinic?.name || 'the clinic';
  const welcomeMsg = t(
    chatbot.welcome || `Hi! I'm the booking assistant for ${firstName}'s clinic. I'll do a quick triage and then hand you over on WhatsApp.`,
    chatbot.welcomeHi || `नमस्ते! मैं ${firstName} की क्लिनिक की बुकिंग सहायक हूँ।`
  );
  const photoUrl = doctor?.photoUrl || '';

  const intents = (chatbot.intents || [
    { label: 'Tooth pain',      followUp: 'Sorry to hear. How long has it been hurting?' },
    { label: 'Want a cleaning', followUp: 'Great. Is this your first time at the clinic?' },
    { label: 'Cost question',   followUp: 'Of course. Which treatment do you have in mind?' },
    { label: 'For my child',    followUp: 'Wonderful. How old is your little one?' },
    { label: 'Emergency',       followUp: "I'm flagging this as urgent. What happened?" },
  ]).map(it => ({
    label:   t(it.label,   it.labelHi),
    followUp: t(it.followUp, it.followUpHi),
  }));

  const urgencies = [
    { label: t('Mild — within a week is fine', 'हल्की — एक हफ्ते में') },
    { label: t('Bothering me daily', 'रोज़ परेशान करता है') },
    { label: t('Urgent — today if possible', 'अति आवश्यक — आज ही') },
  ];

  if (!enabled) return null;

  useEffect(() => {
    if (open && history.length === 0) {
      setTimeout(() => setHistory([{ who: 'bot', text: welcomeMsg }]), 300);
      setTimeout(() => setHistory(h => [...h, { who: 'bot', text: t("What's going on? Tap one of the options below or type freely.", 'क्या हो रहा है? नीचे एक चुनें या टाइप करें।') }]), 1100);
    }
  }, [open]);

  const pickIntent = (intent) => {
    setHistory(h => [...h, { who: 'user', text: intent.label }]);
    setStage('urgency');
    setTimeout(() => setHistory(h => [...h, { who: 'bot', text: intent.followUp }]), 700);
  };

  const pickUrgency = (urgency) => {
    setHistory(h => [...h, { who: 'user', text: urgency.label }]);
    setStage('handoff');
    setTimeout(() => setHistory(h => [...h, { who: 'bot', text: t(`Got it. Connecting you to ${firstName} on WhatsApp now — usually replies within an hour.`, `समझ गई। अब ${firstName} से WhatsApp पर जोड़ रही हूँ।`) }]), 700);
  };

  const handleSend = (e) => {
    e.preventDefault();
    const query = inputText.trim();
    if (!query) return;
    setHistory(h => [...h, { who: 'user', text: query }]);
    setInputText('');
    setTimeout(() => setHistory(h => [...h, { who: 'bot', text: t(`Thanks! I'll pass that to ${firstName} on WhatsApp. Click the button below to continue.`, `धन्यवाद! WhatsApp पर भेज रही हूँ।`) }]), 800);
    setStage('handoff');
  };

  const waMsg = encodeURIComponent(t(`Hello Dr. ${firstName}! I was chatting with your booking assistant and have a question about my dental health.`, `नमस्ते डॉ. ${firstName}! आपकी बुकिंग सहायक से बात की। कुछ पूछना था।`));

  return (
    <>
      {/* Floating button */}
      <div style={{
        position: 'fixed', bottom: 24, right: 24, zIndex: 900,
        display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12,
      }}>
        {open && (
          <div style={{
            width: 340, maxHeight: 480, borderRadius: 20,
            background: '#fff', border: '1px solid var(--slate-200)',
            boxShadow: '0 20px 60px -12px rgba(15,23,42,0.22)',
            display: 'flex', flexDirection: 'column', overflow: 'hidden',
            animation: 'fadeInUp 0.2s ease',
          }}>
            {/* Header */}
            <div style={{
              background: 'var(--teal)', color: '#fff',
              padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12,
            }}>
              {photoUrl ? (
                <div style={{ width: 38, height: 38, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '2px solid rgba(255,255,255,0.4)', background: `var(--teal-light) url(${photoUrl}) center / cover` }} />
              ) : (
                <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 800, flexShrink: 0 }}>
                  {(firstName[0] || 'D')}
                </div>
              )}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '-0.01em' }}>
                  {t('Booking Assistant', 'बुकिंग सहायक')}
                </div>
                <div style={{ fontSize: 11, opacity: 0.8 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80', display: 'inline-block', marginRight: 4 }} />
                  {t('Online', 'ऑनलाइन')}
                </div>
              </div>
              <button onClick={() => setOpen(false)} style={{ background: 'rgba(255,255,255,0.15)', border: 'none', color: '#fff', width: 28, height: 28, borderRadius: '50%', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                ×
              </button>
            </div>

            {/* Chat history */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 220 }}>
              {history.map((m, i) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: m.who === 'user' ? 'flex-end' : 'flex-start',
                }}>
                  <div style={{
                    maxWidth: '82%', padding: '8px 12px', borderRadius: m.who === 'user' ? '14px 14px 4px 14px' : '4px 14px 14px 14px',
                    background: m.who === 'user' ? 'var(--teal)' : 'var(--slate-100)',
                    color: m.who === 'user' ? '#fff' : 'var(--slate-900)',
                    fontSize: 13, lineHeight: 1.45,
                  }}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick replies */}
            <div style={{ padding: '8px 14px', borderTop: '1px solid var(--slate-100)' }}>
              {stage === 'intro' && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {intents.map((it, i) => (
                    <button key={i} onClick={() => pickIntent(it)} style={{
                      padding: '5px 11px', borderRadius: 999, fontSize: 12, fontWeight: 700,
                      border: '1.5px solid var(--teal)', color: 'var(--teal)',
                      background: 'var(--teal-light)', cursor: 'pointer',
                    }}>
                      {it.label}
                    </button>
                  ))}
                </div>
              )}
              {stage === 'urgency' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {urgencies.map((u, i) => (
                    <button key={i} onClick={() => pickUrgency(u)} style={{
                      padding: '7px 12px', borderRadius: 10, fontSize: 12.5, fontWeight: 700,
                      border: '1.5px solid var(--slate-200)', color: 'var(--slate-700)',
                      background: '#fff', cursor: 'pointer', textAlign: 'left',
                    }}>
                      {u.label}
                    </button>
                  ))}
                </div>
              )}
              {stage === 'handoff' && whatsapp && (
                <a href={`https://wa.me/${whatsapp}?text=${waMsg}`} target="_blank" rel="noreferrer" style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  padding: '10px 18px', borderRadius: 12, fontSize: 13, fontWeight: 800,
                  background: '#25d366', color: '#fff', textDecoration: 'none',
                }}>
                  <WaIcon /> {t('Continue on WhatsApp', 'WhatsApp पर जारी रखें')}
                </a>
              )}
              {stage === 'intro' && (
                <form onSubmit={handleSend} style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                  <input
                    value={inputText}
                    onChange={e => setInputText(e.target.value)}
                    placeholder={t('Type a message...', 'संदेश लिखें...')}
                    style={{
                      flex: 1, padding: '8px 12px', borderRadius: 10, fontSize: 13,
                      border: '1.5px solid var(--slate-200)', outline: 'none', fontFamily: 'inherit',
                    }}
                  />
                  <button type="submit" style={{
                    padding: '8px 12px', borderRadius: 10, background: 'var(--teal)',
                    color: '#fff', border: 'none', cursor: 'pointer', fontSize: 13,
                  }}>
                    <I.Send size={14} />
                  </button>
                </form>
              )}
            </div>

            {/* Footer */}
            <div style={{ padding: '6px 14px 10px', textAlign: 'center', fontSize: 10.5, color: 'var(--slate-400)', borderTop: '1px solid var(--slate-100)' }}>
              <I.Shield size={10} /> {t('Protocol-driven · DPDP compliant', 'DPDP अनुपालित')}
              &nbsp;·&nbsp;
              <HHMark size={10} /> <span style={{ fontWeight: 800 }}>HH</span>
            </div>
          </div>
        )}

        {/* Bubble button */}
        <button onClick={() => { setOpen(o => !o); }} style={{
          width: 54, height: 54, borderRadius: '50%',
          background: open ? 'var(--slate-700)' : '#25d366',
          color: '#fff', border: 'none', cursor: 'pointer',
          boxShadow: '0 6px 24px -6px rgba(37,211,102,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22, transition: 'all 0.2s',
        }}>
          {open ? '×' : <WaIcon />}
        </button>
      </div>
      <style>{`@keyframes fadeInUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </>
  );
}

// ─── Share Modal ──────────────────────────────────────────────────────────────
function ShareModal({ open, onClose, t, doctor, clinic }) {
  if (!open) return null;

  const name = doctor ? `${doctor.salutation || 'Dr.'} ${doctor.firstName || ''} ${doctor.lastName || ''}`.trim() : clinic?.name || '';
  const specialty = doctor?.specialty || '';
  const city = clinic?.city || '';
  const url = window.location.href.split('?')[0];
  const shareText = t(
    `Book an appointment with ${name}, ${specialty} in ${city}`,
    `${name} से अपॉइंटमेंट बुक करें`
  );

  const shareLinks = [
    { icon: '💬', label: 'WhatsApp', bg: '#25d366', href: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + url)}` },
    { icon: '📘', label: 'Facebook', bg: '#1877f2', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { icon: '🐦', label: 'Twitter', bg: '#1da1f2', href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}` },
    { icon: '📧', label: 'Email',   bg: '#ea4335', href: `mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(url)}` },
  ];

  const copyLink = () => {
    navigator.clipboard?.writeText(url).then(() => {
      const btn = document.getElementById('copy-link-btn');
      if (btn) { btn.textContent = '✅ Copied!'; setTimeout(() => { btn.textContent = t('Copy link', 'लिंक कॉपी करें'); }, 2000); }
    });
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(15,23,42,0.5)', backdropFilter: 'blur(4px)' }} />
      <div style={{
        position: 'relative', background: '#fff', borderRadius: 24,
        padding: 28, maxWidth: 400, width: '100%',
        boxShadow: '0 30px 80px -20px rgba(15,23,42,0.30)',
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: 16, right: 16,
          width: 32, height: 32, borderRadius: '50%',
          background: 'var(--slate-100)', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--slate-500)', fontSize: 18,
        }}>×</button>

        <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--teal)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
          {t('Share profile', 'प्रोफ़ाइल शेयर करें')}
        </div>
        <h3 style={{ fontSize: 20, fontWeight: 900, color: 'var(--slate-900)', letterSpacing: '-0.02em', marginBottom: 6 }}>
          {name}
        </h3>
        <div style={{ fontSize: 13, color: 'var(--slate-500)', marginBottom: 20 }}>
          {[specialty, city].filter(Boolean).join(' · ')}
        </div>

        {/* Share buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
          {shareLinks.map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px',
              borderRadius: 12, background: s.bg, color: '#fff',
              fontSize: 13, fontWeight: 700, textDecoration: 'none',
            }}>
              {s.icon} {s.label}
            </a>
          ))}
        </div>

        {/* Copy link */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '10px 14px', borderRadius: 12, background: 'var(--slate-50)', border: '1px solid var(--slate-200)' }}>
          <input readOnly value={url} style={{ flex: 1, border: 'none', background: 'transparent', fontSize: 12, color: 'var(--slate-600)', outline: 'none', fontFamily: 'inherit' }} />
          <button id="copy-link-btn" onClick={copyLink} style={{
            padding: '5px 12px', borderRadius: 8, background: 'var(--slate-900)',
            color: '#fff', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap',
          }}>
            {t('Copy link', 'लिंक कॉपी करें')}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Mobile CTA ───────────────────────────────────────────────────────────────
function MobileCTA({ t, doctor }) {
  const [show, setShow] = useState(false);
  const whatsapp = (window.HH?.data?.clinic?.whatsapp || '').replace(/\D/g, '');

  useEffect(() => {
    const h = () => setShow(window.scrollY > 200);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  if (!show) return null;

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 800,
      background: '#fff', borderTop: '1px solid var(--slate-200)',
      padding: '10px 16px 10px',
      boxShadow: '0 -8px 24px -8px rgba(15,23,42,0.12)',
      display: 'flex', gap: 10,
    }} className="only-mobile">
      {doctor?.sections?.booking !== false && (
        <a href="#book" className="btn-primary" style={{ flex: 1, textAlign: 'center', padding: '13px 12px', fontSize: 14 }}>
          <I.Calendar size={16} /> {t('Book appointment', 'अपॉइंटमेंट बुक करें')}
        </a>
      )}
      {whatsapp && (
        <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className="btn-whatsapp" style={{ padding: '13px 14px' }}>
          <WaIcon />
        </a>
      )}
    </div>
  );
}

window.Chatbot    = Chatbot;
window.ShareModal = ShareModal;
window.MobileCTA  = MobileCTA;
