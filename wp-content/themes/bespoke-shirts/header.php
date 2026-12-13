<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?> style="background:#FFFFFF;color:#111111;">
<?php wp_body_open(); ?>

<a href="<?php echo esc_url( home_url( '/measurement-guide/' ) ); ?>" style="display:block;background:#111111;color:#FFFFFF;text-align:center;padding:8px 16px;font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;">
    Complimentary Shipping &amp; Free 30-Day Alterations &middot; Book a Stylist
</a>

<header style="position:sticky;top:0;z-index:50;background:#FFFFFF;border-bottom:1px solid #E5E5E5;height:64px;">
    <div style="max-width:1440px;margin:0 auto;padding:0 24px;height:100%;display:flex;align-items:center;justify-content:space-between;gap:24px;">
        <div style="display:flex;align-items:center;gap:32px;">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" style="font-size:1.05rem;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;white-space:nowrap;">
                AURELIA BESPOKE
            </a>
            <nav style="display:flex;gap:24px;font-size:0.75rem;letter-spacing:0.12em;text-transform:uppercase;white-space:nowrap;">
                <a href="<?php echo esc_url( home_url( '/shop/' ) ); ?>">Shirts</a>
                <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>">Customise</a>
                <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>">Fabrics</a>
                <a href="<?php echo esc_url( home_url( '/measurement-guide/' ) ); ?>">Book a Stylist</a>
            </nav>
        </div>

        <div style="display:flex;align-items:center;gap:20px;font-size:0.75rem;letter-spacing:0.1em;text-transform:uppercase;white-space:nowrap;">
            <form role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>" style="display:flex;align-items:center;">
                <input type="search" name="s" placeholder="Search..." value="<?php echo esc_attr( get_search_query() ); ?>" style="padding:6px 10px;border:1px solid #E5E5E5;font-size:0.75rem;width:140px;">
                <input type="hidden" name="post_type" value="product">
            </form>
            <?php if ( class_exists( 'WooCommerce' ) ) : ?>
                <a href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>">Account</a>
                <a href="<?php echo esc_url( wc_get_cart_url() ); ?>" style="border:1px solid #E5E5E5;padding:7px 14px;">
                    Bag (<?php echo WC()->cart ? WC()->cart->get_cart_contents_count() : 0; ?>)
                </a>
            <?php endif; ?>
        </div>
    </div>
</header>

<main class="bs-main">
