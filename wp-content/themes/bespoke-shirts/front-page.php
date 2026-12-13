<?php get_header(); ?>

<section style="background: linear-gradient(120deg, #1A1A1A 0%, #2C2A27 100%); color: #FAF9F6; padding: 84px 24px; text-align: center;">
    <div class="bs-container" style="max-width: 820px;">
        <p style="text-transform: uppercase; letter-spacing: 0.18em; font-size: 0.82rem; color: #B89B5E; margin-bottom: 14px;">Aurelia Bespoke · Est. 2026</p>
        <h1 style="color: #FFFFFF; font-size: clamp(2.2rem, 4.5vw, 3.4rem); line-height: 1.15; margin: 0 0 18px;">Crafted to Your Exact Measure</h1>
        <p style="font-size: 1.08rem; color: #D8D4CC; margin: 0 0 32px;">Custom-tailored and ready-made men's shirts woven from Egyptian Giza cotton, Italian linen, and Japanese royal oxford.</p>
        <div style="display: flex; gap: 14px; justify-content: center; flex-wrap: wrap;">
            <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" class="bs-btn" style="background:#B89B5E; border-color:#B89B5E; color:#1A1A1A; font-weight:600;">Design Your Custom Shirt</a>
            <a href="<?php echo esc_url( home_url( '/shop/' ) ); ?>" class="bs-btn bs-btn-outline" style="border-color:#FAF9F6; color:#FAF9F6;">Shop Ready-Made</a>
        </div>
    </div>
</section>

<section style="padding: 64px 0; border-bottom: 1px solid #E5E2DC;">
    <div class="bs-container">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 28px; text-align: center;">
            <div style="background:#fff; padding:28px; border:1px solid #E5E2DC; border-radius:6px;">
                <span style="color:#B89B5E; font-weight:600; letter-spacing:0.1em; font-size:0.8rem;">STEP 01</span>
                <h3 style="margin:8px 0;">Select Fine Fabric</h3>
                <p style="color:#5C5C5C; font-size:0.94rem; margin:0;">Choose from Egyptian Giza poplin, royal oxford, twill, and pure linen weaves.</p>
            </div>
            <div style="background:#fff; padding:28px; border:1px solid #E5E2DC; border-radius:6px;">
                <span style="color:#B89B5E; font-weight:600; letter-spacing:0.1em; font-size:0.8rem;">STEP 02</span>
                <h3 style="margin:8px 0;">Customize Every Detail</h3>
                <p style="color:#5C5C5C; font-size:0.94rem; margin:0;">Pick your collar, cuffs, buttons, pocket, sleeve style, and personal monogram.</p>
            </div>
            <div style="background:#fff; padding:28px; border:1px solid #E5E2DC; border-radius:6px;">
                <span style="color:#B89B5E; font-weight:600; letter-spacing:0.1em; font-size:0.8rem;">STEP 03</span>
                <h3 style="margin:8px 0;">Tailored to Your Fit</h3>
                <p style="color:#5C5C5C; font-size:0.94rem; margin:0;">Order with standard sizing or save your exact custom measurements for future orders.</p>
            </div>
        </div>
    </div>
</section>

<?php
global $wpdb;
$fabrics = $wpdb->get_results( "SELECT * FROM {$wpdb->prefix}bespoke_fabrics WHERE active = 1 ORDER BY id ASC LIMIT 6" );
if ( ! empty( $fabrics ) ) :
?>
<section style="padding: 64px 0; border-bottom: 1px solid #E5E2DC;">
    <div class="bs-container">
        <div style="display:flex; justify-content:space-between; align-items:end; margin-bottom:28px; flex-wrap:wrap; gap:12px;">
            <div>
                <h2 style="margin:0 0 6px; font-size:2rem;">Signature Fabrics</h2>
                <p style="margin:0; color:#5C5C5C;">Click any fabric to start customizing your shirt.</p>
            </div>
            <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" style="color:#B89B5E; font-weight:600;">Open Tailoring Studio →</a>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(220px, 1fr)); gap:20px;">
            <?php foreach ( $fabrics as $f ) : ?>
                <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" style="display:block; background:#fff; border:1px solid #E5E2DC; border-radius:6px; padding:16px;">
                    <div style="height:110px; border-radius:4px; border:1px solid #E5E2DC; background:<?php echo esc_attr( $f->color_hex ); ?>; margin-bottom:12px;"></div>
                    <strong style="display:block; margin-bottom:4px;"><?php echo esc_html( $f->name ); ?></strong>
                    <span style="display:block; font-size:0.85rem; color:#5C5C5C; margin-bottom:6px;"><?php echo esc_html( $f->weave . ' · ' . $f->pattern ); ?></span>
                    <span style="color:#B89B5E; font-weight:600;">₹<?php echo esc_html( number_format( (float) $f->price, 0 ) ); ?></span>
                </a>
            <?php endforeach; ?>
        </div>
    </div>
</section>
<?php endif; ?>

<?php if ( class_exists( 'WooCommerce' ) ) : ?>
<section style="padding: 64px 0;">
    <div class="bs-container">
        <div style="display:flex; justify-content:space-between; align-items:end; margin-bottom:28px; flex-wrap:wrap; gap:12px;">
            <div>
                <h2 style="margin:0 0 6px; font-size:2rem;">Ready-Made Collection</h2>
                <p style="margin:0; color:#5C5C5C;">Precision-cut shirts ready for immediate dispatch.</p>
            </div>
            <a href="<?php echo esc_url( home_url( '/shop/' ) ); ?>" style="color:#B89B5E; font-weight:600;">View All Shirts →</a>
        </div>
        <?php echo do_shortcode( '[products limit="3" columns="3" visibility="visible"]' ); ?>
    </div>
</section>
<?php endif; ?>

<?php get_footer(); ?>
