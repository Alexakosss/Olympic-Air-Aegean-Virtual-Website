<?php
/**
 * Front page.
 *
 * @package oav
 */

get_header();

$blog_url = get_option( 'page_for_posts' ) ? get_permalink( get_option( 'page_for_posts' ) ) : home_url( '/blog/' );

$features = array(
	array( 'monitor', 'Custom Dispatch Office', 'Developed and evolved in-house for years, our dispatch office has every function pilots and managers need to live the experience as real as it gets.' ),
	array( 'radio', 'Custom ACARS', 'Our own ACARS works hand-in-hand with the dispatch office and is available to every pilot of the group at no cost.' ),
	array( 'cap', 'Pilot Training', 'Whether you are a veteran or taking your first steps in flight simming, our instructors help you grow — training nights run weekly.' ),
	array( 'award', 'Ranking System', 'Start as a Second Officer and climb to Commercial Captain. Automated ranking tests and instructors evaluate you along the way.' ),
	array( 'users', 'Community', 'Discord, forum, events, tours and group flights on VATSIM and IVAO — a community that shares the same passion.' ),
	array( 'clock', 'History', 'Founded in 1995, OAV is today one of the biggest virtual airlines in Europe. Our motto? Come as you are!' ),
);

$companies = array(
	array( 'OAL', 'Airways', 'Scheduled domestic and international flights — the beating heart of the group.', home_url( '/olympic-airways/' ) ),
	array( 'AEC', 'Aeroclub', 'Light aircraft, anywhere you wish. The place to start from zero.', home_url( '/olympic-aeroclub/' ) ),
	array( 'OAA', 'Airlines', 'A full airline financial model, run like the real thing.', home_url( '/airlines/' ) ),
	array( 'OAC', 'Cargo', 'Freighters, logistics and heavy hauls across the network.', home_url( '/olympic-cargo/' ) ),
	array( 'OCH', 'Charter', 'Tourist hot spots and seasonal destinations all over the world.', home_url( '/olympic-charter/' ) ),
	array( 'OEX', 'Executive', 'VIP and business aviation on sleek corporate jets.', home_url( '/olympic-executive/' ) ),
	array( 'OSC', 'Supersonic', 'Concorde. Need we say more?', home_url( '/olympic-supersonic/' ) ),
);

$partners = array(
	array( 'vatsim.png', 'VATSIM', 'Officially registered airline', 'https://www.vatsim.net/', false ),
	array( 'simbrief.png', 'SimBrief', 'Flight planning partner', 'https://www.simbrief.com/', true ),
	array( 'chartfox.png', 'ChartFox', 'Charts partner', 'https://chartfox.org/', true ),
	array( 'flightsimmer.png', 'FlightSimmer.gr', 'Community partner', 'https://flightsimmer.gr', false ),
);

$forum_items = array(
	array( 'Training Night', 'OAL903 · 6 Dec' ),
	array( 'Flight Watch — MSFS 2020', 'OAL128 · 5 Dec' ),
	array( 'Wednesday group flight', 'OAL903 · 1 Dec' ),
	array( 'ACARS error message "True 1 0"', 'OAL853 · 30 Nov' ),
	array( 'Scandinavian Christmas Tour', 'OAL275 · 27 Nov' ),
);
?>

<section class="hero-split">
	<div class="hero-split__content">
		<div class="hero-split__inner">
			<span class="hero__eyebrow"><i></i> Olympic Air &amp; Aegean Airlines Virtual</span>
			<h1>Come as<br>you <em>are.</em></h1>
			<p>One of Europe's largest virtual airlines since 1995. Seven subsidiaries, a dispatch office we built ourselves, our own ACARS — and a community that flies together.</p>
			<div class="hero__actions">
				<a class="btn btn--primary" href="<?php echo esc_url( OAV_REGISTER_URL ); ?>">Join Us Now <?php echo oav_icon( 'arrow' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></a>
				<a class="btn btn--ghost" href="#group">Explore the Group</a>
			</div>
		</div>
	</div>
	<div class="hero-split__media">
		<img src="<?php echo esc_url( oav_asset( 'img/A3202.jpg' ) ); ?>" alt="Olympic Air Airbus A320 climbing at dusk" fetchpriority="high">
	</div>
</section>

<div class="stats-band">
	<div class="container">
		<div class="stats-band__card">
			<?php foreach ( oav_stats() as $stat ) : ?>
				<div class="stat">
					<div class="stat__num">
						<span data-count="<?php echo esc_attr( $stat['num'] ); ?>"><?php echo esc_html( number_format_i18n( $stat['num'] ) ); ?></span>
						<?php if ( ! empty( $stat['suffix'] ) ) : ?><small><?php echo esc_html( $stat['suffix'] ); ?></small><?php endif; ?>
					</div>
					<div class="stat__label"><?php echo esc_html( $stat['label'] ); ?></div>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</div>

<section class="section">
	<div class="container">
		<div class="section-head reveal">
			<span class="eyebrow">Why OAV</span>
			<h2>Built by pilots, for pilots.</h2>
			<p>Everything a virtual airline needs — dispatch, ACARS, training, ranks — made in-house and refined over almost three decades of flying together.</p>
		</div>
		<div class="feature-grid">
			<?php foreach ( $features as $feature ) : ?>
				<article class="feature-card reveal">
					<div class="icon-tile"><?php echo oav_icon( $feature[0] ); // phpcs:ignore WordPress.Security.EscapeOutput ?></div>
					<h3><?php echo esc_html( $feature[1] ); ?></h3>
					<p><?php echo esc_html( $feature[2] ); ?></p>
				</article>
			<?php endforeach; ?>
		</div>
	</div>
</section>

<section class="section section--dark" id="group">
	<div class="container">
		<div class="section-head section-head--light reveal">
			<span class="eyebrow">The Group</span>
			<h2>Seven ways to fly.</h2>
			<p>Fly for a scope or just for fun — from a single-engine trainer to the Concorde.</p>
		</div>
		<div class="company-grid">
			<?php foreach ( $companies as $company ) : ?>
				<a class="company-card reveal" href="<?php echo esc_url( $company[3] ); ?>">
					<span class="company-card__code"><?php echo esc_html( $company[0] ); ?></span>
					<h3><?php echo esc_html( $company[1] ); ?></h3>
					<p><?php echo esc_html( $company[2] ); ?></p>
					<span class="company-card__go">Discover <?php echo oav_icon( 'arrow' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
				</a>
			<?php endforeach; ?>
			<a class="company-card company-card--cta reveal" href="<?php echo esc_url( home_url( '/olympic-airways/' ) ); ?>">
				<span class="company-card__code">START HERE</span>
				<h3>New to the group?</h3>
				<p>Airways is the natural first step — scheduled flying on the Greek network and beyond.</p>
				<span class="company-card__go">Visit Airways <?php echo oav_icon( 'arrow' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
			</a>
		</div>
	</div>
</section>

<section class="section section--tight section--bg">
	<div class="container">
		<div class="section-head section-head--center reveal">
			<span class="eyebrow">Partners</span>
			<h2>Flying with the best</h2>
		</div>
		<div class="partners-row">
			<?php foreach ( $partners as $partner ) : ?>
				<a class="partner reveal" href="<?php echo esc_url( $partner[3] ); ?>" target="_blank" rel="noopener">
					<img src="<?php echo esc_url( oav_asset( 'img/' . $partner[0] ) ); ?>" alt="<?php echo esc_attr( $partner[1] ); ?>"<?php echo $partner[4] ? ' class="logo-invert"' : ''; ?> loading="lazy">
					<span class="partner__name"><?php echo esc_html( $partner[1] ); ?></span>
					<span class="partner__role"><?php echo esc_html( $partner[2] ); ?></span>
				</a>
			<?php endforeach; ?>
		</div>
	</div>
</section>

<section class="section">
	<div class="container">
		<div class="split-head reveal">
			<div class="section-head">
				<span class="eyebrow">Newsroom</span>
				<h2>Latest news</h2>
				<p>Scenery releases, aircraft launches and what the community is talking about.</p>
			</div>
			<a class="link-arrow" href="<?php echo esc_url( $blog_url ); ?>">All news <?php echo oav_icon( 'arrow' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></a>
		</div>
		<div class="news-grid">
			<?php
			$news = new WP_Query(
				array(
					'posts_per_page'      => 3,
					'ignore_sticky_posts' => true,
					'post_status'         => 'publish',
				)
			);

			if ( $news->have_posts() ) :
				while ( $news->have_posts() ) :
					$news->the_post();
					get_template_part( 'template-parts/news-card' );
				endwhile;
				wp_reset_postdata();
			else :
				$fallback = array(
					array( 'news-makedonia.png', 'Nov 2026', 'Lisium Design released Makedonia airport for MSFS 2024', "Thessaloniki's gateway is now available for Microsoft Flight Simulator 2024." ),
					array( 'news-skiathos.png', 'Sep 2026', 'MM Simulations releases Skiathos scenery for MSFS 2024', 'Welcome to Skiathos! The iconic short runway comes to life in the simulator.' ),
					array( 'news-a380.png', 'Sep 2026', 'iniBuilds A380 Airliner Released for MSFS 2024', 'The long-awaited Super Jumbo is out now for Microsoft Flight Simulator.' ),
				);
				foreach ( $fallback as $item ) :
					?>
					<article class="news-card reveal">
						<a class="news-card__media" href="<?php echo esc_url( $blog_url ); ?>"><img src="<?php echo esc_url( oav_asset( 'img/' . $item[0] ) ); ?>" alt="" loading="lazy"></a>
						<div class="news-card__body">
							<div class="news-card__meta"><span class="tag">News</span><span><?php echo esc_html( $item[1] ); ?></span></div>
							<h3><a href="<?php echo esc_url( $blog_url ); ?>"><?php echo esc_html( $item[2] ); ?></a></h3>
							<p><?php echo esc_html( $item[3] ); ?></p>
							<span class="link-arrow">Read more <?php echo oav_icon( 'arrow' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></span>
						</div>
					</article>
				<?php endforeach; ?>
			<?php endif; ?>
		</div>
	</div>
</section>

<section class="section section--bg">
	<div class="container">
		<div class="forum-split">
			<div class="reveal">
				<span class="eyebrow">Community</span>
				<h2>The community never stops.</h2>
				<p class="forum-lead">Training nights, group flights, tech talk and a lot of hangar banter — the OAV forum is where the group lives between flights.</p>
				<div class="hero__actions" style="margin-top:28px">
					<a class="btn btn--dark" href="<?php echo esc_url( OAV_FORUM_URL ); ?>">Open the Forum <?php echo oav_icon( 'ext' ); // phpcs:ignore WordPress.Security.EscapeOutput ?></a>
				</div>
			</div>
			<div class="forum-list reveal">
				<?php foreach ( $forum_items as $thread ) : ?>
					<a class="forum-list__item" href="<?php echo esc_url( OAV_FORUM_URL ); ?>">
						<span class="forum-list__title"><?php echo esc_html( $thread[0] ); ?></span>
						<span class="forum-list__meta"><?php echo esc_html( $thread[1] ); ?></span>
					</a>
				<?php endforeach; ?>
			</div>
		</div>
	</div>
</section>

<?php get_template_part( 'template-parts/cta-band' ); ?>

<?php get_footer(); ?>
