# Integrations & Testing Plan

## Integrations
- **Razorpay for WooCommerce:** Configured in **Test Mode** (`woocommerce_razorpay_settings`). Never enable live payments without explicit owner authorization.
- **Shiprocket:** Configured in `Tailoring Studio → Shiprocket` (Sandbox/Live toggle, API email, pickup location).

## Testing Plan (`tests/e2e/storefront.spec.js`)
1. Homepage dual-experience rendering (Custom Tailoring + Ready-Made CTAs).
2. Custom Tailoring Configurator live pricing + monogram + AJAX Add-to-Bag.
3. Ready-Made Shop page product listing.
4. WP Admin login & `Tailoring Studio` dashboard access.
