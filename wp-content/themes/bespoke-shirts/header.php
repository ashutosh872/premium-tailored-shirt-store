<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<header class="bs-header">
    <div class="bs-container bs-header-inner">
        <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="bs-logo" style="white-space:nowrap;">
            Aurelia Bespoke
        </a>
        <nav class="bs-nav" aria-label="Primary Navigation">
            <?php
            wp_nav_menu( [
                'theme_location' => 'primary',
                'container'      => false,
                'fallback_cb'    => function () {
                    echo '<ul>';
                    echo '<li><a href="' . esc_url( home_url( '/custom-tailoring/' ) ) . '">Custom Tailoring</a></li>';
                    echo '<li><a href="' . esc_url( home_url( '/shop/' ) ) . '">Ready-Made</a></li>';
                    echo '<li><a href="' . esc_url( home_url( '/measurement-guide/' ) ) . '">Fit Guide</a></li>';
                    echo '<li><a href="' . esc_url( home_url( '/order-tracking/' ) ) . '">Track Order</a></li>';
                    echo '</ul>';
                },
            ] );
            ?>
        </nav>
        <div class="bs-header-actions">
            <form role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>" style="display:flex;gap:6px;">
                <input type="search" name="s" placeholder="Search shirts..." value="<?php echo esc_attr( get_search_query() ); ?>" style="padding:6px 10px;border:1px solid #E5E2DC;border-radius:4px;font-size:0.85rem;">
                <input type="hidden" name="post_type" value="product">
            </form>
            <?php if ( class_exists( 'WooCommerce' ) ) : ?>
                <a href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>">Account</a>
                <a href="<?php echo esc_url( wc_get_cart_url() ); ?>" class="bs-btn bs-btn-outline" style="padding:8px 16px;">
                    Bag (<?php echo WC()->cart ? WC()->cart->get_cart_contents_count() : 0; ?>)
                </a>
            <?php endif; ?>
        </div>
    </div>
</header>
<main class="bs-main">
