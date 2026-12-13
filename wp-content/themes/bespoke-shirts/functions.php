<?php
/**
 * Bespoke Shirts Theme Functions
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

add_action( 'after_setup_theme', function () {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'align-wide' );
    add_theme_support( 'editor-styles' );
    add_theme_support( 'wp-block-styles' );
    add_theme_support( 'woocommerce' );
    add_theme_support( 'wc-product-gallery-zoom' );
    add_theme_support( 'wc-product-gallery-lightbox' );
    add_theme_support( 'wc-product-gallery-slider' );

    register_nav_menus( [
        'primary' => __( 'Primary Navigation', 'bespoke-shirts' ),
        'footer'  => __( 'Footer Navigation', 'bespoke-shirts' ),
    ] );
} );

add_action( 'wp_enqueue_scripts', function () {
    wp_enqueue_style(
        'bespoke-shirts-fonts',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@500;600&display=swap',
        [],
        null
    );
    wp_enqueue_style(
        'bespoke-shirts-style',
        get_stylesheet_uri(),
        [ 'bespoke-shirts-fonts' ],
        '1.0.0'
    );
} );
