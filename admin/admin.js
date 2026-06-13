// ─── HelloHospital Admin Panel — admin.js ────────────────────────────────────
// Vanilla JS CMS for the doctor booking site.
// Reads/writes window.HH.data via HH.saveData().
// All field changes → debounce 400ms → HH.saveData() → live preview reloads.

const AdminPanel = (() => {
  // ── State ──────────────────────────────────────────────────────────────────
  let data = null;      // live working copy of HH.data
  let doctor = null;    // reference to data.doctors[0] (active)
  let clinic = null;    // reference to data.clinic
  let dirty = false;
  let saveTimer = null;
  let previewHidden = false;

  // ── Tabs & Categories ──────────────────────────────────────────────────────
  const TABS = [
    { id: 'identity',    icon: '🧑‍⚕️', label: 'Identity',     subtitle: 'Doctor name, photo, credentials' },
    { id: 'hero',        icon: '🌐', label: 'Hero',          subtitle: 'Tagline, testimonial, badges' },
    { id: 'about',       icon: '📖', label: 'About',         subtitle: 'Bio, philosophy, pull quote' },
    { id: 'qualif',      icon: '🎓', label: 'Qualifications',subtitle: 'Timeline & memberships' },
    { id: 'services',    icon: '💉', label: 'Services',      subtitle: 'Treatments & prices' },
    { id: 'clinic',      icon: '🏥', label: 'Clinic',        subtitle: 'Address, hours, amenities' },
    { id: 'booking',     icon: '📅', label: 'Schedule & Availability', subtitle: 'Weekly hours, slots, holidays, and caps' },
    { id: 'reviews',     icon: '⭐', label: 'Reviews',       subtitle: 'Ratings & patient stories' },
    { id: 'faq',         icon: '❓', label: 'FAQ',           subtitle: 'Common questions & answers' },
    { id: 'awards',      icon: '🏆', label: 'Awards',        subtitle: 'Press & recognitions' },
    { id: 'sections',    icon: '👁️', label: 'Sections',      subtitle: 'Show/hide page sections' },
    { id: 'brand',       icon: '🎨', label: 'Brand',         subtitle: 'Colors, fonts, language' },
    { id: 'export',      icon: '📤', label: 'Export',        subtitle: 'Download / backup / reset' },
  ];

  const CATEGORIES = [
    { title: '🧑‍⚕️ Doctor Profile', tabs: ['identity', 'hero', 'about', 'qualif', 'services', 'awards'] },
    { title: '🏥 Clinic & Booking', tabs: ['clinic', 'booking', 'faq', 'reviews'] },
    { title: '🎨 Design & Control', tabs: ['sections', 'brand', 'export'] }
  ];

  // ── Helpers ────────────────────────────────────────────────────────────────
  const $ = id => document.getElementById(id);
  const el = (tag, cls, inner) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (inner !== undefined) e.innerHTML = inner;
    return e;
  };
  const on = (id, ev, fn) => $(id) && $(id).addEventListener(ev, fn);
  const val = id => ($(id) || {}).value || '';
  const chk = id => ($(id) || {}).checked;

  function debounce(fn, ms) {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
  }

  function markDirty() {
    dirty = true;
    $('save-status') && ($('save-status').textContent = '● Unsaved changes');
    $('save-status') && ($('save-status').style.color = '#f59e0b');
  }

  function markSaved() {
    dirty = false;
    $('save-status') && ($('save-status').textContent = '✓ All changes saved');
    $('save-status') && ($('save-status').style.color = '#10b981');
  }

  // ── Auth ───────────────────────────────────────────────────────────────────
  function initAuth() {
    const d = window.HH && window.HH.data;
    if (!d) { console.error('[Admin] HH.data not found. Is data.js loaded?'); return; }

    // Show hint
    const hint = $('auth-hint');
    if (hint) {
      const doc = ((d.doctors || []).find(x => x.active) || {});
      hint.textContent = `Hint: "admin" + doctor's first name (e.g. admin${(doc.firstName || 'monika').toLowerCase()})`;
      hint.classList.add('visible');
    }

    // Toggle password visibility
    $('toggle-pw') && $('toggle-pw').addEventListener('click', () => {
      const inp = $('auth-input');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });

    $('auth-form') && $('auth-form').addEventListener('submit', e => {
      e.preventDefault();
      const pw = val('auth-input').trim().toLowerCase();
      const doc = ((d.doctors || []).find(x => x.active) || {});
      // Try doctor password: admin + firstName
      const docPw = 'admin' + (doc.firstName || '').toLowerCase().replace(/\s+/g, '');
      // Try clinic password: admin + shortCode
      const clinicPw = 'admin' + (d.clinic.shortCode || '').toLowerCase();

      if (pw === docPw || pw === clinicPw) {
        $('auth-screen').style.display = 'none';
        $('admin-app').style.display = 'flex';
        initApp();
      } else {
        const err = $('auth-error');
        err.style.display = 'block';
        $('auth-input').value = '';
        $('auth-input').focus();
      }
    });
  }

  // ── App Init ───────────────────────────────────────────────────────────────
  function initApp() {
    data   = window.HH.clone(window.HH.data);
    clinic = data.clinic;
    doctor = (data.doctors || []).find(x => x.active) || data.doctors[0];

    // Sidebar doctor info
    const sd = $('sidebar-doctor');
    if (sd) {
      sd.innerHTML = `<strong>Dr. ${doctor.firstName} ${doctor.lastName}</strong>${clinic.name}`;
    }

    buildNav();
    buildAllPanels();
    activateTab('identity');

    // Logout
    on('logout-btn', 'click', () => {
      $('admin-app').style.display = 'none';
      $('auth-screen').style.display = 'flex';
      $('auth-input').value = '';
    });

    // Storage events from other tabs (external updates)
    window.addEventListener('storage', () => {
      data = window.HH.clone(window.HH.data);
      clinic = data.clinic;
      doctor = (data.doctors || []).find(x => x.active);
    });
  }

  // ── Navigation ─────────────────────────────────────────────────────────────
  function buildNav() {
    const nav = $('nav-list');
    if (!nav) return;
    nav.innerHTML = '';
    CATEGORIES.forEach(cat => {
      const header = el('div', 'nav-section-header', cat.title);
      nav.appendChild(header);
      cat.tabs.forEach(tabId => {
        const tab = TABS.find(t => t.id === tabId);
        if (!tab) return;
        const item = el('div', 'nav-item', `<span class="nav-icon">${tab.icon}</span>${tab.label}`);
        item.dataset.tab = tab.id;
        item.addEventListener('click', () => activateTab(tab.id));
        nav.appendChild(item);
      });
    });
  }

  function activateTab(id) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.tab === id));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + id));
    const tab = TABS.find(t => t.id === id);
    if (tab) {
      $('main-title') && ($('main-title').textContent = tab.label);
      $('main-subtitle') && ($('main-subtitle').textContent = tab.subtitle);
    }
  }

  // ── Save ───────────────────────────────────────────────────────────────────
  function save() {
    // Sync data back to HH namespace + save
    data.clinic = clinic;
    const docIdx = data.doctors.findIndex(x => x.active);
    if (docIdx >= 0) data.doctors[docIdx] = doctor;
    window.HH.data = data;
    window.HH.saveData(data);
    markSaved();
    refreshPreview();
  }

  const debouncedSave = debounce(save, 600);

  function autoSave() { markDirty(); debouncedSave(); }

  // ── Preview ────────────────────────────────────────────────────────────────
  function refreshPreview() {
    const frame = $('preview-frame');
    if (frame) {
      const src = frame.src;
      frame.src = '';
      setTimeout(() => frame.src = src, 50);
    }
  }

  function togglePreview() {
    const panel = $('preview-panel');
    const btn   = $('preview-toggle');
    previewHidden = !previewHidden;
    if (panel) panel.style.display = previewHidden ? 'none' : 'flex';
    if (btn)   btn.textContent = previewHidden ? 'Show preview' : 'Hide';
  }

  // ── Panel builder helpers ──────────────────────────────────────────────────
  function makePanel(id) {
    const existing = $('panel-' + id);
    if (existing) return existing;
    const panel = el('div', 'tab-panel');
    panel.id = 'panel-' + id;
    $('tab-panels').appendChild(panel);
    return panel;
  }

  function makeCard(title) {
    const card = el('div', 'panel-card');
    if (title) card.appendChild(el('div', 'section-title', title));
    return card;
  }

  function textField(label, value, hint, onChange, opts = {}) {
    const wrap = el('div', 'field-group' + (opts.span ? ` span-${opts.span}` : ''));
    wrap.appendChild(el('div', 'f-label', label));
    const input = opts.textarea ? el('textarea', 'f-input') : el('input', 'f-input');
    
    let initialVal = value || '';
    if (opts.isPhone && !initialVal) {
      initialVal = '+91 ';
    }
    input.value = initialVal;
    
    if (opts.placeholder) input.placeholder = opts.placeholder;
    if (opts.type) input.type = opts.type;
    input.addEventListener('input', e => { onChange(e.target.value); autoSave(); });
    
    if (opts.isPhone) {
      input.addEventListener('blur', e => {
        let val = e.target.value.trim();
        const digits = val.replace(/\D/g, '');
        if (digits.length === 10) {
          e.target.value = '+91 ' + digits.substring(0, 5) + ' ' + digits.substring(5);
          onChange(e.target.value);
          autoSave();
        }
      });
    }
    
    wrap.appendChild(input);
    if (hint) wrap.appendChild(el('div', 'f-hint', hint));
    return wrap;
  }

  function toggleField(label, value, onChange) {
    const wrap = el('div', 'field-group');
    const row  = el('div', 'f-toggle');
    const cb   = el('input');
    cb.type = 'checkbox'; cb.checked = !!value;
    const lbl = el('label', '', label);
    const uid = 'tog-' + Math.random().toString(36).slice(2);
    cb.id = uid; lbl.htmlFor = uid;
    cb.addEventListener('change', e => { onChange(e.target.checked); autoSave(); });
    row.appendChild(cb); row.appendChild(lbl);
    wrap.appendChild(row);
    return wrap;
  }

  function numberField(label, value, hint, onChange) {
    return textField(label, value, hint, v => onChange(Number(v) || 0), { type: 'number' });
  }

  // Simple array editor for strings
  function tagListField(label, arr, hint, onChange) {
    const wrap = el('div', 'field-group span-2');
    wrap.appendChild(el('div', 'f-label', label));
    if (hint) wrap.appendChild(el('div', 'f-hint', hint));
    const render = () => {
      list.innerHTML = '';
      arr.forEach((v, i) => {
        const tag = el('span', 'tag', `${v} <span class="rm" data-i="${i}">×</span>`);
        tag.querySelector('.rm').addEventListener('click', () => { arr.splice(i, 1); onChange(arr); autoSave(); render(); });
        list.appendChild(tag);
      });
    };
    const list = el('div', 'tag-list');
    const row  = el('div', 'tag-input-row');
    const inp  = el('input', 'f-input'); inp.placeholder = 'Type and press Enter or Add…'; inp.style.flex = '1';
    const btn  = el('button', 'btn-ghost', '+ Add'); btn.style.padding = '8px 14px';
    const add  = () => { const v = inp.value.trim(); if (v) { arr.push(v); onChange(arr); autoSave(); render(); inp.value = ''; } };
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
    btn.addEventListener('click', add);
    row.appendChild(inp); row.appendChild(btn);
    wrap.appendChild(list); wrap.appendChild(row);
    render();
    return wrap;
  }

  // Object array editor (services, faqs, etc.)
  function arrayEditor(label, arr, fieldsDef, onChange, opts = {}) {
    const wrap = el('div');
    wrap.appendChild(el('div', 'section-title', label));
    const container = el('div', 'array-editor');
    const renderItem = (item, i) => {
      const row = el('div', 'array-item');
      const fields = el('div', 'array-item-fields');
      fields.style.gridTemplateColumns = opts.cols || `repeat(${Math.min(fieldsDef.length, 3)}, 1fr)`;
      fieldsDef.forEach(fd => {
        if (fd.type === 'toggle') {
          const fg = el('div', 'f-toggle');
          const cb = el('input'); cb.type = 'checkbox'; cb.checked = !!item[fd.key];
          const lb = el('label', '', fd.label);
          const uid = 'ai-' + Math.random().toString(36).slice(2);
          cb.id = uid; lb.htmlFor = uid;
          cb.addEventListener('change', e => { item[fd.key] = e.target.checked; onChange(arr); autoSave(); });
          fg.appendChild(cb); fg.appendChild(lb);
          fields.appendChild(fg);
        } else if (fd.type === 'select') {
          const sel = el('select', 'f-input');
          if (fd.span) sel.style.gridColumn = 'span ' + fd.span;
          (fd.options || []).forEach(opt => {
            const o = el('option', '', opt);
            o.value = opt;
            if (item[fd.key] === opt) o.selected = true;
            sel.appendChild(o);
          });
          sel.addEventListener('change', e => { item[fd.key] = e.target.value; onChange(arr); autoSave(); });
          fields.appendChild(sel);
        } else {
          const inp = fd.type === 'textarea' ? el('textarea', 'f-input') : el('input', 'f-input');
          inp.value = item[fd.key] || '';
          inp.placeholder = fd.placeholder || fd.label;
          if (fd.span) inp.style.gridColumn = 'span ' + fd.span;
          inp.addEventListener('input', e => { item[fd.key] = e.target.value; onChange(arr); autoSave(); });
          fields.appendChild(inp);
        }
      });
      const acts = el('div', 'array-item-actions');
      if (i > 0) {
        const up = el('button', 'icon-btn', '↑');
        up.addEventListener('click', () => { [arr[i-1],arr[i]] = [arr[i],arr[i-1]]; onChange(arr); autoSave(); renderAll(); });
        acts.appendChild(up);
      }
      const del = el('button', 'icon-btn del', '×');
      del.addEventListener('click', () => { arr.splice(i,1); onChange(arr); autoSave(); renderAll(); });
      acts.appendChild(del);
      row.appendChild(fields); row.appendChild(acts);
      return row;
    };
    const renderAll = () => {
      container.innerHTML = '';
      arr.forEach((item, i) => container.appendChild(renderItem(item, i)));
      const addBtn = el('button', 'add-item-btn', `+ Add ${opts.addLabel || 'item'}`);
      addBtn.addEventListener('click', () => {
        const newItem = {};
        fieldsDef.forEach(fd => { newItem[fd.key] = fd.default !== undefined ? fd.default : ''; });
        arr.push(newItem);
        onChange(arr);
        autoSave();
        renderAll();
      });
      container.appendChild(addBtn);
    };
    renderAll();
    wrap.appendChild(container);
    return wrap;
  }

  // ── Build all tab panels ──────────────────────────────────────────────────
  function buildAllPanels() {
    buildIdentity();
    buildHero();
    buildAbout();
    buildQualifications();
    buildServices();
    buildClinic();
    buildBooking();
    buildReviews();
    buildFAQ();
    buildAwards();
    buildSections();
    buildBrand();
    buildExport();
  }

  // ─── 1. Identity ──────────────────────────────────────────────────────────
  function buildIdentity() {
    const p = makePanel('identity');
    const card = makeCard('Doctor Identity');
    const grid = el('div', 'form-grid');
    const d = doctor;

    grid.appendChild(textField('Salutation', d.salutation, '', v => d.salutation = v));
    grid.appendChild(textField('First Name', d.firstName, '', v => d.firstName = v));
    grid.appendChild(textField('Last Name', d.lastName, '', v => d.lastName = v));
    grid.appendChild(textField('Qualifications', d.qualifications, 'e.g. BDS, MDS', v => d.qualifications = v));
    grid.appendChild(textField('Specialty', d.specialty, 'e.g. Dentist, Cardiologist', v => d.specialty = v));
    grid.appendChild(textField('Sub-Specialty', d.subSpecialty, 'e.g. Cosmetic & Restorative', v => d.subSpecialty = v));
    grid.appendChild(textField('Photo URL', d.photoUrl, 'Path to doctor photo (e.g. assets/dr-monika.jpg)', v => d.photoUrl = v, { span: 2 }));
    grid.appendChild(textField('Council Registration', d.councilRegistration, 'e.g. MP Dental Council #DC-12048', v => d.councilRegistration = v, { span: 2 }));
    grid.appendChild(numberField('Practice Since (year)', d.practiceSince, 'Year when independent practice started', v => d.practiceSince = v));
    grid.appendChild(numberField('Patients Treated', d.patientsTreated, 'Total patients treated so far', v => d.patientsTreated = v));
    grid.appendChild(textField('Avg. Wait Time', d.avgWaitTime, 'e.g. < 5m', v => d.avgWaitTime = v));
    grid.appendChild(toggleField('Accepting New Patients', d.acceptingPatients, v => d.acceptingPatients = v));

    card.appendChild(grid);
    p.appendChild(card);

    // Languages
    const langCard = makeCard('Languages Spoken');
    const langs = (d.languagesSpoken || []).map(l => l.en || l);
    langCard.appendChild(tagListField('Languages (English)', langs, 'Press Enter to add each language', newLangs => {
      d.languagesSpoken = newLangs.map(l => ({ en: l, hi: l }));
    }));
    p.appendChild(langCard);
  }

  // ─── 2. Hero ──────────────────────────────────────────────────────────────
  function buildHero() {
    const p = makePanel('hero');
    const card = makeCard('Hero Section');
    const grid = el('div', 'form-grid');
    const h = doctor.hero || {};
    doctor.hero = h;

    grid.appendChild(textField('Tagline (English)', h.tagline, 'The headline sentence below the name', v => h.tagline = v, { span: 2, textarea: true }));
    grid.appendChild(textField('Tagline (Hindi)', h.taglineHi, 'हिंदी टैगलाइन', v => h.taglineHi = v, { span: 2, textarea: true }));
    grid.appendChild(textField('Testimonial Quote (EN)', h.testimonialQuote, 'Short patient quote shown on the photo', v => h.testimonialQuote = v, { span: 2 }));
    grid.appendChild(textField('Testimonial Quote (HI)', h.testimonialQuoteHi, 'हिंदी उद्धरण', v => h.testimonialQuoteHi = v, { span: 2 }));
    grid.appendChild(textField('Quote Author', h.testimonialAuthor, 'e.g. — Priya M., Google review', v => h.testimonialAuthor = v, { span: 2 }));

    card.appendChild(grid);
    p.appendChild(card);
  }

  // ─── 3. About ─────────────────────────────────────────────────────────────
  function buildAbout() {
    const p = makePanel('about');
    const card = makeCard('About Section');
    const grid = el('div', 'form-grid');
    const ab = doctor.about || {};
    doctor.about = ab;

    grid.appendChild(textField('Headline (EN)', ab.headline, 'First line of section title', v => ab.headline = v));
    grid.appendChild(textField('Headline highlight (EN)', ab.headlineHl, 'Second line (shown in teal)', v => ab.headlineHl = v));
    grid.appendChild(textField('Headline (HI)', ab.headlineHi, 'हिंदी शीर्षक', v => ab.headlineHi = v));
    grid.appendChild(textField('Headline highlight (HI)', ab.headlineHlHi, 'हिंदी हाइलाइट', v => ab.headlineHlHi = v));
    grid.appendChild(textField('Biography (EN)', ab.body, 'Doctor biography paragraph', v => ab.body = v, { span: 2, textarea: true }));
    grid.appendChild(textField('Biography (HI)', ab.bodyHi, 'हिंदी जीवनी', v => ab.bodyHi = v, { span: 2, textarea: true }));
    grid.appendChild(textField('Pull Quote (EN)', ab.pullQuote, 'Highlighted quote from the doctor', v => ab.pullQuote = v, { span: 2 }));
    grid.appendChild(textField('Pull Quote (HI)', ab.pullQuoteHi, 'हिंदी उद्धरण', v => ab.pullQuoteHi = v, { span: 2 }));
    grid.appendChild(textField('Philosophy (EN)', ab.philosophy, 'One-liner professional philosophy', v => ab.philosophy = v));
    grid.appendChild(textField('Philosophy (HI)', ab.philosophyHi, 'हिंदी दर्शन', v => ab.philosophyHi = v));

    card.appendChild(grid);
    p.appendChild(card);
  }

  // ─── 4. Qualifications ────────────────────────────────────────────────────
  function buildQualifications() {
    const p = makePanel('qualif');
    const d = doctor;

    // Header config
    const hCard = makeCard('Qualifications Section Header');
    const hGrid = el('div', 'form-grid');
    const qh = d.qualificationsSection || { eyebrow: 'Qualifications', eyebrowHi: 'योग्यता', title: "Trained at India's", titleHl: 'finest institutions.', titleHi: 'भारत के', titleHlHi: 'श्रेष्ठ संस्थानों में।' };
    d.qualificationsSection = qh;
    
    hGrid.appendChild(textField('Eyebrow (EN)', qh.eyebrow, '', v => qh.eyebrow = v));
    hGrid.appendChild(textField('Eyebrow (HI)', qh.eyebrowHi, '', v => qh.eyebrowHi = v));
    hGrid.appendChild(textField('Headline (EN)', qh.title, '', v => qh.title = v));
    hGrid.appendChild(textField('Headline Highlight (EN)', qh.titleHl, '', v => qh.titleHl = v));
    hGrid.appendChild(textField('Headline (HI)', qh.titleHi, '', v => qh.titleHi = v));
    hGrid.appendChild(textField('Headline Highlight (HI)', qh.titleHlHi, '', v => qh.titleHlHi = v));
    hCard.appendChild(hGrid);
    p.appendChild(hCard);

    // Timeline
    if (!Array.isArray(d.education)) d.education = [];
    const qEditor = arrayEditor('Education Timeline', d.education, [
      { key: 'years',  label: 'Years',       placeholder: 'e.g. 2014–2017' },
      { key: 'title',  label: 'Degree/Title', placeholder: 'e.g. MDS' },
      { key: 'org',    label: 'Institution',  placeholder: 'e.g. AIIMS Bhopal' },
      { key: 'detail', label: 'Detail',       placeholder: 'e.g. Gold medal' },
    ], () => {}, { addLabel: 'timeline entry', cols: '1fr 1fr 1fr 1fr' });
    const qCard = makeCard();
    qCard.appendChild(qEditor);
    p.appendChild(qCard);

    // Memberships
    const membs = d.memberships || [];
    d.memberships = membs;
    const mCard = makeCard('Professional Memberships');
    mCard.appendChild(tagListField('Memberships', membs, 'Press Enter to add each membership', v => d.memberships = v));
    p.appendChild(mCard);
  }

  // ─── 5. Services ──────────────────────────────────────────────────────────
  function buildServices() {
    const p = makePanel('services');
    const svcs = doctor.services || [];
    doctor.services = svcs;

    const iconOptions = ['Sparkles', 'Activity', 'Smile', 'Stethoscope', 'Heart', 'Shield', 'Award', 'Star'];
    const sEditor = arrayEditor('Services / Treatments', svcs, [
      { key: 'icon',        label: 'Icon',         type: 'select', options: ['Sparkles', 'Activity', 'Smile', 'Stethoscope', 'Heart', 'Shield', 'Award', 'Star'], default: 'Sparkles' },
      { key: 'name',        label: 'Name (EN)',     placeholder: 'e.g. Smile design' },
      { key: 'nameHi',      label: 'Name (HI)',     placeholder: 'हिंदी नाम' },
      { key: 'priceFrom',   label: 'Price',         placeholder: 'e.g. ₹4,500+' },
      { key: 'description', label: 'Desc (EN)',     placeholder: 'Short description', type: 'textarea', span: 2 },
      { key: 'descriptionHi', label: 'Desc (HI)', placeholder: 'हिंदी विवरण', type: 'textarea', span: 2 },
    ], () => {}, { addLabel: 'service', cols: '1fr 1fr 1fr 1fr' });
    const card = makeCard();
    card.appendChild(sEditor);
    p.appendChild(card);

    const hint = el('div', 'f-hint', `ℹ️ Available icons: ${iconOptions.join(', ')}`);
    hint.style.marginTop = '-10px';
    card.appendChild(hint);
  }

  // ─── 6. Clinic ────────────────────────────────────────────────────────────
  function buildClinic() {
    const p = makePanel('clinic');
    const c = clinic;

    // Basic info
    const card1 = makeCard('Clinic Information');
    const grid1 = el('div', 'form-grid');
    grid1.appendChild(textField('Clinic Name', c.name, '', v => c.name = v, { span: 2 }));
    grid1.appendChild(textField('Tagline (EN)', c.tagline, '', v => c.tagline = v));
    grid1.appendChild(textField('Tagline (HI)', c.taglineHi, '', v => c.taglineHi = v));
    grid1.appendChild(numberField('Established Year', c.established, '', v => c.established = v));
    card1.appendChild(grid1);
    p.appendChild(card1);

    // Address
    const card2 = makeCard('Address & Contact');
    const grid2 = el('div', 'form-grid');
    grid2.appendChild(textField('Address Line 1', c.addressLine1, '', v => c.addressLine1 = v, { span: 2 }));
    grid2.appendChild(textField('Address Line 2', c.addressLine2, '', v => c.addressLine2 = v, { span: 2 }));
    grid2.appendChild(textField('City', c.city, '', v => c.city = v));
    grid2.appendChild(textField('State (EN)', c.state, '', v => c.state = v));
    grid2.appendChild(textField('State (HI)', c.stateHi, '', v => c.stateHi = v));
    grid2.appendChild(textField('Pincode', c.pincode, '', v => c.pincode = v));
    grid2.appendChild(textField('Phone (Reception)', c.phoneReception, '', v => c.phoneReception = v, { isPhone: true }));
    grid2.appendChild(textField('Phone (Emergency 24/7)', c.phoneEmergency, 'Leave blank to hide emergency card', v => c.phoneEmergency = v, { isPhone: true }));
    grid2.appendChild(textField('WhatsApp Number', c.whatsapp, 'Enforce +91 automatically', v => c.whatsapp = v, { isPhone: true }));
    grid2.appendChild(textField('Email', c.email, '', v => c.email = v));
    grid2.appendChild(textField('Website', c.website, '', v => c.website = v));
    grid2.appendChild(textField('Google Maps Embed URL', c.mapEmbedUrl, 'Paste the iframe src from Google Maps embed', v => c.mapEmbedUrl = v, { span: 2 }));
    grid2.appendChild(textField('Map Lat', c.mapLat, '', v => c.mapLat = parseFloat(v) || null));
    grid2.appendChild(textField('Map Lng', c.mapLng, '', v => c.mapLng = parseFloat(v) || null));
    card2.appendChild(grid2);
    p.appendChild(card2);

    // Hours
    const card3 = makeCard('Clinic Hours');
    const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const hours = c.hours || [];
    c.hours = hours;
    const hoursContainer = el('div');
    hours.forEach((h, i) => {
      const row = el('div', 'hours-row');
      const dayLabel = el('div', 'hours-day', days[i] || h.day);
      row.appendChild(dayLabel);

      const closedCb = el('input'); closedCb.type = 'checkbox'; closedCb.checked = !!h.closed;
      closedCb.title = 'Closed';
      const closedLbl = el('label', '', 'Closed');
      closedCb.addEventListener('change', e => { h.closed = e.target.checked; autoSave(); renderHoursRow(); });

      const times = el('div', 'hours-times');
      const openInp  = el('input', 'f-input'); openInp.value  = h.open  || ''; openInp.placeholder = '10:00 AM';
      const sep      = el('span', '', '–'); sep.style.color = 'var(--slate-400)';
      const closeInp = el('input', 'f-input'); closeInp.value = h.close || ''; closeInp.placeholder = '8:00 PM';
      openInp.style.width  = '110px';
      closeInp.style.width = '110px';
      openInp.addEventListener('input', e => { h.open = e.target.value; autoSave(); });
      closeInp.addEventListener('input', e => { h.close = e.target.value; autoSave(); });

      const renderHoursRow = () => {
        times.style.display = h.closed ? 'none' : 'flex';
      };
      renderHoursRow();
      closedCb.addEventListener('change', renderHoursRow);

      times.appendChild(openInp); times.appendChild(sep); times.appendChild(closeInp);
      row.appendChild(el('div', 'f-toggle', '')); // spacer reuse
      const toggleRow = el('div', 'f-toggle');
      toggleRow.appendChild(closedCb); toggleRow.appendChild(closedLbl);
      row.appendChild(toggleRow);
      row.appendChild(times);
      hoursContainer.appendChild(row);
    });
    card3.appendChild(hoursContainer);
    p.appendChild(card3);

    // Amenities
    const card4 = makeCard('Amenities');
    const amenEnArr = (c.amenities || []).map(a => a.en || a);
    c.amenities = amenEnArr.map(a => ({ en: a, hi: a }));
    card4.appendChild(tagListField('Amenities (English)', amenEnArr, 'e.g. Wheelchair accessible, Free parking', v => {
      c.amenities = v.map(a => ({ en: a, hi: a }));
    }));
    p.appendChild(card4);

    // Payment
    const card5 = makeCard('Payment Methods & Insurance');
    const payArr = c.paymentMethods || [];
    c.paymentMethods = payArr;
    card5.appendChild(tagListField('Payment methods', payArr, 'e.g. UPI, Visa, Cash, EMI', v => c.paymentMethods = v));
    const insArr = c.insurances || [];
    c.insurances = insArr;
    card5.appendChild(tagListField('Insurance partners', insArr, 'e.g. Star Health, HDFC Ergo', v => c.insurances = v));
    p.appendChild(card5);
  }

  // ─── 7. Booking ───────────────────────────────────────────────────────────
  // ─── 7. Schedule & Availability ───────────────────────────────────────────
  function buildBooking() {
    const p = makePanel('booking');
    const bk = doctor.booking || {};
    doctor.booking = bk;

    // 1. Weekly schedule
    const schedCard = makeCard('Weekly schedule');
    
    const schedHeader = el('div', 'sched-header-row');
    schedHeader.appendChild(el('div', 'section-title', 'Weekly schedule'));
    
    const copyBtn = el('button', 'btn-ghost', 'Copy Monday → all');
    copyBtn.style.padding = '6px 12px';
    copyBtn.style.fontSize = '12px';
    
    const saveSchedBtn = el('button', 'btn-primary', 'Save schedule');
    saveSchedBtn.style.padding = '8px 16px';
    saveSchedBtn.style.fontSize = '13px';
    saveSchedBtn.addEventListener('click', save);
    
    const btnContainer = el('div');
    btnContainer.style.display = 'flex';
    btnContainer.style.gap = '8px';
    btnContainer.appendChild(copyBtn);
    btnContainer.appendChild(saveSchedBtn);
    schedHeader.appendChild(btnContainer);
    
    schedCard.appendChild(schedHeader);

    const scheduleContainer = el('div', 'schedule-container');
    const days = [
      { name: 'Mon', key: 1 },
      { name: 'Tue', key: 2 },
      { name: 'Wed', key: 3 },
      { name: 'Thu', key: 4 },
      { name: 'Fri', key: 5 },
      { name: 'Sat', key: 6 },
      { name: 'Sun', key: 0 },
    ];
    
    const renderAllRows = () => {
      scheduleContainer.innerHTML = '';
      days.forEach(d => {
        const item = bk.schedule[d.key] || { closed: true, mornStart: '10:00 AM', mornEnd: '02:00 PM', eveStart: '05:00 PM', eveEnd: '08:00 PM', fee: 200 };
        bk.schedule[d.key] = item;
        
        const row = el('div', 'sched-row' + (item.closed ? ' closed' : ''));
        
        // Day toggle
        const toggle = el('div', 'sched-day-toggle' + (!item.closed ? ' active' : ''), d.name);
        toggle.addEventListener('click', () => {
          item.closed = !item.closed;
          toggle.classList.toggle('active', !item.closed);
          row.classList.toggle('closed', item.closed);
          autoSave();
        });
        row.appendChild(toggle);
        
        // Fields
        const addField = (label, key, placeholder) => {
          const field = el('div', 'sched-field');
          field.appendChild(el('label', '', label));
          const input = el('input');
          input.type = 'text';
          input.value = item[key] || '';
          input.placeholder = placeholder;
          input.addEventListener('input', e => {
            item[key] = e.target.value;
            autoSave();
          });
          field.appendChild(input);
          row.appendChild(field);
        };
        
        addField('Morn Start', 'mornStart', '10:00 AM');
        addField('Morn End', 'mornEnd', '02:00 PM');
        addField('Eve Start', 'eveStart', '05:00 PM');
        addField('Eve End', 'eveEnd', '08:00 PM');
        
        // Fee
        const feeField = el('div', 'sched-field');
        feeField.appendChild(el('label', '', 'Fee (₹)'));
        const feeInput = el('input');
        feeInput.type = 'text';
        feeInput.value = item.fee !== undefined ? item.fee : '';
        feeInput.placeholder = 'Free';
        feeInput.addEventListener('input', e => {
          const val = e.target.value.trim();
          item.fee = val === '' ? '' : (parseInt(val, 10) || 0);
          autoSave();
        });
        feeField.appendChild(feeInput);
        row.appendChild(feeField);
        
        scheduleContainer.appendChild(row);
      });
    };

    copyBtn.addEventListener('click', () => {
      const monData = bk.schedule[1] || {};
      days.forEach(d => {
        if (d.key !== 1) {
          bk.schedule[d.key] = {
            closed: !!bk.schedule[d.key].closed,
            mornStart: monData.mornStart || '10:00 AM',
            mornEnd: monData.mornEnd || '02:00 PM',
            eveStart: monData.eveStart || '05:00 PM',
            eveEnd: monData.eveEnd || '08:00 PM',
            fee: monData.fee !== undefined ? monData.fee : 200
          };
        }
      });
      autoSave();
      renderAllRows();
    });

    renderAllRows();
    schedCard.appendChild(scheduleContainer);
    p.appendChild(schedCard);

    // 2. Slot duration
    const durationCard = makeCard('Slot duration');
    const durationGrid = el('div', 'form-grid');
    
    // Duration select
    const durField = el('div', 'field-group');
    durField.appendChild(el('div', 'f-label', 'Time per appointment'));
    const durSelect = el('select', 'f-input');
    [10, 15, 20, 30, 45, 60].forEach(min => {
      const opt = el('option', '', `${min} minutes`);
      opt.value = min;
      if (bk.slotDurationMin === min) opt.selected = true;
      durSelect.appendChild(opt);
    });
    durSelect.addEventListener('change', e => {
      bk.slotDurationMin = parseInt(e.target.value, 10) || 30;
      autoSave();
    });
    durField.appendChild(durSelect);
    durationGrid.appendChild(durField);
    durationCard.appendChild(durationGrid);
    p.appendChild(durationCard);

    // 2.5 Appointments per slot
    const capCard = makeCard('Appointments per slot');
    
    const capDesc = el('div', 'f-hint');
    capDesc.style.marginBottom = '16px';
    capDesc.style.fontSize = '13px';
    capDesc.style.color = 'var(--slate-500)';
    capDesc.style.lineHeight = '1.5';
    capDesc.textContent = 'Maximum number of patients that can book the same slot through your public booking link. Bookings made from the dashboard are not restricted.';
    capCard.appendChild(capDesc);
    
    const capGrid = el('div', 'form-grid');
    const capField = el('div', 'field-group');
    capField.appendChild(el('div', 'f-label', 'Cap (1–99)'));
    const capInput = el('input', 'f-input');
    capInput.type = 'number';
    capInput.min = 1; capInput.max = 99;
    capInput.value = bk.appointmentsPerSlot || 1;
    capInput.addEventListener('input', e => {
      bk.appointmentsPerSlot = Math.max(1, Math.min(99, parseInt(e.target.value, 10) || 1));
      autoSave();
    });
    capField.appendChild(capInput);
    
    const capSaveStatus = el('div', 'f-hint');
    capSaveStatus.style.marginTop = '6px';
    capSaveStatus.style.fontSize = '11px';
    capSaveStatus.style.color = 'var(--slate-400)';
    capSaveStatus.style.fontStyle = 'italic';
    capSaveStatus.textContent = 'Saves automatically when changed.';
    capField.appendChild(capSaveStatus);
    
    capGrid.appendChild(capField);
    capCard.appendChild(capGrid);
    p.appendChild(capCard);

    // 3. Planned holidays
    const holidayCard = makeCard('Planned holidays');
    const holidayGrid = el('div', 'form-grid');
    
    const hDateGroup = el('div', 'field-group');
    hDateGroup.appendChild(el('div', 'f-label', 'Date'));
    const hDateInput = el('input', 'f-input');
    hDateInput.type = 'date';
    hDateGroup.appendChild(hDateInput);
    holidayGrid.appendChild(hDateGroup);
    
    const hReasonGroup = el('div', 'field-group');
    hReasonGroup.appendChild(el('div', 'f-label', 'Reason (optional)'));
    const hReasonInput = el('input', 'f-input');
    hReasonInput.placeholder = 'e.g. Diwali';
    hReasonGroup.appendChild(hReasonInput);
    holidayGrid.appendChild(hReasonGroup);
    
    const addHBtnGroup = el('div', 'field-group span-2');
    const addHBtn = el('button', 'btn-primary', 'Add holiday');
    addHBtn.style.alignSelf = 'flex-start';
    addHBtn.style.marginTop = '8px';
    addHBtn.style.padding = '8px 16px';
    addHBtn.style.fontSize = '13px';
    addHBtnGroup.appendChild(addHBtn);
    holidayGrid.appendChild(addHBtnGroup);
    
    holidayCard.appendChild(holidayGrid);
    
    const hListContainer = el('div', 'holiday-list');
    holidayCard.appendChild(hListContainer);
    
    const renderHolidayList = () => {
      hListContainer.innerHTML = '';
      const list = bk.holidays || [];
      if (list.length === 0) {
        hListContainer.innerHTML = '<div style="padding:14px;color:var(--slate-400);font-size:13px;text-align:center">No planned holidays configured.</div>';
        return;
      }
      
      list.forEach((h, i) => {
        const row = el('div', 'holiday-row');
        const info = el('div', 'holiday-info');
        
        let formattedDate = h.date;
        try {
          const dObj = new Date(h.date);
          if (!isNaN(dObj.getTime())) {
            const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
            formattedDate = dObj.toLocaleDateString('en-US', options);
          }
        } catch (e) {}
        
        const dateEl = el('div', 'holiday-date', formattedDate);
        const reasonEl = el('div', 'holiday-reason', h.reason || 'holiday');
        info.appendChild(dateEl);
        info.appendChild(reasonEl);
        row.appendChild(info);
        
        const rmBtn = el('button', 'btn-danger', 'Remove');
        rmBtn.style.padding = '6px 12px';
        rmBtn.style.fontSize = '12px';
        rmBtn.addEventListener('click', () => {
          list.splice(i, 1);
          autoSave();
          renderHolidayList();
        });
        row.appendChild(rmBtn);
        hListContainer.appendChild(row);
      });
    };
    
    addHBtn.addEventListener('click', () => {
      const dateVal = hDateInput.value;
      if (!dateVal) { alert('Please select a date'); return; }
      const reasonVal = hReasonInput.value.trim() || 'holiday';
      bk.holidays = bk.holidays || [];
      if (bk.holidays.some(h => h.date === dateVal)) { alert('Holiday already exists for this date.'); return; }
      bk.holidays.push({ date: dateVal, reason: reasonVal });
      autoSave();
      renderHolidayList();
      hDateInput.value = '';
      hReasonInput.value = '';
    });

    renderHolidayList();
    p.appendChild(holidayCard);

    // 4. Other booking configurations
    const miscCard = makeCard('Other settings');
    const miscGrid = el('div', 'form-grid');
    miscGrid.appendChild(numberField('Reschedule Window (hrs)', bk.rescheduleWindowHrs, 'Hours before appointment that patient can reschedule for free', v => bk.rescheduleWindowHrs = v));
    miscGrid.appendChild(textField('Referral Offer (EN)', bk.referralOffer, 'e.g. First cleaning free', v => bk.referralOffer = v));
    miscGrid.appendChild(textField('Referral Offer (HI)', bk.referralOfferHi, 'हिंदी ऑफ़र', v => bk.referralOfferHi = v));
    miscCard.appendChild(miscGrid);
    p.appendChild(miscCard);
    
    const reasonsCard = makeCard('Reasons for Visit');
    const reasons = bk.reasons || [];
    bk.reasons = reasons;
    const reasonEditor = arrayEditor('', reasons, [
      { key: 'en', label: 'English', placeholder: 'e.g. Tooth pain' },
      { key: 'hi', label: 'Hindi',   placeholder: 'दांत दर्द' },
    ], () => {}, { addLabel: 'reason' });
    reasonsCard.appendChild(reasonEditor);
    p.appendChild(reasonsCard);
  }

  // ─── 8. Reviews ───────────────────────────────────────────────────────────
  function buildReviews() {
    const p = makePanel('reviews');
    const rv = doctor.reviews || {};
    doctor.reviews = rv;
    if (!rv.items) rv.items = [];
    if (!rv.distribution) rv.distribution = [];

    const card1 = makeCard('Google Reviews Integration');
    const grid1 = el('div', 'form-grid');
    grid1.appendChild(textField('Google Place URL (Read Reviews)', rv.googlePlaceUrl, 'Direct link to Google business listing or maps search', v => rv.googlePlaceUrl = v, { span: 2 }));
    grid1.appendChild(textField('Google Write Review URL', rv.googleWriteReviewUrl || '', 'Direct link for patients to write a Google review', v => rv.googleWriteReviewUrl = v, { span: 2 }));
    card1.appendChild(grid1);
    p.appendChild(card1);

    // Review items
    const rvCard = makeCard();
    const rvEditor = arrayEditor('Patient Testimonials (Static)', rv.items, [
      { key: 'name',   label: 'Name',         placeholder: 'e.g. Priya M.' },
      { key: 'initial',label: 'Initial',       placeholder: 'P' },
      { key: 'color',  label: 'Avatar color',  placeholder: '#7c3aed' },
      { key: 'stars',  label: 'Stars',         placeholder: '5' },
      { key: 'when',   label: 'When (EN)',      placeholder: '2 weeks ago' },
      { key: 'text',   label: 'Review (EN)',    placeholder: 'Patient review text', type: 'textarea', span: 2 },
      { key: 'textHi', label: 'Review (HI)',    placeholder: 'हिंदी समीक्षा',       type: 'textarea', span: 2 },
    ], () => {}, { addLabel: 'review', cols: '1fr 1fr 1fr 1fr' });
    rvCard.appendChild(rvEditor);
    p.appendChild(rvCard);
  }

  // ─── 9. FAQ ───────────────────────────────────────────────────────────────
  function buildFAQ() {
    const p = makePanel('faq');
    const faqs = doctor.faqs || [];
    doctor.faqs = faqs;

    const card = makeCard();
    const faqEditor = arrayEditor('Frequently Asked Questions', faqs, [
      { key: 'q',   label: 'Question (EN)', placeholder: 'e.g. Do I need a referral?', type: 'textarea', span: 2 },
      { key: 'qHi', label: 'Question (HI)', placeholder: 'हिंदी प्रश्न', type: 'textarea', span: 2 },
      { key: 'a',   label: 'Answer (EN)',   placeholder: 'Answer text', type: 'textarea', span: 2 },
      { key: 'aHi', label: 'Answer (HI)',   placeholder: 'हिंदी उत्तर', type: 'textarea', span: 2 },
    ], () => {}, { addLabel: 'FAQ item', cols: '1fr 1fr' });
    card.appendChild(faqEditor);
    p.appendChild(card);
  }

  // ─── 10. Awards ───────────────────────────────────────────────────────────
  function buildAwards() {
    const p = makePanel('awards');
    const awards = clinic.awards || [];
    clinic.awards = awards;

    const card = makeCard();
    const editor = arrayEditor('Awards & Press Mentions', awards, [
      { key: 'year',   label: 'Year',       placeholder: '2024' },
      { key: 'text',   label: 'Text (EN)',  placeholder: 'Award description', type: 'textarea' },
      { key: 'textHi', label: 'Text (HI)', placeholder: 'हिंदी विवरण', type: 'textarea' },
    ], () => {}, { addLabel: 'award', cols: '1fr 1fr 1fr' });
    card.appendChild(editor);
    p.appendChild(card);
  }

  // ─── 11. Sections ─────────────────────────────────────────────────────────
  function buildSections() {
    const p = makePanel('sections');
    const card = makeCard('Page Section Visibility');
    const grid = el('div', 'section-toggle-grid');
    const sects = doctor.sections || {};
    doctor.sections = sects;

    const sectionList = [
      { key: 'trustStrip',     label: 'Trust Strip' },
      { key: 'about',          label: 'About Section' },
      { key: 'qualifications', label: 'Qualifications Timeline' },
      { key: 'services',       label: 'Services List' },
      { key: 'booking',        label: 'Online Booking Slots' },
      { key: 'reviews',        label: 'Patient Reviews' },
      { key: 'clinic',         label: 'Clinic details & Hours' },
      { key: 'awards',         label: 'Press & Awards' },
      { key: 'faq',            label: 'FAQ Accordion' },
      { key: 'chatbot',        label: 'AI Chatbot Bubble' },
      { key: 'mobileCTA',      label: 'Mobile Floating CTA' },
      { key: 'shareModal',     label: 'Share Profile Action' },
    ];

    sectionList.forEach(s => {
      const isOn = sects[s.key] !== false;
      const card2 = el('div', `section-toggle-card ${isOn ? 'on' : ''}`);
      card2.innerHTML = `<span style="font-size:13.5px;font-weight:700;color:var(--slate-800)">${s.label}</span>`;
      const sw = el('div', `toggle-switch ${isOn ? 'on' : ''}`);
      card2.appendChild(sw);
      card2.addEventListener('click', () => {
        sects[s.key] = !sects[s.key];
        const on = sects[s.key] !== false;
        card2.classList.toggle('on', on);
        sw.classList.toggle('on', on);
        autoSave();
      });
      grid.appendChild(card2);
    });

    card.appendChild(grid);
    p.appendChild(card);
  }

  // ─── 12. Brand ────────────────────────────────────────────────────────────
  function buildBrand() {
    const p = makePanel('brand');
    const card = makeCard('Brand & Design');
    const grid = el('div', 'form-grid');
    const br = clinic.brand || {};
    clinic.brand = br;

    grid.appendChild(textField('Accent Color', br.accentColor, 'Preset key: teal, indigo, navy, gold, rose', v => br.accentColor = v));
    grid.appendChild(textField('Display Font', br.displayFont, '"inter" for modern or "serif" for classic', v => br.displayFont = v));
    grid.appendChild(textField('Greeting Style', br.greetingStyle, '"namaste", "meet", or "hello"', v => br.greetingStyle = v));
    grid.appendChild(toggleField('Bilingual (Hindi) enabled', br.bilingualEnabled, v => br.bilingualEnabled = v));
    grid.appendChild(toggleField('Show floating cards in hero', br.showFloatingCards, v => br.showFloatingCards = v));
    grid.appendChild(toggleField('Show HelloHospital badge', br.showHelloHospitalBadge, v => br.showHelloHospitalBadge = v));

    card.appendChild(grid);
    p.appendChild(card);

    // Chatbot
    const chatCard = makeCard('WhatsApp Chatbot');
    const cgrid = el('div', 'form-grid');
    const cb = doctor.chatbot || {};
    doctor.chatbot = cb;
    cgrid.appendChild(toggleField('Enable chatbot bubble', cb.enabled, v => cb.enabled = v));
    cgrid.appendChild(textField('Welcome message (EN)', cb.welcome, '', v => cb.welcome = v, { span: 2, textarea: true }));
    cgrid.appendChild(textField('Welcome message (HI)', cb.welcomeHi, '', v => cb.welcomeHi = v, { span: 2, textarea: true }));
    chatCard.appendChild(cgrid);
    p.appendChild(chatCard);
  }

  // ─── 13. Export ───────────────────────────────────────────────────────────
  function buildExport() {
    const p = makePanel('export');

    const card = makeCard('Data Export & Backup');
    card.innerHTML += '<p style="font-size:13px;color:var(--slate-600);margin-bottom:18px">Export your clinic data as JSON to back it up or move to another system.</p>';
    const actions = el('div', 'export-actions');

    const dlBtn = el('button', 'btn-primary', '⬇ Download JSON');
    dlBtn.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(window.HH.data, null, 2)], { type: 'application/json' });
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement('a');
      a.href = url; a.download = 'hh-clinic-data.json';
      a.click(); URL.revokeObjectURL(url);
    });

    const copyBtn = el('button', 'btn-ghost', '📋 Copy to clipboard');
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(JSON.stringify(window.HH.data, null, 2));
      copyBtn.textContent = '✓ Copied!';
      setTimeout(() => copyBtn.textContent = '📋 Copy to clipboard', 1500);
    });

    const resetBtn = el('button', 'btn-danger', '↺ Reset to defaults');
    resetBtn.addEventListener('click', () => {
      if (confirm('This will erase all your edits and restore the default demo data. Are you sure?')) {
        window.HH.resetData();
        data = window.HH.clone(window.HH.data);
        clinic = data.clinic;
        doctor = (data.doctors || []).find(x => x.active);
        buildAllPanels();
        markSaved();
        refreshPreview();
      }
    });

    actions.appendChild(dlBtn);
    actions.appendChild(copyBtn);
    actions.appendChild(resetBtn);
    card.appendChild(actions);

    // JSON preview
    const previewTitle = el('div', 'f-label', 'Current data (JSON)');
    previewTitle.style.marginTop = '20px';
    card.appendChild(previewTitle);
    const pre = el('pre', 'json-preview', JSON.stringify(window.HH.data, null, 2));
    card.appendChild(pre);

    p.appendChild(card);
  }

  // ── Init ───────────────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initAuth();
  });

  return { save, refreshPreview, togglePreview };
})();
