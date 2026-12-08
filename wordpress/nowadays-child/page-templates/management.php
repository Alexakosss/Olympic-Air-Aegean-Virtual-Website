<?php
/**
 * Template Name: The Management
 *
 * Staff page with portrait cards for the real OAV management team.
 * Data lives in oav_staff_members() (functions.php) and is filterable.
 *
 * @package oav
 */

get_header();

$oav_members = oav_staff_members();
?>

<main id="main">

	<section class="page-hero">
		<div class="container">
			<nav class="crumbs" aria-label="<?php esc_attr_e( 'Breadcrumb', 'oav' ); ?>">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'oav' ); ?></a><span>/</span>
				<?php esc_html_e( 'The Group / The Management', 'oav' ); ?>
			</nav>
			<h1><?php esc_html_e( 'The people behind the group', 'oav' ); ?></h1>
			<p><?php esc_html_e( 'From the board and the training team to the operations managers of all seven airlines — the volunteers who keep OAV running.', 'oav' ); ?></p>
		</div>
	</section>

	<section class="section">
		<div class="container">
			<div class="team-grid">
				<?php foreach ( $oav_members as $oav_member ) : ?>
					<?php
					$oav_initials = '';
					foreach ( preg_split( '/\s+/', $oav_member['name'] ) as $oav_word ) {
						$oav_initials .= mb_substr( $oav_word, 0, 1 );
					}
					$oav_initials = mb_strtoupper( mb_substr( $oav_initials, 0, 2 ) );
					?>
					<article class="team-card reveal">
						<?php if ( ! empty( $oav_member['photo'] ) ) : ?>
							<div class="team-photo">
								<img src="<?php echo esc_url( oav_asset( $oav_member['photo'] ) ); ?>" alt="<?php echo esc_attr( $oav_member['name'] ); ?>" loading="lazy">
							</div>
						<?php else : ?>
							<div class="team-photo team-photo--initials" aria-hidden="true"><?php echo esc_html( $oav_initials ); ?></div>
						<?php endif; ?>

						<div class="team-card__body">
							<h3><?php echo esc_html( $oav_member['name'] ); ?></h3>
							<div class="team-roles">
								<?php foreach ( $oav_member['roles'] as $oav_role ) : ?>
									<div class="team-card__role"><?php echo esc_html( $oav_role ); ?></div>
								<?php endforeach; ?>
							</div>
							<span class="team-call"><?php echo esc_html( $oav_member['callsign'] ); ?></span>
							<?php if ( ! empty( $oav_member['bio'] ) ) : ?>
								<p><?php echo esc_html( $oav_member['bio'] ); ?></p>
							<?php endif; ?>
							<?php if ( ! empty( $oav_member['duties'] ) ) : ?>
								<details class="team-duties">
									<summary><?php esc_html_e( 'Duties', 'oav' ); ?></summary>
									<ul>
										<?php foreach ( $oav_member['duties'] as $oav_duty ) : ?>
											<li><?php echo esc_html( $oav_duty ); ?></li>
										<?php endforeach; ?>
									</ul>
								</details>
							<?php endif; ?>
						</div>
					</article>
				<?php endforeach; ?>
			</div>
		</div>
	</section>

	<?php get_template_part( 'template-parts/cta-band' ); ?>

</main>

<?php
get_footer();
