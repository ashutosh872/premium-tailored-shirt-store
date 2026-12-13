# Database Structure

## WordPress / WooCommerce Core Tables
- `wp_posts` / `wp_postmeta`: Pages, Ready-Made & Custom Shirt products, WooCommerce Orders.
- `wp_woocommerce_order_items` / `wp_woocommerce_order_itemmeta`: Stores full tailoring specs (`Tailoring Fabric`, `Fit & Sleeves`, `Collar & Cuffs`, `Buttons & Pocket`, `Monogram`, `Measurements`) per line item.

## Custom Tailoring Tables (`bespoke-tailoring-engine`)
1. `wp_bespoke_fabrics`: `id`, `name`, `sku`, `weave`, `pattern`, `color_hex`, `price`, `active`
2. `wp_bespoke_options`: `id`, `category` (`fit`, `sleeve`, `collar`, `cuff`, `button`, `pocket`), `name`, `price_modifier`, `active`
3. `wp_bespoke_measurements`: `id`, `user_id`, `profile_name`, `collar`, `chest`, `waist`, `shoulder`, `sleeve`, `length`, `cuff`, `created_at`
