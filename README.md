# HelloHospital — Doctor Booking Page

A world-class, bilingual (English + Hindi) doctor appointment booking site for clinics on the **HelloHospital** platform.

Built for **Sanjeevani Dental Care & Implant Centre, Ujjain** — featuring **Dr. Monika S Bansal** (BDS, MDS).

---

## 🚀 Live Pages

| Page | URL |
|---|---|
| 🩺 Doctor Booking Page | `http://localhost:8090/` |
| ⚙️ Admin Panel | `http://localhost:8090/admin/` |
| 📡 API — Data | `http://localhost:8090/api/data` |

---

## 🏗️ Project Structure

```
.
├── Dr. Monika - Booking site.html   # Main public booking page (entry point)
├── server.js                        # Node.js HTTP server (port 8090)
├── data.js                          # Client-side data model (window.HH)
├── hh-clinic-data.json              # Single source of truth — clinic + doctor data
├── bundle.js                        # Pre-compiled React bundle (from JSX sources)
├── styles.css                       # Global CSS design system
│
├── admin/                           # Admin panel
│   ├── index.html
│   ├── admin.js
│   └── admin.css
│
├── assets/                          # Static assets (doctor photos, etc.)
│   └── dr-monika.jpg
│
├── lib/                             # Local React libraries (no CDN dependency)
│   ├── react.development.js
│   ├── react-dom.development.js
│   └── babel.min.js
│
├── Dockerfile                       # Docker container config
├── docker-compose.yml               # Docker Compose setup
├── build.js                         # JSX → bundle.js compiler script
├── package.json                     # Dev dependencies (Babel)
│
└── JSX Source Files (compile → bundle.js)
    ├── icons.jsx        # SVG icon components
    ├── hero-nav.jsx     # Hero section + Top navigation
    ├── booking.jsx      # Appointment booking widget
    ├── sections.jsx     # All content sections (About, Services, Reviews, FAQ...)
    ├── floats.jsx       # Floating widgets (Chatbot, WhatsApp CTA)
    ├── tweaks-panel.jsx # Design tweaks overlay
    └── app.jsx          # Root React App component
```

---

## ⚡ Quick Start

### Option 1 — Docker (Recommended)

```bash
docker compose up --build -d
```

Then open:
- **Booking Page:** http://localhost:8090/
- **Admin Panel:** http://localhost:8090/admin/

### Option 2 — Local Node.js

```bash
node server.js
```

Requires Node.js 18+.

---

## 🛠️ Development

### Edit content data
Edit `hh-clinic-data.json` directly, or use the **Admin Panel** at `/admin/` (password: `adminmonika`).

### Edit UI (JSX source files)
After editing any `.jsx` file, rebuild the bundle:

```bash
# Install build deps first (one-time)
npm install

# Rebuild bundle.js
node build.js
```

The Docker volume mount (`.:/app`) means changes are reflected immediately — no container restart needed.

---

## 🔐 Admin Login

The admin password follows the pattern: `admin` + doctor's first name (lowercase).

- **Dr. Monika** → password is `adminmonika`
- **Clinic admin** → password is `adminsanjeevani`

---

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 (in-browser, pre-compiled bundle) |
| Styling | Vanilla CSS with CSS custom properties |
| Data | JSON flat file (`hh-clinic-data.json`) |
| Server | Node.js (zero dependencies, built-in `http`) |
| Container | Docker + Docker Compose |
| Build | Babel (JSX → plain JS) |

---

## 🌐 Features

- ✅ Bilingual UI — English / Hindi toggle
- ✅ Doctor profile with photo, qualifications, services
- ✅ Real-time appointment slot picker
- ✅ Google Reviews integration
- ✅ WhatsApp chatbot widget
- ✅ Mobile-responsive with floating CTA
- ✅ Admin panel with live preview
- ✅ DPDP Act compliant data handling
- ✅ Zero external CDN dependencies
- ✅ Docker-ready for production deployment

---

## 🏥 Powered by HelloHospital

> HelloHospital is India's trusted platform connecting patients with verified doctors and clinics.
> [hellohospital.in](https://hellohospital.in)
