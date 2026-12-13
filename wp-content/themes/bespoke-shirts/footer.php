</main>
<footer style="background:#111111;color:#FFFFFF;padding:64px 0 32px;border-top:1px solid #E5E5E5;">
    <div style="max-width:1440px;margin:0 auto;padding:0 24px;">
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:36px;margin-bottom:48px;">
            <div>
                <div style="font-size:1rem;font-weight:600;letter-spacing:0.16em;margin-bottom:12px;">AURELIA BESPOKE</div>
                <p style="font-size:0.85rem;color:#AAAAAA;margin:0;">Custom-made shirts cut to your exact measurements from Egyptian Giza cotton, European linen, and Japanese oxford weaves.</p>
            </div>
            <div>
                <div style="font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;color:#A68A64;margin-bottom:14px;">Collections</div>
                <div style="display:flex;flex-direction:column;gap:8px;font-size:0.85rem;color:#E5E5E5;">
                    <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>">Custom Shirts</a>
                    <a href="<?php echo esc_url( home_url( '/shop/' ) ); ?>">Ready-Made Shirts</a>
                    <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>">All Fabrics</a>
                </div>
            </div>
            <div>
                <div style="font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;color:#A68A64;margin-bottom:14px;">Client Care</div>
                <div style="display:flex;flex-direction:column;gap:8px;font-size:0.85rem;color:#E5E5E5;">
                    <a href="<?php echo esc_url( home_url( '/measurement-guide/' ) ); ?>">Fit Guide &amp; Stylist</a>
                    <a href="<?php echo esc_url( home_url( '/order-tracking/' ) ); ?>">Track Order</a>
                    <?php if ( class_exists( 'WooCommerce' ) ) : ?>
                        <a href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>">My Account</a>
                    <?php endif; ?>
                </div>
            </div>
            <div>
                <div style="font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;color:#A68A64;margin-bottom:14px;">Our Guarantee</div>
                <p style="font-size:0.85rem;color:#AAAAAA;margin:0;">Complimentary shipping across India, 30-day free alterations, and a 100% Fit Guarantee on every custom order.</p>
            </div>
        </div>
        <div style="border-top:1px solid #2A2A2A;padding-top:20px;display:flex;justify-content:space-between;font-size:0.78rem;color:#888888;">
            <span>&copy; <?php echo date( 'Y' ); ?> Aurelia Bespoke. All rights reserved.</span>
            <span>Razorpay Test Mode &middot; Shiprocket Ready</span>
        </div>
    </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
