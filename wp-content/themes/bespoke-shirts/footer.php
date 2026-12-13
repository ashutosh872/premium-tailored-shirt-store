</main>
<footer class="bs-footer">
    <div class="bs-container">
        <div class="bs-footer-grid">
            <div>
                <h4><?php bloginfo( 'name' ); ?></h4>
                <p>Custom-tailored and ready-made men's shirts crafted from fine Egyptian cotton, linen, and Japanese weaves.</p>
            </div>
            <div>
                <h4>Tailoring</h4>
                <p><a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>">Design Your Shirt</a></p>
                <p><a href="<?php echo esc_url( home_url( '/shop/' ) ); ?>">Ready-Made Collection</a></p>
                <p><a href="<?php echo esc_url( home_url( '/measurement-guide/' ) ); ?>">Measurement Guide</a></p>
            </div>
            <div>
                <h4>Client Care</h4>
                <p><a href="<?php echo esc_url( home_url( '/order-tracking/' ) ); ?>">Track Your Order</a></p>
                <?php if ( class_exists( 'WooCommerce' ) ) : ?>
                    <p><a href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>">My Account &amp; Saved Fits</a></p>
                <?php endif; ?>
            </div>
        </div>
        <div class="bs-footer-bottom">
            <span>&copy; <?php echo date( 'Y' ); ?> <?php bloginfo( 'name' ); ?>. All rights reserved.</span>
            <span>Powered by WordPress &amp; WooCommerce</span>
        </div>
    </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
