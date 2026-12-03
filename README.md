# 🧭 FeeCompass — Bilingual E-Commerce & Freelance Fee Calculator Engine (EN / ES)

**Live Demo:** [https://feecompass.netlify.app/](https://feecompass.netlify.app/)  
**English Hub:** [https://feecompass.netlify.app/en/](https://feecompass.netlify.app/en/) | **Directorio en Español:** [https://feecompass.netlify.app/es/](https://feecompass.netlify.app/es/)

FeeCompass is a zero-dependency **Node.js static site generator** and **Manifest V3 Chrome Extension** that builds **259 interactive bilingual financial fee & tax calculators** and side-by-side platform savings simulators across **12 platforms** and **10 countries**.

---

## ✨ Key Features

- **12 Payment, E-Commerce & Freelance Platforms:** Stripe, PayPal, Shopify, Mercado Pago / Mercado Libre, Etsy, Amazon Seller / FBA, Upwork, Fiverr, Patreon, Gumroad, Lemon Squeezy, and Hotmart.
- **10 Localized Markets & Tax Rules:** United States (Sales Tax), Mexico (IVA 16%), Spain (IVA 21%), Colombia (IVA 19%), Argentina (IVA 21%), Chile (IVA 19%), Peru (IGV 18%), United Kingdom (VAT 20%), Canada (GST/HST 13%), and Brazil (ISS/ICMS).
- **16 Interactive Head-to-Head Comparison Simulators (8 EN + 8 ES):**
  - [Stripe vs PayPal Fee Comparison (EN)](https://feecompass.netlify.app/en/compare-stripe-vs-paypal/) | [Comparativa Stripe vs PayPal (ES)](https://feecompass.netlify.app/es/comparar-stripe-vs-paypal/)
  - [Shopify vs Etsy (EN)](https://feecompass.netlify.app/en/compare-shopify-vs-etsy/) | [Shopify vs Amazon FBA (EN)](https://feecompass.netlify.app/en/compare-shopify-vs-amazon-fba/)
  - [Upwork vs Fiverr (EN)](https://feecompass.netlify.app/en/compare-upwork-vs-fiverr/) | [Stripe vs Mercado Pago (ES)](https://feecompass.netlify.app/es/comparar-stripe-vs-mercadopago/)
  - [Gumroad vs Lemon Squeezy (EN)](https://feecompass.netlify.app/en/compare-gumroad-vs-lemonsqueezy/) | [Hotmart vs Gumroad (ES)](https://feecompass.netlify.app/es/comparar-hotmart-vs-gumroad/)
- **Reverse Charge ("Break-Even") Math:** Instantly calculates the exact invoice amount required to receive 100% net payout after platform fees, FX spreads, and local tax-on-fee deductions.
- **Technical SEO & WebMCP Ready:** Self-referencing canonicals, bidirectional `hreflang` tags, `SoftwareApplication` + `FAQPage` JSON-LD schemas, OpenGraph cards, dynamic XML sitemap, IndexNow real-time pinging, and declarative WebMCP form attributes.
- **Companion Manifest V3 Chrome Extension (`chrome-extension/`):** Zero-permission bilingual popup calculator for instant margin checks in the browser.
- **Automated Weekly Expansion:** Includes a GitHub Actions workflow (`.github/workflows/weekly-pseo-expand.yml`) to drip-add new platforms and countries automatically.

---

## 🚀 Quick Start (Zero External Dependencies)

```bash
# Build all 259 bilingual calculator & comparison pages + sitemap.xml
npm run build

# Build the companion Manifest V3 Chrome Extension
node scripts/build-extension.mjs

# Run weekly catalog expansion + rebuild + IndexNow ping
npm run expand
```

---

## 📊 Pro Margin & Tax Audit Pack (Excel + Notion)

Looking for a multi-SKU pricing matrix with automated COGS, shipping, tax, and break-even formulas across all 12 platforms plus a bilingual tax deduction checklist?  
👉 [Get the Pro Margin & Tax Audit Pack (2026 Edition)](https://omaderan.gumroad.com/l/tblos)

---

## 🛠️ Tech Stack

- **Generator:** Pure ES Modules Node.js (`scripts/build.mjs`, zero runtime npm dependencies)
- **Frontend:** Semantic HTML5, Modern CSS3, Vanilla JavaScript (95–100 Lighthouse performance)
- **Browser Extension:** Chrome Manifest V3 (`chrome-extension/`)
- **Automation & Hosting:** GitHub Actions + Netlify Static Edge Hosting
