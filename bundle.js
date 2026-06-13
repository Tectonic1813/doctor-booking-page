/* Auto-generated bundle — do not edit directly. Run: node build.js */
"use strict";


/* ═══ icons.jsx ═══ */
(function(){
// Inline SVG icon components — Lucide style
const Icon = ({
  children,
  size = 20,
  stroke = 2,
  color = 'currentColor',
  className = '',
  style = {}
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: color,
  strokeWidth: stroke,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: className,
  style: {
    flexShrink: 0,
    ...style
  }
}, children);
const I = {
  Calendar: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "4",
    width: "18",
    height: "18",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 2v4M8 2v4M3 10h18"
  })),
  Clock: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "12 6 12 12 16 14"
  })),
  MapPin: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "3"
  })),
  Phone: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
  })),
  Star: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polygon", {
    points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
  })),
  Shield: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
  })),
  Check: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polyline", {
    points: "20 6 9 17 4 12"
  })),
  CheckCircle: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "22 4 12 14.01 9 11.01"
  })),
  ChevronRight: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polyline", {
    points: "9 18 15 12 9 6"
  })),
  ChevronLeft: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polyline", {
    points: "15 18 9 12 15 6"
  })),
  ChevronDown: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polyline", {
    points: "6 9 12 15 18 9"
  })),
  ArrowRight: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "12",
    x2: "19",
    y2: "12"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "12 5 19 12 12 19"
  })),
  X: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
  })),
  MessageCircle: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
  })),
  Send: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("line", {
    x1: "22",
    y1: "2",
    x2: "11",
    y2: "13"
  }), /*#__PURE__*/React.createElement("polygon", {
    points: "22 2 15 22 11 13 2 9 22 2"
  })),
  Award: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "8",
    r: "7"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "8.21 13.89 7 23 12 20 17 23 15.79 13.88"
  })),
  GraduationCap: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M22 10v6M2 10l10-5 10 5-10 5z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"
  })),
  Stethoscope: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 15a6 6 0 0 0 12 0v-3"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "20",
    cy: "10",
    r: "2"
  })),
  Heart: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
  })),
  Sparkles: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"
  })),
  Languages: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"
  })),
  Share: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "5",
    r: "3"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "12",
    r: "3"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "19",
    r: "3"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8.59",
    y1: "13.51",
    x2: "15.42",
    y2: "17.49"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "15.41",
    y1: "6.51",
    x2: "8.59",
    y2: "10.49"
  })),
  QrCode: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "7",
    height: "7"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "3",
    width: "7",
    height: "7"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "14",
    width: "7",
    height: "7"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "14",
    y1: "14",
    x2: "14",
    y2: "17"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "14",
    y1: "20",
    x2: "17",
    y2: "20"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "17",
    y1: "14",
    x2: "20",
    y2: "14"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "20",
    y1: "17",
    x2: "20",
    y2: "20"
  })),
  Users: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "7",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
  })),
  Globe: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "2",
    y1: "12",
    x2: "22",
    y2: "12"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
  })),
  CreditCard: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
    x: "1",
    y: "4",
    width: "22",
    height: "16",
    rx: "2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "1",
    y1: "10",
    x2: "23",
    y2: "10"
  })),
  AlertCircle: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "8",
    x2: "12",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "16",
    x2: "12.01",
    y2: "16"
  })),
  Camera: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "13",
    r: "4"
  })),
  Building: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "2",
    width: "16",
    height: "20",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"
  })),
  Activity: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polyline", {
    points: "22 12 18 12 15 21 9 3 6 12 2 12"
  })),
  Smile: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"
  })),
  Mail: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "22,6 12,13 2,6"
  })),
  Verified: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M12 1l3 2.6 3.9-.3.3 3.9L21.6 9 19 12l2.6 3-3.4 2-1 3.7-3.6-1-2.6 2.9-2.6-2.9-3.6 1-1-3.7L2 15l2.6-3L2 9l2.4-1.8.3-3.9L8.6 3.6 12 1z"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "9 12 11 14 15 10"
  })),
  Briefcase: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "7",
    width: "20",
    height: "14",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"
  })),
  Zap: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("polygon", {
    points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2"
  })),
  Quote: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M3 21c0-4 1-7 5-9V8H4V3h6v9c0 5-3 8-7 9zM14 21c0-4 1-7 5-9V8h-4V3h6v9c0 5-3 8-7 9z"
  })),
  Gift: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "8",
    width: "18",
    height: "4",
    rx: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8V22"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7.5 8a2.5 2.5 0 0 1 0-5C9.3 3 11 5 12 8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16.5 8a2.5 2.5 0 0 0 0-5C14.7 3 13 5 12 8"
  })),
  Edit: p => /*#__PURE__*/React.createElement(Icon, p, /*#__PURE__*/React.createElement("path", {
    d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
  }))
};
window.I = I;
})();

/* ═══ tweaks-panel.jsx ═══ */
(function(){
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})();

/* ═══ hero-nav.jsx ═══ */
(function(){
// ─── Hero + Nav — HelloHospital Light Mode ───────────────────────────────────
// Reads from window.HH.data (data.js). All strings data-driven.
// Hero: white bg + subtle teal dot-grid + radial glows (no dark bg).

const {
  useState,
  useEffect,
  useRef,
  useMemo
} = React;

// ─── Scroll-reveal hook ──────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, {
      threshold: 0.10
    });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ─── Translation helper ──────────────────────────────────────────────────────
function T(en, hi, lang) {
  return lang === 'hi' ? hi || en : en;
}

// ─── HH Logomark ─────────────────────────────────────────────────────────────
function HHMark({
  size = 28
}) {
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 100",
    width: size,
    height: size
  }, /*#__PURE__*/React.createElement("rect", {
    x: "24",
    y: "20",
    width: "12",
    height: "60",
    rx: "3",
    fill: "#0f172a"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M36 44H64V54H36V44Z",
    fill: "#0d9488"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M50 44L56 36H64V44H50Z",
    fill: "#0d9488"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "64",
    y: "20",
    width: "12",
    height: "60",
    rx: "3",
    fill: "#0d9488"
  }));
}

// ─── Top Nav ──────────────────────────────────────────────────────────────────
function TopNav({
  lang,
  setLang,
  t,
  onShare,
  doctor,
  clinic
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  const name = `${doctor?.salutation || 'Dr.'} ${doctor?.firstName || ''} ${doctor?.lastName || ''}`.trim();
  const sub = [doctor?.specialty, doctor?.qualifications].filter(Boolean).join(' · ');
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 60,
      background: scrolled ? 'rgba(255,255,255,0.94)' : 'rgba(255,255,255,0.88)',
      backdropFilter: 'blur(16px) saturate(140%)',
      WebkitBackdropFilter: 'blur(16px) saturate(140%)',
      borderBottom: '1px solid var(--slate-100)',
      transition: 'box-shadow 0.3s',
      boxShadow: scrolled ? '0 4px 20px -4px rgba(15,23,42,0.10)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 'var(--header-h, 70px)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, doctor?.photoUrl ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: 'var(--avatar-size, 40px)',
      height: 'var(--avatar-size, 40px)',
      borderRadius: 12,
      overflow: 'hidden',
      border: '2px solid var(--slate-100)',
      boxShadow: '0 4px 14px rgba(15,23,42,0.10)',
      background: `var(--teal-light) url(${doctor.photoUrl}) center 25% / cover`,
      flexShrink: 0
    }
  }) : /*#__PURE__*/React.createElement("div", {
    className: "avatar-init",
    style: {
      width: 'var(--avatar-size, 40px)',
      height: 'var(--avatar-size, 40px)',
      borderRadius: 12,
      fontSize: 16
    }
  }, doctor?.firstName?.[0] || 'D'), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.15
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 900,
      fontSize: 15,
      letterSpacing: '-0.02em',
      color: 'var(--slate-900)'
    }
  }, name || 'Doctor'), sub && /*#__PURE__*/React.createElement("div", {
    className: "hide-mobile",
    style: {
      fontSize: 11,
      fontWeight: 600,
      marginTop: 2,
      color: 'var(--slate-500)'
    }
  }, sub))), /*#__PURE__*/React.createElement("div", {
    className: "hide-mobile pill-nav",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 2
    }
  }, [{
    l: t('About', 'परिचय'),
    h: '#about'
  }, {
    l: t('Services', 'सेवाएं'),
    h: '#services'
  }, {
    l: t('Reviews', 'समीक्षा'),
    h: '#reviews'
  }, {
    l: t('Clinic', 'क्लिनिक'),
    h: '#clinic'
  }, {
    l: 'FAQ',
    h: '#faq'
  }].map(n => /*#__PURE__*/React.createElement("a", {
    key: n.h,
    href: n.h,
    style: {
      color: 'var(--slate-700)'
    }
  }, n.l))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      padding: 3,
      borderRadius: 999,
      background: 'var(--slate-100)',
      border: '1px solid var(--slate-200)'
    }
  }, ['en', 'hi'].map(l => /*#__PURE__*/React.createElement("button", {
    key: l,
    onClick: () => setLang(l),
    style: {
      padding: '4px 10px',
      borderRadius: 999,
      fontSize: 11,
      fontWeight: 800,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      background: lang === l ? 'var(--slate-900)' : 'transparent',
      color: lang === l ? '#fff' : 'var(--slate-600)',
      transition: 'all 0.15s'
    }
  }, l === 'en' ? 'EN' : 'हि'))), /*#__PURE__*/React.createElement("button", {
    onClick: onShare,
    className: "hide-mobile",
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      background: 'var(--slate-100)',
      color: 'var(--slate-700)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid var(--slate-200)'
    }
  }, /*#__PURE__*/React.createElement(I.Share, {
    size: 16
  })), doctor?.sections?.booking !== false && /*#__PURE__*/React.createElement("a", {
    href: "#book",
    className: "btn-primary hide-mobile",
    style: {
      padding: '11px 18px',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement(I.Calendar, {
    size: 15
  }), t('Book appointment', 'अपॉइंटमेंट')))));
}

// ─── Hero (LIGHT) ─────────────────────────────────────────────────────────────
function Hero({
  t,
  tweaks = {},
  doctor,
  clinic
}) {
  const greetings = {
    namaste: {
      en: 'Namaste, I am',
      hi: 'नमस्ते, मैं हूँ'
    },
    meet: {
      en: 'Meet',
      hi: 'मिलिए'
    },
    hello: {
      en: 'Hello, I am',
      hi: 'नमस्कार, मैं हूँ'
    }
  };
  const greeting = greetings[tweaks.greeting || 'namaste'];
  const showFloats = tweaks.showFloatCards !== false;
  const useSerif = tweaks.displayFont === 'serif';
  const fontFam = useSerif ? "'Fraunces', serif" : 'inherit';

  // Data-driven values
  const salutation = doctor?.salutation || 'Dr.';
  const firstName = doctor?.firstName || '';
  const lastName = doctor?.lastName || '';
  const quals = doctor?.qualifications || '';
  const specialty = doctor?.specialty || '';
  const subSpec = doctor?.subSpecialty || '';
  const tagline = t(doctor?.hero?.tagline || '', doctor?.hero?.taglineHi);
  const clinicName = clinic?.name || '';
  const cityState = [clinic?.city, t(clinic?.state, clinic?.stateHi)].filter(Boolean).join(' · ');
  const accepting = doctor?.acceptingPatients !== false;
  const avgWait = doctor?.avgWaitTime;
  const practiceSince = doctor?.practiceSince;
  const yearsXP = practiceSince ? new Date().getFullYear() - practiceSince + '+' : null;
  const patients = doctor?.patientsTreated;

  // Stats — only render non-null
  const stats = [yearsXP ? {
    v: yearsXP,
    l: t('Years practice', 'वर्षों का अनुभव')
  } : null, patients ? {
    v: Number(patients).toLocaleString('en-IN'),
    l: t('Patients treated', 'मरीज़ों का इलाज')
  } : null, avgWait ? {
    v: avgWait,
    l: t('Avg. wait', 'औसत प्रतीक्षा')
  } : null].filter(Boolean);
  const whatsapp = clinic?.whatsapp?.replace(/\D/g, '') || '';
  return /*#__PURE__*/React.createElement("section", {
    id: "top",
    "data-screen-label": "01 Hero",
    style: {
      position: 'relative',
      background: '#ffffff',
      minHeight: '100vh',
      overflow: 'hidden',
      paddingTop: 'var(--header-h, 70px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      backgroundImage: 'radial-gradient(rgba(13,148,136,0.09) 1px, transparent 1px)',
      backgroundSize: '30px 30px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background: 'radial-gradient(circle at 75% 30%, rgba(13,148,136,0.10), transparent 48%), radial-gradient(circle at 12% 80%, rgba(13,148,136,0.06), transparent 44%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 1,
      background: 'var(--slate-100)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      position: 'relative',
      zIndex: 10,
      paddingTop: 'clamp(16px, 3.5vw, 40px)',
      paddingBottom: 80
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1.05fr) minmax(0,0.95fr)',
      gap: 64,
      alignItems: 'start'
    },
    className: "hero-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "reveal in hide-mobile",
    style: {
      display: 'flex',
      gap: 10,
      flexWrap: 'wrap',
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "hh-verified"
  }, /*#__PURE__*/React.createElement(I.Verified, {
    size: 14
  }), t('HelloHospital Verified', 'HelloHospital सत्यापित')), accepting && /*#__PURE__*/React.createElement("span", {
    className: "chip chip-success"
  }, /*#__PURE__*/React.createElement("span", {
    className: "pulse-dot"
  }), t('Accepting new patients', 'नए मरीज़ ले रहे हैं')), cityState && /*#__PURE__*/React.createElement("span", {
    className: "chip"
  }, /*#__PURE__*/React.createElement(I.MapPin, {
    size: 12,
    style: {
      color: 'var(--teal)'
    }
  }), cityState)), /*#__PURE__*/React.createElement("div", {
    className: "reveal in delay-1",
    style: {
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "hide-mobile",
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: 'var(--teal)',
      letterSpacing: '0.04em',
      marginBottom: 12,
      fontStyle: useSerif ? 'italic' : 'normal',
      fontFamily: fontFam
    }
  }, t(greeting.en, greeting.hi)), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'clamp(1.75rem, 5.5vw, 4.5rem)',
      fontWeight: useSerif ? 600 : 900,
      lineHeight: 1.05,
      letterSpacing: '-0.04em',
      color: 'var(--slate-900)',
      fontFamily: fontFam
    }
  }, salutation, " ", firstName, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'linear-gradient(135deg, var(--slate-900) 0%, var(--teal) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    }
  }, lastName), quals && /*#__PURE__*/React.createElement("span", {
    className: "serif",
    style: {
      display: 'inline-block',
      marginLeft: 10,
      fontSize: '0.34em',
      color: 'var(--teal)',
      verticalAlign: 'middle',
      fontWeight: 500,
      WebkitTextFillColor: 'var(--teal)'
    }
  }, quals)), (specialty || subSpec) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontSize: 'clamp(13px, 3.5vw, 17px)',
      fontWeight: 600,
      color: 'var(--slate-700)'
    }
  }, [specialty, subSpec].filter(Boolean).join(' · ')), clinicName && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'clamp(11.5px, 3vw, 14px)',
      color: 'var(--slate-500)',
      marginTop: 4,
      fontWeight: 500
    }
  }, clinicName, cityState ? ' · ' + cityState : '')), tagline && /*#__PURE__*/React.createElement("p", {
    className: "reveal in delay-2",
    style: {
      fontSize: 'clamp(13px, 3.5vw, 17.5px)',
      lineHeight: 1.5,
      color: 'var(--slate-600)',
      maxWidth: 560,
      marginTop: 10,
      marginBottom: 'clamp(16px, 4vw, 32px)'
    }
  }, tagline), /*#__PURE__*/React.createElement("div", {
    className: "reveal in delay-3 hide-mobile",
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap',
      marginBottom: 44
    }
  }, doctor?.sections?.booking !== false && /*#__PURE__*/React.createElement("a", {
    href: "#book",
    className: "btn-primary",
    style: {
      padding: '16px 24px'
    }
  }, /*#__PURE__*/React.createElement(I.Calendar, {
    size: 18
  }), t('Book appointment', 'अपॉइंटमेंट बुक करें'), /*#__PURE__*/React.createElement(I.ArrowRight, {
    size: 16
  })), whatsapp && /*#__PURE__*/React.createElement("a", {
    href: `https://wa.me/${whatsapp}`,
    target: "_blank",
    rel: "noreferrer",
    className: "btn-whatsapp",
    style: {
      padding: '16px 24px'
    }
  }, /*#__PURE__*/React.createElement(WaIcon, null), t('Chat on WhatsApp', 'व्हाट्सऐप पर बात'))), stats.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "reveal in delay-3 hide-mobile",
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(${Math.min(stats.length, 4)}, 1fr)`,
      gap: 14,
      padding: '20px 4px',
      borderTop: '1px solid var(--slate-100)'
    }
  }, stats.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'clamp(1.4rem, 2.6vw, 2rem)',
      fontWeight: 900,
      color: 'var(--slate-900)',
      letterSpacing: '-0.03em'
    }
  }, s.v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--slate-400)',
      marginTop: 4
    }
  }, s.l))))), /*#__PURE__*/React.createElement("div", {
    className: "reveal in delay-2",
    style: {
      position: 'relative'
    }
  }, window.Booking && doctor?.sections?.booking !== false ? /*#__PURE__*/React.createElement(window.Booking, {
    t: t,
    doctor: doctor,
    clinic: clinic
  }) : /*#__PURE__*/React.createElement(PhotoCard, {
    t: t,
    showFloats: showFloats,
    doctor: doctor
  })))), /*#__PURE__*/React.createElement("style", null, `
        @media (max-width: 980px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `));
}
function WaIcon() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M17.5 14.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2.1-.4 0-.5-.1-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1 2.9 1.2 3.1c.1.2 2 3.1 4.9 4.3 1.8.6 2.3.6 3.1.5 1.1-.1 2.1-.9 2.5-1.7.3-.7.3-1.4.2-1.6-.1-.2-.3-.3-.6-.5zM12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.5 5.2L2 22l4.9-1.5c1.5.8 3.3 1.3 5.1 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2z"
  }));
}
function PhotoCard({
  t,
  showFloats = true,
  doctor
}) {
  const photoUrl = doctor?.photoUrl || '';
  const firstName = doctor?.firstName || 'D';
  const rating = doctor?.googleRating;
  const revCount = doctor?.googleReviewCount;
  const quote = doctor?.hero?.testimonialQuote || '';
  const quoteHi = doctor?.hero?.testimonialQuoteHi || '';
  const quoteBy = doctor?.hero?.testimonialAuthor || '';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 480,
      marginInline: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: -30,
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(13,148,136,0.18), transparent 60%)',
      filter: 'blur(40px)',
      zIndex: -1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      aspectRatio: '4/5',
      borderRadius: 28,
      overflow: 'hidden',
      border: '1px solid var(--slate-200)',
      boxShadow: '0 30px 60px -20px rgba(15,23,42,0.20)',
      background: 'var(--teal-light)'
    }
  }, photoUrl ? /*#__PURE__*/React.createElement("img", {
    src: photoUrl,
    alt: `Dr. ${firstName}`,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'center 18%'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    className: "avatar-init",
    style: {
      width: '100%',
      height: '100%',
      fontSize: 96
    }
  }, firstName[0]), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg, transparent 50%, rgba(15,23,42,0.80) 100%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 22,
      left: 22,
      right: 22
    }
  }, quote && /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 17,
      color: '#fff',
      lineHeight: 1.35
    }
  }, "\"", t(quote, quoteHi), "\""), quoteBy && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: 'rgba(255,255,255,0.55)',
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      marginTop: 4
    }
  }, quoteBy))), showFloats && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 26,
      left: -28,
      background: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(14px)',
      borderRadius: 14,
      padding: '10px 14px',
      border: '1px solid var(--slate-100)',
      boxShadow: '0 12px 28px -10px rgba(15,23,42,0.18)',
      animation: 'float-y 4s ease-in-out infinite'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 8,
      background: 'var(--teal)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(I.Verified, {
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 800,
      color: 'var(--teal)',
      letterSpacing: '0.1em',
      textTransform: 'uppercase'
    }
  }, t('Verified', 'सत्यापित')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--slate-900)'
    }
  }, "DPDP ", t('Compliant', 'अनुपालित'))))), showFloats && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 80,
      right: -32,
      background: '#fff',
      borderRadius: 16,
      padding: 14,
      border: '1px solid var(--slate-100)',
      boxShadow: '0 18px 40px -12px rgba(15,23,42,0.18)',
      animation: 'float-y 4s ease-in-out infinite 1s',
      minWidth: 200
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 900,
      color: 'var(--teal)',
      letterSpacing: '0.16em',
      textTransform: 'uppercase'
    }
  }, t('Next available', 'अगला उपलब्ध')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 900,
      color: 'var(--slate-900)',
      letterSpacing: '-0.03em'
    }
  }, "10:00 AM")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--slate-500)'
    }
  }, t('Today — Mon–Sat', 'आज — सोम–शनि')), /*#__PURE__*/React.createElement("a", {
    href: "#book",
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      marginTop: 10,
      padding: '8px 12px',
      borderRadius: 10,
      background: 'var(--teal)',
      color: '#fff',
      fontSize: 12,
      fontWeight: 800
    }
  }, t('Book this slot', 'यह स्लॉट बुक करें'), /*#__PURE__*/React.createElement(I.ArrowRight, {
    size: 13
  }))));
}
window.TopNav = TopNav;
window.Hero = Hero;
window.useReveal = useReveal;
window.T = T;
window.HHMark = HHMark;
window.WaIcon = WaIcon;
})();

/* ═══ booking.jsx ═══ */
(function(){
// ─── Booking widget + Trust Strip — Data-Driven ───────────────────────────────
const {
  useState,
  useEffect,
  useRef,
  useMemo
} = React;
function TrustStrip({
  t,
  doctor,
  clinic
}) {
  const langs = doctor?.languagesSpoken || [];
  const payments = clinic?.paymentMethods || [];
  const council = doctor?.councilRegistration || '';
  const items = [{
    i: /*#__PURE__*/React.createElement(I.Verified, {
      size: 18,
      color: "var(--teal)"
    }),
    l: t('HelloHospital Verified', 'HH सत्यापित'),
    s: t('Identity & credentials', 'पहचान सत्यापन')
  }, {
    i: /*#__PURE__*/React.createElement(I.Shield, {
      size: 18,
      color: "var(--teal)"
    }),
    l: t('DPDP Act compliant', 'DPDP अनुपालित'),
    s: t('Encrypted health records', 'सुरक्षित रिकॉर्ड')
  }, payments.length > 0 ? {
    i: /*#__PURE__*/React.createElement(I.CreditCard, {
      size: 18,
      color: "var(--teal)"
    }),
    l: payments.slice(0, 3).join(', '),
    s: t('Accepted at clinic', 'क्लिनिक पर')
  } : null, langs.length > 0 ? {
    i: /*#__PURE__*/React.createElement(I.Globe, {
      size: 18,
      color: "var(--teal)"
    }),
    l: langs.map(l => t(l.en, l.hi)).join(', '),
    s: t('Spoken at clinic', 'क्लिनिक में')
  } : null, {
    i: /*#__PURE__*/React.createElement(I.Heart, {
      size: 18,
      color: "var(--teal)"
    }),
    l: t('Family practice', 'पारिवारिक प्रैक्टिस'),
    s: t('Pediatric to senior care', 'सभी आयु')
  }].filter(Boolean);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: '#fff',
      borderTop: '1px solid var(--slate-100)',
      borderBottom: '1px solid var(--slate-100)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      paddingBlock: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fit, minmax(160px, 1fr))`,
      gap: 28,
      alignItems: 'center'
    }
  }, items.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      background: 'var(--teal-light)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, c.i), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.25,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      color: 'var(--slate-900)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, c.l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--slate-500)',
      marginTop: 2
    }
  }, c.s)))))));
}

// ─── Booking ──────────────────────────────────────────────────────────────────
function Booking({
  t,
  doctor,
  clinic
}) {
  const [step, setStep] = useState('select');
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [reason, setReason] = useState(null);
  const [newPatient, setNewPatient] = useState(true);
  const bk = doctor?.booking || {};
  const schedule = bk.schedule || {};
  const busyMap = bk.busy || {};
  const phone = clinic?.phoneReception || '';
  const rescheduleHrs = bk.rescheduleWindowHrs || 2;
  const reasons = (bk.reasons || []).map(r => ({
    en: r.en || r,
    hi: r.hi || r.en || r
  }));

  // Build 14-day array from today
  const days = useMemo(() => {
    const start = new Date();
    return Array.from({
      length: 14
    }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return {
        dow: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()],
        dowHi: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'][d.getDay()],
        dom: d.getDate(),
        mon: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()],
        monHi: ['जन', 'फ़र', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्ट', 'नव', 'दिस'][d.getMonth()],
        dayOfWeek: d.getDay(),
        full: d
      };
    });
  }, []);
  const dayRailRef = useRef(null);
  const scrollDays = dir => {
    dayRailRef.current?.scrollBy({
      left: dir * 200,
      behavior: 'smooth'
    });
  };
  const currentDay = days[selectedDay];
  const dayKey = String(currentDay?.dayOfWeek ?? selectedDay % 7);
  const daySchedule = schedule[dayKey] || schedule[Number(dayKey)] || {
    closed: false
  };

  // Dynamic slot generation separated by shift
  const mornSlots = useMemo(() => {
    if (window.HH && window.HH.generateSlots && daySchedule) {
      return window.HH.generateSlots(daySchedule.mornStart, daySchedule.mornEnd, '', '', bk.slotDurationMin || 30);
    }
    return [];
  }, [daySchedule, bk.slotDurationMin]);
  const eveSlots = useMemo(() => {
    if (window.HH && window.HH.generateSlots && daySchedule) {
      return window.HH.generateSlots('', '', daySchedule.eveStart, daySchedule.eveEnd, bk.slotDurationMin || 30);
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
  const isSlotBusy = slotName => {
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
  return /*#__PURE__*/React.createElement("div", {
    id: "book",
    className: "booking-card-wrapper",
    style: {
      background: '#fff',
      borderRadius: 28,
      padding: 'clamp(14px, 4vw, 24px)',
      border: '1px solid var(--slate-200)',
      boxShadow: '0 20px 50px -12px rgba(15,23,42,0.08), 0 8px 24px -16px rgba(15,23,42,0.04)',
      maxWidth: 480,
      width: '100%',
      marginInline: 'auto',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "hide-mobile",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(HHMark, {
    size: 22
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      fontWeight: 900,
      letterSpacing: '-0.02em'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--slate-900)'
    }
  }, "Hello"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--teal)'
    }
  }, "Hospital"))), /*#__PURE__*/React.createElement("div", {
    className: "only-mobile",
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 13.5,
      fontWeight: 750,
      color: 'var(--teal)',
      textTransform: 'uppercase',
      letterSpacing: '0.04em',
      margin: '0 0 4px 0'
    }
  }, doctor?.salutation || 'Dr.', " ", doctor?.firstName, " ", doctor?.lastName), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 22,
      fontWeight: 900,
      color: 'var(--slate-900)',
      margin: '0 0 6px 0',
      letterSpacing: '-0.02em',
      lineHeight: 1.2
    }
  }, "Reserve your appointment"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: 'var(--slate-500)',
      margin: 0,
      lineHeight: 1.45,
      fontWeight: 500
    }
  }, "Pick any slot \u2014 confirmation comes instantly on WhatsApp.")), /*#__PURE__*/React.createElement("div", {
    className: "hide-mobile",
    style: {
      background: '#fff',
      border: '1px solid var(--slate-200)',
      borderRadius: 16,
      padding: 16,
      display: 'flex',
      gap: 14,
      alignItems: 'center',
      marginBottom: 20,
      boxShadow: '0 2px 8px rgba(15,23,42,0.02)'
    }
  }, doctor?.photoUrl ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 12,
      overflow: 'hidden',
      border: '1.5px solid var(--slate-100)',
      background: `var(--teal-light) url(${doctor.photoUrl}) center 25% / cover`,
      flexShrink: 0
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 12,
      background: 'var(--teal-light)',
      color: 'var(--teal)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 20,
      fontWeight: 800,
      flexShrink: 0
    }
  }, doctor?.firstName?.[0] || 'M'), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.25
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 800,
      fontSize: 15.5,
      color: 'var(--slate-900)'
    }
  }, doctor?.salutation || 'Dr.', " ", doctor?.firstName, " ", doctor?.lastName), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: 'var(--teal)',
      marginTop: 2
    }
  }, doctor?.specialty), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--slate-500)',
      marginTop: 3,
      fontWeight: 500
    }
  }, clinic?.fullName || clinic?.name))), step === 'select' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      flexWrap: 'wrap',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "label",
    style: {
      color: 'var(--teal)'
    }
  }, t('Select a date', 'दिनांक चुनें')), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 18,
      fontWeight: 800,
      color: 'var(--slate-900)',
      marginTop: 4,
      letterSpacing: '-0.02em'
    }
  }, t(currentDay?.full?.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }) || '', '')))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => scrollDays(-1),
    style: {
      width: 34,
      height: 34,
      borderRadius: 8,
      border: '1px solid var(--slate-200)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement(I.ChevronLeft, {
    size: 14,
    color: "var(--slate-600)"
  })), /*#__PURE__*/React.createElement("div", {
    ref: dayRailRef,
    style: {
      display: 'flex',
      gap: 8,
      overflowX: 'auto',
      flex: 1,
      scrollSnapType: 'x mandatory',
      scrollbarWidth: 'none',
      padding: '4px 2px'
    }
  }, days.map((d, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    className: `daycell ${selectedDay === i ? 'active' : ''}`,
    onClick: () => setSelectedDay(i),
    style: {
      scrollSnapAlign: 'start',
      minWidth: '60px',
      padding: '8px 4px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "dow",
    style: {
      fontSize: '10px'
    }
  }, t(d.dow, d.dowHi)), /*#__PURE__*/React.createElement("div", {
    className: "dom",
    style: {
      fontSize: '16px',
      fontWeight: '800'
    }
  }, d.dom), /*#__PURE__*/React.createElement("div", {
    className: "mon",
    style: {
      fontSize: '9px'
    }
  }, t(d.mon, d.monHi))))), /*#__PURE__*/React.createElement("button", {
    onClick: () => scrollDays(1),
    style: {
      width: 34,
      height: 34,
      borderRadius: 8,
      border: '1px solid var(--slate-200)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement(I.ChevronRight, {
    size: 14,
    color: "var(--slate-600)"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontSize: 13.5,
      fontWeight: 800,
      color: 'var(--slate-900)'
    }
  }, t('Available slots', 'उपलब्ध समय')), dayFee !== undefined && dayFee !== '' && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--teal)'
    }
  }, dayFee === 0 ? t('Free consultation', 'निःशुल्क परामर्श') : t(`Consultation ₹${dayFee}`, `परामर्श ₹${dayFee}`))), isClosed ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 24,
      borderRadius: 14,
      background: 'var(--slate-50)',
      border: '1px dashed var(--slate-200)',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(I.AlertCircle, {
    size: 20,
    color: "var(--slate-400)",
    style: {
      marginBottom: 8
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--slate-700)'
    }
  }, isHoliday ? t('Clinic holiday this day', 'इस दिन क्लिनिक की छुट्टी है') : t('Clinic closed this day', 'इस दिन बंद')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--slate-500)',
      marginTop: 4
    }
  }, t('Pick another day to see slots', 'दूसरा दिन चुनें'))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SlotGroup, {
    label: t('Morning Shift', 'सुबह की शिफ्ट'),
    slots: mornSlots,
    isSlotBusy: isSlotBusy,
    selected: selectedSlot,
    onPick: setSelectedSlot,
    t: t
  }), /*#__PURE__*/React.createElement(SlotGroup, {
    label: t('Evening Shift', 'शाम की शिफ्ट'),
    slots: eveSlots,
    isSlotBusy: isSlotBusy,
    selected: selectedSlot,
    onPick: setSelectedSlot,
    t: t
  }))), reasons.length > 0 && !isClosed && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontSize: 13.5,
      fontWeight: 800,
      color: 'var(--slate-900)',
      marginBottom: 10
    }
  }, t('Reason for visit', 'विज़िट का कारण')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, reasons.map((r, i) => {
    const label = t(r.en, r.hi);
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      onClick: () => setReason(label),
      style: {
        padding: '6px 12px',
        borderRadius: 999,
        fontSize: 12.5,
        fontWeight: 700,
        border: '1.5px solid',
        borderColor: reason === label ? 'var(--teal)' : 'var(--slate-200)',
        background: reason === label ? 'var(--teal-light)' : '#fff',
        color: reason === label ? 'var(--teal)' : 'var(--slate-700)',
        transition: 'all 0.15s'
      }
    }, label);
  }))), !isClosed && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      display: 'flex',
      gap: 8
    }
  }, [{
    v: true,
    l: t('I am a new patient', 'नया मरीज़ हूँ')
  }, {
    v: false,
    l: t('Returning patient', 'दोबारा आया हूँ')
  }].map(o => /*#__PURE__*/React.createElement("button", {
    key: o.l,
    onClick: () => setNewPatient(o.v),
    style: {
      flex: 1,
      padding: '10px 12px',
      borderRadius: 10,
      fontSize: 12.5,
      fontWeight: 700,
      border: '1.5px solid',
      textAlign: 'left',
      borderColor: newPatient === o.v ? 'var(--teal)' : 'var(--slate-200)',
      background: newPatient === o.v ? 'var(--teal-50)' : '#fff',
      color: 'var(--slate-900)',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      borderRadius: 999,
      border: '2px solid',
      borderColor: newPatient === o.v ? 'var(--teal)' : 'var(--slate-300)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, newPatient === o.v && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 999,
      background: 'var(--teal)'
    }
  })), o.l))), /*#__PURE__*/React.createElement("button", {
    onClick: () => setStep('details'),
    disabled: isClosed || !selectedSlot,
    className: "btn-primary",
    style: {
      width: '100%',
      marginTop: 20,
      padding: '14px 18px',
      fontSize: 14.5,
      opacity: isClosed || !selectedSlot ? 0.5 : 1,
      cursor: isClosed || !selectedSlot ? 'not-allowed' : 'pointer'
    }
  }, t('Continue', 'आगे बढ़ें'), " ", selectedSlot && `· ${selectedSlot}`, /*#__PURE__*/React.createElement(I.ArrowRight, {
    size: 15
  }))), step === 'details' && /*#__PURE__*/React.createElement(Details, {
    t: t,
    doctor: doctor,
    clinic: clinic,
    onBack: () => setStep('select'),
    onConfirm: formData => {
      try {
        const existing = JSON.parse(localStorage.getItem('hh_patient_bookings') || '[]');
        const newBk = {
          name: formData?.name || '',
          phone: formData?.phone || '',
          email: formData?.email || '',
          notes: formData?.notes || '',
          slot: selectedSlot,
          date: currentDay?.full?.toLocaleDateString('en-US', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          }),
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
    },
    slot: selectedSlot,
    day: currentDay,
    reason: reason,
    newPatient: newPatient
  }), step === 'confirmed' && /*#__PURE__*/React.createElement(Confirmed, {
    t: t,
    doctor: doctor,
    clinic: clinic,
    slot: selectedSlot,
    day: currentDay,
    onReset: () => setStep('select')
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      fontSize: 11,
      color: 'var(--slate-400)',
      marginTop: 22,
      borderTop: '1px solid var(--slate-100)',
      paddingTop: 14
    }
  }, "Powered by ", /*#__PURE__*/React.createElement("strong", null, "HelloHospital"), " \xB7 Your health, our priority"));
}
function SlotGroup({
  label,
  slots,
  isSlotBusy,
  selected,
  onPick,
  t
}) {
  if (!slots || !slots.length) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--slate-500)',
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      marginBottom: 6
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(70px, 1fr))',
      gap: 6
    }
  }, slots.map(s => {
    const ua = isSlotBusy(s);
    return /*#__PURE__*/React.createElement("button", {
      key: s,
      className: `slot ${selected === s && !ua ? 'selected' : ''} ${ua ? 'unavailable' : ''}`,
      disabled: ua,
      onClick: () => !ua && onPick(s),
      style: {
        padding: '8px 4px',
        fontSize: '12.5px'
      }
    }, s);
  })));
}
function Details({
  t,
  doctor,
  clinic,
  onBack,
  onConfirm,
  slot,
  day,
  reason,
  newPatient
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '+91 ',
    email: '',
    notes: ''
  });
  const phoneDigits = form.phone.replace(/\D/g, '');
  const isPhoneValid = phoneDigits.length === 10 || phoneDigits.length === 12 && phoneDigits.startsWith('91');
  const valid = form.name.length > 1 && isPhoneValid;
  const doctorName = doctor ? `${doctor.salutation || 'Dr.'} ${doctor.firstName || ''}` : 'Doctor';
  const clinicName = clinic?.name || 'clinic';
  const rescheduleHrs = doctor?.booking?.rescheduleWindowHrs || 2;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--slate-500)',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(I.ChevronLeft, {
    size: 14
  }), t('Back', 'वापस')), /*#__PURE__*/React.createElement("div", {
    className: "label",
    style: {
      color: 'var(--teal)'
    }
  }, t('Step 2 of 2', 'चरण 2/2')), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 20,
      fontWeight: 900,
      color: 'var(--slate-900)',
      marginTop: 6,
      letterSpacing: '-0.02em'
    }
  }, t('Your details', 'आपकी जानकारी')), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      padding: 12,
      borderRadius: 12,
      background: 'var(--teal-light)',
      border: '1px solid rgba(13,148,136,0.18)',
      display: 'flex',
      flexWrap: 'wrap',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(I.Calendar, {
    size: 18,
    color: "var(--teal)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 200,
      lineHeight: 1.25
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      color: 'var(--slate-900)'
    }
  }, day?.dom, " ", t(day?.mon, day?.monHi), " \xB7 ", slot), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--slate-600)',
      marginTop: 2
    }
  }, reason, " \xB7 ", newPatient ? t('New patient', 'नया मरीज़') : t('Returning', 'दोबारा')))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      display: 'grid',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(BookField, {
    label: t('Full name', 'पूरा नाम'),
    value: form.name,
    onChange: v => setForm({
      ...form,
      name: v
    }),
    placeholder: "e.g. Aarav Sharma"
  }), /*#__PURE__*/React.createElement(BookField, {
    label: t('Mobile number', 'मोबाइल नंबर'),
    value: form.phone,
    onChange: v => {
      let formatted = v;
      const digits = v.replace(/\D/g, '');
      if (digits.length === 10 && !v.startsWith('+')) {
        formatted = '+91 ' + digits.substring(0, 5) + ' ' + digits.substring(5);
      }
      setForm({
        ...form,
        phone: formatted
      });
    },
    placeholder: "+91 99999 99999"
  }), /*#__PURE__*/React.createElement(BookField, {
    label: t('Email (optional)', 'ईमेल (वैकल्पिक)'),
    value: form.email,
    onChange: v => setForm({
      ...form,
      email: v
    }),
    placeholder: "you@example.com"
  }), /*#__PURE__*/React.createElement(BookField, {
    label: t(`Anything ${doctorName} should know?`, `क्या ${doctorName} को कुछ बताना है?`),
    value: form.notes,
    onChange: v => setForm({
      ...form,
      notes: v
    }),
    placeholder: t('Symptoms, allergies…', 'लक्षण, एलर्जी…'),
    textarea: true
  })), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'flex-start',
      marginTop: 14,
      fontSize: 11.5,
      color: 'var(--slate-600)'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    defaultChecked: true,
    style: {
      marginTop: 2,
      accentColor: 'var(--teal)'
    }
  }), /*#__PURE__*/React.createElement("span", null, t(`I agree to receive appointment messages on WhatsApp. My data is secure under the DPDP Act.`, 'व्हाट्सऐप अपडेट्स के लिए सहमत हूँ। DPDP के तहत डेटा सुरक्षित।'))), /*#__PURE__*/React.createElement("button", {
    onClick: () => onConfirm(form),
    disabled: !valid,
    className: "btn-primary",
    style: {
      width: '100%',
      marginTop: 16,
      padding: '14px 18px',
      fontSize: 14.5,
      opacity: valid ? 1 : 0.5,
      cursor: valid ? 'pointer' : 'not-allowed'
    }
  }, /*#__PURE__*/React.createElement(I.CheckCircle, {
    size: 16
  }), t('Confirm appointment', 'अपॉइंटमेंट पक्की करें')));
}
function BookField({
  label,
  value,
  onChange,
  placeholder,
  textarea,
  prefix
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 750,
      color: 'var(--slate-600)',
      marginBottom: 4
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'stretch',
      border: '1.5px solid var(--slate-200)',
      borderRadius: 10,
      overflow: 'hidden',
      background: '#fff',
      transition: 'border-color 0.15s'
    },
    onFocusCapture: e => e.currentTarget.style.borderColor = 'var(--teal)',
    onBlurCapture: e => e.currentTarget.style.borderColor = 'var(--slate-200)'
  }, prefix && /*#__PURE__*/React.createElement("span", {
    style: {
      padding: '10px 12px',
      background: 'var(--slate-50)',
      borderRight: '1.5px solid var(--slate-200)',
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--slate-700)'
    }
  }, prefix), textarea ? /*#__PURE__*/React.createElement("textarea", {
    value: value,
    onChange: e => onChange(e.target.value),
    placeholder: placeholder,
    rows: 2,
    style: {
      flex: 1,
      padding: '10px 12px',
      border: 'none',
      outline: 'none',
      fontSize: 13.5,
      color: 'var(--slate-900)',
      fontFamily: 'inherit',
      resize: 'vertical'
    }
  }) : /*#__PURE__*/React.createElement("input", {
    value: value,
    onChange: e => onChange(e.target.value),
    placeholder: placeholder,
    style: {
      flex: 1,
      padding: '10px 12px',
      border: 'none',
      outline: 'none',
      fontSize: 13.5,
      color: 'var(--slate-900)',
      fontFamily: 'inherit'
    }
  })));
}
function Confirmed({
  t,
  doctor,
  clinic,
  slot,
  day,
  onReset
}) {
  const clinicName = clinic?.fullName || clinic?.name || 'Clinic';
  const city = clinic?.city || '';
  const doctorName = doctor ? `${doctor.salutation || 'Dr.'} ${doctor.firstName || ''} ${doctor.lastName || ''} · ${doctor.qualifications || ''}` : '';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      paddingBlock: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      marginInline: 'auto',
      borderRadius: 999,
      background: 'var(--teal-light)',
      color: 'var(--teal)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 0 0 6px rgba(13,148,136,0.08)'
    }
  }, /*#__PURE__*/React.createElement(I.CheckCircle, {
    size: 36
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 24,
      fontWeight: 900,
      color: 'var(--slate-900)',
      marginTop: 18,
      letterSpacing: '-0.03em'
    }
  }, t("You're booked.", 'आपकी बुकिंग हो गई।')), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: 'var(--slate-600)',
      marginTop: 8,
      maxWidth: 320,
      marginInline: 'auto',
      lineHeight: 1.45
    }
  }, t('A confirmation with location and pre-visit checklist has been sent to your WhatsApp.', 'पुष्टि और चेकलिस्ट आपके व्हाट्सऐप पर भेज दी गई है।')), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      padding: 14,
      borderRadius: 12,
      background: 'var(--slate-50)',
      textAlign: 'left',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(ConfRow, {
    icon: /*#__PURE__*/React.createElement(I.Calendar, {
      size: 14
    }),
    k: t('When', 'कब'),
    v: `${day?.dom} ${t(day?.mon, day?.monHi)} · ${slot}`
  }), /*#__PURE__*/React.createElement(ConfRow, {
    icon: /*#__PURE__*/React.createElement(I.MapPin, {
      size: 14
    }),
    k: t('Where', 'कहाँ'),
    v: clinicName + (city ? ', ' + city : '')
  }), doctorName && /*#__PURE__*/React.createElement(ConfRow, {
    icon: /*#__PURE__*/React.createElement(I.Stethoscope, {
      size: 14
    }),
    k: t('With', 'किसके साथ'),
    v: doctorName.trim().replace(/ · $/, '')
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 16,
      flexWrap: 'wrap',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn-ghost",
    style: {
      padding: '10px 14px',
      fontSize: 12.5
    }
  }, /*#__PURE__*/React.createElement(I.Calendar, {
    size: 13
  }), t('Add to calendar', 'कैलेंडर में जोड़ें')), /*#__PURE__*/React.createElement("button", {
    className: "btn-ghost",
    onClick: onReset,
    style: {
      padding: '10px 14px',
      fontSize: 12.5
    }
  }, t('Book another', 'और बुकिंग'))));
}
function ConfRow({
  icon,
  k,
  v
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 24,
      height: 24,
      borderRadius: 6,
      background: '#fff',
      color: 'var(--teal)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      border: '1px solid var(--slate-150)'
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 800,
      color: 'var(--slate-500)',
      letterSpacing: '0.1em',
      textTransform: 'uppercase'
    }
  }, k), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--slate-900)',
      marginTop: 2
    }
  }, v)));
}
window.TrustStrip = TrustStrip;
window.Booking = Booking;
})();

/* ═══ sections.jsx ═══ */
(function(){
// ─── Content Sections — HelloHospital Light Mode, Fully Data-Driven ──────────
// Every section reads from doctor/clinic props. Graceful degradation built in.

// ─── About ────────────────────────────────────────────────────────────────────
function About({
  t,
  doctor
}) {
  if (!doctor) return null;
  const ab = doctor.about || {};
  const photoUrl = doctor.photoUrl || '';
  const firstName = doctor.firstName || 'Doctor';
  const practiceSince = doctor.practiceSince;
  const patients = doctor.patientsTreated;
  const langs = doctor.languagesSpoken || [];
  const qualStr = doctor.qualifications || '';
  const headline = t(ab.headline || 'Dentistry that respects', ab.headlineHi);
  const headlineHl = t(ab.headlineHl || 'your time, fears, and budget.', ab.headlineHlHi);
  const body = t(ab.body || '', ab.bodyHi);
  const pullQuote = t(ab.pullQuote || '', ab.pullQuoteHi);
  const philosophy = t(ab.philosophy || '', ab.philosophyHi);
  const factCards = [philosophy ? {
    i: /*#__PURE__*/React.createElement(I.Heart, {
      size: 18
    }),
    k: t('My philosophy', 'मेरा दर्शन'),
    v: philosophy
  } : null, patients ? {
    i: /*#__PURE__*/React.createElement(I.Users, {
      size: 18
    }),
    k: t('Patients seen', 'मरीज़ देखे'),
    v: Number(patients).toLocaleString('en-IN') + '+'
  } : null, qualStr ? {
    i: /*#__PURE__*/React.createElement(I.GraduationCap, {
      size: 18
    }),
    k: t('Specialisation', 'विशेषज्ञता'),
    v: qualStr
  } : null, langs.length > 0 ? {
    i: /*#__PURE__*/React.createElement(I.Globe, {
      size: 18
    }),
    k: t('Languages', 'भाषाएँ'),
    v: langs.map(l => t(l.en, l.hi)).join(', ')
  } : null].filter(Boolean);
  return /*#__PURE__*/React.createElement("section", {
    id: "about",
    "data-screen-label": "02 About",
    style: {
      background: '#fff',
      paddingBlock: 100
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '0.9fr 1.1fr',
      gap: 64,
      alignItems: 'center'
    },
    className: "about-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal",
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '4/5',
      borderRadius: 24,
      overflow: 'hidden',
      background: `var(--teal-light)${photoUrl ? ` url(${photoUrl}) center 15% / cover` : ''}`,
      border: '1px solid var(--slate-100)'
    }
  }, !photoUrl && /*#__PURE__*/React.createElement("div", {
    className: "avatar-init",
    style: {
      width: '100%',
      height: '100%',
      fontSize: 96
    }
  }, firstName[0])), practiceSince && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: -22,
      right: -22,
      background: '#fff',
      borderRadius: 18,
      padding: 18,
      border: '1px solid var(--slate-100)',
      boxShadow: '0 16px 36px -16px rgba(15,23,42,0.18)',
      maxWidth: 220
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "label",
    style: {
      color: 'var(--teal)'
    }
  }, t('Practising since', 'अभ्यासरत')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 36,
      fontWeight: 900,
      color: 'var(--slate-900)',
      letterSpacing: '-0.03em',
      marginTop: 4,
      fontFamily: "'Fraunces', serif"
    }
  }, practiceSince), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--slate-500)',
      marginTop: 2
    }
  }, t(`That's ${new Date().getFullYear() - practiceSince} years of smiles.`, `${new Date().getFullYear() - practiceSince} साल की मुस्कानें।`)))), /*#__PURE__*/React.createElement("div", {
    className: "reveal delay-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section-eyebrow"
  }, /*#__PURE__*/React.createElement(I.Smile, {
    size: 12
  }), t('About', 'परिचय')), /*#__PURE__*/React.createElement("h2", {
    className: "section-title",
    style: {
      maxWidth: 540
    }
  }, headline, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "hl"
  }, headlineHl)), body && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17,
      lineHeight: 1.7,
      color: 'var(--slate-600)',
      marginTop: 20,
      maxWidth: 580
    }
  }, body), factCards.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 14
    }
  }, factCards.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card",
    style: {
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 8,
      background: 'var(--teal-light)',
      color: 'var(--teal)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, c.i), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--slate-500)',
      letterSpacing: '0.12em',
      textTransform: 'uppercase'
    }
  }, c.k), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--slate-900)',
      marginTop: 4
    }
  }, c.v)))), pullQuote && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      padding: 22,
      borderRadius: 18,
      background: 'var(--teal-50)',
      border: '1px solid rgba(13,148,136,0.15)'
    }
  }, /*#__PURE__*/React.createElement(I.Quote, {
    size: 20,
    color: "var(--teal)",
    style: {
      marginBottom: 6
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 19,
      lineHeight: 1.5,
      color: 'var(--slate-900)'
    }
  }, "\"", pullQuote, "\""), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--slate-500)',
      marginTop: 8,
      letterSpacing: '0.06em'
    }
  }, "\u2014 ", firstName))))), /*#__PURE__*/React.createElement("style", null, `@media (max-width: 880px){ .about-grid{ grid-template-columns: 1fr !important; gap: 48px !important; } }`));
}

// ─── Qualifications & Experience ──────────────────────────────────────────────
function Qualifications({
  t,
  doctor
}) {
  const items = Array.isArray(doctor?.education) ? doctor.education : [];
  const memberships = doctor?.memberships || [];
  if (!items.length && !memberships.length) return null;
  const qh = doctor?.qualificationsSection || {};
  const eyebrow = t(qh.eyebrow || 'Qualifications', qh.eyebrowHi || 'योग्यता');
  const title = t(qh.title || "Trained at India's", qh.titleHi || 'भारत के');
  const titleHl = t(qh.titleHl || 'finest institutions.', qh.titleHlHi || 'श्रेष्ठ संस्थानों में।');
  return /*#__PURE__*/React.createElement("section", {
    "data-screen-label": "03 Qualifications",
    style: {
      background: 'var(--slate-50)',
      paddingBlock: 100,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1.4fr',
      gap: 56,
      alignItems: 'start'
    },
    className: "quals-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section-eyebrow"
  }, /*#__PURE__*/React.createElement(I.GraduationCap, {
    size: 12
  }), eyebrow), /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, title, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "hl"
  }, titleHl)), memberships.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, memberships.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "chip",
    style: {
      background: '#fff',
      borderColor: 'var(--slate-200)',
      padding: '10px 14px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--teal)'
    }
  }, /*#__PURE__*/React.createElement(I.Briefcase, {
    size: 15
  })), m)))), items.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "reveal delay-1"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 18,
      top: 8,
      bottom: 8,
      width: 2,
      background: 'linear-gradient(180deg, var(--teal) 0%, var(--slate-200) 100%)'
    }
  }), items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      position: 'relative',
      paddingLeft: 56,
      paddingBottom: i === items.length - 1 ? 0 : 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 8,
      top: 4,
      width: 22,
      height: 22,
      borderRadius: 999,
      background: '#fff',
      border: '3px solid var(--teal)',
      boxShadow: '0 0 0 4px rgba(13,148,136,0.10)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "label",
    style: {
      color: 'var(--teal)'
    }
  }, it.years || it.yr), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 800,
      color: 'var(--slate-900)',
      marginTop: 4,
      letterSpacing: '-0.01em'
    }
  }, it.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--slate-600)',
      marginTop: 2
    }
  }, it.org || it.organization), it.detail && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--slate-500)',
      marginTop: 4,
      fontStyle: 'italic'
    }
  }, it.detail))))))), /*#__PURE__*/React.createElement("style", null, `@media (max-width: 880px){ .quals-grid{ grid-template-columns: 1fr !important; } }`));
}

// ─── Services (LIGHT) ─────────────────────────────────────────────────────────
function Services({
  t,
  doctor,
  clinic
}) {
  const services = doctor?.services || [];
  if (!services.length) return null;
  const whatsapp = (clinic?.whatsapp || '').replace(/\D/g, '');
  const iconMap = {
    Sparkles: /*#__PURE__*/React.createElement(I.Sparkles, {
      size: 22
    }),
    Activity: /*#__PURE__*/React.createElement(I.Activity, {
      size: 22
    }),
    Smile: /*#__PURE__*/React.createElement(I.Smile, {
      size: 22
    }),
    Stethoscope: /*#__PURE__*/React.createElement(I.Stethoscope, {
      size: 22
    }),
    Heart: /*#__PURE__*/React.createElement(I.Heart, {
      size: 22
    }),
    Shield: /*#__PURE__*/React.createElement(I.Shield, {
      size: 22
    }),
    Award: /*#__PURE__*/React.createElement(I.Award, {
      size: 22
    }),
    Star: /*#__PURE__*/React.createElement(I.Star, {
      size: 22
    })
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "services",
    "data-screen-label": "04 Services",
    style: {
      background: 'var(--slate-50)',
      paddingBlock: 100,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "line-grid",
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '35%',
      right: '10%',
      width: 400,
      height: 400,
      background: 'radial-gradient(circle, rgba(13,148,136,0.07), transparent 60%)',
      filter: 'blur(60px)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      position: 'relative',
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal",
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      flexWrap: 'wrap',
      gap: 24,
      marginBottom: 44
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "section-eyebrow"
  }, /*#__PURE__*/React.createElement(I.Sparkles, {
    size: 12
  }), t('Services', 'सेवाएँ')), /*#__PURE__*/React.createElement("h2", {
    className: "section-title",
    style: {
      maxWidth: 640
    }
  }, t('Every treatment, ', 'हर इलाज '), /*#__PURE__*/React.createElement("span", {
    className: "hl"
  }, t('planned with you first.', 'पहले आपसे सहमति।')))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: 'var(--slate-600)',
      maxWidth: 360,
      lineHeight: 1.6
    }
  }, t('Transparent pricing before the chair. Detailed plans shared on WhatsApp after consultation.', 'पारदर्शी मूल्य। परामर्श के बाद पूरी योजना व्हाट्सऐप पर।'))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 18
    },
    className: "svc-grid"
  }, services.map((s, i) => {
    const icon = iconMap[s.icon] || /*#__PURE__*/React.createElement(I.Heart, {
      size: 22
    });
    const name = t(s.name, s.nameHi);
    const desc = t(s.description, s.descriptionHi);
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "svc reveal",
      style: {
        gridColumn: s.span === 2 ? 'span 2' : 'span 1',
        animationDelay: `${i * 60}ms`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 48,
        height: 48,
        borderRadius: 14,
        background: 'var(--teal-50)',
        color: 'var(--teal)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid rgba(13,148,136,0.14)'
      }
    }, icon), s.priceFrom && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 800,
        color: 'var(--teal)',
        padding: '5px 12px',
        borderRadius: 999,
        background: 'var(--teal-50)',
        border: '1px solid rgba(13,148,136,0.18)',
        whiteSpace: 'nowrap'
      }
    }, s.priceFrom)), /*#__PURE__*/React.createElement("h3", {
      style: {
        fontSize: 18,
        fontWeight: 800,
        color: 'var(--slate-900)',
        marginTop: 18,
        letterSpacing: '-0.01em'
      }
    }, name), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: 14,
        color: 'var(--slate-600)',
        marginTop: 6,
        lineHeight: 1.6
      }
    }, desc));
  })), whatsapp && /*#__PURE__*/React.createElement("div", {
    className: "reveal",
    style: {
      marginTop: 28,
      padding: 22,
      borderRadius: 20,
      background: '#fff',
      border: '1px solid var(--slate-200)',
      boxShadow: 'var(--shadow-md)',
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 280
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 800,
      color: 'var(--slate-900)'
    }
  }, t('Not sure what you need?', 'पता नहीं क्या चाहिए?')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--slate-600)',
      marginTop: 4
    }
  }, t('Send a photo on WhatsApp. Dr. ' + (doctor?.firstName || '') + ' will guide you before your visit.', 'व्हाट्सऐप पर फ़ोटो भेजें। विज़िट से पहले जवाब।'))), /*#__PURE__*/React.createElement("a", {
    href: `https://wa.me/${whatsapp}`,
    className: "btn-whatsapp",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(WaIcon, null), t('Ask on WhatsApp', 'व्हाट्सऐप पर पूछें')))), /*#__PURE__*/React.createElement("style", null, `
        @media (max-width: 980px){ .svc-grid{ grid-template-columns: 1fr 1fr !important; } .svc-grid > * { grid-column: span 1 !important; } }
        @media (max-width: 600px){ .svc-grid{ grid-template-columns: 1fr !important; } }
      `));
}

// ─── Reviews ──────────────────────────────────────────────────────────────────
function Reviews({
  t,
  doctor
}) {
  const rv = doctor?.reviews || {};
  const items = rv.items || [];
  const googleUrl = rv.googlePlaceUrl || 'https://www.google.com/maps';
  const googleWriteUrl = rv.googleWriteReviewUrl || 'https://www.google.com/maps';
  return /*#__PURE__*/React.createElement("section", {
    id: "reviews",
    "data-screen-label": "05 Reviews",
    style: {
      background: '#fff',
      paddingBlock: 100
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1.6fr',
      gap: 48,
      alignItems: 'center',
      marginBottom: 48
    },
    className: "rev-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "section-eyebrow"
  }, /*#__PURE__*/React.createElement(I.Star, {
    size: 12
  }), t('Reviews & Feedback', 'समीक्षा और प्रतिक्रिया')), /*#__PURE__*/React.createElement("h2", {
    className: "section-title",
    style: {
      maxWidth: 520
    }
  }, t('What our patients say,', 'हमारे मरीज़ क्या कहते हैं,'), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "hl"
  }, t('stories of care.', 'देखभाल की कहानियाँ।')))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 20,
      padding: 24,
      border: '1px solid var(--slate-100)',
      boxShadow: '0 20px 50px -20px rgba(15,23,42,0.12)',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(GoogleG, {
    size: 28
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: 'var(--slate-900)'
    }
  }, t('Google reviews listing', 'गूगल समीक्षाएं')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--slate-500)',
      marginTop: 2
    }
  }, t('Read verified patient reviews or leave one yourself.', 'सत्यापित मरीज़ों की समीक्षाएँ पढ़ें या अपनी समीक्षा लिखें।')))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: googleUrl,
    target: "_blank",
    rel: "noreferrer",
    className: "btn-primary",
    style: {
      flex: 1,
      padding: '10px 14px',
      fontSize: 12.5,
      boxShadow: 'none'
    }
  }, /*#__PURE__*/React.createElement(GoogleG, {
    size: 14
  }), " ", t('Read Reviews', 'समीक्षाएँ पढ़ें')), /*#__PURE__*/React.createElement("a", {
    href: googleWriteUrl,
    target: "_blank",
    rel: "noreferrer",
    className: "btn-ghost",
    style: {
      flex: 1,
      padding: '10px 14px',
      fontSize: 12.5,
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(I.Edit, {
    size: 14,
    style: {
      marginRight: 4
    }
  }), " ", t('Write a Review', 'समीक्षा लिखें'))))), items.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 16
    },
    className: "rev-grid"
  }, items.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "review-card reveal",
    style: {
      animationDelay: `${i * 80}ms`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 999,
      background: r.color || 'var(--teal)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 800,
      fontSize: 16
    }
  }, r.initial || r.name?.[0] || '?'), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: 'var(--slate-900)'
    }
  }, r.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--slate-500)'
    }
  }, t(r.when, r.whenHi)))), /*#__PURE__*/React.createElement(I.Heart, {
    size: 16,
    color: "var(--teal)",
    style: {
      fill: 'var(--teal-50)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "stars",
    style: {
      marginBottom: 10
    }
  }, Array.from({
    length: r.stars || 5
  }, (_, i) => /*#__PURE__*/React.createElement(I.Star, {
    key: i,
    size: 13,
    color: "#f5a623",
    style: {
      fill: '#f5a623'
    }
  }))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      lineHeight: 1.65,
      color: 'var(--slate-700)'
    }
  }, t(r.text, r.textHi)))))), /*#__PURE__*/React.createElement("style", null, `
        @media (max-width: 880px){ .rev-head{ grid-template-columns: 1fr !important; } .rev-grid{ grid-template-columns: 1fr !important; } }
      `));
}
function GoogleG({
  size = 24
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    fill: "#4285F4",
    d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#34A853",
    d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#FBBC05",
    d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#EA4335",
    d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
  }));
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
function Clinic({
  t,
  clinic
}) {
  if (!clinic) return null;
  const name = clinic.name || '';
  const addr1 = clinic.addressLine1 || '';
  const addr2 = clinic.addressLine2 || '';
  const city = clinic.city || '';
  const state = t(clinic.state, clinic.stateHi) || '';
  const pin = clinic.pincode || '';
  const phone = clinic.phoneReception || '';
  const email = clinic.email || '';
  const amenities = clinic.amenities || [];
  const hours = clinic.hours || [];
  const photos = clinic.photos || [];
  const addressString = [addr1, addr2, city, state, pin].filter(Boolean).join(', ');
  const resolvedMapUrl = getMapEmbedUrl(clinic.mapEmbedUrl, addressString, clinic.mapLat, clinic.mapLng);
  const mapsLink = clinic.mapLat && clinic.mapLng ? `https://maps.google.com/?q=${clinic.mapLat},${clinic.mapLng}` : 'https://maps.google.com';
  const hasContact = phone || email;
  const hasAddress = addr1 || city;
  const hasPhotos = photos.some(p => p.url);
  const hasHours = hours.length > 0;
  return /*#__PURE__*/React.createElement("section", {
    id: "clinic",
    "data-screen-label": "07 Clinic",
    style: {
      background: 'var(--slate-50)',
      paddingBlock: 100
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal",
    style: {
      marginBottom: 40,
      maxWidth: 640
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "section-eyebrow"
  }, /*#__PURE__*/React.createElement(I.Building, {
    size: 12
  }), t('Clinic', 'क्लिनिक')), /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, name.split('&')[0].trim(), /*#__PURE__*/React.createElement("br", null), name.includes('&') && /*#__PURE__*/React.createElement("span", {
    className: "hl"
  }, '& ' + name.split('&')[1].trim())), clinic.tagline && /*#__PURE__*/React.createElement("p", {
    className: "section-sub"
  }, t(clinic.tagline, clinic.taglineHi))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr',
      gap: 24
    },
    className: "clinic-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal map",
    style: {
      aspectRatio: '16/10',
      position: 'relative'
    }
  }, resolvedMapUrl ? /*#__PURE__*/React.createElement("iframe", {
    src: resolvedMapUrl,
    width: "100%",
    height: "100%",
    style: {
      border: 0,
      borderRadius: 'var(--radius-lg)'
    },
    loading: "lazy",
    allowFullScreen: true
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("svg", {
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%'
    },
    preserveAspectRatio: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M0,180 Q200,140 420,200 T800,160",
    stroke: "rgba(15,23,42,0.15)",
    strokeWidth: "14",
    fill: "none",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M120,0 Q150,150 200,300 T280,500",
    stroke: "rgba(15,23,42,0.08)",
    strokeWidth: "8",
    fill: "none",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M580,0 Q500,160 650,360",
    stroke: "rgba(15,23,42,0.08)",
    strokeWidth: "8",
    fill: "none",
    strokeLinecap: "round"
  }), addr1 && /*#__PURE__*/React.createElement("text", {
    x: "60",
    y: "165",
    fontSize: "11",
    fill: "rgba(15,23,42,0.35)",
    fontWeight: "700"
  }, city)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '46%',
      top: '48%',
      transform: 'translate(-50%, -100%)',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      padding: '10px 14px',
      borderRadius: 14,
      boxShadow: '0 14px 30px -10px rgba(15,23,42,0.20)',
      border: '1px solid var(--slate-100)',
      minWidth: 180,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 800,
      color: 'var(--slate-900)'
    }
  }, clinic.name || 'Clinic'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: 'var(--slate-500)',
      marginTop: 1
    }
  }, city)), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: '50% 50% 50% 0',
      background: 'var(--teal)',
      transform: 'rotate(-45deg)',
      boxShadow: '0 8px 18px -6px rgba(13,148,136,0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginInline: 'auto'
    }
  }, /*#__PURE__*/React.createElement(I.Stethoscope, {
    size: 16,
    color: "#fff",
    style: {
      transform: 'rotate(45deg)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 12,
      height: 4,
      borderRadius: 999,
      background: 'rgba(15,23,42,0.15)',
      filter: 'blur(2px)',
      margin: '4px auto 0'
    }
  }))), /*#__PURE__*/React.createElement("a", {
    href: mapsLink,
    target: "_blank",
    rel: "noreferrer",
    style: {
      position: 'absolute',
      top: 14,
      right: 14,
      padding: '8px 12px',
      background: '#fff',
      borderRadius: 10,
      fontSize: 12,
      fontWeight: 800,
      color: 'var(--slate-900)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      boxShadow: '0 4px 12px rgba(0,0,0,0.10)',
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement(GoogleG, {
    size: 14
  }), t('Open in Maps', 'मैप में खोलें'))), /*#__PURE__*/React.createElement("div", {
    className: "reveal delay-1 card",
    style: {
      padding: 26
    }
  }, /*#__PURE__*/React.createElement(I.MapPin, {
    size: 20,
    color: "var(--teal)"
  }), name && /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 18,
      fontWeight: 800,
      color: 'var(--slate-900)',
      marginTop: 12
    }
  }, name), hasAddress && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: 'var(--slate-600)',
      marginTop: 4,
      lineHeight: 1.6
    }
  }, addr1, addr2 ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("br", null), addr2) : null, /*#__PURE__*/React.createElement("br", null), [city, state, pin].filter(Boolean).join(', ')), hasHours && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      paddingTop: 18,
      borderTop: '1px solid var(--slate-100)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "label",
    style: {
      color: 'var(--slate-500)'
    }
  }, t('Clinic hours', 'क्लिनिक का समय')), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, hours.map((h, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: 13.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--slate-700)',
      fontWeight: 600
    }
  }, t(h.day, h.dayHi)), /*#__PURE__*/React.createElement("span", {
    style: {
      color: h.closed ? 'var(--danger)' : 'var(--slate-900)',
      fontWeight: 700
    }
  }, h.closed ? t('Closed', 'बंद') : `${h.open} – ${h.close}`))))), (hasContact || amenities.length > 0) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      paddingTop: 18,
      borderTop: '1px solid var(--slate-100)',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, phone && /*#__PURE__*/React.createElement("a", {
    href: `tel:${phone}`,
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 8,
      background: 'var(--teal-light)',
      color: 'var(--teal)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(I.Phone, {
    size: 15
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--slate-500)',
      letterSpacing: '0.1em',
      textTransform: 'uppercase'
    }
  }, t('Reception', 'रिसेप्शन')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      color: 'var(--slate-900)',
      marginTop: 2
    }
  }, phone))), email && /*#__PURE__*/React.createElement("a", {
    href: `mailto:${email}`,
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 8,
      background: 'var(--teal-light)',
      color: 'var(--teal)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(I.Mail, {
    size: 15
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--slate-500)',
      letterSpacing: '0.1em',
      textTransform: 'uppercase'
    }
  }, t('Email', 'ईमेल')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 700,
      color: 'var(--slate-900)',
      marginTop: 2
    }
  }, email))), amenities.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 8,
      background: 'var(--teal-light)',
      color: 'var(--teal)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(I.Camera, {
    size: 15
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--slate-500)',
      letterSpacing: '0.1em',
      textTransform: 'uppercase'
    }
  }, t('Amenities', 'सुविधाएँ')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--slate-700)',
      marginTop: 2
    }
  }, amenities.map(a => t(a.en, a.hi)).join(' · '))))), /*#__PURE__*/React.createElement("a", {
    href: mapsLink,
    target: "_blank",
    rel: "noreferrer",
    className: "btn-ghost",
    style: {
      width: '100%',
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(I.MapPin, {
    size: 14
  }), t('Get directions', 'रास्ता बताएँ')))), hasPhotos && /*#__PURE__*/React.createElement("div", {
    className: "reveal",
    style: {
      marginTop: 24,
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 12
    }
  }, photos.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      aspectRatio: '4/3',
      borderRadius: 14,
      background: p.url ? `url(${p.url}) center / cover` : p.bg || 'var(--slate-100)',
      position: 'relative',
      overflow: 'hidden',
      border: '1px solid var(--slate-100)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg, transparent 50%, rgba(15,23,42,0.65))'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 10,
      left: 12,
      color: '#fff',
      fontSize: 11.5,
      fontWeight: 800,
      letterSpacing: '0.05em'
    }
  }, t(p.label, p.labelHi)))))), /*#__PURE__*/React.createElement("style", null, `@media (max-width: 880px){ .clinic-grid{ grid-template-columns: 1fr !important; } }`));
}

// ─── Awards / Insurance / Emergency (ALL LIGHT) ───────────────────────────────
function AwardsRow({
  t,
  clinic,
  doctor
}) {
  const awards = clinic?.awards || [];
  const insurance = clinic?.insurances || [];
  const payments = clinic?.paymentMethods || [];
  const emergency = clinic?.phoneEmergency || '';
  const hasAwards = awards.length > 0;
  const hasPayInfo = insurance.length > 0 || payments.length > 0;
  const hasEmergency = !!emergency;
  if (!hasAwards && !hasPayInfo && !hasEmergency) return null;
  const cols = [hasAwards, hasPayInfo, hasEmergency].filter(Boolean).length;
  const gridCols = cols === 3 ? '1.1fr 1fr 1fr' : cols === 2 ? '1fr 1fr' : '1fr';
  return /*#__PURE__*/React.createElement("section", {
    "data-screen-label": "08 Awards",
    style: {
      background: '#fff',
      paddingBlock: 80
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: gridCols,
      gap: 18
    },
    className: "awards-grid"
  }, hasAwards && /*#__PURE__*/React.createElement("div", {
    className: "reveal awards-card-light"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(I.Award, {
    size: 22,
    color: "var(--teal)"
  }), /*#__PURE__*/React.createElement("div", {
    className: "label",
    style: {
      color: 'var(--teal)',
      marginTop: 12
    }
  }, t('Awards & Press', 'पुरस्कार और प्रेस')), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 20,
      fontWeight: 800,
      color: 'var(--slate-900)',
      marginTop: 6,
      letterSpacing: '-0.01em'
    }
  }, t('Recognised by peers, ', 'सहकर्मियों ने सम्मानित किया, '), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--teal)'
    }
  }, t('trusted by press.', 'प्रेस पर चर्चित।'))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, awards.map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 900,
      color: 'var(--teal)',
      letterSpacing: '0.1em',
      minWidth: 40
    }
  }, a.year), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--slate-700)',
      lineHeight: 1.5
    }
  }, t(a.text, a.textHi))))))), hasPayInfo && /*#__PURE__*/React.createElement("div", {
    className: "reveal delay-1 card",
    style: {
      padding: 28
    }
  }, /*#__PURE__*/React.createElement(I.CreditCard, {
    size: 22,
    color: "var(--teal)"
  }), /*#__PURE__*/React.createElement("div", {
    className: "label",
    style: {
      color: 'var(--slate-500)',
      marginTop: 12
    }
  }, t('Insurance & Payment', 'बीमा और भुगतान')), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 18,
      fontWeight: 800,
      color: 'var(--slate-900)',
      marginTop: 4,
      letterSpacing: '-0.01em'
    }
  }, t('No surprise bills.', 'कोई छुपी फ़ीस नहीं।')), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: 'var(--slate-600)',
      marginTop: 8,
      lineHeight: 1.6
    }
  }, t('Estimates shared on WhatsApp before treatment. Receipts issued instantly.', 'इलाज से पहले अनुमान, तुरंत रसीदें।')), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6
    }
  }, [...payments, ...insurance].map(p => /*#__PURE__*/React.createElement("span", {
    key: p,
    className: "chip",
    style: {
      fontSize: 11.5,
      padding: '5px 10px'
    }
  }, p))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      padding: '10px 12px',
      borderRadius: 10,
      background: 'var(--teal-light)',
      border: '1px solid rgba(13,148,136,0.18)',
      fontSize: 12.5,
      color: 'var(--teal-dark)',
      fontWeight: 700,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(I.Check, {
    size: 14
  }), t('Cashless claims supported via partner TPAs', 'कैशलेस क्लेम TPA के माध्यम से'))), hasEmergency && /*#__PURE__*/React.createElement("div", {
    className: "reveal delay-2 card",
    style: {
      padding: 28,
      background: 'linear-gradient(135deg, #fef2f2 0%, #fff 100%)',
      border: '1px solid rgba(239,68,68,0.15)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 999,
      background: 'var(--danger)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(I.AlertCircle, {
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    className: "label",
    style: {
      color: 'var(--danger)'
    }
  }, t('Dental emergency', 'दंत आपातकाल'))), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 18,
      fontWeight: 800,
      color: 'var(--slate-900)',
      marginTop: 12,
      letterSpacing: '-0.01em'
    }
  }, t('Severe pain, swelling, knocked-out tooth?', 'तेज़ दर्द, सूजन, टूटा दाँत?')), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: 'var(--slate-600)',
      marginTop: 8,
      lineHeight: 1.6
    }
  }, t('Same-day emergency slots are held aside. Reach us directly.', 'आपातकाल के लिए स्लॉट हमेशा सुरक्षित।')), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: `tel:${emergency}`,
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 14px',
      borderRadius: 12,
      background: '#fff',
      border: '1px solid var(--slate-100)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(I.Phone, {
    size: 16,
    color: "var(--danger)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      color: 'var(--slate-900)'
    }
  }, emergency)), /*#__PURE__*/React.createElement("span", {
    className: "chip",
    style: {
      background: 'var(--danger)',
      color: '#fff',
      border: 'none',
      fontSize: 10,
      padding: '3px 8px',
      letterSpacing: '0.1em'
    }
  }, "24/7")))))), /*#__PURE__*/React.createElement("style", null, `@media (max-width: 980px){ .awards-grid{ grid-template-columns: 1fr !important; } }`));
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ({
  t,
  doctor,
  clinic
}) {
  const items = doctor?.faqs || [];
  if (!items.length) return null;
  const whatsapp = (clinic?.whatsapp || '').replace(/\D/g, '');
  return /*#__PURE__*/React.createElement("section", {
    id: "faq",
    "data-screen-label": "09 FAQ",
    style: {
      background: '#fff',
      paddingBlock: 100
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1.6fr',
      gap: 56
    },
    className: "faq-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "reveal"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section-eyebrow"
  }, /*#__PURE__*/React.createElement(I.MessageCircle, {
    size: 12
  }), "FAQ"), /*#__PURE__*/React.createElement("h2", {
    className: "section-title"
  }, t('Patient questions,', 'मरीज़ों के सवाल,'), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "hl"
  }, t('clear answers.', 'स्पष्ट जवाब।'))), /*#__PURE__*/React.createElement("p", {
    className: "section-sub"
  }, t("Can't find what you need? Ask on WhatsApp — replies usually within an hour.", 'जो चाहिए न मिले? व्हाट्सऐप पर भेजें।')), whatsapp && /*#__PURE__*/React.createElement("a", {
    href: `https://wa.me/${whatsapp}`,
    className: "btn-whatsapp",
    style: {
      marginTop: 22,
      padding: '12px 18px',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement(I.MessageCircle, {
    size: 14
  }), t('Ask on WhatsApp', 'व्हाट्सऐप पर पूछें'))), /*#__PURE__*/React.createElement("div", {
    className: "reveal delay-1"
  }, items.map((it, i) => /*#__PURE__*/React.createElement("details", {
    key: i,
    className: "faq-item",
    open: i === 0
  }, /*#__PURE__*/React.createElement("summary", null, /*#__PURE__*/React.createElement("span", {
    className: "q"
  }, t(it.q, it.qHi)), /*#__PURE__*/React.createElement("span", {
    className: "chev"
  }, /*#__PURE__*/React.createElement(I.ChevronDown, {
    size: 20
  }))), /*#__PURE__*/React.createElement("div", {
    className: "a"
  }, t(it.a, it.aHi))))))), /*#__PURE__*/React.createElement("style", null, `@media (max-width: 880px){ .faq-grid{ grid-template-columns: 1fr !important; gap: 36px !important; } }`));
}

// ─── Footer (LIGHT) ───────────────────────────────────────────────────────────
function Footer({
  t,
  doctor,
  clinic
}) {
  const name = doctor ? `${doctor.salutation || 'Dr.'} ${doctor.firstName || ''} ${doctor.lastName || ''}`.trim() : clinic?.name || '';
  const sub = doctor ? [doctor.specialty, clinic?.city].filter(Boolean).join(' · ') : clinic?.tagline || '';
  const phone = clinic?.phoneReception || '';
  const waRaw = (clinic?.whatsapp || '').replace(/\D/g, '');
  const email = clinic?.email || '';
  const mapsLink = clinic?.mapLat ? `https://maps.google.com/?q=${clinic.mapLat},${clinic.mapLng}` : '#';
  const photoUrl = doctor?.photoUrl || '';
  const firstName = doctor?.firstName || 'D';
  const clinicName = clinic?.name || 'Clinic';
  const year = new Date().getFullYear();
  return /*#__PURE__*/React.createElement("footer", {
    className: "footer-light",
    style: {
      paddingBlock: 64,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "container",
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '2fr 1fr 1fr 1fr',
      gap: 40
    },
    className: "footer-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, photoUrl ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      overflow: 'hidden',
      background: `var(--teal-light) url(${photoUrl}) center 25% / cover`,
      border: '1px solid var(--slate-200)'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    className: "avatar-init",
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      fontSize: 18
    }
  }, firstName[0]), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 900,
      letterSpacing: '-0.02em',
      color: 'var(--slate-900)'
    }
  }, name), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--slate-500)'
    }
  }, sub))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14,
      color: 'var(--slate-600)',
      marginTop: 16,
      lineHeight: 1.6,
      maxWidth: 360
    }
  }, t('Compassionate care, planned with you first.', 'दयालु देखभाल। हर इलाज पहले आपसे सहमत।')), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      display: 'flex',
      gap: 10
    }
  }, phone && /*#__PURE__*/React.createElement("a", {
    href: `tel:${phone}`,
    style: {
      width: 36,
      height: 36,
      borderRadius: 999,
      background: 'var(--slate-100)',
      color: 'var(--slate-700)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid var(--slate-200)'
    }
  }, /*#__PURE__*/React.createElement(I.Phone, {
    size: 14
  })), waRaw && /*#__PURE__*/React.createElement("a", {
    href: `https://wa.me/${waRaw}`,
    style: {
      width: 36,
      height: 36,
      borderRadius: 999,
      background: 'rgba(37,211,102,0.10)',
      color: 'var(--whatsapp)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid rgba(37,211,102,0.20)'
    }
  }, /*#__PURE__*/React.createElement(WaIcon, null)), email && /*#__PURE__*/React.createElement("a", {
    href: `mailto:${email}`,
    style: {
      width: 36,
      height: 36,
      borderRadius: 999,
      background: 'var(--slate-100)',
      color: 'var(--slate-700)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid var(--slate-200)'
    }
  }, /*#__PURE__*/React.createElement(I.Mail, {
    size: 14
  })), clinic?.mapLat && /*#__PURE__*/React.createElement("a", {
    href: mapsLink,
    target: "_blank",
    rel: "noreferrer",
    style: {
      width: 36,
      height: 36,
      borderRadius: 999,
      background: 'var(--slate-100)',
      color: 'var(--slate-700)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid var(--slate-200)'
    }
  }, /*#__PURE__*/React.createElement(I.MapPin, {
    size: 14
  })))), /*#__PURE__*/React.createElement(FooterCol, {
    t: t,
    title: t('Visit', 'विज़िट'),
    items: [{
      l: t('Book appointment', 'अपॉइंटमेंट'),
      h: '#book'
    }, {
      l: t('Clinic location', 'क्लिनिक स्थान'),
      h: '#clinic'
    }, {
      l: t('Services', 'सेवाएँ'),
      h: '#services'
    }, ...(clinic?.phoneEmergency ? [{
      l: t('Emergency', 'आपातकाल'),
      h: `tel:${clinic.phoneEmergency}`
    }] : [])]
  }), /*#__PURE__*/React.createElement(FooterCol, {
    t: t,
    title: t('About', 'परिचय'),
    items: [{
      l: t('Doctor', 'डॉक्टर'),
      h: '#about'
    }, {
      l: t('Qualifications', 'योग्यता'),
      h: '#about'
    }, {
      l: t('Reviews', 'समीक्षाएँ'),
      h: '#reviews'
    }, {
      l: t('Awards', 'पुरस्कार'),
      h: '#'
    }]
  }), /*#__PURE__*/React.createElement(FooterCol, {
    t: t,
    title: t('Trust', 'विश्वास'),
    items: [{
      l: t('DPDP Act', 'DPDP अधिनियम'),
      h: '#'
    }, {
      l: t('Privacy', 'गोपनीयता'),
      h: '#'
    }, {
      l: t('Sterilization', 'स्वच्छता'),
      h: '#'
    }, {
      l: 'FAQ',
      h: '#faq'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 48,
      paddingTop: 24,
      borderTop: '1px solid var(--slate-200)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--slate-500)'
    }
  }, "\xA9 ", year, " ", clinicName, " \xB7 ", t('All rights reserved', 'सर्वाधिकार सुरक्षित')), /*#__PURE__*/React.createElement("a", {
    href: "https://hellohospital.in",
    target: "_blank",
    rel: "noreferrer",
    className: "hh-powered"
  }, /*#__PURE__*/React.createElement(HHMark, {
    size: 18
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--slate-900)'
    }
  }, "Hello"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--teal)'
    }
  }, "Hospital")), /*#__PURE__*/React.createElement("span", {
    className: "hh-verified",
    style: {
      padding: '3px 8px',
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement(I.Verified, {
    size: 11
  }), t('Verified', 'सत्यापित'))))), /*#__PURE__*/React.createElement("style", null, `@media (max-width: 880px){ .footer-grid{ grid-template-columns: 1fr 1fr !important; gap: 32px !important; } }`));
}
function FooterCol({
  t,
  title,
  items
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "label",
    style: {
      color: 'var(--teal)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i.l,
    href: i.h,
    style: {
      fontSize: 13.5,
      color: 'var(--slate-600)',
      transition: 'color 0.15s'
    },
    onMouseEnter: e => e.target.style.color = 'var(--teal)',
    onMouseLeave: e => e.target.style.color = 'var(--slate-600)'
  }, i.l))));
}
window.About = About;
window.Qualifications = Qualifications;
window.Services = Services;
window.Reviews = Reviews;
window.Clinic = Clinic;
window.AwardsRow = AwardsRow;
window.FAQ = FAQ;
window.Footer = Footer;
window.GoogleG = GoogleG;
})();

/* ═══ floats.jsx ═══ */
(function(){
// ─── Floating widgets: WhatsApp chatbot, Share/QR, Mobile sticky CTA ──────────
// Wired to doctor/clinic data from HH.data
const {
  useState,
  useEffect
} = React;

// ─── WhatsApp Chatbot ─────────────────────────────────────────────────────────
function Chatbot({
  t,
  doctor,
  clinic
}) {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState('intro');
  const [history, setHistory] = useState([]);
  const [inputText, setInputText] = useState('');
  const chatbot = doctor?.chatbot || {};
  const enabled = chatbot.enabled !== false && doctor?.sections?.chatbot !== false;
  const whatsapp = (clinic?.whatsapp || '').replace(/\D/g, '') || (clinic?.phoneReception || '').replace(/\D/g, '');
  const firstName = doctor?.firstName || 'the doctor';
  const clinicName = clinic?.name || 'the clinic';
  const welcomeMsg = t(chatbot.welcome || `Hi! I'm the booking assistant for ${firstName}'s clinic. I'll do a quick triage and then hand you over on WhatsApp.`, chatbot.welcomeHi || `नमस्ते! मैं ${firstName} की क्लिनिक की बुकिंग सहायक हूँ।`);
  const photoUrl = doctor?.photoUrl || '';
  const intents = (chatbot.intents || [{
    label: 'Tooth pain',
    followUp: 'Sorry to hear. How long has it been hurting?'
  }, {
    label: 'Want a cleaning',
    followUp: 'Great. Is this your first time at the clinic?'
  }, {
    label: 'Cost question',
    followUp: 'Of course. Which treatment do you have in mind?'
  }, {
    label: 'For my child',
    followUp: 'Wonderful. How old is your little one?'
  }, {
    label: 'Emergency',
    followUp: "I'm flagging this as urgent. What happened?"
  }]).map(it => ({
    label: t(it.label, it.labelHi),
    followUp: t(it.followUp, it.followUpHi)
  }));
  const urgencies = [{
    label: t('Mild — within a week is fine', 'हल्की — एक हफ्ते में')
  }, {
    label: t('Bothering me daily', 'रोज़ परेशान करता है')
  }, {
    label: t('Urgent — today if possible', 'अति आवश्यक — आज ही')
  }];
  if (!enabled) return null;
  useEffect(() => {
    if (open && history.length === 0) {
      setTimeout(() => setHistory([{
        who: 'bot',
        text: welcomeMsg
      }]), 300);
      setTimeout(() => setHistory(h => [...h, {
        who: 'bot',
        text: t("What's going on? Tap one of the options below or type freely.", 'क्या हो रहा है? नीचे एक चुनें या टाइप करें।')
      }]), 1100);
    }
  }, [open]);
  const pickIntent = intent => {
    setHistory(h => [...h, {
      who: 'user',
      text: intent.label
    }]);
    setStage('urgency');
    setTimeout(() => setHistory(h => [...h, {
      who: 'bot',
      text: intent.followUp
    }]), 700);
  };
  const pickUrgency = urgency => {
    setHistory(h => [...h, {
      who: 'user',
      text: urgency.label
    }]);
    setStage('handoff');
    setTimeout(() => setHistory(h => [...h, {
      who: 'bot',
      text: t(`Got it. Connecting you to ${firstName} on WhatsApp now — usually replies within an hour.`, `समझ गई। अब ${firstName} से WhatsApp पर जोड़ रही हूँ।`)
    }]), 700);
  };
  const handleSend = e => {
    e.preventDefault();
    const query = inputText.trim();
    if (!query) return;
    setHistory(h => [...h, {
      who: 'user',
      text: query
    }]);
    setInputText('');
    setTimeout(() => setHistory(h => [...h, {
      who: 'bot',
      text: t(`Thanks! I'll pass that to ${firstName} on WhatsApp. Click the button below to continue.`, `धन्यवाद! WhatsApp पर भेज रही हूँ।`)
    }]), 800);
    setStage('handoff');
  };
  const waMsg = encodeURIComponent(t(`Hello Dr. ${firstName}! I was chatting with your booking assistant and have a question about my dental health.`, `नमस्ते डॉ. ${firstName}! आपकी बुकिंग सहायक से बात की। कुछ पूछना था।`));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      bottom: 24,
      right: 24,
      zIndex: 900,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: 12
    }
  }, open && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 340,
      maxHeight: 480,
      borderRadius: 20,
      background: '#fff',
      border: '1px solid var(--slate-200)',
      boxShadow: '0 20px 60px -12px rgba(15,23,42,0.22)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      animation: 'fadeInUp 0.2s ease'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--teal)',
      color: '#fff',
      padding: '14px 18px',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, photoUrl ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: '50%',
      overflow: 'hidden',
      flexShrink: 0,
      border: '2px solid rgba(255,255,255,0.4)',
      background: `var(--teal-light) url(${photoUrl}) center / cover`
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.2)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 16,
      fontWeight: 800,
      flexShrink: 0
    }
  }, firstName[0] || 'D'), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 800,
      letterSpacing: '-0.01em'
    }
  }, t('Booking Assistant', 'बुकिंग सहायक')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      opacity: 0.8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: '#4ade80',
      display: 'inline-block',
      marginRight: 4
    }
  }), t('Online', 'ऑनलाइन'))), /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(false),
    style: {
      background: 'rgba(255,255,255,0.15)',
      border: 'none',
      color: '#fff',
      width: 28,
      height: 28,
      borderRadius: '50%',
      cursor: 'pointer',
      fontSize: 16,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: 14,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      maxHeight: 220
    }
  }, history.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      justifyContent: m.who === 'user' ? 'flex-end' : 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: '82%',
      padding: '8px 12px',
      borderRadius: m.who === 'user' ? '14px 14px 4px 14px' : '4px 14px 14px 14px',
      background: m.who === 'user' ? 'var(--teal)' : 'var(--slate-100)',
      color: m.who === 'user' ? '#fff' : 'var(--slate-900)',
      fontSize: 13,
      lineHeight: 1.45
    }
  }, m.text)))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 14px',
      borderTop: '1px solid var(--slate-100)'
    }
  }, stage === 'intro' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6
    }
  }, intents.map((it, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => pickIntent(it),
    style: {
      padding: '5px 11px',
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 700,
      border: '1.5px solid var(--teal)',
      color: 'var(--teal)',
      background: 'var(--teal-light)',
      cursor: 'pointer'
    }
  }, it.label))), stage === 'urgency' && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, urgencies.map((u, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => pickUrgency(u),
    style: {
      padding: '7px 12px',
      borderRadius: 10,
      fontSize: 12.5,
      fontWeight: 700,
      border: '1.5px solid var(--slate-200)',
      color: 'var(--slate-700)',
      background: '#fff',
      cursor: 'pointer',
      textAlign: 'left'
    }
  }, u.label))), stage === 'handoff' && whatsapp && /*#__PURE__*/React.createElement("a", {
    href: `https://wa.me/${whatsapp}?text=${waMsg}`,
    target: "_blank",
    rel: "noreferrer",
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      padding: '10px 18px',
      borderRadius: 12,
      fontSize: 13,
      fontWeight: 800,
      background: '#25d366',
      color: '#fff',
      textDecoration: 'none'
    }
  }, /*#__PURE__*/React.createElement(WaIcon, null), " ", t('Continue on WhatsApp', 'WhatsApp पर जारी रखें')), stage === 'intro' && /*#__PURE__*/React.createElement("form", {
    onSubmit: handleSend,
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: inputText,
    onChange: e => setInputText(e.target.value),
    placeholder: t('Type a message...', 'संदेश लिखें...'),
    style: {
      flex: 1,
      padding: '8px 12px',
      borderRadius: 10,
      fontSize: 13,
      border: '1.5px solid var(--slate-200)',
      outline: 'none',
      fontFamily: 'inherit'
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    style: {
      padding: '8px 12px',
      borderRadius: 10,
      background: 'var(--teal)',
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      fontSize: 13
    }
  }, /*#__PURE__*/React.createElement(I.Send, {
    size: 14
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 14px 10px',
      textAlign: 'center',
      fontSize: 10.5,
      color: 'var(--slate-400)',
      borderTop: '1px solid var(--slate-100)'
    }
  }, /*#__PURE__*/React.createElement(I.Shield, {
    size: 10
  }), " ", t('Protocol-driven · DPDP compliant', 'DPDP अनुपालित'), "\xA0\xB7\xA0", /*#__PURE__*/React.createElement(HHMark, {
    size: 10
  }), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 800
    }
  }, "HH"))), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setOpen(o => !o);
    },
    style: {
      width: 54,
      height: 54,
      borderRadius: '50%',
      background: open ? 'var(--slate-700)' : '#25d366',
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      boxShadow: '0 6px 24px -6px rgba(37,211,102,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: 22,
      transition: 'all 0.2s'
    }
  }, open ? '×' : /*#__PURE__*/React.createElement(WaIcon, null))), /*#__PURE__*/React.createElement("style", null, `@keyframes fadeInUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }`));
}

// ─── Share Modal ──────────────────────────────────────────────────────────────
function ShareModal({
  open,
  onClose,
  t,
  doctor,
  clinic
}) {
  if (!open) return null;
  const name = doctor ? `${doctor.salutation || 'Dr.'} ${doctor.firstName || ''} ${doctor.lastName || ''}`.trim() : clinic?.name || '';
  const specialty = doctor?.specialty || '';
  const city = clinic?.city || '';
  const url = window.location.href.split('?')[0];
  const shareText = t(`Book an appointment with ${name}, ${specialty} in ${city}`, `${name} से अपॉइंटमेंट बुक करें`);
  const shareLinks = [{
    icon: '💬',
    label: 'WhatsApp',
    bg: '#25d366',
    href: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + url)}`
  }, {
    icon: '📘',
    label: 'Facebook',
    bg: '#1877f2',
    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
  }, {
    icon: '🐦',
    label: 'Twitter',
    bg: '#1da1f2',
    href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`
  }, {
    icon: '📧',
    label: 'Email',
    bg: '#ea4335',
    href: `mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(url)}`
  }];
  const copyLink = () => {
    navigator.clipboard?.writeText(url).then(() => {
      const btn = document.getElementById('copy-link-btn');
      if (btn) {
        btn.textContent = '✅ Copied!';
        setTimeout(() => {
          btn.textContent = t('Copy link', 'लिंक कॉपी करें');
        }, 2000);
      }
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(15,23,42,0.5)',
      backdropFilter: 'blur(4px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: '#fff',
      borderRadius: 24,
      padding: 28,
      maxWidth: 400,
      width: '100%',
      boxShadow: '0 30px 80px -20px rgba(15,23,42,0.30)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      position: 'absolute',
      top: 16,
      right: 16,
      width: 32,
      height: 32,
      borderRadius: '50%',
      background: 'var(--slate-100)',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--slate-500)',
      fontSize: 18
    }
  }, "\xD7"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 800,
      color: 'var(--teal)',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      marginBottom: 8
    }
  }, t('Share profile', 'प्रोफ़ाइल शेयर करें')), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 20,
      fontWeight: 900,
      color: 'var(--slate-900)',
      letterSpacing: '-0.02em',
      marginBottom: 6
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--slate-500)',
      marginBottom: 20
    }
  }, [specialty, city].filter(Boolean).join(' · ')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10,
      marginBottom: 16
    }
  }, shareLinks.map(s => /*#__PURE__*/React.createElement("a", {
    key: s.label,
    href: s.href,
    target: "_blank",
    rel: "noreferrer",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 14px',
      borderRadius: 12,
      background: s.bg,
      color: '#fff',
      fontSize: 13,
      fontWeight: 700,
      textDecoration: 'none'
    }
  }, s.icon, " ", s.label))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      padding: '10px 14px',
      borderRadius: 12,
      background: 'var(--slate-50)',
      border: '1px solid var(--slate-200)'
    }
  }, /*#__PURE__*/React.createElement("input", {
    readOnly: true,
    value: url,
    style: {
      flex: 1,
      border: 'none',
      background: 'transparent',
      fontSize: 12,
      color: 'var(--slate-600)',
      outline: 'none',
      fontFamily: 'inherit'
    }
  }), /*#__PURE__*/React.createElement("button", {
    id: "copy-link-btn",
    onClick: copyLink,
    style: {
      padding: '5px 12px',
      borderRadius: 8,
      background: 'var(--slate-900)',
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      fontSize: 12,
      fontWeight: 700,
      whiteSpace: 'nowrap'
    }
  }, t('Copy link', 'लिंक कॉपी करें')))));
}

// ─── Mobile CTA ───────────────────────────────────────────────────────────────
function MobileCTA({
  t,
  doctor
}) {
  const [show, setShow] = useState(false);
  const whatsapp = (window.HH?.data?.clinic?.whatsapp || '').replace(/\D/g, '');
  useEffect(() => {
    const h = () => setShow(window.scrollY > 200);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  if (!show) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 800,
      background: '#fff',
      borderTop: '1px solid var(--slate-200)',
      padding: '10px 16px 10px',
      boxShadow: '0 -8px 24px -8px rgba(15,23,42,0.12)',
      display: 'flex',
      gap: 10
    },
    className: "only-mobile"
  }, doctor?.sections?.booking !== false && /*#__PURE__*/React.createElement("a", {
    href: "#book",
    className: "btn-primary",
    style: {
      flex: 1,
      textAlign: 'center',
      padding: '13px 12px',
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement(I.Calendar, {
    size: 16
  }), " ", t('Book appointment', 'अपॉइंटमेंट बुक करें')), whatsapp && /*#__PURE__*/React.createElement("a", {
    href: `https://wa.me/${whatsapp}`,
    target: "_blank",
    rel: "noreferrer",
    className: "btn-whatsapp",
    style: {
      padding: '13px 14px'
    }
  }, /*#__PURE__*/React.createElement(WaIcon, null)));
}
window.Chatbot = Chatbot;
window.ShareModal = ShareModal;
window.MobileCTA = MobileCTA;
})();

/* ═══ app.jsx ═══ */
(function(){
// ─── Main App — Data-Driven ───────────────────────────────────────────────────
// Reads from window.HH.data (set in data.js). Subscribes to hh:data-changed events.
// Passes doctor + clinic props to all child components.
const {
  useState,
  useEffect
} = React;

// ─── useHHData hook ──────────────────────────────────────────────────────────
function useHHData() {
  const [data, setData] = useState(() => {
    // Initialise from HH.data (data.js must load before app.jsx)
    return window.HH && window.HH.data ? {
      ...window.HH.data
    } : {};
  });
  useEffect(() => {
    const handler = () => {
      if (window.HH && window.HH.data) {
        setData({
          ...window.HH.data
        });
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
  const doctor = window.HH && window.HH.getDoctorFromUrl(hhData) || (hhData.doctors || [])[0] || {};
  const brand = clinic.brand || {};
  const sections = doctor.sections || {};

  // Lang: initialise from brand or browser preference
  const [lang, setLang] = useState(() => {
    if (brand.bilingualEnabled === false) return 'en';
    return (navigator.language || 'en').startsWith('hi') ? 'hi' : 'en';
  });
  const [shareOpen, setShareOpen] = useState(false);

  // Tweaks: kept for the design-panel overlay (design-time tool)
  const TWEAK_DEFAULTS = {
    accent: brand.accentColor || 'teal',
    greeting: 'namaste',
    showFloatCards: true,
    displayFont: brand.displayFont || 'inter'
  };
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Reveal animations
  useReveal();

  // Apply accent palette
  useEffect(() => {
    const accentKey = brand.accentColor || tweaks.accent;
    const palettes = {
      teal: {
        c: '#0d9488',
        d: '#0f766e',
        a: '#2dd4bf',
        l: '#f0fdfa'
      },
      indigo: {
        c: '#4f46e5',
        d: '#4338ca',
        a: '#818cf8',
        l: '#eef2ff'
      },
      navy: {
        c: '#1e3a8a',
        d: '#1e40af',
        a: '#60a5fa',
        l: '#eff6ff'
      },
      gold: {
        c: '#b48a3c',
        d: '#92702c',
        a: '#d4a85c',
        l: '#fdf8e9'
      },
      rose: {
        c: '#be185d',
        d: '#9d174d',
        a: '#f472b6',
        l: '#fdf2f8'
      }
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
  const show = key => sections[key] !== false;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(TopNav, {
    lang: lang,
    setLang: setLang,
    t: t,
    onShare: () => setShareOpen(true),
    doctor: doctor,
    clinic: clinic
  }), /*#__PURE__*/React.createElement(Hero, {
    t: t,
    tweaks: tweaks,
    doctor: doctor,
    clinic: clinic
  }), show('trustStrip') && /*#__PURE__*/React.createElement(TrustStrip, {
    t: t,
    doctor: doctor,
    clinic: clinic
  }), show('about') && /*#__PURE__*/React.createElement(About, {
    t: t,
    doctor: doctor
  }), show('qualifications') && /*#__PURE__*/React.createElement(Qualifications, {
    t: t,
    doctor: doctor
  }), show('services') && /*#__PURE__*/React.createElement(Services, {
    t: t,
    doctor: doctor,
    clinic: clinic
  }), show('reviews') && /*#__PURE__*/React.createElement(Reviews, {
    t: t,
    doctor: doctor
  }), show('clinic') && /*#__PURE__*/React.createElement(Clinic, {
    t: t,
    clinic: clinic
  }), show('awards') && /*#__PURE__*/React.createElement(AwardsRow, {
    t: t,
    clinic: clinic,
    doctor: doctor
  }), show('faq') && /*#__PURE__*/React.createElement(FAQ, {
    t: t,
    doctor: doctor,
    clinic: clinic
  }), /*#__PURE__*/React.createElement(Footer, {
    t: t,
    doctor: doctor,
    clinic: clinic
  }), show('chatbot') && /*#__PURE__*/React.createElement(Chatbot, {
    t: t,
    doctor: doctor,
    clinic: clinic
  }), show('mobileCTA') && doctor?.sections?.booking !== false && /*#__PURE__*/React.createElement(MobileCTA, {
    t: t,
    doctor: doctor
  }), show('shareModal') && /*#__PURE__*/React.createElement(ShareModal, {
    open: shareOpen,
    onClose: () => setShareOpen(false),
    t: t,
    doctor: doctor,
    clinic: clinic
  }), /*#__PURE__*/React.createElement(TweaksPanel, {
    title: `${doctor.firstName ? 'Dr. ' + doctor.firstName : 'Clinic'} · Tweaks`
  }, /*#__PURE__*/React.createElement(TweakSection, {
    label: "Brand"
  }), /*#__PURE__*/React.createElement(TweakColor, {
    label: "Accent color",
    options: ['#0d9488', '#4f46e5', '#1e3a8a', '#b48a3c', '#be185d'],
    value: {
      teal: '#0d9488',
      indigo: '#4f46e5',
      navy: '#1e3a8a',
      gold: '#b48a3c',
      rose: '#be185d'
    }[tweaks.accent] || '#0d9488',
    onChange: hex => {
      const map = {
        '#0d9488': 'teal',
        '#4f46e5': 'indigo',
        '#1e3a8a': 'navy',
        '#b48a3c': 'gold',
        '#be185d': 'rose'
      };
      setTweak('accent', map[hex] || 'teal');
    }
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Hero"
  }), /*#__PURE__*/React.createElement(TweakRadio, {
    label: "Greeting",
    value: tweaks.greeting,
    options: ['namaste', 'meet', 'hello'],
    onChange: v => setTweak('greeting', v)
  }), /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Floating cards in hero",
    value: tweaks.showFloatCards,
    onChange: v => setTweak('showFloatCards', v)
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Type"
  }), /*#__PURE__*/React.createElement(TweakRadio, {
    label: "Display font",
    value: tweaks.displayFont,
    options: ['inter', 'serif'],
    onChange: v => setTweak('displayFont', v)
  })));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})();
