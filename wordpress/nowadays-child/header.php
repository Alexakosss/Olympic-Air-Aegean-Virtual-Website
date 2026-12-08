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
<script>
(function(){try{var t=localStorage.getItem("oav-theme");var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.setAttribute("data-theme","dark");}}catch(e){}})();
</script>
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#main"><?php esc_html_e( 'Skip to content', 'oav' ); ?></a>

<header class="site-header" id="siteHeader">
	<div class="container">
		<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="brand" aria-label="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?> — <?php esc_attr_e( 'home', 'oav' ); ?>">
			<img src="<?php echo esc_url( oav_asset( 'img/logo-mark.png' ) ); ?>" alt="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?>">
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

		<button class="theme-toggle" id="themeToggle" type="button" aria-label="<?php esc_attr_e( 'Switch to dark mode', 'oav' ); ?>" aria-pressed="false">
			<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>
			<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
		</button>

	</div>
</header>

<main id="main">
