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
    <div class="bs-header-inner">
        <div class="bs-header-left">
            <button type="button" class="bs-hamburger" aria-label="Open menu" onclick="document.getElementById('bs-drawer').classList.add('open');document.getElementById('bs-backdrop').classList.add('open');">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="bs-logo">AURELIA BESPOKE</a>
        </div>

        <div class="bs-search-wrap">
            <form role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>" class="bs-search-form">
                <input type="search" name="s" placeholder="Search for giza cotton shirts" value="<?php echo esc_attr( get_search_query() ); ?>">
                <input type="hidden" name="post_type" value="product">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5B5B5B" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </form>
        </div>

        <div class="bs-header-icons">
            <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" class="bs-icon-link" title="Custom Made">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </a>
            <a href="<?php echo esc_url( home_url( '/order-tracking/' ) ); ?>" class="bs-icon-link" title="Track Order">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </a>
            <?php if ( class_exists( 'WooCommerce' ) ) : ?>
                <a href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>" class="bs-icon-link" title="Account">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </a>
                <a href="<?php echo esc_url( wc_get_cart_url() ); ?>" class="bs-icon-link" title="Shopping Bag">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                    <span>(<?php echo WC()->cart ? WC()->cart->get_cart_contents_count() : 0; ?>)</span>
                </a>
            <?php endif; ?>
        </div>
    </div>
</header>

<div id="bs-backdrop" class="bs-drawer-backdrop" onclick="document.getElementById('bs-drawer').classList.remove('open');this.classList.remove('open');"></div>
<aside id="bs-drawer" class="bs-drawer">
    <div class="bs-drawer-head">
        <strong style="letter-spacing:0.12em;">AURELIA BESPOKE</strong>
        <button type="button" onclick="document.getElementById('bs-drawer').classList.remove('open');document.getElementById('bs-backdrop').classList.remove('open');" style="background:none;border:none;font-size:1.5rem;cursor:pointer;">&times;</button>
    </div>
    <ul class="bs-drawer-links">
        <li><a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>"><strong>Custom Made Shirts</strong></a></li>
        <li><a href="<?php echo esc_url( home_url( '/shop/' ) ); ?>">Ready-Made Shirts</a></li>
        <li><a href="<?php echo esc_url( home_url( '/measurement-guide/' ) ); ?>">Measurement &amp; Fit Guide</a></li>
        <li><a href="<?php echo esc_url( home_url( '/order-tracking/' ) ); ?>">Track Your Order</a></li>
        <?php if ( class_exists( 'WooCommerce' ) ) : ?>
            <li><a href="<?php echo esc_url( wc_get_page_permalink( 'myaccount' ) ); ?>">My Account</a></li>
            <li><a href="<?php echo esc_url( wc_get_cart_url() ); ?>">Shopping Bag</a></li>
        <?php endif; ?>
    </ul>
</aside>

<main class="bs-main">
