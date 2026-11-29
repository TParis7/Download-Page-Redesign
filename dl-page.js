/* ============================================================
   dl-page.js  v3.6.10
   Download Page — Pulse of Perseverance (P3)
   Repo: tparis7/Download-Page-Redesign
   ============================================================
   Renders the full /download page inside Webflow.
   Pixel-perfect match to HOMEPAGE (hp-shared-sections.js).
   ----
   v3.1.0 (2026-04-21):
   • Hero min-height 100vh → 550px so .dl-hero stops stretching
     with viewport height on large screens (harmonizes with
     fm-hero on FS/FM and .hero on /partner, all ~550–606px).
     Mobile breakpoints untouched.
   v3.1.1 (2026-04-21):
   • dl-hero-inner desktop padding 140/48/100 → 100/48/40 to
     match fm-hero's 100/0/40 rhythm. Hero now floors at ~606px
     (iPhone mockup 466 + 140 padding), within 19px of FS/FM's
     587 — as close as possible without shrinking the phone art.
     Mobile breakpoints (lines ~249 and ~273) untouched.
   v3.1.2 (2026-04-21):
   • Reverted dl-hero-inner padding back to 140/48/100 — the
     tighter padding made it hard to perceive the hero video
     watermark. Hero is now back to ~706px (original height).
     The min-height:550px change from v3.1.0 stays, so the hero
     still doesn't stretch with viewport height on big screens.
     Net effect vs. pre-harmonization: no vh-stretch, content-
     driven 706px on desktop. Mobile unchanged.
   v3.2.0 (2026-09-09):
   • Hero inner padding 140/48/100 -> 120/48/64 so the hero stops
     at its content like /for-students (Thomas). The v3.1.2 revert
     below is superseded.
   • Nav v2: the shared public-site nav (Website Folder/site-chrome/
     apply-nav.py) replaces the page's own .dl-nav / .dl-mobile-menu.
   • "900+ users connected" -> 1,200+.
   v3.6.10 (2026-11-28):
   • Footer: Annual Report opens the 2026 report in a new tab.
   v3.6.9 (2026-11-28):
   • Final CTA standardised with the homepage's (Thomas): header
     "Your next chapter starts here." with the crimson on "here.",
     one-line lede "Mentors, scholarships and jobs in one free app."
     (no em dashes), the homepage's type sizes, badge row, crimson
     glow and spacing, padding 68 -> 44px (48 -> 36px on phones).
     The section's QR card is hidden, not deleted (the hero keeps
     its own QR); the note keeps its words in the homepage's style.
   v3.6.8 (2026-11-28):
   • What's new: the redesign is on Android too (2.1.0 at 100% on
     Google Play, Nov 28). The header says update from the App
     Store or Google Play; the "Coming to Android soon" note is gone,
     and the section's bottom padding matches its top (64px, 48px on
     phones) now that the note no longer fills it.
   • Third card is Career Pathways (was Timeline & Pathways): the 2.1.0
     tracks, 17 career tracks plus school tracks, open to every age (the
     old line described Discover's ranking, which is 18+). Same image.
   v3.6.7 (2026-11-12):
   • 860 to 1024px wide (an open iPhone Duo in Safari): hero side by
     side, the three Talent stat cards in one row.
   v3.6.6 (2026-11-10):
   • What's new: the red "18+" tag on Conversations and Pulse AI
     is now a green shield-check badge reading "18 and older"
     (Thomas: "18+" read as adult content at first glance).
     At 768px and below it sits on its own line under the title.
   v3.6.5 (2026-10-28):
   • Footer link reads Contact Us.
   v3.6.4 (2026-10-28):
   • Footer: Contact under the address.
   v3.6.3 (2026-10-28):
   • What's new note: Coming to Android soon (was Android follows
     in October).
   v3.6.2 (2026-10-28):
   • Hero h1 breaks after Pulse Launch at every width and sizes to
     the room, so it is two lines (was three on phones and 1440).
   • Hero sub: jobs for opportunities, sized to one line from 375px.
   v3.6.1 (2026-10-12):
   • Phones: the Look for row and the stats row merge into one
     listing row (icon, Pulse Launch, rating and users).
   v3.6.0 (2026-10-12):
   • Look for Pulse Launch: the app icon under the hero badges.
   • Hero sub trimmed to one line; the h1 is three since the rename.
   v3.5.0 (2026-10-12):
   • Pulse Launch: the h1 reads Download the [Pulse Launch] App to
     Get Started, the closing CTA and image alts name the app, and
     the menu card shows the app icon. P3 stays the organization.
   v3.4.0 (2026-09-17):
   • Desktop hero mockup gains a third phone (the video player)
     via <picture>; phones and tablets keep the two-phone image.
     Same 960x1119 footprint, so the hero height does not move.
   • "What's new" band after the hero: Same mission. Upgraded.
     Four phones (Conversations 18+, Pulse AI 18+, Career
     Timeline, Dark mode) in the /redesign device frame.
   • Scroll headline ("The free, always-on...") removed.
   • Feature grid keeps its photos; the Milestone Tracking card
     shows the redesign's Ascent artwork, zoomed. Mentorship
     Guide -> Conversations, Mentor Question Portal -> Ask a
     Mentor.
   • Safe by Design: names the 18+ AI features and the permission
     step, still three lines.
   v3.3.0 (2026-09-17):
   • Hero mockup: iphone-mockup-v2.png (the old app) -> the
     redesigned app, two phones at the same 960x1119 footprint
     (Home in front, Milestones behind, the 9:41 App Store
     captures), served from this repo as a webp. Source HTML in
     Website Folder/Download Page/iphone-mockup-redesign.html.
   v3.1.3 (2026-07-07):
   • Safety card copy: "No private messaging." replaced with the
     18+ Conversations safety line (web messaging now exists and
     is age-gated + safety-screened).
   ============================================================ */

(function () {
  'use strict';

  /* --- Execution guard: prevent duplicate rendering --- */
  if (document.querySelector('.dl-page')) return;

  /* ----------------------------------------------------------
     0. CONSTANTS / ASSET MAP
  ---------------------------------------------------------- */
  const WF = 'https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/';
  const GH = 'https://tparis7.github.io/Download-Page-Redesign/';

  const IMG = {
    logoW:    WF + '69b02f65f0068e9fb16f0df1_P3%20Logo.svg',
    /* The Webflow AVIF this replaces encoded https://www.pulseofp3.org/download,
       so scanning it from the download page returned you to the download page.
       This one is the App Store listing. It uses Apple's short form
       (apps.apple.com/app/id...) at error correction M rather than the full
       path at H: the card renders the code at 128px, where the short form is
       29 modules and 4.41px each, against 49 modules and 2.61px each. A screen
       does not need H, and density is what decides whether a phone catches it. */
    qr:       GH + 'qr-appstore.png',
    ios:      WF + '69b02f65f0068e9fb16f0ddf_ios%20badge.svg',
    android:  WF + '69b02f65f0068e9fb16f0de0_android%20badge.svg',
    iphone:   GH + 'iphone-mockup-redesign.webp',      // two phones: Home, Milestones
    // Desktop mockup cropped to the phones plus a little shadow (948x1005 from
    // 960x1119). The hero row is a fixed 466px and the text column matches it,
    // so height is the constraint: a shorter image buys width at the same
    // height, which is the only way to enlarge the phones without a taller
    // header. Paired with the 440px width below.
    iphone3:  GH + 'iphone-mockup-redesign-3-tight.webp',
    // App screens, status bar cropped (148 of 1320px); the frame paints it back.
    scrConv:  GH + 'phone-conversations.webp',
    scrPulse: GH + 'phone-pulse-ai.webp',
    scrPath:  GH + 'phone-pathways.webp',              // an opened pathway, captured on 2.0
    scrDark:  GH + 'phone-dark-mode.webp',             // Home in dark; the look card
    scrTime:  GH + 'phone-career-timeline.webp',       // unused since Sep 21, kept for the asset
    // Feature grid photos; the Milestone card is the redesign's Ascent artwork, zoomed.
    feat1:    GH + 'New%20Mentor.jpeg',
    feat2:    GH + 'milestones-artwork.webp',
    feat3:    GH + 'IMG_1421.jpg',
    feat4:    GH + '224A1273_Original.jpg',
    feat5:    WF + '69b02f65f0068e9fb16f0e44_VersusWoman.png',
    feat6:    GH + 'Video%20collage.jpeg',
    video:    GH + 'p3-hero-bg.mp4',
    appIcon:  'data:image/jpeg;base64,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',   // the Pulse Launch app icon (3b mid), same file as the menu card's
  };

  const LINKS = {
    ios:      'https://apps.apple.com/us/app/p3-pulse-of-perseverance/id6478132244',
    android:  'https://play.google.com/store/apps/details?id=com.P3.prod',
    home:     'https://www.pulseofp3.org/',
    students: 'https://www.pulseofp3.org/for-students',
    partner:  'https://enterprise.pulseofp3.org/overview',
    mentors:  'https://www.pulseofp3.org/for-mentors',
    about:    'https://www.pulseofp3.org/about/about',
    scholars: 'https://www.pulseofp3.org/scholarships',
    donate:   'https://www.pulseofp3.org/donate',
    ig:       'https://www.instagram.com/pulseofp3/',
    li:       'https://www.linkedin.com/company/pulseofperseverance/',
    yt:       'https://www.youtube.com/@PulseofPerseverance',
    terms:    'https://www.pulseofp3.org/app-terms-conditions',
    team:     'https://www.pulseofp3.org/about/about#team',
    annual:   'https://drive.google.com/file/d/1Z4Ut00CNDaDnOla9-gCBinfzL8AKMzG2/view?usp=drive_link',
    press:    '/about/about#press',
  };

  /* ----------------------------------------------------------
     1. HELPERS
  ---------------------------------------------------------- */
  function el(tag, attrs, ...kids) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function(k) {
      if (k === 'className') e.className = attrs[k];
      else if (k === 'innerHTML') e.innerHTML = attrs[k];
      else if (k === 'style' && typeof attrs[k] === 'object') Object.assign(e.style, attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    kids.forEach(function(c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }

  // The age rule as a safety badge, not a content rating (Thomas, Nov 10 2026:
  // a bare "18+" read as adult content at first glance). Not "verified":
  // the gate reads the member's birthdate.
  var SHIELD_CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5 4.5 5.3v6.1c0 4.6 3.1 8.6 7.5 10.1 4.4-1.5 7.5-5.5 7.5-10.1V5.3L12 2.5z"/><path d="m8.6 12.1 2.4 2.4 4.6-4.8" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function ageBadge(text) {
    var b = el('span', { className: 'dl-age', title: 'For members 18 and older' });
    b.innerHTML = SHIELD_CHECK;
    b.appendChild(document.createTextNode(text));
    return b;
  }

  function img(src, alt, cls) {
    var i = document.createElement('img');
    i.src = src; i.alt = alt || ''; i.loading = 'lazy';
    if (cls) i.className = cls;
    return i;
  }

  function lnk(href, cls, ...kids) {
    var a = el('a', { href: href, className: cls || '' });
    kids.forEach(function(c) { a.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return a;
  }

  /* ----------------------------------------------------------
     2. INJECT FONTS
  ---------------------------------------------------------- */
  function loadFonts() {
    var f1 = document.createElement('link');
    f1.rel = 'preconnect'; f1.href = 'https://fonts.googleapis.com';
    document.head.appendChild(f1);
    var f2 = document.createElement('link');
    f2.rel = 'preconnect'; f2.href = 'https://fonts.gstatic.com'; f2.crossOrigin = '';
    document.head.appendChild(f2);
    var f3 = document.createElement('link');
    f3.rel = 'stylesheet';
    f3.href = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Plus+Jakarta+Sans:wght@400..800&display=swap';
    document.head.appendChild(f3);
  }

  /* ----------------------------------------------------------
     3. INJECT CSS — pixel-perfect match to prototype
  ---------------------------------------------------------- */
  function injectCSS() {
    var css = [
'/* ===== CSS VARIABLES ===== */',
':root{--crimson:#D93A3A;--crimson-dark:#B82E2E;--maroon:#4A1020;--maroon-deep:#2e0614;--warm-gray:#FAF7F4;--warm-gray-2:#F0EBE5;--dark:#111;--light-text:#666;--radius:14px;--radius-lg:20px;--radius-xl:28px;--shadow-card:0 8px 32px rgba(0,0,0,0.06);--transition:0.35s cubic-bezier(0.25,0.46,0.45,0.94)}',

'/* ===== RESET / BASE ===== */',
'.dl-page *,.dl-page *::before,.dl-page *::after{box-sizing:border-box;margin:0;padding:0}',
'.dl-page{font-family:"Plus Jakarta Sans",sans-serif;color:#1a1a1a;overflow-x:hidden;-webkit-font-smoothing:antialiased}',
'.dl-page img{max-width:100%;display:block}',
'.dl-page a{text-decoration:none;color:inherit}',
'.dl-page strong{color:inherit!important}',
'.dl-page section{position:relative}',

'/* ===== NAV ===== */',

'/* Mobile overlay */',

'/* ===== HERO ===== */',
'.dl-hero{position:relative;background:linear-gradient(135deg,#1a0510 0%,#4a1020 35%,#2a0a14 60%,#140510 100%);min-height:550px;overflow:hidden}',
'.dl-hero-video-bg{position:absolute;top:0;left:0;width:100%;height:100%;overflow:hidden;z-index:0}',
'.dl-hero-video-bg video{width:100%;height:100%;object-fit:cover;opacity:.15}',
'.dl-hero-overlay{position:absolute;top:0;left:0;width:100%;height:100%;background:linear-gradient(135deg,rgba(26,5,16,.85),rgba(74,16,32,.6),rgba(42,10,20,.8),rgba(20,5,16,.9));z-index:1}',
'.dl-hero-inner{position:relative;z-index:2;display:grid;grid-template-columns:1.15fr 1fr;align-items:center;gap:40px;max-width:1240px;margin:0 auto;padding:120px 48px 64px}',
'.dl-hero-text h1{font-family:"Bricolage Grotesque",sans-serif;font-size:52px;font-weight:700;color:#fff;line-height:1.1;margin-bottom:24px;letter-spacing:-0.02em}',
'.dl-hero-text h1 .highlight{color:var(--crimson);white-space:nowrap}',
'.dl-hero-text .sub{font-size:16px;color:rgba(255,255,255,.75);line-height:1.6;max-width:500px;margin-bottom:32px}',
'.download-row{display:flex;gap:22px;align-items:flex-end}',
'.qr-card{background:#fff;border-radius:16px;padding:10px;text-align:center;flex-shrink:0;width:148px;box-shadow:0 16px 50px rgba(0,0,0,.35)}',
'.qr-card img{width:100%;height:auto;border-radius:8px}',
'.qr-label{display:block;text-align:center;font-size:10px;color:var(--maroon);font-weight:700;margin-top:6px;letter-spacing:1.5px;text-transform:uppercase;line-height:1.6}',
'.dl-final-cta .qr-card{display:none} /* v3.6.9: hidden so the CTA matches the homepage; the hero keeps its QR. Was width:130px */',
'.store-badges{display:flex;flex-direction:column;gap:10px}',
'.store-badges img{height:48px;cursor:pointer;transition:transform .15s}',
'.store-badges img:hover{transform:scale(1.04)}',
'.dl-get{display:flex;flex-direction:column;gap:12px}',
'.dl-look{display:flex;align-items:center;gap:10px;color:#fff}',
'.dl-look img{width:44px;height:44px;border-radius:10px;box-shadow:0 6px 16px -4px rgba(0,0,0,.5);flex:none}',
'.dl-look-text{display:flex;flex-direction:column;line-height:1.25;text-align:left}',
'.dl-look-text span{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.6)}',
'.dl-look-text strong{font-family:"Bricolage Grotesque",sans-serif;font-size:16px;font-weight:600}',
'.dl-look-meta{display:none;margin-top:2px;font-style:normal;font-size:13px;color:rgba(255,255,255,.7)}',
'.hero-meta{display:flex;align-items:center;gap:18px;margin-top:8px;font-size:13px;color:#fff}',
'.hero-meta strong{color:#fff!important;font-weight:600}',
'.hero-meta .dot{width:3px;height:3px;background:rgba(255,255,255,.35);border-radius:50%}',
'.dl-hero-visual{display:flex;justify-content:center;align-items:center}',
'.hero-iphone{width:400px;max-width:100%;filter:drop-shadow(0 40px 80px rgba(0,0,0,.55));position:relative;z-index:2}',
/* Desktop only, and it must stay paired with the cropped 3-phone source that
   the <picture> serves from the same 1025px breakpoint: 440px of the tighter
   crop is the same 466px tall as 400px of the old one, so the header does not
   grow and the phones come out about 10% larger. Anything below 1025px still
   gets the uncropped two-phone mockup at its old width. */
'@media (min-width: 1025px){.hero-iphone{width:440px}}',
'@media (min-width: 1025px){.dl-hero-text h1{font-size:clamp(34px, 3.3vw, 47px)}}',

'/* ===== WHAT IS NEW (Sep 2026, the redesign) ===== */',
'.dl-new{background:#fff;padding:64px 48px;position:relative;overflow:hidden}',
'.dl-new::before{content:"";position:absolute;left:50%;top:-160px;width:900px;height:440px;transform:translateX(-50%);background:radial-gradient(ellipse at center,rgba(217,58,58,.10),transparent 70%);pointer-events:none}',
'.dl-new-inner{max-width:1240px;margin:0 auto;position:relative}',
'.dl-new-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:22px}',
'.dl-new-card{background:var(--warm-gray);border-radius:var(--radius-lg);overflow:hidden;transition:transform var(--transition),box-shadow var(--transition)}',
'.dl-new-card:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(0,0,0,.08)}',
'.dl-new-body{padding:18px 20px 22px}',
'.dl-new-body h3{font-family:"Bricolage Grotesque",sans-serif;font-size:17px;font-weight:600;color:var(--dark);margin-bottom:6px;letter-spacing:-0.005em}',
'.dl-new-body p{font-size:13px;color:var(--light-text);line-height:1.55}',
'.dl-age{display:inline-flex;align-items:center;gap:4px;margin-left:8px;vertical-align:1px;font-family:"Plus Jakarta Sans",sans-serif;font-size:10.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#17694A;background:rgba(23,122,82,.1);border-radius:50px;padding:3px 8px 3px 6px;line-height:1;white-space:nowrap}',
'.dl-age svg{flex:none;width:12px;height:12px}',
'/* A phone standing in a tile, clipped at the tile bottom so the top of the screen shows. */',
'.dl-shot{position:relative;overflow:hidden;background:linear-gradient(160deg,#f4eee8 0%,#e9e1da 100%)}',
'.dl-shot-tall{height:300px;background:linear-gradient(160deg,#f7f2ed 0%,#ece4dc 100%)}',
'.dl-page .dl-shot .dl-phone{position:absolute;left:50%;top:22px;transform:translateX(-50%);width:50%}',
'.dl-page .dl-shot-tall .dl-phone{width:76%;top:18px}',
'/* The /redesign device frame, sized from its own container (cqw = a share of the phone width). */',
'.dl-page .dl-phone{container-type:inline-size}',
'.dl-page .dl-phone-frame{position:relative;padding:3.2cqw;border-radius:15.5cqw;background:linear-gradient(158deg,#4a4148 0%,#141115 34%,#0d0b0e 68%,#332b33 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),inset 0 0 0 1px rgba(255,255,255,.12),0 2px 4px rgba(0,0,0,.28),0 18px 36px rgba(20,5,16,.3)}',
'.dl-page .dl-phone-frame::before{content:"";position:absolute;left:-1.1cqw;top:19cqw;width:1.1cqw;height:7cqw;border-radius:.8cqw 0 0 .8cqw;background:#28232a;box-shadow:0 11cqw 0 0 #28232a,0 21.5cqw 0 0 #28232a}',
'.dl-page .dl-phone-frame::after{content:"";position:absolute;right:-1.1cqw;top:31cqw;width:1.1cqw;height:15cqw;border-radius:0 .8cqw .8cqw 0;background:#28232a}',
'.dl-page .dl-phone-screen{position:relative;border-radius:12.3cqw;overflow:hidden;background:var(--status,#ced5d7)}',
'.dl-page .dl-phone-screen::before{content:"";display:block;padding-top:11.2%}',
'.dl-page .dl-phone-screen.full::before{display:none}',
'.dl-page .dl-phone-screen::after{content:"";position:absolute;top:2.4cqw;left:50%;transform:translateX(-50%);width:27.8cqw;height:8.9cqw;border-radius:4.5cqw;background:#000}',
'.dl-page .dl-phone-screen img{display:block;width:100%;height:auto}',

'/* ===== FEATURES ===== */',
'.dl-features{background:var(--warm-gray);padding:44px 48px}',
'.dl-features-inner{max-width:1240px;margin:0 auto}',
'.dl-section-header{text-align:center;margin-bottom:36px}',
'.dl-section-tag{display:inline-block;font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:var(--crimson);margin-bottom:16px;background:rgba(217,58,58,.08);padding:6px 16px;border-radius:50px}',
'.dl-section-header h2{font-family:"Bricolage Grotesque",sans-serif;font-size:clamp(28px,3.4vw,42px);font-weight:600;line-height:1.15;max-width:720px;margin:0 auto;color:var(--dark);letter-spacing:-0.01em;}',
'.dl-section-header h2 span{color:var(--crimson)}',
'.dl-section-header p{font-size:16px;color:var(--light-text);max-width:560px;margin:14px auto 0;line-height:1.6}',
'.dl-feature-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}',
'.dl-feature-card{background:#fff;border-radius:var(--radius-lg);overflow:hidden;transition:transform var(--transition),box-shadow var(--transition)}',
'.dl-feature-card:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(0,0,0,.08)}',
'.dl-fc-vis{height:180px;background:var(--warm-gray-2);overflow:hidden;display:flex;align-items:center;justify-content:center}',
'.dl-fc-vis img{width:100%;height:100%;object-fit:cover}',
/* The opportunities photo is a wide group shot in a 180px band: centred, the
   crop took the gowns instead of the heads. 30% lifts the window a fifth of
   the way up the frame. The scholarship photo was lifted the same way and put
   back at Thomas's call, so this is a per-photo judgement, not a rule. */
'.dl-fc-vis img.raise{object-position:50% 30%}',
'.dl-fc-body{padding:20px 22px 24px}',
'.dl-fc-body h3{font-family:"Bricolage Grotesque",sans-serif;font-size:18px;font-weight:600;color:var(--dark);margin-bottom:8px;letter-spacing:-0.005em;}',
'.dl-fc-body p{font-size:13px;color:var(--light-text);line-height:1.55}',

'/* ===== SAFETY ===== */',
'.dl-safety{background:var(--dark);padding:68px 48px}',
'.dl-safety-inner{max-width:1240px;margin:0 auto}',
'.dl-safety .dl-section-header{margin-bottom:42px}',
'.dl-safety .dl-section-header h2{color:#fff}',
'.dl-safety .dl-section-header p{color:rgba(255,255,255,.65)}',
'.dl-safety-lock{width:72px;height:72px;border-radius:20px;background:linear-gradient(135deg,rgba(217,58,58,.18),rgba(74,16,32,.3));border:1px solid rgba(217,58,58,.35);display:inline-flex;align-items:center;justify-content:center;margin-bottom:24px;color:var(--crimson)}',
'.dl-safety-lock svg{width:34px;height:34px}',
'.dl-safety-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}',
'.dl-safety-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:var(--radius-lg);padding:32px 28px;transition:all var(--transition)}',
'.dl-safety-card:hover{background:rgba(255,255,255,.06);border-color:rgba(217,58,58,.3);transform:translateY(-4px)}',
'.dl-safety-card .sc-icon{width:44px;height:44px;border-radius:12px;background:rgba(217,58,58,.15);display:flex;align-items:center;justify-content:center;margin-bottom:18px;color:var(--crimson)}',
'.dl-safety-card .sc-icon svg{width:22px;height:22px}',
'.dl-safety-card h3{font-family:"Bricolage Grotesque",sans-serif;font-size:18px;font-weight:600;color:#fff;line-height:1.25;margin-bottom:8px;letter-spacing:-0.005em;}',
'.dl-safety-card p{font-size:13px;color:rgba(255,255,255,.65);line-height:1.55}',

'/* ===== TALENT / IMPACT ===== */',
'.dl-talent{padding:82px 48px;overflow:hidden;background:linear-gradient(135deg,rgba(255,255,255,.73) 0%,rgba(250,247,244,.7) 50%,rgba(255,255,255,.73) 100%),#fff url(\"https://tparis7.github.io/Download-Page-Redesign/VersusWoman.png\") center/cover no-repeat}',
'.dl-talent-inner{display:grid;grid-template-columns:1.2fr 1fr;gap:60px;max-width:1240px;margin:0 auto;align-items:center;position:relative;z-index:1}',
'.dl-talent-statement{position:relative;overflow:visible}',
'.dl-quote-mark{font-family:"Bricolage Grotesque",sans-serif;font-size:180px;line-height:.6;color:var(--crimson);opacity:.35;position:absolute;top:-40px;left:-20px;pointer-events:none;z-index:0;user-select:none}',
'.dl-talent-statement h2{font-family:"Bricolage Grotesque",sans-serif;font-size:clamp(40px,5.8vw,80px);font-weight:600;line-height:1.02;color:var(--dark);letter-spacing:-0.03em;position:relative}',
'.dl-talent-statement h2 .accent{color:var(--crimson)}',
'.dl-talent-statement h2 .strike{position:relative;display:inline-block}',
'.dl-talent-statement h2 .strike::after{content:"";position:absolute;left:-4%;right:-4%;top:52%;height:6px;background:var(--crimson);border-radius:3px;transform:scaleX(0);transform-origin:left center;transition:transform .9s cubic-bezier(.2,.8,.2,1)}',
'.dl-talent-statement.in-view h2 .strike::after{transform:scaleX(1)}',
'.dl-talent-sub{margin-top:28px;font-size:16px;color:var(--light-text);max-width:480px;line-height:1.6}',
'.dl-talent-visual{display:flex;flex-direction:column;gap:16px}',
'.dl-talent-stat{background:var(--warm-gray);border-radius:var(--radius-lg);padding:24px 28px;border-left:3px solid var(--crimson);transition:all var(--transition)}',
'.dl-talent-stat:hover{transform:translateX(4px);box-shadow:0 12px 30px rgba(74,16,32,.08)}',
'.dl-talent-stat .num{font-family:"Bricolage Grotesque",sans-serif;font-size:42px;font-weight:700;line-height:1;color:var(--dark);letter-spacing:-0.02em}',
'.dl-talent-stat .num .accent{color:var(--crimson)}',
'.dl-talent-stat .label{font-size:13px;color:var(--light-text);margin-top:6px;line-height:1.5}',

'/* ===== FINAL CTA ===== */',
'/* v3.6.9: same sizes, spacing and background as the homepage .final-cta (hp2-combined.js) */',
'.dl-final-cta{position:relative;overflow:hidden;background:linear-gradient(135deg,#2e0614 0%,#4a1020 50%,#2e0614 100%);padding:44px 48px;text-align:center;color:#fff}',
'.dl-final-cta::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 60% 70% at 50% 40%,rgba(217,58,58,.15),transparent 70%);pointer-events:none}',
'.dl-final-cta-inner{max-width:900px;margin:0 auto;position:relative;z-index:1}',
'.dl-final-cta h2{font-family:"Bricolage Grotesque",sans-serif;font-size:clamp(30px,3.6vw,46px);font-weight:600;line-height:1.12;color:#fff;margin-bottom:12px;letter-spacing:-0.02em}',
'.dl-final-cta h2 .highlight{color:var(--crimson)}',
'.dl-final-cta .sub{font-size:16px;color:rgba(255,255,255,.7);max-width:540px;margin:0 auto 24px;line-height:1.6}',
'.dl-final-cta .final-cta-row{display:flex;justify-content:center;align-items:center;margin-bottom:20px}',
'.dl-final-cta .final-cta-row .store-badges{flex-direction:row;gap:14px;justify-content:center;align-items:center}',
'.dl-final-cta .store-badges a{display:block;transition:transform var(--transition)}',
'.dl-final-cta .store-badges a:hover{transform:translateY(-2px)}',
'.dl-final-cta .store-badges img{height:48px;width:auto;display:block}',
'.dl-final-cta .store-badges img:hover{transform:none}',
'.dl-final-cta .final-cta-note{font-size:14px;color:rgba(255,255,255,.55);margin-top:0;line-height:1.6}',
'.dl-final-cta .final-cta-note strong{color:#fff!important;font-weight:600}',

'/* ===== FOOTER (pixel-match to homepage hp-shared-sections.js) ===== */',
'.dl-footer{background:#0a0a0a;padding:64px 40px 32px;color:rgba(255,255,255,.5)}',
'.dl-footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:40px;max-width:1100px;margin:0 auto 40px;padding-bottom:40px;border-bottom:1px solid rgba(255,255,255,.1)}',
'.dl-footer-brand{display:flex;flex-direction:column}',
'.dl-footer-brand .p3-footer-logo{height:36px;width:auto;filter:brightness(0) invert(1);margin-bottom:12px}',
'.dl-footer-brand .dl-footer-tagline{font-size:13px;color:rgba(255,255,255,.5);line-height:1.6;margin-top:0;margin-bottom:16px}',
'.dl-footer-brand .dl-footer-contact{align-self:flex-start;font-size:13px;color:rgba(255,255,255,.6);text-decoration:none;transition:color .2s}',
'.dl-footer-brand .dl-footer-contact:hover{color:#fff}',
'.dl-footer-brand .dl-footer-location{margin-top:10px;margin-bottom:16px;font-size:12px;color:rgba(255,255,255,.4)}',
'.dl-footer-col{display:flex;flex-direction:column;gap:4px}',
'.dl-footer-col h4{font-family:"Plus Jakarta Sans",sans-serif;font-size:11px;font-weight:700;color:rgba(255,255,255,.8);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:14px}',
'.dl-footer-col a{display:block;font-size:13px;color:rgba(255,255,255,.6);padding:3px 0;transition:color .2s;text-decoration:none}',
'.dl-footer-col a:hover{color:#fff}',
'.dl-footer-bottom{max-width:1200px;margin:0 auto;padding-top:0;font-size:12px;color:rgba(255,255,255,.4);display:flex;justify-content:space-between;align-items:center}',
'.dl-footer-bottom p{margin:0;display:flex;justify-content:space-between;width:100%}',
'.dl-footer-bottom a{color:rgba(255,255,255,.4);text-decoration:underline;transition:color .2s}',
'.dl-footer-bottom a:hover{color:#fff}',

'/* ===== RESPONSIVE ===== */',
'@media(max-width:1024px){',
'  .dl-hero-inner{grid-template-columns:1fr;text-align:center;padding:120px 32px 60px}',
'  .dl-hero-text .sub{margin-left:auto;margin-right:auto}',
'  .download-row{justify-content:center}',
'  .hero-meta{justify-content:center}',
'  .dl-hero-visual{margin-top:24px}',
'  .hero-iphone{width:300px}',
'  .dl-new-grid{grid-template-columns:repeat(2,1fr)}',
'  .dl-feature-grid{grid-template-columns:repeat(2,1fr)}',
'  .dl-safety-grid{grid-template-columns:repeat(2,1fr)}',
'  .dl-talent-inner{grid-template-columns:1fr;gap:48px;text-align:center}',
'  .dl-talent-statement{text-align:center}',
'  .dl-quote-mark{position:relative;top:auto;left:auto;display:block;margin-bottom:-30px}',
'  .dl-talent-visual{flex-wrap:wrap;justify-content:center}',
'  .dl-talent-stat{flex:1 1 220px;max-width:280px}',
'  .dl-talent-sub{margin:28px auto 0}',
'}',
'/* Wide, short touch screens (an open iPhone Duo is 951 x 543 in Safari; small tablets in landscape): the hero sits side by side and the three stat cards share a row (Thomas, Nov 12 2026) */',
'@media(min-width:860px) and (max-width:1024px){',
'  .dl-hero-inner{grid-template-columns:1.1fr 1fr;text-align:left;padding:96px 32px 40px;gap:24px}',
'  .dl-hero-text h1{font-size:38px;margin-bottom:16px}',
'  .dl-hero-text .sub{margin-left:0;margin-right:0;margin-bottom:20px}',
'  .download-row{justify-content:flex-start}',
'  .hero-meta{justify-content:flex-start}',
'  .dl-hero-visual{margin-top:0}',
'  .dl-talent-visual{flex-direction:row;flex-wrap:nowrap}',
'  .dl-talent-stat{flex:1 1 0;max-width:none;text-align:left}',
'  .dl-safety-grid{grid-template-columns:repeat(3,1fr)}',
'}',
'/* 991px: Nav switches to mobile (matches hp-shared-sections.js breakpoint) */',
'@media(max-width:991px){',
'}',
'@media(max-width:768px){',
'  .dl-hero-inner{padding:110px 20px 50px;gap:24px}',
'  .dl-hero-text h1{font-size:clamp(20px, calc((100vw - 40px) / 13.1), 36px)}',
'  .dl-hero-text .sub{font-size:clamp(12.5px, calc((100vw - 40px) / 22.6), 15px)}',
'  .download-row{flex-direction:column;align-items:center;gap:16px}',
'  .store-badges{flex-direction:row;justify-content:center}',
'  .dl-get{align-items:center}',
'  .dl-hero .hero-meta{display:none}',
'  .dl-look-text>span{display:none}',
'  .dl-look-meta{display:block}',
'  .hero-iphone{width:260px}',
'  .dl-new{padding:48px 20px}',
'  .dl-new-grid{gap:12px}',
'  .dl-shot-tall{height:210px}',
'  .dl-page .dl-shot-tall .dl-phone{width:80%;top:14px}',
'  .dl-new-body{padding:14px 14px 18px}',
'  .dl-new-body h3{font-size:14px;margin-bottom:6px}',
'  .dl-new-body .dl-age{display:flex;width:max-content;margin:6px 0 0}',
'  .dl-new-body p{font-size:12px;line-height:1.5}',
'  .dl-features{padding:48px 20px}',
'  .dl-feature-grid{grid-template-columns:1fr 1fr;gap:12px}',
'  .dl-fc-vis{height:120px}',
'  .dl-fc-body{padding:14px 14px 18px}',
'  .dl-fc-body h3{font-size:14px;margin-bottom:6px;line-height:1.25}',
'  .dl-fc-body p{font-size:12px;line-height:1.5}',
'  .dl-safety{padding:56px 20px}',
'  .dl-safety-lock{width:60px;height:60px;margin-bottom:18px}',
'  .dl-safety-lock svg{width:28px;height:28px}',
'  .dl-safety-grid{grid-template-columns:1fr;gap:14px}',
'  .dl-safety-card{padding:28px 22px;text-align:center;display:flex;flex-direction:column;align-items:center}',
'  .dl-safety-card .sc-icon{margin:0 auto 16px}',
'  .dl-safety-card p{max-width:360px;margin:0 auto}',
'  .dl-talent{padding:52px 20px}',
'  .dl-talent-statement{text-align:center}',
'  .dl-quote-mark{font-size:72px;position:relative;top:auto;left:auto;display:block;margin-bottom:-14px;opacity:.15}',
'  .dl-talent-statement h2{font-size:clamp(30px,8.5vw,44px);line-height:1.05}',
'  .dl-talent-sub{font-size:14px;margin:18px auto 0;max-width:440px}',
'  .dl-talent-visual{flex-direction:column;gap:8px;align-items:center}',
'  .dl-talent-stat{flex:0 0 auto;max-width:320px;width:100%;padding:10px 14px;text-align:center;border-left:none;border-top:2px solid var(--crimson);display:flex;flex-direction:column;align-items:center}',
'  .dl-talent-stat:hover{transform:none}',
'  .dl-talent-stat .num{font-size:22px;line-height:1}',
'  .dl-talent-stat .label{font-size:11.5px;margin-top:2px;max-width:260px;line-height:1.35}',
'  .dl-final-cta{padding:36px 20px}',
'  .dl-final-cta h2{font-size:clamp(25px,6.8vw,32px)}',
'  .dl-final-cta .sub{font-size:13.5px}',
'  .dl-final-cta .final-cta-row{flex-direction:column;align-items:center;gap:16px}',
'  .dl-final-cta .final-cta-row .store-badges{flex-direction:row}',
'  .dl-final-cta .store-badges img{height:42px}',
'  .dl-footer{padding:40px 20px 24px}',
'  .dl-footer-grid{grid-template-columns:1fr 1fr;gap:24px 16px}',
'  .dl-footer-brand{grid-column:1 / -1}',
'  .dl-footer-bottom{flex-wrap:wrap;justify-content:center;text-align:center}',
'  .dl-footer-bottom p{flex-direction:column;gap:8px;align-items:center}',
'}',
'@media(max-width:480px){',
'  .dl-section-header h2{font-size:30px}',
'  .store-badges img{height:42px}',
'  .qr-card{display:none}',
'  .dl-talent-statement h2{font-size:30px}',
'  .dl-talent-stat .num{font-size:32px}',
'}',
'@media(max-width:420px){.dl-final-cta{padding-left:14px;padding-right:14px}}',
    '/* ═══ Public-site nav v2 (Sep 2026). Shared by the nine public pages; source of truth is Website Folder/site-chrome/apply-nav.py, re-run it rather than editing this block by hand. Selectors carry three classes on purpose: pages own rules like .pp-mob-overlay a:last-child (0,2,1) and .dl-page a (0,1,1) that would otherwise win. ═══ */',
    '.p3-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; display: flex; align-items: center; justify-content: space-between; gap: 0; height: auto; padding: 16px 40px; background: transparent; transition: background 0.3s, box-shadow 0.3s, backdrop-filter 0.3s; }',
    '.p3-nav.scrolled { background: rgba(26, 26, 26, 0.95) !important; -webkit-backdrop-filter: blur(20px); backdrop-filter: blur(20px) !important; box-shadow: 0 2px 20px rgba(0,0,0,0.15); }',
    '/* height on the anchor: the compiled Webflow stylesheet sets .p3-nav-logo { height: 30px } below 768px at (0,1,0). The 36px logo then overflows a 30px box and flex-centering lands it 3px low, which was the phone-width difference against the Enterprise bar. This selector is (0,2,0) and wins. */',
    '.p3-nav .p3-nav-logo { display: block; height: 36px; flex: none; margin: 0; padding: 0; text-decoration: none; z-index: 10; }',
    '.p3-nav .p3-nav-logo-img, .p3-nav .p3-nav-logo img { height: 36px; max-height: 36px; width: auto; display: block; }',
    '.p3-nav .p3-nav-links { display: flex; align-items: center; gap: 32px; margin-left: auto; }',
    '.p3-nav .p3-nav-links a, .p3-nav .p3-nav-links .p3-nav-link { margin: 0; padding: 0; background: none; font-family: "Plus Jakarta Sans", sans-serif; font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.85); text-decoration: none; white-space: nowrap; opacity: 1; transition: color 0.2s; }',
    '.p3-nav .p3-nav-links a:hover, .p3-nav .p3-nav-links a[aria-current="page"] { color: #fff; }',
    '.p3-nav .p3-nav-links .pp-home-desktop-hide { display: none !important; } /* the legacy homepage script (p3hpshared) still injects a Home link; keep it hidden until that script is unregistered */',
    '.p3-nav .p3-nav-actions { display: flex; align-items: center; gap: 10px; margin-left: 32px; flex: none; }',
    '.p3-nav .p3-nav-actions .p3-nav-btn, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn { display: inline-flex; align-items: center; justify-content: center; height: 36px; margin: 0; padding: 0 18px; border-radius: 999px; border: 1px solid transparent; font-family: "Plus Jakarta Sans", sans-serif; font-size: 13.5px; font-weight: 600; line-height: 1; letter-spacing: 0.01em; text-decoration: none; white-space: nowrap; opacity: 1; cursor: pointer; transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease; }',
    '.p3-nav .p3-nav-actions .p3-nav-btn:focus-visible, .pp-mob-overlay .p3-menu .p3-nav-btn:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }',
    '.p3-nav .p3-nav-actions .p3-nav-btn-enterprise, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-enterprise { background: #FAF8F6; border-color: #FAF8F6; color: #4A1020; }',
    '.p3-nav .p3-nav-actions .p3-nav-btn-enterprise:hover, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-enterprise:hover { background: #fff; border-color: #fff; color: #2E0614; transform: translateY(-1px); box-shadow: 0 8px 20px -6px rgba(0,0,0,0.5); }',
    '.p3-nav .p3-nav-actions .p3-nav-btn-login, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-login { background: #D93A3A; border-color: #D93A3A; color: #fff; }',
    '.p3-nav .p3-nav-actions .p3-nav-btn-login:hover, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn-login:hover { background: #C33232; border-color: #C33232; color: #fff; transform: translateY(-1px); box-shadow: 0 8px 20px -6px rgba(217,58,58,0.7); }',
    '.p3-nav .p3-nav-actions .p3-nav-btn:active, .pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn:active { transform: translateY(0); box-shadow: none; }',
    '.p3-nav .pp-mob-menu { display: none; flex-direction: column; align-items: center; justify-content: center; gap: 4px; width: 44px; height: 44px; margin: -4px -12px -4px 0; padding: 0; background: none; border: 0; color: #fff; cursor: pointer; z-index: 1001; }',
    '.p3-nav .pp-mob-menu span { display: block; width: 18px; height: 2px; margin: 0; border-radius: 2px; background: currentColor; transition: transform 0.25s ease, opacity 0.2s ease; }',
    '.p3-nav .pp-mob-menu.open span:nth-child(1) { transform: translateY(6px) rotate(45deg); }',
    '.p3-nav .pp-mob-menu.open span:nth-child(2) { opacity: 0; }',
    '.p3-nav .pp-mob-menu.open span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }',
    '/* !important on the drawer layout: the still-registered legacy homepage script (p3hpshared) injects its own .pp-mob-overlay rules AFTER this file, centered and at z-index 99, which is how the drawer came out centered and under the bar there. */',
    '.pp-mob-overlay { position: fixed !important; inset: 0 !important; z-index: 1002 !important; display: none; flex-direction: row !important; justify-content: flex-end !important; align-items: stretch !important; gap: 0 !important; padding: 0 !important; background: rgba(12, 4, 8, 0.62) !important; opacity: 1 !important; transform: none !important; transition: none !important; }',
    '.pp-mob-overlay.open { display: flex !important; }',
    '.pp-mob-overlay .p3-menu-scrim, .pp-mob-overlay a.p3-menu-scrim:last-child { position: absolute; inset: 0; display: block; margin: 0; padding: 0; background: none; }',
    '.pp-mob-overlay .p3-menu { position: relative; width: min(88vw, 340px); height: 100%; display: flex; flex-direction: column; gap: 22px; padding: 20px 20px 28px; overflow-y: auto; color: #fff; background: linear-gradient(178deg, #3a0c18 0%, #4a1020 42%, #220810 100%); box-shadow: -12px 0 40px rgba(0,0,0,0.35); animation: p3-menu-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both; }',
    '@keyframes p3-menu-in { from { transform: translateX(24px); opacity: 0; } to { transform: none; opacity: 1; } }',
    '.pp-mob-overlay .p3-menu .p3-menu-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; }',
    '.pp-mob-overlay .p3-menu .p3-menu-logo { height: 36px; width: auto; display: block; }',
    '.pp-mob-overlay .p3-menu .p3-menu-top .p3-menu-close { display: inline-flex; align-items: center; min-height: 40px; margin: 0; padding: 0 16px; border: 1px solid rgba(255,255,255,0.24); border-radius: 999px; background: none; color: #fff; font-family: "Plus Jakarta Sans", sans-serif; font-size: 13px; font-weight: 600; text-decoration: none; opacity: 1; }',
    '.pp-mob-overlay .p3-menu .p3-menu-nav { display: flex; flex-direction: column; }',
    '.pp-mob-overlay .p3-menu .p3-menu-nav a { display: flex; align-items: center; min-height: 52px; margin: 0; padding: 0; border: 0; border-bottom: 1px solid rgba(255,255,255,0.12); border-radius: 0; background: none; font-family: "Plus Jakarta Sans", sans-serif; font-size: 17px; font-weight: 500; color: rgba(255,255,255,0.9); text-decoration: none; opacity: 1; }',
    '.pp-mob-overlay .p3-menu .p3-menu-nav a:hover, .pp-mob-overlay .p3-menu .p3-menu-nav a[aria-current="page"] { color: #fff; }',
    '.pp-mob-overlay .p3-menu .p3-menu-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }',
    '.pp-mob-overlay .p3-menu .p3-menu-actions .p3-nav-btn { height: 44px; font-size: 14px; }',
    '.pp-mob-overlay .p3-menu .p3-menu-download { margin: auto 0 0; display: grid; grid-template-columns: 56px 1fr; column-gap: 14px; align-items: center; padding: 16px 18px; border: 1px solid rgba(255,255,255,0.16); border-radius: 14px; background: rgba(255,255,255,0.07); color: #fff; font-family: "Plus Jakarta Sans", sans-serif; font-size: 14px; font-weight: 500; line-height: 1.4; text-decoration: none; opacity: 1; }',
    '/* the app icon, App Store style, so people know what to look for in the store (Pulse Launch, Oct 2026). A grid rather than a float: the title can wrap, and the text column has to stay beside the icon when it does. */',
    '.pp-mob-overlay .p3-menu .p3-menu-download-icon { grid-row: 1 / span 3; display: block; width: 56px; height: 56px; max-width: none; margin: 0; border-radius: 13px; box-shadow: 0 6px 16px -4px rgba(0,0,0,0.5); }',
    '.pp-mob-overlay .p3-menu .p3-menu-download-eyebrow, .pp-mob-overlay .p3-menu .p3-menu-download-title, .pp-mob-overlay .p3-menu .p3-menu-download-cta { grid-column: 2; min-width: 0; }',
    '.pp-mob-overlay .p3-menu .p3-menu-download-eyebrow { display: block; margin-bottom: 6px; font-family: "Plus Jakarta Sans", sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.6); }',
    '.pp-mob-overlay .p3-menu .p3-menu-download-title { display: block; margin-bottom: 4px; font-family: "Bricolage Grotesque", sans-serif; font-size: 18px; font-weight: 600; letter-spacing: -0.005em; color: #fff; }',
    '.pp-mob-overlay .p3-menu .p3-menu-download-cta { display: inline-block; justify-self: start; font-family: "Plus Jakarta Sans", sans-serif; font-size: 13px; font-weight: 600; color: #ff8a8a; }',
    '@media (max-width: 991px) {',
    '  .p3-nav .pp-mob-menu { display: flex; }',
    '  .p3-nav .p3-nav-links, .p3-nav .p3-nav-actions { display: none !important; }',
    '  .p3-nav { padding: 16px !important; height: 64px !important; }',
    '  .p3-nav .p3-nav-logo-img, .p3-nav .p3-nav-logo img { max-height: 36px !important; height: 36px !important; }',
    '}'
    ].join('\n');

    var styleEl = document.createElement('style');
    styleEl.textContent = css;
    document.head.appendChild(styleEl);
  }

  /* ----------------------------------------------------------
     SVG ICONS (safety section)
  ---------------------------------------------------------- */
  var SVG_ICONS = {
    users: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    shield: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>'
  };

  /* ----------------------------------------------------------
     4. BUILD NAV (matches homepage exactly)
  ---------------------------------------------------------- */
  function buildNav() {
    // Nav v2 (Sep 2026): the shared public-site nav, same markup, styles and behaviour as the other
    // eight public pages (Website Folder/site-chrome/apply-nav.py). Returns the shape init() expects.
    var nav = el('div', { className: 'p3-nav', id: 'p3nav' });
    nav.innerHTML = '<a href="https://www.pulseofp3.org/" class="p3-nav-logo" aria-label="Pulse of Perseverance Project"><img src="https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/69b02f65f0068e9fb16f0df1_P3%20Logo.svg" alt="P3 - Pulse of Perseverance" class="p3-nav-logo-img"></a> <div class="p3-nav-links"> <a href="https://www.pulseofp3.org/for-students" class="p3-nav-link">For Students</a> <a href="https://www.pulseofp3.org/for-mentors" class="p3-nav-link">For Mentors</a> <a href="https://www.pulseofp3.org/platform" class="p3-nav-link">Platform</a> <a href="https://www.pulseofp3.org/about/about" class="p3-nav-link">About</a> </div> <div class="p3-nav-actions"> <a href="https://enterprise.pulseofp3.org/overview" class="p3-nav-btn p3-nav-btn-enterprise">Enterprise</a> <a href="https://platform.pulseofp3.org/" class="p3-nav-btn p3-nav-btn-login">Login</a> </div> <button type="button" class="pp-mob-menu" id="hamburger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>';
    var mobileMenu = el('div', { className: 'pp-mob-overlay', id: 'pp-mob-overlay' });
    mobileMenu.innerHTML = '<a class="p3-menu-scrim" href="javascript:void(0)" aria-hidden="true" tabindex="-1"></a> <div class="p3-menu" role="dialog" aria-modal="true" aria-label="Menu"> <div class="p3-menu-top"> <img src="https://cdn.prod.website-files.com/69b02f65f0068e9fb16f09f7/69b02f65f0068e9fb16f0df1_P3%20Logo.svg" alt="P3" class="p3-menu-logo"> <a class="p3-menu-close" href="javascript:void(0)" role="button">Close</a> </div> <nav class="p3-menu-nav" aria-label="Site"> <a href="https://www.pulseofp3.org/for-students">For Students</a> <a href="https://www.pulseofp3.org/for-mentors">For Mentors</a> <a href="https://www.pulseofp3.org/platform">Platform</a> <a href="https://www.pulseofp3.org/about/about">About</a> </nav> <div class="p3-menu-actions"> <a href="https://enterprise.pulseofp3.org/overview" class="p3-nav-btn p3-nav-btn-enterprise">Enterprise</a> <a href="https://platform.pulseofp3.org/" class="p3-nav-btn p3-nav-btn-login">Login</a> </div> <a class="p3-menu-download" href="https://www.pulseofp3.org/download"> <img src="data:image/jpeg;base64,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" alt="" class="p3-menu-download-icon"> <span class="p3-menu-download-eyebrow">Free on iOS and Android</span> <span class="p3-menu-download-title">Pulse Launch</span> <span class="p3-menu-download-cta">Download the app</span> </a> </div>';
    var burger = nav.querySelector('.pp-mob-menu');
    function setOpen(open) {
      burger.classList.toggle('open', open);
      mobileMenu.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }
    burger.addEventListener('click', function () { setOpen(!mobileMenu.classList.contains('open')); });
    mobileMenu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    window.addEventListener('scroll', function () { nav.classList.toggle('scrolled', window.scrollY > 40); });
    return { nav: nav, mobileMenu: mobileMenu };
  }

  /* ----------------------------------------------------------
     5. HERO SECTION
  ---------------------------------------------------------- */
  function buildHero() {
    var section = el('section', { className: 'dl-hero', id: 'download' });

    // Video BG
    var videoBg = el('div', { className: 'dl-hero-video-bg' });
    var video = el('video', { autoplay: '', muted: '', loop: '', playsinline: '' });
    video.muted = true;
    video.appendChild(el('source', { src: IMG.video, type: 'video/mp4' }));
    videoBg.appendChild(video);
    section.appendChild(videoBg);

    // Overlay
    section.appendChild(el('div', { className: 'dl-hero-overlay' }));

    // Inner
    var inner = el('div', { className: 'dl-hero-inner' });

    // Left — text
    var textCol = el('div', { className: 'dl-hero-text' });
    var h1 = el('h1');
    h1.innerHTML = 'Download the <span class="highlight">Pulse Launch</span><br>App to Get Started';
    textCol.appendChild(h1);
    textCol.appendChild(el('p', { className: 'sub' }, 'Mentors, scholarships and jobs in one free app.'));

    // Download row
    var dlRow = el('div', { className: 'download-row' });
    var qrCard = el('div', { className: 'qr-card' });
    qrCard.appendChild(img(IMG.qr, 'Scan to open Pulse Launch on the App Store'));
    qrCard.appendChild(el('div', { className: 'qr-label' }, 'Scan to Download'));
    dlRow.appendChild(qrCard);

    var badges = el('div', { className: 'store-badges' });
    var iosLink = lnk(LINKS.ios, '');
    iosLink.target = '_blank'; iosLink.rel = 'noopener';
    iosLink.appendChild(img(IMG.ios, 'Download on the App Store'));
    badges.appendChild(iosLink);
    var andLink = lnk(LINKS.android, '');
    andLink.target = '_blank'; andLink.rel = 'noopener';
    andLink.appendChild(img(IMG.android, 'Get it on Google Play'));
    badges.appendChild(andLink);
    // The app icon under the badges, App Store style, so people know what to pick in the store.
    var getCol = el('div', { className: 'dl-get' });
    getCol.appendChild(badges);
    var look = el('div', { className: 'dl-look' });
    look.appendChild(img(IMG.appIcon, ''));
    var lookText = el('span', { className: 'dl-look-text' });
    lookText.innerHTML = '<span>Look for</span><strong>Pulse Launch</strong>';
    var lookMeta = el('em', { className: 'dl-look-meta' });   // phones only: the stats line, folded in (filled below)
    lookText.appendChild(lookMeta);
    look.appendChild(lookText);
    getCol.appendChild(look);
    dlRow.appendChild(getCol);
    textCol.appendChild(dlRow);

    // Stats
    var meta = el('div', { className: 'hero-meta' });
    meta.innerHTML = '<span><strong>\u2605 4.6</strong> App Store</span><span class="dot"></span><span><strong>1,200+</strong> users connected</span>';
    textCol.appendChild(meta);
    var metaNums = meta.querySelectorAll('strong');
    if (metaNums.length > 1) lookMeta.textContent = metaNums[0].textContent + ' \u00b7 ' + metaNums[1].textContent + ' users';
    inner.appendChild(textCol);

    // Right — phones. Desktop gets the three-phone render, phones and
    // tablets the two-phone one; both are 960x1119 so the hero height holds.
    var visual = el('div', { className: 'dl-hero-visual' });
    var pic = document.createElement('picture');
    var src3 = document.createElement('source');
    src3.media = '(min-width: 1025px)'; src3.srcset = IMG.iphone3; src3.type = 'image/webp';
    pic.appendChild(src3);
    var phones = img(IMG.iphone, 'The redesigned Pulse Launch app on iPhone', 'hero-iphone');
    phones.loading = 'eager'; phones.setAttribute('fetchpriority', 'high');
    pic.appendChild(phones);
    visual.appendChild(pic);
    inner.appendChild(visual);

    section.appendChild(inner);
    return section;
  }

  /* ----------------------------------------------------------
     6. WHAT'S NEW — the redesign (Sep 2026)
  ---------------------------------------------------------- */
  // A phone in the /redesign page's device frame. Captures are cropped of
  // their status bar; the screen paints a band in the capture's own top
  // colour (--status) and draws the island. A capture whose top is a
  // gradient ships full height instead (full = true).
  function phoneShot(src, alt, status, full) {
    var ph = el('div', { className: 'dl-phone' });
    var frame = el('div', { className: 'dl-phone-frame' });
    var screen = el('div', { className: 'dl-phone-screen' + (full ? ' full' : '') });
    if (!full && status) screen.style.setProperty('--status', status);
    screen.appendChild(img(src, alt));
    frame.appendChild(screen);
    ph.appendChild(frame);
    return ph;
  }

  function buildWhatsNew() {
    var section = el('section', { className: 'dl-new', id: 'whats-new' });
    var inner = el('div', { className: 'dl-new-inner' });

    var header = el('div', { className: 'dl-section-header' });
    header.appendChild(el('span', { className: 'dl-section-tag' }, 'What\u2019s new'));
    var h2 = el('h2');
    h2.innerHTML = 'Same mission. <span>Upgraded.</span>';
    header.appendChild(h2);
    header.appendChild(el('p', null, 'Every screen rebuilt, new innovative features, and the same account you already have. Update from the App Store or Google Play.'));
    inner.appendChild(header);

    var grid = el('div', { className: 'dl-new-grid' });
    var items = [
      { img: IMG.scrConv,  status: '#bfcacd', title: 'Conversations', tag: '18 and older', desc: 'Private messages with your mentor, safety-screened before delivery.' },
      { img: IMG.scrPulse, status: '#f6f2ff', title: 'Pulse AI', tag: '18 and older', desc: 'A career coach that knows your profile and answers right now.' },
      { img: IMG.scrPath,  status: '#ced5d7', title: 'Career Pathways', desc: 'Start one of 17 career tracks, or one from your school, and climb it step by step.' },
      { img: IMG.scrDark,  status: '#140f1f', title: 'A whole new look', desc: 'Every screen rebuilt from the ground up, in light and dark.' },
    ];
    items.forEach(function(it) {
      var card = el('div', { className: 'dl-new-card' });
      var vis = el('div', { className: 'dl-shot dl-shot-tall' });
      vis.appendChild(phoneShot(it.img, it.title + ' in the Pulse Launch app', it.status));
      card.appendChild(vis);
      var body = el('div', { className: 'dl-new-body' });
      var h3 = el('h3', null, it.title);
      if (it.tag) h3.appendChild(ageBadge(it.tag));
      body.appendChild(h3);
      body.appendChild(el('p', null, it.desc));
      card.appendChild(body);
      grid.appendChild(card);
    });
    inner.appendChild(grid);
    section.appendChild(inner);
    return section;
  }

  /* ----------------------------------------------------------
     7. FEATURES SECTION
  ---------------------------------------------------------- */
  function buildFeatures() {
    var section = el('section', { className: 'dl-features' });
    var inner = el('div', { className: 'dl-features-inner' });

    var header = el('div', { className: 'dl-section-header' });
    header.appendChild(el('span', { className: 'dl-section-tag' }, 'Inside the app'));
    var h2 = el('h2');
    h2.innerHTML = 'Built for <span>ambitious</span> students.';
    header.appendChild(h2);
    header.appendChild(el('p', null, 'Six tools designed to turn curiosity into career momentum.'));
    inner.appendChild(header);

    var grid = el('div', { className: 'dl-feature-grid' });
    var cards = [
      { img: IMG.feat1, alt: 'AI Smart Match', title: 'AI Smart Match', desc: 'AI-powered matching pairs students with the right industry mentor in seconds, across any field.' },
      { img: IMG.feat2, alt: 'The Milestones climb in the Pulse Launch app', title: 'Milestone Tracking', desc: 'Students check off achievements, from first campus visit to first job, building longitudinal data.' },
      { img: IMG.feat3, alt: 'Career Opportunities', cls: 'raise', title: 'Career Opportunities', desc: 'A full marketplace of internships, jobs, college-readiness resources, and diverse career pathways.' },
      { img: IMG.feat4, alt: 'Monthly Scholarships', title: 'Monthly Scholarships', desc: "Reducing financial barriers with P3\u2019s own monthly scholarship plus hundreds of curated awards." },
      { img: IMG.feat5, alt: 'Mentor Community', title: 'Mentor Community', desc: 'Browse mentors across every industry, follow the ones you connect with, and request a match.' },
      { img: IMG.feat6, alt: 'Video Responses', title: 'Video Responses', desc: 'Ask a text question any time. Mentors answer in video, so one answer helps many students.' },
    ];
    cards.forEach(function(c) {
      var card = el('div', { className: 'dl-feature-card' });
      var vis = el('div', { className: 'dl-fc-vis' });
      vis.appendChild(img(c.img, c.alt, c.cls));
      card.appendChild(vis);
      var body = el('div', { className: 'dl-fc-body' });
      var h3 = el('h3', null, c.title);
      if (c.tag) h3.appendChild(ageBadge(c.tag));
      body.appendChild(h3);
      body.appendChild(el('p', null, c.desc));
      card.appendChild(body);
      grid.appendChild(card);
    });
    inner.appendChild(grid);
    section.appendChild(inner);
    return section;
  }

  /* ----------------------------------------------------------
     8. SAFETY SECTION (no section tag — matches prototype)
  ---------------------------------------------------------- */
  function buildSafety() {
    var section = el('section', { className: 'dl-safety' });
    var inner = el('div', { className: 'dl-safety-inner' });

    var header = el('div', { className: 'dl-section-header' });
    // Lock icon
    var lockIcon = el('div', { className: 'dl-safety-lock' });
    lockIcon.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';
    header.appendChild(lockIcon);
    header.appendChild(el('h2', null, 'Built with student safety at the core.'));
    header.appendChild(el('p', null, 'Every layer of the P3 platform is designed to keep students protected \u2014 from mentor onboarding to the messages they see in-app.'));
    inner.appendChild(header);

    var grid = el('div', { className: 'dl-safety-grid' });
    var items = [
      { icon: 'users', title: 'Vetted Mentors', desc: 'Every mentor is personally invited or sourced from trusted partner organizations \u2014 then onboarded with P3 workshops.' },
      { icon: 'check', title: 'Manual Approval', desc: 'Every mentor account is manually reviewed and approved by P3 before they can be matched with any mentee.' },
      { icon: 'shield', title: 'Safe by Design', desc: 'Messaging and AI are 18+, and AI asks permission first. Every message is safety-screened before delivery. Mentors never see personal info.' },
    ];
    items.forEach(function(item) {
      var card = el('div', { className: 'dl-safety-card' });
      var iconWrap = el('div', { className: 'sc-icon' });
      iconWrap.innerHTML = SVG_ICONS[item.icon];
      card.appendChild(iconWrap);
      card.appendChild(el('h3', null, item.title));
      card.appendChild(el('p', null, item.desc));
      grid.appendChild(card);
    });
    inner.appendChild(grid);
    section.appendChild(inner);
    return section;
  }

  /* ----------------------------------------------------------
     9. TALENT / IMPACT SECTION
  ---------------------------------------------------------- */
  function buildTalent() {
    var section = el('section', { className: 'dl-talent' });
    var inner = el('div', { className: 'dl-talent-inner' });

    // Left — statement
    var statement = el('div', { className: 'dl-talent-statement' });

    // Watermark quote mark — real DOM element (matches prototype exactly)
    statement.appendChild(el('div', { className: 'dl-quote-mark' }, '\u201C'));

    var h2 = el('h2');
    h2.innerHTML = '\n        Talent is <span class="accent">universal.</span><br>\n        <span class="strike">Access</span> <span class="accent">is not.</span>\n      ';
    statement.appendChild(h2);
    statement.appendChild(el('p', { className: 'dl-talent-sub' }, 'P3 exists to close that gap \u2014 one mentor, one scholarship, one career pathway at a time. Every student, regardless of zip code, deserves a mentor who can open the right door.'));
    inner.appendChild(statement);

    // Right — stats with accent-colored symbols
    var visual = el('div', { className: 'dl-talent-visual' });
    var stats = [
      { num: '30', symbol: '%', label: 'of students today can access a mentor' },
      { num: '85', symbol: '%', label: 'of jobs are filled through professional networks' },
      { num: '5', symbol: '\u00D7', label: 'more likely to succeed with a mentor in their corner' },
    ];
    stats.forEach(function(s) {
      var card = el('div', { className: 'dl-talent-stat' });
      var numEl = el('div', { className: 'num' });
      numEl.innerHTML = s.num + '<span class="accent">' + s.symbol + '</span>';
      card.appendChild(numEl);
      card.appendChild(el('div', { className: 'label' }, s.label));
      visual.appendChild(card);
    });
    inner.appendChild(visual);
    section.appendChild(inner);

    // IntersectionObserver for strike-through animation
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            statement.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      observer.observe(statement);
    } else {
      statement.classList.add('in-view');
    }

    return section;
  }

  /* ----------------------------------------------------------
     10. FINAL CTA
  ---------------------------------------------------------- */
  function buildFinalCTA() {
    var section = el('section', { className: 'dl-final-cta' });
    var inner = el('div', { className: 'dl-final-cta-inner' });

    var h2 = el('h2');
    h2.innerHTML = 'Your next chapter starts <span class="highlight">here.</span>';
    inner.appendChild(h2);
    inner.appendChild(el('p', { className: 'sub' }, 'Mentors, scholarships and jobs in one free app.'));

    var row = el('div', { className: 'final-cta-row' });
    var qr = el('div', { className: 'qr-card' });
    qr.appendChild(img(IMG.qr, 'Scan to open Pulse Launch on the App Store'));
    qr.appendChild(el('div', { className: 'qr-label' }, 'Scan to Download'));
    row.appendChild(qr);

    var badges = el('div', { className: 'store-badges' });
    var iosLink = lnk(LINKS.ios, '');
    iosLink.target = '_blank'; iosLink.rel = 'noopener';
    iosLink.appendChild(img(IMG.ios, 'Download on the App Store'));
    badges.appendChild(iosLink);
    var andLink = lnk(LINKS.android, '');
    andLink.target = '_blank'; andLink.rel = 'noopener';
    andLink.appendChild(img(IMG.android, 'Get it on Google Play'));
    badges.appendChild(andLink);
    row.appendChild(badges);
    inner.appendChild(row);

    var note = el('div', { className: 'final-cta-note' });
    note.innerHTML = '<strong>Free forever.</strong> No ads. No catch. Just opportunity.';
    inner.appendChild(note);

    section.appendChild(inner);
    return section;
  }

  /* ----------------------------------------------------------
     11. FOOTER
  ---------------------------------------------------------- */
  function buildFooter() {
    var footer = el('footer', { className: 'dl-footer' });
    var grid = el('div', { className: 'dl-footer-grid' });

    // Brand column — logo with brightness filter (matches homepage exactly)
    var brand = el('div', { className: 'dl-footer-brand' });
    var fLogo = img(IMG.logoW, 'Pulse of Perseverance Project', 'p3-footer-logo');
    brand.appendChild(fLogo);
    brand.appendChild(el('p', { className: 'dl-footer-tagline' }, 'Unlocking life-changing opportunities for young visionaries. Free on iOS & Android.'));
    brand.appendChild(el('p', { className: 'dl-footer-location' }, 'Chicago, IL \u00B7 Founded 2018'));
    brand.appendChild(el('a', { className: 'dl-footer-contact', href: 'https://www.pulseofp3.org/about/contact' }, 'Contact Us'));
    grid.appendChild(brand);

    // Platform column
    var col1 = el('div', { className: 'dl-footer-col' });
    col1.appendChild(el('h4', null, 'Platform'));
    col1.appendChild(lnk(LINKS.students, '', 'For Students'));
    col1.appendChild(lnk(LINKS.mentors, '', 'For Mentors'));
    col1.appendChild(lnk(LINKS.partner, '', 'For Institutions'));
    col1.appendChild(lnk(LINKS.scholars, '', 'Scholarships'));
    grid.appendChild(col1);

    // About column
    var col2 = el('div', { className: 'dl-footer-col' });
    col2.appendChild(el('h4', null, 'About'));
    col2.appendChild(lnk(LINKS.about, '', 'Our Story'));
    col2.appendChild(lnk(LINKS.team, '', 'Team'));
    var annual = lnk(LINKS.annual, '', 'Annual Report'); annual.target = '_blank'; annual.rel = 'noopener';
    col2.appendChild(annual);
    col2.appendChild(lnk(LINKS.press, '', 'Press'));
    grid.appendChild(col2);

    // Connect column
    var col3 = el('div', { className: 'dl-footer-col' });
    col3.appendChild(el('h4', null, 'Connect'));
    var igLink = lnk(LINKS.ig, '', 'Instagram');
    igLink.target = '_blank'; igLink.rel = 'noopener'; col3.appendChild(igLink);
    var liLink = lnk(LINKS.li, '', 'LinkedIn');
    liLink.target = '_blank'; liLink.rel = 'noopener'; col3.appendChild(liLink);
    var ytLink = lnk(LINKS.yt, '', 'YouTube');
    ytLink.target = '_blank'; ytLink.rel = 'noopener'; col3.appendChild(ytLink);
    col3.appendChild(lnk(LINKS.donate, '', 'Donate'));
    grid.appendChild(col3);

    footer.appendChild(grid);

    // Bottom bar — single <p> with text + link (matches homepage exactly)
    var bottom = el('div', { className: 'dl-footer-bottom' });
    var bottomP = el('p');
    bottomP.appendChild(document.createTextNode('\u00A9 2026 Pulse of Perseverance Project. All rights reserved. '));
    bottomP.appendChild(lnk(LINKS.terms, '', 'Terms & Policies'));
    bottom.appendChild(bottomP);
    footer.appendChild(bottom);

    return footer;
  }

  /* ----------------------------------------------------------
     12. INIT — HIDE WEBFLOW NATIVE & MOUNT
  ---------------------------------------------------------- */
  function init() {
    loadFonts();
    injectCSS();

    // Aggressively hide ALL Webflow native nav/footer elements
    var hideCSS = document.createElement('style');
    hideCSS.textContent = '.w-nav,.navbar,.footer-v2,.w--nav-menu,[data-wf-page]>.navbar,[data-wf-page]>footer,.w-nav-overlay{display:none!important;visibility:hidden!important;height:0!important;overflow:hidden!important}';
    document.head.appendChild(hideCSS);

    document.querySelectorAll('.w-nav, .navbar, .footer-v2, .w--nav-menu, .w-nav-overlay').forEach(function(e) {
      e.style.display = 'none';
      e.style.visibility = 'hidden';
    });

    // Create wrapper
    var wrapper = el('div', { className: 'dl-page' });

    var navResult = buildNav();
    wrapper.appendChild(navResult.nav);
    wrapper.appendChild(navResult.mobileMenu);
    wrapper.appendChild(buildHero());
    wrapper.appendChild(buildWhatsNew());
    wrapper.appendChild(buildFeatures());
    wrapper.appendChild(buildSafety());
    wrapper.appendChild(buildTalent());
    wrapper.appendChild(buildFinalCTA());
    wrapper.appendChild(buildFooter());

    // Mount to body
    document.body.prepend(wrapper);

    // No analytics calls here. Webflow's Google tag already sends this page's page_view, and GA4 turns
    // every App Store and Google Play link click on the site into app_download_click /
    // app_download_click_android (rules under Admin > Events > Create event, fed by the tag's own outbound
    // click tracking). Sending them from this file as well counted each /download visit and each store
    // click twice (Sep 2026).
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

/* p3-rail:start */
/* p3-rail v1.3 (Nov 12 2026). Source: Website Folder/site-chrome/rail.js, applied by apply-rail.py.
   Safari paints its own chrome in the page's body background colour: the side rail on a folded
   iPhone Duo, the bars on other iPhones, the overscroll area. The body was white, so a maroon
   hero looked cut off beside a white rail. This keeps the body colour in step with the sections
   at the right edge of the view, so the rail continues the page. Touch devices only. Nothing the
   visitor sees inside the page changes: body children that relied on the white body get it
   as their own background first.
   v1.1: the colour BLENDS between two sections as their boundary crosses the middle half of the
   view (it used to flip at the midpoint), and the first colour fades in as soon as the hero
   lands. Measured on the Duo: Safari's rail follows per-frame changes and CSS transitions in
   step with the page.
   v1.2: understands a preset first-paint colour (see sync).
   v1.3: forces a 1px repaint with each colour change so Safari applies it at once (see sync). */
(function () {
  if (window.__p3Rail) return;
  window.__p3Rail = 1;
  if (!window.matchMedia || !window.matchMedia('(pointer: coarse)').matches) return;
  if (!document.elementsFromPoint) return;
  var MEDIA = [50, 18, 28, 1]; // behind a full-bleed photo or video: the heroes' dark maroon
  var FADE = 'background-color .35s ease';
  var orig = null, last = '', queued = false, scrolled = false, canFade = null, ping = null;
  var cache = typeof WeakMap === 'function' ? new WeakMap() : null;

  function parse(c) {
    var m = /rgba?\(([^)]+)\)/.exec(c || '');
    if (!m) return null;
    var p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);
    if (p.length < 3 || isNaN(p[0])) return null;
    return [p[0], p[1], p[2], p.length > 3 && !isNaN(p[3]) ? p[3] : 1];
  }
  function gradient(layer) {
    var stops = layer.match(/rgba?\([^)]+\)/g);
    if (!stops) return null;
    var r = 0, g = 0, b = 0, a = 0, n = 0;
    for (var i = 0; i < stops.length; i++) {
      var c = parse(stops[i]);
      if (!c) continue;
      r += c[0] * c[3]; g += c[1] * c[3]; b += c[2] * c[3]; a += c[3]; n++;
    }
    if (!n || a === 0) return null;
    return [r / a, g / a, b / a, a / n];
  }
  // background-image is a comma list of layers, top first; split it outside parentheses.
  function split(img) {
    var out = [], depth = 0, start = 0;
    for (var i = 0; i < img.length; i++) {
      var ch = img.charAt(i);
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (ch === ',' && depth === 0) { out.push(img.slice(start, i)); start = i + 1; }
    }
    out.push(img.slice(start));
    return out;
  }
  // One element's paint, top first. MEDIA marks a full-bleed photo or video.
  function layersOf(el, vw) {
    if (cache) { var hit = cache.get(el); if (hit) return hit; }
    var cs = getComputedStyle(el), out = [];
    if (cs.visibility !== 'hidden' && parseFloat(cs.opacity) >= 0.05) {
      var wide = el.getBoundingClientRect().width >= vw * 0.9;
      var tag = el.tagName;
      if (tag === 'IMG' || tag === 'VIDEO' || tag === 'CANVAS' || tag === 'PICTURE') {
        if (wide) out.push(MEDIA);
      } else {
        var img = cs.backgroundImage || 'none';
        if (img !== 'none') {
          var parts = split(img);
          for (var i = 0; i < parts.length; i++) {
            if (parts[i].indexOf('gradient') !== -1) { var gr = gradient(parts[i]); if (gr) out.push(gr); }
            else if (parts[i].indexOf('url(') !== -1 && wide) out.push(MEDIA);
          }
        }
        var bg = parse(cs.backgroundColor);
        if (bg && bg[3] > 0.02) out.push(bg);
      }
    }
    if (cache) cache.set(el, out);
    return out;
  }
  // The colour at the right edge of the view, y px down.
  function colourAt(y, vw) {
    var stack = document.elementsFromPoint(vw - 3, Math.round(y));
    var layers = [], base = [orig[0], orig[1], orig[2]], done = false;
    for (var i = 0; i < stack.length && !done; i++) {
      var el = stack[i];
      if (el === document.body || el === document.documentElement) break;
      var ls = layersOf(el, vw);
      for (var j = 0; j < ls.length; j++) {
        if (ls[j] === MEDIA) {
          // A photo under a mostly opaque wash reads as the wash; otherwise as the heroes' maroon.
          var cov = 0, acc = [0, 0, 0];
          for (var m = layers.length - 1; m >= 0; m--) {
            var t = layers[m], ta = Math.min(1, t[3]);
            acc = [t[0] * ta + acc[0] * (1 - ta), t[1] * ta + acc[1] * (1 - ta), t[2] * ta + acc[2] * (1 - ta)];
            cov = ta + cov * (1 - ta);
          }
          base = cov >= 0.6 ? [acc[0] / cov, acc[1] / cov, acc[2] / cov] : [MEDIA[0], MEDIA[1], MEDIA[2]];
          done = true; break;
        }
        layers.push(ls[j]);
        if (ls[j][3] >= 0.98) { done = true; break; }
      }
    }
    var c = base;
    for (var k = layers.length - 1; k >= 0; k--) {
      var l = layers[k], a = Math.min(1, l[3]);
      c = [l[0] * a + c[0] * (1 - a), l[1] * a + c[1] * (1 - a), l[2] * a + c[2] * (1 - a)];
    }
    return c;
  }
  function near(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 9; }
  // Blend the section above with the section below while their boundary crosses the middle half.
  function sample() {
    var vw = window.innerWidth, vh = window.innerHeight;
    var y1 = vh * 0.25, y2 = vh * 0.75;
    var c1 = colourAt(y1, vw), c2 = colourAt(y2, vw), c = c1;
    if (!near(c1, c2)) {
      var lo = y1, hi = y2;
      for (var i = 0; i < 6; i++) {
        var mid = (lo + hi) / 2;
        if (near(colourAt(mid, vw), c1)) lo = mid; else hi = mid;
      }
      var t = (y2 - (lo + hi) / 2) / (y2 - y1);
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      t = t * t * (3 - 2 * t);
      c = [c1[0] + (c2[0] - c1[0]) * t, c1[1] + (c2[1] - c1[1]) * t, c1[2] + (c2[2] - c1[2]) * t];
    }
    return 'rgb(' + Math.round(c[0]) + ', ' + Math.round(c[1]) + ', ' + Math.round(c[2]) + ')';
  }
  // Body children that showed the body's own colour keep it once the body starts changing.
  function guard() {
    var kids = document.body.children, fill = 'rgb(' + orig[0] + ', ' + orig[1] + ', ' + orig[2] + ')';
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (el.__p3RailSeen) continue;
      var tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'NOSCRIPT') continue;
      var cs = getComputedStyle(el);
      if (cs.display === 'none') continue;
      el.__p3RailSeen = 1;
      if (cs.position === 'fixed' || cs.position === 'absolute' || cs.position === 'sticky') continue;
      var bg = parse(cs.backgroundColor);
      if ((!bg || bg[3] < 0.02) && (cs.backgroundImage || 'none') === 'none') el.style.backgroundColor = fill;
    }
  }
  function sync() {
    var byScroll = scrolled;
    queued = false; scrolled = false;
    var body = document.body;
    if (!body) return;
    if (!orig) {
      var bcs = getComputedStyle(body), o = parse(bcs.backgroundColor);
      // v1.2: a page may preset the body colour for its first paint, before this file arrives
      // (<style id="p3-rail-initial"> in the page's Webflow head code). The body's computed colour
      // is then the hero's, not the page's base, so the base stays the white every page had.
      var preset = document.getElementById('p3-rail-initial');
      orig = !preset && o && o[3] > 0.5 ? [Math.round(o[0]), Math.round(o[1]), Math.round(o[2])] : [255, 255, 255];
      // Fade only if the page has no transition of its own on the body.
      canFade = !/[1-9]/.test(bcs.transitionDuration || '0s');
    }
    guard();
    var c = sample();
    if (c === last) return;
    last = c;
    // Scrolling drives the colour frame by frame; anything else (load, late content, rotation) fades.
    if (canFade) body.style.transition = byScroll ? 'none' : FADE;
    body.style.backgroundColor = c;
    // v1.3: Safari only picks the new body colour up with the page's next paint. With nothing else
    // repainting, the rail trailed the scroll by 0.1-0.3s in uneven steps (measured on the Duo from
    // a screen recording). Recolouring a 1px, near-transparent fixed element forces that paint, and
    // the rail then follows within a frame or two.
    if (!ping) {
      ping = document.createElement('div');
      ping.setAttribute('aria-hidden', 'true');
      ping.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:1px;opacity:.02;pointer-events:none;z-index:2147483000';
      // On <html>, not <body>: the bundles hide every body child that is not their own root.
      document.documentElement.appendChild(ping);
    }
    ping.style.backgroundColor = c;
  }
  function queue(e) {
    if (e && e.type === 'scroll') scrolled = true;
    if (!queued) { queued = true; (window.requestAnimationFrame || setTimeout)(sync); }
  }
  function reset() { if (cache) cache = new WeakMap(); queue(); }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', reset);
  window.addEventListener('load', reset);
  document.addEventListener('DOMContentLoaded', queue);
  [0, 300, 900, 2000, 4000].forEach(function (t) { setTimeout(reset, t); });
  // The hero is injected a moment after this runs: pick its colour up the frame it lands.
  if (window.MutationObserver) {
    var start = function () {
      if (!document.body) return;
      var mo = new MutationObserver(reset);
      mo.observe(document.body, { childList: true, subtree: true });
      mo.observe(document.body, { attributes: true, attributeFilter: ['class'] }); // the bundles reveal the page by a body class
      setTimeout(function () { mo.disconnect(); }, 8000);
    };
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  }
  queue();
})();
/* p3-navwide v1 (Nov 12 2026). Source: Website Folder/site-chrome/navwide.js, applied with rail.js
   by apply-rail.py. The full navigation (logo, four links, Enterprise and Login) needs 780px, but
   every page switched to the menu button at 991px. An open iPhone Duo is 951px wide in Safari, so
   it got the phone menu on a tablet-wide screen. From 860 to 991px the full bar now shows. The
   selectors out-rank the nav spec's and the pages' own 991px rules, whatever order the styles load in. */
(function () {
  if (window.__p3NavWide) return;
  window.__p3NavWide = 1;
  var css = '@media (min-width: 860px) and (max-width: 991px) {' +
    'html body .p3-nav .p3-nav-links, html body .p3-nav .p3-nav-actions { display: flex !important; }' +
    'html body .p3-nav .pp-mob-menu { display: none !important; }' +
    'html body .p3-nav { padding: 16px 32px !important; height: auto !important; }' +
    '}';
  var st = document.createElement('style');
  st.id = 'p3-nav-wide';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
/* p3-phone v1 (Nov 29 2026). Source: Website Folder/site-chrome/phone.js, applied with rail.js, navwide.js and
   seasonal-strip/strip.js by apply-rail.py (inside the p3-rail block of the nine public-page bundles).
   Phones and small tablets: a page's pair of call-to-action buttons sits side by side instead of stacked
   (Thomas, Nov 29 2026: "most pages ... except for the home page"). Each pair is named by its page's own row
   class, so the homepage (not listed) keeps its stacked buttons. The rules carry !important because the pages
   stack these rows with their own, sometimes id-scoped, rules; nothing outside these rows is touched.
   Labels never wrap: the buttons share the row equally while their labels fit, and a longer label takes the
   room it needs. */
(function () {
  if (window.__p3Phone) return;
  window.__p3Phone = 1;
  var ROWS = [
    '.fm-hero-buttons',          // /for-students, /for-mentors: hero
    '#ab-root .ab-hero-buttons', // /about: hero
    '#ab-root .cta-buttons',     // /about: closing call to action
    '.sch-hero-buttons',         // /scholarships: hero
    '.wa-hero-cta-row',          // /platform: hero
    '#dn-root .dn-hero-actions'  // /donate: hero
  ];
  var row = ROWS.map(function (r) { return 'html body ' + r; }).join(', ');
  var btn = ROWS.map(function (r) { return 'html body ' + r + ' > a, html body ' + r + ' > button'; }).join(', ');
  var css = '@media (max-width: 768px) {' +
    row + ' { display: flex !important; flex-direction: row !important; flex-wrap: nowrap !important; align-items: stretch !important; justify-content: center !important; gap: 10px !important; width: 100% !important; max-width: 440px !important; margin-left: auto !important; margin-right: auto !important; }' +
    btn + ' { flex: 1 1 0 !important; min-width: max-content !important; width: auto !important; margin: 0 !important; padding-left: 14px !important; padding-right: 14px !important; font-size: clamp(12.5px, 3.6vw, 14px) !important; white-space: nowrap !important; justify-content: center !important; text-align: center !important; }' +
    '}';
  var st = document.createElement('style');
  st.id = 'p3-phone';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();
/* p3-season v3 (Nov 29 2026). Source: Website Folder/site-chrome/seasonal-strip/strip.js, applied with rail.js
   and navwide.js by ../apply-rail.py (inside the p3-rail block of the nine public-page bundles).
   A seasonal band above the page: at both ends, small ridges and Christmas trees that shrink toward the middle,
   and holiday lights that climb off the top edge before the message, so the middle holds only the words, one line of copy with a link. It bleeds into the page: snow and icicles hang off its
   left and right ends, and flakes fall from it over the top of the page and fade out. Snow and lights are
   still for visitors who turn motion off. The fixed .p3-nav rides just below it and returns to the top once
   the strip has scrolled away. The X hides it for the rest of the browser tab (reloads included); a new tab
   shows it again (Thomas, Nov 29: keep it that way).
   Shows by Chicago date (PLAN at the bottom): Giving Tuesday through Dec 1, holidays Dec 2 to Dec 31, then
   nothing. ?p3season=gt|holiday|mentor|off forces a phase for checking.
   P3Season.mount({ look, phase, force }) draws it on demand (the mock-up scripts use this). */
(function () {
  if (window.P3Season) return;
  var MSG = {
    gt: { k: "This Giving Tuesday,", t: "unlock opportunity for a young visionary.", cta: "Give today", href: "https://www.pulseofp3.org/donate", m: ["Giving Tuesday:", "unlock opportunity"] },
    holiday: { k: "Happy holidays from P3.", t: "Unlock opportunity for a young visionary.", cta: "Give by Dec 31", href: "https://www.pulseofp3.org/donate", m: ["Happy holidays from P3.", "Give by Dec 31"] },
    mentor: { k: "January is National Mentoring Month.", t: "Share what you know with a student.", cta: "Become a mentor", href: "https://www.pulseofp3.org/for-mentors", m: ["National Mentoring Month:", "become a mentor"] }
  };
  var LOOK = {
    night: { bg: "linear-gradient(90deg,#0f1029 0%,#221636 50%,#0f1029 100%)", ink: "rgba(255,255,255,.88)", k: "#F5C56B", cta: "#fff", far: "#4c5486", near: "#7c2238", nearS: "#4a1424", snow: "#f6f5fd", pine: "#1f5a48", pine2: "#143c30", flake: "#fff", x: "rgba(255,255,255,.7)", line: "rgba(255,255,255,.08)" },
    snow: { bg: "linear-gradient(90deg,#fbf3ee 0%,#fdf8f5 50%,#f4eef3 100%)", ink: "#5E4A4F", k: "#B82E2E", cta: "#2B0A14", far: "#e6d3dc", near: "#93374b", nearS: "#5f1b2c", snow: "#ffffff", pine: "#1f5a48", pine2: "#143c30", flake: "#e0c9d3", x: "rgba(43,10,20,.55)", line: "rgba(43,10,20,.08)" }
  };
  function rng(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  // Ridges at BOTH ends, like the icicles: tallest at the edge, shrinking to nothing `reach` px in, so the middle
  // stays clear for the message (Thomas, Nov 29: "natural ridges on both ends, and keep the Christmas trees").
  // Two ranges (far, near), the near one with its shaded side and snow on the taller peaks; a decorated tree
  // and a few pines on each side. Drawn for the strip's width; `reach` comes from the room beside the message.
  function ridges(W, reach, L) {
    if (reach < 60) return "";
    var r = rng(31), out = "", defs = "";
    function hAt(d, k) { return k * Math.pow(Math.max(0, 1 - d / reach), 1.15); }
    function sky(k, s0, s1, off) {
      var pts = [[-12, hAt(0, k) * 0.9, false]], d = off, peak = true;
      while (d < reach) { pts.push([d, hAt(d, k) * (peak ? 0.86 + r() * 0.22 : 0.42 + r() * 0.18), peak]); d += s0 + r() * (s1 - s0); peak = !peak; }
      pts.push([reach + 12, 0, false]);
      return pts;
    }
    function pine(x, h, col) {
      var w = h * 0.56, f = function (n) { return n.toFixed(1); };
      return '<path d="M' + f(x - w / 2) + ',44 L' + f(x) + ',' + f(44 - h * 0.66) + ' L' + f(x + w / 2) + ',44 Z M' + f(x - w * 0.36) + ',' + f(44 - h * 0.4) + ' L' + f(x) + ',' + f(44 - h) + ' L' + f(x + w * 0.36) + ',' + f(44 - h * 0.4) + ' Z" fill="' + col + '"/>' +
        '<path d="M' + f(x) + ',' + f(44 - h) + ' L' + f(x + w * 0.17) + ',' + f(44 - h * 0.76) + ' L' + f(x + w * 0.05) + ',' + f(44 - h * 0.8) + ' L' + f(x - w * 0.04) + ',' + f(44 - h * 0.72) + ' L' + f(x - w * 0.17) + ',' + f(44 - h * 0.78) + ' Z" fill="' + L.snow + '"/>';
    }
    function dressed(x) {
      return '<g transform="translate(' + (x - 45).toFixed(1) + ',4.400) scale(.9)"><path d="M48,44 L48,40 L39,40 L45.500,32 L41,32 L46.500,24.500 L43.500,24.500 L50,14 L56.500,24.500 L53.500,24.500 L59,32 L54.500,32 L61,40 L52,40 L52,44 Z" fill="' + L.pine + '"/>' +
        '<path d="M50,14 L53,19 L51,18.300 L50,20 L48.600,18.600 L47,19.200 Z" fill="' + L.snow + '"/>' +
        '<path d="M44.500,27 Q50,31 56,26.500 M42.500,35 Q50,39.500 58.500,34" fill="none" stroke="#F5C56B" stroke-width=".7" opacity=".8"/>' +
        '<circle cx="46" cy="28.300" r="1.300" fill="#FF4F45"/><circle cx="50.500" cy="29.200" r="1.300" fill="#fff"/><circle cx="54.500" cy="27.600" r="1.300" fill="#FFE08A"/><circle cx="44.500" cy="36.300" r="1.300" fill="#FFE08A"/><circle cx="49" cy="37.600" r="1.300" fill="#4FD08A"/><circle cx="53.500" cy="37.200" r="1.300" fill="#FF4F45"/><circle cx="57" cy="35.400" r="1.300" fill="#fff"/>' +
        '<circle cx="50" cy="12.500" r="6" fill="#FFE08A" opacity=".22"/><path d="M50,8.500 L51.100,11.200 L54,11.400 L51.800,13.300 L52.500,16.100 L50,14.600 L47.500,16.100 L48.200,13.300 L46,11.400 L48.900,11.200 Z" fill="#F5C56B"/></g>';
    }
    // trees per side, as [distance from the edge, height] ("x" = the decorated tree, placed between two bulbs where
    // the lights have climbed above its star). The right side keeps 10-40px from the edge clear: the close button.
    var TREES = { "1": [[8, 20], [24, 14], [52, 12], [110, "x"], [140, 9], [164, 7]], "-1": [[5, 13], [48, 14], [64, 11], [110, "x"], [140, 9], [166, 7]] };
    [1, -1].forEach(function (sg) {
      var X = function (d) { return sg > 0 ? d : W - d; }, f = function (n) { return n.toFixed(1); };
      var shape = function (pts) { return "M" + f(X(-12)) + ",44 " + pts.map(function (p) { return "L" + f(X(p[0])) + "," + f(44 - p[1]); }).join(" ") + " Z"; };
      var far = sky(30, 26, 40, 14), near = sky(24, 20, 32, 4), id = "p3s-n" + (sg > 0 ? "l" : "r"), idf = id + "f";
      defs += '<clipPath id="' + id + '"><path d="' + shape(near) + '"/></clipPath><clipPath id="' + idf + '"><path d="' + shape(far) + '"/></clipPath>';
      var cap = function (P, h, k) { var c = 3 + h * 0.2 * k, w = 2.5 + h * 0.22 * k; return "M" + f(P[0]) + "," + f(P[1] - 0.5) + " L" + f(P[0] + w) + "," + f(P[1] + c * 0.85) + " L" + f(P[0] + w * 0.45) + "," + f(P[1] + c * 0.6) + " L" + f(P[0] + w * 0.1) + "," + f(P[1] + c) + " L" + f(P[0] - w * 0.35) + "," + f(P[1] + c * 0.55) + " L" + f(P[0] - w * 0.8) + "," + f(P[1] + c * 0.85) + " Z "; };
      var fc = "";
      far.forEach(function (p) { if (p[2] && p[1] >= 18) fc += cap([X(p[0]), 44 - p[1]], p[1], 0.9); });
      out += '<path d="' + shape(far) + '" fill="' + L.far + '"/><path d="' + fc + '" fill="' + L.snow + '" opacity=".8" clip-path="url(#' + idf + ')"/>';
      var sh = "", sn = "";
      near.forEach(function (p, i) {
        if (!p[2]) return;
        var q = near[i + (sg > 0 ? 1 : -1)]; if (!q) return;          // the neighbour on the right: the side away from the sun
        var P = [X(p[0]), 44 - p[1]], Q = [X(q[0]), 44 - q[1]];
        sh += "M" + f(P[0]) + "," + f(P[1]) + " L" + f(Q[0]) + "," + f(Q[1]) + " L" + f(Q[0]) + ",44 L" + f(P[0] + (Q[0] - P[0]) * 0.3) + ",44 Z ";
        if (p[1] >= 13) sn += cap(P, p[1], 1);
      });
      out += '<path d="' + shape(near) + '" fill="' + L.near + '"/><g clip-path="url(#' + id + ')"><path d="' + sh + '" fill="' + L.nearS + '"/><path d="' + sn + '" fill="' + L.snow + '"/></g>';
      TREES[String(sg)].forEach(function (t, i) {
        if (t[0] > reach - 14) return;
        out += t[1] === "x" ? dressed(X(t[0])) : pine(X(t[0]), t[1] * (0.75 + 0.25 * (1 - t[0] / reach)), i % 2 ? L.pine2 : L.pine);
      });
    });
    return "<defs>" + defs + "</defs>" + out;
  }

  // The lights start low at both ends and climb off the top edge before they reach the message, so the middle stays
  // clear (Thomas, Nov 29: "keep the focus of the middle CTA on Giving Tuesday and the link"). One wire per side,
  // a bulb hanging from it every `gap` px; each bulb glows on its own (classes p3s-b0..3).
  function lights(W, reach, gap, k) {
    if (reach < 40) return "";
    var C = ["#FF4F45", "#FFE08A", "#4FD08A", "#ffffff"], out = "", wire = "", n = 0, f = function (v) { return v.toFixed(1); };
    // low at the ends, climbing faster as they near the middle; gone ~85% of the way in on desktop (k 1.8), sooner
    // on phones (k 1). Thomas, Nov 29: "go a bit further toward the middle before tapering off on desktop".
    var yAt = function (d) { return 12 - 21 * Math.pow(Math.max(0, d) / reach, k); };
    [1, -1].forEach(function (sg) {
      var X = function (d) { return sg > 0 ? d : W - d; }, ds = [], d = 16;
      while (yAt(d) > -5) { ds.push(d); d += gap; }
      var prev = -8, path = "M" + f(X(prev)) + "," + f(yAt(prev) - 3.6);
      ds.concat([d]).forEach(function (pd) {
        path += " Q" + f(X((prev + pd) / 2)) + "," + f((yAt(prev) + yAt(pd)) / 2 + 2) + " " + f(X(pd)) + "," + f(yAt(pd) - 3.6); prev = pd;
      });
      wire += '<path d="' + path + '" fill="none" stroke="#c9b27a" stroke-opacity=".6" stroke-width="1"/>';
      ds.forEach(function (pd) {
        var x = X(pd), y = yAt(pd), c = C[n % 4];
        out += '<g class="p3s-b' + (n % 4) + '"><circle class="p3s-halo" cx="' + f(x) + '" cy="' + f(y + 3.6) + '" r="6" fill="' + c + '"/><rect x="' + f(x - 1) + '" y="' + f(y) + '" width="2" height="1.800" fill="#c9b27a"/><circle class="p3s-core" cx="' + f(x) + '" cy="' + f(y + 3.6) + '" r="2.500" fill="' + c + '"/></g>';
        n++;
      });
    });
    return wire + out;
  }

  // the snow that hangs off the strip's bottom edge: on the left and right only, thinning to nothing toward
  // the middle (Thomas, Nov 29: a full-width lip took away from the strip). y=3 is the strip's bottom edge.
  function lip(W) {
    var reach = Math.max(120, W * 0.34), r = rng(19), out = "", ice = "", phone = W < 760;
    // icicles at the far left and right: the long ones stay within 30px of the edge, clear of the logo and
    // the Login button (both start 40px in and 16px down); further in they are short. Drawn under the snow.
    var D = phone ? [5, 13, 24, 38, 54] : [7, 17, 27, 40, 55, 72, 92, 114], LEN = phone ? [9, 12, 8, 6, 4] : [15, 22, 17, 12, 9, 11, 7, 5];
    [1, -1].forEach(function (sign) {
      for (var k = 0; k < D.length; k++) {
        var x = sign > 0 ? D[k] + (r() - 0.5) * 3 : W - D[k] + (r() - 0.5) * 3, len = LEN[k] * (0.88 + r() * 0.24), w = 1.300 + len * 0.100, y0 = 4;
        ice += '<path d="M' + (x - w).toFixed(1) + "," + y0 + " Q" + (x - w * 0.55).toFixed(1) + "," + (y0 + len * 0.55).toFixed(1) + " " + x.toFixed(1) + "," + (y0 + len).toFixed(1) + " Q" + (x + w * 0.55).toFixed(1) + "," + (y0 + len * 0.55).toFixed(1) + " " + (x + w).toFixed(1) + "," + y0 + ' Z" fill="#cfd6ee"/>' +
          '<path d="M' + (x - w).toFixed(1) + "," + y0 + " Q" + (x - w * 0.55).toFixed(1) + "," + (y0 + len * 0.55).toFixed(1) + " " + x.toFixed(1) + "," + (y0 + len).toFixed(1) + " L" + (x - w * 0.15).toFixed(1) + "," + y0 + ' Z" fill="#f6f5fd"/>';
      }
    });
    [1, -1].forEach(function (sign) {
      var n = Math.ceil(reach / 20), top = "", pts = [];
      for (var i = 0; i <= n; i++) {
        var dist = Math.min(reach, i * 20), t = Math.pow(1 - dist / reach, 1.5), x = sign > 0 ? dist : W - dist;
        top += (i ? " L" : "M") + x.toFixed(1) + "," + (3 - 2 * t).toFixed(2);
        pts.push([x, 3 + 7 * t * (i % 2 ? 0.5 + r() * 0.15 : 0.85 + r() * 0.3)]);
      }
      var d = top;
      for (var j = n - 1; j >= 1; j--) d += " Q" + pts[j][0].toFixed(1) + "," + pts[j][1].toFixed(2) + " " + ((pts[j][0] + pts[j - 1][0]) / 2).toFixed(1) + "," + ((pts[j][1] + pts[j - 1][1]) / 2).toFixed(2);
      d += " L" + pts[0][0].toFixed(1) + "," + pts[0][1].toFixed(2) + " Z";
      out += '<path d="' + d + '" transform="translate(0,1.100)" fill="#aab2d8" opacity=".7"/><path d="' + d + '" fill="#f6f5fd"/>';
    });
    return ice + out;
  }
  // flakes that fall from the strip over the top of the page and fade out
  function fall() {
    var r = rng(41), h = "";
    for (var i = 0; i < 40; i++) {
      var sz = r() < 0.2 ? 4 + r() * 2 : 1.800 + r() * 2.200, dur = 7 + r() * 8;
      h += '<i style="left:' + (r() * 100).toFixed(2) + "%;width:" + sz.toFixed(1) + "px;height:" + sz.toFixed(1) + "px;--o:" + (0.45 + r() * 0.45).toFixed(2) + ";--dx:" + ((r() - 0.5) * 46).toFixed(0) + "px;--y:" + r().toFixed(2) + ";animation-duration:" + dur.toFixed(1) + "s;animation-delay:-" + (r() * dur).toFixed(1) + 's"></i>';
    }
    return '<div class="p3s-fall" aria-hidden="true">' + h + "</div>";
  }

  function mount(cfg) {
    cfg = cfg || {};
    var old = document.getElementById("p3-season"); if (old) old.parentNode.removeChild(old);
    var os = document.getElementById("p3-season-css"); if (os) os.parentNode.removeChild(os);
    try { if (!cfg.force && sessionStorage.getItem("p3-season-off") === (cfg.phase || "gt")) return; } catch (e) {}
    var L = LOOK[cfg.look] || LOOK.night, M = MSG[cfg.phase] || MSG.gt, r = rng(77), dots = "", href = M.href;
    if (/^\/donate\/?$/.test(location.pathname) && /\/donate$/.test(href) && document.getElementById("dn-give-now")) href = "#dn-give-now";
    for (var i = 0; i < 24; i++) { var big = r() < 0.15; var fx = r() * 60; if (fx > 30) fx += 40; dots += '<circle cx="' + fx.toFixed(2) + '%" cy="' + (14 + r() * 28).toFixed(1) + '" r="' + (big ? 1.6 + r() * 0.8 : 0.7 + r() * 0.7).toFixed(1) + '" opacity="' + (0.35 + r() * 0.55).toFixed(2) + '"/>'; }
    var css = document.createElement("style"); css.id = "p3-season-css";
    css.textContent = [
      /* z 999: over the page, under the nav (1000), so the falling snow never covers a nav link */
      '#p3-season{position:relative;z-index:999;min-height:48px;display:flex;align-items:center;justify-content:center;background:' + L.bg + ';font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;box-sizing:border-box;padding:16px 56px 8px;--h:230px}',
      /* every page hides stray body children with display:none!important (body.<x>-active > :not(#root)...); the
         strongest, on Terms, carries three ids (#tp-root, #p3nav, #pp-mob-overlay), so this carries five */
      'html body > #p3-season#p3-season#p3-season#p3-season#p3-season{display:flex!important}',
      '@media print{html body > #p3-season#p3-season#p3-season#p3-season#p3-season{display:none!important}}',
      '#p3-season .p3s-in{position:absolute;inset:0;overflow:hidden;pointer-events:none}',
      '#p3-season .p3s-garland{position:absolute;top:0;left:0;display:block}',
      '#p3-season .p3s-flakes{position:absolute;inset:0;width:100%;height:100%;fill:' + L.flake + '}',
      '#p3-season .p3s-ridges{position:absolute;left:0;bottom:0;display:block}',
      '#p3-season .p3s-lip{position:absolute;left:0;bottom:-33px;display:block;pointer-events:none}',
      /* the lights glow softly in turn, one colour after the next */
      '#p3-season .p3s-halo{opacity:.16;animation:p3s-glow 4s ease-in-out infinite}',
      '#p3-season .p3s-core{animation:p3s-core 4s ease-in-out infinite}',
      '#p3-season .p3s-b1 *{animation-delay:-1s}', '#p3-season .p3s-b2 *{animation-delay:-2s}', '#p3-season .p3s-b3 *{animation-delay:-3s}',
      '@keyframes p3s-glow{0%,100%{opacity:.1}50%{opacity:.55}}',
      '@keyframes p3s-core{0%,100%{opacity:.72}50%{opacity:1}}',
      '@media (prefers-reduced-motion:reduce){#p3-season .p3s-halo,#p3-season .p3s-core{animation:none}#p3-season .p3s-halo{opacity:.25}}',
      '#p3-season .p3s-fall{position:absolute;left:0;right:0;top:100%;height:var(--h);overflow:hidden;pointer-events:none}',
      '#p3-season .p3s-fall i{position:absolute;top:0;border-radius:50%;background:#fff;opacity:0;animation:p3s-fall linear infinite;will-change:transform,opacity}',
      '@keyframes p3s-fall{0%{transform:translate(0,-6px);opacity:0}8%{opacity:var(--o)}55%{opacity:calc(var(--o)*.6)}100%{transform:translate(var(--dx),var(--h));opacity:0}}',
      '@media (prefers-reduced-motion:reduce){#p3-season .p3s-fall i{animation:none;transform:translateY(calc(var(--y)*var(--h)));opacity:calc(var(--o)*(1 - var(--y)))}}',
      '#p3-season .p3s-msg{position:relative;margin:0;font-size:14px;line-height:1.45;font-weight:500;color:' + L.ink + ';text-align:center;letter-spacing:0}',
      '#p3-season .p3s-k{font-weight:700;color:' + L.k + '}',
      '#p3-season a.p3s-cta{display:inline-block;margin-left:10px;font-weight:700;color:' + L.cta + ';text-decoration:none;border-bottom:1.5px solid ' + L.k + ';padding-bottom:1px;white-space:nowrap;transition:opacity .15s}',
      '#p3-season a.p3s-cta:hover{opacity:.8}',
      '#p3-season a.p3s-m{display:none;text-decoration:none;white-space:nowrap}',
      '#p3-season a.p3s-m b{font-weight:700;color:' + L.cta + ';margin-left:5px}',
      '#p3-season .p3s-x{position:absolute;right:10px;top:50%;margin-top:-10px;width:28px;height:28px;border:0;border-radius:50%;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}',
      '#p3-season .p3s-x svg{display:block;stroke:' + L.x + '}',
      /* phone: one short centred line, the whole line is the link */
      '@media (max-width:760px){#p3-season{padding:17px 36px 9px;min-height:46px;--h:170px}#p3-season p.p3s-d{display:none}#p3-season a.p3s-m{display:block;font-size:clamp(11.5px,3.35vw,13.5px)}#p3-season .p3s-flakes{opacity:.4}#p3-season .p3s-x{right:4px}#p3-season .p3s-fall i:nth-child(2n){display:none}}',
      '@media (max-width:340px){#p3-season{padding-left:8px;padding-right:32px}}'
    ].join("\n");
    document.head.appendChild(css);
    var el = document.createElement("div"); el.id = "p3-season"; el.setAttribute("role", "region"); el.setAttribute("aria-label", "Seasonal message");
    el.innerHTML = '<div class="p3s-in"><svg class="p3s-flakes" aria-hidden="true">' + dots + "</svg>" + '<svg class="p3s-ridges" width="100%" height="44" aria-hidden="true"></svg><svg class="p3s-garland" width="100%" height="24" aria-hidden="true"></svg></div><svg class="p3s-lip" width="100%" height="36" aria-hidden="true"></svg>' + fall() +
      '<p class="p3s-msg p3s-d"><span class="p3s-k">' + M.k + "</span> " + M.t + ' <a class="p3s-cta" href="' + href + '">' + M.cta + " →</a></p>" +
      '<a class="p3s-msg p3s-m" href="' + href + '"><span class="p3s-k">' + M.m[0] + "</span> " + M.m[1] + "<b>→</b></a>" +
      '<button class="p3s-x" type="button" aria-label="Dismiss"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke-width="1.6" stroke-linecap="round"><path d="M2,2 L10,10 M10,2 L2,10"/></svg></button>';
    document.body.insertBefore(el, document.body.firstChild);
    function place() {
      var top = (document.getElementById("p3-season") ? Math.max(0, el.offsetHeight - window.scrollY) : 0) + "px";
      [].forEach.call(document.querySelectorAll(".p3-nav"), function (n) { if (n.style.top !== top && getComputedStyle(n).position === "fixed") n.style.top = top; });
    }
    // ridges and lights are sized from the room beside the message, so they never reach it; redrawn when either changes
    var drawn = "";
    function art() {
      var W = el.offsetWidth, m = [].filter.call(el.querySelectorAll(".p3s-msg"), function (x) { return x.offsetWidth; })[0];
      if (!W || !m) return;
      var key = W + "x" + m.offsetWidth; if (key === drawn) return; drawn = key;
      var free = (W - m.offsetWidth) / 2, phone = W < 760;
      el.querySelector(".p3s-ridges").innerHTML = ridges(W, Math.min(360, free - 40), L);
      el.querySelector(".p3s-garland").innerHTML = phone ? lights(W, W * 0.27, 30, 1) : lights(W, Math.min(480, free - 12), 38, 1.8);
      el.querySelector(".p3s-lip").innerHTML = lip(W);
    }
    art(); place(); window.addEventListener("scroll", place, { passive: true }); window.addEventListener("resize", function () { art(); place(); });
    window.addEventListener("load", function () { art(); place(); }); [300, 1200, 3000].forEach(function (t) { setTimeout(place, t); });
    el.querySelector(".p3s-x").addEventListener("click", function () { el.parentNode.removeChild(el); place(); try { sessionStorage.setItem("p3-season-off", cfg.phase || "gt"); } catch (e) {} });
    return el;
  }
  window.P3Season = { mount: mount, MSG: MSG };

  // Schedule, by Chicago date: [last day, phase]. After the last row, nothing shows.
  // January's National Mentoring Month message (MSG.mentor) is written but not scheduled: add
  // ["2027-01-31", "mentor"] to turn it on.
  var PLAN = [["2026-12-01", "gt"], ["2026-12-31", "holiday"]];
  function today() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch (e) { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  }
  var q = /[?&]p3season=([a-z]+)/.exec(location.search), phase = null;
  if (q) phase = MSG[q[1]] ? q[1] : null;
  else for (var i = 0; i < PLAN.length; i++) if (today() <= PLAN[i][0]) { phase = PLAN[i][1]; break; }
  if (phase) {
    var go = function () { try { mount({ look: "night", phase: phase, force: !!q }); } catch (e) {} };
    if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
  }
})();
/* p3-rail:end */
