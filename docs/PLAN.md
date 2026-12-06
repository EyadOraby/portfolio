# Master plan

Everything discussed and not yet done, in one place. Tick items as they land. Updated 2026-11-22 (night).

## Decisions so far (22 Nov 2026)

- **Mini Shop → The Maker's Market:** a shop for Egyptian handmade crafts and home goods, with products from named makers. The look is earthy, patterned and story-led.
- **Tabkha:** warm home kitchen. Cream, terracotta and herb green, hand-drawn ingredient illustrations, a friendly rounded serif.
- **SANAD:** calm civic. Deep teal and sand, generous spacing, simple geometric illustrations, very high legibility.
- **Portfolio:** keep the current concept and animations, and add a designed background that the animated character lives in.
  - *Professional part:* suit and white-shirt style. Bright and energetic, even in dark mode, saying "open to work, ready for anything".
  - *Personal part:* a mix of interests where each space or corner is one interest or hobby, possibly with a small mini game as a showcase.
  - *Corners:* computers and tech, travel, a collector's area for cars and motorbikes, sports and fitness, gaming, reading and learning.
  - *Mini game:* explore an illustrated room through guided navigation. The visitor moves between set points rather than roaming freely, with short interactive moments between stops. Each stop opens one interest.
- **CV:** local extraction checks first, then an online ATS checker (approved by Eyad).

## How work runs (workflow)

1. **Decide:** design choices come from Eyad first (style, names, fonts, colours). Nothing gets built on a guess.
2. **Direction board:** for each project, one page with palette, type, icon style, illustration style and two key screens. Eyad approves it before any code.
3. **Build:** one branch per piece (`type/short-kebab`), small PRs, CI green, then merge and deploy.
4. **Check:** run the screen tests (EN/AR, phone/desktop), Lighthouse and a screenshot pass on the live site.
5. **Record:** update `STATUS.md` and this file, and refresh the portfolio screenshots.

## Design rules (all projects)

The goal is work that looks designed by a person, not generated.

- **One idea per brand.** Each app gets its own personality, palette, typeface pair, icon set and illustration style. Nothing is shared between apps except quality.
- **No generic AI look:** no purple-blue gradients, glassy blobs, sparkle icons, stock 3D people, emoji as icons, or "Welcome back 👋" copy.
- **Real typography:** a paired display and text face per brand, and an Arabic face chosen to match it rather than a fallback.
- **Hand-tuned illustration:** a consistent, limited style (line weight, palette and shapes) per brand. AI tools may give a starting point, but every final asset is redrawn or edited as vector so it is consistent and clean.
- **Icons:** one family per app (for example Phosphor, Lucide, Tabler or a custom set), never mixed.
- **Copy:** short, specific, human. Real-sounding data in demos.
- **Accessible by default:** 4.5:1 contrast, 44 px touch targets, screen-reader labels, RTL checked.

## To-do list

### 1. Portfolio: clean, well furnished
- [x] Direction board: docs/DESIGN.md (palette, type, spacing, the character's rules, motion)
- [x] Redesign pass: one Open to work pill and four hero buttons (language and search moved to the top row), Experience leads with the work history and puts the app showcase last, even two-column grids for principles, toolkit and groups of four, drawn line icons instead of emoji on Off the clock, tighter app decks on phones
- [x] Illustrated character (see `CHARACTER_PLAN.md`)
  - [x] Eyad sent 12 photos (suit, hoodie, travel); used as reference only, not stored in any repo
  - [x] Drawn by hand as vector shapes (no image generator): `src/components/Character.tsx`, three outfits (suit, hoodie, travel/sport) and three poses (stand, wave, point)
  - [x] Scenes: one per corner of the room, plus the suit pose on the hire card
  - [x] Home hero tile: a waving head-and-shoulders portrait; Say hello section: pointing at the contact links
  - [x] Projects: the freelance scene from the plan, Eyad in the hoodie at a home desk pointing at the laptop, with a mug and a plant; still, like the other work scenes (2026-12-06)
  - [x] Pure vector (a few KB), with still poses for reduced motion
  - [x] `Character` component and `CharacterArt` for use inside other SVGs
- [x] Tried a 3D relief of the real photo on the hire card (depth and normals from Sapiens); Eyad preferred the cartoon, so the hire card shows the suit character
- [x] Fixed the report findings: Smash Padel card contrast (5.5:1), Arabic heading layout shift (Arabic font loads with display=optional)
- [x] Personal details on Off the clock:
  - [x] Travelling: a world map (Natural Earth, public domain) lighting up the 29 countries and territories Eyad has visited, flight lines from Egypt, region filters and passport stamps
  - [x] Cars: a new page with a showroom of real photos (Wikimedia Commons, CC BY-SA, credited on the page; backgrounds removed on this PC) of a Golf R, Audi RS3, RS6 Avant and Cupra Formentor VZ5, plus a drag strip reaction game using the same cars. The earlier 3D models were dropped: Eyad preferred real photos
  - [x] Coins and banknotes: a spinning coin, the new Collector app (github.com/EyadOraby/collector) and a cabinet that reads `public/collection.json` exported from the app
  - [x] Gallery (2026-12-05): a world map shaded by how many pieces come from each country, click a country or pick an era to filter the cabinet, Numista links. Lives here rather than in Collector's web build: no server, the map outlines were already here (portfolio#57, collector#4)
- [ ] Fill the cabinet: scan pieces in Collector (Anthropic key, and a Numista key for catalogue details, in its Settings), then Settings → Public gallery → Export, and drop the file in as `public/collection.json`. Only the fields ticked there are published; notes and keys never are
- [ ] Hobby details still general: chess, martial arts, basketball, football
- [x] Designed background: the hero scene (phone of shipped apps, laptop, the character pointing), plus the room, hire card and Say hello
- [x] Professional part (with the suit character on the card): a bright "hire card" (white shirt on the dark suit) with an Open to work status on Experience, plus an Open to work badge on the home hero
- [x] Personal part: one corner per interest in the room (tech, travel, cars and motorbikes, sports, gaming, reading)
- [x] Guided room tour ("Explore the room" on Off the clock): six corners (travel, desk, gaming, collector's shelf, sports, reading) with a tap moment at each, keyboard arrows, reduced-motion cuts, EN and AR
- [x] Character walks the room tour: waves in the whole-room view and points at each corner, in the outfit that fits it
- [x] New screenshots of the redesigned apps

### 2. Tabkha: full UI/UX redesign
- [x] Brand (docs/BRAND.md in the repo): herb green and tomato on cream, Young Serif + Nunito with Lalezar + Baloo Bhaijaan 2, ingredient doodles (decided by Claude per Eyad's go-ahead)
- [x] Order flow pass: dish sheet with quantity, menu steppers, basket note for the kitchen (shown to the restaurant), arrival estimate, real dish descriptions
- [x] Courier role added (deliveries to pick up and drop off, cash collected); admin colours warmed
- [x] Screens reviewed at phone, tablet and desktop in EN and AR (screen tests at all three sizes); order flow, courier and account updated
- [x] Ingredient doodles on Discover, sign-in and empty states
- [x] Doodles on onboarding (replacing 1.4 MB of stock photos) and on order tracking
- [x] Landing page restyled in the new brand
- [x] App icon: keeps Tabkha's original pot-and-hands logo (decided by Claude: it already fits the warm kitchen brand)
- [x] Splash screen in the new brand (Android, iOS, web)
- [x] Screen smoke tests (EN/AR, phone/desktop): 43 tests, coverage 13.8% to 51.5%
- [ ] Waiting on Eyad: Firebase authorised domain for web sign-in

### 3. SANAD: full UI/UX redesign
- [x] Brand (docs/BRAND.md in the repo): deep teal and sand, Atkinson Hyperlegible + Noto Sans Arabic, geometric emblems drawn in code, new wordmark (decided by Claude per Eyad's go-ahead)
- [x] Government pages on one layout (actions, your requests, real tracking by reference); new card form in three steps; one provider page for all medical providers (removed about 3,000 lines of duplicated widgets)
- [x] Staff portal: request details, Open/Closed/All filter, confirm before rejecting
- [x] Accessibility settings reviewed; Reset to defaults added (keeps the language)
- [x] Older form pages rebuilt (EN and AR, phone and desktop)
- [x] Tablet width (820 × 1180) added to every screen test in all three apps; no overflows
- [x] Emblems for every service area and the What's new banner
- [x] Emblems in the Activity empty states; new wordmark on the sign-in screen
- [x] Landing page restyled
- [x] New app icon (Android, iOS, web) from assets/app_icon.png
- [x] Splash screen in the new brand (Android, iOS, web)

### 4. Mini Shop: rename and full redesign
- [x] New name and focus: The Maker's Market, Egyptian handmade crafts and home goods
- [x] Renamed everywhere: package `makers_market`, app ID `com.eyadoraby.makersmarket`, repo `makers-market`, Pages URL, landing page, portfolio entry, README
- [x] Brand (docs/BRAND.md in the repo): arch logo, clay/indigo/sand palette, Fraunces + Work Sans with Amiri + Readex Pro, Material outlined icons, product art drawn in code (decided by Claude per Eyad's go-ahead)
- [x] First redesign pass: storefront, makers banner, product page with maker card, cart, checkout, dashboard restyled, EN and AR, phone and desktop
- [x] Arabic product names, makers, regions and descriptions (tool/catalog_ar.py)
- [x] Screen smoke tests (EN/AR, phone/desktop): 50 tests, coverage 42.5% to 84.1%
- [x] New app icon (the clay arch with the zigzag) for Android, iOS and the web

### 5. GitHub profile
- [x] Profile README repo (`EyadOraby/EyadOraby`): intro, shipped apps, open-source table, current focus (CV link to add once the new CV is out)
- [x] Descriptions, topics and live links on the five main repos
- [ ] Pin the six repos on the profile (GitHub's site only: Customize your pins)
- [ ] Profile name, bio, location and website (GitHub settings; the CLI token can't change them)
- [x] README per project: screenshots now in all five; refresh them after the redesigns
- [x] Explorations repo started (github.com/EyadOraby/explorations, live at eyadoraby.github.io/explorations): a gallery app with CI and a web demo; experiments 01 staggered entrances, 02 mirroring a layout for Arabic, 03 text at 200%, each landed as its own PR. Keep adding one when something is worth trying; no backdated or filler commits
- [x] Old repos: `academy-app` made private (client planning files), empty `dashboard` archived

### 6. CV: ATS-friendly, in LaTeX
- [x] Source rebuilt from the March 2026 PDF (no `.tex` was sent); kept in the private `EyadOraby/cv` repo, built with Tectonic
- [x] ATS-safe layout: one A4 page, single column, standard headings, no icons or tables, no hyphenation, dates on the role line
- [x] Content refreshed: AISU and Arab Steel Summit added, SANAD and RSVP Studio projects, GitHub and portfolio links, location Giza
- [x] Decided by Claude (Eyad can override): Talento Dec 2024 – Jan 2025 (matches the portfolio), "Status Strong" (matches the app and portfolio), internships added as one line; Soft Skills row dropped to keep one page
- [x] Local extraction check (`ats_check.py`): 14/14 pass; the old PDF failed 3 (no GitHub, no clickable links, a skill label glued to its values)
- [ ] Online ATS checker: tried ResumeGo (their server returned errors) and Enhancv (needs a real drag-and-drop); Eyad to upload the PDF from the CV page once by hand
- [x] Arabic version (one page, Amiri, right to left); the portfolio's CV page serves it in Arabic mode. For ATS use the English one: Arabic PDFs extract in visual order
- [x] PDF on the portfolio (CV page, Download PDF) and linked from the GitHub profile

### 7. Smaller items carried over
- [x] RSVP Studio: theme chips pick text colour by contrast ratio
- [x] Flutter first load on mobile: branded web splash (first paint 5–10 s → about 1 s) and trimmed fonts (−830 / −220 / −170 KiB)
- [x] Deferred loading on the web: Tabkha's restaurant, courier and platform consoles (main.dart.js 3.86 to 3.74 MB, 1.13 to 1.09 MB gzipped) and SANAD's staff portal (3.42 to 3.37 MB, 983 to 970 KB gzipped). Small wins: the consoles share most of their code with the customer app. Next step if load time matters more: the Wasm build, which needs cross-origin isolation headers GitHub Pages can't set
- [x] Arabic for the travel map, garage, drag strip and coin cabinet (country names, regions, car lines)
- [x] Lighthouse pass (mobile): screenshots to WebP with half-width copies and srcset (2.66 MB to 1.22 MB), non-blocking font stylesheets, eager first case image, Projects / Off the clock / CV loaded on demand, contrast and accessible-name fixes. Performance: home 85 to 93, Experience 86 to 92, Projects 78 to 81, Cars 59 to 88; accessibility 100 on all four
- [x] Browser tests with Playwright on desktop and phone (home, Experience, command palette, Arabic, travel map, garage, drag strip, coin cabinet), in CI on every pull request
- [x] Collector: search, a countries map shaded by count, and import of a collection.json export
- [x] Collector: Numista catalogue details (own key, kept on the device), sorting and filtering by era, and a separate private backup and public gallery export
- [x] Explorations 04 (flinging a card with physics) and 05 (numbers inside Arabic, with layout tests that measure glyph positions)
- [x] Tabkha, SANAD, The Maker's Market: moved off the deprecated Material import to material_ui, analyzer findings to zero in all three, and new flow tests. Coverage: Tabkha 51.3% to 69.7%, SANAD 81.9% to 88.7%, The Maker's Market 84.1% to 91.3%. Found and fixed: SANAD's request progress labels overflowed at 160% text; Tabkha's generated l10n delegates broke Arabic under material_ui
- [x] Arabic for the Cars page and the 29-country travel text; a test fails if any hobby or interest is missing its Arabic
- [x] Projects page: its code and first screenshot start loading at once (inline preload in index.html, kept in step by a test). Performance 81 to 85; the image's start delay 2.3 s to 0.3 s
- [x] Tabkha admin consoles tested (accept an order, sold out, add a dish, approve a restaurant); found and fixed the add-dish dialog disposing its text fields while still closing. Coverage 72.0%
- [x] Share image, social and search tags, security headers with a hash-only CSP (portfolio#58)
- [x] Dependabot and CLAUDE.md in Tabkha, SANAD and The Maker's Market (tabkha_app#23, grad#26, makers-market#19)
- [ ] Optional: custom domain, and a Resend key for RSVP emails
- [ ] Phone notifications: run `/config` in Claude Code on the computer

## Suggested order

1. Decisions and inputs from Eyad (names, directions, photos, `.tex`).
2. CV and GitHub profile, which are quick and bring the most visible benefit.
3. Mini Shop rename and redesign.
4. Tabkha redesign.
5. SANAD redesign.
6. Portfolio redesign and character. These come last so they can show the finished apps.
