<?php
/**
 * Shared news/blog listing used by index.php and archive.php.
 *
 * @package oav
 */

$blog_id  = (int) get_option( 'page_for_posts' );
$blog_url = $blog_id ? get_permalink( $blog_id ) : home_url( '/blog/' );

$title = '';
$lead  = '';

if ( is_home() ) {
	$title = $blog_id ? get_the_title( $blog_id ) : __( 'News & updates', 'oav' );
	$lead  = $blog_id ? get_post_field( 'post_excerpt', $blog_id ) : '';
	if ( ! $lead ) {
		$lead = __( 'Scenery releases, aircraft launches and what the community is talking about.', 'oav' );
	}
} elseif ( is_search() ) {
	$title = __( 'Search results', 'oav' );
	/* translators: %s: search query. */
	$lead = sprintf( __( 'Results for “%s”', 'oav' ), get_search_query() );
} elseif ( is_archive() ) {
	$title = wp_strip_all_tags( get_the_archive_title() );
	$title = preg_replace( '/^[^:]+:\s*/', '', $title );
	$lead  = wp_strip_all_tags( get_the_archive_description() );
} else {
	$title = get_the_title();
}
?>

<section class="page-hero">
	<div class="container">
		<nav class="crumbs" aria-label="<?php esc_attr_e( 'Breadcrumb', 'oav' ); ?>">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'oav' ); ?></a><span>/</span>
			<a href="<?php echo esc_url( $blog_url ); ?>"><?php esc_html_e( 'News', 'oav' ); ?></a>
			<?php if ( ! is_home() && $title ) : ?><span>/</span><?php echo esc_html( $title ); ?><?php endif; ?>
		</nav>
		<h1><?php echo esc_html( $title ); ?></h1>
		<?php if ( $lead ) : ?><p><?php echo esc_html( $lead ); ?></p><?php endif; ?>
	</div>
</section>

<section class="section">
	<div class="container">
		<?php if ( have_posts() ) : ?>
			<div class="news-grid">
				<?php
				while ( have_posts() ) :
					the_post();
					get_template_part( 'template-parts/news-card' );
				endwhile;
				?>
			</div>
			<div class="oav-pagination">
				<?php
				the_posts_pagination(
					array(
						'mid_size'  => 1,
						'prev_text' => __( 'Newer', 'oav' ),
						'next_text' => __( 'Older', 'oav' ),
					)
				);
				?>
			</div>
		<?php else : ?>
			<p class="empty-state"><?php esc_html_e( 'Nothing here yet — check back soon.', 'oav' ); ?></p>
		<?php endif; ?>
	</div>
</section>
