# MAISON VÉRA — Winter Issue

## Audit and references

The existing Persian/RTL App Router storefront has a local catalog and a client-side cart/wishlist provider. Its opening combined an animated aurora, cursor-tracking controls and glass buttons; arrivals were seven non-shoppable panels tied to three viewport heights of vertical scroll. The mobile navigation and listing filters were visual overlays without native modality. Campaign and product paths pointed at files not present in the checkout. The private-preview gate prevented a visual baseline audit, so these findings come from the repository.

- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): reviewed resilient text/RTL guidance and its IME example. Keep Persian copy at normal tracking, retain native search editing, and check narrow and enlarged-text layouts. Its prescribed font pairings and effects are not a fit for this existing identity.
- [Awesome DESIGN.md — Saint Laurent analysis](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/ysl/DESIGN.md): studied the portrait packshot, minimal masthead and alternation between catalog and campaign. Borrowed the restraint, not its monochrome palette, all-caps treatment or branding.
- [GoogleChrome Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance/blob/main/skills/modern-web-guidance/guides/ui-components/navigation-drawer.md): compared the native dialog and swipe-driven drawer examples; chose the modal top-layer behavior, not the experimental swipe-to-dismiss implementation. Scroll snap is a better fit for the product rail.
- [Frontend Resources](https://github.com/codesandtags/frontend-resources): used the accessibility, CSS and browser-testing index to identify concrete references, particularly the [WAI-ARIA disclosure example](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/) for real links, Escape and ordinary tab order.
- [shadcn/ui Sheet source](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/sheet.tsx): useful example of a named, dismissible sheet. Native dialog provides the behavior here without Radix, a second token system or a component library.
- [Vercel Commerce grid tile](https://github.com/vercel/commerce/blob/main/components/grid/tile.tsx) and [gallery](https://github.com/vercel/commerce/blob/main/components/product/gallery.tsx): compared media/caption separation, responsive image sizes and accessible view selection. Kept local gallery state rather than adding URL updates for each thumbnail.

These references informed decisions only. No third-party code, fonts, assets or CSS were copied from them; no new dependencies were added.

## Design system

- Warm paper and bone for commerce; espresso for the atelier spread; muted tobacco for emphasis and selection. Colors are Tailwind semantic tokens in `app/globals.css`.
- Vazirmatn for all Persian UI and display copy; Latin-subset Playfair Display for the wordmark and editorial plate only. Tracked Latin metadata is isolated with `dir="ltr"`; Persian runs keep natural joining.
- The homepage follows the order of an issue: opening spread, collection doors, shoppable arrivals, atelier feature and service notes. Photos never carry the only copy or action. Typed plates stand in for absent photos without changing data or displaying fabricated product photography.
- Fluid gutters and section spacing live in `app/editorial.css`. Phones use a single-column cover, two-column shop grids and a partially visible next rail item. Tablets get a composed two-column spread and three-up grids; desktop adds a collection disclosure and four-up rail.
- Use a short hover or focus transition only where it communicates state. The arrivals feature uses the Hover.dev vertical-scroll-driven horizontal track in a three-viewport sticky section; reduced-motion visitors see a static grid. View-based reveals are feature-gated.

## QA checklist

At 320–390px, 768–820px and 1280–1440px: check no page-level horizontal scroll; check both winter links and the woman/man routes; browse the latest-product rail to both ends. At desktop check collection disclosure, Tab and Escape. At tablet/phone check drawer/light-dismiss, filter application and focus restoration. Check search result counts and reset, save and unsave across reload, gallery thumbnails/lightbox, size-guide hash, color and size selection, cart quantities, removal and shipping totals. Verify the gallery and editorial crops again when the original photography becomes available.

Account, checkout, newsletter and support backend behavior remains as in the demo; a working account or payment service is out of scope.
