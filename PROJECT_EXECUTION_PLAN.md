# PROJECT_EXECUTION_PLAN.md

## Phase 1: Environment Inspection & Setup (Completed)
- Inspect local tools (`php`, `wp`, `git`, `gh`, `node`, `npm`, `mysql`).
- Verify GitHub CLI authentication (`ashutosh872`).
- Initialize project documentation (`ANTIGRAVITY.md`, `PROJECT_EXECUTION_PLAN.md`, `TASKS.md`, `PROJECT_STATUS.md`, `PROJECT_DOCUMENTATION/`).

## Phase 2: Architecture & Specifications
- Document reference site research (`PROJECT_DOCUMENTATION/01_REFERENCE_RESEARCH.md`).
- Document system architecture & database schema (`PROJECT_DOCUMENTATION/02_ARCHITECTURE_AND_SCHEMA.md`).
- Document tailoring engine specification (`PROJECT_DOCUMENTATION/03_TAILORING_ENGINE_SPEC.md`).
- Document owner operating guide (`PROJECT_DOCUMENTATION/04_OWNER_OPERATING_GUIDE.md`).

## Phase 3: Local WordPress & WooCommerce Installation
- Download WordPress core via `wp core download`.
- Configure `wp-config.php` (using MySQL if available, or SQLite Database Integration plugin for local zero-config dev, while keeping MySQL production-ready).
- Install WordPress, WooCommerce, and Razorpay for WooCommerce plugin.
- Create `.gitignore` to protect credentials and core/vendor bloat.

## Phase 4: Custom Theme (`bespoke-shirts`)
- Build responsive, luxury-minimalist WordPress/WooCommerce theme with Gutenberg block support.
- Customizer/Theme JSON palette (Charcoal `#1A1A1A`, Ivory `#FAF9F6`, Warm Gold `#B89B5E`, Slate `#4A4A4A`).
- Templates: Header, Footer, Front Page, Shop/Archive, Single Product, Cart, Checkout, My Account, Order Tracking.

## Phase 5: Custom Tailoring Plugin (`bespoke-tailoring-engine`)
- Custom Post Type / Custom Tables for Fabrics & Tailoring Options.
- Interactive multi-step Tailoring Configurator (shortcode & WooCommerce product integration) with live summary & dynamic pricing.
- Cart & Order line-item metadata persistence (shows all chosen styles + measurements in cart, checkout, order emails, and admin).
- Customer Measurement Profiles saved to user meta / custom table and accessible in My Account.
- Non-technical Admin Dashboard (`Tailoring Studio` menu) to manage Fabrics, Options, Measurements, and Tailoring Orders.
- Shiprocket integration settings & order sync helper.

## Phase 6: Content, Seed Data & Visual Editing
- Seed ready-made shirts, custom-tailored shirts, fabrics, and tailoring options.
- Create Gutenberg-editable Home, Custom Tailoring, Ready-Made, About, Measurement Guide, and Order Tracking pages.
- Configure Razorpay Test Mode & Shiprocket settings.

## Phase 7: Playwright E2E Testing
- Install Playwright in `tests/e2e`.
- Test storefront, ready-made shirt add-to-cart, custom-tailored shirt configurator, cart/checkout, and admin dashboard.

## Phase 8: GitHub Repository & Deployment Readiness
- Create private GitHub repo `premium-tailored-shirt-store`.
- Commit and push cleanly (no secrets).
- Document hosting deployment steps and any external credential blockers in `PROJECT_STATUS.md`.
