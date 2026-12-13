<?php get_header(); ?>

<!-- Full-bleed Editorial Hero -->
<section style="position:relative;min-height:560px;display:flex;align-items:center;justify-content:center;text-align:center;color:#FFFFFF;background:linear-gradient(rgba(17,17,17,0.48),rgba(17,17,17,0.52)),url('https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1600&q=80') center/cover no-repeat;padding:64px 24px;">
    <div style="max-width:760px;">
        <div style="font-size:0.75rem;letter-spacing:0.12em;text-transform:uppercase;color:#E5E5E5;margin-bottom:14px;">The Custom Shirt Makers</div>
        <h1 style="font-family:var(--font-serif);font-size:clamp(2.5rem,5vw,4rem);margin:0 0 18px;line-height:1.08;color:#FFFFFF;font-weight:500;">A Shirt Made Only For You</h1>
        <p style="font-size:1rem;color:#F6F5F3;margin:0 0 32px;">Tailored to your exact measurements from extra-long staple Egyptian Giza cotton, pure European linen, and Japanese oxford weaves.</p>
        <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;">
            <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" style="display:inline-flex;align-items:center;justify-content:center;background:#FFFFFF;color:#111111;border:1px solid #FFFFFF;padding:13px 28px;font-size:0.75rem;font-weight:500;text-transform:uppercase;letter-spacing:0.12em;">Customise a Shirt</a>
            <a href="<?php echo esc_url( home_url( '/measurement-guide/' ) ); ?>" style="display:inline-flex;align-items:center;justify-content:center;background:transparent;color:#FFFFFF;border:1px solid #FFFFFF;padding:13px 28px;font-size:0.75rem;font-weight:500;text-transform:uppercase;letter-spacing:0.12em;">Book a Home Visit</a>
        </div>
    </div>
</section>

<!-- How Custom Works 3-Step Strip -->
<section style="background:#F6F5F3;padding:48px 0;border-bottom:1px solid #E5E5E5;">
    <div style="max-width:1440px;margin:0 auto;padding:0 24px;display:grid;grid-template-columns:repeat(3,1fr);gap:24px;">
        <div style="background:#FFFFFF;border:1px solid #E5E5E5;padding:28px;">
            <div style="font-size:0.7rem;letter-spacing:0.12em;text-transform:uppercase;color:#A68A64;margin-bottom:8px;">01. Choose Your Fabric</div>
            <h3 style="font-family:var(--font-serif);font-size:1.4rem;margin:0 0 8px;">Milled for Longevity</h3>
            <p style="font-size:0.88rem;color:#666666;margin:0;">Filter by weave, thread count, GSM weight, and occasion across our curated mills.</p>
        </div>
        <div style="background:#FFFFFF;border:1px solid #E5E5E5;padding:28px;">
            <div style="font-size:0.7rem;letter-spacing:0.12em;text-transform:uppercase;color:#A68A64;margin-bottom:8px;">02. Customise Every Detail</div>
            <h3 style="font-family:var(--font-serif);font-size:1.4rem;margin:0 0 8px;">Collar, Cuff &amp; Monogram</h3>
            <p style="font-size:0.88rem;color:#666666;margin:0;">Preview your collar, cuff, placket, pocket, and custom monogram in real time.</p>
        </div>
        <div style="background:#FFFFFF;border:1px solid #E5E5E5;padding:28px;">
            <div style="font-size:0.7rem;letter-spacing:0.12em;text-transform:uppercase;color:#A68A64;margin-bottom:8px;">03. Fit Smart Sizing</div>
            <h3 style="font-family:var(--font-serif);font-size:1.4rem;margin:0 0 8px;">Precision Without Tape</h3>
            <p style="font-size:0.88rem;color:#666666;margin:0;">Save your Fit Smart profile in 30 seconds or book a master stylist visit.</p>
        </div>
    </div>
</section>

<!-- Curated Fabric Collections -->
<section style="padding:64px 0;">
    <div style="max-width:1440px;margin:0 auto;padding:0 24px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:28px;">
            <div>
                <div style="font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;color:#666666;margin-bottom:6px;">Curated Mills</div>
                <h2 style="font-family:var(--font-serif);font-size:2.1rem;margin:0;font-weight:500;">Fabric Collections</h2>
            </div>
            <a href="<?php echo esc_url( home_url( '/custom-tailoring/' ) ); ?>" style="font-size:0.75rem;letter-spacing:0.12em;text-transform:uppercase;border-bottom:1px solid #111111;padding-bottom:3px;">View All Fabrics</a>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;">
            <?php
            $cols = [
                [ 'Egyptian Cotton', '120/2 Ply Giza Poplin', '/custom-tailoring/', 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=800&q=80' ],
                [ 'Pure Linens', 'European Flax Weaves', '/custom-tailoring/', 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?auto=format&fit=crop&w=800&q=80' ],
                [ 'Everyday Oxfords', 'Textured Basketweave', '/shop/', 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80' ],
                [ 'Signature Herringbone', 'Evening & Formal Twills', '/shop/', 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=800&q=80' ],
            ];
            foreach ( $cols as $c ) : ?>
                <a href="<?php echo esc_url( home_url( $c[2] ) ); ?>" style="border:1px solid #E5E5E5;display:block;background:#FFFFFF;">
                    <div style="aspect-ratio:3/4;overflow:hidden;background:#F6F5F3;">
                        <img src="<?php echo esc_url( $c[3] ); ?>" alt="<?php echo esc_attr( $c[0] ); ?>" style="width:100%;height:100%;object-fit:cover;display:block;">
                    </div>
                    <div style="padding:16px;">
                        <div style="font-family:var(--font-serif);font-size:1.25rem;margin-bottom:4px;"><?php echo esc_html( $c[0] ); ?></div>
                        <div style="font-size:0.82rem;color:#666666;"><?php echo esc_html( $c[1] ); ?></div>
                    </div>
                </a>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Omnichannel Split Banner -->
<section style="display:grid;grid-template-columns:1fr 1fr;min-height:440px;border-top:1px solid #E5E5E5;border-bottom:1px solid #E5E5E5;">
    <div style="background:#F6F5F3;display:flex;flex-direction:column;justify-content:center;padding:56px 48px;">
        <div style="font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;color:#A68A64;margin-bottom:10px;">Omnichannel Tailoring</div>
        <h2 style="font-family:var(--font-serif);font-size:2.2rem;margin:0 0 14px;font-weight:500;">Visit Our Stores or Book a Home Stylist</h2>
        <p style="font-size:0.92rem;color:#666666;margin:0 0 28px;max-width:460px;">Meet a master fitter at our Delhi NCR, Mumbai, or Bengaluru ateliers—or have a stylist bring our fabric books to your home or office.</p>
        <div>
            <a href="<?php echo esc_url( home_url( '/measurement-guide/' ) ); ?>" style="display:inline-flex;align-items:center;justify-content:center;background:#111111;color:#FFFFFF;border:1px solid #111111;padding:13px 28px;font-size:0.75rem;font-weight:500;text-transform:uppercase;letter-spacing:0.12em;">Book Appointment</a>
        </div>
    </div>
    <div style="background:url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat;min-height:360px;"></div>
</section>

<?php get_footer(); ?>
