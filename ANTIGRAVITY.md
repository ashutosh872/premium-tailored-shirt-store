# ANTIGRAVITY.md — Project Master Specification & Execution Guide

## 1. Project Overview
Build a complete, production-grade custom-tailored and ready-made men's shirt e-commerce platform inspired by **Bombay Shirt Company** (`https://bombayshirts.com/`).

**Brand Concept:** *Aurelia Bespoke* (or configurable via WordPress Customizer / Gutenberg Site Editor) — a modern, luxury-minimalist custom-tailored & ready-made shirt store.

## 2. Final Architecture
- **CMS / E-Commerce:** WordPress + WooCommerce
- **Theme:** Custom responsive block/hybrid WordPress theme (`bespoke-shirts`) with Gutenberg visual editing support
- **Custom Plugin:** Custom Tailoring Management Plugin (`bespoke-tailoring-engine`)
- **Database:** MySQL / MariaDB (with SQLite Database Integration fallback for local dev if MySQL is unavailable)
- **Payments:** Razorpay for WooCommerce (Test Mode only — never enable live payments without explicit authorization)
- **Shipping:** Shiprocket integration (configurable API credentials, weight/dimensions, and order sync)
- **Version Control:** Private GitHub repository `premium-tailored-shirt-store` under `ashutosh872`
- **Public Staging:** Deployable to PHP/MySQL hosting (blocked only on hosting credentials/authorization)

## 3. Core Requirements & Acceptance Criteria
1. **Reference Research:** Catalogue structure, custom tailoring flow, fabric selection, measurements, cart, checkout, customer accounts, order tracking.
2. **Dual Shopping Experience:** Ready-made shirts (standard S/M/L/XL/XXL) + Custom-tailored shirts (step-by-step configurator).
3. **Complete Tailoring Engine:**
   - Fabric selection (swatch, weave, weight, pattern, price modifier)
   - Collar styles (Spread, Semi-Spread, Button-Down, Mandarin/Band, Cutaway, Club)
   - Cuff styles (Single Barrel, French/Double, Rounded, Mitered)
   - Buttons (Mother of Pearl, Horn, Matte Black, Contrast)
   - Pockets (No Pocket, Standard Rounded, Mitered, Dual Flap)
   - Sleeves (Full Sleeve, Half Sleeve, Roll-Up)
   - Monogram (Initials up to 4 chars, placement: Cuff/Chest/Placket, thread color)
   - Fit (Slim, Tailored, Regular/Classic)
   - Custom Measurements (Collar, Chest, Waist, Shoulder, Sleeve Length, Shirt Length, Cuff) + Saved Measurement Profiles per customer
4. **Non-Technical Admin Dashboard:**
   - Manage fabrics, customization options, pricing modifiers, swatches, and images
   - View & manage customer measurement profiles and tailoring orders
   - Standard WooCommerce product, order, coupon, and customer management
5. **Visual Website Editing:** Gutenberg Full Site Editing / block templates & patterns so the owner can edit pages, banners, and copy without touching code.
6. **Local WordPress + WooCommerce Installation:** Installed and running locally with sample catalogue, fabrics, and pages.
7. **Playwright E2E Testing:** Automated tests covering ready-made flow, custom tailoring configurator flow, cart/checkout, and admin dashboard.
8. **GitHub Security:** Private repo `premium-tailored-shirt-store`; `.gitignore` excludes `wp-config.php`, `.env`, `*.sql`, `uploads/`, `node_modules/`, and any secrets.

## 4. Execution Rules
- Work autonomously phase by phase.
- Update `TASKS.md` and `PROJECT_STATUS.md` as phases complete.
- Never commit passwords, API keys, DB credentials, or customer PII.
- Record any external credential blockers clearly and continue all other tasks.
