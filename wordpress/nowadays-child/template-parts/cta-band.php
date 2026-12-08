<?php
/**
 * Call-to-action band.
 *
 * @package oav
 */
?>
<section class="cta-band">
	<div class="container">
		<h2><?php esc_html_e( 'Start your virtual career.', 'oav' ); ?></h2>
		<p><?php esc_html_e( 'No experience required. Register, pick a subsidiary, and our instructors will take it from there.', 'oav' ); ?></p>
		<div class="hero__actions">
			<a class="btn btn--primary" href="<?php echo esc_url( OAV_REGISTER_URL ); ?>"><?php esc_html_e( 'Register now', 'oav' ); ?> <?php echo oav_icon( 'arrow' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></a>
			<a class="btn btn--ghost" href="<?php echo esc_url( home_url( '/dispatch-office/' ) ); ?>"><?php esc_html_e( 'The dispatch office', 'oav' ); ?></a>
		</div>
	</div>
</section>
