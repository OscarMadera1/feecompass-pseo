import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CATALOG_PATH = path.resolve(__dirname, '../data/catalog.json');

// Pool of high-intent expansion platforms & countries that get dripped into the site weekly
const EXPANSION_PLATFORMS = [
  {
    id: "wise",
    name: "Wise Business",
    category: "payment_gateway",
    recommendedAffiliate: "wise",
    domesticRate: 0.65,
    internationalBonusRate: 0.45,
    fxConversionRate: 0.0,
    fixedFeeUSD: 0.25,
    description: {
      en: "Wise uses the real mid-market exchange rate and charges a transparent low percentage fee starting around 0.45%–0.65%.",
      es: "Wise utiliza el tipo de cambio real del mercado medio y aplica una comisión transparente desde 0.45%–0.65%."
    }
  },
  {
    id: "payoneer",
    name: "Payoneer",
    category: "payment_gateway",
    recommendedAffiliate: "wise",
    domesticRate: 1.0,
    internationalBonusRate: 2.0,
    fxConversionRate: 2.0,
    fixedFeeUSD: 1.50,
    description: {
      en: "Payoneer charges up to 1% for USD ACH payments, 3% for credit cards, and a 2% currency conversion fee upon local withdrawal.",
      es: "Payoneer cobra hasta 1% por pagos ACH en USD, 3% por tarjeta y un 2% por conversión de moneda al retirar a tu banco local."
    }
  },
  {
    id: "tiktok-shop",
    name: "TikTok Shop",
    category: "marketplace",
    recommendedAffiliate: "shopify",
    domesticRate: 8.0,
    internationalBonusRate: 1.5,
    fxConversionRate: 1.0,
    fixedFeeUSD: 0.30,
    description: {
      en: "TikTok Shop charges an 8% referral fee across most product categories plus payment processing and affiliate creator commissions.",
      es: "TikTok Shop aplica una comisión por venta del 8% en la mayoría de categorías más gastos de procesamiento de pago."
    }
  },
  {
    id: "deel-contractor",
    name: "Deel Contractor",
    category: "freelance",
    recommendedAffiliate: "deel",
    domesticRate: 0.0,
    internationalBonusRate: 0.75,
    fxConversionRate: 0.5,
    fixedFeeUSD: 0.0,
    description: {
      en: "Deel allows contractors to invoice international clients with zero platform fee on ACH/SEPA transfers and low FX spreads.",
      es: "Deel permite a freelancers facturar a clientes globales sin comisión en transferencias locales y con bajo diferencial cambiario."
    }
  }
];

const EXPANSION_COUNTRIES = [
  {
    id: "de",
    name: { en: "Germany", es: "Alemania" },
    currency: "EUR",
    symbol: "€",
    fxToUSD: 0.92,
    taxName: { en: "MwSt (VAT)", es: "IVA (MwSt)" },
    taxRate: 19.0,
    flag: "🇩🇪"
  },
  {
    id: "au",
    name: { en: "Australia", es: "Australia" },
    currency: "AUD",
    symbol: "A$",
    fxToUSD: 1.52,
    taxName: { en: "GST", es: "GST" },
    taxRate: 10.0,
    flag: "🇦🇺"
  },
  {
    id: "cr",
    name: { en: "Costa Rica", es: "Costa Rica" },
    currency: "CRC",
    symbol: "₡",
    fxToUSD: 515.0,
    taxName: { en: "IVA", es: "IVA" },
    taxRate: 13.0,
    flag: "🇨🇷"
  }
];

const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
let added = 0;

for (const nextPlat of EXPANSION_PLATFORMS) {
  if (!catalog.platforms.some(p => p.id === nextPlat.id)) {
    catalog.platforms.push(nextPlat);
    console.log(`➕ Auto-expanded platform: ${nextPlat.name}`);
    added++;
    break; // Drip 1 new platform per weekly run for natural SEO velocity
  }
}

for (const nextCountry of EXPANSION_COUNTRIES) {
  if (!catalog.countries.some(c => c.id === nextCountry.id)) {
    catalog.countries.push(nextCountry);
    console.log(`➕ Auto-expanded country: ${nextCountry.name.en}`);
    added++;
    break; // Drip 1 new country per weekly run
  }
}

if (added > 0) {
  fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2) + '\n');
  console.log(`✅ Updated catalog.json with new programmatic SEO permutations.`);
} else {
  console.log(`ℹ️ All queued expansion items are already active.`);
}
