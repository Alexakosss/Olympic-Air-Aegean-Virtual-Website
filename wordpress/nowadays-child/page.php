<?php
/**
 * Default page template.
 *
 * @package oav
 */

get_header();

while ( have_posts() ) :
	the_post();
	?>

	<section class="page-hero">
		<div class="container">
			<nav class="crumbs" aria-label="<?php esc_attr_e( 'Breadcrumb', 'oav' ); ?>">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'oav' ); ?></a><span>/</span>
				<?php echo esc_html( get_the_title() ); ?>
			</nav>
			<h1><?php the_title(); ?></h1>
			<?php if ( has_excerpt() ) : ?><p><?php echo esc_html( get_the_excerpt() ); ?></p><?php endif; ?>
		</div>
	</section>

	<section class="section">
		<div class="container container--narrow">
			<div class="prose">
				<?php
				the_content();
				wp_link_pages();
				?>
			</div>
		</div>
	</section>

	<?php get_template_part( 'template-parts/cta-band' ); ?>

	<?php
endwhile;

get_footer();
