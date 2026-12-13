# 02 — System Architecture & Database Schema

## Architecture Overview
- **WordPress + WooCommerce:** Core e-commerce, cart, checkout, coupons, customer accounts, and order management.
- **Theme (`bespoke-shirts`):** Custom responsive theme with `theme.json` for Gutenberg Full Site Editing / block patterns.
- **Plugin (`bespoke-tailoring-engine`):**
  - Custom Post Type `bespoke_fabric` (or custom table `wp_bespoke_fabrics`) for fabric inventory, swatches, weave, weight, and price.
  - Custom table `wp_bespoke_options` for Collar, Cuff, Button, Pocket, Sleeve, Fit, and Monogram options with price modifiers.
  - Custom table `wp_bespoke_measurements` for customer saved measurement profiles.
  - WooCommerce Cart/Order hooks (`woocommerce_add_cart_item_data`, `woocommerce_get_item_data`, `woocommerce_checkout_create_order_line_item`, `woocommerce_before_calculate_totals`) to persist tailoring specs and dynamic pricing.
  - Shiprocket REST API integration module for pushing orders and fetching tracking.
