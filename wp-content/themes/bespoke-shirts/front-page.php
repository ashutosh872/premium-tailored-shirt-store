<?php get_header(); ?>

<!-- 1. Circular Category Strip -->
<section class="bs-cat-strip">
    <?php
    $cats = [
        [ 'Shirts', '/shop/', 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=240&q=80' ],
        [ 'Custom Made', '/custom-tailoring/', 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=240&q=80' ],
        [ 'White Edit', '/custom-tailoring/', 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=240&q=80' ],
        [ 'Oxford', '/custom-tailoring/', 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=240&q=80' ],
        [ 'Linen', '/custom-tailoring/', 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=240&q=80' ],
        [ 'Workwear', '/shop/', 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=240&q=80' ],
        [ 'Fit Guide', '/measurement-guide/', 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=240&q=80' ],
        [ 'Track Order', '/order-tracking/', 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=240&q=80' ],
    ];
    foreach ( $cats as $c ) : ?>
        <a href="<?php echo esc_url( home_url( $c[1] ) ); ?>" class="bs-cat-tile">
            <img src="<?php echo esc_url( $c[2] ); ?>" alt="<?php echo esc_attr( $c[0] ); ?>">
            <span><?php echo esc_html( $c[0] ); ?></span>
        </a>
    <?php endforeach; ?>
</section>

<!-- 2. 2-Column Split Hero -->
<section class="bs-hero-split">
    <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" class="bs-hero-card" style="background-image:url('https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=80');">
        <h2>The Winter Edit</h2>
        <span class="bs-hero-link">EXPLORE COLLECTION</span>
    </a>
    <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" class="bs-hero-card" style="background-image:url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80');">
        <h2>Tailored To Measure</h2>
        <span class="bs-hero-link">DESIGN YOUR SHIRT</span>
    </a>
</section>

<!-- 3. New Releases Carousel Grid -->
<?php
global $wpdb;
$fabrics = $wpdb->get_results( "SELECT * FROM {$wpdb->prefix}bespoke_fabrics WHERE active = 1 ORDER BY id ASC" );
$shirt_imgs = [
    'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80',
];
?>
<section class="bs-sec">
    <div class="bs-sec-head">
        <h2 class="bs-sec-title">New Releases<sup><?php echo count( $fabrics ); ?></sup></h2>
        <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" class="bs-pill-btn">VIEW ALL</a>
    </div>
    <div class="bs-tabs" id="bs-nr-tabs">
        <button type="button" class="bs-tab active" data-filter="all" style="background:var(--color-ink);color:#fff;cursor:pointer;">ALL</button>
        <button type="button" class="bs-tab" data-filter="poplin" style="background:#fff;cursor:pointer;">POPLIN</button>
        <button type="button" class="bs-tab" data-filter="oxford" style="background:#fff;cursor:pointer;">OXFORD</button>
        <button type="button" class="bs-tab" data-filter="twill" style="background:#fff;cursor:pointer;">TWILL</button>
        <button type="button" class="bs-tab" data-filter="linen" style="background:#fff;cursor:pointer;">LINEN</button>
    </div>
    <div class="bs-rail" id="bs-nr-rail">
        <?php foreach ( $fabrics as $i => $f ) : ?>
            <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" class="bs-pcard" data-weave="<?php echo esc_attr( strtolower( $f->weave ) ); ?>">
                <div class="bs-pcard-img">
                    <span class="bs-badge-new">New</span>
                    <img src="<?php echo esc_url( $shirt_imgs[ $i % count( $shirt_imgs ) ] ); ?>" alt="<?php echo esc_attr( $f->name ); ?>">
                </div>
                <div class="bs-pcard-title"><?php echo esc_html( $f->name ); ?></div>
                <div class="bs-pcard-price">₹ <?php echo esc_html( number_format( (float) $f->price, 0 ) ); ?></div>
                <div class="bs-swatches">
                    <span style="background:<?php echo esc_attr( $f->color_hex ); ?>;"></span>
                    <span style="background:#1E2A3A;"></span>
                    <span style="background:#EDE7D9;"></span>
                </div>
            </a>
        <?php endforeach; ?>
    </div>
</section>
<script>
document.addEventListener('DOMContentLoaded', function() {
  const tabs = document.querySelectorAll('#bs-nr-tabs .bs-tab');
  const cards = document.querySelectorAll('#bs-nr-rail .bs-pcard');
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const f = this.dataset.filter;
      tabs.forEach(t => {
        t.classList.remove('active');
        t.style.background = '#fff';
        t.style.color = '#151515';
      });
      this.classList.add('active');
      this.style.background = '#151515';
      this.style.color = '#fff';
      cards.forEach(c => {
        c.style.display = (f === 'all' || c.dataset.weave === f) ? 'flex' : 'none';
      });
    });
  });
});
</script>

<!-- 4. Custom Made 50/50 Split Banner -->
<section class="bs-split-banner">
    <div class="bs-split-left">
        <span style="font-size:0.75rem;letter-spacing:0.14em;color:#5B5B5B;margin-bottom:12px;">CUSTOM MADE</span>
        <h2 style="font-family:var(--font-serif);font-size:clamp(1.8rem,3vw,2.6rem);font-weight:400;margin:0 0 22px;max-width:420px;">“Crafted to Your Exact Measure, Stitch by Stitch”</h2>
        <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" class="bs-pill-btn" style="padding:12px 32px;margin-bottom:18px;">SHOP CUSTOM MADE</a>
        <span style="font-size:0.85rem;color:#5B5B5B;">50,000+ Loyal Customers</span>
    </div>
    <div class="bs-split-right" style="background-image:url('https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=80');"></div>
</section>

<!-- 5. The Best Bits Bento Grid -->
<section class="bs-sec">
    <h2 class="bs-sec-title" style="margin-bottom:18px;">The Best Bits</h2>
    <div class="bs-bento-r1">
        <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" class="bs-bento-card" style="background-image:url('https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80');">
            <div><small style="letter-spacing:0.12em;">BESPOKE</small><h3 style="color:#fff;margin:4px 0 0;">From Collar to Cuff &rarr;</h3></div>
        </a>
        <a href="<?php echo esc_url( home_url( '/shop/' ) ); ?>" class="bs-bento-card" style="background-image:url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80');">
            <div><small style="letter-spacing:0.12em;">COLLECTION</small><h3 style="color:#fff;margin:4px 0 0;">The Executive Wardrobe &rarr;</h3></div>
        </a>
    </div>
    <div class="bs-bento-r2">
        <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" class="bs-bento-card" style="background-image:url('https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80');">
            <div><small style="letter-spacing:0.12em;">EDIT</small><h3 style="color:#fff;margin:4px 0 0;">The Best Dressed Guest &rarr;</h3></div>
        </a>
        <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" class="bs-bento-card" style="background-image:url('https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=900&q=80');">
            <div><small style="letter-spacing:0.12em;">LIMITED EDITION</small><h3 style="color:#fff;margin:4px 0 0;">Egyptian Giza Poplin &rarr;</h3></div>
        </a>
        <a href="<?php echo esc_url( home_url( '/measurement-guide/' ) ); ?>" class="bs-bento-card" style="background-image:url('https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=700&q=80');">
            <div><small style="letter-spacing:0.12em;">FIT GUIDE</small><h3 style="color:#fff;margin:4px 0 0;">5 Common Fit Mistakes &rarr;</h3></div>
        </a>
    </div>
</section>

<!-- 6. 4-Column Trust Metrics & Reviews -->
<section class="bs-stats-bar">
    <div class="bs-stat"><strong>4.8 &#9733;</strong><span>2k+ Google Ratings</span></div>
    <div class="bs-stat"><strong>150+</strong><span>Cities Shipped</span></div>
    <div class="bs-stat"><strong>2 Million+</strong><span>Garments Produced</span></div>
    <div class="bs-stat"><strong>100%</strong><span>Fit Guarantee</span></div>
</section>

<section class="bs-reviews">
    <div class="bs-review-card">
        <div><div style="color:#F1C40F;margin-bottom:10px;">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p style="margin:0;">“The Giza cotton poplin and custom collar fit are unmatched. My saved profile made reordering effortless.”</p></div>
        <strong>Aarav Mehta</strong>
    </div>
    <div class="bs-review-card">
        <div><div style="color:#F1C40F;margin-bottom:10px;">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p style="margin:0;">“Ordered a French cuff white shirt with cuff monogram for my wedding—arrived in 6 days, spot-on fit.”</p></div>
        <strong>Rohan Kapoor</strong>
    </div>
    <div class="bs-review-card">
        <div><div style="color:#F1C40F;margin-bottom:10px;">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p style="margin:0;">“Clean studio experience and breathable Italian linen. Best custom shirt experience online.”</p></div>
        <strong>Vikram Nair</strong>
    </div>
</section>

<?php get_footer(); ?>
