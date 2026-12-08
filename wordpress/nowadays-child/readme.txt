=== OAV 2026 ===
Contributors: OAV Group
Requires at least: 6.0
Tested up to: 6.9
Requires PHP: 7.4
Stable tag: 1.0.0
License: GNU General Public License v2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html
Template: nowadays

Modernized design for Olympic Air & Aegean Airlines Virtual (oav.gr),
built as a child theme of Nowadays.

== Installation ==

1. Keep the Nowadays parent theme installed (do not delete it).
2. Appearance > Themes > Add New > Upload Theme, choose nowadays-child.zip.
3. Activate "OAV 2026". The home page is rendered by front-page.php
   automatically - no page needs to be assigned.

== What the theme includes ==

* New header, footer, home page, news index, article page and 404 page.
* A "Companies Overview" page template: Pages > Add New, then pick
  "Companies Overview" under Template and publish (suggested slug: companies).
* A "The Management" page template with the real staff photos, bios, callsigns
  and duties (names live in oav_staff_members() in functions.php and can be
  changed there or via the oav_staff_members filter). Apply it to the existing
  /staff/ page: Pages > Staff > Template > "The Management" > Update.
* Day / night mode with a toggle at the top right of every page. The choice is
  saved in the browser; without a saved choice the site follows the visitor's
  system setting.
* All design CSS in assets/css/oav.css; interactions in assets/js/oav.js.
* Navigation uses the existing oav.gr page URLs (history, staff, roster,
  companies, stats, events, forum), so nothing breaks if menus are not set up.

== Notes for the migration ==

* Inner pages (History, Mission, company pages, statistics, roster,
  who-is-online) use page.php: page title + the_content(). Pages written with
  the old theme's page builder may need their content cleaned up in the editor.
* The Staff page is the exception: its layout comes from the "The Management"
  template, so the old builder content is not shown once the template is set.
* The stats numbers on the home page, the five forum threads and the fallback
  news cards are placeholders. Edit front-page.php or use the oav_stats filter.
* Company descriptions in the Companies Overview template follow the public
  site copy; verify fleet tags against the dispatch office.
* The dispatch app (/dispatch), the phpBB forum (forum.oav.gr) and all plugins
  (MonsterInsights, Contact Form 7, cookie-law-info, W3ALL) are untouched.
