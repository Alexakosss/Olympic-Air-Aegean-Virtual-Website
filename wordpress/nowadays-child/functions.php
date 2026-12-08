<?php
/**
 * OAV 2026 — child theme of Nowadays.
 *
 * @package oav
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'OAV_THEME_VERSION', '1.0.0' );
define( 'OAV_REGISTER_URL', 'https://www.oav.gr/dispatch/registration' );
define( 'OAV_DISPATCH_URL', 'https://www.oav.gr/dispatch/' );
define( 'OAV_FORUM_URL', 'https://forum.oav.gr' );

/**
 * Theme setup.
 */
function oav_child_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_theme_support(
		'html5',
		array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' )
	);
}
add_action( 'after_setup_theme', 'oav_child_setup' );

/**
 * Asset URL helper.
 *
 * @param string $path Path relative to /assets/.
 * @return string
 */
function oav_asset( $path ) {
	return get_stylesheet_directory_uri() . '/assets/' . ltrim( $path, '/' );
}

/**
 * Enqueue styles and scripts.
 */
function oav_enqueue_assets() {
	wp_enqueue_style(
		'oav-fonts',
		'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
		array(),
		null
	);

	if ( file_exists( get_template_directory() . '/style.css' ) ) {
		wp_enqueue_style(
			'oav-parent',
			get_template_directory_uri() . '/style.css',
			array(),
			OAV_THEME_VERSION
		);
	}

	wp_enqueue_style(
		'oav-main',
		oav_asset( 'css/oav.css' ),
		array( 'oav-parent' ),
		OAV_THEME_VERSION
	);

	wp_enqueue_script(
		'oav-main',
		oav_asset( 'js/oav.js' ),
		array(),
		OAV_THEME_VERSION,
		true
	);
}
add_action( 'wp_enqueue_scripts', 'oav_enqueue_assets' );

/* -------------------------------------------------------------------------
   Icons
   ------------------------------------------------------------------------- */

/**
 * Inline SVG icons used across the theme.
 *
 * @param string $name Icon key.
 * @return string Raw SVG markup.
 */
function oav_icon( $name ) {
	$stroke = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';

	$icons = array(
		'monitor'  => '<svg ' . $stroke . '><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
		'radio'    => '<svg ' . $stroke . '><circle cx="12" cy="12" r="2"/><path d="M4.93 19.07a10 10 0 0 1 0-14.14M7.76 16.24a6 6 0 0 1 0-8.48M16.24 7.76a6 6 0 0 1 0 8.48M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
		'cap'      => '<svg ' . $stroke . '><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"/></svg>',
		'award'    => '<svg ' . $stroke . '><circle cx="12" cy="8" r="6"/><path d="M15.48 13.37 17 22l-5-3-5 3 1.52-8.63"/></svg>',
		'users'    => '<svg ' . $stroke . '><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
		'clock'    => '<svg ' . $stroke . '><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
		'plane'    => '<svg ' . $stroke . '><path d="M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 0 0-3-3L13 8 4.8 6.2a1 1 0 0 0-.9 1.7l6 5.2-2.2 3.4-2.4-.4-.9 1.4 3.6 2.2 2.2 3.6 1.4-.9-.4-2.4 3.4-2.2 5.2 6a1 1 0 0 0 1.7-.9z"/></svg>',
		'info'     => '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
		'arrow'    => '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
		'chevron'  => '<svg class="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
		'ext'      => '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg>',
	);

	return isset( $icons[ $name ] ) ? $icons[ $name ] : '';
}

/**
 * Social network icon.
 *
 * @param string $name Network key.
 * @return string Raw SVG markup.
 */
function oav_social_icon( $name ) {
	$icons = array(
		'facebook'  => '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.4 21v-7.2h2.4l.4-2.8h-2.8V9.2c0-.8.2-1.4 1.4-1.4h1.5V5.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H7.8v2.8h2.3V21h3.3z"/></svg>',
		'x'         => '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 3h3l-6.6 7.5L21.8 21h-5.9l-4.6-6-5.3 6H3l7.1-8.1L2.6 3h6l4.2 5.5L17.6 3zm-1 16h1.6L7.5 4.6H5.8L16.6 19z"/></svg>',
		'youtube'   => '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z"/></svg>',
		'instagram' => '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>',
	);

	return isset( $icons[ $name ] ) ? $icons[ $name ] : '';
}

/* -------------------------------------------------------------------------
   Navigation
   ------------------------------------------------------------------------- */

/**
 * Navigation definition. URLs point at existing oav.gr pages.
 *
 * @return array
 */
function oav_nav_items() {
	return array(
		array(
			'label' => 'Home',
			'url'   => home_url( '/' ),
			'match' => array( 'front' ),
		),
		array(
			'label'    => 'The Group',
			'url'      => home_url( '/oav-history/' ),
			'match'    => array( 'oav-history', 'our-mission', 'staff' ),
			'children' => array(
				array( 'label' => 'History', 'url' => home_url( '/oav-history/' ), 'match' => array( 'oav-history' ) ),
				array( 'label' => 'Our Mission', 'url' => home_url( '/our-mission/' ), 'match' => array( 'our-mission' ) ),
				array( 'label' => 'The Management', 'url' => home_url( '/staff/' ), 'match' => array( 'staff' ) ),
			),
		),
		array(
			'label'    => 'Operations',
			'url'      => home_url( '/olympic-airways/' ),
			'match'    => array(
				'olympic-airways',
				'olympic-aeroclub',
				'airlines',
				'olympic-cargo',
				'olympic-charter',
				'olympic-executive',
				'olympic-supersonic',
				'pilot-roster',
				'who-is-online',
				'vatsim-map',
				'air-overall-statistics',
			),
			'children' => array(
				array( 'label' => 'Airways', 'url' => home_url( '/olympic-airways/' ), 'match' => array( 'olympic-airways' ) ),
				array( 'label' => 'Aeroclub', 'url' => home_url( '/olympic-aeroclub/' ), 'match' => array( 'olympic-aeroclub' ) ),
				array( 'label' => 'Airlines', 'url' => home_url( '/airlines/' ), 'match' => array( 'airlines' ) ),
				array( 'label' => 'Cargo', 'url' => home_url( '/olympic-cargo/' ), 'match' => array( 'olympic-cargo' ) ),
				array( 'label' => 'Charter', 'url' => home_url( '/olympic-charter/' ), 'match' => array( 'olympic-charter' ) ),
				array( 'label' => 'Executive', 'url' => home_url( '/olympic-executive/' ), 'match' => array( 'olympic-executive' ) ),
				array( 'label' => 'Supersonic', 'url' => home_url( '/olympic-supersonic/' ), 'match' => array( 'olympic-supersonic' ) ),
				array( 'label' => 'Pilot Roster', 'url' => home_url( '/pilot-roster/' ), 'match' => array( 'pilot-roster' ) ),
				array( 'label' => 'Who is Online', 'url' => home_url( '/who-is-online/' ), 'match' => array( 'who-is-online' ) ),
				array( 'label' => 'Live Maps', 'url' => home_url( '/vatsim-map/' ), 'match' => array( 'vatsim-map' ) ),
				array( 'label' => 'Statistics', 'url' => home_url( '/air-overall-statistics/' ), 'match' => array( 'air-overall-statistics' ) ),
			),
		),
		array(
			'label' => 'Events',
			'url'   => home_url( '/vatsim-events/' ),
			'match' => array( 'vatsim-events' ),
		),
		array(
			'label' => 'News',
			'url'   => home_url( '/blog/' ),
			'match' => array( 'blog' ),
		),
		array(
			'label' => 'Forum',
			'url'   => OAV_FORUM_URL,
			'ext'   => true,
			'match' => array(),
		),
	);
}

/**
 * Is a nav item active?
 *
 * @param array $match Page slugs or special keys.
 * @return bool
 */
function oav_is_active( $match ) {
	$match = (array) $match;

	if ( in_array( 'front', $match, true ) && is_front_page() ) {
		return true;
	}

	if ( in_array( 'blog', $match, true ) && ! is_front_page() && ( is_home() || is_singular( 'post' ) || is_category() || is_tag() ) ) {
		return true;
	}

	if ( $match && is_page( $match ) ) {
		return true;
	}

	return false;
}

/**
 * Render the primary navigation list items.
 */
function oav_render_nav() {
	foreach ( oav_nav_items() as $item ) {
		$active = oav_is_active( $item['match'] );
		$link   = 'nav-link' . ( $active ? ' is-active' : '' );

		if ( ! empty( $item['children'] ) ) {
			echo '<li class="nav-item has-children">';
			echo '<a class="' . esc_attr( $link ) . '" href="' . esc_url( $item['url'] ) . '">' . esc_html( $item['label'] ) . ' ' . oav_icon( 'chevron' ) . '</a>';
			echo '<div class="dropdown">';
			foreach ( $item['children'] as $child ) {
				$class = oav_is_active( $child['match'] ) ? ' class="is-active"' : '';
				echo '<a href="' . esc_url( $child['url'] ) . '"' . $class . '>' . esc_html( $child['label'] ) . '</a>';
			}
			echo '</div></li>';
			continue;
		}

		$ext   = ! empty( $item['ext'] );
		$class = $link . ( $ext ? ' nav-link--ext' : '' );

		echo '<li class="nav-item">';
		echo '<a class="' . esc_attr( $class ) . '" href="' . esc_url( $item['url'] ) . '"' . ( $ext ? ' target="_blank" rel="noopener"' : '' ) . '>' . esc_html( $item['label'] ) . ( $ext ? ' ' . oav_icon( 'ext' ) : '' ) . '</a>';
		echo '</li>';
	}
}

/* -------------------------------------------------------------------------
   Content helpers
   ------------------------------------------------------------------------- */

/**
 * Group statistics shown on the home page. Filterable so numbers can be
 * maintained from code or a small plugin.
 *
 * @return array
 */
function oav_stats() {
	return apply_filters(
		'oav_stats',
		array(
			array( 'num' => 412, 'label' => 'Active Pilots' ),
			array( 'num' => 96400, 'label' => 'Total Flights' ),
			array( 'num' => 218000, 'label' => 'Total Hours' ),
			array( 'num' => 146, 'label' => 'Distance Flown', 'suffix' => 'M nm' ),
		)
	);
}

/**
 * The management team shown by the management page template. Filterable so
 * names, roles, photos and bios can be updated from code or a small plugin.
 *
 * @return array
 */
function oav_staff_members() {
	$members = array(
		array(
			'name'     => 'Spiros Zois',
			'roles'    => array( 'Chief Executive Officer', 'Checkride Examiner' ),
			'callsign' => 'OAL114',
			'photo'    => 'img/staff/zois.jpg',
			'bio'      => 'Spiros was born in Athens in 1973. He is a Computer Engineer and works for a company as an IT Manager. He is an aviation and RC Models enthusiast since his childhood and a flight simmer since 1991. He is a member of OAV since 2008.',
			'duties'   => array( 'Organizing the training of OAV pilots.', 'Instructing during training nights.' ),
		),
		array(
			'name'     => 'Nick Papandreou',
			'roles'    => array( 'Pilots\' Manager' ),
			'callsign' => 'OAL853',
			'photo'    => 'img/staff/papandreou.jpg',
			'bio'      => 'Nick was born in Athens in 1979, but he lives in Volos for the past 5 years. He holds a degree in accounting and he is an active flight simmer since 1995. He is a member of OAV since 2012.',
			'duties'   => array( 'Registration of new members', 'Monitoring the activity of current members', 'Promotions', 'Transfer among the subsidiaries of the group', 'Link between the VA and the pilots' ),
		),
		array(
			'name'     => 'Chris Mavromatis',
			'roles'    => array( 'Events Coordinator' ),
			'callsign' => 'OAL275',
			'photo'    => 'img/staff/mavromatis.jpg',
			'bio'      => 'Chris was born in Thessaloniki in 1968. He is a Mechanical Engineer. He has an ultralight 3-axis license, flying an ICP Savannah XL. He also enjoys flying RC airplanes. A flight simmer since 2000 and a member of OAV since 2020.',
			'duties'   => array( 'Organizing group flights', 'Organizing events', 'Public relations with organizations and other VAs' ),
		),
		array(
			'name'     => 'Christos Christoforou',
			'roles'    => array( 'Events Coordinator Assistant', 'Olympic Executive Operations Manager' ),
			'callsign' => 'OAL621',
			'photo'    => '',
			'bio'      => 'Christos was born in Cyprus in 1989 and lives in Lemesos. He is an active flight simmer since 2009. He is a member of OAV since 2010.',
			'duties'   => array( 'Organizing group flights and events', 'Public relations with organizations and other VAs', 'Planning and implementation of the Olympic Executive flight network', 'Continuous development of Olympic Executive' ),
		),
		array(
			'name'     => 'Yiannis Evangelinos',
			'roles'    => array( 'Training Dept. Instructor', 'Olympic Aero Club Operations Manager' ),
			'callsign' => 'OAL903',
			'photo'    => 'img/staff/evangelinos.jpg',
			'bio'      => 'Yiannis was born in Athens in 1967 and is a jeweler. As a small child he loved aviation. He is a flight simmer since 1997 and a member of the online community since 2001. He joined OAV in 2008.',
			'duties'   => array( 'Organizing the training of OAV pilots', 'Instructing during training nights', 'Planning and implementation of the Olympic Aeroclub flight network', 'Continuous development of Olympic Aeroclub' ),
		),
		array(
			'name'     => 'Kostas Ntinas',
			'roles'    => array( 'Olympic Airways Operations Manager' ),
			'callsign' => 'OAL495',
			'photo'    => 'img/staff/ntinas.jpg',
			'bio'      => 'Kostas lives in Polygyros. He joined Olympic Airways Virtual on February 16th 2018 and since then has served Olympic both as a pilot and as a staff member in recent months, leading Airways. Kostas has more than 2,300 hours of flights on VATSIM. He is an agronomist and works for a pesticide company in the research and development department.',
			'duties'   => array( 'Planning and implementation of the Olympic Airways flight network', 'Continuous development of Olympic Airways' ),
		),
		array(
			'name'     => 'Nikos Gourdoumisas',
			'roles'    => array( 'Olympic Airlines Operations Manager' ),
			'callsign' => 'OAL900',
			'photo'    => 'img/staff/gourdoumisas.jpg',
			'bio'      => 'Nikos was born in Athens in 1967. He is a Computer Engineer and works for a telematic services company in the technology department. He is a flight simmer since 2003 and a member of OAV since 2017.',
			'duties'   => array( 'Planning and implementation of the Olympic Airlines flight network', 'Continuous development of Olympic Airlines' ),
		),
		array(
			'name'     => 'Dimitris Karanas',
			'roles'    => array( 'Olympic Cargo Operations Manager' ),
			'callsign' => 'OAL855',
			'photo'    => 'img/staff/karanas.jpg',
			'bio'      => '',
			'duties'   => array( 'Planning and implementation of the Olympic Cargo flight network', 'Continuous development of Olympic Cargo' ),
		),
		array(
			'name'     => 'Vasilis Gkartzonikas',
			'roles'    => array( 'Olympic Supersonic Operations Manager' ),
			'callsign' => 'OAL893',
			'photo'    => '',
			'bio'      => '',
			'duties'   => array( 'Planning and implementation of the Olympic Supersonic flight network', 'Continuous development of Olympic Supersonic' ),
		),
		array(
			'name'     => 'Kyprianos Biris',
			'roles'    => array( 'Consultant' ),
			'callsign' => 'OAL269',
			'photo'    => 'img/staff/biris.jpg',
			'bio'      => 'Kyprianos is a postgraduate of Airport Planning and Management. He is a holder of a PPL with IFR (JAA/FAA) and co-owner of a Socata TB20. He is a flight simmer since 1981 and a member of SATCO/VATSIM since 1998. He held the positions of Assistant Training Director for HvACC (2000) and VATSIM Europe Director (2001-2011). In 2015 he obtained the P5 pilot rating from VATSIM and he is also a virtual ATCo (C3).',
			'duties'   => array( 'Former staff member for years, he is part of the OAV board' ),
		),
	);

	return apply_filters( 'oav_staff_members', $members );
}

/**
 * First category name of a post.
 *
 * @param int|null $post_id Post ID.
 * @return string
 */
function oav_first_category( $post_id = null ) {
	$cats = get_the_category( $post_id );
	return $cats ? $cats[0]->name : 'News';
}
