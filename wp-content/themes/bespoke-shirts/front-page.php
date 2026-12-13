<?php get_header(); ?>

<div style="background:#1A1A1A; color:#FAF9F6; text-align:center; padding:8px 16px; font-size:0.8rem; letter-spacing:0.08em; text-transform:uppercase;">
    Complimentary Alterations &middot; Free Shipping Across India &middot; Custom-Made in 7 Days
</div>

<section style="position:relative; background: linear-gradient(rgba(20,20,20,0.48), rgba(20,20,20,0.62)), url('https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1600&q=80') center/cover no-repeat; color:#FAF9F6; padding:120px 24px; text-align:center;">
    <div class="bs-container" style="max-width:820px;">
        <p style="text-transform:uppercase; letter-spacing:0.2em; font-size:0.82rem; color:#E8D5B5; margin-bottom:14px;">The Custom Shirt Makers</p>
        <h1 style="color:#FFFFFF; font-size:clamp(2.4rem, 5vw, 3.8rem); line-height:1.12; margin:0 0 18px;">A Shirt Made Only For You</h1>
        <p style="font-size:1.1rem; color:#EFECE6; margin:0 0 34px;">Choose from 100+ Egyptian Giza cotton, Italian linen, and Japanese oxford fabrics. Tailored to your exact measurements.</p>
        <div style="display:flex; gap:14px; justify-content:center; flex-wrap:wrap;">
            <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" class="bs-btn" style="background:#FFFFFF; border-color:#FFFFFF; color:#1A1A1A; font-weight:600;">Design Your Shirt</a>
            <a href="<?php echo esc_url( home_url( '/shop/' ) ); ?>" class="bs-btn bs-btn-outline" style="border-color:#FFFFFF; color:#FFFFFF;">Shop Ready-Made</a>
        </div>
    </div>
</section>

<section style="padding:56px 0; border-bottom:1px solid #E5E2DC; background:#FFFFFF;">
    <div class="bs-container">
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:24px;">
            <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" style="position:relative; display:block; height:320px; border-radius:6px; overflow:hidden; background:linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.1)), url('https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80') center/cover;">
                <div style="position:absolute; bottom:24px; left:24px; color:#fff;">
                    <span style="font-size:0.78rem; letter-spacing:0.12em; text-transform:uppercase; color:#E8D5B5;">Collection</span>
                    <h3 style="color:#fff; margin:4px 0 0; font-size:1.5rem;">The White Shirt Edit</h3>
                </div>
            </a>
            <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" style="position:relative; display:block; height:320px; border-radius:6px; overflow:hidden; background:linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.1)), url('https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=900&q=80') center/cover;">
                <div style="position:absolute; bottom:24px; left:24px; color:#fff;">
                    <span style="font-size:0.78rem; letter-spacing:0.12em; text-transform:uppercase; color:#E8D5B5;">Bespoke</span>
                    <h3 style="color:#fff; margin:4px 0 0; font-size:1.5rem;">Workwear &amp; Poplin</h3>
                </div>
            </a>
            <a href="<?php echo esc_url( home_url( '/shop/' ) ); ?>" style="position:relative; display:block; height:320px; border-radius:6px; overflow:hidden; background:linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.1)), url('https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=80') center/cover;">
                <div style="position:absolute; bottom:24px; left:24px; color:#fff;">
                    <span style="font-size:0.78rem; letter-spacing:0.12em; text-transform:uppercase; color:#E8D5B5;">Ready-To-Wear</span>
                    <h3 style="color:#fff; margin:4px 0 0; font-size:1.5rem;">Linen &amp; Weekend</h3>
                </div>
            </a>
        </div>
    </div>
</section>

<?php
global $wpdb;
$fabrics = $wpdb->get_results( "SELECT * FROM {$wpdb->prefix}bespoke_fabrics WHERE active = 1 ORDER BY id ASC LIMIT 6" );
if ( ! empty( $fabrics ) ) :
?>
<section style="padding:64px 0; border-bottom:1px solid #E5E2DC;">
    <div class="bs-container">
        <div style="display:flex; justify-content:space-between; align-items:end; margin-bottom:28px; flex-wrap:wrap; gap:12px;">
            <div>
                <h2 style="margin:0 0 6px; font-size:2rem;">Signature Fabrics</h2>
                <p style="margin:0; color:#5C5C5C;">Select a fabric to customize collar, cuffs, buttons, monogram &amp; fit.</p>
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

<section style="padding:48px 0; border-bottom:1px solid #E5E2DC; background:#FAF9F6;">
    <div class="bs-container">
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:24px; text-align:center;">
            <div><strong>100% Egyptian Cotton</strong><p style="margin:6px 0 0; font-size:0.88rem; color:#5C5C5C;">Extra-long staple yarns milled for breathability.</p></div>
            <div><strong>Tailored to Your Fit</strong><p style="margin:6px 0 0; font-size:0.88rem; color:#5C5C5C;">Cut individually to your saved measurement profile.</p></div>
            <div><strong>7-Day Dispatch</strong><p style="margin:6px 0 0; font-size:0.88rem; color:#5C5C5C;">Handcrafted and shipped across India.</p></div>
            <div><strong>Free Alterations</strong><p style="margin:6px 0 0; font-size:0.88rem; color:#5C5C5C;">Complimentary fit adjustments on your first order.</p></div>
        </div>
    </div>
</section>

<?php if ( class_exists( 'WooCommerce' ) ) : ?>
<section style="padding:64px 0; background:#FFFFFF;">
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
