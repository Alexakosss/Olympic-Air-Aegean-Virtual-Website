<?php
/**
 * Single post.
 *
 * @package oav
 */

get_header();

while ( have_posts() ) :
	the_post();

	$categories = get_the_category();
	$primary    = $categories ? $categories[0] : null;
	$blog_id    = (int) get_option( 'page_for_posts' );
	$blog_url   = $blog_id ? get_permalink( $blog_id ) : home_url( '/blog/' );
	?>

	<section class="page-hero">
		<div class="container">
			<nav class="crumbs" aria-label="<?php esc_attr_e( 'Breadcrumb', 'oav' ); ?>">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'oav' ); ?></a><span>/</span>
				<a href="<?php echo esc_url( $blog_url ); ?>"><?php esc_html_e( 'News', 'oav' ); ?></a><span>/</span>
				<?php echo esc_html( wp_trim_words( get_the_title(), 8, '…' ) ); ?>
			</nav>
			<?php if ( $primary ) : ?>
				<a class="tag" href="<?php echo esc_url( get_category_link( $primary->term_id ) ); ?>"><?php echo esc_html( $primary->name ); ?></a>
			<?php endif; ?>
			<h1><?php the_title(); ?></h1>
			<?php if ( has_excerpt() ) : ?><p><?php echo esc_html( get_the_excerpt() ); ?></p><?php endif; ?>
		</div>
	</section>

	<?php if ( has_post_thumbnail() ) : ?>
		<div class="container">
			<figure class="article-cover">
				<?php the_post_thumbnail( 'full' ); ?>
			</figure>
		</div>
	<?php endif; ?>

	<section class="section" style="padding-top:<?php echo has_post_thumbnail() ? '0' : '64px'; ?>">
		<div class="container container--narrow">
			<div class="article-meta">
				<span><?php echo esc_html( get_the_date() ); ?></span>
				<span class="dot"></span>
				<span><?php echo esc_html( $primary ? $primary->name : __( 'News', 'oav' ) ); ?></span>
				<span class="dot"></span>
				<span><?php echo esc_html( get_the_author() ); ?></span>
			</div>
			<div class="prose">
				<?php
				the_content();
				wp_link_pages();
				?>
			</div>
		</div>
	</section>

	<?php
	$related_ids = array( get_the_ID() );
	$related     = new WP_Query(
		array(
			'posts_per_page'      => 3,
			'post__not_in'        => $related_ids,
			'ignore_sticky_posts' => true,
			'category__in'        => $primary ? array( $primary->term_id ) : array(),
		)
	);

	if ( $related->have_posts() ) :
		?>
		<section class="section section--bg section--tight">
			<div class="container">
				<div class="split-head reveal">
					<div class="section-head">
						<span class="eyebrow"><?php esc_html_e( 'Keep reading', 'oav' ); ?></span>
						<h2><?php esc_html_e( 'Related news', 'oav' ); ?></h2>
					</div>
					<a class="link-arrow" href="<?php echo esc_url( $blog_url ); ?>"><?php esc_html_e( 'All news', 'oav' ); ?> <?php echo oav_icon( 'arrow' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></a>
				</div>
				<div class="news-grid">
					<?php
					while ( $related->have_posts() ) :
						$related->the_post();
						get_template_part( 'template-parts/news-card' );
					endwhile;
					wp_reset_postdata();
					?>
				</div>
			</div>
		</section>
		<?php
	endif;
	?>

	<?php get_template_part( 'template-parts/cta-band' ); ?>

	<?php
endwhile;

get_footer();
