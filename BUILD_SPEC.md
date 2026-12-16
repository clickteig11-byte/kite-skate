# KITE SKATE — Build Specification (`04-kite-skate`)

- **Niche:** Streetwear Skate Shop
- **Hero Headline (Live HTML on z-10):** `BUILT TO SHRED.`
- **Subline:** 7-ply Canadian maple decks
- **Primary CTA:** `SHOP DECKS →`
- **Transparent Top Nav (NO solid background):** Left: `KITE SKATE // DECKS` | Right: `DECKS, APPAREL, BAG (0)`

## Assets in This Folder
- **reference**: `hero-ref.jpg`
- **foreground_png**: `fg-skate-decks.png`
- **background**: `CSS sunlit raw concrete studio gradient (#E5E5E2 to #CFCFCB) with subtle noise grain`

## Color Palette
- **bg**: `#DFDFDC`
- **text_primary**: `#0D0D0D`
- **accent_cta**: `#E63B14`
- **button_text**: `#FFFFFF`

## Typography
- **Display Font:** Anton / Bebas Neue / Oswald Heavy, ultra-condensed jet-black spanning 94vw
- **UI Font:** Space Grotesk Bold, uppercase

## 3-Layer Z-Index Stack (Mandatory)
- z-0: Sunlit concrete studio wall + floor gradient
- z-10: Massive condensed black 'BUILT TO SHRED.' headline spanning edge-to-edge
- z-20: Transparent PNG cutout (fg-skate-decks.png) of the 5 illustrated decks overlapping the lower half of the typography
- z-30: Transparent top nav (no solid bar, no white strip!) + vermilion-orange rectangular CTA 'SHOP DECKS →' bottom-left

## Scroll & Interactive Behavior
Scroll-driven horizontal deck parallax & quick-view modal for each of the 5 signature decks (Lightning Skull 8.25, Barbed Green 8.0, Eagle Kite 8.5, Tag Gold 8.25, Punk Checker 8.125) with grip-tape & size selector.

## QA Checklist
- [ ] Top navbar is 100% transparent over the hero background (no solid header strip).
- [ ] Giant display text is live HTML/CSS on `z-10`, physically overlapped by the transparent PNG cutout on `z-20`.
- [ ] Exact headline spelling verified (`BUILT TO SHRED.`).
- [ ] Smooth 60fps scroll parallax + interactive cart/configurator below the fold.
- [ ] Responsive on desktop (1440px) and mobile (390px) with zero horizontal overflow.
