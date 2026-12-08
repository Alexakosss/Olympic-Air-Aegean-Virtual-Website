<?php
/**
 * Fallback template — used for the blog index and anything else.
 *
 * @package oav
 */

get_header();

get_template_part( 'template-parts/news-loop' );
get_template_part( 'template-parts/cta-band' );

get_footer();
