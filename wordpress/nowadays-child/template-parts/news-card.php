<?php
/**
 * News card used in grids.
 *
 * @package oav
 */
?>
<article id="post-<?php the_ID(); ?>" <?php post_class( 'news-card reveal' ); ?>>
	<a class="news-card__media" href="<?php the_permalink(); ?>">
		<?php
		if ( has_post_thumbnail() ) {
			the_post_thumbnail( 'large', array( 'loading' => 'lazy' ) );
		} else {
			?>
			<img src="<?php echo esc_url( oav_asset( 'img/news-makedonia.png' ) ); ?>" alt="" loading="lazy">
			<?php
		}
		?>
	</a>
	<div class="news-card__body">
		<div class="news-card__meta">
			<span class="tag"><?php echo esc_html( oav_first_category() ); ?></span>
			<span><?php echo esc_html( get_the_date( 'M Y' ) ); ?></span>
		</div>
		<h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
		<p><?php echo esc_html( wp_trim_words( get_the_excerpt(), 18, '…' ) ); ?></p>
		<span class="link-arrow"><?php esc_html_e( 'Read more', 'oav' ); ?> <?php echo oav_icon( 'arrow' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
	</div>
</article>
