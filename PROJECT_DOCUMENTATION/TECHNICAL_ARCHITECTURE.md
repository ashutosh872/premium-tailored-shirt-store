# Technical Architecture & Technology Comparison

## Technology Comparison
| Layer | Chosen Stack | Alternative | Rationale |
| :--- | :--- | :--- | :--- |
| **CMS & E-Commerce** | WordPress + WooCommerce | Shopify / Custom Next.js | Full ownership, zero per-transaction platform fees, Gutenberg visual editing, native Razorpay/Shiprocket ecosystem. |
| **Theme** | Custom Standalone (`bespoke-shirts`) | Child theme of Storefront/Astra | Zero risk of parent theme updates breaking custom layouts; lightweight `theme.json` + responsive CSS. |
| **Tailoring Engine** | Custom Plugin (`bespoke-tailoring-engine`) | Paid WooCommerce add-ons | Complete control over fabric swatches, dynamic pricing, measurement profiles, and non-technical admin studio. |
| **Database** | MySQL / MariaDB (SQLite local dev) | PostgreSQL | Native WordPress/WooCommerce standard; seamless hosting compatibility. |
| **Payments** | Razorpay (Test Mode) | Stripe / PayU | Standard Indian UPI/Cards/NetBanking support. |
| **Shipping** | Shiprocket | Delhivery Direct | Multi-carrier aggregator with automated AWB & tracking. |
