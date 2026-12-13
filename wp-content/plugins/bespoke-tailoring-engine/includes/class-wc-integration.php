<?php
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class BTE_WC_Integration {
    public static function init() {
        add_filter( 'woocommerce_get_item_data', [ __CLASS__, 'display_cart_item_data' ], 10, 2 );
        add_action( 'woocommerce_before_calculate_totals', [ __CLASS__, 'adjust_cart_item_price' ], 20, 1 );
        add_action( 'woocommerce_checkout_create_order_line_item', [ __CLASS__, 'save_order_item_meta' ], 10, 4 );
        add_action( 'wp_ajax_bte_add_custom_shirt', [ __CLASS__, 'ajax_add_custom_shirt' ] );
        add_action( 'wp_ajax_nopriv_bte_add_custom_shirt', [ __CLASS__, 'ajax_add_custom_shirt' ] );
    }

    public static function ajax_add_custom_shirt() {
        check_ajax_referer( 'bte_configurator_nonce', 'nonce' );

        if ( ! class_exists( 'WooCommerce' ) || ! WC()->cart ) {
            wp_send_json_error( [ 'message' => 'WooCommerce cart is unavailable.' ] );
        }

        $product_id = absint( get_option( 'bte_custom_shirt_product_id', 0 ) );
        if ( ! $product_id ) {
            wp_send_json_error( [ 'message' => 'Custom shirt base product not configured.' ] );
        }

        $spec = [
            'fabric'      => sanitize_text_field( $_POST['fabric'] ?? '' ),
            'fit'         => sanitize_text_field( $_POST['fit'] ?? '' ),
            'sleeve'      => sanitize_text_field( $_POST['sleeve'] ?? '' ),
            'collar'      => sanitize_text_field( $_POST['collar'] ?? '' ),
            'cuff'        => sanitize_text_field( $_POST['cuff'] ?? '' ),
            'button'      => sanitize_text_field( $_POST['button'] ?? '' ),
            'pocket'      => sanitize_text_field( $_POST['pocket'] ?? '' ),
            'monogram'    => sanitize_text_field( $_POST['monogram'] ?? '' ),
            'size_mode'   => sanitize_text_field( $_POST['size_mode'] ?? 'Standard' ),
            'measurements'=> sanitize_text_field( $_POST['measurements'] ?? '' ),
            'custom_price'=> floatval( $_POST['total_price'] ?? 2999 ),
        ];

        // Save measurement profile if logged in and custom measurements provided
        if ( is_user_logged_in() && $spec['size_mode'] === 'Custom' && ! empty( $_POST['collar_m'] ) ) {
            global $wpdb;
            $wpdb->insert( $wpdb->prefix . 'bespoke_measurements', [
                'user_id'      => get_current_user_id(),
                'profile_name' => 'Custom Fit ' . date( 'Y-m-d' ),
                'collar'       => sanitize_text_field( $_POST['collar_m'] ?? '' ),
                'chest'        => sanitize_text_field( $_POST['chest_m'] ?? '' ),
                'waist'        => sanitize_text_field( $_POST['waist_m'] ?? '' ),
                'shoulder'     => sanitize_text_field( $_POST['shoulder_m'] ?? '' ),
                'sleeve'       => sanitize_text_field( $_POST['sleeve_m'] ?? '' ),
                'length'       => sanitize_text_field( $_POST['length_m'] ?? '' ),
            ] );
        }

        $cart_item_key = WC()->cart->add_to_cart( $product_id, 1, 0, [], [ 'bte_spec' => $spec ] );
        if ( $cart_item_key ) {
            wp_send_json_success( [
                'message'  => 'Custom shirt added to your bag.',
                'cart_url' => wc_get_cart_url(),
            ] );
        } else {
            wp_send_json_error( [ 'message' => 'Could not add item to cart.' ] );
        }
    }

    public static function adjust_cart_item_price( $cart ) {
        if ( is_admin() && ! defined( 'DOING_AJAX' ) ) {
            return;
        }
        foreach ( $cart->get_cart() as $cart_item ) {
            if ( isset( $cart_item['bte_spec']['custom_price'] ) ) {
                $cart_item['data']->set_price( floatval( $cart_item['bte_spec']['custom_price'] ) );
            }
        }
    }

    public static function display_cart_item_data( $item_data, $cart_item ) {
        if ( empty( $cart_item['bte_spec'] ) ) {
            return $item_data;
        }
        $s = $cart_item['bte_spec'];
        $fields = [
            'Fabric'       => $s['fabric'],
            'Fit'          => $s['fit'],
            'Sleeves'      => $s['sleeve'],
            'Collar'       => $s['collar'],
            'Cuffs'        => $s['cuff'],
            'Buttons'      => $s['button'],
            'Pocket'       => $s['pocket'],
            'Monogram'     => $s['monogram'] ?: 'None',
            'Measurements' => $s['measurements'],
        ];
        foreach ( $fields as $k => $v ) {
            if ( ! empty( $v ) ) {
                $item_data[] = [ 'key' => $k, 'value' => esc_html( $v ) ];
            }
        }
        return $item_data;
    }

    public static function save_order_item_meta( $item, $cart_item_key, $values, $order ) {
        if ( empty( $values['bte_spec'] ) ) {
            return;
        }
        $s = $values['bte_spec'];
        $item->add_meta_data( 'Tailoring Fabric', $s['fabric'] );
        $item->add_meta_data( 'Fit & Sleeves', $s['fit'] . ' / ' . $s['sleeve'] );
        $item->add_meta_data( 'Collar & Cuffs', $s['collar'] . ' / ' . $s['cuff'] );
        $item->add_meta_data( 'Buttons & Pocket', $s['button'] . ' / ' . $s['pocket'] );
        if ( ! empty( $s['monogram'] ) ) {
            $item->add_meta_data( 'Monogram', $s['monogram'] );
        }
        $item->add_meta_data( 'Measurements', $s['measurements'] );
    }
}
