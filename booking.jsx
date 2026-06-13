// ─── Booking widget + Trust Strip — Data-Driven ───────────────────────────────
const { useState, useEffect, useRef, useMemo } = React;

function TrustStrip({ t, doctor, clinic }) {
  const langs = doctor?.languagesSpoken || [];
  const payments = clinic?.paymentMethods || [];
  const council = doctor?.councilRegistration || '';

  const items = [
    { i: <I.Verified size={18} color="var(--teal)" />, l: t('HelloHospital Verified', 'HH सत्यापित'), s: t('Identity & credentials', 'पहचान सत्यापन') },
    { i: <I.Shield size={18} color="var(--teal)" />, l: t('DPDP Act compliant', 'DPDP अनुपालित'), s: t('Encrypted health records', 'सुरक्षित रिकॉर्ड') },
    payments.length > 0 ? { i: <I.CreditCard size={18} color="var(--teal)" />, l: payments.slice(0, 3).join(', '), s: t('Accepted at clinic', 'क्लिनिक पर') } : null,
    langs.length > 0 ? { i: <I.Globe size={18} color="var(--teal)" />, l: langs.map(l => t(l.en, l.hi)).join(', '), s: t('Spoken at clinic', 'क्लिनिक में') } : null,
    { i: <I.Heart size={18} color="var(--teal)" />, l: t('Family practice', 'पारिवारिक प्रैक्टिस'), s: t('Pediatric to senior care', 'सभी आयु') },
  ].filter(Boolean);

  return (
    <section style={{ background: '#fff', borderTop: '1px solid var(--slate-100)', borderBottom: '1px solid var(--slate-100)' }}>
      <div className="container" style={{ paddingBlock: 22 }}>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(160px, 1fr))`, gap: 28, alignItems: 'center' }}>
          {items.map((c, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--teal-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{c.i}</div>
              <div style={{ lineHeight: 1.25, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--slate-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.l}</div>
                <div style={{ fontSize: 11.5, color: 'var(--slate-500)', marginTop: 2 }}>{c.s}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Booking ──────────────────────────────────────────────────────────────────
function Booking({ t, doctor, clinic }) {
  const [step, setStep] = useState('select');
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [reason, setReason] = useState(null);
  const [newPatient, setNewPatient] = useState(true);

  const bk = doctor?.booking || {};
  const schedule = bk.schedule || {};
  const busyMap  = bk.busy || {};
  const phone = clinic?.phoneReception || '';
  const rescheduleHrs = bk.rescheduleWindowHrs || 2;
  const reasons = (bk.reasons || []).map(r => ({ en: r.en || r, hi: r.hi || r.en || r }));

  // Build 14-day array from today
  const days = useMemo(() => {
    const start = new Date();
    return Array.from({ length: 14 }, (_, i) => {
      const d = new Date(start); d.setDate(start.getDate() + i);
      return {
        dow:   ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()],
        dowHi: ['रवि','सोम','मंगल','बुध','गुरु','शुक्र','शनि'][d.getDay()],
        dom: d.getDate(),
        mon:   ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()],
        monHi: ['जन','फ़र','मार्च','अप्रैल','मई','जून','जुल','अग','सित','अक्ट','नव','दिस'][d.getMonth()],
        dayOfWeek: d.getDay(),
        full: d,
      };
    });
  }, []);

  const dayRailRef = useRef(null);
  const scrollDays = (dir) => { dayRailRef.current?.scrollBy({ left: dir * 200, behavior: 'smooth' }); };

  const currentDay = days[selectedDay];
  const dayKey = String(currentDay?.dayOfWeek ?? selectedDay % 7);
  const daySchedule = schedule[dayKey] || schedule[Number(dayKey)] || { closed: false };
  
  // Dynamic slot generation separated by shift
  const mornSlots = useMemo(() => {
    if (window.HH && window.HH.generateSlots && daySchedule) {
      return window.HH.generateSlots(
        daySchedule.mornStart,
        daySchedule.mornEnd,
        '',
        '',
        bk.slotDurationMin || 30
      );
    }
    return [];
  }, [daySchedule, bk.slotDurationMin]);

  const eveSlots = useMemo(() => {
    if (window.HH && window.HH.generateSlots && daySchedule) {
      return window.HH.generateSlots(
        '',
        '',
        daySchedule.eveStart,
        daySchedule.eveEnd,
        bk.slotDurationMin || 30
      );
    }
    return [];
  }, [daySchedule, bk.slotDurationMin]);

  const allSlots = useMemo(() => [...mornSlots, ...eveSlots], [mornSlots, eveSlots]);

  // Holiday check
  const isHoliday = useMemo(() => {
    if (!currentDay || !bk.holidays) return false;
    const d = currentDay.full;
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const date = String(d.getDate()).padStart(2, '0');
    const dStr = `${year}-${month}-${date}`;
    return bk.holidays.some(h => h.date === dStr);
  }, [currentDay, bk.holidays]);

  const isClosed = daySchedule.closed || isHoliday || allSlots.length === 0;
  const busySlots = busyMap[dayKey] || busyMap[Number(dayKey)] || [];

  // Appointments per slot cap check
  const isSlotBusy = (slotName) => {
    const count = busySlots.filter(s => s === slotName).length;
    return count >= (bk.appointmentsPerSlot || 1);
  };

  const dayFee = daySchedule.fee !== undefined && daySchedule.fee !== '' ? daySchedule.fee : bk.consultationFee;

  // Set first available slot on day change
  useEffect(() => {
    if (!isClosed) {
      const firstAvail = allSlots.find(s => !isSlotBusy(s));
      setSelectedSlot(firstAvail || null);
    } else {
      setSelectedSlot(null);
    }
  }, [selectedDay, allSlots, isClosed]);

  // Set first reason on mount
  useEffect(() => {
    if (reasons.length > 0) setReason(t(reasons[0].en, reasons[0].hi));
  }, []);

  return (
    <div id="book" className="booking-card-wrapper" style={{
      background: '#fff', borderRadius: 28, padding: 'clamp(14px, 4vw, 24px)',
      border: '1px solid var(--slate-200)',
      boxShadow: '0 20px 50px -12px rgba(15,23,42,0.08), 0 8px 24px -16px rgba(15,23,42,0.04)',
      maxWidth: 480, width: '100%', marginInline: 'auto', textAlign: 'left',
    }}>
      {/* Hello Hospital header */}
      <div className="hide-mobile" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <HHMark size={22} />
        <span style={{ fontSize: 13.5, fontWeight: 900, letterSpacing: '-0.02em' }}>
          <span style={{ color: 'var(--slate-900)' }}>Hello</span>
          <span style={{ color: 'var(--teal)' }}>Hospital</span>
        </span>
      </div>

      {/* Mobile-only Header */}
      <div className="only-mobile" style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 13.5, fontWeight: 750, color: 'var(--teal)', textTransform: 'uppercase', letterSpacing: '0.04em', margin: '0 0 4px 0' }}>
          {doctor?.salutation || 'Dr.'} {doctor?.firstName} {doctor?.lastName}
        </h2>
        <h1 style={{ fontSize: 22, fontWeight: 900, color: 'var(--slate-900)', margin: '0 0 6px 0', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
          Reserve your appointment
        </h1>
        <p style={{ fontSize: 13, color: 'var(--slate-500)', margin: 0, lineHeight: 1.45, fontWeight: 500 }}>
          Pick any slot — confirmation comes instantly on WhatsApp.
        </p>
      </div>

      {/* Doctor Card */}
      <div className="hide-mobile" style={{
        background: '#fff', border: '1px solid var(--slate-200)', borderRadius: 16,
        padding: 16, display: 'flex', gap: 14, alignItems: 'center', marginBottom: 20,
        boxShadow: '0 2px 8px rgba(15,23,42,0.02)',
      }}>
        {doctor?.photoUrl ? (
          <div style={{
            width: 48, height: 48, borderRadius: 12, overflow: 'hidden',
            border: '1.5px solid var(--slate-100)',
            background: `var(--teal-light) url(${doctor.photoUrl}) center 25% / cover`,
            flexShrink: 0,
          }} />
        ) : (
          <div style={{
            width: 48, height: 48, borderRadius: 12, background: 'var(--teal-light)',
            color: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, fontWeight: 800, flexShrink: 0,
          }}>
            {(doctor?.firstName?.[0] || 'M')}
          </div>
        )}
        <div style={{ lineHeight: 1.25 }}>
          <div style={{ fontWeight: 800, fontSize: 15.5, color: 'var(--slate-900)' }}>
            {doctor?.salutation || 'Dr.'} {doctor?.firstName} {doctor?.lastName}
          </div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--teal)', marginTop: 2 }}>
            {doctor?.specialty}
          </div>
          <div style={{ fontSize: 11, color: 'var(--slate-500)', marginTop: 3, fontWeight: 500 }}>
            {clinic?.fullName || clinic?.name}
          </div>
        </div>
      </div>

      {/* Booking Form steps */}
      {step === 'select' && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div className="label" style={{ color: 'var(--teal)' }}>{t('Select a date', 'दिनांक चुनें')}</div>
              <h3 style={{ fontSize: 18, fontWeight: 800, color: 'var(--slate-900)', marginTop: 4, letterSpacing: '-0.02em' }}>
                {t(currentDay?.full?.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) || '', '')}
              </h3>
            </div>
          </div>

          {/* Date rail */}
          <div style={{ marginTop: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button onClick={() => scrollDays(-1)} style={{ width: 34, height: 34, borderRadius: 8, border: '1px solid var(--slate-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, background: '#fff' }}>
                <I.ChevronLeft size={14} color="var(--slate-600)" />
              </button>
              <div ref={dayRailRef} style={{ display: 'flex', gap: 8, overflowX: 'auto', flex: 1, scrollSnapType: 'x mandatory', scrollbarWidth: 'none', padding: '4px 2px' }}>
                {days.map((d, i) => (
                  <button key={i} className={`daycell ${selectedDay === i ? 'active' : ''}`} onClick={() => setSelectedDay(i)} style={{ scrollSnapAlign: 'start', minWidth: '60px', padding: '8px 4px' }}>
                    <div className="dow" style={{ fontSize: '10px' }}>{t(d.dow, d.dowHi)}</div>
                    <div className="dom" style={{ fontSize: '16px', fontWeight: '800' }}>{d.dom}</div>
                    <div className="mon" style={{ fontSize: '9px' }}>{t(d.mon, d.monHi)}</div>
                  </button>
                ))}
              </div>
              <button onClick={() => scrollDays(1)} style={{ width: 34, height: 34, borderRadius: 8, border: '1px solid var(--slate-200)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, background: '#fff' }}>
                <I.ChevronRight size={14} color="var(--slate-600)" />
              </button>
            </div>
          </div>

          {/* Time slots */}
          <div style={{ marginTop: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h4 style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--slate-900)' }}>{t('Available slots', 'उपलब्ध समय')}</h4>
              {dayFee !== undefined && dayFee !== '' && (
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--teal)' }}>
                  {dayFee === 0 ? t('Free consultation', 'निःशुल्क परामर्श') : t(`Consultation ₹${dayFee}`, `परामर्श ₹${dayFee}`)}
                </div>
              )}
            </div>

            {isClosed ? (
              <div style={{ padding: 24, borderRadius: 14, background: 'var(--slate-50)', border: '1px dashed var(--slate-200)', textAlign: 'center' }}>
                <I.AlertCircle size={20} color="var(--slate-400)" style={{ marginBottom: 8 }} />
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--slate-700)' }}>{isHoliday ? t('Clinic holiday this day', 'इस दिन क्लिनिक की छुट्टी है') : t('Clinic closed this day', 'इस दिन बंद')}</div>
                <div style={{ fontSize: 12, color: 'var(--slate-500)', marginTop: 4 }}>{t('Pick another day to see slots', 'दूसरा दिन चुनें')}</div>
              </div>
            ) : (
              <>
                <SlotGroup label={t('Morning Shift', 'सुबह की शिफ्ट')} slots={mornSlots} isSlotBusy={isSlotBusy} selected={selectedSlot} onPick={setSelectedSlot} t={t} />
                <SlotGroup label={t('Evening Shift', 'शाम की शिफ्ट')} slots={eveSlots} isSlotBusy={isSlotBusy} selected={selectedSlot} onPick={setSelectedSlot} t={t} />
              </>
            )}
          </div>

          {/* Reason */}
          {reasons.length > 0 && !isClosed && (
            <div style={{ marginTop: 18 }}>
              <h4 style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--slate-900)', marginBottom: 10 }}>{t('Reason for visit', 'विज़िट का कारण')}</h4>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {reasons.map((r, i) => {
                  const label = t(r.en, r.hi);
                  return (
                    <button key={i} onClick={() => setReason(label)} style={{
                      padding: '6px 12px', borderRadius: 999, fontSize: 12.5, fontWeight: 700,
                      border: '1.5px solid',
                      borderColor: reason === label ? 'var(--teal)' : 'var(--slate-200)',
                      background: reason === label ? 'var(--teal-light)' : '#fff',
                      color: reason === label ? 'var(--teal)' : 'var(--slate-700)',
                      transition: 'all 0.15s',
                    }}>{label}</button>
                  );
                })}
              </div>
            </div>
          )}

          {/* New / returning */}
          {!isClosed && (
            <div style={{ marginTop: 18, display: 'flex', gap: 8 }}>
              {[{ v: true, l: t('I am a new patient', 'नया मरीज़ हूँ') }, { v: false, l: t('Returning patient', 'दोबारा आया हूँ') }].map(o => (
                <button key={o.l} onClick={() => setNewPatient(o.v)} style={{
                  flex: 1, padding: '10px 12px', borderRadius: 10, fontSize: 12.5, fontWeight: 700,
                  border: '1.5px solid', textAlign: 'left',
                  borderColor: newPatient === o.v ? 'var(--teal)' : 'var(--slate-200)',
                  background: newPatient === o.v ? 'var(--teal-50)' : '#fff',
                  color: 'var(--slate-900)', display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  <span style={{ width: 16, height: 16, borderRadius: 999, border: '2px solid', borderColor: newPatient === o.v ? 'var(--teal)' : 'var(--slate-300)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {newPatient === o.v && <span style={{ width: 8, height: 8, borderRadius: 999, background: 'var(--teal)' }} />}
                  </span>
                  {o.l}
                </button>
              ))}
            </div>
          )}

          {/* Continue */}
          <button
            onClick={() => setStep('details')}
            disabled={isClosed || !selectedSlot}
            className="btn-primary"
            style={{ width: '100%', marginTop: 20, padding: '14px 18px', fontSize: 14.5, opacity: (isClosed || !selectedSlot) ? 0.5 : 1, cursor: (isClosed || !selectedSlot) ? 'not-allowed' : 'pointer' }}
          >
            {t('Continue', 'आगे बढ़ें')} {selectedSlot && `· ${selectedSlot}`}
            <I.ArrowRight size={15} />
          </button>
        </>
      )}

      {step === 'details' && (
        <Details t={t} doctor={doctor} clinic={clinic}
          onBack={() => setStep('select')}
          onConfirm={(formData) => {
            try {
              const existing = JSON.parse(localStorage.getItem('hh_patient_bookings') || '[]');
              const newBk = {
                name: formData?.name || '',
                phone: formData?.phone || '',
                email: formData?.email || '',
                notes: formData?.notes || '',
                slot: selectedSlot,
                date: currentDay?.full?.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }),
                doctorName: `${doctor?.salutation || 'Dr.'} ${doctor?.firstName || ''} ${doctor?.lastName || ''}`.trim(),
                clinicName: clinic?.fullName || clinic?.name || '',
                timestamp: new Date().toISOString()
              };
              existing.push(newBk);
              localStorage.setItem('hh_patient_bookings', JSON.stringify(existing));
            } catch (e) {
              console.warn('[HH] Failed to save booking locally:', e);
            }
            setStep('confirmed');
          }}
          slot={selectedSlot} day={currentDay} reason={reason} newPatient={newPatient} />
      )}
      {step === 'confirmed' && (
        <Confirmed t={t} doctor={doctor} clinic={clinic} slot={selectedSlot} day={currentDay} onReset={() => setStep('select')} />
      )}

      {/* Powered by footer */}
      <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--slate-400)', marginTop: 22, borderTop: '1px solid var(--slate-100)', paddingTop: 14 }}>
        Powered by <strong>HelloHospital</strong> · Your health, our priority
      </div>
    </div>
  );
}

function SlotGroup({ label, slots, isSlotBusy, selected, onPick, t }) {
  if (!slots || !slots.length) return null;
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--slate-500)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 6 }}>{label}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(70px, 1fr))', gap: 6 }}>
        {slots.map(s => {
          const ua = isSlotBusy(s);
          return (
            <button key={s} className={`slot ${selected === s && !ua ? 'selected' : ''} ${ua ? 'unavailable' : ''}`}
              disabled={ua} onClick={() => !ua && onPick(s)} style={{ padding: '8px 4px', fontSize: '12.5px' }}>{s}</button>
          );
        })}
      </div>
    </div>
  );
}

function Details({ t, doctor, clinic, onBack, onConfirm, slot, day, reason, newPatient }) {
  const [form, setForm] = useState({ name: '', phone: '+91 ', email: '', notes: '' });
  
  const phoneDigits = form.phone.replace(/\D/g, '');
  const isPhoneValid = (phoneDigits.length === 10) || (phoneDigits.length === 12 && phoneDigits.startsWith('91'));
  const valid = form.name.length > 1 && isPhoneValid;

  const doctorName = doctor ? `${doctor.salutation || 'Dr.'} ${doctor.firstName || ''}` : 'Doctor';
  const clinicName = clinic?.name || 'clinic';
  const rescheduleHrs = doctor?.booking?.rescheduleWindowHrs || 2;

  return (
    <div>
      <button onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: 'var(--slate-500)', marginBottom: 14 }}>
        <I.ChevronLeft size={14} />{t('Back', 'वापस')}
      </button>
      <div className="label" style={{ color: 'var(--teal)' }}>{t('Step 2 of 2', 'चरण 2/2')}</div>
      <h3 style={{ fontSize: 20, fontWeight: 900, color: 'var(--slate-900)', marginTop: 6, letterSpacing: '-0.02em' }}>{t('Your details', 'आपकी जानकारी')}</h3>

      {/* Summary */}
      <div style={{ marginTop: 14, padding: 12, borderRadius: 12, background: 'var(--teal-light)', border: '1px solid rgba(13,148,136,0.18)', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <I.Calendar size={18} color="var(--teal)" />
        <div style={{ flex: 1, minWidth: 200, lineHeight: 1.25 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--slate-900)' }}>{day?.dom} {t(day?.mon, day?.monHi)} · {slot}</div>
          <div style={{ fontSize: 11.5, color: 'var(--slate-600)', marginTop: 2 }}>{reason} · {newPatient ? t('New patient', 'नया मरीज़') : t('Returning', 'दोबारा')}</div>
        </div>
      </div>

      <div style={{ marginTop: 16, display: 'grid', gap: 10 }}>
        <BookField label={t('Full name', 'पूरा नाम')} value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="e.g. Aarav Sharma" />
        <BookField label={t('Mobile number', 'मोबाइल नंबर')} value={form.phone} onChange={v => {
          let formatted = v;
          const digits = v.replace(/\D/g, '');
          if (digits.length === 10 && !v.startsWith('+')) {
            formatted = '+91 ' + digits.substring(0, 5) + ' ' + digits.substring(5);
          }
          setForm({ ...form, phone: formatted });
        }} placeholder="+91 99999 99999" />
        <BookField label={t('Email (optional)', 'ईमेल (वैकल्पिक)')} value={form.email} onChange={v => setForm({ ...form, email: v })} placeholder="you@example.com" />
        <BookField label={t(`Anything ${doctorName} should know?`, `क्या ${doctorName} को कुछ बताना है?`)} value={form.notes} onChange={v => setForm({ ...form, notes: v })} placeholder={t('Symptoms, allergies…', 'लक्षण, एलर्जी…')} textarea />
      </div>

      <label style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginTop: 14, fontSize: 11.5, color: 'var(--slate-600)' }}>
        <input type="checkbox" defaultChecked style={{ marginTop: 2, accentColor: 'var(--teal)' }} />
        <span>{t(`I agree to receive appointment messages on WhatsApp. My data is secure under the DPDP Act.`, 'व्हाट्सऐप अपडेट्स के लिए सहमत हूँ। DPDP के तहत डेटा सुरक्षित।')}</span>
      </label>

      <button onClick={() => onConfirm(form)} disabled={!valid} className="btn-primary" style={{ width: '100%', marginTop: 16, padding: '14px 18px', fontSize: 14.5, opacity: valid ? 1 : 0.5, cursor: valid ? 'pointer' : 'not-allowed' }}>
        <I.CheckCircle size={16} />{t('Confirm appointment', 'अपॉइंटमेंट पक्की करें')}
      </button>
    </div>
  );
}

function BookField({ label, value, onChange, placeholder, textarea, prefix }) {
  return (
    <label style={{ display: 'block' }}>
      <div style={{ fontSize: 12, fontWeight: 750, color: 'var(--slate-600)', marginBottom: 4 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'stretch', border: '1.5px solid var(--slate-200)', borderRadius: 10, overflow: 'hidden', background: '#fff', transition: 'border-color 0.15s' }} onFocusCapture={e => e.currentTarget.style.borderColor = 'var(--teal)'} onBlurCapture={e => e.currentTarget.style.borderColor = 'var(--slate-200)'}>
        {prefix && <span style={{ padding: '10px 12px', background: 'var(--slate-50)', borderRight: '1.5px solid var(--slate-200)', fontSize: 13, fontWeight: 700, color: 'var(--slate-700)' }}>{prefix}</span>}
        {textarea ? (
          <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={2}
            style={{ flex: 1, padding: '10px 12px', border: 'none', outline: 'none', fontSize: 13.5, color: 'var(--slate-900)', fontFamily: 'inherit', resize: 'vertical' }} />
        ) : (
          <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
            style={{ flex: 1, padding: '10px 12px', border: 'none', outline: 'none', fontSize: 13.5, color: 'var(--slate-900)', fontFamily: 'inherit' }} />
        )}
      </div>
    </label>
  );
}

function Confirmed({ t, doctor, clinic, slot, day, onReset }) {
  const clinicName = clinic?.fullName || clinic?.name || 'Clinic';
  const city = clinic?.city || '';
  const doctorName = doctor ? `${doctor.salutation || 'Dr.'} ${doctor.firstName || ''} ${doctor.lastName || ''} · ${doctor.qualifications || ''}` : '';

  return (
    <div style={{ textAlign: 'center', paddingBlock: 10 }}>
      <div style={{ width: 64, height: 64, marginInline: 'auto', borderRadius: 999, background: 'var(--teal-light)', color: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 0 6px rgba(13,148,136,0.08)' }}>
        <I.CheckCircle size={36} />
      </div>
      <h3 style={{ fontSize: 24, fontWeight: 900, color: 'var(--slate-900)', marginTop: 18, letterSpacing: '-0.03em' }}>{t("You're booked.", 'आपकी बुकिंग हो गई।')}</h3>
      <p style={{ fontSize: 13.5, color: 'var(--slate-600)', marginTop: 8, maxWidth: 320, marginInline: 'auto', lineHeight: 1.45 }}>
        {t('A confirmation with location and pre-visit checklist has been sent to your WhatsApp.', 'पुष्टि और चेकलिस्ट आपके व्हाट्सऐप पर भेज दी गई है।')}
      </p>
      <div style={{ marginTop: 18, padding: 14, borderRadius: 12, background: 'var(--slate-50)', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <ConfRow icon={<I.Calendar size={14} />} k={t('When', 'कब')} v={`${day?.dom} ${t(day?.mon, day?.monHi)} · ${slot}`} />
        <ConfRow icon={<I.MapPin size={14} />} k={t('Where', 'कहाँ')} v={clinicName + (city ? ', ' + city : '')} />
        {doctorName && <ConfRow icon={<I.Stethoscope size={14} />} k={t('With', 'किसके साथ')} v={doctorName.trim().replace(/ · $/, '')} />}
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button className="btn-ghost" style={{ padding: '10px 14px', fontSize: 12.5 }}><I.Calendar size={13} />{t('Add to calendar', 'कैलेंडर में जोड़ें')}</button>
        <button className="btn-ghost" onClick={onReset} style={{ padding: '10px 14px', fontSize: 12.5 }}>{t('Book another', 'और बुकिंग')}</button>
      </div>
    </div>
  );
}

function ConfRow({ icon, k, v }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
      <div style={{ width: 24, height: 24, borderRadius: 6, background: '#fff', color: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: '1px solid var(--slate-150)' }}>{icon}</div>
      <div style={{ lineHeight: 1.2 }}>
        <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--slate-500)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{k}</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--slate-900)', marginTop: 2 }}>{v}</div>
      </div>
    </div>
  );
}

window.TrustStrip = TrustStrip;
window.Booking    = Booking;
