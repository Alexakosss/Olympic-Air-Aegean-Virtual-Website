<?php
/**
 * Site footer.
 *
 * @package oav
 */
?>
</main>

<footer class="site-footer">
	<div class="container">
		<div class="footer-main">
			<div class="footer-brand">
				<img src="<?php echo esc_url( oav_asset( 'img/logo-white.png' ) ); ?>" alt="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?>">
				<p><?php esc_html_e( "Olympic Air & Aegean Airlines Virtual — one of Europe's largest virtual airlines, flying together since 1995.", 'oav' ); ?></p>
				<div class="social-row">
					<a href="https://www.facebook.com/groups/oavirtual/" target="_blank" rel="noopener" aria-label="Facebook"><?php echo oav_social_icon( 'facebook' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></a>
					<a href="https://twitter.com/oavirtual" target="_blank" rel="noopener" aria-label="X / Twitter"><?php echo oav_social_icon( 'x' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></a>
					<a href="https://www.youtube.com/c/OlympicAirVirtual/featured" target="_blank" rel="noopener" aria-label="YouTube"><?php echo oav_social_icon( 'youtube' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></a>
					<a href="https://www.instagram.com/olympic_air_virtual" target="_blank" rel="noopener" aria-label="Instagram"><?php echo oav_social_icon( 'instagram' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></a>
				</div>
			</div>

			<div class="footer-col">
				<h4><?php esc_html_e( 'Explore', 'oav' ); ?></h4>
				<ul>
					<li><a href="<?php echo esc_url( home_url( '/oav-history/' ) ); ?>"><?php esc_html_e( 'History', 'oav' ); ?></a></li>
					<li><a href="<?php echo esc_url( home_url( '/our-mission/' ) ); ?>"><?php esc_html_e( 'Our Mission', 'oav' ); ?></a></li>
					<li><a href="<?php echo esc_url( home_url( '/staff/' ) ); ?>"><?php esc_html_e( 'The Management', 'oav' ); ?></a></li>
					<li><a href="<?php echo esc_url( home_url( '/olympic-airways/' ) ); ?>"><?php esc_html_e( 'Companies', 'oav' ); ?></a></li>
				</ul>
			</div>

			<div class="footer-col">
				<h4><?php esc_html_e( 'Operations', 'oav' ); ?></h4>
				<ul>
					<li><a href="<?php echo esc_url( home_url( '/pilot-roster/' ) ); ?>"><?php esc_html_e( 'Pilot Roster', 'oav' ); ?></a></li>
					<li><a href="<?php echo esc_url( home_url( '/who-is-online/' ) ); ?>"><?php esc_html_e( 'Who is Online', 'oav' ); ?></a></li>
					<li><a href="<?php echo esc_url( home_url( '/vatsim-map/' ) ); ?>"><?php esc_html_e( 'Live Maps', 'oav' ); ?></a></li>
					<li><a href="<?php echo esc_url( home_url( '/air-overall-statistics/' ) ); ?>"><?php esc_html_e( 'Statistics', 'oav' ); ?></a></li>
					<li><a href="<?php echo esc_url( home_url( '/vatsim-events/' ) ); ?>"><?php esc_html_e( 'Events', 'oav' ); ?></a></li>
				</ul>
			</div>

			<div class="footer-col">
				<h4><?php esc_html_e( 'Get started', 'oav' ); ?></h4>
				<ul>
					<li><a href="<?php echo esc_url( home_url( '/faq/' ) ); ?>"><?php esc_html_e( 'FAQ', 'oav' ); ?></a></li>
					<li><a href="<?php echo esc_url( OAV_REGISTER_URL ); ?>"><?php esc_html_e( 'Register', 'oav' ); ?></a></li>
					<li><a href="<?php echo esc_url( OAV_DISPATCH_URL ); ?>"><?php esc_html_e( 'Dispatch login', 'oav' ); ?></a></li>
					<li><a href="<?php echo esc_url( OAV_FORUM_URL ); ?>"><?php esc_html_e( 'Forum', 'oav' ); ?></a></li>
				</ul>
			</div>
		</div>

		<div class="footer-legal">
			<p><?php esc_html_e( 'This site is not affiliated in any way with the real Olympic Air® or Aegean Airlines®. It exists exclusively for use with flight simulation software. All trademarks — Microsoft, Olympic Air, Aegean Airlines, Boeing, Airbus and others — belong to their rightful owners. Nothing on this site should be used for real-world flight operations.', 'oav' ); ?></p>
		</div>

		<div class="footer-bottom">
			<span>&copy; <?php echo esc_html( date_i18n( 'Y' ) ); ?> <?php esc_html_e( 'OAV Group', 'oav' ); ?> &middot; <em>to Mike</em></span>
			<span><?php esc_html_e( 'Virtual airline for flight simulation use only', 'oav' ); ?></span>
		</div>
	</div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
