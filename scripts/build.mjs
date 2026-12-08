import { writeFileSync } from "node:fs";

/* =========================================================================
   OAV design preview — static page builder
   Run: node scripts/build.mjs
   ========================================================================= */

const REG = "https://www.oav.gr/dispatch/registration";
const DISPATCH = "https://www.oav.gr/dispatch/";
const FORUM = "https://forum.oav.gr";

/* ---------------------------------------------------------------- icons -- */

const svg = (inner, extra = "") =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${inner}</svg>`;

const ic = {
  monitor: svg('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'),
  radio: svg('<circle cx="12" cy="12" r="2"/><path d="M4.93 19.07a10 10 0 0 1 0-14.14M7.76 16.24a6 6 0 0 1 0-8.48M16.24 7.76a6 6 0 0 1 0 8.48M19.07 4.93a10 10 0 0 1 0 14.14"/>'),
  cap: svg('<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"/>'),
  award: svg('<circle cx="12" cy="8" r="6"/><path d="M15.48 13.37 17 22l-5-3-5 3 1.52-8.63"/>'),
  users: svg('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
  clock: svg('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
  search: svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>', 'width="17" height="17"'),
  info: svg('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>', 'width="15" height="15"'),
  plane: svg('<path d="M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 0 0-3-3L13 8 4.8 6.2a1 1 0 0 0-.9 1.7l6 5.2-2.2 3.4-2.4-.4-.9 1.4 3.6 2.2 2.2 3.6 1.4-.9-.4-2.4 3.4-2.2 5.2 6a1 1 0 0 0 1.7-.9z"/>'),
  arrow: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  chevron: '<svg class="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  ext: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg>',
};

const social = {
  facebook:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.4 21v-7.2h2.4l.4-2.8h-2.8V9.2c0-.8.2-1.4 1.4-1.4h1.5V5.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H7.8v2.8h2.3V21h3.3z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 3h3l-6.6 7.5L21.8 21h-5.9l-4.6-6-5.3 6H3l7.1-8.1L2.6 3h6l4.2 5.5L17.6 3zm-1 16h1.6L7.5 4.6H5.8L16.6 19z"/></svg>',
  youtube:
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>',
};

/* -------------------------------------------------------------- layout -- */

const groupLinks = [
  { key: "history", label: "History", href: "history.html" },
  { key: "mission", label: "Our Mission", href: "mission.html" },
  { key: "staff", label: "The Management", href: "staff.html" },
];

const opsLinks = [
  { key: "companies", label: "Companies", href: "companies.html" },
  { key: "roster", label: "Pilot Roster", href: "roster.html" },
  { key: "online", label: "Who is Online", href: "online.html" },
  { key: "maps", label: "Live Maps", href: "online.html#maps" },
  { key: "statistics", label: "Statistics", href: "statistics.html" },
];

function navItem(label, href, active, children) {
  if (!children) {
    const isExt = /^https?:/.test(href);
    return `<li class="nav-item"><a class="nav-link${active ? " is-active" : ""}${isExt ? " nav-link--ext" : ""}" href="${href}"${isExt ? ' target="_blank" rel="noopener"' : ""}>${label}${isExt ? " " + ic.ext : ""}</a></li>`;
  }
  return `<li class="nav-item has-children">
        <a class="nav-link${active ? " is-active" : ""}" href="${children[0].href}">${label} ${ic.chevron}</a>
        <div class="dropdown">${children.map((c) => `<a href="${c.href}">${c.label}</a>`).join("")}</div>
      </li>`;
}

function header(active) {
  const groupActive = groupLinks.some((l) => l.key === active);
  const opsActive = opsLinks.some((l) => l.key === active);
  return `<header class="site-header" id="siteHeader">
  <div class="container">
    <a href="index.html" class="brand" aria-label="Olympic Aegean Virtual — home">
      <img src="assets/img/logo-mark.png" alt="Olympic Aegean Virtual">
    </a>
    <button class="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
    <nav class="site-nav" id="siteNav" aria-label="Main">
      <ul class="nav-list">
        ${navItem("Home", "index.html", active === "home")}
        ${navItem("The Group", "history.html", groupActive, groupLinks)}
        ${navItem("Operations", "companies.html", opsActive, opsLinks)}
        ${navItem("Events", "events.html", active === "events")}
        ${navItem("News", "news.html", active === "news" || active === "article")}
        ${navItem("Forum", FORUM, false)}
      </ul>
      <div class="nav-actions">
        <a class="nav-login" href="${DISPATCH}">Login</a>
        <a class="btn btn--primary btn--sm" href="${REG}">Register</a>
      </div>
    </nav>
    <button class="theme-toggle" id="themeToggle" type="button" aria-label="Switch to dark mode" aria-pressed="false">
      <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>
      <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    </button>
  </div>
</header>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-main">
      <div class="footer-brand">
        <img src="assets/img/logo-white.png" alt="Olympic Aegean Virtual">
        <p>Olympic Air &amp; Aegean Airlines Virtual — one of Europe's largest virtual airlines, flying together since 1995.</p>
        <div class="social-row">
          <a href="https://www.facebook.com/groups/oavirtual/" target="_blank" rel="noopener" aria-label="Facebook">${social.facebook}</a>
          <a href="https://twitter.com/oavirtual" target="_blank" rel="noopener" aria-label="X / Twitter">${social.x}</a>
          <a href="https://www.youtube.com/c/OlympicAirVirtual/featured" target="_blank" rel="noopener" aria-label="YouTube">${social.youtube}</a>
          <a href="https://www.instagram.com/olympic_air_virtual" target="_blank" rel="noopener" aria-label="Instagram">${social.instagram}</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <ul>
          <li><a href="history.html">History</a></li>
          <li><a href="mission.html">Our Mission</a></li>
          <li><a href="staff.html">The Management</a></li>
          <li><a href="companies.html">Companies</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Operations</h4>
        <ul>
          <li><a href="roster.html">Pilot Roster</a></li>
          <li><a href="online.html">Who is Online</a></li>
          <li><a href="online.html#maps">Live Maps</a></li>
          <li><a href="statistics.html">Statistics</a></li>
          <li><a href="events.html">Events</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Get started</h4>
        <ul>
          <li><a href="join.html">How it works</a></li>
          <li><a href="${REG}">Register</a></li>
          <li><a href="${DISPATCH}">Dispatch login</a></li>
          <li><a href="${FORUM}">Forum</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-legal">
      <p>This site is not affiliated in any way with the real Olympic Air® or Aegean Airlines®. It exists exclusively for use with flight simulation software. All trademarks — Microsoft, Olympic Air, Aegean Airlines, Boeing, Airbus and others — belong to their rightful owners. Nothing on this site should be used for real-world flight operations.</p>
    </div>
    <div class="footer-bottom">
      <span>© <span data-year>2026</span> OAV Group · <em>to Mike</em></span>
      <span>Design preview · content and imagery from oav.gr</span>
    </div>
  </div>
</footer>`;
}

function doc({ file, title, desc, active, body }) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<script>
(function(){try{var t=localStorage.getItem("oav-theme");var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d)document.documentElement.setAttribute("data-theme","dark");}catch(e){}})();
</script>
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/styles.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${header(active)}
<main id="main">
${body}
</main>
${footer()}
<script src="assets/js/main.js"></script>
</body>
</html>
`;
  writeFileSync(file, html, "utf8");
}

/* ------------------------------------------------------------ components -- */

function pageHero({ crumb, title, lead, tag }) {
  return `<section class="page-hero">
  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span>${crumb}</nav>
    ${tag ? `<span class="tag">${tag}</span>` : ""}
    <h1>${title}</h1>
    <p>${lead}</p>
  </div>
</section>`;
}

function ctaBand() {
  return `<section class="cta-band">
  <div class="container">
    <h2>Start your virtual career.</h2>
    <p>No experience required. Register, pick a subsidiary, and our instructors will take it from there.</p>
    <div class="hero__actions">
      <a class="btn btn--primary" href="${REG}">Register now ${ic.arrow}</a>
      <a class="btn btn--ghost" href="join.html">How it works</a>
    </div>
  </div>
</section>`;
}

function featureCard(icon, title, text) {
  return `<article class="feature-card reveal">
    <div class="icon-tile">${icon}</div>
    <h3>${title}</h3>
    <p>${text}</p>
  </article>`;
}

function companyCard(code, name, text, slug) {
  return `<a class="company-card reveal" href="companies.html#${slug}">
    <span class="company-card__code">${code}</span>
    <h3>${name}</h3>
    <p>${text}</p>
    <span class="company-card__go">Discover ${ic.arrow}</span>
  </a>`;
}

function partner(img, name, role, href, invert) {
  return `<a class="partner reveal" href="${href}" target="_blank" rel="noopener">
    <img src="assets/img/${img}" alt="${name}"${invert ? ' class="logo-invert"' : ""}>
    <span class="partner__name">${name}</span>
    <span class="partner__role">${role}</span>
  </a>`;
}

function newsCard(img, tagLabel, date, title, excerpt, href) {
  return `<article class="news-card reveal">
    <a class="news-card__media" href="${href}"><img src="assets/img/${img}" alt="" loading="lazy"></a>
    <div class="news-card__body">
      <div class="news-card__meta"><span class="tag">${tagLabel}</span><span>${date}</span></div>
      <h3><a href="${href}">${title}</a></h3>
      <p>${excerpt}</p>
      <span class="link-arrow">Read more ${ic.arrow}</span>
    </div>
  </article>`;
}

/* ------------------------------------------------------------------ home -- */

const home = `
<section class="hero-split">
  <div class="hero-split__content">
    <div class="hero-split__inner">
      <span class="hero__eyebrow"><i></i> Olympic Air &amp; Aegean Airlines Virtual</span>
      <h1>Come as<br>you <em>are.</em></h1>
      <p>One of Europe's largest virtual airlines since 1995. Seven subsidiaries, a dispatch office we built ourselves, our own ACARS — and a community that flies together.</p>
      <div class="hero__actions">
        <a class="btn btn--primary" href="${REG}">Join Us Now ${ic.arrow}</a>
        <a class="btn btn--ghost" href="companies.html">Explore the Group</a>
      </div>
    </div>
  </div>
  <div class="hero-split__media">
    <img src="assets/img/A3202.jpg" alt="Olympic Air Airbus A320 climbing at dusk">
  </div>
</section>

<div class="stats-band">
  <div class="container">
    <div class="stats-band__card">
      <div class="stat">
        <div class="stat__num"><span data-count="412">412</span></div>
        <div class="stat__label">Active Pilots</div>
      </div>
      <div class="stat">
        <div class="stat__num"><span data-count="96400">96,400</span></div>
        <div class="stat__label">Total Flights</div>
      </div>
      <div class="stat">
        <div class="stat__num"><span data-count="218000">218,000</span></div>
        <div class="stat__label">Total Hours</div>
      </div>
      <div class="stat">
        <div class="stat__num"><span data-count="146">146</span><small>M nm</small></div>
        <div class="stat__label">Distance Flown</div>
      </div>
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
      ${featureCard(ic.monitor, "Custom Dispatch Office", "Developed and evolved in-house for years, our dispatch office has every function pilots and managers need to live the experience as real as it gets.")}
      ${featureCard(ic.radio, "Custom ACARS", "Our own ACARS works hand-in-hand with the dispatch office and is available to every pilot of the group at no cost.")}
      ${featureCard(ic.cap, "Pilot Training", "Whether you are a veteran or taking your first steps in flight simming, our instructors help you grow — training nights run weekly.")}
      ${featureCard(ic.award, "Ranking System", "Start as a Second Officer and climb to Commercial Captain. Automated ranking tests and instructors evaluate you along the way.")}
      ${featureCard(ic.users, "Community", "Discord, forum, events, tours and group flights on VATSIM and IVAO — a community that shares the same passion.")}
      ${featureCard(ic.clock, "History", "Founded in 1995, OAV is today one of the biggest virtual airlines in Europe. Our motto? Come as you are!")}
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
      ${companyCard("OAL", "Airways", "Scheduled domestic and international flights — the beating heart of the group.", "airways")}
      ${companyCard("AEC", "Aeroclub", "Light aircraft, anywhere you wish. The place to start from zero.", "aeroclub")}
      ${companyCard("OAA", "Airlines", "A full airline financial model, run like the real thing.", "airlines")}
      ${companyCard("OAC", "Cargo", "Freighters, logistics and heavy hauls across the network.", "cargo")}
      ${companyCard("OCH", "Charter", "Tourist hot spots and seasonal destinations all over the world.", "charter")}
      ${companyCard("OEX", "Executive", "VIP and business aviation on sleek corporate jets.", "executive")}
      ${companyCard("OSC", "Supersonic", "Concorde. Need we say more?", "supersonic")}
      <a class="company-card company-card--cta reveal" href="companies.html">
        <span class="company-card__code">THE FLEET</span>
        <h3>Compare the seven subsidiaries</h3>
        <p>Fleets, focus and how each company works inside the group.</p>
        <span class="company-card__go">View all companies ${ic.arrow}</span>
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
      ${partner("vatsim.png", "VATSIM", "Officially registered airline", "https://www.vatsim.net/")}
      ${partner("simbrief.png", "SimBrief", "Flight planning partner", "https://www.simbrief.com/", true)}
      ${partner("chartfox.png", "ChartFox", "Charts partner", "https://chartfox.org/", true)}
      ${partner("flightsimmer.png", "FlightSimmer.gr", "Community partner", "https://flightsimmer.gr")}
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
      <a class="link-arrow" href="news.html">All news ${ic.arrow}</a>
    </div>
    <div class="news-grid">
      ${newsCard("news-makedonia.png", "News", "Nov 2026", "Lisium Design released Makedonia airport for MSFS 2024", "Thessaloniki's gateway is now available for Microsoft Flight Simulator 2024.", "article.html")}
      ${newsCard("news-skiathos.png", "News", "Sep 2026", "MM Simulations releases Skiathos scenery for MSFS 2024", "Welcome to Skiathos! The iconic short runway comes to life in the simulator.", "news.html")}
      ${newsCard("news-a380.png", "News", "Sep 2026", "iniBuilds A380 Airliner Released for MSFS 2024", "The long-awaited Super Jumbo is out now for Microsoft Flight Simulator.", "news.html")}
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
          <a class="btn btn--dark" href="${FORUM}">Open the Forum ${ic.ext}</a>
        </div>
      </div>
      <div class="forum-list reveal">
        <a class="forum-list__item" href="${FORUM}"><span class="forum-list__title">Training Night</span><span class="forum-list__meta">OAL903 · 6 Dec</span></a>
        <a class="forum-list__item" href="${FORUM}"><span class="forum-list__title">Flight Watch — MSFS 2020</span><span class="forum-list__meta">OAL128 · 5 Dec</span></a>
        <a class="forum-list__item" href="${FORUM}"><span class="forum-list__title">Wednesday group flight</span><span class="forum-list__meta">OAL903 · 1 Dec</span></a>
        <a class="forum-list__item" href="${FORUM}"><span class="forum-list__title">ACARS error message "True 1 0"</span><span class="forum-list__meta">OAL853 · 30 Nov</span></a>
        <a class="forum-list__item" href="${FORUM}"><span class="forum-list__title">Scandinavian Christmas Tour</span><span class="forum-list__meta">OAL275 · 27 Nov</span></a>
      </div>
    </div>
  </div>
</section>

${ctaBand()}
`;

/* --------------------------------------------------------------- history -- */

const history = `
${pageHero({
  crumb: "The Group / History",
  title: "A virtual airline with real history",
  lead: "Founded in 1995, Olympic Aegean Virtual has flown through every era of flight simulation — and grown with every one of them.",
})}
<section class="section">
  <div class="container">
    <div class="prose reveal">
      <p>Olympic Aegean Virtual was founded back in 1995, long before online skies were crowded. Through the years a lot has happened to the real-life carriers — mergers, liveries, fleets that came and went — but our community kept growing and evolving around one simple idea: fly together, as realistically as we can, and enjoy every minute of it.</p>
      <p>Today OAV is one of the biggest virtual airlines in Europe, with a custom dispatch office, our own ACARS, weekly training and a packed calendar of events on VATSIM and IVAO. What has not changed is the spirit: everyone is welcome to share their passion and interests with the rest of the members.</p>
    </div>
    <figure class="wide-figure reveal">
      <img src="assets/img/OAL-A320-NEO-e1599676978394.jpg" alt="Olympic Air Airbus A320 climbing over the Greek islands" loading="lazy">
    </figure>
    <div class="timeline">
      <div class="timeline-item reveal">
        <div class="timeline-item__year">1995</div>
        <h3>Where it all began</h3>
        <p>Olympic Aegean Virtual launches as a small community of friends flying Greek skies in the simulators of the day.</p>
      </div>
      <div class="timeline-item reveal">
        <div class="timeline-item__year">The 2000s</div>
        <h3>Growing with the sim</h3>
        <p>As flight simulation matured, so did the group — new aircraft, new routes, and a community that kept expanding.</p>
      </div>
      <div class="timeline-item reveal">
        <div class="timeline-item__year">The 2010s</div>
        <h3>A group of seven</h3>
        <p>OAV matures into seven subsidiaries, each with its own fleet, schedule and career path — from aeroclub to Concorde.</p>
      </div>
      <div class="timeline-item reveal">
        <div class="timeline-item__year">Today</div>
        <h3>One of Europe's largest</h3>
        <p>Custom dispatch, our own ACARS, training nights and events on VATSIM. Three decades on, the motto is unchanged.</p>
      </div>
    </div>
  </div>
</section>
<section class="section section--bg">
  <div class="container">
    <div class="quote-block reveal">
      <blockquote>“Come as you are — and we will fly from there.”</blockquote>
      <cite>OAV Group motto</cite>
    </div>
  </div>
</section>
${ctaBand()}
`;

/* --------------------------------------------------------------- mission -- */

const mission = `
${pageHero({
  crumb: "The Group / Our Mission",
  title: "Flying together, better",
  lead: "OAV exists to make virtual flying feel real — and to make everyone feel welcome while doing it.",
})}
<section class="section">
  <div class="container">
    <div class="prose reveal">
      <p>We are a flight simulation community first and a virtual airline second. Our mission is simple: give every member the tools, the training and the company to enjoy virtual flying at the level they choose — whether that is a relaxed Sunday hop around the islands or a fully procedural long-haul into a busy online airport.</p>
      <p>That is why we build our own tools. The dispatch office and ACARS are developed in-house so that the experience matches the way we actually fly: proper briefings, proper paperwork, proper feedback after every sector. And it is why our instructors give their time every week — because the best part of this hobby is what you learn from each other.</p>
    </div>
    <figure class="wide-figure reveal">
      <img src="assets/img/A320-AEE-2.jpg" alt="Aegean Airlines Airbus A320 at dusk above the clouds" loading="lazy">
    </figure>
  </div>
</section>
<section class="section section--bg section--tight">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">What we stand for</span>
      <h2>Four things we never compromise on</h2>
    </div>
    <div class="value-grid">
      <div class="value-card reveal">
        <h3>${ic.plane} Authenticity</h3>
        <p>Real procedures, real schedules, real aircraft. From the dispatch brief to shutdown, we fly the way it is done.</p>
      </div>
      <div class="value-card reveal">
        <h3>${ic.users} Community</h3>
        <p>Discord, forum, events and meetings. The airline is the excuse — the people are the point.</p>
      </div>
      <div class="value-card reveal">
        <h3>${ic.cap} Learning</h3>
        <p>Weekly training nights and instructor-led ranks, from your first solo to the left seat of a jet.</p>
      </div>
      <div class="value-card reveal">
        <h3>${ic.award} Openness</h3>
        <p>No tryouts, no gatekeeping. Come as you are and fly at your own pace, with help whenever you ask.</p>
      </div>
    </div>
  </div>
</section>
${ctaBand()}
`;

/* ----------------------------------------------------------------- staff -- */

function staffCard(m) {
  const initials = m.name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const photo = m.photo
    ? `<div class="team-photo"><img src="${m.photo}" alt="${m.name}" loading="lazy"></div>`
    : `<div class="team-photo team-photo--initials" aria-hidden="true">${initials}</div>`;
  return `<article class="team-card reveal">
    ${photo}
    <div class="team-card__body">
      <h3>${m.name}</h3>
      <div class="team-roles">${m.roles.map((r) => `<div class="team-card__role">${r}</div>`).join("")}</div>
      <span class="team-call">${m.callsign}</span>
      ${m.bio ? `<p>${m.bio}</p>` : ""}
      <details class="team-duties">
        <summary>Duties</summary>
        <ul>${m.duties.map((d) => `<li>${d}</li>`).join("")}</ul>
      </details>
    </div>
  </article>`;
}

const staffMembers = [
  {
    name: "Spiros Zois",
    roles: ["Chief Executive Officer", "Checkride Examiner"],
    callsign: "OAL114",
    photo: "assets/img/staff/zois.jpg",
    bio: "Spiros was born in Athens in 1973. He is a Computer Engineer and works for a company as an IT Manager. He is an aviation and RC Models enthusiast since his childhood and a flight simmer since 1991. He is a member of OAV since 2008.",
    duties: ["Organizing the training of OAV pilots.", "Instructing during training nights."],
  },
  {
    name: "Nick Papandreou",
    roles: ["Pilots' Manager"],
    callsign: "OAL853",
    photo: "assets/img/staff/papandreou.jpg",
    bio: "Nick was born in Athens in 1979, but he lives in Volos for the past 5 years. He holds a degree in accounting and he is an active flight simmer since 1995. He is a member of OAV since 2012.",
    duties: [
      "Registration of new members",
      "Monitoring the activity of current members",
      "Promotions",
      "Transfer among the subsidiaries of the group",
      "Link between the VA and the pilots",
    ],
  },
  {
    name: "Chris Mavromatis",
    roles: ["Events Coordinator"],
    callsign: "OAL275",
    photo: "assets/img/staff/mavromatis.jpg",
    bio: "Chris was born in Thessaloniki in 1968. He is a Mechanical Engineer. He has an ultralight 3-axis license, flying an ICP Savannah XL. He also enjoys flying RC airplanes. A flight simmer since 2000 and a member of OAV since 2020.",
    duties: [
      "Organizing group flights",
      "Organizing events",
      "Public relations with organizations and other VAs",
    ],
  },
  {
    name: "Christos Christoforou",
    roles: ["Events Coordinator Assistant", "Olympic Executive Operations Manager"],
    callsign: "OAL621",
    photo: null,
    bio: "Christos was born in Cyprus in 1989 and lives in Lemesos. He is an active flight simmer since 2009. He is a member of OAV since 2010.",
    duties: [
      "Organizing group flights and events",
      "Public relations with organizations and other VAs",
      "Planning and implementation of the Olympic Executive flight network",
      "Continuous development of Olympic Executive",
    ],
  },
  {
    name: "Yiannis Evangelinos",
    roles: ["Training Dept. Instructor", "Olympic Aero Club Operations Manager"],
    callsign: "OAL903",
    photo: "assets/img/staff/evangelinos.jpg",
    bio: "Yiannis was born in Athens in 1967 and is a jeweler. As a small child he loved aviation. He is a flight simmer since 1997 and a member of the online community since 2001. He joined OAV in 2008.",
    duties: [
      "Organizing the training of OAV pilots",
      "Instructing during training nights",
      "Planning and implementation of the Olympic Aeroclub flight network",
      "Continuous development of Olympic Aeroclub",
    ],
  },
  {
    name: "Kostas Ntinas",
    roles: ["Olympic Airways Operations Manager"],
    callsign: "OAL495",
    photo: "assets/img/staff/ntinas.jpg",
    bio: "Kostas lives in Polygyros. He joined Olympic Airways Virtual on February 16th 2018 and since then has served Olympic both as a pilot and as a staff member in recent months, leading Airways. Kostas has more than 2,300 hours of flights on VATSIM. He is an agronomist and works for a pesticide company in the research and development department.",
    duties: [
      "Planning and implementation of the Olympic Airways flight network",
      "Continuous development of Olympic Airways",
    ],
  },
  {
    name: "Nikos Gourdoumisas",
    roles: ["Olympic Airlines Operations Manager"],
    callsign: "OAL900",
    photo: "assets/img/staff/gourdoumisas.jpg",
    bio: "Nikos was born in Athens in 1967. He is a Computer Engineer and works for a telematic services company in the technology department. He is a flight simmer since 2003 and a member of OAV since 2017.",
    duties: [
      "Planning and implementation of the Olympic Airlines flight network",
      "Continuous development of Olympic Airlines",
    ],
  },
  {
    name: "Dimitris Karanas",
    roles: ["Olympic Cargo Operations Manager"],
    callsign: "OAL855",
    photo: "assets/img/staff/karanas.jpg",
    bio: "",
    duties: [
      "Planning and implementation of the Olympic Cargo flight network",
      "Continuous development of Olympic Cargo",
    ],
  },
  {
    name: "Vasilis Gkartzonikas",
    roles: ["Olympic Supersonic Operations Manager"],
    callsign: "OAL893",
    photo: null,
    bio: "",
    duties: [
      "Planning and implementation of the Olympic Supersonic flight network",
      "Continuous development of Olympic Supersonic",
    ],
  },
  {
    name: "Kyprianos Biris",
    roles: ["Consultant"],
    callsign: "OAL269",
    photo: "assets/img/staff/biris.jpg",
    bio: "Kyprianos is a postgraduate of Airport Planning and Management. He is a holder of a PPL with IFR (JAA/FAA) and co-owner of a Socata TB20. He is a flight simmer since 1981 and a member of SATCO/VATSIM since 1998. He held the positions of Assistant Training Director for HvACC (2000) and VATSIM Europe Director (2001–2011). In 2015 he obtained the P5 pilot rating from VATSIM and he is also a virtual ATCo (C3).",
    duties: ["Former staff member for years, he is part of the OAV board"],
  },
];

const staff = `
${pageHero({
  crumb: "The Group / The Management",
  title: "The people behind the group",
  lead: "From the board and the training team to the operations managers of all seven airlines — the volunteers who keep OAV running.",
})}
<section class="section">
  <div class="container">
    <div class="team-grid">
      ${staffMembers.map(staffCard).join("\n      ")}
    </div>
  </div>
</section>
${ctaBand()}
`;

/* ------------------------------------------------------------- companies -- */

function companySection(id, code, name, text, fleet, tags) {
  return `<section class="company-section reveal" id="${id}">
  <div class="company-section__badge">
    <div class="company-section__code">${code}</div>
    <div class="company-section__fleet"><strong>Typical fleet</strong>${fleet}</div>
  </div>
  <div>
    <h2>${name}</h2>
    <p>${text}</p>
    <div class="fleet-tags">${tags.map((t) => `<span>${t}</span>`).join("")}</div>
    <a class="link-arrow" href="${DISPATCH}">Open in Dispatch ${ic.arrow}</a>
  </div>
</section>`;
}

const companies = `
${pageHero({
  crumb: "Operations / Companies",
  title: "One group, seven airlines",
  lead: "Every member chooses the virtual career that fits them — light and relaxed, or demanding and procedural. You can fly for all of them.",
})}
<section class="section">
  <div class="container">
    <div class="company-chips">
      <a class="chip" href="#airways">Airways</a>
      <a class="chip" href="#aeroclub">Aeroclub</a>
      <a class="chip" href="#airlines">Airlines</a>
      <a class="chip" href="#cargo">Cargo</a>
      <a class="chip" href="#charter">Charter</a>
      <a class="chip" href="#executive">Executive</a>
      <a class="chip" href="#supersonic">Supersonic</a>
    </div>
    ${companySection("airways", "OAL", "Airways", "The main subsidiary of OAV, handling all scheduled domestic and international flights and essentially following the schedule of the real Olympic Air. The natural home for pilots who love airline-style operations around the Greek network and beyond.", "Airbus A320 family · turboprops", ["Airbus A320", "A321", "Dash 8", "ATR 42/72"])}
    ${companySection("aeroclub", "AEC", "Aeroclub", "Aeroclub simulates the environment of a small flying club. Pilots can fly anywhere they wish using the aircraft in the fleet — the perfect place for your very first hours, VFR hops and island-hopping at low altitude.", "Single-engine trainers", ["Cessna 172", "Diamond DA40", "Piper PA-28"])}
    ${companySection("airlines", "OAA", "Airlines", "Airlines fully simulates the financial model of a real carrier. Every decision — routes, aircraft, crews — has a consequence, and pilots experience what it takes to keep an airline profitable.", "Narrow-body jets", ["Airbus A319", "A320", "A321"])}
    ${companySection("cargo", "OAC", "Cargo", "Cargo is the freight arm of the group, handling all cargo flights and simulating a real airline's financial model. Night departures, heavy loads and long sectors across Europe and beyond.", "Freighters", ["B737-800BCF", "ATR 72F", "wide-body freighters"])}
    ${companySection("charter", "OCH", "Charter", "Charter was formed to serve international destinations with increased tourist demand — seasonal routes, holiday hotspots and the busy summer schedule of the Mediterranean.", "Narrow-body jets", ["Airbus A320", "A321", "seasonal wet-lease types"])}
    ${companySection("executive", "OEX", "Executive", "Executive simulates an executive airline tasked with transporting VIP passengers to and from business hubs — mainly — as well as resorts around the world. Small jets, big standards.", "Business jets", ["Citation CJ4", "Embraer Phenom 300", "Challenger 350"])}
    ${companySection("supersonic", "OSC", "Supersonic", "Supersonic operates the Concorde. Because of the special nature of the aircraft and supersonic flight in general, it could not sit inside any other company — so it got its own. The fastest career in the group.", "Concorde", ["Aérospatiale/BAC Concorde"])}
  </div>
</section>
${ctaBand()}
`;

/* ---------------------------------------------------------------- roster -- */

function rosterRow(callsign, name, rank, subsidiary, flights, hours, online) {
  return `<tr>
    <td><span class="callsign">${callsign}</span><span class="sub">${name}</span></td>
    <td><span class="rank-pill">${rank}</span></td>
    <td>${subsidiary}</td>
    <td class="num">${flights}</td>
    <td class="num">${hours}</td>
    <td><span class="status-dot${online ? " status-dot--online" : ""}">${online ? "Online" : "Offline"}</span></td>
  </tr>`;
}

const roster = `
${pageHero({
  crumb: "Operations / Pilot Roster",
  title: "The pilot roster",
  lead: "Every pilot of the group, with rank, subsidiary and hours — the same data you get inside the dispatch office.",
})}
<section class="section">
  <div class="container">
    <div class="tile-grid">
      <div class="tile reveal"><div class="tile__label">Total pilots</div><div class="tile__value">412</div></div>
      <div class="tile reveal"><div class="tile__label">Online now</div><div class="tile__value">23</div></div>
      <div class="tile reveal"><div class="tile__label">Captains</div><div class="tile__value">118</div></div>
      <div class="tile reveal"><div class="tile__label">New this month</div><div class="tile__value">9</div></div>
    </div>
    <div class="table-card reveal">
      <div class="table-toolbar">
        <div>
          <h3>All pilots</h3>
          <p>Sample roster — live data comes from the dispatch office</p>
        </div>
        <label class="search-box">${ic.search}<input id="rosterSearch" type="search" placeholder="Search callsign, name or rank…" aria-label="Search the roster"></label>
      </div>
      <table class="data-table" id="rosterTable">
        <thead>
          <tr><th>Pilot</th><th>Rank</th><th>Subsidiary</th><th class="num" style="text-align:right">Flights</th><th class="num" style="text-align:right">Hours</th><th>Status</th></tr>
        </thead>
        <tbody>
          ${rosterRow("OAL903", "Giannis Evaggelinos", "Captain", "Airways", "1,284", "3,412", true)}
          ${rosterRow("OAL275", "Chris Mavromatis", "Captain", "Airways", "1,102", "2,986", true)}
          ${rosterRow("OAL114", "Spiros Zois", "Senior First Officer", "Airways", "842", "2,134", false)}
          ${rosterRow("OAL853", "Nick Papandreou", "First Officer", "Airways", "610", "1,520", false)}
          ${rosterRow("OLC204", "Maria Konstantinou", "Captain", "Cargo", "934", "2,410", true)}
          ${rosterRow("OAE118", "Kostas Dimou", "First Officer", "Executive", "388", "940", false)}
          ${rosterRow("OAS031", "Nikos Vlachos", "Captain", "Supersonic", "512", "1,180", true)}
          ${rosterRow("OAC076", "Elena Stavrou", "Second Officer", "Aeroclub", "145", "320", false)}
          ${rosterRow("OAC129", "Petros Laskaris", "Second Officer", "Charter", "208", "460", false)}
        </tbody>
      </table>
    </div>
    <p class="sample-note">${ic.info} Sample data for the design preview — live figures come from the dispatch office.</p>
  </div>
</section>
${ctaBand()}
`;

/* ---------------------------------------------------------------- online -- */

const online = `
${pageHero({
  crumb: "Operations / Who is Online",
  title: "Who is online",
  lead: "Who is in the skies right now across the group — and where to watch them.",
})}
<section class="section">
  <div class="container">
    <div class="tile-grid">
      <div class="tile reveal"><div class="tile__label">Pilots online</div><div class="tile__value">23</div></div>
      <div class="tile reveal"><div class="tile__label">In the air</div><div class="tile__value">9</div></div>
      <div class="tile reveal"><div class="tile__label">ATC online</div><div class="tile__value">41</div></div>
      <div class="tile reveal"><div class="tile__label">Bookings today</div><div class="tile__value">57</div></div>
    </div>
    <div class="table-card reveal">
      <div class="table-toolbar">
        <div>
          <h3>Currently flying</h3>
          <p>Sample data — live traffic comes from the dispatch office</p>
        </div>
      </div>
      <table class="data-table">
        <thead><tr><th>Pilot</th><th>Route</th><th>Aircraft</th><th class="num" style="text-align:right">Altitude</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td><span class="callsign">OAL903</span><span class="sub">Giannis Evaggelinos</span></td><td>LGAV → LGTS</td><td>A320</td><td class="num">FL340</td><td><span class="status-dot status-dot--online">Online</span></td></tr>
          <tr><td><span class="callsign">OLC204</span><span class="sub">Maria Konstantinou</span></td><td>LGAV → EDDF</td><td>B738F</td><td class="num">FL360</td><td><span class="status-dot status-dot--online">Online</span></td></tr>
          <tr><td><span class="callsign">OAS031</span><span class="sub">Nikos Vlachos</span></td><td>EGLL → KJFK</td><td>CONC</td><td class="num">FL550</td><td><span class="status-dot status-dot--online">Online</span></td></tr>
          <tr><td><span class="callsign">OAL275</span><span class="sub">Chris Mavromatis</span></td><td>LGIR → LGAV</td><td>A321</td><td class="num">FL280</td><td><span class="status-dot status-dot--online">Online</span></td></tr>
        </tbody>
      </table>
    </div>
    <p class="sample-note">${ic.info} Sample data for the design preview.</p>
  </div>
</section>
<section class="section section--bg" id="maps">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Live maps</span>
      <h2>Watch the group in the air</h2>
      <p>See every OAV flight live on VATSIM and IVAO, straight from the networks.</p>
    </div>
    <div class="event-grid">
      <a class="event-card reveal" href="https://www.oav.gr/vatsim-map/">
        <span class="event-card__date">VATSIM</span>
        <h3>VATSIM map</h3>
        <p>Track our pilots flying online on VATSIM, with callsign, route and altitude.</p>
        <div class="event-card__foot"><span>Open live map</span><span>${ic.arrow}</span></div>
      </a>
      <a class="event-card reveal" href="https://www.oav.gr/ivao-map/">
        <span class="event-card__date">IVAO</span>
        <h3>IVAO map</h3>
        <p>Our IVAO division, live — every OAV flight currently connected to the network.</p>
        <div class="event-card__foot"><span>Open live map</span><span>${ic.arrow}</span></div>
      </a>
      <a class="event-card reveal" href="${FORUM}">
        <span class="event-card__date">FORUM</span>
        <h3>Flight Watch</h3>
        <p>Follow the community's Flight Watch threads and share your own sectors.</p>
        <div class="event-card__foot"><span>Open the forum</span><span>${ic.arrow}</span></div>
      </a>
    </div>
  </div>
</section>
${ctaBand()}
`;

/* ------------------------------------------------------------ statistics -- */

function barRow(name, value, pct) {
  return `<div class="bar-row">
    <span class="bar-row__name">${name}</span>
    <div class="bar-row__track"><div class="bar-row__fill" style="width:${pct}%"></div></div>
    <span class="bar-row__val">${value}</span>
  </div>`;
}

const statistics = `
${pageHero({
  crumb: "Operations / Statistics",
  title: "The numbers behind the group",
  lead: "Flights, hours and distance across all seven subsidiaries — updated from the dispatch office.",
})}
<section class="section">
  <div class="container">
    <div class="tile-grid">
      <div class="tile reveal"><div class="tile__label">Total flights</div><div class="tile__value" data-count="96400">96,400</div></div>
      <div class="tile reveal"><div class="tile__label">Total hours</div><div class="tile__value" data-count="218000">218,000</div></div>
      <div class="tile reveal"><div class="tile__label">Distance flown</div><div class="tile__value"><span data-count="146">146</span>M nm</div></div>
      <div class="tile reveal"><div class="tile__label">Active pilots</div><div class="tile__value" data-count="412">412</div></div>
    </div>
    <div class="table-card reveal" style="margin-bottom:24px">
      <div class="table-toolbar">
        <div>
          <h3>Hours by subsidiary</h3>
          <p>Share of total group hours</p>
        </div>
      </div>
      <div style="padding:14px 26px 26px">
        ${barRow("Airways", "92,400 h", 100)}
        ${barRow("Airlines", "38,200 h", 41)}
        ${barRow("Cargo", "31,600 h", 34)}
        ${barRow("Charter", "24,100 h", 26)}
        ${barRow("Executive", "14,800 h", 16)}
        ${barRow("Aeroclub", "11,300 h", 12)}
        ${barRow("Supersonic", "8,050 h", 9)}
      </div>
    </div>
    <div class="table-card reveal">
      <table class="data-table">
        <thead><tr><th>Subsidiary</th><th class="num" style="text-align:right">Pilots</th><th class="num" style="text-align:right">Flights</th><th class="num" style="text-align:right">Hours</th><th>Avg. sector</th></tr></thead>
        <tbody>
          <tr><td><strong>Airways</strong></td><td class="num">168</td><td class="num">41,200</td><td class="num">92,400</td><td>1h 48m</td></tr>
          <tr><td><strong>Airlines</strong></td><td class="num">94</td><td class="num">16,900</td><td class="num">38,200</td><td>2h 15m</td></tr>
          <tr><td><strong>Cargo</strong></td><td class="num">61</td><td class="num">9,800</td><td class="num">31,600</td><td>3h 12m</td></tr>
          <tr><td><strong>Charter</strong></td><td class="num">57</td><td class="num">12,400</td><td class="num">24,100</td><td>1h 56m</td></tr>
          <tr><td><strong>Executive</strong></td><td class="num">34</td><td class="num">6,700</td><td class="num">14,800</td><td>2h 12m</td></tr>
          <tr><td><strong>Aeroclub</strong></td><td class="num">72</td><td class="num">7,900</td><td class="num">11,300</td><td>1h 25m</td></tr>
          <tr><td><strong>Supersonic</strong></td><td class="num">18</td><td class="num">1,500</td><td class="num">8,050</td><td>5h 22m</td></tr>
        </tbody>
      </table>
    </div>
    <p class="sample-note">${ic.info} Sample figures for the design preview — live statistics live in the dispatch office.</p>
  </div>
</section>
${ctaBand()}
`;

/* ---------------------------------------------------------------- events -- */

function eventCard(tagLabel, title, text, when, footNote) {
  return `<article class="event-card reveal">
    <span class="event-card__date">${tagLabel}</span>
    <h3>${title}</h3>
    <p>${text}</p>
    <div class="event-card__foot"><span>${when}</span><span>${footNote}</span></div>
  </article>`;
}

const events = `
${pageHero({
  crumb: "Events",
  title: "Events, tours and group flights",
  lead: "Training nights, weekly group flights and tours — there is almost always a reason to fire up the sim.",
})}
<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Upcoming</span>
      <h2>What's next</h2>
    </div>
    <div class="event-grid">
      ${eventCard("Training", "Training Night", "A relaxed evening of approach practice, Q&A and instructor feedback on Discord. Every Sunday.", "Weekly · Sundays", "Open to all")}
      ${eventCard("Group flight", "Wednesday Group Flight", "A different route every week, flown together on VATSIM with the whole community invited.", "Weekly · Wednesdays", "VATSIM")}
      ${eventCard("Tour", "Scandinavian Christmas Tour", "The annual winter tour through the Nordics. Fly the legs at your own pace before the season ends.", "December 2026", "Tour")}
    </div>
  </div>
</section>
<section class="section section--bg section--tight">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Recent</span>
      <h2>Past events</h2>
    </div>
    <div class="list-card reveal">
      <a class="list-row" href="${FORUM}"><div><div class="list-row__title">European ATC Mayhem</div><div class="list-row__meta">A packed night across Europe's busiest sectors</div></div><span class="list-row__tag">Nov 2026</span></a>
      <a class="list-row" href="${FORUM}"><div><div class="list-row__title">Scandinavian Christmas Tour — outbound</div><div class="list-row__meta">Group flight through the Nordics</div></div><span class="list-row__tag">Nov 2026</span></a>
      <a class="list-row" href="${FORUM}"><div><div class="list-row__title">Aegean Island Hop</div><div class="list-row__meta">A weekend of short sectors between the islands</div></div><span class="list-row__tag">Oct 2026</span></a>
      <a class="list-row" href="${FORUM}"><div><div class="list-row__title">Concorde Supersonic Sunday</div><div class="list-row__meta">The fastest event on the calendar</div></div><span class="list-row__tag">Sep 2026</span></a>
    </div>
    <div style="margin-top:28px">
      <a class="btn btn--outline" href="${FORUM}">Browse the event archive ${ic.ext}</a>
    </div>
  </div>
</section>
${ctaBand()}
`;

/* ------------------------------------------------------------------ news -- */

const news = `
${pageHero({
  crumb: "News",
  title: "News &amp; announcements",
  lead: "What's new in the group — scenery releases, aircraft, tours and site announcements.",
})}
<section class="section">
  <div class="container">
    <div class="news-grid">
      ${newsCard("news-makedonia.png", "News", "Nov 2026", "Lisium Design released Makedonia airport for MSFS 2024", "Thessaloniki's gateway is now available for Microsoft Flight Simulator 2024.", "article.html")}
      ${newsCard("news-skiathos.png", "News", "Sep 2026", "MM Simulations releases Skiathos scenery for MSFS 2024", "Welcome to Skiathos! The iconic short runway comes to life in the simulator.", "article.html")}
      ${newsCard("news-a380.png", "News", "Sep 2026", "iniBuilds A380 Airliner Released for MSFS 2024", "The long-awaited Super Jumbo is out now for Microsoft Flight Simulator.", "article.html")}
      ${newsCard("news-corfu.png", "News", "Jul 2026", "Gaya Simulations Corfu Out Now for MSFS24", "Corfu International Airport by Gaya Simulations is out now for Microsoft Flight Simulator 2024.", "article.html")}
      ${newsCard("news-sitia.png", "News", "Jun 2026", "MM Simulations Release Sitia Airport for MSFS", "The gateway to eastern Crete, recreated for Microsoft Flight Simulator.", "article.html")}
      ${newsCard("news-zakynthos.png", "News", "May 2026", "iniBuilds Releases Zakynthos for MSFS 2024", "The Greek island comes to life with the new release.", "article.html")}
    </div>
  </div>
</section>
${ctaBand()}
`;

/* --------------------------------------------------------------- article -- */

const article = `
${pageHero({
  crumb: 'News <span>/</span> Makedonia airport',
  tag: "News",
  title: "Lisium Design released Makedonia airport for MSFS 2024",
  lead: "Thessaloniki's gateway is now available for Microsoft Flight Simulator 2024 — and it is a beauty.",
})}
<div class="container">
  <figure class="article-cover">
    <img src="assets/img/news-makedonia.png" alt="Makedonia airport scenery for MSFS 2024">
  </figure>
</div>
<section class="section" style="padding-top:0">
  <div class="container container--narrow">
    <div class="article-meta">
      <span>OAV Newsroom</span>
      <span>·</span>
      <span>November 2026</span>
      <span>·</span>
      <span>3 min read</span>
    </div>
    <div class="prose" style="margin-top:36px">
      <p>Lisium Design has released Thessaloniki Makedonia Airport (LGTS) for Microsoft Flight Simulator 2024, giving the group's northern gateway the detail it deserves. The scenery covers the terminal, the apron and the surrounding landscape, with the kind of ground texturing and lighting that makes the approach over the Thermaic Gulf look the way it should.</p>
      <p>For OAV pilots, Makedonia is more than just another add-on. Thessaloniki has always been one of the busiest destinations in the Airways schedule — short hops from Athens, charter waves in the summer, and a steady stream of cargo and executive traffic. With the new scenery, every one of those sectors gets a proper start and finish.</p>
      <h2>Why fly there with OAV</h2>
      <p>If you have been looking for a reason to pick up the A320 and fly the Greek network, this is it. File a flight plan in the dispatch office, take the early morning LGAV–LGTS rotation, and see the difference a good scenery makes on the arrival. Our training team has already promised a group flight to christen it.</p>
      <p>As always, screenshots from your first flight are very welcome on the forum — the community loves seeing the group's aircraft in new places.</p>
      <blockquote>The gateway to northern Greece, finally done justice in the simulator.</blockquote>
      <p>Makedonia is available now for MSFS 2024. Check the release notes for installation details and recommended settings.</p>
    </div>
  </div>
</section>
<section class="section section--bg section--tight">
  <div class="container">
    <div class="split-head reveal">
      <div class="section-head">
        <span class="eyebrow">Keep reading</span>
        <h2>Related news</h2>
      </div>
      <a class="link-arrow" href="news.html">All news ${ic.arrow}</a>
    </div>
    <div class="related-grid">
      ${newsCard("news-skiathos.png", "News", "Sep 2026", "MM Simulations releases Skiathos scenery for MSFS 2024", "Welcome to Skiathos! The iconic short runway comes to life.", "news.html")}
      ${newsCard("news-a380.png", "News", "Sep 2026", "iniBuilds A380 Airliner Released for MSFS 2024", "The long-awaited Super Jumbo is out now.", "news.html")}
      ${newsCard("news-corfu.png", "News", "Jul 2026", "Gaya Simulations Corfu Out Now for MSFS24", "Corfu International Airport is out now for MSFS 2024.", "news.html")}
    </div>
  </div>
</section>
${ctaBand()}
`;

/* ------------------------------------------------------------------ join -- */

function stepCard(title, text) {
  return `<div class="step-card reveal">
    <h3>${title}</h3>
    <p>${text}</p>
  </div>`;
}

const join = `
${pageHero({
  crumb: "Register",
  title: "Start your virtual career",
  lead: "Registering takes a few minutes, and you can be flying the same evening — with an instructor alongside if you want one.",
})}
<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">How it works</span>
      <h2>Three steps to the flight deck</h2>
    </div>
    <div class="steps">
      ${stepCard("Register", "Create your account in the dispatch office and pick a subsidiary. No interview, no tryout — everyone is welcome.")}
      ${stepCard("Prepare", "Download the OAV ACARS, read the quick-start guide and, if you like, book a session with an instructor.")}
      ${stepCard("Fly", "Brief, dispatch, fly and file. Your PIREP is processed automatically and your career begins.")}
    </div>
  </div>
</section>
<section class="section section--bg section--tight">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Requirements</span>
      <h2>What you need</h2>
    </div>
    <div class="value-grid">
      <div class="value-card reveal">
        <h3>${ic.monitor} A flight simulator</h3>
        <p>Microsoft Flight Simulator 2024 or 2020, Prepar3D or X-Plane. Any of them is welcome.</p>
      </div>
      <div class="value-card reveal">
        <h3>${ic.radio} A connection and Discord</h3>
        <p>An internet connection and a free Discord account so you can join training nights and events.</p>
      </div>
      <div class="value-card reveal">
        <h3>${ic.beacon || ic.award} No experience required</h3>
        <p>First steps or thousands of hours — our instructors meet you at your level.</p>
      </div>
      <div class="value-card reveal">
        <h3>${ic.users} Optional: VATSIM or IVAO</h3>
        <p>Online flying is encouraged, never mandatory. You can fly offline as much as you like.</p>
      </div>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">FAQ</span>
      <h2>Common questions</h2>
    </div>
    <div class="faq">
      <details class="reveal" open>
        <summary>Do I need to be an experienced simmer?</summary>
        <p>Not at all. Most of our pilots started exactly where you are now. Register, ask for an instructor, and take it one flight at a time.</p>
      </details>
      <details class="reveal">
        <summary>Which simulators are supported?</summary>
        <p>Microsoft Flight Simulator 2024 and 2020, Prepar3D and X-Plane. The ACARS works with all of them.</p>
      </details>
      <details class="reveal">
        <summary>Is it free?</summary>
        <p>Yes — membership, the dispatch office and the ACARS are completely free. You only need your own simulator.</p>
      </details>
      <details class="reveal">
        <summary>Do I have to fly online?</summary>
        <p>No. Online flying on VATSIM and IVAO is encouraged and a big part of the community, but offline pilots are just as welcome.</p>
      </details>
    </div>
  </div>
</section>
${ctaBand()}
`;

/* ----------------------------------------------------------------- write -- */

doc({
  file: "index.html",
  title: "Olympic Aegean Virtual — Flight Simming Community",
  desc: "Olympic Air & Aegean Airlines Virtual — one of Europe's largest virtual airlines. Seven subsidiaries, custom dispatch, ACARS and a community that flies together since 1995.",
  active: "home",
  body: home,
});

doc({
  file: "history.html",
  title: "History — Olympic Aegean Virtual",
  desc: "Founded in 1995, Olympic Aegean Virtual has grown into one of Europe's largest virtual airlines.",
  active: "history",
  body: history,
});

doc({
  file: "mission.html",
  title: "Our Mission — Olympic Aegean Virtual",
  desc: "Our mission: make virtual flying feel real and make everyone feel welcome.",
  active: "mission",
  body: mission,
});

doc({
  file: "staff.html",
  title: "The Management — Olympic Aegean Virtual",
  desc: "The volunteer team behind Olympic Aegean Virtual.",
  active: "staff",
  body: staff,
});

doc({
  file: "companies.html",
  title: "Companies — Olympic Aegean Virtual",
  desc: "Seven subsidiaries, from the Aeroclub to the Concorde — choose your virtual career.",
  active: "companies",
  body: companies,
});

doc({
  file: "roster.html",
  title: "Pilot Roster — Olympic Aegean Virtual",
  desc: "Every OAV pilot, with rank, subsidiary and hours.",
  active: "roster",
  body: roster,
});

doc({
  file: "online.html",
  title: "Who is Online — Olympic Aegean Virtual",
  desc: "Who is flying right now across the OAV group, with live VATSIM and IVAO maps.",
  active: "online",
  body: online,
});

doc({
  file: "statistics.html",
  title: "Statistics — Olympic Aegean Virtual",
  desc: "Flights, hours and distance across all seven OAV subsidiaries.",
  active: "statistics",
  body: statistics,
});

doc({
  file: "events.html",
  title: "Events — Olympic Aegean Virtual",
  desc: "Training nights, group flights and tours from the OAV community.",
  active: "events",
  body: events,
});

doc({
  file: "news.html",
  title: "News — Olympic Aegean Virtual",
  desc: "Scenery releases, aircraft and announcements from the OAV group.",
  active: "news",
  body: news,
});

doc({
  file: "article.html",
  title: "Makedonia airport for MSFS 2024 — Olympic Aegean Virtual",
  desc: "Lisium Design has released Thessaloniki Makedonia Airport for Microsoft Flight Simulator 2024.",
  active: "article",
  body: article,
});

doc({
  file: "join.html",
  title: "Register — Olympic Aegean Virtual",
  desc: "Start your virtual career with Olympic Aegean Virtual. No experience required.",
  active: "join",
  body: join,
});

console.log("Built 12 pages.");
