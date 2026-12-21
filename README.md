# The Pink Edit — Square Online integration (review draft)

**Do not deploy before owner approval and Square checkout/shipping verification.**

This is a static GitHub Pages site; no build command, backend, or Square API keys are required. The public domain, CNAME, .nojekyll, workflow and all imagery are unchanged.

## What changed
- Home / Shop navigation; all primary shopping links go to Square Online, opening in the same tab.
- Sticky, responsive shipping announcement (“FREE SHIPPING ON ORDERS OVER $99”) and CAD shipping note on shopping promotions. These are display messages only.
- Removed the old 12-card catalogue, Etsy catalogue shopping links and Amazon-coming-soon CTA from the public storefront; the original uploaded ZIP and local baseline commit retain the original HTML, content and assets.
- Moved the former catalogue's editorial “Why The Pink Edit?” and four values to `our-story.html`, preserved as a standalone page without a footer navigation link. Existing home content remains in its original order.
- Updated the homepage tagline to “Quiet Luxury for Everyday Living” and footer tagline to “Block-printed. Honestly sourced. Made for Luxury living.” Restored the original Etsy icon beside Facebook, Instagram and email; the footer navigation and policy enquiry links and note were removed as requested. No policy terms were invented.
- Adjusted text and CTA colours to deeper complementary shades for contrast while preserving the dusty pink/cream brand palette.
- All original photos, icons, video and unused scripts are retained. The original hero references a missing optional SVG. The preview uses a cream gradient. If the SVG exists in the real repository, retain it and add `has-original-background` to the homepage hero section to restore the existing artwork.
- The original WebP logo, four WebP carousel images and lazy-loading craft photo remain in use. Original image binaries were not re-encoded to avoid loss of detail.

## Files modified / added
- `index.html` — homepage, navigation, footer and direct shopping links; catalogue removed.
- `assets/css/styles.css` — additive responsive header, announcement, footer and accessibility styles.
- `assets/js/main.js` — link initialization, fallback route, legacy hash handoff.
- `assets/js/shop-config.js` — single store URL configuration value.
- `our-story.html` — preserved editorial content from previous catalogue.
- `shop.html` — local handoff route for historical/fallback links.
- `README.md` — instructions and launch checklist.

## Square URL configuration
Open `assets/js/shop-config.js`. Edit only `SQUARE_STORE_URL`.
The review version uses the actual requested hostname `https://thepinkeditca.square.site/` rather than the generic placeholder. The public storefront opened successfully on December 21, 2026 and displayed 15 item results in CAD. To use a placeholder instead, set the variable to `https://YOUR-SQUARE-STORE.square.site`. Restore the confirmed public address before going live.

## Local preview
Extract the ZIP and change into the `the-pink-edit` folder. For a local preview run:
```sh
python3 -m http.server 8000
```
Open http://localhost:8000. Do not use the production domain for preview. The link targets are configured for the verified Square store. No JavaScript-enabled navigation depends on an Etsy link. With JavaScript disabled, the local shop fallback provides an email enquiry rather than an automatic redirect.

## Publish after owner approval only
1. In your original GitHub repository, create a new branch named `square-online-integration` from the current production `main`. Ensure the latest live version still matches the uploaded snapshot; reconcile differences before copying.
2. Copy the seven listed files from this archive to matching paths in that branch. Do not delete non-listed files or replace the full repository, especially if it has files missing from the ZIP.
3. Review the branch diff. Confirm CNAME, workflow, .nojekyll and image assets are unchanged. Verify social links, shipping promotion and Square URL.
4. Open a pull request to main. Review and merge only after the owner explicitly approves the tested preview.
5. The existing GitHub Pages workflow deploys on push to main. Check the Actions tab for a successful deployment and Settings > Pages for status. Do not manually run workflow_dispatch before approval.
6. Verify https://www.thepinkedit.ca/ on desktop and mobile. Click each Shop link, test a real checkout test scenario and verify the advertised shipping rule before public promotion.
7. If rollback is needed, revert the integration merge commit; no DNS changes are required.

## Manual Square Dashboard launch checklist
- Confirm the free Square Online site/subdomain and publish it when ready.
- Configure brand/logo and store appearance where supported by the free tier.
- Load product names, descriptions, photos, variants, prices, stock and fulfilment details.
- Set CAD, applicable taxes, payment and payout settings.
- Configure shipping regions, paid rates and free shipping for orders OVER $99 CAD; confirm whether threshold excludes tax/discounts and verify test carts below, at and above $99.
- Approve shipping, return, privacy and terms content and publish approved policies in Square. The owner requested removal of policy enquiry links from the GitHub footer.
- Test product visibility, stock changes, cart, checkout, confirmation email, shipping rates and order fulfilment.
- Verify actual live Square URL and final website links.

## Initial review QA results (December 21, 2026, before footer revision)
- Desktop Chromium browser preview inspected at a 1363 px viewport. All homepage images, including the lazy-loaded craft image, loaded successfully; no horizontal overflow.
- Responsive same-origin browser frames at 768, 390 and 320 px widths displayed the announcement and Shop navigation with no horizontal overflow. All five home shopping links resolved to the same HTTPS Square URL.
- Story page navigation opened successfully and returned to Home; all three story shopping links resolved to Square.
- Clicking the actual main Shop navigation opened the live Square storefront; 15 results and CAD prices were visible. No purchase or checkout entered.
- Shipping threshold and policy content are not verified. Final release needs Square shipping tests and approved policy links.
- The supplied repository is buildless. Static document, asset, routing and JavaScript syntax tests were run. GitHub Actions deployment was intentionally not triggered and must be verified after approved merge.

## Owner-requested footer and tagline revision
- Static validation confirms four footer social links on each page, no footer navigation or policy note, unchanged Square CTAs, and retained cream/charcoal shipping announcement. The earlier browser QA predates this revision.
