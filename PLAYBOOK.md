# The SB Autoworks Website Playbook

This is the rulebook for sbautoworks.com. It says how the site must look, act and feel, and the numbers it has to hit. Anything on the site that breaks a rule here is a **sin**. Sins get logged, ranked and fixed. No exceptions get made quietly: if a rule is wrong, change the rule in a pull request, then change the site.

Every person or AI that touches this site reads this file first.

---

## How to use this playbook

1. Before you change anything, read Law 0 and the sections that cover what you are touching.
2. Every change goes through a pull request that Simon reviews (Rule C15). The PR description lists which rules it satisfies and which sins it fixes.
3. Run the pre-merge checklist (section 9) on every PR.
4. When you find something that breaks a rule, log it as a sin (section 10). Don't just fix it silently, because the log is how we learn what keeps going wrong.

### Sin severity

| Level | What it means | Examples | Fix by |
|---|---|---|---|
| **Mortal** | Breaks Law 0, breaks booking, or breaks trust | Anything that looks AI-made or rushed; a broken form; wrong price or phone number; a fake or inflated claim; a page that fails Core Web Vitals badly; a keyboard trap | Before anything else ships |
| **Major** | Breaks a numbered rule or a budget | Nav with 9 links; a color outside the tokens; a missing answer to a customer question; an image without width and height | Within a week |
| **Minor** | Polish | Uneven spacing between two cards; a slightly long meta description | Batched into the next cleanup PR |

---

## Law 0: It must never feel AI-designed or rushed

This rule beats every other rule in this file. SB Autoworks sells careful handwork done by a real person in your driveway. If the website looks like it was generated in five minutes, it tells the customer the opposite of what we sell. A site that feels AI-made is worse than no site at all.

### The tests

Run these on every page before it ships. Failing any one is a **mortal sin**.

- **The swap test.** Cover the logo. Could this page belong to any detailer in any state? If yes, it is generic. Every section must contain something only SB Autoworks could say: a real car we did, a real town we drive to, a real customer's words, a real price, Simon's own way of putting it.
- **The read-aloud test.** Read the copy out loud. If it doesn't sound like Simon talking to a customer at the curb, rewrite it.
- **The squint test.** Squint at the page. You should see one clear focal point and one gold button. If you see a wall of identical boxes, the layout is a template, not a design.
- **The detail test.** Zoom to 200% and look at the edges: alignment, spacing, icon sizes, line breaks in headlines, orphan words. A detailer notices swirl marks. Our customers notice sloppy edges the same way.
- **The proof test.** Every claim on the page ("5.0 on Google", "3+ years", "insured", "replies within minutes") must be true today and backed by something visible or linkable.

### Banned: visual tells

- Emoji used as icons or bullets (🚿 ⭐ 💎 🛡️ 🎁 🚨 ✨). Use nothing, a number, a real photo, or one consistent custom line-icon set drawn at one stroke width.
- Stock photos and AI-generated images of any kind, including "hero" cars, people, or backgrounds. Only photos of cars we actually detailed.
- Decorative gradients, glowing orbs, radial blurs and "glassmorphism" that don't do a job.
- Grids of identical cards (icon, bold title, two lines of gray text) repeated section after section.
- Fake UI chrome: floating badges, sparkle animations, gradient text, pulsing buttons.
- Generic "trust badges" (shield icons, "100% Satisfaction" seals) that aren't from a real organization.
- Centered everything. Real layouts have intent: a left edge, a reading line, asymmetry where it helps.
- Text overlaid on busy photos without a shade or a clear area.
- Unequal decoration: one section with a border glow, another with a gradient, another with a pattern.
- Template chrome that shows up on generated sites whatever the subject (from the frontend-design skill):
  - one word or phrase in a headline picked out in a different color, italic or bold
  - a tracked-out ALL-CAPS eyebrow label above every heading
  - facts joined with middle dots ("Mobile Car Detailing · South Jersey")
  - an arrow (→) tacked onto button and link text
  - numbered markers (01, 02, 03) on things that are not a real sequence
  - every card lifting or glowing on hover, every section fading and sliding in on scroll
  - identical rounded cards with the same soft shadow, one radius on everything
  - a near-black background with one bright accent used as a default instead of a choice. Our black and gold come from the logo, so they stay, but they have to be carried by real photos and careful type, not glow and gradients.

### Banned: copy tells

- Filler words: *elevate, unleash, transform your ride, seamless, meticulous, unparalleled, top-notch, premier, world-class, cutting-edge, experience the difference, look no further, we pride ourselves, your one-stop shop, in today's busy world, take it to the next level.*
- The three-adjective pile ("professional, reliable and affordable") with nothing concrete after it.
- Em-dashes as a crutch. Use a period. At most one dash per paragraph, none in headlines or buttons.
- Headlines that are puns or slogans with no information. A headline states an outcome or a fact.
- Questions as headlines ("Looking for the best detail?").
- Invented urgency: countdown timers, "only 2 spots left" unless it is literally true that day.
- Vague numbers ("hundreds of happy customers"). Use the real number or say nothing.
- Copy that could describe a dentist if you swapped the nouns.
- Vague errors and apologies ("Oops! Something went wrong"). Say what happened and what to do next.
- ALL CAPS paragraphs, FAQ questions or button text. Body copy and questions are sentence case; button labels are exactly the ones listed in section 3.

### Banned: structural and code tells

- Sections that exist because "websites have one" (a "Why choose us" block with no proof, a "Our values" block).
- Placeholder text, lorem ipsum, "John Smith" style samples that look unfinished.
- Features that half work: a lightbox with no keyboard support, a slider with no pause, a form with no error message.
- Leftover seasonal content after its date. Holiday code must remove itself on time and then be deleted from the repo within two weeks.
- Comments or class names that read like generated boilerplate.

### What human-crafted looks like instead

- **Real work, named.** "2023 Ford F-250 Super Duty, Vineland. Exterior detail, 3 hours." beats "Stunning results!"
- **Simon is visible.** A real photo of Simon (and Shannon, since customers name her in reviews) at work, a short first-person story of why he started, and his name on the reply promise ("Simon replies to every message himself").
- **Specific numbers.** Real prices by vehicle size, real durations, real review count, real reply time.
- **Considered details.** Headlines that break on purpose, photos cropped to the car not the sky, captions with the model and service, consistent spacing you only notice when it's missing.
- **Restraint.** Fewer sections done properly. Every section earns its place by helping someone book, trust us, or understand something.
- **Plain, confident voice.** Short sentences. First person plural for the business ("we bring our own water and power"), first person singular when Simon speaks. Local words: South Jersey, Cumberland County, the actual towns.
- **Imperfect is fine if it's real.** A real photo in a driveway beats a perfect fake. Clean it up (exposure, crop, straighten), never fabricate.

---

## 1. The site today (baseline)

Facts the rules below are written against. Update this section when they change.

- **Stack:** static HTML, one shared `styles.css` plus `hero-v2.css` and seasonal `holiday.css`, vanilla JS (`main.js`, `hero-slider.js`). No framework, no build step. Hosted on GitHub Pages at `sbautoworks.com` (`CNAME`).
- **Pages (25):** home (`index.html`), `pricing.html`, `gift.html`, `mobile-detailing.html`, 3 packages (Refresh, Signature, Elite), 8 service pages (interior, paint correction, ceramic, headlights, odor, pet hair, engine bay, disaster), maintenance plan, 9 town pages (Vineland, Bridgeton, Millville, Glassboro, Hammonton, Buena, Woodbury, Pittsgrove, Ocean City).
- **Brand tokens (in `:root` of `styles.css`):** black `#0a0a0a`, surfaces `#111111` / `#1a1a1a`, gold `#ffbd59`, gold-light `#E2C070`, text `#f5f5f5`, muted text at 50% white. Fonts: Barlow Condensed (display) and Barlow (body) from Google Fonts.
- **Booking flow:** "Book a Detail" / "Get a Quote" buttons jump to the `#book` quote form on the home page, which posts to Formspree. Call, text, Instagram, Facebook and Google profile links sit next to the form. A floating contact button exists on mobile.
- **Tracking:** Google Tag Manager `GTM-K2R7M3JZ` on every page. `main.js` pushes `phone_call`, `text_message`, `email_click`, `social_click` and `generate_lead` events to the dataLayer.
- **NAP:** SB Autoworks, Vineland NJ (service-area business, no public street address), (856) 538-0407, sbautoworks.com. Legal entity SBR Ventures LLC.
- **Prices (source of truth must match everywhere):** Refresh $115 to $160, Signature $165 to $195, Elite $265 to $295, Paint Correction from $320, Ceramic Pro from $1,150, Disaster by quote, add-ons from $25.

When a price, review count, phone number or service changes, it changes in **every** place in the same PR: page copy, form options, JSON-LD schema, `llms.txt`, meta descriptions, gift page. A mismatch is a **mortal sin** because it breaks trust.

---

## 2. The customer lens

A customer lands on the site from Google or Instagram, usually on a phone, often in a parking lot. They want three things answered in under ten seconds: *Do they come to me? What does it cost? Can I trust them?* Then they want to book without friction.

### 2.1 Questions the site must answer

Each answer must be findable within one tap or one scroll from the place the question naturally comes up, and in plain words. Missing any of these is a **major sin**.

| Question | Where it must be answered |
|---|---|
| Do you come to me? Do I need to provide water or power? | Home hero, every service page, FAQ |
| What does it cost for my car? | "From $X" on every package and service mention; full price by vehicle size on Pricing |
| What exactly is included? | Each package page and the pricing comparison |
| How long does it take? | Each package and service page (real time ranges) |
| Do you come to my town? | Service area section, town pages, form |
| When can you come? What days and hours? | Booking section and footer, matching the Google Business Profile |
| How do I book and how fast will you answer? | Next to every booking button |
| What do I need to do to get ready? | Booking confirmation and FAQ |
| What if it rains? | FAQ |
| Do I need to pay a deposit? What if I cancel or reschedule? | FAQ and booking section |
| How do I pay? | FAQ and booking section |
| What if I'm not happy? | A plain satisfaction policy in the FAQ and near the form (only state what Simon actually does) |
| Are you insured? Who is coming to my house? | Trust strip, about/owner section |
| Ceramic vs wax, paint correction, how often to detail | FAQ and the relevant service page |
| Do you do trucks, SUVs, fleets, very dirty cars? | FAQ, Disaster Detail page |

### 2.2 Trust signals, all required

- **Real reviews.** Pulled from Google, with first name, stars and the real text. Show the live total ("5.0 from 14 Google reviews") and link to the Google profile. Update the count in the same week it changes.
- **Real photos.** Only our jobs. Each photo captioned with make, model and service. Add before/after pairs from the same angle and light.
- **The owner.** Simon's face, name and short story on the home page and a dedicated About section or page. People book people.
- **Proof of legitimacy.** "Licensed and insured, SBR Ventures LLC", years in business, Ceramic Pro (only if certified, say exactly what the certification is).
- **Contact options.** Phone, text, Instagram, Facebook, Google profile, form. All working, all tracked.
- **Clear pricing.** Never "call for pricing" on a standard package.
- **Consistency.** The same facts everywhere: site, Google profile, Instagram bio, Yelp, Facebook.

Never invent or inflate a trust signal. A fake review, an inflated count, an unearned badge or a stock photo presented as our work is a **mortal sin**.

### 2.3 Speed to contact

- A customer can call, text or reach the booking form in **one tap** from anywhere on a phone.
- Booking takes **three taps or fewer** from any page (Rule C1).
- The text link opens the phone's messages app with a short prefilled message (`sms:+18565380407?&body=...`).
- The form promises a reply time, and that promise is true.
- After submitting, the customer sees a clear confirmation on the page: what happens next, how soon, and who will reply.

---

## 3. Conversion and layout rules (agreed 2026-12-16)

| # | Rule | Measurable check |
|---|---|---|
| C1 | Booking is 3 clicks or fewer from any page. A "Book a Detail" button is always visible (sticky header on desktop, sticky bottom bar on mobile). | Click-count from every page template; sticky CTA visible at every scroll position |
| C2 | One primary action per screen. Gold is reserved for that action. | Max one gold-filled button in any viewport |
| C3 | Every feature justifies itself: it helps someone book, trust us, or understand something. If it does none, cut it. | Each section has a one-line purpose noted in its HTML comment |
| C4 | Generous whitespace, one typeface family, two weights, neutral palette. | See section 4 |
| C5 | Plain short copy. Outcome headlines. No jargon without a one-line explanation. | Paragraphs 3 lines or fewer on mobile; headlines 8 words or fewer |
| C6 | Mobile-first. Tap targets at least 44×44 px. The CTA sits in thumb reach. | Tested at 375 px wide before desktop |
| C7 | Fast. Under 2 s to usable on 4G. Compressed modern images, minimal JS, no heavy libraries. | See section 5 budgets |
| C8 | Trust sits next to the CTA: a review line, a real photo, a "from $X" price. | Every booking button has a trust element within the same viewport |
| C9 | Simple navigation: 5 links or fewer plus the Book button, no nested menus. | Count |
| C10 | Booking form: minimal fields, the selected service prefilled, clear confirmation. | Required fields 5 or fewer (name, phone, vehicle, service, town). Email optional. Service prefilled from the button clicked (`?service=signature`) |
| C11 | Consistency: one spacing scale, one button style per role, shared components. | See section 4 |
| C12 | Accessibility: AA contrast, alt text, semantic HTML, keyboard usable. | See section 5.4 |
| C13 | Local SEO basics on every page: unique title and meta, LocalBusiness schema, identical NAP. | See section 6 |
| C14 | Motion is subtle and purposeful, and respects reduced-motion. | See section 4.7 |
| C15 | Measure everything that leads to a booking. Every change goes through a PR Simon reviews. | See sections 7 and 9 |

### Button labels

One wording per job, used everywhere:

- Primary: **Book a Detail**
- Secondary: **Call or Text (856) 538-0407**
- Gift: **Buy a Gift Certificate**

Mixing "Get a Quote", "Book Now", "Book Your Detail" and "Book a Detail" for the same action is a **major sin**. If the action is really a quote request (Disaster Detail, Ceramic), say **Get a Quote** and only there.

---

## 4. The designer lens

The target is the calm of an Apple product page applied to a dark, gold-accented detailing brand: big real photos, few words, lots of space, nothing fighting for attention.

### 4.1 Grid and layout

- Content max width **1100 px**, centered, with side padding of 20 px (mobile), 32 px (tablet), 48 px (desktop).
- 12-column grid on desktop, 4-column on mobile. Things line up to the grid. Text blocks max **65 characters** per line.
- One idea per section. A section has a headline, at most one short paragraph, then the content. Add a small label above the headline only when it tells the reader something the headline doesn't.
- Vertical rhythm: sections are separated by space, not by borders and color changes. Alternate the background at most between two surfaces (`--black` and `--surface`).

### 4.2 Spacing scale

Use only these values (as CSS custom properties): **4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px**. No other margins or paddings. Section padding is 96 px desktop, 64 px mobile. Space between related items is smaller than space between groups (proximity does the grouping, not boxes).

### 4.3 Typography

- One family: **Barlow** (body) with **Barlow Condensed** (display) as its condensed width.
- Two weights loaded in total: Barlow Condensed **700** for headings, labels and buttons; Barlow **400** for body. Today the site loads seven weights; that is a sin.
- Self-host the two fonts as WOFF2 with `font-display: swap` and preload the display font. No Google Fonts request.
- Type scale (mobile → desktop): H1 40 → 72 px, H2 32 → 48 px, H3 20 → 24 px, body 17 px, small 14 px. Nothing smaller than 14 px.
- Body line-height 1.6, headings 1.0 to 1.1. Uppercase is allowed for the big condensed H1 and H2 only, because it echoes the logo. Labels, nav links, FAQ questions and body text are sentence case, and buttons use the exact labels in section 3, never in all caps.
- Tracking: headings 0 to -0.01em, small caps-like labels (if any) +0.05em at most. Don't invent new letter-spacing values per component.
- A headline is set as one voice. Don't color, bold or italicize one word inside it to make it "pop".
- One H1 per page. Headings in order, never skipped for looks.

### 4.4 Color

- Tokens only. Every color in CSS comes from `:root`. A hard-coded hex or rgba outside `:root` is a **major sin**. Today `rgba(201,168,76,…)` (a different gold) is scattered through the CSS; it must become a token derived from `--gold`.
- Palette: black, two surfaces, white text, muted text, border, gold, gold-light (hover only), plus success and error colors for form messages.
- Gold is for the primary action and a few small accents (review stars, prices, focus rings). Not for words inside headlines, not for large blocks, not for body text.
- Muted text must still pass AA (4.5:1) on its background. 50% white on near-black is borderline; check it.
- Seasonal palettes (holiday) may only add one accent and must not touch the CTA color.

### 4.5 Imagery

- Real jobs only, shot in good light, horizon level, car filling the frame. Reshoot rather than use a weak photo.
- Consistent treatment: same crop ratios (16:9 hero, 4:3 cards, 1:1 thumbs), same subtle grade. No filters that change the paint color.
- Every image has a caption or alt text naming the vehicle, the service and, where true, the town.
- Before/after pairs: same angle, same light, side by side or a simple slider that works with a keyboard.
- File names describe the content: `2023-ford-f250-exterior-detail-vineland-nj.webp`.

### 4.6 Components

- **Buttons:** primary (gold fill, black text), secondary (outline), text link. Same height (min 48 px), padding, radius and font everywhere. Hover changes color only; no lifting, bouncing or glow.
- **Cards:** used only when the content is truly a set of comparable things (packages). Same padding, border and radius across the site.
- **Icons:** none by default. If needed, one line-icon set, one stroke width, one size, drawn or chosen to match Barlow's geometry. Never emoji.
- **Forms:** labels above fields (connected with `for`/`id`), 48 px inputs, visible focus ring, inline error messages in words.
- **Header:** logo left, 5 links or fewer, Book button right. Hamburger is a real `<button>` with `aria-expanded`.
- **Footer:** NAP, hours, service towns, service links, social links, legal entity. Same on every page.

### 4.7 Motion

- Allowed: fades and short slides (150 to 300 ms, ease-out) that answer something the person did, such as a menu opening, an FAQ expanding or a form confirming.
- At most one motion moment per page that nobody triggered (the hero photo change). Everything else stays still until touched.
- Hero slideshow: at most 5 photos, 6 s or slower, a visible pause control, no Ken Burns zoom when reduced motion is on.
- Not allowed: parallax, scroll-jacking, things flying in on scroll, looping attention animations, snow or confetti that covers content.
- `prefers-reduced-motion: reduce` turns off all non-essential motion, including autoplay.

---

## 5. The developer lens

The code should be small enough to read in one sitting and obvious enough that the next person can change it without fear.

### 5.1 Performance budgets

Measured on the home page and one service page, mobile, simulated 4G (Lighthouse / PageSpeed Insights). Breaking a budget is a **major sin**; failing Core Web Vitals is **mortal**.

| Metric | Budget | Target |
|---|---|---|
| Largest Contentful Paint | < 2.5 s | < 1.8 s |
| Interaction to Next Paint | < 200 ms | < 100 ms |
| Cumulative Layout Shift | < 0.1 | < 0.05 |
| Lighthouse mobile: Performance / Accessibility / Best Practices / SEO | 90 / 95 / 95 / 100 | 95+ / 100 / 100 / 100 |
| Total transfer before user scrolls | < 500 KB | < 350 KB |
| Hero (LCP) image | < 150 KB, WebP or AVIF, preloaded | < 100 KB |
| Any other image | < 120 KB, lazy-loaded below the fold | |
| HTML per page (uncompressed) | < 60 KB | < 40 KB |
| CSS total (uncompressed) | < 40 KB | < 30 KB |
| Our own JS (uncompressed) | < 20 KB | < 12 KB |
| Third-party scripts | GTM only (Formspree is a form POST, not a script) | |
| Requests before user scrolls | < 20 | < 15 |
| Web fonts | 2 files, self-hosted WOFF2 | |

### 5.2 Code rules

- **Keep it static.** Plain HTML, CSS and vanilla JS on GitHub Pages. No framework, no jQuery, no animation or slider library. Adding a dependency needs a written reason in the PR and Simon's OK.
- **Pages must work without JavaScript.** Content, links, prices and the form (it's a real POST) all work with JS off. JS only enhances.
- **No inline styles** except CSS custom properties that carry per-image data (like `--pos` focal points). No inline `onclick`; attach listeners in `main.js`.
- **No dead code.** Remove unused CSS selectors, old hero versions, placeholder logic (e.g. `src === null` gallery slots) and expired seasonal code.
- **Tokens first.** Colors, spacing, font sizes, line heights, radii, border widths, shadows and motion durations live in `:root` and are referenced by name. Consistency beats creativity at the component level: reuse a component before inventing a new one.
- **Every component has every state.** Buttons, links, inputs and toggles define default, hover, focus-visible, active, disabled, loading and error states before they ship.
- **Name things for what they are**, in plain English (`.booking-form`, not `.bx2`). Comments explain *why*, not *what*.
- **Shared parts stay identical.** Header, footer, floating contact and schema blocks are copied across 25 pages. Any change to one is made to all in the same PR, checked with a diff. If this keeps causing drift, add a tiny build step for includes, and only then.
- **One phone format** in links: `tel:+18565380407`, `sms:+18565380407`. Display format: (856) 538-0407.
- **External links** to social sites use `rel="noopener"` and only open a new tab when leaving the site.
- **Seasonal features** carry their start and end date in a comment and in the code that switches them, and are deleted within two weeks of ending.
- **Images:** every `<img>` has `width`, `height`, `alt`, and `loading="lazy"` unless it is the hero. Serve WebP or AVIF with a JPEG fallback only for Open Graph.

### 5.3 Reliability

- Forms show success and failure states in words. Success uses the same name as the button (button "Send booking request" → message "Booking request sent. Simon will text you within 15 minutes."). Failure says what happened and how to fix it, never apologizes vaguely, and always offers call or text.
- Field errors appear next to the field, in words ("Enter a 10-digit phone number"), not only as a red border.
- No broken links or 404s. Check all internal links on every PR that adds or renames a page.
- A custom `404.html` in the site's style that links to Book and Pricing.
- HTTPS enforced in GitHub Pages settings.

### 5.4 Accessibility (WCAG 2.2 AA)

- Contrast 4.5:1 for text, 3:1 for large text and UI borders.
- Every interactive element is reachable and usable by keyboard, with a visible focus ring. No keyboard traps (lightbox, menu).
- Semantic landmarks: `header`, `nav`, `main`, `footer`; buttons are `<button>`, links are `<a>`.
- Form fields have real `<label for>`s. Errors are announced (`aria-live`).
- Carousels have pause controls and labeled buttons.
- Alt text describes the car and service. Decorative images use `alt=""`.
- Page language set, one H1, logical heading order.
- Page still works at 200% zoom and at 320 px wide with no sideways scrolling.
- Anything that moves on its own for more than 5 seconds (hero slideshow) can be paused.
- Custom controls (menu button, FAQ, lightbox, slider dots) expose name, role and state (`aria-expanded`, `aria-pressed`, labels).
- Tested with keyboard only and with a screen reader (VoiceOver on iPhone) before a big layout change ships.

---

## 6. SEO, local search and AI visibility (agreed 2026-12-16)

### 6.1 Off-site (Simon's checklist, tracked here so it isn't forgotten)

- Google Business Profile complete: categories, services with prices, hours, service area towns, photos every week, a post every week.
- Ask for a review after every job (text with the direct review link). Reply to every review within 48 hours, in Simon's voice.
- Identical NAP on Google, Apple Maps (Business Connect), Bing Places, Yelp, Facebook, Instagram bio, BBB.

### 6.2 On every page

- Unique `<title>` under 60 characters: service + town + brand (e.g. "Ceramic Coating in Vineland, NJ | SB Autoworks").
- Unique meta description under 155 characters, ending with a reason to act.
- One H1 that matches the page's search intent.
- Canonical tag, Open Graph and Twitter tags, descriptive URL.
- At least one internal link to booking and to a related service or town.
- `LocalBusiness` (AutoDetailing / AutoWash) JSON-LD with name, phone, URL, area served, price range, payment, **opening hours**, **geo**, sameAs links and aggregate rating that matches the real Google count. `Service` schema on service pages, `FAQPage` where there's an FAQ.

### 6.3 Page strategy

- One page per service and per town. Town pages carry real local content: jobs done there, the drive time, local notes (shore salt for Ocean City, farm dust for Pittsgrove), a local review if we have one. Pages that only swap the town name are doorway pages and a **major sin**.
- Content answers real searches: pricing, ceramic vs wax, how long a detail takes, how often to detail, what paint correction can and can't fix.

### 6.4 Technical

- `sitemap.xml` lists every page with real `lastmod` dates; `robots.txt` points to it.
- AI crawlers allowed (GPTBot, ClaudeBot, PerplexityBot, Google-Extended). `llms.txt` kept in sync with prices, services and pages.
- Pages render all content without JavaScript.
- Google Search Console verified, sitemap submitted, coverage errors at zero.

---

## 7. Measurement and goals

The site exists to produce bookings. Everything else is a means to that.

### 7.1 What gets tracked (GA4 via GTM)

| Event | Fired by | Marked as key event |
|---|---|---|
| `generate_lead` (form_name: quote_request) | Quote form success | Yes |
| `phone_call` | Any `tel:` click | Yes |
| `text_message` | Any `sms:` click | Yes |
| `book_click` | Any "Book a Detail" button, with the page and position | No (funnel step) |
| `social_click`, `email_click` | Social and mail links | No |
| `gift_purchase_start` | Gift page buy button | Yes |

### 7.2 Goals

Baselines get set from the first full month of clean tracking, then these targets apply. Review monthly; revisit the numbers each quarter.

| Goal | Target |
|---|---|
| Contact rate (form + call + text ÷ sessions) | 5% or higher within 6 months of baseline |
| Mobile share of contacts that come from the sticky CTA | Tracked, rising |
| Time from form submit to Simon's reply | Under 15 minutes during business hours |
| Google reviews | +3 per month, 100% replied to within 48 h, rating 4.9+ |
| Map pack | Top 3 for "mobile detailing" + each of the top 5 towns |
| Core Web Vitals | Pass on every page in Search Console |
| Lighthouse | Budgets in 5.1 on every PR that touches layout or assets |

### 7.3 Monthly review (first week of each month)

1. Contacts by source and by page. Which pages produce bookings, which don't.
2. Search Console: queries, clicks, pages with errors.
3. Google profile: calls, direction requests, new reviews.
4. Open sins in the log and what's next.

---

## 8. Voice and copy guide

- Write like Simon talks to a customer: direct, friendly, specific. Short sentences.
- Lead with the outcome, then the proof, then the price, then the button.
- Numbers as numerals: "3 hours", "$165", "14 reviews".
- Name real things: car models, towns, products used.
- Say "we" for the business, "I" when Simon speaks for himself (about section, reply promise).
- No exclamation marks in headings. At most one per page anywhere.
- Every paragraph passes the read-aloud test (Law 0).

---

## 8.5 How the work gets done

These come from the superpowers and design skills Simon uses, and apply to every person or AI working on the site.

- **Plan before touching many pages.** Any change that hits more than 3 files starts with a short written plan: what changes, which files, how it will be checked. Simon sees the plan in the PR description.
- **Find the cause before fixing.** When something is broken, reproduce it and find the root cause first. No guess-and-patch.
- **Evidence before claims.** Nobody says "done", "fixed" or "fast" without proof from that same session: Lighthouse numbers, screenshots at 375, 768 and 1280 px, the link-check output, the schema validator result. "Should work" is not evidence.
- **Critique in a fixed order.** Every design review covers: first impression in 2 seconds (what does the eye hit first, is that right), usability, visual hierarchy, consistency, accessibility. It also names what already works, so good things don't get "fixed" away.
- **Review before merge.** Every PR gets read by someone (Simon, or a separate review pass) before it merges. Review comments get checked against the code before they're acted on.
- **Copy gets the same care as code.** Every button, error, empty state and confirmation is written on purpose: clear, short, consistent words for the same thing everywhere, and human.

## 9. Pre-merge checklist

Copy this into every PR description and tick it.

- [ ] Passes all five Law 0 tests (swap, read-aloud, squint, detail, proof)
- [ ] No banned visual, copy or code tells
- [ ] Booking reachable in 3 taps from every changed page; sticky CTA works
- [ ] One gold button per viewport; button labels match section 3
- [ ] Only tokens used for color, spacing, type
- [ ] Prices, phone, review count consistent in copy, forms, schema, `llms.txt`
- [ ] Tested at 375 px, 768 px, 1280 px; tap targets 44 px+
- [ ] Keyboard-only walk-through done; focus visible; contrast checked
- [ ] Lighthouse mobile scores and budgets in 5.1 met (paste the numbers)
- [ ] Works with JavaScript disabled
- [ ] Unique title/meta/H1; schema validates (Rich Results Test)
- [ ] Internal links checked; no 404s
- [ ] Header/footer changes copied to all pages
- [ ] Evidence attached: Lighthouse numbers and screenshots at 375 / 768 / 1280 px
- [ ] Sins fixed by this PR are marked fixed in the log

---

## 10. The sin log

Audits record sins in `SINS.md` at the repo root, in this format:

| # | Rule | Page | Sin | Severity | Fix | Status |
|---|---|---|---|---|---|---|
| 1 | C9 | All pages | Nav has 9 links plus an emoji | Major | Cut to Services, Pricing, Our Work, Gifts, FAQ + Book | Open |

Rules for the log:

- Mortal sins are fixed before any new feature work.
- Each fix PR references the sin numbers it closes.
- When the same kind of sin shows up three times, add or sharpen a rule here so it stops happening.

---

## Changing this playbook

This file is the standard, not a suggestion. To change a rule, open a PR that edits this file and says why. Once Simon merges it, the new rule applies and any page that now breaks it goes into the sin log.
