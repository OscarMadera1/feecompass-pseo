import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const ASSETS = path.join(ROOT, 'assets');
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/catalog.json'), 'utf8'));

// High-intent head-to-head platform comparisons (massive commercial search volume & fast indexing)
const COMPARISONS = [
  { id: 'stripe-vs-paypal', a: 'stripe', b: 'paypal', country: 'us', esCountry: 'mx' },
  { id: 'shopify-vs-etsy', a: 'shopify', b: 'etsy', country: 'us', esCountry: 'es' },
  { id: 'shopify-vs-amazon-fba', a: 'shopify', b: 'amazon-fba', country: 'us', esCountry: 'mx' },
  { id: 'upwork-vs-fiverr', a: 'upwork', b: 'fiverr', country: 'us', esCountry: 'co' },
  { id: 'gumroad-vs-lemonsqueezy', a: 'gumroad', b: 'lemonsqueezy', country: 'us', esCountry: 'es' },
  { id: 'stripe-vs-mercadopago', a: 'stripe', b: 'mercadopago', country: 'mx', esCountry: 'mx' },
  { id: 'paypal-vs-mercadopago', a: 'paypal', b: 'mercadopago', country: 'mx', esCountry: 'ar' },
  { id: 'hotmart-vs-gumroad', a: 'hotmart', b: 'gumroad', country: 'us', esCountry: 'co' }
];

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function getPlatform(id) {
  return catalog.platforms.find(p => p.id === id) || catalog.platforms[0];
}

function getCountry(id) {
  return catalog.countries.find(c => c.id === id) || catalog.countries[0];
}

function getSocialMeta(title, desc, canonicalUrl) {
  const ogImg = `${catalog.brand.domain}/og-cover.jpg`;
  return `
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title.replace(/"/g, '&quot;')}">
  <meta property="og:description" content="${desc.replace(/"/g, '&quot;')}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${ogImg}">
  <meta property="og:site_name" content="${catalog.brand.name}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title.replace(/"/g, '&quot;')}">
  <meta name="twitter:description" content="${desc.replace(/"/g, '&quot;')}">
  <meta name="twitter:image" content="${ogImg}">`;
}

function getBaseStyles() {
  return `
    :root {
      --bg: #0b0f19;
      --card: #111827;
      --card-border: #1f2937;
      --text: #f9fafb;
      --muted: #9ca3af;
      --accent: #3b82f6;
      --accent-hover: #2563eb;
      --emerald: #10b981;
      --amber: #f59e0b;
      --danger: #ef4444;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.6;
      padding-bottom: 4rem;
    }
    a { color: var(--accent); text-decoration: none; }
    a:hover { text-decoration: underline; }
    .container { max-width: 1080px; margin: 0 auto; padding: 0 1.25rem; }
    header {
      border-bottom: 1px solid var(--card-border);
      background: rgba(17, 24, 39, 0.88);
      backdrop-filter: blur(10px);
      position: sticky;
      top: 0;
      z-index: 30;
    }
    .nav-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 4rem;
      gap: 1rem;
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 1rem;
      font-size: 0.88rem;
      font-weight: 600;
    }
    .logo {
      font-weight: 800;
      font-size: 1.25rem;
      color: var(--text);
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
    }
    .logo span { color: var(--emerald); }
    .lang-switch {
      display: inline-flex;
      gap: 0.5rem;
      background: var(--card);
      border: 1px solid var(--card-border);
      padding: 0.25rem 0.65rem;
      border-radius: 999px;
      font-size: 0.84rem;
      font-weight: 600;
    }
    .hero { padding: 2.25rem 0 1.25rem; }
    .badge-pill {
      display: inline-block;
      background: rgba(16, 185, 129, 0.12);
      color: var(--emerald);
      border: 1px solid rgba(16, 185, 129, 0.3);
      font-size: 0.78rem;
      font-weight: 700;
      padding: 0.2rem 0.75rem;
      border-radius: 999px;
      margin-bottom: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    h1 {
      font-size: clamp(1.75rem, 3.5vw, 2.5rem);
      line-height: 1.2;
      margin-bottom: 0.75rem;
      letter-spacing: -0.02em;
    }
    .subtitle { color: var(--muted); font-size: 1.05rem; max-width: 780px; }
    .calc-grid {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 1.5rem;
      margin-top: 1.5rem;
    }
    .vs-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.25rem;
      margin-top: 1.25rem;
    }
    @media (max-width: 820px) {
      .calc-grid, .vs-grid { grid-template-columns: 1fr; }
      .nav-links a.hide-mobile { display: none; }
    }
    .card {
      background: var(--card);
      border: 1px solid var(--card-border);
      border-radius: 1rem;
      padding: 1.5rem;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4);
    }
    .form-group { margin-bottom: 1.15rem; }
    label {
      display: block;
      font-weight: 600;
      font-size: 0.92rem;
      margin-bottom: 0.35rem;
      color: #e5e7eb;
    }
    .hint {
      display: block;
      font-size: 0.8rem;
      color: var(--muted);
      margin-top: 0.25rem;
    }
    input[type="text"], select {
      width: 100%;
      padding: 0.75rem 0.9rem;
      border-radius: 0.6rem;
      border: 1px solid #374151;
      background: #090d16;
      color: var(--text);
      font-size: 1rem;
      font-weight: 600;
    }
    input:focus-visible, select:focus-visible, button:focus-visible {
      outline: 3px solid var(--accent);
      outline-offset: 2px;
    }
    input:invalid:user-invalid {
      border-color: var(--danger);
    }
    fieldset {
      border: 1px solid var(--card-border);
      border-radius: 0.75rem;
      padding: 0.85rem 1rem;
      margin-bottom: 1.15rem;
    }
    legend {
      font-weight: 600;
      font-size: 0.88rem;
      padding: 0 0.4rem;
      color: #d1d5db;
    }
    .radio-group {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: 0.35rem;
    }
    .radio-option {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      background: #090d16;
      border: 1px solid #374151;
      padding: 0.5rem 0.85rem;
      border-radius: 0.5rem;
      cursor: pointer;
      font-size: 0.9rem;
    }
    .radio-option input { accent-color: var(--accent); }
    .btn-primary {
      width: 100%;
      padding: 0.85rem 1.2rem;
      background: var(--accent);
      color: #fff;
      font-weight: 700;
      font-size: 1rem;
      border: none;
      border-radius: 0.6rem;
      cursor: pointer;
      transition: background 0.15s ease;
    }
    .btn-primary:hover { background: var(--accent-hover); }
    .result-box {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .kpi-main {
      background: rgba(16, 185, 129, 0.08);
      border: 1px solid rgba(16, 185, 129, 0.25);
      border-radius: 0.75rem;
      padding: 1.15rem;
      margin-bottom: 1rem;
    }
    .kpi-label {
      font-size: 0.82rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--muted);
    }
    .kpi-value {
      font-size: 2rem;
      font-weight: 800;
      color: var(--emerald);
      margin-top: 0.15rem;
    }
    .breakdown-list {
      list-style: none;
      border-top: 1px solid var(--card-border);
      padding-top: 0.75rem;
    }
    .breakdown-list li {
      display: flex;
      justify-content: space-between;
      padding: 0.48rem 0;
      font-size: 0.93rem;
      border-bottom: 1px dashed rgba(255,255,255,0.06);
    }
    .pro-pack-card {
      margin-top: 1.5rem;
      background: linear-gradient(135deg, rgba(16,185,129,0.12), rgba(59,130,246,0.14));
      border: 1px solid rgba(16,185,129,0.45);
      border-radius: 1rem;
      padding: 1.25rem;
      display: grid;
      grid-template-columns: 220px 1fr;
      gap: 1.25rem;
      align-items: center;
    }
    @media (max-width: 720px) {
      .pro-pack-card { grid-template-columns: 1fr; }
    }
    .pro-pack-img {
      width: 100%;
      height: auto;
      aspect-ratio: 1200 / 630;
      object-fit: cover;
      border-radius: 0.65rem;
      border: 1px solid rgba(255,255,255,0.12);
      display: block;
    }
    .affiliate-banner {
      margin-top: 1.15rem;
      background: rgba(59,130,246,0.1);
      border: 1px solid rgba(59,130,246,0.35);
      border-radius: 0.85rem;
      padding: 1rem;
    }
    .affiliate-tag {
      font-size: 0.72rem;
      text-transform: uppercase;
      font-weight: 800;
      color: var(--amber);
      letter-spacing: 0.06em;
    }
    .affiliate-title {
      font-weight: 700;
      font-size: 1.02rem;
      margin: 0.2rem 0 0.35rem;
    }
    .affiliate-cta {
      display: inline-block;
      margin-top: 0.6rem;
      background: var(--emerald);
      color: #052e16;
      font-weight: 800;
      padding: 0.6rem 1.1rem;
      border-radius: 0.5rem;
      font-size: 0.92rem;
      text-decoration: none;
    }
    .affiliate-cta:hover { opacity: 0.92; text-decoration: none; }
    .section-title {
      font-size: 1.35rem;
      margin: 2.5rem 0 1rem;
      border-bottom: 1px solid var(--card-border);
      padding-bottom: 0.5rem;
    }
    .prose-card {
      background: var(--card);
      border: 1px solid var(--card-border);
      border-radius: 0.9rem;
      padding: 1.4rem;
      color: #d1d5db;
    }
    .prose-card h3 {
      color: var(--text);
      margin-top: 1rem;
      margin-bottom: 0.4rem;
      font-size: 1.05rem;
    }
    .prose-card h3:first-child { margin-top: 0; }
    .prose-card p { margin-bottom: 0.75rem; font-size: 0.95rem; }
    .prose-card ul { padding-left: 1.25rem; margin-bottom: 0.75rem; font-size: 0.94rem; }
    .prose-card li { margin-bottom: 0.35rem; }
    .winner-pill {
      display: inline-block;
      padding: 0.25rem 0.65rem;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 800;
      background: rgba(16,185,129,0.2);
      color: var(--emerald);
      margin-bottom: 0.5rem;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      background: var(--card);
      border-radius: 0.75rem;
      overflow: hidden;
      border: 1px solid var(--card-border);
    }
    th, td {
      padding: 0.75rem 1rem;
      text-align: left;
      border-bottom: 1px solid var(--card-border);
      font-size: 0.92rem;
    }
    th { background: rgba(255,255,255,0.03); color: var(--muted); font-weight: 600; }
    .links-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));
      gap: 0.75rem;
    }
    .link-card {
      background: var(--card);
      border: 1px solid var(--card-border);
      padding: 0.85rem 1rem;
      border-radius: 0.6rem;
      display: block;
      color: var(--text);
      font-weight: 500;
      font-size: 0.9rem;
      transition: border-color 0.15s ease;
    }
    .link-card:hover {
      border-color: var(--accent);
      text-decoration: none;
    }
    footer {
      margin-top: 4rem;
      border-top: 1px solid var(--card-border);
      padding-top: 2rem;
      font-size: 0.85rem;
      color: var(--muted);
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1rem;
    }
    form:tool-form-active {
      outline: 2px dashed var(--accent);
      background-color: rgba(59, 130, 246, 0.05);
    }
  `;
}

function renderProPackBanner(lang) {
  const isEs = lang === 'es';
  const pro = catalog.affiliates.lemon;
  return `
    <aside class="pro-pack-card">
      <a href="${pro.url}" target="_blank" rel="noopener">
        <img class="pro-pack-img" src="/og-cover.jpg" width="1200" height="630" loading="lazy"
             alt="${isEs ? 'Pro Margin & Tax Audit Pack 2026 - Plantilla Excel y Notion' : 'Pro Margin & Tax Audit Pack 2026 - Excel and Notion Template'}">
      </a>
      <div>
        <div class="affiliate-tag">${isEs ? '⭐ HERRAMIENTA PRO RECOMENDADA • DESCARGA INSTANTÁNEA' : '⭐ FEATURED PRO TOOLKIT • INSTANT DOWNLOAD'}</div>
        <div class="affiliate-title" style="font-size:1.15rem;">${pro.name}</div>
        <p style="font-size: 0.9rem; color: #d1d5db; margin-bottom: 0.45rem;">
          ${isEs
            ? 'Deja de calcular pedido por pedido. Descarga nuestra matriz automatizada de 60 filas para Excel / Google Sheets (con fórmulas de margen, COGS y punto de equilibrio en 12 plataformas) + Checklist Fiscal bilingüe para Notion.'
            : 'Stop calculating one invoice at a time. Get our automated 60-row Excel & Google Sheets Pricing Matrix (built-in COGS, VAT/tax & break-even formulas across 12 platforms) + Bilingual Notion Tax Audit Checklist.'}
        </p>
        <a class="affiliate-cta" href="${pro.url}" target="_blank" rel="noopener">
          ${pro.cta[lang]}
        </a>
      </div>
    </aside>
  `;
}

function renderHeader(lang, altUrl) {
  const isEs = lang === 'es';
  return `
  <header>
    <div class="container nav-bar">
      <a href="/${lang}/" class="logo">🧭 Fee<span>Compass</span></a>
      <nav class="nav-links" aria-label="Main Navigation">
        <a class="hide-mobile" href="/${lang}/#comparativas">${isEs ? 'Comparativas 2026' : 'Comparisons'}</a>
        <a class="hide-mobile" href="${catalog.affiliates.lemon.url}" target="_blank" rel="noopener" style="color: var(--emerald);">
          ${isEs ? 'Pack Pro ($9)' : 'Pro Pack ($9)'}
        </a>
        <div class="lang-switch">
          <a href="${altUrl}" title="${isEs ? 'Switch to English' : 'Cambiar a Español'}">
            ${isEs ? '🇺🇸 English' : '🇪🇸 Español'}
          </a>
        </div>
      </nav>
    </div>
  </header>`;
}

function buildComparisonPage(lang, comp) {
  const isEs = lang === 'es';
  const platA = getPlatform(comp.a);
  const platB = getPlatform(comp.b);
  const country = getCountry(isEs ? comp.esCountry : comp.country);
  const countryName = country.name[lang];
  const taxLabel = country.taxName[lang];

  const slug = isEs ? `comparar-${comp.id}` : `compare-${comp.id}`;
  const altSlug = isEs ? `/en/compare-${comp.id}/` : `/es/comparar-${comp.id}/`;
  const canonicalPath = `/${lang}/${slug}/`;
  const canonicalUrl = `${catalog.brand.domain}${canonicalPath}`;

  const fixedA = +(platA.fixedFeeUSD * country.fxToUSD).toFixed(2);
  const fixedB = +(platB.fixedFeeUSD * country.fxToUSD).toFixed(2);
  const defaultSale = +(100 * country.fxToUSD).toFixed(0);
  const taxMult = country.taxRate / 100;

  const sampleFeeA = +(defaultSale * (platA.domesticRate / 100) + fixedA) * (1 + taxMult);
  const sampleFeeB = +(defaultSale * (platB.domesticRate / 100) + fixedB) * (1 + taxMult);
  const cheaperPlat = sampleFeeA <= sampleFeeB ? platA : platB;
  const expensivePlat = sampleFeeA <= sampleFeeB ? platB : platA;
  const diffPer100 = Math.abs(sampleFeeB - sampleFeeA);
  const annualSavings50Sales = +(diffPer100 * 50 * 12).toFixed(0);

  const title = isEs
    ? `${platA.name} vs ${platB.name} (2026): ¿Cuál cobra menos comisión? Calculadora en Vivo`
    : `${platA.name} vs ${platB.name} Fees (2026): Which Is Cheaper? Live Calculator`;

  const metaDesc = isEs
    ? `Compara lado a lado las comisiones reales de ${platA.name} (${platA.domesticRate}%) vs ${platB.name} (${platB.domesticRate}%) en 2026, incluyendo cargos internacionales, ${taxLabel} y ahorro anual exacto.`
    : `Compare ${platA.name} (${platA.domesticRate}%) vs ${platB.name} (${platB.domesticRate}%) processing fees side-by-side in 2026, including FX spreads, ${taxLabel}, and yearly savings.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": title,
        "applicationCategory": "FinanceApplication",
        "operatingSystem": "Web",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": country.currency },
        "description": metaDesc
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": isEs
              ? `¿Qué plataforma cobra menos comisión en 2026: ${platA.name} o ${platB.name}?`
              : `Which platform has lower fees in 2026: ${platA.name} or ${platB.name}?`,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": isEs
                ? `En transacciones estándar, ${cheaperPlat.name} cobra ${cheaperPlat.domesticRate}% + $${cheaperPlat.fixedFeeUSD} USD frente a ${expensivePlat.name} (${expensivePlat.domesticRate}% + $${expensivePlat.fixedFeeUSD} USD). Con 50 ventas mensuales de ${country.symbol}${defaultSale} ${country.currency}, elegir ${cheaperPlat.name} puede ahorrarte cerca de ${country.symbol}${annualSavings50Sales.toLocaleString()} ${country.currency} al año.`
                : `On standard sales, ${cheaperPlat.name} charges ${cheaperPlat.domesticRate}% + $${cheaperPlat.fixedFeeUSD} vs ${expensivePlat.name} at ${expensivePlat.domesticRate}% + $${expensivePlat.fixedFeeUSD}. At 50 sales/month of ${country.symbol}${defaultSale} ${country.currency}, ${cheaperPlat.name} saves roughly ${country.symbol}${annualSavings50Sales.toLocaleString()} ${country.currency} per year.`
            }
          }
        ]
      }
    ]
  };

  const otherComparisons = COMPARISONS
    .filter(c => c.id !== comp.id)
    .map(c => {
      const p1 = getPlatform(c.a);
      const p2 = getPlatform(c.b);
      const url = isEs ? `/es/comparar-${c.id}/` : `/en/compare-${c.id}/`;
      return `<a class="link-card" href="${url}">⚔️ ${p1.name} vs ${p2.name}</a>`;
    }).join('\n');

  const countryCalcLinks = catalog.countries.slice(0, 6).map(c => {
    const urlA = isEs ? `/es/calculadora-comisiones-${platA.id}-${c.id}/` : `/en/${platA.id}-fee-calculator-${c.id}/`;
    const urlB = isEs ? `/es/calculadora-comisiones-${platB.id}-${c.id}/` : `/en/${platB.id}-fee-calculator-${c.id}/`;
    return `<a class="link-card" href="${urlA}">${c.flag} ${platA.name} — ${c.name[lang]}</a>
            <a class="link-card" href="${urlB}">${c.flag} ${platB.name} — ${c.name[lang]}</a>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="google-site-verification" content="XOJmmK2qKFeuIr0nKRZ8Jh8RyZlvHdushpckx2NTUBs" />
  <title>${title}</title>
  <meta name="description" content="${metaDesc}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="${lang}" href="${canonicalUrl}">
  <link rel="alternate" hreflang="${isEs ? 'en' : 'es'}" href="${catalog.brand.domain}${altSlug}">
  ${getSocialMeta(title, metaDesc, canonicalUrl)}
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <style>${getBaseStyles()}</style>
</head>
<body>
  ${renderHeader(lang, altSlug)}
  <main class="container">
    <section class="hero">
      <span class="badge-pill">⚔️ ${isEs ? 'COMPARATIVA INTERACTIVA 2026' : '2026 SIDE-BY-SIDE COMPARISON'} • ${country.flag} ${country.currency}</span>
      <h1>${title}</h1>
      <p class="subtitle">${metaDesc}</p>
    </section>

    <section class="card">
      <form id="vs-form" action="${canonicalPath}" method="GET"
            toolname="compare_${comp.id.replace(/-/g, '_')}"
            tooldescription="${metaDesc}"
            toolautosubmit>
        <div class="vs-grid" style="margin-top:0;">
          <div class="form-group">
            <label for="vs-amount">${isEs ? `Ticket promedio por venta (${country.currency})` : `Average Sale Amount (${country.currency})`}</label>
            <input type="text" id="vs-amount" name="amount" inputmode="decimal"
                   autocorrect="off" autocapitalize="off" spellcheck="false"
                   value="${defaultSale}" required>
          </div>
          <div class="form-group">
            <label for="vs-volume">${isEs ? 'Ventas estimadas por mes' : 'Estimated Monthly Sales Count'}</label>
            <input type="text" id="vs-volume" name="volume" inputmode="numeric"
                   autocorrect="off" autocapitalize="off" spellcheck="false"
                   value="50" required>
          </div>
        </div>
        <fieldset>
          <legend>${isEs ? 'Tipo de cliente' : 'Customer Scope'}</legend>
          <div class="radio-group">
            <label class="radio-option">
              <input type="radio" name="scope" value="domestic" checked>
              ${isEs ? 'Pago Nacional' : 'Domestic Payment'}
            </label>
            <label class="radio-option">
              <input type="radio" name="scope" value="intl">
              ${isEs ? 'Pago Internacional + Conversión FX' : 'Cross-Border + FX Conversion'}
            </label>
          </div>
        </fieldset>
      </form>

      <div class="vs-grid" aria-live="polite">
        <div class="card" style="background:#090d16;">
          <span class="winner-pill" id="win-a" style="display:none;">🏆 ${isEs ? 'MÁS ECONÓMICA' : 'CHEAPER OPTION'}</span>
          <h2 style="font-size:1.3rem; margin-bottom:0.5rem;">${platA.name}</h2>
          <div class="kpi-value" id="net-a" style="font-size:1.65rem;">$0.00</div>
          <p class="hint">${isEs ? 'Recibes neto por venta' : 'Net payout per sale'}</p>
          <ul class="breakdown-list" style="margin-top:0.75rem;">
            <li><span>${isEs ? 'Comisión por venta:' : 'Fee per sale:'}</span><strong id="fee-a">-$0.00</strong></li>
            <li><span>${isEs ? 'Costo total anual:' : 'Total annual fees:'}</span><strong id="yr-a" style="color:var(--danger);">-$0.00</strong></li>
          </ul>
        </div>
        <div class="card" style="background:#090d16;">
          <span class="winner-pill" id="win-b" style="display:none;">🏆 ${isEs ? 'MÁS ECONÓMICA' : 'CHEAPER OPTION'}</span>
          <h2 style="font-size:1.3rem; margin-bottom:0.5rem;">${platB.name}</h2>
          <div class="kpi-value" id="net-b" style="font-size:1.65rem;">$0.00</div>
          <p class="hint">${isEs ? 'Recibes neto por venta' : 'Net payout per sale'}</p>
          <ul class="breakdown-list" style="margin-top:0.75rem;">
            <li><span>${isEs ? 'Comisión por venta:' : 'Fee per sale:'}</span><strong id="fee-b">-$0.00</strong></li>
            <li><span>${isEs ? 'Costo total anual:' : 'Total annual fees:'}</span><strong id="yr-b" style="color:var(--danger);">-$0.00</strong></li>
          </ul>
        </div>
      </div>

      <div class="kpi-main" style="margin-top:1.25rem; margin-bottom:0; text-align:center;">
        <div class="kpi-label">${isEs ? 'Ahorro Anual Estimado al Elegir la Mejor Plataforma' : 'Estimated Yearly Savings Picking the Winner'}</div>
        <div class="kpi-value" id="vs-savings">$0.00 / yr</div>
      </div>
    </section>

    ${renderProPackBanner(lang)}

    <h2 class="section-title">${isEs ? `Análisis Técnico 2026: ${platA.name} vs ${platB.name}` : `2026 Fee Breakdown: ${platA.name} vs ${platB.name}`}</h2>
    <div class="prose-card">
      <h3>${platA.name} (${platA.domesticRate}% + ${country.symbol}${fixedA} ${country.currency})</h3>
      <p>${platA.description[lang]}</p>
      <h3>${platB.name} (${platB.domesticRate}% + ${country.symbol}${fixedB} ${country.currency})</h3>
      <p>${platB.description[lang]}</p>
      <h3>${isEs ? `Veredicto de Margen en ${countryName} (${taxLabel} ${country.taxRate}%)` : `Profit Margin Verdict (${countryName} • ${taxLabel} ${country.taxRate}%)`}</h3>
      <p>${isEs
        ? `En operaciones recurrentes en ${countryName}, la diferencia de comisiones se multiplica al sumar el ${taxLabel} del ${country.taxRate}% sobre las tarifas de plataforma y los recargos internacionales (${platA.internationalBonusRate + platA.fxConversionRate}% en ${platA.name} vs ${platB.internationalBonusRate + platB.fxConversionRate}% en ${platB.name}). Con 50 ventas mensuales de ${country.symbol}${defaultSale} ${country.currency}, ${cheaperPlat.name} retiene aproximadamente ${country.symbol}${annualSavings50Sales.toLocaleString()} ${country.currency} adicionales en tu flujo de caja cada año.`
        : `At scale in ${countryName}, fee differences compound quickly once ${country.taxRate}% ${taxLabel} on platform fees and cross-border spreads (${platA.internationalBonusRate + platA.fxConversionRate}% on ${platA.name} vs ${platB.internationalBonusRate + platB.fxConversionRate}% on ${platB.name}) are factored in. Across 50 monthly orders of ${country.symbol}${defaultSale} ${country.currency}, ${cheaperPlat.name} keeps roughly ${country.symbol}${annualSavings50Sales.toLocaleString()} ${country.currency} more in annual net profit.`}</p>
    </div>

    <h2 class="section-title">${isEs ? 'Otras Comparativas de Comisiones 2026' : 'More 2026 Platform Comparisons'}</h2>
    <div class="links-grid">${otherComparisons}</div>

    <h2 class="section-title">${isEs ? 'Calculadoras Individuales por País' : 'Individual Country Calculators'}</h2>
    <div class="links-grid">${countryCalcLinks}</div>

    <footer>
      <div>© 2026 ${catalog.brand.name} • ${catalog.brand.tagline[lang]}</div>
      <div><a href="/en/">English Hub</a> • <a href="/es/">Hub Español</a> • <a href="/sitemap.xml">Sitemap XML</a></div>
    </footer>
  </main>

  <script>
    (function() {
      const form = document.getElementById('vs-form');
      const amtIn = document.getElementById('vs-amount');
      const volIn = document.getElementById('vs-volume');
      const cfg = {
        sym: ${JSON.stringify(country.symbol)},
        cur: ${JSON.stringify(country.currency)},
        tax: ${country.taxRate / 100},
        a: { name: ${JSON.stringify(platA.name)}, dom: ${platA.domesticRate}, intl: ${+(platA.internationalBonusRate + platA.fxConversionRate).toFixed(2)}, fix: ${fixedA} },
        b: { name: ${JSON.stringify(platB.name)}, dom: ${platB.domesticRate}, intl: ${+(platB.internationalBonusRate + platB.fxConversionRate).toFixed(2)}, fix: ${fixedB} }
      };
      const fmt = n => cfg.sym + n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

      function calcOne(p, gross, isIntl) {
        const rate = (p.dom + (isIntl ? p.intl : 0)) / 100;
        const base = gross > 0 ? (gross * rate + p.fix) : 0;
        const totalFee = base * (1 + cfg.tax);
        return { fee: totalFee, net: Math.max(0, gross - totalFee) };
      }

      function run() {
        const gross = parseFloat(String(amtIn.value).replace(',', '.')) || 0;
        const vol = Math.max(1, parseInt(volIn.value, 10) || 1);
        const isIntl = (new FormData(form).get('scope') === 'intl');

        const rA = calcOne(cfg.a, gross, isIntl);
        const rB = calcOne(cfg.b, gross, isIntl);
        const yrA = rA.fee * vol * 12;
        const yrB = rB.fee * vol * 12;
        const diff = Math.abs(yrA - yrB);
        const winner = yrA <= yrB ? cfg.a.name : cfg.b.name;

        document.getElementById('net-a').textContent = fmt(rA.net) + ' ' + cfg.cur;
        document.getElementById('fee-a').textContent = '-' + fmt(rA.fee);
        document.getElementById('yr-a').textContent = '-' + fmt(yrA) + ' ' + cfg.cur;
        document.getElementById('net-b').textContent = fmt(rB.net) + ' ' + cfg.cur;
        document.getElementById('fee-b').textContent = '-' + fmt(rB.fee);
        document.getElementById('yr-b').textContent = '-' + fmt(yrB) + ' ' + cfg.cur;
        document.getElementById('win-a').style.display = yrA <= yrB ? 'inline-block' : 'none';
        document.getElementById('win-b').style.display = yrB < yrA ? 'inline-block' : 'none';
        document.getElementById('vs-savings').textContent = winner + ' saves ' + fmt(diff) + ' ' + cfg.cur + ' / yr';
        return { winner, annualSavings: +diff.toFixed(2), currency: cfg.cur };
      }

      form.addEventListener('input', run);
      form.addEventListener('submit', e => {
        e.preventDefault();
        const res = run();
        if (e.agentInvoked && typeof e.respondWith === 'function') {
          e.respondWith(Promise.resolve(JSON.stringify(res)));
        }
      });
      run();
    })();
  </script>
</body>
</html>`;
}

function buildCalculatorPage(lang, platform, country) {
  const isEs = lang === 'es';
  const slug = isEs
    ? `calculadora-comisiones-${platform.id}-${country.id}`
    : `${platform.id}-fee-calculator-${country.id}`;
  const altSlug = isEs
    ? `/en/${platform.id}-fee-calculator-${country.id}/`
    : `/es/calculadora-comisiones-${platform.id}-${country.id}/`;
  const canonicalPath = `/${lang}/${slug}/`;
  const canonicalUrl = `${catalog.brand.domain}${canonicalPath}`;

  const countryName = country.name[lang];
  const taxLabel = country.taxName[lang];
  const fixedLocal = +(platform.fixedFeeUSD * country.fxToUSD).toFixed(2);
  const defaultAmount = +(100 * country.fxToUSD).toFixed(0);
  const primaryAff = catalog.affiliates[platform.recommendedAffiliate];

  const title = isEs
    ? `Calculadora de Comisiones de ${platform.name} en ${countryName} (2026) + ${taxLabel}`
    : `${platform.name} Fee & ${taxLabel} Calculator for ${countryName} (2026)`;

  const metaDesc = isEs
    ? `Calcula al instante las comisiones exactas de ${platform.name} en ${countryName} (${country.currency}), incluyendo ${platform.domesticRate}% + ${country.symbol}${fixedLocal}, cargos internacionales y ${taxLabel} (${country.taxRate}%).`
    : `Instantly calculate exact ${platform.name} fees in ${countryName} (${country.currency}), including ${platform.domesticRate}% + ${country.symbol}${fixedLocal}, cross-border rates, and ${taxLabel} (${country.taxRate}%).`;

  const sampleAmounts = [50, 100, 250, 500, 1000].map(usd => {
    const gross = Math.round(usd * country.fxToUSD);
    const fee = +(gross * (platform.domesticRate / 100) + fixedLocal).toFixed(2);
    const taxOnFee = +(fee * (country.taxRate / 100)).toFixed(2);
    const net = +(gross - fee - taxOnFee).toFixed(2);
    const reverseCharge = +((gross + fixedLocal * (1 + country.taxRate / 100)) / (1 - (platform.domesticRate / 100) * (1 + country.taxRate / 100))).toFixed(2);
    return { gross, fee, taxOnFee, net, reverseCharge };
  });

  // Relevant head-to-head comparisons featuring this platform
  const relatedComparisons = COMPARISONS
    .filter(c => c.a === platform.id || c.b === platform.id)
    .map(c => {
      const p1 = getPlatform(c.a);
      const p2 = getPlatform(c.b);
      const url = isEs ? `/es/comparar-${c.id}/` : `/en/compare-${c.id}/`;
      return `<a class="link-card" href="${url}">⚔️ ${p1.name} vs ${p2.name} (2026)</a>`;
    }).join('\n');

  const otherCountries = catalog.countries
    .filter(c => c.id !== country.id)
    .slice(0, 6)
    .map(c => {
      const s = isEs
        ? `/es/calculadora-comisiones-${platform.id}-${c.id}/`
        : `/en/${platform.id}-fee-calculator-${c.id}/`;
      return `<a class="link-card" href="${s}">${c.flag} ${platform.name} — ${c.name[lang]} (${c.currency})</a>`;
    })
    .join('\n');

  const otherPlatforms = catalog.platforms
    .filter(p => p.id !== platform.id)
    .slice(0, 6)
    .map(p => {
      const s = isEs
        ? `/es/calculadora-comisiones-${p.id}-${country.id}/`
        : `/en/${p.id}-fee-calculator-${country.id}/`;
      return `<a class="link-card" href="${s}">⚡ ${p.name} (${countryName})</a>`;
    })
    .join('\n');

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": title,
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": country.currency
        },
        "description": metaDesc
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": isEs
              ? `¿Cuánto cobra de comisión ${platform.name} en ${countryName} en 2026?`
              : `How much does ${platform.name} charge in ${countryName} in 2026?`,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": isEs
                ? `En ${countryName}, la comisión estándar de ${platform.name} es de ${platform.domesticRate}% + ${country.symbol}${fixedLocal} ${country.currency} por transacción nacional, más un ${platform.internationalBonusRate}% adicional en pagos internacionales y ${country.taxRate}% de ${taxLabel}.`
                : `In ${countryName}, ${platform.name}'s standard domestic rate is ${platform.domesticRate}% + ${country.symbol}${fixedLocal} ${country.currency} per transaction, plus an additional ${platform.internationalBonusRate}% on international transactions and ${country.taxRate}% ${taxLabel}.`
            }
          },
          {
            "@type": "Question",
            "name": isEs
              ? `¿Cómo reducir las comisiones de ${platform.name} al cobrar desde ${countryName}?`
              : `How can I reduce ${platform.name} fees when selling from ${countryName}?`,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": isEs
                ? `Puedes ahorrar hasta un 3.8% en conversión de divisas utilizando cuentas multidivisa como ${primaryAff.name} o calculando el monto inverso exacto para transferir la comisión al comprador.`
                : `You can save up to 3.8% on currency conversion spreads by pairing ${platform.name} with ${primaryAff.name} or using our reverse invoice mode to pass processing fees to the buyer.`
            }
          }
        ]
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="google-site-verification" content="XOJmmK2qKFeuIr0nKRZ8Jh8RyZlvHdushpckx2NTUBs" />
  <title>${title}</title>
  <meta name="description" content="${metaDesc}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="${lang}" href="${canonicalUrl}">
  <link rel="alternate" hreflang="${isEs ? 'en' : 'es'}" href="${catalog.brand.domain}${altSlug}">
  ${getSocialMeta(title, metaDesc, canonicalUrl)}
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  <style>${getBaseStyles()}</style>
</head>
<body>
  ${renderHeader(lang, altSlug)}

  <main class="container">
    <section class="hero">
      <span class="badge-pill">${country.flag} ${countryName} • ${country.currency} • 2026</span>
      <h1>${title}</h1>
      <p class="subtitle">${platform.description[lang]}</p>
    </section>

    <section class="calc-grid">
      <div class="card">
        <form id="fee-calc-form" action="${canonicalPath}" method="GET"
              toolname="calculate_${platform.id}_${country.id}_fees"
              tooldescription="${metaDesc}"
              toolautosubmit>
          <div class="form-group">
            <label for="gross-amount">
              ${isEs ? `Monto de la Venta / Factura (${country.currency})` : `Invoice / Sale Amount (${country.currency})`}
            </label>
            <input type="text" id="gross-amount" name="amount"
                   inputmode="decimal" enterkeyhint="done"
                   autocorrect="off" autocapitalize="off" spellcheck="false"
                   pattern="[0-9]+([.,][0-9]{1,2})?"
                   value="${defaultAmount}"
                   aria-describedby="amount-hint" required>
            <span id="amount-hint" class="hint">
              ${isEs ? `Tasa base ${platform.name}: ${platform.domesticRate}% + ${country.symbol}${fixedLocal} ${country.currency}` : `Base ${platform.name} rate: ${platform.domesticRate}% + ${country.symbol}${fixedLocal} ${country.currency}`}
            </span>
          </div>

          <fieldset toolparamdescription="${isEs ? 'Tipo de pago: nacional o internacional con conversión de divisa' : 'Payment scope: domestic or international with currency conversion'}">
            <legend>${isEs ? 'Origen del Pago' : 'Transaction Scope'}</legend>
            <div class="radio-group">
              <label class="radio-option">
                <input type="radio" name="scope" value="domestic" checked>
                ${isEs ? `Nacional (${platform.domesticRate}%)` : `Domestic (${platform.domesticRate}%)`}
              </label>
              <label class="radio-option">
                <input type="radio" name="scope" value="intl">
                ${isEs
                  ? `Internacional (+${+(platform.internationalBonusRate + platform.fxConversionRate).toFixed(2)}%)`
                  : `International (+${+(platform.internationalBonusRate + platform.fxConversionRate).toFixed(2)}%)`}
              </label>
            </div>
          </fieldset>

          <fieldset toolparamdescription="${isEs ? 'Cómo manejar el impuesto local sobre la comisión' : 'Tax handling mode on platform fee'}">
            <legend>${taxLabel} (${country.taxRate}%)</legend>
            <div class="radio-group">
              <label class="radio-option">
                <input type="radio" name="taxmode" value="apply" checked>
                ${isEs ? `Aplicar ${country.taxRate}% sobre comisión` : `Apply ${country.taxRate}% tax on fee`}
              </label>
              <label class="radio-option">
                <input type="radio" name="taxmode" value="exempt">
                ${isEs ? 'Sin impuesto (0%)' : 'Tax Exempt (0%)'}
              </label>
            </div>
          </fieldset>

          <button type="submit" class="btn-primary">
            ${isEs ? 'Calcular Margen Exacto' : 'Calculate Exact Payout'}
          </button>
        </form>
      </div>

      <div class="card result-box" aria-live="polite">
        <div>
          <div class="kpi-main">
            <div class="kpi-label">${isEs ? 'Recibes Neto en tu Cuenta' : 'Net Payout You Receive'}</div>
            <div class="kpi-value" id="res-net">${country.symbol}0.00 ${country.currency}</div>
          </div>

          <ul class="breakdown-list">
            <li>
              <span>${isEs ? `Comisión ${platform.name}:` : `${platform.name} Processing Fee:`}</span>
              <strong id="res-fee">-${country.symbol}0.00</strong>
            </li>
            <li>
              <span>${taxLabel} (${country.taxRate}%):</span>
              <strong id="res-tax">-${country.symbol}0.00</strong>
            </li>
            <li>
              <span>${isEs ? 'Porcentaje Total Descontado:' : 'Effective Fee Rate:'}</span>
              <strong id="res-pct">0.00%</strong>
            </li>
            <li>
              <span>${isEs ? '💡 Cobra esto para recibir el 100%:' : '💡 Charge this to receive 100%:'}</span>
              <strong id="res-reverse" style="color: var(--amber);">${country.symbol}0.00</strong>
            </li>
          </ul>
        </div>

        <div class="affiliate-banner">
          <div class="affiliate-tag">${isEs ? 'Alternativa para Reducir Comisiones' : 'Fee-Saving Alternative'}</div>
          <div class="affiliate-title">${primaryAff.name} — ${primaryAff.badge[lang]}</div>
          <a class="affiliate-cta" href="${primaryAff.url}" target="_blank" rel="noopener sponsored">
            ${primaryAff.cta[lang]}
          </a>
        </div>
      </div>
    </section>

    ${renderProPackBanner(lang)}

    <h2 class="section-title">
      ${isEs
        ? `Tabla Rápida de Comisiones de ${platform.name} en ${countryName} (${country.currency})`
        : `${platform.name} Fee Reference Table for ${countryName} (${country.currency})`}
    </h2>
    <table>
      <thead>
        <tr>
          <th>${isEs ? 'Monto Cobrado' : 'Sale Amount'}</th>
          <th>${isEs ? `Comisión ${platform.name}` : `${platform.name} Fee`}</th>
          <th>${taxLabel} (${country.taxRate}%)</th>
          <th>${isEs ? 'Recibes Neto' : 'Net Payout'}</th>
          <th>${isEs ? 'Cobro Inverso (0% pérdida)' : 'Reverse Charge (Break-Even)'}</th>
        </tr>
      </thead>
      <tbody>
        ${sampleAmounts.map(row => `
          <tr>
            <td><strong>${country.symbol}${row.gross.toLocaleString()} ${country.currency}</strong></td>
            <td>-${country.symbol}${row.fee.toLocaleString()}</td>
            <td>-${country.symbol}${row.taxOnFee.toLocaleString()}</td>
            <td style="color: var(--emerald); font-weight: 700;">${country.symbol}${row.net.toLocaleString()} ${country.currency}</td>
            <td style="color: var(--amber);">${country.symbol}${row.reverseCharge.toLocaleString()}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <h2 class="section-title">
      ${isEs
        ? `Guía Fiscal y Fórmula Exacta para ${platform.name} en ${countryName} (2026)`
        : `${platform.name} Fee Formula & ${taxLabel} Guide for ${countryName} (2026)`}
    </h2>
    <div class="prose-card">
      <h3>${isEs ? `1. Cómo se calcula el cobro neto en ${country.currency}` : `1. How net payouts are calculated in ${country.currency}`}</h3>
      <p>${isEs
        ? `Al recibir un pago a través de ${platform.name} desde ${countryName}, la plataforma descuenta primero su tarifa variable del ${platform.domesticRate}% más el cargo fijo de ${country.symbol}${fixedLocal} ${country.currency}. Sobre esa comisión de servicio aplica adicionalmente el ${taxLabel} vigente del ${country.taxRate}%, que en la mayoría de los regímenes comerciales puedes deducir descargando tu factura mensual de comisiones.`
        : `When accepting payments through ${platform.name} in ${countryName}, the platform deducts its ${platform.domesticRate}% percentage rate plus a ${country.symbol}${fixedLocal} ${country.currency} fixed transaction fee. Where applicable, ${country.taxRate}% ${taxLabel} is assessed on the service fee itself—which registered businesses can typically reclaim using monthly fee statements.`}</p>
      <h3>${isEs ? `2. Cómo trasladar la comisión de ${platform.name} al cliente (Cobro Inverso)` : `2. How to pass ${platform.name} fees to the buyer (Break-Even Invoice)`}</h3>
      <p>${isEs
        ? `Si necesitas recibir exactamente ${country.symbol}${sampleAmounts[1].gross.toLocaleString()} ${country.currency} libres en tu cuenta bancaria, no basta con sumar el ${platform.domesticRate}%: la comisión se vuelve a aplicar sobre el total facturado. Con la fórmula inversa de FeeCompass, el monto exacto a cobrar es ${country.symbol}${sampleAmounts[1].reverseCharge.toLocaleString()} ${country.currency}.`
        : `If you want exactly ${country.symbol}${sampleAmounts[1].gross.toLocaleString()} ${country.currency} deposited into your bank account, adding ${platform.domesticRate}% on top falls short because the fee applies to the gross invoice total. Using our break-even formula, you should invoice ${country.symbol}${sampleAmounts[1].reverseCharge.toLocaleString()} ${country.currency}.`}</p>
    </div>

    ${relatedComparisons ? `
      <h2 class="section-title">${isEs ? `Comparativas Directas con ${platform.name}` : `Compare ${platform.name} Head-to-Head`}</h2>
      <div class="links-grid">${relatedComparisons}</div>
    ` : ''}

    <h2 class="section-title">
      ${isEs ? `Calculadoras de ${platform.name} en Otros Países` : `${platform.name} Calculators in Other Countries`}
    </h2>
    <div class="links-grid">${otherCountries}</div>

    <h2 class="section-title">
      ${isEs ? `Comparar Otras Plataformas en ${countryName}` : `Compare Other Platforms in ${countryName}`}
    </h2>
    <div class="links-grid">${otherPlatforms}</div>

    <footer>
      <div>© 2026 ${catalog.brand.name} • ${catalog.brand.tagline[lang]}</div>
      <div>
        <a href="/en/">English Directory</a> • <a href="/es/">Directorio en Español</a> • <a href="/sitemap.xml">Sitemap XML</a>
      </div>
    </footer>
  </main>

  <script>
    (function() {
      const form = document.getElementById('fee-calc-form');
      const amountInput = document.getElementById('gross-amount');
      const resNet = document.getElementById('res-net');
      const resFee = document.getElementById('res-fee');
      const resTax = document.getElementById('res-tax');
      const resPct = document.getElementById('res-pct');
      const resReverse = document.getElementById('res-reverse');

      const cfg = {
        symbol: ${JSON.stringify(country.symbol)},
        currency: ${JSON.stringify(country.currency)},
        domesticRate: ${platform.domesticRate},
        intlExtraRate: ${+(platform.internationalBonusRate + platform.fxConversionRate).toFixed(2)},
        fixedLocal: ${fixedLocal},
        taxRate: ${country.taxRate}
      };

      function fmt(n) {
        return cfg.symbol + n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      }

      function compute() {
        const raw = parseFloat(String(amountInput.value).replace(',', '.')) || 0;
        const scope = new FormData(form).get('scope') || 'domestic';
        const taxmode = new FormData(form).get('taxmode') || 'apply';

        const pctRate = (cfg.domesticRate + (scope === 'intl' ? cfg.intlExtraRate : 0)) / 100;
        const taxMult = taxmode === 'apply' ? (cfg.taxRate / 100) : 0;

        const baseFee = raw > 0 ? (raw * pctRate + cfg.fixedLocal) : 0;
        const taxFee = baseFee * taxMult;
        const totalDeducted = baseFee + taxFee;
        const net = Math.max(0, raw - totalDeducted);
        const effPct = raw > 0 ? ((totalDeducted / raw) * 100) : 0;

        const denom = 1 - pctRate * (1 + taxMult);
        const reverse = (raw > 0 && denom > 0)
          ? ((raw + cfg.fixedLocal * (1 + taxMult)) / denom)
          : 0;

        resNet.textContent = fmt(net) + ' ' + cfg.currency;
        resFee.textContent = '-' + fmt(baseFee);
        resTax.textContent = '-' + fmt(taxFee);
        resPct.textContent = effPct.toFixed(2) + '%';
        resReverse.textContent = fmt(reverse) + ' ' + cfg.currency;

        return {
          gross: raw,
          currency: cfg.currency,
          platformFee: +baseFee.toFixed(2),
          taxOnFee: +taxFee.toFixed(2),
          netPayout: +net.toFixed(2),
          reverseInvoiceAmount: +reverse.toFixed(2)
        };
      }

      form.addEventListener('input', compute);
      form.addEventListener('submit', function(event) {
        event.preventDefault();
        const result = compute();
        if (event.agentInvoked && typeof event.respondWith === 'function') {
          event.respondWith(Promise.resolve(JSON.stringify(result)));
        }
      });

      compute();
    })();
  </script>
</body>
</html>`;
}

function buildLanguageHubPage(lang, isRoot = false) {
  const isEs = lang === 'es';
  const canonicalUrl = isRoot ? `${catalog.brand.domain}/` : `${catalog.brand.domain}/${lang}/`;
  const altUrl = isEs ? '/en/' : '/es/';

  const title = isEs
    ? `${catalog.brand.name} — Calculadoras de Comisiones, Impuestos y Comparativas (2026)`
    : `${catalog.brand.name} — Global E-Commerce & Freelance Fee Calculators (2026)`;

  const comparisonCards = COMPARISONS.map(c => {
    const p1 = getPlatform(c.a);
    const p2 = getPlatform(c.b);
    const url = isEs ? `/es/comparar-${c.id}/` : `/en/compare-${c.id}/`;
    return `
      <a class="link-card" href="${url}">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <strong>⚔️ ${p1.name} vs ${p2.name}</strong>
          <span style="color:var(--emerald); font-size:0.78rem;">2026</span>
        </div>
        <div style="font-size:0.8rem; color:var(--muted); margin-top:0.25rem;">
          ${p1.domesticRate}% vs ${p2.domesticRate}% • ${isEs ? 'Simulador de ahorro anual' : 'Annual savings simulator'}
        </div>
      </a>`;
  }).join('\n');

  const cards = [];
  for (const p of catalog.platforms) {
    for (const c of catalog.countries) {
      const slug = isEs
        ? `/es/calculadora-comisiones-${p.id}-${c.id}/`
        : `/en/${p.id}-fee-calculator-${c.id}/`;
      cards.push(`
        <a class="link-card" href="${slug}" data-search="${(p.name + ' ' + c.name[lang] + ' ' + c.currency).toLowerCase()}">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong>${p.name}</strong>
            <span>${c.flag} ${c.currency}</span>
          </div>
          <div style="font-size:0.8rem; color:var(--muted); margin-top:0.25rem;">
            ${c.name[lang]} • ${p.domesticRate}% + ${c.taxName[lang]}
          </div>
        </a>
      `);
    }
  }

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="google-site-verification" content="XOJmmK2qKFeuIr0nKRZ8Jh8RyZlvHdushpckx2NTUBs" />
  <title>${title}</title>
  <meta name="description" content="${catalog.brand.tagline[lang]}">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="alternate" hreflang="es" href="${catalog.brand.domain}/es/">
  <link rel="alternate" hreflang="en" href="${catalog.brand.domain}/en/">
  <link rel="alternate" hreflang="x-default" href="${catalog.brand.domain}/">
  ${getSocialMeta(title, catalog.brand.tagline[lang], canonicalUrl)}
  <style>${getBaseStyles()}</style>
</head>
<body>
  ${renderHeader(lang, altUrl)}
  <main class="container">
    <section class="hero">
      <span class="badge-pill">${cards.length + COMPARISONS.length} ${isEs ? 'Herramientas Interactivas Gratuitas • 2026' : 'Free Interactive Tools • 2026'}</span>
      <h1>${title}</h1>
      <p class="subtitle">${catalog.brand.tagline[lang]}</p>
      <div style="margin-top:1.25rem; max-width:480px;">
        <label for="hub-filter">${isEs ? 'Buscar calculadora por plataforma, país o moneda:' : 'Filter by platform, country, or currency:'}</label>
        <input type="text" id="hub-filter" name="q"
               autocorrect="off" autocapitalize="off" spellcheck="false"
               placeholder="${isEs ? 'Ej. Stripe México, PayPal España, Upwork...' : 'e.g. Stripe Mexico, PayPal UK, Upwork...'}">
      </div>
    </section>

    ${renderProPackBanner(lang)}

    <h2 class="section-title" id="comparativas">
      ${isEs ? '⚔️ Comparativas Más Buscadas (Ahorro Anual 2026)' : '⚔️ Most Searched Comparisons (2026 Savings)'}
    </h2>
    <div class="links-grid">${comparisonCards}</div>

    <h2 class="section-title">
      ${isEs ? '🧮 Todas las Calculadoras por Plataforma y País' : '🧮 All Platform & Country Calculators'}
    </h2>
    <div class="links-grid" id="hub-grid">
      ${cards.join('\n')}
    </div>

    <footer>
      <div>© 2026 ${catalog.brand.name} • Bilingual E-Commerce & Freelance Fee Hub</div>
      <div>
        <a href="/es/">Español</a> • <a href="/en/">English</a> • <a href="/sitemap.xml">Sitemap XML</a>
      </div>
    </footer>
  </main>
  <script>
    const input = document.getElementById('hub-filter');
    const items = Array.from(document.querySelectorAll('#hub-grid .link-card'));
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      items.forEach(el => {
        el.style.display = (!q || el.dataset.search.includes(q)) ? 'block' : 'none';
      });
    });
  </script>
</body>
</html>`;
}

function buildAll() {
  ensureDir(DIST);
  const urls = [];

  // Copy OG social preview image into dist/
  const ogSrc = path.join(ASSETS, 'og-cover.jpg');
  if (fs.existsSync(ogSrc)) {
    fs.copyFileSync(ogSrc, path.join(DIST, 'og-cover.jpg'));
  }

  // Root index with proper self-referencing canonical
  fs.writeFileSync(path.join(DIST, 'index.html'), buildLanguageHubPage('es', true));
  urls.push(`${catalog.brand.domain}/`);

  for (const lang of ['en', 'es']) {
    const langDir = path.join(DIST, lang);
    ensureDir(langDir);
    fs.writeFileSync(path.join(langDir, 'index.html'), buildLanguageHubPage(lang, false));
    urls.push(`${catalog.brand.domain}/${lang}/`);

    // Head-to-head comparison pages (high priority 0.9)
    for (const comp of COMPARISONS) {
      const slug = lang === 'es' ? `comparar-${comp.id}` : `compare-${comp.id}`;
      const compDir = path.join(langDir, slug);
      ensureDir(compDir);
      fs.writeFileSync(path.join(compDir, 'index.html'), buildComparisonPage(lang, comp));
      urls.push(`${catalog.brand.domain}/${lang}/${slug}/`);
    }

    // Platform x Country calculator pages
    for (const platform of catalog.platforms) {
      for (const country of catalog.countries) {
        const slug = lang === 'es'
          ? `calculadora-comisiones-${platform.id}-${country.id}`
          : `${platform.id}-fee-calculator-${country.id}`;
        const pageDir = path.join(langDir, slug);
        ensureDir(pageDir);
        fs.writeFileSync(path.join(pageDir, 'index.html'), buildCalculatorPage(lang, platform, country));
        urls.push(`${catalog.brand.domain}/${lang}/${slug}/`);
      }
    }
  }

  // Generate XML Sitemap for Google Search Console & Bing
  const today = new Date().toISOString().split('T')[0];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => {
  const isHigh = u.endsWith('.app/') || u.includes('/comparar-') || u.includes('/compare-') || u.endsWith('/es/') || u.endsWith('/en/');
  return `  <url><loc>${u}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${isHigh ? '0.9' : '0.8'}</priority></url>`;
}).join('\n')}
</urlset>`;
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml);

  // Generate robots.txt
  fs.writeFileSync(
    path.join(DIST, 'robots.txt'),
    `User-agent: *\nAllow: /\nSitemap: ${catalog.brand.domain}/sitemap.xml\n`
  );

  // Google Search Console HTML file verification
  fs.writeFileSync(
    path.join(DIST, 'google516212ece1d8d675.html'),
    'google-site-verification: google516212ece1d8d675.html'
  );

  console.log(`✅ Built ${urls.length} bilingual pSEO & comparison pages + sitemap.xml in ${DIST}`);
}

buildAll();
