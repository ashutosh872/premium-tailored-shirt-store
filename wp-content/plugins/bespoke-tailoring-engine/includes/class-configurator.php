<?php
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class BTE_Configurator {
    public static function init() {
        add_shortcode( 'bespoke_tailoring_configurator', [ __CLASS__, 'render_shortcode' ] );
        add_action( 'wp_enqueue_scripts', [ __CLASS__, 'enqueue_assets' ] );
    }

    public static function enqueue_assets() {
        wp_register_style( 'bte-configurator-css', BTE_PLUGIN_URL . 'assets/configurator.css', [], '1.0.0' );
        wp_register_script( 'bte-configurator-js', BTE_PLUGIN_URL . 'assets/configurator.js', [], '1.0.0', true );
    }

    public static function render_shortcode() {
        global $wpdb;
        wp_enqueue_style( 'bte-configurator-css' );
        wp_enqueue_script( 'bte-configurator-js' );
        wp_localize_script( 'bte-configurator-js', 'BTE_DATA', [
            'ajax_url' => admin_url( 'admin-ajax.php' ),
            'nonce'    => wp_create_nonce( 'bte_configurator_nonce' ),
        ] );

        $fabrics = $wpdb->get_results( "SELECT * FROM {$wpdb->prefix}bespoke_fabrics WHERE active = 1 ORDER BY id ASC" );
        $options_raw = $wpdb->get_results( "SELECT * FROM {$wpdb->prefix}bespoke_options WHERE active = 1 ORDER BY id ASC" );
        $options = [];
        foreach ( $options_raw as $o ) {
            $options[ $o->category ][] = $o;
        }

        ob_start();
        ?>
        <div id="bte-configurator" class="bte-wrap">
            <div class="bte-main">
                <section class="bte-section">
                    <h2>1. Select Your Fabric</h2>
                    <div class="bte-grid">
                        <?php foreach ( $fabrics as $idx => $f ) : ?>
                            <label class="bte-card <?php echo $idx === 0 ? 'selected' : ''; ?>">
                                <input type="radio" name="bte_fabric" value="<?php echo esc_attr( $f->name ); ?>" data-price="<?php echo esc_attr( $f->price ); ?>" <?php checked( $idx, 0 ); ?>>
                                <span class="bte-swatch" style="background:<?php echo esc_attr( $f->color_hex ); ?>"></span>
                                <strong><?php echo esc_html( $f->name ); ?></strong>
                                <small><?php echo esc_html( $f->weave . ' · ' . $f->pattern ); ?></small>
                                <span class="bte-price">₹<?php echo esc_html( number_format( (float) $f->price, 0 ) ); ?></span>
                            </label>
                        <?php endforeach; ?>
                    </div>
                </section>

                <?php
                $steps = [
                    'fit'    => '2. Fit',
                    'sleeve' => '3. Sleeve Style',
                    'collar' => '4. Collar Style',
                    'cuff'   => '5. Cuff Style',
                    'button' => '6. Buttons',
                    'pocket' => '7. Pocket',
                ];
                foreach ( $steps as $cat => $title ) :
                    $items = $options[ $cat ] ?? [];
                ?>
                <section class="bte-section">
                    <h2><?php echo esc_html( $title ); ?></h2>
                    <div class="bte-grid bte-grid-sm">
                        <?php foreach ( $items as $idx => $item ) : ?>
                            <label class="bte-card <?php echo $idx === 0 ? 'selected' : ''; ?>">
                                <input type="radio" name="bte_<?php echo esc_attr( $cat ); ?>" value="<?php echo esc_attr( $item->name ); ?>" data-mod="<?php echo esc_attr( $item->price_modifier ); ?>" <?php checked( $idx, 0 ); ?>>
                                <strong><?php echo esc_html( $item->name ); ?></strong>
                                <?php if ( (float) $item->price_modifier > 0 ) : ?>
                                    <small>+₹<?php echo esc_html( number_format( (float) $item->price_modifier, 0 ) ); ?></small>
                                <?php endif; ?>
                            </label>
                        <?php endforeach; ?>
                    </div>
                </section>
                <?php endforeach; ?>

                <section class="bte-section">
                    <h2>8. Placket, Back &amp; Bottom Cut</h2>
                    <div class="bte-row">
                        <select id="bte_placket">
                            <option value="Regular Placket">Regular Placket</option>
                            <option value="French Placket">French Placket</option>
                            <option value="Concealed Placket">Concealed Placket</option>
                        </select>
                        <select id="bte_back_pleat">
                            <option value="No Pleats">No Pleats</option>
                            <option value="Box Pleats">Box Pleats</option>
                            <option value="Side Pleats">Side Pleats</option>
                            <option value="Darts">Tailored Darts</option>
                        </select>
                        <select id="bte_bottom_cut">
                            <option value="Round">Round Hem</option>
                            <option value="Straight with Slits">Straight with Slits</option>
                            <option value="Straight without Slits">Straight without Slits</option>
                        </select>
                        <select id="bte_collar_stiffness">
                            <option value="Stiff">Collar: Stiff</option>
                            <option value="Soft">Collar: Soft</option>
                        </select>
                    </div>
                </section>

                <section class="bte-section">
                    <h2>9. Monogram (Optional, +₹250)</h2>
                    <div class="bte-row">
                        <input type="text" id="bte_mono_text" maxlength="4" placeholder="Initials (e.g. A.S)">
                        <select id="bte_mono_style">
                            <option value="Bold">Bold</option>
                            <option value="Italic">Italic</option>
                        </select>
                        <select id="bte_mono_place">
                            <option value="Left Cuff">Left Cuff</option>
                            <option value="Chest Pocket">Chest Pocket</option>
                            <option value="Collar">Collar</option>
                            <option value="Placket">Placket</option>
                        </select>
                        <select id="bte_mono_color">
                            <option value="Navy">Navy Thread</option>
                            <option value="Charcoal">Charcoal Thread</option>
                            <option value="Gold">Gold Thread</option>
                            <option value="White">White Thread</option>
                        </select>
                    </div>
                </section>

                <section class="bte-section">
                    <h2>10. Fit &amp; Measurements</h2>
                    <div class="bte-row" style="margin-bottom:12px;">
                        <label><input type="radio" name="bte_size_mode" value="Standard" checked> Standard Size</label>
                        <label><input type="radio" name="bte_size_mode" value="Custom"> Custom Measurements (inches)</label>
                    </div>
                    <div id="bte_std_box">
                        <select id="bte_std_size">
                            <option value="S (38)">S (38)</option>
                            <option value="M (40)" selected>M (40)</option>
                            <option value="L (42)">L (42)</option>
                            <option value="XL (44)">XL (44)</option>
                            <option value="XXL (46)">XXL (46)</option>
                        </select>
                    </div>
                    <div id="bte_custom_box" style="display:none;" class="bte-meas-grid">
                        <input type="text" id="m_collar" placeholder="Collar (e.g. 15.5)">
                        <input type="text" id="m_chest" placeholder="Chest (e.g. 40)">
                        <input type="text" id="m_waist" placeholder="Waist (e.g. 34)">
                        <input type="text" id="m_shoulder" placeholder="Shoulder (e.g. 18)">
                        <input type="text" id="m_sleeve" placeholder="Sleeve (e.g. 25)">
                        <input type="text" id="m_length" placeholder="Length (e.g. 29)">
                    </div>
                </section>
            </div>

            <aside class="bte-summary">
                <h3>Your Bespoke Shirt</h3>
                <ul id="bte-summary-list"></ul>
                <div class="bte-total">Total: <span id="bte-total-price">₹0</span></div>
                <button type="button" id="bte-add-to-bag" class="bs-btn" style="width:100%;">Add Custom Shirt to Bag</button>
                <p id="bte-status" style="margin-top:10px;font-size:0.9rem;"></p>
            </aside>
        </div>
        <?php
        return ob_get_clean();
    }
}
