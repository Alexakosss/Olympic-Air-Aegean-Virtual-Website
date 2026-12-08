<?php
/**
 * Site header.
 *
 * @package oav
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="profile" href="https://gmpg.org/xfn/11">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#main"><?php esc_html_e( 'Skip to content', 'oav' ); ?></a>

<header class="site-header" id="siteHeader">
	<div class="container">
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="brand" aria-label="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?> — <?php esc_attr_e( 'home', 'oav' ); ?>">
			<img src="<?php echo esc_url( oav_asset( 'img/logo-white.png' ) ); ?>" alt="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?>">
		</a>

		<button class="nav-toggle" id="navToggle" aria-label="<?php esc_attr_e( 'Toggle menu', 'oav' ); ?>" aria-expanded="false">
			<span></span><span></span><span></span>
		</button>

		<nav class="site-nav" id="siteNav" aria-label="<?php esc_attr_e( 'Main', 'oav' ); ?>">
			<ul class="nav-list">
				<?php oav_render_nav(); ?>
			</ul>
			<div class="nav-actions">
				<a class="nav-login" href="<?php echo esc_url( OAV_DISPATCH_URL ); ?>"><?php esc_html_e( 'Login', 'oav' ); ?></a>
				<a class="btn btn--primary btn--sm" href="<?php echo esc_url( OAV_REGISTER_URL ); ?>"><?php esc_html_e( 'Register', 'oav' ); ?></a>
			</div>
		</nav>
	</div>
</header>

<main id="main">
