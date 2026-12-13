# Deployment Guide

## Option 1: Shared / Managed PHP+MySQL Hosting (cPanel / Plesk / SSH)
1. Upload `wp-content/themes/bespoke-shirts` and `wp-content/plugins/bespoke-tailoring-engine` to your WordPress installation.
2. Install & activate **WooCommerce** and **Razorpay for WooCommerce**.
3. Activate **Bespoke Shirts** theme and **Bespoke Tailoring Engine** plugin.
4. Configure **Razorpay** in Test Mode (`WooCommerce → Settings → Payments → Razorpay`).
5. Configure **Shiprocket** in `Tailoring Studio → Shiprocket`.

## Option 2: Docker (VPS / Cloud)
1. Update passwords in `docker/docker-compose.yml`.
2. Run `docker compose -f docker/docker-compose.yml up -d`.
