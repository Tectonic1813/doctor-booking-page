// ─── HelloHospital — Clinic & Doctor Data Model ──────────────────────────────
//
// Single source of truth for the entire site. Both the public pages
// (Clinic page.html, Doctor page.html) and the Admin Panel read/write from here.
//
// One CLINIC owns N DOCTORS. Each doctor inherits clinic-level data (address,
// hours, amenities, payment methods) and overrides on a per-doctor basis if set.
//
// Persistence: localStorage("hh_clinic_data_v1"). Falls back to DEFAULT_DATA.
// Auth: admin password = "admin" + doctor.firstName (lowercased, no spaces).
//       Clinic admin     = "admin" + clinic.shortCode.

(function () {
  const STORAGE_KEY = 'hh_clinic_data_v1';

  // ─── Default seed: Sanjeevani Dental Care + Dr. Monika ─────────────────────
  const DEFAULT_DATA = {
    clinic: {
      id: 'sanjeevani-ujjain',
      name: 'Sanjeevani Dental Care & Implant Centre',
      tagline: 'A calm, modern dental practice in the heart of Ujjain.',
      taglineHi: 'उज्जैन के मध्य में एक शांत, आधुनिक दंत क्लिनिक।',
      established: 2014,
      logoUrl: '',                         // optional — falls back to HH mark
      heroImageUrl: '',                    // optional clinic hero photo
      // Address
      addressLine1: '42, Agar Road, Near Freeganj Tower',
      addressLine2: '',
      city: 'Ujjain',
      state: 'Madhya Pradesh',
      stateHi: 'मध्य प्रदेश',
      pincode: '456010',
      country: 'India',
      mapLat: 23.1793,
      mapLng: 75.7849,
      mapEmbedUrl: '',                     // optional Google Maps embed iframe src
      // Contact
      phoneReception: '+91 99999 00000',
      phoneEmergency: '+91 99999 00001',
      email: 'monika@sanjeevani-dental.in',
      whatsapp: '+91 99999 00000',
      website: 'https://hellohospital.in/clinic/sanjeevani',
      // Hours — 0 = Sunday … 6 = Saturday
      hours: [
        { day: 'Sun', dayHi: 'रवि', closed: true,  open: '',         close: '' },
        { day: 'Mon', dayHi: 'सोम', closed: false, open: '10:00 AM', close: '8:00 PM' },
        { day: 'Tue', dayHi: 'मंगल',closed: false, open: '10:00 AM', close: '8:00 PM' },
        { day: 'Wed', dayHi: 'बुध', closed: false, open: '10:00 AM', close: '8:00 PM' },
        { day: 'Thu', dayHi: 'गुरु',closed: false, open: '10:00 AM', close: '8:00 PM' },
        { day: 'Fri', dayHi: 'शुक्र',closed: false,open: '10:00 AM', close: '8:00 PM' },
        { day: 'Sat', dayHi: 'शनि', closed: false, open: '10:00 AM', close: '2:00 PM' },
      ],
      amenities: [
        { en: 'Wheelchair accessible', hi: 'व्हीलचेयर सुलभ' },
        { en: 'Free parking',          hi: 'निःशुल्क पार्किंग' },
        { en: 'Kids play corner',      hi: 'बच्चों का कोना' },
        { en: 'Air-conditioned',       hi: 'वातानुकूलित' },
      ],
      paymentMethods: ['Visa', 'Mastercard', 'UPI', 'Cash', 'EMI'],
      insurances: ['Star Health', 'HDFC Ergo', 'Niva Bupa'],
      photos: [
        { url: '', label: 'Reception',     labelHi: 'रिसेप्शन',    bg: 'linear-gradient(135deg, #cbd5e1, #94a3b8)' },
        { url: '', label: 'Treatment room',labelHi: 'उपचार कक्ष',  bg: 'linear-gradient(135deg, #a7f3d0, #6ee7b7)' },
        { url: '', label: 'Kids corner',   labelHi: 'बच्चों का कोना', bg: 'linear-gradient(135deg, #fde68a, #fbbf24)' },
        { url: '', label: 'Sterilization', labelHi: 'स्टरलाइज़ेशन', bg: 'linear-gradient(135deg, #c7d2fe, #818cf8)' },
      ],
      // Awards apply at clinic level
      awards: [
        { year: '2024', text: 'Featured in The Hindu — "Compassionate Dentistry in Tier-2 Cities"', textHi: 'द हिन्दू में फ़ीचर' },
        { year: '2023', text: 'Indian Endodontic Society — Young Practitioner Award',                textHi: 'भारतीय एंडोडॉन्टिक सोसायटी — युवा चिकित्सक पुरस्कार' },
        { year: '2022', text: 'Best Dental Clinic, Ujjain — MP Healthcare Awards',                   textHi: 'सर्वश्रेष्ठ डेंटल क्लिनिक, उज्जैन' },
      ],
      // Brand
      brand: {
        accentColor: '#0d9488',
        displayFont: 'inter',              // 'inter' | 'serif'
        greetingStyle: 'namaste',          // 'namaste' | 'meet' | 'hello'
        showFloatingCards: true,
        showHelloHospitalBadge: true,
        bilingualEnabled: true,
      },
    },

    doctors: [
      {
        // ─── Identity ──────────────────────────────────────────────────────
        id: 'monika-s-bansal',
        slug: 'monika-s-bansal',
        active: true,
        salutation: 'Dr.',
        firstName: 'Monika',
        lastName: 'S Bansal',
        qualifications: 'BDS, MDS',
        specialty: 'Dentist',
        specialtyHi: 'दंत चिकित्सक',
        subSpecialty: 'Cosmetic & Restorative Dentistry',
        subSpecialtyHi: 'कॉस्मेटिक एवं पुनर्स्थापना',
        photoUrl: 'assets/dr-monika.jpg',
        languagesSpoken: [
          { en: 'Hindi',   hi: 'हिंदी' },
          { en: 'English', hi: 'अंग्रेज़ी' },
          { en: 'Marwari', hi: 'मारवाड़ी' },
        ],
        councilRegistration: 'MP Dental Council #DC-12048',
        practiceSince: 2014,
        patientsTreated: 8400,
        googleRating: 4.9,
        googleReviewCount: 612,
        avgWaitTime: '< 5m',
        acceptingPatients: true,
        // ─── Hero copy ─────────────────────────────────────────────────────
        hero: {
          tagline: 'Twelve years of gentle, precise dentistry. From routine cleanings to full smile design — every visit is planned around your comfort.',
          taglineHi: 'बारह वर्षों की कोमल, सटीक दंत चिकित्सा। नियमित सफ़ाई से लेकर पूर्ण स्माइल डिज़ाइन तक — हर मुलाक़ात आपके आराम के लिए।',
          testimonialQuote: 'She made my daughter actually look forward to her dental visits.',
          testimonialQuoteHi: 'उन्होंने मेरी बेटी को दंत चिकित्सक के पास जाने के लिए उत्साहित कर दिया।',
          testimonialAuthor: '— Priya M., Google review',
        },
        // ─── About ─────────────────────────────────────────────────────────
        about: {
          headline: 'Dentistry that respects',
          headlineHl: 'your time, fears, and budget.',
          headlineHi: 'दंत चिकित्सा जो आपके',
          headlineHlHi: 'समय और बजट का सम्मान करे।',
          body: 'I trained at Government Dental College Indore and spent three years on the surgical team at Sanjeevani before starting my own practice. My approach is simple — explain everything, never rush a procedure, and treat each mouth like it belongs to my own family.',
          bodyHi: 'मैंने सरकारी डेंटल कॉलेज इंदौर से प्रशिक्षण लिया और संजीवनी में तीन साल सर्जिकल टीम में काम किया। मेरा तरीक़ा सरल है — हर बात समझाना, कोई जल्दबाज़ी नहीं, और हर मरीज़ को अपने परिवार जैसा मानना।',
          pullQuote: 'The chair is mine. The mouth is yours. The plan is ours — we agree before we start.',
          pullQuoteHi: 'कुर्सी मेरी है। मुँह आपका है। और इलाज की योजना हमारी — हम शुरू करने से पहले सहमत होते हैं।',
          philosophy: 'Prevention over treatment. Always.',
          philosophyHi: 'इलाज से पहले रोकथाम।',
        },
        // ─── Qualifications Section Header ─────────────────────────────────
        qualificationsSection: {
          eyebrow: 'Qualifications',
          eyebrowHi: 'योग्यता',
          title: "Trained at India's",
          titleHl: 'finest institutions.',
          titleHi: 'भारत के',
          titleHlHi: 'श्रेष्ठ संस्थानों में।'
        },
        // ─── Qualifications timeline ───────────────────────────────────────
        education: [
          { years: '2008–2013', title: 'BDS · Bachelor of Dental Surgery',  org: 'Government Dental College, Indore',     detail: 'Gold medal · Operative Dentistry' },
          { years: '2013–2014', title: 'Junior Resident',                   org: 'AIIMS Bhopal · Oral & Maxillofacial',   detail: 'Trauma rotation' },
          { years: '2014–2017', title: 'MDS · Conservative & Endodontics',  org: 'D.Y. Patil Dental School, Pune',         detail: 'Thesis: Minimally invasive RCT in pediatric molars' },
          { years: '2017–2020', title: 'Senior Surgeon',                    org: 'Sanjeevani Dental Care, Ujjain',         detail: 'Led full-mouth rehabilitation cases' },
          { years: '2020–now',  title: 'Principal Dentist & Co-founder',    org: 'Sanjeevani Dental Care & Implant Centre',detail: 'Independent practice · 8,400+ patients' },
        ],
        memberships: [
          'Indian Dental Association (Life Member)',
          'Indian Endodontic Society',
          'MP Dental Council #DC-12048',
        ],
        // ─── Services ──────────────────────────────────────────────────────
        services: [
          { icon: 'Sparkles',    name: 'Smile design',           nameHi: 'स्माइल डिज़ाइन',   description: 'Veneers, whitening, bonding — planned with digital previews.', descriptionHi: 'विनियर, व्हाइटनिंग, बॉन्डिंग।', priceFrom: '₹15,000+', span: 2 },
          { icon: 'Activity',    name: 'Root canal therapy',     nameHi: 'रूट कैनाल',        description: 'Single-sitting RCT with rotary endo. Painless protocol.',     descriptionHi: 'एक बैठक में दर्द रहित।',     priceFrom: '₹4,500+' },
          { icon: 'Smile',       name: 'Pediatric care',         nameHi: 'बच्चों की देखभाल', description: 'Calm, child-friendly visits with parent in the room.',         descriptionHi: 'बच्चों के अनुकूल विज़िट।',   priceFrom: '₹800+' },
          { icon: 'Stethoscope', name: 'Implants & full-mouth',  nameHi: 'इम्प्लांट',        description: 'Single tooth or full-arch with 3D-planned placement.',          descriptionHi: '3D योजना के साथ।',           priceFrom: '₹35,000+' },
          { icon: 'Heart',       name: 'Cleaning & prevention',  nameHi: 'सफ़ाई और रोकथाम',  description: 'Ultrasonic scaling, fluoride, sealants. 30 minutes.',           descriptionHi: '30 मिनट में पूरी।',          priceFrom: '₹1,200' },
          { icon: 'Shield',      name: 'Gum treatment',          nameHi: 'मसूड़ों का इलाज',  description: 'Laser-assisted therapy for bleeding gums and pockets.',          descriptionHi: 'लेज़र थेरेपी।',              priceFrom: '₹6,000+' },
          { icon: 'Award',       name: 'Orthodontics & aligners',nameHi: 'ऑर्थोडोंटिक्स',    description: 'Traditional braces and clear aligners for adults & teens.',      descriptionHi: 'ब्रेसेज़ और अलाइनर।',         priceFrom: '₹45,000+', span: 2 },
        ],
        // ─── Booking ───────────────────────────────────────────────────────
        booking: {
          consultationFee: 500,
          slotDurationMin: 30,
          appointmentsPerSlot: 1,
          schedule: {
            0: { closed: true,  mornStart: '10:00 AM', mornEnd: '02:00 PM', eveStart: '05:00 PM', eveEnd: '08:00 PM', fee: 200 },
            1: { closed: false, mornStart: '10:00 AM', mornEnd: '02:00 PM', eveStart: '05:00 PM', eveEnd: '08:00 PM', fee: 200 },
            2: { closed: false, mornStart: '10:00 AM', mornEnd: '02:00 PM', eveStart: '05:00 PM', eveEnd: '08:00 PM', fee: 200 },
            3: { closed: false, mornStart: '10:00 AM', mornEnd: '02:00 PM', eveStart: '05:00 PM', eveEnd: '08:00 PM', fee: 200 },
            4: { closed: false, mornStart: '10:00 AM', mornEnd: '02:00 PM', eveStart: '05:00 PM', eveEnd: '08:00 PM', fee: 200 },
            5: { closed: false, mornStart: '10:00 AM', mornEnd: '02:00 PM', eveStart: '05:00 PM', eveEnd: '08:00 PM', fee: 200 },
            6: { closed: false, mornStart: '10:00 AM', mornEnd: '02:00 PM', eveStart: '',          eveEnd: '',          fee: 200 },
          },
          holidays: [
            { date: '2026-05-28', reason: 'holiday' }
          ],
          // Sample "busy" slots per weekday — in production these come from the calendar
          busy: {
            0: [], 1: ['11:00 AM','12:30 PM','5:30 PM'], 2: ['10:00 AM','10:30 AM','6:00 PM','6:30 PM'],
            3: ['1:30 PM','7:00 PM','7:30 PM'], 4: [], 5: ['10:00 AM','12:00 PM','5:00 PM','5:30 PM'],
            6: [],
          },
          reasons: [
            { en: 'General consultation', hi: 'सामान्य परामर्श' },
            { en: 'Cleaning',             hi: 'सफ़ाई' },
            { en: 'Tooth pain',           hi: 'दांत दर्द' },
            { en: 'Cosmetic',             hi: 'कॉस्मेटिक' },
            { en: 'Pediatric',            hi: 'बच्चों के लिए' },
            { en: 'Follow-up',            hi: 'फ़ॉलोअप' },
          ],
          rescheduleWindowHrs: 2,
          referralOffer: 'Patients who book via referral get their first cleaning free.',
          referralOfferHi: 'रेफ़रल से पहली सफ़ाई मुफ़्त।',
        },
        // ─── Reviews ───────────────────────────────────────────────────────
        reviews: {
          source: 'manual',         // 'manual' | 'google'
          googlePlaceUrl: 'https://www.google.com/maps',
          googleWriteReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJJ0Rwo2p0YzkR9u-7rICAdD4',
          distribution: [
            { stars: 5, percent: 92 },
            { stars: 4, percent: 6 },
            { stars: 3, percent: 1 },
            { stars: 2, percent: 0.5 },
            { stars: 1, percent: 0.5 },
          ],
          items: [
            { name: 'Priya M.',   initial: 'P', color: '#7c3aed', stars: 5, when: '2 weeks ago',  whenHi: '2 हफ़्ते पहले',  text: 'She made my 7-year-old actually look forward to her dental visits. The clinic has a play area, and Dr. Monika explained every step before doing it. Worth the drive from Indore.',                                                                                                                                                                                              textHi: 'मेरी 7 साल की बेटी अब डेंटिस्ट के पास जाने को तैयार रहती है। डॉ. मोनिका हर कदम पहले समझाती हैं।' },
            { name: 'Rohan S.',   initial: 'R', color: '#0891b2', stars: 5, when: '1 month ago',  whenHi: '1 महीना पहले',   text: 'Got an RCT done in a single sitting. Felt zero pain, and the cost was exactly what they quoted on WhatsApp before I arrived. Very rare in healthcare these days.',                                                                                                                                                                                                                  textHi: 'एक ही बैठक में RCT। कोई दर्द नहीं और कीमत वही जो व्हाट्सऐप पर बताई गई थी।' },
            { name: 'Anjali K.',  initial: 'A', color: '#db2777', stars: 5, when: '3 weeks ago',  whenHi: '3 हफ़्ते पहले',  text: 'I had been avoiding dentists for 8 years out of fear. Dr. Monika spent 20 minutes just talking through my anxiety before any examination. Got my full cleaning done the same day.',                                                                                                                                                                                                  textHi: '8 साल से डेंटिस्ट से डरती थी। डॉ. मोनिका ने पहले 20 मिनट सिर्फ़ बात की।' },
            { name: 'Vikram P.',  initial: 'V', color: '#16a34a', stars: 5, when: '2 months ago', whenHi: '2 महीने पहले',   text: 'Got two implants done over 6 months. Every follow-up was reminded automatically. Aftercare was thorough. Clinic feels premium without trying to upsell.',                                                                                                                                                                                                                          textHi: '6 महीने में दो इम्प्लांट। हर फ़ॉलोअप का रिमाइंडर अपने आप। बिना ज़बरदस्ती।' },
          ],
        },
        // ─── FAQ ───────────────────────────────────────────────────────────
        faqs: [
          { q: 'Do I need a referral?',        qHi: 'क्या रेफ़रल की ज़रूरत है?',  a: 'No. Walk-ins and online bookings are equally welcome. Bring any previous X-rays or reports if available — Dr. Monika reviews them before the consultation.', aHi: 'नहीं। ऑनलाइन बुकिंग और वॉक-इन दोनों स्वीकार हैं। पुरानी रिपोर्ट साथ लाएँ।' },
          { q: 'How are charges quoted?',      qHi: 'फ़ीस कैसे तय होती है?',     a: 'After the initial consultation (₹500), you receive a written treatment plan with line-item costs on WhatsApp. Nothing starts until you approve.',           aHi: 'पहले परामर्श (₹500) के बाद, व्हाट्सऐप पर लिखित योजना। आपकी मंज़ूरी के बिना कुछ नहीं।' },
          { q: 'Is my data and photos safe?', qHi: 'क्या मेरा डेटा सुरक्षित है?',a: 'Yes. All records are stored on encrypted Indian servers under the DPDP Act. HelloHospital acts as a Data Processor and never uses your information for marketing.', aHi: 'हाँ। DPDP अधिनियम के तहत भारतीय सर्वरों पर। HelloHospital सिर्फ़ डेटा प्रोसेसर है।' },
          { q: 'Can I cancel or reschedule?', qHi: 'क्या मैं रद्द या बदल सकता हूँ?', a: 'Free reschedule up to 2 hours before the appointment. Less than 2 hours, a courtesy notice on WhatsApp is enough — no cancellation fee on your first visit.', aHi: '2 घंटे पहले तक मुफ़्त बदलाव। पहली विज़िट पर कोई रद्दीकरण शुल्क नहीं।' },
          { q: 'Are children welcome?',       qHi: 'क्या बच्चे आ सकते हैं?',     a: 'Absolutely. There is a separate pediatric chair, a play corner, and Dr. Monika has specific pediatric training. Parents are encouraged to stay in the room.', aHi: 'बिल्कुल। अलग बाल चिकित्सा कुर्सी, खेल कोना, और माता-पिता कमरे में रह सकते हैं।' },
          { q: 'What hygiene protocol do you follow?', qHi: 'स्वच्छता प्रोटोकॉल क्या है?', a: 'All instruments are autoclaved between patients. Single-use disposables for needles and suction tips. Sterilization logs are available on request.', aHi: 'सभी उपकरण ऑटोक्लेव। एकल-उपयोग सामग्री। रिकॉर्ड माँगने पर उपलब्ध।' },
        ],
        // ─── Chatbot ───────────────────────────────────────────────────────
        chatbot: {
          enabled: true,
          welcome: "Hi! I'm the booking assistant for Dr. Monika's clinic. I'll do a quick triage and then hand you over to her on WhatsApp.",
          welcomeHi: 'नमस्ते! मैं डॉ. मोनिका की क्लिनिक की बुकिंग सहायक हूँ। एक छोटी जाँच के बाद आपको व्हाट्सऐप पर भेज देती हूँ।',
          intents: [
            { label: 'Tooth pain',      labelHi: 'दांत दर्द',        followUp: 'Sorry to hear. How long has it been hurting?',         followUpHi: 'क्षमा करें। कितने समय से दर्द है?' },
            { label: 'Want a cleaning', labelHi: 'सफ़ाई चाहिए',       followUp: 'Great. Is this your first time at Sanjeevani?',       followUpHi: 'बहुत बढ़िया। क्या यह आपकी पहली विज़िट है?' },
            { label: 'Cost question',   labelHi: 'लागत के बारे में',  followUp: 'Of course. Which treatment do you have in mind?',     followUpHi: 'ज़रूर। किस इलाज के बारे में?' },
            { label: 'For my child',    labelHi: 'बच्चे के लिए',      followUp: 'Wonderful. How old is your little one?',              followUpHi: 'अद्भुत। बच्चा कितने साल का है?' },
            { label: 'Emergency',       labelHi: 'आपातकाल',          followUp: "I'm flagging this as urgent. What happened?",         followUpHi: 'इसे आपातकालीन मान रही हूँ। क्या हुआ?' },
          ],
        },
        // ─── Section visibility (master toggles) ───────────────────────────
        sections: {
          about:           true,
          qualifications:  true,
          services:        true,
          booking:         true,
          reviews:         true,
          clinic:          true,
          awards:          true,
          faq:             true,
          chatbot:         true,
          mobileCTA:       true,
          shareModal:      true,
        },
      },

      // ─── Empty stub for "add another doctor" demo ──────────────────────────
      {
        id: 'add-yourself',
        slug: 'add-yourself',
        active: false,
        salutation: 'Dr.',
        firstName: '',
        lastName: '',
        qualifications: '',
        specialty: '',
        photoUrl: '',
        hero: {}, about: {}, education: [], memberships: [], services: [],
        booking: { schedule: {}, busy: {}, reasons: [] }, reviews: { items: [], distribution: [] },
        faqs: [], chatbot: { enabled: false, intents: [] }, languagesSpoken: [],
        sections: {},
      },
    ],
  };

  // ─── Storage helpers ────────────────────────────────────────────────────────
  function migrate(data) {
    if (data && Array.isArray(data.doctors)) {
      data.doctors.forEach(d => {
        if (Array.isArray(d.qualifications)) {
          d.education = d.qualifications;
          d.qualifications = d.id === 'monika-s-bansal' ? 'BDS, MDS' : '';
        }
        if (d.booking) {
          d.booking.holidays = d.booking.holidays || [{ date: '2026-05-28', reason: 'holiday' }];
          d.booking.appointmentsPerSlot = d.booking.appointmentsPerSlot || 1;
          if (d.booking.schedule) {
            Object.keys(d.booking.schedule).forEach(day => {
              const item = d.booking.schedule[day];
              if (item && !item.mornStart) {
                d.booking.schedule[day] = {
                  closed: !!item.closed,
                  mornStart: '10:00 AM',
                  mornEnd: '02:00 PM',
                  eveStart: day === '6' ? '' : '05:00 PM',
                  eveEnd: day === '6' ? '' : '08:00 PM',
                  fee: d.booking.consultationFee || 200
                };
              }
            });
          }
        }
      });
    }
    return data;
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return migrate(clone(DEFAULT_DATA));
      const parsed = JSON.parse(raw);
      const merged = deepMerge(clone(DEFAULT_DATA), parsed);
      return migrate(merged);
    } catch (e) {
      console.warn('[HH] Failed to load saved data, using defaults:', e);
      return migrate(clone(DEFAULT_DATA));
    }
  }

  function syncWithServer() {
    fetch('/api/data')
      .then(response => {
        if (!response.ok) throw new Error('Server returned error status');
        return response.json();
      })
      .then(serverData => {
        if (serverData && serverData.clinic && serverData.doctors) {
          const migrated = migrate(serverData);
          HH.data = migrated;
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
          } catch (e) {}
          window.dispatchEvent(new CustomEvent('hh:data-changed', { detail: migrated }));
          console.log('[HH] Successfully synchronized data with server.');
        }
      })
      .catch(err => {
        console.log('[HH] Server sync not active, running in local storage fallback mode.');
      });
  }

  function saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      window.dispatchEvent(new CustomEvent('hh:data-changed', { detail: data }));
    } catch (e) {
      console.warn('[HH] Failed to save data locally:', e);
    }

    // Persist to server disk
    fetch('/api/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(response => {
        if (!response.ok) throw new Error('Server write failed');
        return response.json();
      })
      .then(res => {
        console.log('[HH] Successfully persisted data to server disk.');
      })
      .catch(err => {
        console.warn('[HH] Failed to save data to server:', err.message);
      });
  }

  function resetData() {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('hh:data-changed', { detail: clone(DEFAULT_DATA) }));
  }

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function deepMerge(target, src) {
    if (!src || typeof src !== 'object') return target;
    if (Array.isArray(src)) return src.slice();          // arrays: replace wholesale (user-curated)
    Object.keys(src).forEach(k => {
      if (src[k] && typeof src[k] === 'object' && !Array.isArray(src[k]) && target[k] && typeof target[k] === 'object') {
        target[k] = deepMerge(target[k], src[k]);
      } else if (src[k] !== undefined) {
        target[k] = src[k];
      }
    });
    return target;
  }

  // ─── Public selectors ───────────────────────────────────────────────────────
  function getDoctorBySlug(slug, data) {
    const d = data || HH.data;
    return (d.doctors || []).find(x => x.slug === slug && x.active);
  }

  function getActiveDoctors(data) {
    const d = data || HH.data;
    return (d.doctors || []).filter(x => x.active);
  }

  function getDoctorFromUrl(data) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('doc') || params.get('doctor');
    if (slug) {
      const found = getDoctorBySlug(slug, data);
      if (found) return found;
    }
    // Default: first active doctor
    return getActiveDoctors(data)[0] || null;
  }

  // ─── Auth ───────────────────────────────────────────────────────────────────
  function checkPassword(input, scope) {
    // scope = { kind: 'clinic' } or { kind: 'doctor', firstName: 'Monika' }
    if (!input) return false;
    const norm = String(input).toLowerCase().trim();
    if (scope.kind === 'clinic') {
      const clinicName = HH.data.clinic.name || '';
      const firstWord = clinicName.split(' ')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
      return norm === ('admin' + firstWord);
    }
    if (scope.kind === 'doctor') {
      return norm === ('admin' + String(scope.firstName || '').toLowerCase().replace(/\s+/g, ''));
    }
    return false;
  }

  // ─── Translation helper ─────────────────────────────────────────────────────
  function pickLang(obj, lang, enKey, hiKey) {
    if (!obj) return '';
    if (lang === 'hi') return obj[hiKey] || obj[enKey] || '';
    return obj[enKey] || '';
  }

  // Time Slot Generation Utilities
  function timeToMins(timeStr) {
    if (!timeStr) return null;
    const parts = timeStr.trim().match(/^(\d+):(\d+)\s*(AM|PM)$/i);
    if (!parts) return null;
    let hrs = parseInt(parts[1], 10);
    const mins = parseInt(parts[2], 10);
    const ampm = parts[3].toUpperCase();
    if (ampm === 'PM' && hrs < 12) hrs += 12;
    if (ampm === 'AM' && hrs === 12) hrs = 0;
    return hrs * 60 + mins;
  }

  function minsToTime(mins) {
    let hrs = Math.floor(mins / 60);
    const m = mins % 60;
    const ampm = hrs >= 12 ? 'PM' : 'AM';
    if (hrs > 12) hrs -= 12;
    if (hrs === 0) hrs = 12;
    const padM = String(m).padStart(2, '0');
    return `${hrs}:${padM} ${ampm}`;
  }

  function generateSlots(mornStart, mornEnd, eveStart, eveEnd, durationMin) {
    const slots = [];
    const dur = parseInt(durationMin, 10) || 30;

    // Morning
    const mStart = timeToMins(mornStart);
    const mEnd = timeToMins(mornEnd);
    if (mStart !== null && mEnd !== null && mStart < mEnd) {
      for (let t = mStart; t < mEnd; t += dur) {
        slots.push(minsToTime(t));
      }
    }

    // Evening
    const eStart = timeToMins(eveStart);
    const eEnd = timeToMins(eveEnd);
    if (eStart !== null && eEnd !== null && eStart < eEnd) {
      for (let t = eStart; t < eEnd; t += dur) {
        slots.push(minsToTime(t));
      }
    }

    return slots;
  }

  // ─── Content presence helpers (for graceful degradation) ────────────────────
  const has = {
    str:   v => typeof v === 'string' && v.trim().length > 0,
    arr:   v => Array.isArray(v) && v.length > 0,
    num:   v => typeof v === 'number' && !isNaN(v),
    obj:   v => v && typeof v === 'object' && Object.keys(v).length > 0,
    any:   (...args) => args.some(Boolean),
    all:   (...args) => args.every(Boolean),
  };

  // ─── Expose ─────────────────────────────────────────────────────────────────
  const HH = window.HH = {
    DEFAULT_DATA,
    STORAGE_KEY,
    data: loadData(),
    loadData, saveData, resetData,
    getDoctorBySlug, getActiveDoctors, getDoctorFromUrl,
    checkPassword, pickLang, has, clone,
    generateSlots, timeToMins, minsToTime,
  };

  // Reload data when storage changes from another tab (admin preview)
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      HH.data = loadData();
      window.dispatchEvent(new CustomEvent('hh:data-changed', { detail: HH.data }));
    }
  });

  // Start background sync with server
  syncWithServer();
})();
