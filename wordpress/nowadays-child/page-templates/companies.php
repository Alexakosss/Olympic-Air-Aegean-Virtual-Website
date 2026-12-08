<?php
/**
 * Template Name: Companies Overview
 *
 * One page presenting the seven subsidiaries of the group.
 *
 * @package oav
 */

get_header();

$companies = array(
	array(
		'id'    => 'airways',
		'code'  => 'OAL',
		'name'  => 'Airways',
		'text'  => 'The main subsidiary of OAV, handling all scheduled domestic and international flights and essentially following the schedule of the real Olympic Air. The natural home for pilots who love airline-style operations around the Greek network and beyond.',
		'fleet' => 'Airbus A320 family · turboprops',
		'tags'  => array( 'Airbus A320', 'A321', 'Dash 8', 'ATR 42/72' ),
		'url'   => home_url( '/olympic-airways/' ),
	),
	array(
		'id'    => 'aeroclub',
		'code'  => 'AEC',
		'name'  => 'Aeroclub',
		'text'  => 'Aeroclub simulates the environment of a small flying club. Pilots can fly anywhere they wish using the aircraft in the fleet — the perfect place for your very first hours, VFR hops and island-hopping at low altitude.',
		'fleet' => 'Single-engine trainers',
		'tags'  => array( 'Cessna 172', 'Diamond DA40', 'Piper PA-28' ),
		'url'   => home_url( '/olympic-aeroclub/' ),
	),
	array(
		'id'    => 'airlines',
		'code'  => 'OAA',
		'name'  => 'Airlines',
		'text'  => 'Airlines fully simulates the financial model of a real carrier. Every decision — routes, aircraft, crews — has a consequence, and pilots experience what it takes to keep an airline profitable.',
		'fleet' => 'Narrow-body jets',
		'tags'  => array( 'Airbus A319', 'A320', 'A321' ),
		'url'   => home_url( '/airlines/' ),
	),
	array(
		'id'    => 'cargo',
		'code'  => 'OAC',
		'name'  => 'Cargo',
		'text'  => 'Cargo is the freight arm of the group, handling all cargo flights and simulating a real airline\'s financial model. Night departures, heavy loads and long sectors across Europe and beyond.',
		'fleet' => 'Freighters',
		'tags'  => array( 'B737-800BCF', 'ATR 72F', 'wide-body freighters' ),
		'url'   => home_url( '/olympic-cargo/' ),
	),
	array(
		'id'    => 'charter',
		'code'  => 'OCH',
		'name'  => 'Charter',
		'text'  => 'Charter was formed to serve international destinations with increased tourist demand — seasonal routes, holiday hotspots and the busy summer schedule of the Mediterranean.',
		'fleet' => 'Narrow-body jets',
		'tags'  => array( 'Airbus A320', 'A321', 'seasonal wet-lease types' ),
		'url'   => home_url( '/olympic-charter/' ),
	),
	array(
		'id'    => 'executive',
		'code'  => 'OEX',
		'name'  => 'Executive',
		'text'  => 'Executive simulates an executive airline tasked with transporting VIP passengers to and from business hubs — mainly — as well as resorts around the world. Small jets, big standards.',
		'fleet' => 'Business jets',
		'tags'  => array( 'Citation CJ4', 'Embraer Phenom 300', 'Challenger 350' ),
		'url'   => home_url( '/olympic-executive/' ),
	),
	array(
		'id'    => 'supersonic',
		'code'  => 'OSC',
		'name'  => 'Supersonic',
		'text'  => 'Supersonic operates the Concorde. Because of the special nature of the aircraft and supersonic flight in general, it could not sit inside any other company — so it got its own. The fastest career in the group.',
		'fleet' => 'Concorde',
		'tags'  => array( 'Aérospatiale/BAC Concorde' ),
		'url'   => home_url( '/olympic-supersonic/' ),
	),
);
?>

<section class="page-hero">
	<div class="container">
		<nav class="crumbs" aria-label="<?php esc_attr_e( 'Breadcrumb', 'oav' ); ?>">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'oav' ); ?></a><span>/</span>
			<?php esc_html_e( 'Operations / Companies', 'oav' ); ?>
		</nav>
		<h1><?php esc_html_e( 'One group, seven airlines', 'oav' ); ?></h1>
		<p><?php esc_html_e( 'Every member chooses the virtual career that fits them — light and relaxed, or demanding and procedural. You can fly for all of them.', 'oav' ); ?></p>
	</div>
</section>

<section class="section">
	<div class="container">
		<div class="company-chips">
			<?php foreach ( $companies as $company ) : ?>
				<a class="chip" href="#<?php echo esc_attr( $company['id'] ); ?>"><?php echo esc_html( $company['name'] ); ?></a>
			<?php endforeach; ?>
		</div>

		<?php foreach ( $companies as $company ) : ?>
			<section class="company-section reveal" id="<?php echo esc_attr( $company['id'] ); ?>">
				<div class="company-section__badge">
					<div class="company-section__code"><?php echo esc_html( $company['code'] ); ?></div>
					<div class="company-section__fleet"><strong><?php esc_html_e( 'Typical fleet', 'oav' ); ?></strong><?php echo esc_html( $company['fleet'] ); ?></div>
				</div>
				<div>
					<h2><?php echo esc_html( $company['name'] ); ?></h2>
					<p><?php echo esc_html( $company['text'] ); ?></p>
					<div class="fleet-tags">
						<?php foreach ( $company['tags'] as $tag ) : ?>
							<span><?php echo esc_html( $tag ); ?></span>
						<?php endforeach; ?>
					</div>
					<a class="link-arrow" href="<?php echo esc_url( $company['url'] ); ?>"><?php esc_html_e( 'Visit the company page', 'oav' ); ?> <?php echo oav_icon( 'arrow' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></a>
					<a class="link-arrow" href="<?php echo esc_url( OAV_DISPATCH_URL ); ?>" style="margin-left:22px"><?php esc_html_e( 'Open in Dispatch', 'oav' ); ?> <?php echo oav_icon( 'arrow' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></a>
				</div>
			</section>
		<?php endforeach; ?>
	</div>
</section>

<?php get_template_part( 'template-parts/cta-band' ); ?>

<?php get_footer(); ?>
