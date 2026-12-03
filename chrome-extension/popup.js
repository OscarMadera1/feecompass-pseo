const DATA = {"platforms":[{"id":"stripe","name":"Stripe","category":"payment_gateway","recommendedAffiliate":"wise","domesticRate":2.9,"internationalBonusRate":1.5,"fxConversionRate":1,"fixedFeeUSD":0.3,"description":{"en":"Stripe charges a standard card processing fee plus an additional cross-border and currency conversion surcharge when billing international customers.","es":"Stripe cobra una comisión base por procesamiento de tarjeta más un recargo por tarjetas internacionales y conversión de divisas cuando cobras a clientes en el extranjero."}},{"id":"paypal","name":"PayPal","category":"payment_gateway","recommendedAffiliate":"wise","domesticRate":3.49,"internationalBonusRate":1.5,"fxConversionRate":3,"fixedFeeUSD":0.49,"description":{"en":"PayPal commercial transactions include a base percentage fee, fixed country fee, cross-border surcharge, and a currency spread when withdrawing to local currency.","es":"Las transacciones comerciales de PayPal incluyen una comisión porcentual base, tarifa fija, recargo internacional y un margen por conversión de divisa al retirar a tu banco local."}},{"id":"shopify","name":"Shopify","category":"ecommerce","recommendedAffiliate":"wise","domesticRate":2.9,"internationalBonusRate":2,"fxConversionRate":1.5,"fixedFeeUSD":0.3,"description":{"en":"Shopify Payments processes domestic cards at competitive rates, while third-party gateways or cross-border sales incur additional currency conversion and transaction fees.","es":"Shopify Payments procesa tarjetas locales con tarifas competitivas, mientras que las ventas internacionales o pasarelas externas suman comisiones por conversión de moneda."}},{"id":"mercadopago","name":"Mercado Pago / Mercado Libre","category":"marketplace","recommendedAffiliate":"shopify","domesticRate":3.49,"internationalBonusRate":1,"fxConversionRate":0,"fixedFeeUSD":0.25,"description":{"en":"Mercado Pago applies variable accreditation fees depending on payout speed (instant vs. 14/30 days) alongside local tax withholdings.","es":"Mercado Pago aplica comisiones variables según el plazo de liberación del dinero (al instante vs. 14/30 días) además de retenciones de impuestos locales."}},{"id":"etsy","name":"Etsy","category":"marketplace","recommendedAffiliate":"shopify","domesticRate":6.5,"internationalBonusRate":3,"fxConversionRate":2.5,"fixedFeeUSD":0.45,"description":{"en":"Etsy combines a $0.20 listing fee, a 6.5% transaction fee on the total sale (including shipping), plus Etsy Payments processing fees.","es":"Etsy combina $0.20 USD por publicación, 6.5% de comisión por transacción sobre el total (incluyendo envío) más la comisión de procesamiento de Etsy Payments."}},{"id":"amazon-fba","name":"Amazon Seller / FBA","category":"marketplace","recommendedAffiliate":"shopify","domesticRate":15,"internationalBonusRate":2,"fxConversionRate":1.5,"fixedFeeUSD":0.99,"description":{"en":"Amazon charges a category referral fee (typically 8%–15%) plus per-item closing or fulfillment fees and local VAT/GST collection.","es":"Amazon cobra una comisión por referencia de categoría (usualmente 8%–15%) más tarifas por unidad vendida o logística FBA e impuestos locales."}},{"id":"upwork","name":"Upwork","category":"freelance","recommendedAffiliate":"deel","domesticRate":10,"internationalBonusRate":0,"fxConversionRate":1,"fixedFeeUSD":0.99,"description":{"en":"Upwork charges a flat 10% freelancer service fee on all contracts, plus withdrawal fees ($0.99 ACH or up to $30 wire) and currency conversion spreads.","es":"Upwork aplica una comisión fija del 10% para freelancers en todos los contratos, más costos de retiro bancario y margen de conversión cambiaria."}},{"id":"fiverr","name":"Fiverr","category":"freelance","recommendedAffiliate":"deel","domesticRate":20,"internationalBonusRate":0,"fxConversionRate":2,"fixedFeeUSD":1,"description":{"en":"Fiverr deducts a standard 20% commission across all orders and tips, alongside payout provider fees when withdrawing earnings.","es":"Fiverr descuenta un 20% de comisión sobre todos los pedidos y propinas, además de los costos del método de retiro que elijas."}},{"id":"patreon","name":"Patreon","category":"creator","recommendedAffiliate":"wise","domesticRate":8,"internationalBonusRate":2.9,"fxConversionRate":1.5,"fixedFeeUSD":0.3,"description":{"en":"Patreon charges an 8% platform fee on creator memberships plus payment processing fees (2.9% + $0.30) and payout fees.","es":"Patreon cobra un 8% de comisión de plataforma sobre las membresías más la comisión de procesamiento de pago (2.9% + $0.30) y retiro."}},{"id":"gumroad","name":"Gumroad","category":"creator","recommendedAffiliate":"shopify","domesticRate":10,"internationalBonusRate":2.9,"fxConversionRate":1,"fixedFeeUSD":0.8,"description":{"en":"Gumroad charges a flat 10% + $0.50 fee per digital sale, plus credit card or PayPal processing fees (2.9% + $0.30).","es":"Gumroad cobra un 10% fijo + $0.50 USD por cada venta digital, además de las comisiones del procesador de tarjeta o PayPal (2.9% + $0.30)."}},{"id":"lemonsqueezy","name":"Lemon Squeezy","category":"creator","recommendedAffiliate":"wise","domesticRate":5,"internationalBonusRate":1.5,"fxConversionRate":1,"fixedFeeUSD":0.5,"description":{"en":"As a Merchant of Record, Lemon Squeezy charges 5% + $0.50 per transaction and automatically handles global VAT/GST tax compliance.","es":"Como Merchant of Record, Lemon Squeezy cobra 5% + $0.50 USD por transacción y gestiona automáticamente los impuestos globales (IVA/VAT)."}},{"id":"hotmart","name":"Hotmart","category":"creator","recommendedAffiliate":"shopify","domesticRate":9.9,"internationalBonusRate":0,"fxConversionRate":1.5,"fixedFeeUSD":0.5,"description":{"en":"Hotmart charges 9.9% + $0.50 per digital course or infoproduct sale, with localized payment methods across Latin America and Europe.","es":"Hotmart cobra un 9.9% + $0.50 USD por cada venta de curso o infoproducto digital, ofreciendo métodos de pago locales en Latinoamérica y Europa."}}],"countries":[{"id":"us","name":{"en":"United States","es":"Estados Unidos"},"currency":"USD","symbol":"$","fxToUSD":1,"taxName":{"en":"Sales Tax (Avg)","es":"Sales Tax (Prom.)"},"taxRate":7.25,"flag":"🇺🇸"},{"id":"mx","name":{"en":"Mexico","es":"México"},"currency":"MXN","symbol":"$","fxToUSD":19.5,"taxName":{"en":"IVA (VAT)","es":"IVA"},"taxRate":16,"flag":"🇲🇽"},{"id":"es","name":{"en":"Spain","es":"España"},"currency":"EUR","symbol":"€","fxToUSD":0.92,"taxName":{"en":"IVA (VAT)","es":"IVA"},"taxRate":21,"flag":"🇪🇸"},{"id":"co","name":{"en":"Colombia","es":"Colombia"},"currency":"COP","symbol":"$","fxToUSD":4150,"taxName":{"en":"IVA (VAT)","es":"IVA"},"taxRate":19,"flag":"🇨🇴"},{"id":"ar","name":{"en":"Argentina","es":"Argentina"},"currency":"ARS","symbol":"$","fxToUSD":1050,"taxName":{"en":"IVA (VAT)","es":"IVA"},"taxRate":21,"flag":"🇦🇷"},{"id":"cl","name":{"en":"Chile","es":"Chile"},"currency":"CLP","symbol":"$","fxToUSD":940,"taxName":{"en":"IVA (VAT)","es":"IVA"},"taxRate":19,"flag":"🇨🇱"},{"id":"pe","name":{"en":"Peru","es":"Perú"},"currency":"PEN","symbol":"S/","fxToUSD":3.75,"taxName":{"en":"IGV (VAT)","es":"IGV"},"taxRate":18,"flag":"🇵🇪"},{"id":"uk","name":{"en":"United Kingdom","es":"Reino Unido"},"currency":"GBP","symbol":"£","fxToUSD":0.78,"taxName":{"en":"VAT","es":"VAT (IVA)"},"taxRate":20,"flag":"🇬🇧"},{"id":"ca","name":{"en":"Canada","es":"Canadá"},"currency":"CAD","symbol":"CA$","fxToUSD":1.38,"taxName":{"en":"GST/HST","es":"GST/HST"},"taxRate":13,"flag":"🇨🇦"},{"id":"br","name":{"en":"Brazil","es":"Brasil"},"currency":"BRL","symbol":"R$","fxToUSD":5.65,"taxName":{"en":"ISS / ICMS (Avg)","es":"ISS / ICMS (Prom.)"},"taxRate":17,"flag":"🇧🇷"}],"affiliates":{"wise":{"name":"Wise Business","badge":{"en":"Save up to 3.8% on FX & Cross-Border Fees","es":"Ahorra hasta 3.8% en tipo de cambio y comisiones internacionales"},"cta":{"en":"Open Free Multi-Currency Account →","es":"Abrir Cuenta Multidivisa Gratis →"},"url":"https://wise.com/?utm_source=feecompass&ref=YOUR_WISE_ID"},"deel":{"name":"Deel Global Payroll & Invoicing","badge":{"en":"Zero-Fee Contractor Invoicing & Automated Tax Compliance","es":"Facturación Internacional Sin Comisiones y Cumplimiento Fiscal Automático"},"cta":{"en":"Try Deel Invoicing Free →","es":"Probar Deel Gratis →"},"url":"https://deel.com/?utm_source=feecompass&ref=YOUR_DEEL_ID"},"shopify":{"name":"Shopify Payments","badge":{"en":"Eliminate Marketplace Commissions (12%–15%) with Your Own Store","es":"Elimina Comisiones de Marketplace (12%–15%) con tu Propia Tienda"},"cta":{"en":"Start for $1/month →","es":"Empezar por $1 USD/mes →"},"url":"https://shopify.com/?utm_source=feecompass&ref=YOUR_SHOPIFY_ID"},"lemon":{"name":"Pro Margin & Tax Audit Pack (Excel + Notion)","badge":{"en":"Instant Download • Automated Bookkeeping & Pricing Matrix","es":"Descarga Instantánea • Plantilla Contable y Matriz de Precios"},"cta":{"en":"Download Pro Template ($9) →","es":"Descargar Plantilla Pro ($9 USD) →"},"url":"https://omaderan.gumroad.com/l/tblos?wanted=true"}}};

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
    .map(p => `<option value="${p.id}">${p.name} (${p.domesticRate}%)</option>`)
    .join('');

  countrySelect.innerHTML = DATA.countries
    .map(c => `<option value="${c.id}">${c.flag} ${c.name[lang]} (${c.currency})</option>`)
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

  document.getElementById('lbl-fee').textContent = `${plat.name} (${(pctRate * 100).toFixed(2)}%):`;
  document.getElementById('lbl-tax').textContent = `${country.taxName[lang]} (${country.taxRate}%):`;
  document.getElementById('out-net').textContent = `${fmt(net)} ${country.currency}`;
  document.getElementById('out-fee').textContent = `-${fmt(fee)}`;
  document.getElementById('out-tax').textContent = `-${fmt(tax)}`;
  document.getElementById('out-reverse').textContent = `${fmt(reverse)} ${country.currency}`;

  const slug = lang === 'es'
    ? `/es/calculadora-comisiones-${plat.id}-${country.id}/`
    : `/en/${plat.id}-fee-calculator-${country.id}/`;
  document.getElementById('cta-web').href = `https://feecompass.netlify.app${slug}`;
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
