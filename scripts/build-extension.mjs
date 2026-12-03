import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const EXT_DIR = path.join(ROOT, 'chrome-extension');
const ICONS_DIR = path.join(EXT_DIR, 'icons');
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));

fs.mkdirSync(ICONS_DIR, { recursive: true });

// Minimal valid PNG generator (solid emerald/blue gradient badge)
function createPngIcon(size) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  function crc32(buf) {
    let c = 0xffffffff;
    for (let i = 0; i < buf.length; i++) {
      c ^= buf[i];
      for (let k = 0; k < 8; k++) {
        c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
      }
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function chunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, 'ascii');
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const rawData = Buffer.alloc(size * (size * 4 + 1));
  const center = size / 2;
  const radius = size * 0.42;

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    rawData[rowStart] = 0; // filter type 0
    for (let x = 0; x < size; x++) {
      const idx = rowStart + 1 + x * 4;
      const dx = x - center;
      const dy = y - center;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist <= radius) {
        // Emerald / Indigo rounded badge
        rawData[idx] = 16;     // R
        rawData[idx + 1] = 185; // G
        rawData[idx + 2] = 129; // B
        rawData[idx + 3] = 255; // A
      } else {
        rawData[idx] = 17;
        rawData[idx + 1] = 24;
        rawData[idx + 2] = 39;
        rawData[idx + 3] = 255;
      }
    }
  }

  const idat = zlib.deflateSync(rawData);
  const iend = Buffer.alloc(0);

  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', iend)
  ]);
}

for (const size of [16, 48, 128]) {
  fs.writeFileSync(path.join(ICONS_DIR, `icon${size}.png`), createPngIcon(size));
}

// 1. manifest.json (Manifest V3, zero permissions needed = instant Chrome Web Store approval)
const manifest = {
  manifest_version: 3,
  name: "FeeCompass: Stripe, PayPal, Shopify & Freelance Fee Calculator",
  short_name: "FeeCompass",
  version: "1.0.0",
  description: "Instant payment gateway, marketplace & VAT/IVA reverse fee calculator (Stripe, PayPal, Shopify, Upwork, Etsy, Amazon FBA, Hotmart).",
  icons: {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  },
  action: {
    default_popup: "popup.html",
    default_title: "FeeCompass Calculator (EN / ES)"
  }
};

fs.writeFileSync(path.join(EXT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

// 2. popup.html
const popupHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>FeeCompass Quick Calculator</title>
  <link rel="stylesheet" href="popup.css">
</head>
<body>
  <header class="top-bar">
    <a href="https://feecompass.netlify.app/" target="_blank" rel="noopener" class="brand">
      🧭 Fee<span>Compass</span>
    </a>
    <button type="button" id="lang-btn" class="lang-btn">ES / EN</button>
  </header>

  <main class="container">
    <form id="ext-calc-form">
      <div class="row-2">
        <div class="field">
          <label for="platform-select" id="lbl-platform">Platform</label>
          <select id="platform-select" name="platform"></select>
        </div>
        <div class="field">
          <label for="country-select" id="lbl-country">Market / Tax</label>
          <select id="country-select" name="country"></select>
        </div>
      </div>

      <div class="field">
        <label for="amount-input" id="lbl-amount">Sale / Invoice Amount</label>
        <input type="text" id="amount-input" name="amount" inputmode="decimal"
               autocorrect="off" autocapitalize="off" spellcheck="false" value="100">
      </div>

      <fieldset class="scope-box">
        <legend id="lbl-scope">Transaction Type</legend>
        <div class="radio-row">
          <label class="radio-pill">
            <input type="radio" name="scope" value="domestic" checked>
            <span id="lbl-dom">Domestic</span>
          </label>
          <label class="radio-pill">
            <input type="radio" name="scope" value="intl">
            <span id="lbl-intl">International (+FX)</span>
          </label>
        </div>
      </fieldset>
    </form>

    <section class="results-card" aria-live="polite">
      <div class="net-box">
        <span class="net-label" id="lbl-net">Net Payout You Receive</span>
        <strong class="net-value" id="out-net">$0.00</strong>
      </div>

      <ul class="breakdown">
        <li>
          <span id="lbl-fee">Platform Fee:</span>
          <strong id="out-fee">-$0.00</strong>
        </li>
        <li>
          <span id="lbl-tax">Local Tax on Fee:</span>
          <strong id="out-tax">-$0.00</strong>
        </li>
        <li class="reverse-row">
          <span id="lbl-reverse">💡 Charge for 100% Net:</span>
          <strong id="out-reverse">$0.00</strong>
        </li>
      </ul>
    </section>

    <div class="cta-stack">
      <a id="cta-pro" href="https://omaderan.gumroad.com/l/tblos?wanted=true" target="_blank" rel="noopener" class="btn-pro">
        📊 Download Pro Excel + Notion Pack ($9) →
      </a>
      <a id="cta-web" href="https://feecompass.netlify.app/" target="_blank" rel="noopener" class="btn-web">
        Open Full Breakdown Table on Web ↗
      </a>
    </div>
  </main>

  <script src="popup.js"></script>
</body>
</html>`;

fs.writeFileSync(path.join(EXT_DIR, 'popup.html'), popupHtml);

// 3. popup.css
const popupCss = `:root {
  --bg: #0b0f19;
  --card: #111827;
  --border: #1f2937;
  --text: #f9fafb;
  --muted: #9ca3af;
  --accent: #3b82f6;
  --emerald: #10b981;
  --amber: #f59e0b;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  width: 360px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  padding-bottom: 12px;
}
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  background: var(--card);
  border-bottom: 1px solid var(--border);
}
.brand {
  color: var(--text);
  font-weight: 800;
  font-size: 15px;
  text-decoration: none;
}
.brand span { color: var(--emerald); }
.lang-btn {
  background: #1f2937;
  color: var(--text);
  border: 1px solid #374151;
  border-radius: 99px;
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}
.container { padding: 12px 14px 0; }
.row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.field { margin-bottom: 10px; }
label {
  display: block;
  font-size: 11px;
  font-weight: 600;
  color: #d1d5db;
  margin-bottom: 4px;
}
select, input[type="text"] {
  width: 100%;
  padding: 7px 9px;
  border-radius: 6px;
  border: 1px solid #374151;
  background: #090d16;
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
}
.scope-box {
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 6px 10px 8px;
  margin-bottom: 10px;
}
legend {
  font-size: 11px;
  font-weight: 600;
  color: var(--muted);
  padding: 0 4px;
}
.radio-row {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}
.radio-pill {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 5px;
  background: #090d16;
  border: 1px solid #374151;
  padding: 5px 8px;
  border-radius: 5px;
  font-size: 11.5px;
  cursor: pointer;
}
.results-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 10px 12px;
  margin-bottom: 10px;
}
.net-box {
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 7px;
  padding: 8px 10px;
  margin-bottom: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.net-label { font-size: 11px; color: var(--muted); font-weight: 600; }
.net-value { font-size: 18px; color: var(--emerald); font-weight: 800; }
.breakdown { list-style: none; font-size: 12px; }
.breakdown li {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
  border-bottom: 1px dashed rgba(255,255,255,0.06);
}
.reverse-row strong { color: var(--amber); }
.cta-stack { display: flex; flex-direction: column; gap: 6px; }
.btn-pro {
  display: block;
  text-align: center;
  background: var(--emerald);
  color: #052e16;
  font-weight: 800;
  font-size: 12px;
  padding: 8px 10px;
  border-radius: 6px;
  text-decoration: none;
}
.btn-web {
  display: block;
  text-align: center;
  color: var(--accent);
  font-size: 11.5px;
  font-weight: 600;
  text-decoration: none;
  padding: 4px;
}
`;

fs.writeFileSync(path.join(EXT_DIR, 'popup.css'), popupCss);

// 4. popup.js with embedded catalog data
const popupJs = `const DATA = ${JSON.stringify({
  platforms: catalog.platforms,
  countries: catalog.countries,
  affiliates: catalog.affiliates
})};

let lang = 'es';

const platSelect = document.getElementById('platform-select');
const countrySelect = document.getElementById('country-select');
const amountInput = document.getElementById('amount-input');
const form = document.getElementById('ext-calc-form');
const langBtn = document.getElementById('lang-btn');

function populateSelects() {
  const curPlat = platSelect.value || 'stripe';
  const curCountry = countrySelect.value || 'mx';

  platSelect.innerHTML = DATA.platforms
    .map(p => \`<option value="\${p.id}">\${p.name} (\${p.domesticRate}%)</option>\`)
    .join('');

  countrySelect.innerHTML = DATA.countries
    .map(c => \`<option value="\${c.id}">\${c.flag} \${c.name[lang]} (\${c.currency})</option>\`)
    .join('');

  platSelect.value = curPlat;
  countrySelect.value = curCountry;
}

function updateLabels() {
  const isEs = lang === 'es';
  document.getElementById('lbl-platform').textContent = isEs ? 'Plataforma' : 'Platform';
  document.getElementById('lbl-country').textContent = isEs ? 'País / Impuesto' : 'Market / Tax';
  document.getElementById('lbl-amount').textContent = isEs ? 'Monto de Venta / Factura' : 'Sale / Invoice Amount';
  document.getElementById('lbl-scope').textContent = isEs ? 'Origen del Pago' : 'Transaction Scope';
  document.getElementById('lbl-dom').textContent = isEs ? 'Nacional' : 'Domestic';
  document.getElementById('lbl-intl').textContent = isEs ? 'Internacional (+FX)' : 'International (+FX)';
  document.getElementById('lbl-net').textContent = isEs ? 'Recibes Neto:' : 'Net Payout:';
  document.getElementById('lbl-reverse').textContent = isEs ? '💡 Cobra esto para recibir 100%:' : '💡 Charge for 100% Net:';
  document.getElementById('cta-pro').textContent = isEs
    ? '📊 Descargar Plantilla Excel + Notion ($9 USD) →'
    : '📊 Download Pro Excel + Notion Pack ($9) →';
  document.getElementById('cta-web').textContent = isEs
    ? 'Ver Tabla Completa en la Web ↗'
    : 'Open Full Breakdown Table on Web ↗';
}

function calculate() {
  const plat = DATA.platforms.find(p => p.id === platSelect.value) || DATA.platforms[0];
  const country = DATA.countries.find(c => c.id === countrySelect.value) || DATA.countries[0];
  const raw = parseFloat(String(amountInput.value).replace(',', '.')) || 0;
  const scope = new FormData(form).get('scope') || 'domestic';

  const fixedLocal = +(plat.fixedFeeUSD * country.fxToUSD).toFixed(2);
  const extraIntl = plat.internationalBonusRate + plat.fxConversionRate;
  const pctRate = (plat.domesticRate + (scope === 'intl' ? extraIntl : 0)) / 100;
  const taxMult = country.taxRate / 100;

  const fee = raw > 0 ? (raw * pctRate + fixedLocal) : 0;
  const tax = fee * taxMult;
  const net = Math.max(0, raw - fee - tax);
  const denom = 1 - pctRate * (1 + taxMult);
  const reverse = (raw > 0 && denom > 0) ? ((raw + fixedLocal * (1 + taxMult)) / denom) : 0;

  const fmt = n => country.symbol + n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  document.getElementById('lbl-fee').textContent = \`\${plat.name} (\${(pctRate * 100).toFixed(2)}%):\`;
  document.getElementById('lbl-tax').textContent = \`\${country.taxName[lang]} (\${country.taxRate}%):\`;
  document.getElementById('out-net').textContent = \`\${fmt(net)} \${country.currency}\`;
  document.getElementById('out-fee').textContent = \`-\${fmt(fee)}\`;
  document.getElementById('out-tax').textContent = \`-\${fmt(tax)}\`;
  document.getElementById('out-reverse').textContent = \`\${fmt(reverse)} \${country.currency}\`;

  const slug = lang === 'es'
    ? \`/es/calculadora-comisiones-\${plat.id}-\${country.id}/\`
    : \`/en/\${plat.id}-fee-calculator-\${country.id}/\`;
  document.getElementById('cta-web').href = \`https://feecompass.netlify.app\${slug}\`;
}

langBtn.addEventListener('click', () => {
  lang = lang === 'es' ? 'en' : 'es';
  populateSelects();
  updateLabels();
  calculate();
});

form.addEventListener('input', calculate);
form.addEventListener('change', calculate);

populateSelects();
updateLabels();
calculate();
`;

fs.writeFileSync(path.join(EXT_DIR, 'popup.js'), popupJs);
console.log('✅ Built Chrome Extension (Manifest V3) in ' + EXT_DIR);
