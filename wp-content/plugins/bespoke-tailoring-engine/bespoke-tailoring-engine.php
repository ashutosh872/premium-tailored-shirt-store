<?php
/**
 * Plugin Name: Bespoke Tailoring Engine
 * Description: Complete custom-tailored shirt configurator, fabric & option studio, saved measurement profiles, WooCommerce integration, and Shiprocket settings.
 * Version: 1.0.0
 * Author: Aurelia Bespoke
 * Text Domain: bespoke-tailoring
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

define( 'BTE_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'BTE_PLUGIN_URL', plugin_dir_url( __FILE__ ) );

require_once BTE_PLUGIN_DIR . 'includes/class-admin-studio.php';
require_once BTE_PLUGIN_DIR . 'includes/class-configurator.php';
require_once BTE_PLUGIN_DIR . 'includes/class-wc-integration.php';

register_activation_hook( __FILE__, 'bte_activate_plugin' );

function bte_activate_plugin() {
    global $wpdb;
    $charset_collate = $wpdb->get_charset_collate();

    $fabrics_table = $wpdb->prefix . 'bespoke_fabrics';
    $options_table = $wpdb->prefix . 'bespoke_options';
    $meas_table    = $wpdb->prefix . 'bespoke_measurements';

    require_once ABSPATH . 'wp-admin/includes/upgrade.php';

    dbDelta( "CREATE TABLE $fabrics_table (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        sku VARCHAR(60) NOT NULL,
        weave VARCHAR(60) NOT NULL,
        pattern VARCHAR(60) NOT NULL,
        color_hex VARCHAR(20) NOT NULL DEFAULT '#FFFFFF',
        price DECIMAL(10,2) NOT NULL DEFAULT 2499.00,
        active TINYINT(1) NOT NULL DEFAULT 1
    ) $charset_collate;" );

    dbDelta( "CREATE TABLE $options_table (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        category VARCHAR(60) NOT NULL,
        name VARCHAR(120) NOT NULL,
        price_modifier DECIMAL(10,2) NOT NULL DEFAULT 0.00,
        active TINYINT(1) NOT NULL DEFAULT 1
    ) $charset_collate;" );

    dbDelta( "CREATE TABLE $meas_table (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        user_id BIGINT UNSIGNED NOT NULL,
        profile_name VARCHAR(100) NOT NULL,
        collar VARCHAR(20) DEFAULT '',
        chest VARCHAR(20) DEFAULT '',
        waist VARCHAR(20) DEFAULT '',
        shoulder VARCHAR(20) DEFAULT '',
        sleeve VARCHAR(20) DEFAULT '',
        length VARCHAR(20) DEFAULT '',
        cuff VARCHAR(20) DEFAULT '',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    ) $charset_collate;" );

    bte_seed_defaults();
}

function bte_seed_defaults() {
    global $wpdb;
    $fabrics_table = $wpdb->prefix . 'bespoke_fabrics';
    $options_table = $wpdb->prefix . 'bespoke_options';

    if ( (int) $wpdb->get_var( "SELECT COUNT(*) FROM $fabrics_table" ) === 0 ) {
        $fabrics = [
            [ 'Giza Cotton Crisp White', 'FAB-GIZA-WHT', 'Poplin', 'Solid', '#F8F8F6', 2999 ],
            [ 'Sky Blue Royal Oxford', 'FAB-OXF-SKY', 'Oxford', 'Solid', '#B7D0E8', 2799 ],
            [ 'Midnight Navy Twill', 'FAB-TWL-NVY', 'Twill', 'Solid', '#1E2A3A', 3199 ],
            [ 'Amalfi Ivory Linen', 'FAB-LIN-IVR', 'Linen', 'Solid', '#EDE7D9', 3499 ],
            [ 'Bengaluru Charcoal Stripe', 'FAB-POP-STR', 'Poplin', 'Striped', '#4A4E54', 2899 ],
            [ 'Savile Gingham Check', 'FAB-OXF-CHK', 'Oxford', 'Checked', '#6B8CAE', 2999 ],
        ];
        foreach ( $fabrics as $f ) {
            $wpdb->insert( $fabrics_table, [
                'name'      => $f[0],
                'sku'       => $f[1],
                'weave'     => $f[2],
                'pattern'   => $f[3],
                'color_hex' => $f[4],
                'price'     => $f[5],
                'active'    => 1,
            ] );
        }
    }

    if ( (int) $wpdb->get_var( "SELECT COUNT(*) FROM $options_table" ) === 0 ) {
        $options = [
            [ 'fit', 'Slim Fit', 0 ],
            [ 'fit', 'Tailored Fit', 0 ],
            [ 'fit', 'Regular Fit', 0 ],
            [ 'sleeve', 'Full Sleeve', 0 ],
            [ 'sleeve', 'Half Sleeve', 0 ],
            [ 'sleeve', 'Roll-Up Sleeve', 0 ],
            [ 'collar', 'Semi-Spread Collar', 0 ],
            [ 'collar', 'Spread Collar', 0 ],
            [ 'collar', 'Button-Down Collar', 0 ],
            [ 'collar', 'Mandarin / Band Collar', 0 ],
            [ 'collar', 'Cutaway Collar', 150 ],
            [ 'cuff', 'Single Barrel Cuff', 0 ],
            [ 'cuff', 'French (Double) Cuff', 300 ],
            [ 'cuff', 'Rounded Cuff', 0 ],
            [ 'cuff', 'Mitered Cuff', 100 ],
            [ 'button', 'Standard White Resin', 0 ],
            [ 'button', 'Mother of Pearl', 250 ],
            [ 'button', 'Matte Black', 100 ],
            [ 'button', 'Dark Horn', 150 ],
            [ 'pocket', 'No Pocket', 0 ],
            [ 'pocket', 'Standard Rounded Pocket', 0 ],
            [ 'pocket', 'Mitered Pocket', 0 ],
            [ 'pocket', 'Dual Flap Pockets', 200 ],
        ];
        foreach ( $options as $o ) {
            $wpdb->insert( $options_table, [
                'category'       => $o[0],
                'name'           => $o[1],
                'price_modifier' => $o[2],
                'active'         => 1,
            ] );
        }
    }
}

add_action( 'init', function () {
    BTE_Admin_Studio::init();
    BTE_Configurator::init();
    BTE_WC_Integration::init();
} );
