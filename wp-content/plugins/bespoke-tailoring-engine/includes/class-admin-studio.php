<?php
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class BTE_Admin_Studio {
    public static function init() {
        add_action( 'admin_menu', [ __CLASS__, 'register_menu' ] );
    }

    public static function register_menu() {
        add_menu_page(
            __( 'Tailoring Studio', 'bespoke-tailoring' ),
            __( 'Tailoring Studio', 'bespoke-tailoring' ),
            'manage_options',
            'bte-studio',
            [ __CLASS__, 'render_page' ],
            'dashicons-scissors',
            56
        );
    }

    public static function render_page() {
        if ( ! current_user_can( 'manage_options' ) ) {
            return;
        }
        global $wpdb;
        $tab = isset( $_GET['tab'] ) ? sanitize_key( $_GET['tab'] ) : 'fabrics';
        $fabrics_table = $wpdb->prefix . 'bespoke_fabrics';
        $options_table = $wpdb->prefix . 'bespoke_options';
        $meas_table    = $wpdb->prefix . 'bespoke_measurements';

        // Handle POST actions
        if ( $_SERVER['REQUEST_METHOD'] === 'POST' && check_admin_referer( 'bte_studio_action' ) ) {
            if ( isset( $_POST['bte_add_fabric'] ) ) {
                $wpdb->insert( $fabrics_table, [
                    'name'      => sanitize_text_field( $_POST['name'] ),
                    'sku'       => sanitize_text_field( $_POST['sku'] ),
                    'weave'     => sanitize_text_field( $_POST['weave'] ),
                    'pattern'   => sanitize_text_field( $_POST['pattern'] ),
                    'color_hex' => sanitize_hex_color( $_POST['color_hex'] ) ?: '#FFFFFF',
                    'price'     => floatval( $_POST['price'] ),
                    'active'    => 1,
                ] );
                echo '<div class="notice notice-success"><p>Fabric added.</p></div>';
            } elseif ( isset( $_POST['bte_update_fabric'] ) ) {
                $wpdb->update( $fabrics_table, [
                    'name'  => sanitize_text_field( $_POST['name'] ),
                    'price' => floatval( $_POST['price'] ),
                ], [ 'id' => intval( $_POST['fabric_id'] ) ] );
                echo '<div class="notice notice-success"><p>Fabric updated.</p></div>';
            } elseif ( isset( $_POST['bte_delete_fabric'] ) ) {
                $wpdb->delete( $fabrics_table, [ 'id' => intval( $_POST['fabric_id'] ) ] );
                echo '<div class="notice notice-success"><p>Fabric removed.</p></div>';
            } elseif ( isset( $_POST['bte_save_shiprocket'] ) ) {
                update_option( 'bte_shiprocket_email', sanitize_email( $_POST['sr_email'] ) );
                update_option( 'bte_shiprocket_mode', sanitize_text_field( $_POST['sr_mode'] ) );
                update_option( 'bte_shiprocket_pickup', sanitize_text_field( $_POST['sr_pickup'] ) );
                echo '<div class="notice notice-success"><p>Shiprocket settings saved.</p></div>';
            }
        }

        echo '<div class="wrap"><h1>Tailoring Studio — Non-Technical Store Control</h1>';
        echo '<nav class="nav-tab-wrapper">';
        $tabs = [
            'fabrics'      => 'Fabrics',
            'options'      => 'Tailoring Options',
            'measurements' => 'Customer Measurements',
            'shiprocket'   => 'Shiprocket Shipping',
        ];
        foreach ( $tabs as $k => $label ) {
            $active = ( $tab === $k ) ? ' nav-tab-active' : '';
            echo '<a href="?page=bte-studio&tab=' . esc_attr( $k ) . '" class="nav-tab' . $active . '">' . esc_html( $label ) . '</a>';
        }
        echo '</nav><div style="margin-top:20px;">';

        if ( $tab === 'fabrics' ) {
            $fabrics = $wpdb->get_results( "SELECT * FROM $fabrics_table ORDER BY id DESC" );
            echo '<h2>Add New Fabric</h2>';
            echo '<form method="post" style="background:#fff;padding:16px;border:1px solid #ccd0d4;max-width:720px;margin-bottom:24px;">';
            wp_nonce_field( 'bte_studio_action' );
            echo '<table class="form-table">';
            echo '<tr><th>Name</th><td><input type="text" name="name" required class="regular-text"></td></tr>';
            echo '<tr><th>SKU</th><td><input type="text" name="sku" required></td></tr>';
            echo '<tr><th>Weave</th><td><select name="weave"><option>Poplin</option><option>Oxford</option><option>Twill</option><option>Linen</option><option>Herringbone</option></select></td></tr>';
            echo '<tr><th>Pattern</th><td><select name="pattern"><option>Solid</option><option>Striped</option><option>Checked</option></select></td></tr>';
            echo '<tr><th>Swatch Color</th><td><input type="color" name="color_hex" value="#FFFFFF"></td></tr>';
            echo '<tr><th>Base Price (INR)</th><td><input type="number" step="0.01" name="price" value="2999" required></td></tr>';
            echo '</table><p><button type="submit" name="bte_add_fabric" class="button button-primary">Add Fabric</button></p></form>';

            echo '<h2>Active Fabrics</h2><table class="wp-list-table widefat fixed striped"><thead><tr><th>Swatch</th><th>Name</th><th>SKU</th><th>Weave</th><th>Pattern</th><th>Price</th><th>Action</th></tr></thead><tbody>';
            foreach ( $fabrics as $f ) {
                echo '<tr><td><span style="display:inline-block;width:24px;height:24px;border:1px solid #ccc;background:' . esc_attr( $f->color_hex ) . '"></span></td>';
                echo '<td>' . esc_html( $f->name ) . '</td><td>' . esc_html( $f->sku ) . '</td><td>' . esc_html( $f->weave ) . '</td><td>' . esc_html( $f->pattern ) . '</td><td>₹' . esc_html( number_format( (float) $f->price, 2 ) ) . '</td>';
                echo '<td><form method="post" style="display:inline-flex;gap:6px;align-items:center;">';
                wp_nonce_field( 'bte_studio_action' );
                echo '<input type="hidden" name="fabric_id" value="' . esc_attr( $f->id ) . '">';
                echo '<input type="text" name="name" value="' . esc_attr( $f->name ) . '" style="width:160px;">';
                echo '<input type="number" step="0.01" name="price" value="' . esc_attr( $f->price ) . '" style="width:90px;">';
                echo '<button type="submit" name="bte_update_fabric" class="button button-small button-primary">Save</button>';
                echo '<button type="submit" name="bte_delete_fabric" class="button button-small">Delete</button></form></td></tr>';
            }
            echo '</tbody></table>';
        } elseif ( $tab === 'options' ) {
            $options = $wpdb->get_results( "SELECT * FROM $options_table ORDER BY category, id" );
            echo '<h2>Tailoring Customization Options</h2><table class="wp-list-table widefat fixed striped"><thead><tr><th>Category</th><th>Option Name</th><th>Price Modifier</th><th>Status</th></tr></thead><tbody>';
            foreach ( $options as $o ) {
                echo '<tr><td>' . esc_html( ucfirst( $o->category ) ) . '</td><td>' . esc_html( $o->name ) . '</td><td>₹' . esc_html( number_format( (float) $o->price_modifier, 2 ) ) . '</td><td>' . ( $o->active ? 'Active' : 'Disabled' ) . '</td></tr>';
            }
            echo '</tbody></table>';
        } elseif ( $tab === 'measurements' ) {
            $profiles = $wpdb->get_results( "SELECT * FROM $meas_table ORDER BY id DESC LIMIT 50" );
            echo '<h2>Saved Customer Measurement Profiles</h2><table class="wp-list-table widefat fixed striped"><thead><tr><th>User ID</th><th>Profile</th><th>Collar</th><th>Chest</th><th>Waist</th><th>Shoulder</th><th>Sleeve</th><th>Length</th></tr></thead><tbody>';
            if ( empty( $profiles ) ) {
                echo '<tr><td colspan="8">No saved customer measurement profiles yet.</td></tr>';
            } else {
                foreach ( $profiles as $p ) {
                    echo '<tr><td>' . esc_html( $p->user_id ) . '</td><td>' . esc_html( $p->profile_name ) . '</td><td>' . esc_html( $p->collar ) . '</td><td>' . esc_html( $p->chest ) . '</td><td>' . esc_html( $p->waist ) . '</td><td>' . esc_html( $p->shoulder ) . '</td><td>' . esc_html( $p->sleeve ) . '</td><td>' . esc_html( $p->length ) . '</td></tr>';
                }
            }
            echo '</tbody></table>';
        } elseif ( $tab === 'shiprocket' ) {
            $sr_email  = get_option( 'bte_shiprocket_email', '' );
            $sr_mode   = get_option( 'bte_shiprocket_mode', 'sandbox' );
            $sr_pickup = get_option( 'bte_shiprocket_pickup', 'Primary' );
            echo '<h2>Shiprocket Shipping Integration</h2>';
            echo '<form method="post" style="background:#fff;padding:16px;border:1px solid #ccd0d4;max-width:600px;">';
            wp_nonce_field( 'bte_studio_action' );
            echo '<table class="form-table">';
            echo '<tr><th>API Email</th><td><input type="email" name="sr_email" value="' . esc_attr( $sr_email ) . '" class="regular-text"></td></tr>';
            echo '<tr><th>Environment</th><td><select name="sr_mode"><option value="sandbox"' . selected( $sr_mode, 'sandbox', false ) . '>Sandbox / Test</option><option value="live"' . selected( $sr_mode, 'live', false ) . '>Live</option></select></td></tr>';
            echo '<tr><th>Pickup Location</th><td><input type="text" name="sr_pickup" value="' . esc_attr( $sr_pickup ) . '" class="regular-text"></td></tr>';
            echo '</table><p><button type="submit" name="bte_save_shiprocket" class="button button-primary">Save Shiprocket Settings</button></p></form>';
        }

        echo '</div></div>';
    }
}
