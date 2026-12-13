<?php get_header(); ?>
<div class="bs-container">
    <?php while ( have_posts() ) : the_post(); ?>
        <article <?php post_class(); ?>>
            <?php if ( ! is_front_page() ) : ?>
                <h1><?php the_title(); ?></h1>
            <?php endif; ?>
            <div class="entry-content">
                <?php the_content(); ?>
            </div>
        </article>
    <?php endwhile; ?>
</div>
<?php get_footer(); ?>
