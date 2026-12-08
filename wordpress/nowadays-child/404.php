<?php
/**
 * 404 template.
 *
 * @package oav
 */

get_header();
?>

<section class="page-hero">
	<div class="container">
		<nav class="crumbs" aria-label="<?php esc_attr_e( 'Breadcrumb', 'oav' ); ?>">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'oav' ); ?></a><span>/</span>
			<?php esc_html_e( 'Page not found', 'oav' ); ?>
		</nav>
		<h1><?php esc_html_e( 'Lost in the skies?', 'oav' ); ?></h1>
		<p><?php esc_html_e( 'The page you were looking for has diverted, retired or never took off in the first place.', 'oav' ); ?></p>
	</div>
</section>

<section class="section">
	<div class="container container--narrow">
		<div class="prose">
			<p><?php esc_html_e( 'Check the address, or head back to one of these:', 'oav' ); ?></p>
		</div>
		<div class="hero__actions" style="margin-top:8px">
			<a class="btn btn--primary" href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Back to home', 'oav' ); ?></a>
			<a class="btn btn--outline" href="<?php echo esc_url( home_url( '/blog/' ) ); ?>"><?php esc_html_e( 'Latest news', 'oav' ); ?></a>
			<a class="btn btn--outline" href="<?php echo esc_url( OAV_FORUM_URL ); ?>"><?php esc_html_e( 'Forum', 'oav' ); ?></a>
		</div>
	</div>
</section>

<?php
get_footer();
