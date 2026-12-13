# TASKS.md — Implementation Checklist

## Phase 1: Environment Inspection & Setup
- [x] Inspect local tools (`php`, `wp`, `git`, `gh`, `node`, `npm`, `mysql`)
- [x] Verify GitHub CLI authentication (`ashutosh872`)
- [x] Create `ANTIGRAVITY.md` and `PROJECT_EXECUTION_PLAN.md`
- [x] Create `TASKS.md` and `PROJECT_STATUS.md`

## Phase 2: Specifications & Documentation
- [x] Create `PROJECT_DOCUMENTATION/01_REFERENCE_RESEARCH.md`
- [x] Create `PROJECT_DOCUMENTATION/02_ARCHITECTURE_AND_SCHEMA.md`
- [x] Create `PROJECT_DOCUMENTATION/03_TAILORING_ENGINE_SPEC.md`
- [x] Create `PROJECT_DOCUMENTATION/04_OWNER_OPERATING_GUIDE.md`

## Phase 3: Local WordPress & WooCommerce Setup
- [ ] Download WordPress core via WP-CLI
- [ ] Configure `wp-config.php` and SQLite Database Integration for local dev
- [ ] Install WordPress and create admin user
- [ ] Install and activate WooCommerce
- [ ] Install Razorpay for WooCommerce plugin (Test Mode)
- [ ] Create `.gitignore` excluding secrets, DB files, and core/vendor bloat

## Phase 4: Custom Responsive Theme (`bespoke-shirts`)
- [ ] Create theme structure (`style.css`, `theme.json`, `functions.php`, templates)
- [ ] Implement luxury-minimalist design system & responsive CSS
- [ ] Implement Gutenberg block patterns & visual editing support
- [ ] Implement WooCommerce template overrides & styling

## Phase 5: Custom Tailoring Plugin (`bespoke-tailoring-engine`)
- [ ] Create plugin bootstrap & activation hooks (custom DB tables / CPTs)
- [ ] Build non-technical Admin Dashboard (`Tailoring Studio`) for Fabrics, Options, Measurements & Orders
- [ ] Build interactive frontend Custom Tailoring Configurator (`[bespoke_tailoring_configurator]`)
- [ ] Integrate configurator with WooCommerce Cart, Checkout, Order Emails & Admin Order View
- [ ] Build Customer Measurement Profiles in WooCommerce My Account
- [ ] Add Shiprocket shipping integration settings & order sync module

## Phase 6: Content, Seed Data & Configuration
- [ ] Seed sample fabrics, tailoring options, ready-made shirts, and custom-tailored shirts
- [ ] Create Gutenberg-editable pages (Home, Custom Tailoring, Ready-Made, Measurement Guide, Order Tracking)
- [ ] Configure navigation menus, WooCommerce pages, and Razorpay Test Mode

## Phase 7: Playwright E2E Testing
- [ ] Set up Playwright in `tests/e2e`
- [ ] Write and run E2E tests for storefront, ready-made flow, custom tailoring flow, cart/checkout, and admin dashboard

## Phase 8: GitHub & Deployment
- [ ] Create private GitHub repository `premium-tailored-shirt-store`
- [ ] Commit and push project securely
- [ ] Document public HTTPS hosting deployment & external credential blockers
