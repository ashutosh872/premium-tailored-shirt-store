</main>
<footer class="bs-footer">
    <div class="bs-footer-top">
        <div>
            <h3 style="font-size:1.6rem;font-weight:400;margin:0 0 10px;color:#fff;">Be First in Line</h3>
            <p style="color:#B5B5B5;margin-bottom:20px;">Early access to new drops, fabric stories and store openings. No spam, ever.</p>
            <form onsubmit="event.preventDefault();alert('Subscribed to Aurelia Bespoke updates.');" style="display:flex;border-bottom:1px solid rgba(255,255,255,0.35);padding-bottom:8px;margin-bottom:14px;">
                <input type="email" placeholder="Your Email Address" required style="background:transparent;border:none;color:#fff;flex:1;outline:none;font-size:0.9rem;">
                <button type="submit" style="background:none;border:none;color:#fff;letter-spacing:0.1em;font-size:0.78rem;cursor:pointer;">JOIN</button>
            </form>
        </div>
        <div class="bs-footer-cols">
            <div>
                <h4>Shop</h4>
                <a href="<?php echo esc_url( home_url( '/shop/' ) ); ?>">New Arrivals</a>
                <a href="<?php echo esc_url( home_url( '/shop/' ) ); ?>">Ready-Made Shirts</a>
                <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>">Custom Made</a>
            </div>
            <div>
                <h4>Help</h4>
                <a href="<?php echo esc_url( home_url( '/measurement-guide/' ) ); ?>">Fit &amp; Measurement Guide</a>
                <a href="<?php echo esc_url( home_url( '/order-tracking/' ) ); ?>">Track Order</a>
                <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>">Alterations &amp; Care</a>
            </div>
            <div>
                <h4>About</h4>
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>">Our Atelier</a>
                <a href="<?php echo esc_url( home_url( '/wp-admin/' ) ); ?>">Store Admin</a>
            </div>
        </div>
    </div>
    <div class="bs-footer-bottom">
        <div>
            <div style="font-size:1.5rem;letter-spacing:0.14em;font-weight:600;">AURELIA BESPOKE</div>
        </div>
        <div style="text-align:right;color:#979797;font-size:0.8rem;">
            <div>Secure payments &middot; UPI &middot; Cards &middot; Net banking &middot; COD</div>
            <div>&copy; <?php echo date( 'Y' ); ?> Aurelia Bespoke &middot; Privacy &middot; Terms</div>
        </div>
    </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
