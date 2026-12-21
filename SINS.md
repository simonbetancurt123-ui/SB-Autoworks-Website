# Sin log

Audit of sbautoworks.com against `PLAYBOOK.md`, 2026-12-16. Every finding below was checked in the repo code (all 25 pages) or measured with Lighthouse (mobile, simulated 4G) on the same code served locally. The live domain couldn't be reached from the audit machine, and Google Tag Manager didn't load in the test, so real-world speed is slightly worse than the numbers here.

Severity and fix rules are in PLAYBOOK.md, sections "Sin severity" and 10. Items marked **(approved)** are the four changes Simon approved on 2026-12-16.

## Measured baseline

| Page | Performance | Accessibility | Best practices | SEO | LCP | Page weight |
|---|---|---|---|---|---|---|
| Home | 76 | 84 | 96 | 100 | 4.7 s | 2,880 KB |
| Signature Detail | 84 | 91 | 96 | 100 | 3.8 s | 416 KB |
| Vineland town page | 95 | 91 | 96 | 100 | 2.9 s | 390 KB |
| Pricing | 96 | 84 | 96 | 100 | 2.0 s | 252 KB |

Budgets: Performance 90, Accessibility 95, LCP under 2.5 s, under 500 KB before scrolling.

## What already works (keep it)

- Real photos of real customer cars, named by model. The hero BMW photo is strong.
- Real Google reviews with first names, and a real count (19) that matches across copy, schema and `llms.txt`.
- Prices are public ("from $115"), and match across pages, form, schema and `llms.txt`.
- Town pages have real local content (roads, salt, a local job and review). About half their text is unique, so they aren't doorway pages.
- Call and Text buttons stay at the bottom of the screen on phones.
- Call, text, social and form events already go to GTM.
- LocalBusiness, Service and FAQ schema, `llms.txt`, sitemap and robots are in place. SEO scores 100 everywhere. Layout shift is near zero.

## The log

| # | Rule | Where | Sin | Severity | Fix | Status |
|---|---|---|---|---|---|---|
| 1 | Law 0 | All 25 pages | Emoji used as icons: 💰 📅 📞 💬 🎁 🛡 ⚡ 🚿 💎 🔬 🚨 😍 on buttons, package cards, the floating menu and the mobile bar | Mortal | Remove. Use words, or one small hand-drawn line-icon set for call/text only | Fix in #13 |
| 2 | Law 0 | All pages | Generated-site chrome: an arrow (→) 115 times on buttons and links, ALL-CAPS tracked labels above every section (62 uppercase rules), middle-dot strings ("Mobile Car Detailing · South Jersey"), one gold word in every H1 (25 pages), "01 02 03 04" numbers on Why Us, which isn't a sequence | Mortal | Strip arrows and dots, keep uppercase only for H1/H2, set headlines in one color, drop the numbers | Fix in #13 |
| 3 | Law 0, 4.7 | All pages | Floating gold button with a pulsing ✦ that opens "💰 Save Up to 40%" and "📅 Book Now" | Mortal | Delete it. The sticky bar (#6) replaces it | Fix in #13 |
| 4 | 5.1 | Home | Home page is slow on phones: LCP 4.7 s, 2.9 MB. Photos are 190 to 380 KB each with one size for every screen. Hero photo is 287 KB | Mortal | Resize every photo to 3 widths (640/1280/1920) with `srcset`, hero under 120 KB, cut the slideshow to 5 photos | Fix in #14 |
| 5 | C9 **(approved)** | All pages | Nav has 10 links (Gifts 🎁, Services, Pricing, Book Now, Save 40%, FAQ, Reviews, Gallery, Why Us, plus Get a Quote) | Major | Services, Pricing, Our Work, FAQ, Gifts + Book a Detail button | Fix in #15 |
| 6 | C1, C2, section 3 **(approved)** | All pages | The main action has 7 names: "Get a Quote" (114), "Book Now" (23), "Book a Detail", "Book Your Detail", "Book My Detail", "Book your detail" | Major | "Book a Detail" everywhere. "Get a Quote" only on Disaster and Ceramic | Fix in #15 |
| 7 | 4.3 **(approved)** | All pages | Seven font weights loaded from Google Fonts. They block the page from showing for about 1.9 s on phones | Major | Self-host Barlow Condensed 700 + Barlow 400 | Fix in #14 |
| 8 | C10 **(approved)** | Home `#book` | Form has 6 required fields, email is required, chosen service isn't prefilled, labels aren't linked to fields | Major | Required: name, phone, vehicle, service, town. Email optional. Prefill from the button clicked. Link labels | Fix in #15 |
| 9 | C2 | Home, phone | First screen on a phone shows a gold "Get a Quote", a gold "Shop Gifts", a red Christmas chip and the bottom bar, but the "Book a Detail" button and the headline sit below the fold | Major | One gold button per screen. On phones, headline and Book button visible without scrolling | Fix in #15 |
| 10 | C2, C3 | Home | Offers compete: 10% off email signup, Save 40% plan, $25 gift bonus, countdown timer, all on one page | Major | Keep one offer at a time near the bottom. Drop the email popup bar unless it's producing bookings | Fix in #15 (top banner and hero chip removed; 10% email bar kept at the bottom) |
| 11 | 2.2 | Whole site | No photo or story of Simon anywhere. Customers name Simon and Shannon in reviews, but the site never shows them | Major | Short "Who's coming to your driveway" section with a real photo of Simon at work and 3 to 4 sentences in his voice | Waiting on Simon: photo and a few sentences |
| 12 | 2.2 | Whole site | No before/after photos | Major | Shoot 4 to 6 before/after pairs, same angle and light | Slider built in #15; waiting on Simon's photos |
| 13 | 2.1 | FAQ, package pages | Unanswered: what if it rains, deposit and cancel/reschedule policy, what if I'm not happy, hours, how to get ready. Package pages don't say how long each package takes (only "about 3.5 hours" in the FAQ) | Major | Add the answers Simon actually gives customers, plus a time range per package | Fix in #15 (package durations still need Simon) |
| 14 | 5.4 | All pages | Menu button is a `<div>` (can't be reached by keyboard, no open/closed state). Lightbox has no keyboard support. Hero slideshow can't be paused. 39 inline `onclick` handlers | Major | Real `<button>` with `aria-expanded`, Esc and arrow keys in lightbox, a pause button, move handlers into `main.js` | Fix in #16 |
| 15 | 5.4 | Home, Pricing | Contrast fails: "how it works" step numbers at 1.13:1, Instagram link at 2.28:1. Muted text at 50% white is borderline. Two dropdowns have no label | Major | Raise muted text to at least 4.5:1, label every select | Fix in #16 |
| 16 | 4.3 | styles.css | 42 different font sizes, 106 different padding/margin values, 30 text rules below 14 px (down to 10 px) | Major | Move to the type scale and spacing scale in PLAYBOOK 4.2 and 4.3 | Fix in #16 |
| 17 | 4.4 | CSS, HTML | Two golds: `--gold` #ffbd59 and an older #C9A84C used 34 times as rgba. About 90 hard-coded colors outside the tokens | Major | One gold, every color from `:root` | Fix in #16 |
| 18 | Law 0 copy | All pages | 303 em-dashes (72 on the home page). Reads as machine-written | Major | Rewrite with periods; one dash per paragraph at most | Fix in #13 |
| 19 | 5.2 | All pages | 100+ images without width/height; 363 inline style attributes | Major | Add dimensions; move styles to CSS (keep only `--pos` focal points) | Fix in #14 (sizes) and #16 (inline styles) |
| 20 | 6.2 | Schema, all pages | LocalBusiness schema has no opening hours and no geo coordinates | Major | Add hours matching Google profile, and Vineland coordinates | Fix in #15 |
| 21 | 6.2 | 24 pages | Meta descriptions over 155 characters on 24 pages; titles over 60 on 6 (gift page title is 88) | Minor | Trim | Fix in #16 |
| 22 | 5.2 | All pages | Phone links in two formats (`tel:8565380407` 27 times, `tel:+18565380407` 28 times) | Minor | All `tel:+18565380407` | Fix in #14 |
| 23 | 5.3 | Site | No 404 page | Minor | Add `404.html` in the site style with Book and Pricing links | Fix in #16 |
| 24 | 4.7, Law 0 | Home, Gift | Holiday extras: snow animation over the hero, countdown timer, red chip, banner. Fine for now, but all of it has to switch off Jan 1 and the code deleted by mid-January | Minor | Confirm switch-off Jan 1; delete `holiday.css` and holiday markup by Jan 15 | Switches off Jan 1; delete code by Jan 15 |
| 25 | 6.4 | sitemap.xml | 23 of 25 pages show a last-updated date of Nov 5, even though they've changed since | Minor | Update dates when pages change | Fix in #16 |
| 26 | 2.3 | All pages | Text links open messages with no prefilled text | Minor | `sms:+18565380407?&body=Hi Simon, I'd like to book a detail for my ...` | Fix in #15 |
| 27 | 3 (button labels), C10 | Home, Pricing | Pricing page's main button said "Request This Quote" and its form "Send My Quote Request" for the same action as Book a Detail. Home package cards had no way into the booking form with that package picked | Major | "Book a Detail" / "Send Booking Request" on Pricing; a "Choose [package]" link on every home card that prefills the form and shows the price | Fixed in booking-pricing-gift PR |
| 28 | 5.1 (own JS) | Pricing | The quote builder (`estimator.js`, 21.6 KB) plus `main.js` (13.2 KB) is 34.8 KB of our own JS on the pricing page, over the 20 KB budget. The old inline builder was already over it. Lighthouse mobile is still 98 | Major | Split `main.js` so the pricing page only loads what it uses, or ship a minified copy with the price sheet kept readable | Open (logged in the quote builder PR) |
| 29 | 5.1 (CSS) | Pricing | `styles.css` (39.8 KB) plus `pricing.css` (13.8 KB) is 53.6 KB on the pricing page, over the 40 KB budget. `styles.css` alone is back under 40 KB after the old calculator styles were removed | Major | Move home-only rules out of `styles.css` into a home stylesheet | Open (logged in the quote builder PR) |
| 30 | Law 0, C2 | Home, maintenance plan page, Pricing | Maintenance plan copy promised "up to 40% off" a full package every visit, with a six-step numbered grid (01 to 06), an emoji, a "Members Only" badge and a glow CTA. The plan doesn't work that way any more | Major | Two levels (Maintenance, Maintenance Plus) with a per-visit price table, plain perks list, no numbered markers | Fixed in the quote builder PR |
