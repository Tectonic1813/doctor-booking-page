/**
 * build.js — Compiles all JSX source files into a single bundle.js
 * Run: node build.js
 * Output: bundle.js (served by the Node HTTP server)
 */
const fs   = require('fs');
const path = require('path');
const babel = require('@babel/core');

const ROOT = __dirname;
const OUT  = path.join(ROOT, 'bundle.js');

// Files to compile IN ORDER (dependency order matters)
const JSX_FILES = [
  'icons.jsx',
  'tweaks-panel.jsx',
  'hero-nav.jsx',
  'booking.jsx',
  'sections.jsx',
  'floats.jsx',
  'app.jsx',
];

const BABEL_OPTIONS = {
  presets: [
    ['@babel/preset-react', { runtime: 'classic' }],
    ['@babel/preset-env', {
      targets: { browsers: ['last 2 Chrome versions'] },
      modules: false,
    }],
  ],
  sourceType: 'script',
};

let bundle = `/* Auto-generated bundle — do not edit directly. Run: node build.js */\n"use strict";\n\n`;

let hasError = false;

for (const file of JSX_FILES) {
  const srcPath = path.join(ROOT, file);
  if (!fs.existsSync(srcPath)) {
    console.error(`❌ Missing: ${file}`);
    hasError = true;
    continue;
  }

  const src = fs.readFileSync(srcPath, 'utf8');

  try {
    const result = babel.transformSync(src, {
      ...BABEL_OPTIONS,
      filename: file,
    });

    bundle += `\n/* ═══ ${file} ═══ */\n`;
    bundle += `(function(){\n${result.code}\n})();\n`;

    console.log(`✅ Compiled: ${file}`);
  } catch (err) {
    console.error(`❌ Error in ${file}:\n   ${err.message}`);
    hasError = true;
  }
}

if (!hasError) {
  fs.writeFileSync(OUT, bundle, 'utf8');
  console.log(`\n🎉 bundle.js written (${(bundle.length / 1024).toFixed(1)} KB)`);
} else {
  console.error('\n⚠️  Build failed — bundle.js NOT updated');
  process.exit(1);
}
