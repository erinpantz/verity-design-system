# Changelog

Every release of Verity, newest first. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/): while Verity is below 1.0, a breaking change gets a new minor version (0.x.0), and everything else, new features included, gets a new patch version (0.x.y). Breaking changes are always listed under **Removed** or marked **Breaking**.

Sites install Verity by tag (for example `github:erinpantz/verity-design-system#v0.3.0`), so a site only changes when it moves to a new tag on purpose.

## [0.11.8] – 2026-12-10

Two components for the site’s articles: a list of them, like “Musings” on Playground, and the top of each article’s page.

### Added

- **ArticleItem** (Content blocks): one article in a list. Its title is a `Link` in a `Heading` (`h3` by default, or `headingLevel={2}`), so it takes the heading’s text style, keeps Link’s underline, states, and focus ring, and goes through `LinkProvider`, in the same tab. Only the title is a link, so the link’s name is just the title. Then its date and an excerpt (`body-lg`, `color/content/subtle`), which ArticleItem never shortens. It’s a row at or above `article-item/stack-width` (800), measured on the item itself, and stacked below it, with the text at most `article-item/text-max-width` (600). A page puts each one in an `<li>` of a `VerticalStack as="ul" gap="none"`, as with ExperienceItem.
- **ArticleHeader** (Content blocks): the top of an article’s page, a `<header>` with the title as the page’s `<h1>` (`heading-1`, quieter than CaseStudyHeader’s display title), then the date, `spacing/sm` apart, at most the content column wide.
- **Dates:** both take `date` as `YYYY-MM-DD` and render a `<time dateTime="2026-12-10">Dec 10, 2026</time>`, in `meta-default` and `color/content/subtle`, formatted by one shared helper in US English and in UTC, so the day never shifts with the reader’s time zone. A date that isn’t `YYYY-MM-DD` shows as written rather than breaking the page.
- **Tokens:** `article-item/stack-width` and `article-item/text-max-width`, from Figma.

### Changed

- **ExperienceItem:** its layout (the top border, `padding/lg`, and the row or stack) is now an internal piece, `SplitItem`, shared with ArticleItem, so the two lists can’t drift apart. Each keeps its own tokens. ExperienceItem looks and behaves exactly as before: its stories match pixel for pixel at every breakpoint, in both themes.

## [0.11.7] – 2026-11-25

ExperienceItem’s description can link to proof of a role’s work.

### Added

- **ExperienceItem:** `description` takes the same content as Hero’s `intro`: one paragraph, or several as a list, and a paragraph can hold inline content, text with a `Link`, `<em>`, or `<strong>` in it. Links take the description’s `body-lg` and keep Link’s own colors, underline, and focus ring. Whether a link opens in a new tab is up to each `Link` (`opensInNewTab`), not ExperienceItem. Descriptions written as a string or a list of strings work exactly as before. Its docs page covers the content model and the contrast in both themes, with a “With links” story.
- **`Paragraphs`:** the type of Hero’s `intro` and ExperienceItem’s `description`, exported so a site can type its own content with it. Both components render it the same way, with one shared helper, so they can’t drift apart. Hero looks exactly as before.

## [0.11.6] – 2026-11-20

Button’s `onClick` works on links too.

### Changed

- **Button:** with `href`, `onClick` now runs on the link, before it’s followed, as on BackLink, so a handler can call `event.preventDefault()` and handle the click itself, like the résumé page’s Download opening the share sheet in a Home Screen web app. It used to be dropped. Its type covers both elements (`MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>`), and handlers written for a `<button>` still type-check. A link Button without `onClick` works exactly as before. Its docs page has a short example.

## [0.11.5] – 2026-11-20

What the site’s new résumé page needs: a Download action floating in focused mode’s top-right corner, opposite a BackLink that now says “Back” and can go back in the history.

### Added

- **Icons:** `icon/download`, an arrow down onto a tray, a stroke icon like `icon/back`.
- **Button:** `background="scrim"`, BackLink’s look (the scrim, no visible border, the press fill, and the lift with `shadow-md` on hover and focus), for a button that floats over pictures or scrolling content. Secondary default only, as in Figma: scrim on any other variant or color is a type error. And `download`, with `href`: the browser saves the file instead of opening it, so a visitor in a Home Screen web app isn’t stuck in an opened PDF. Not with `opensInNewTab`. Its docs page has a Background section and the download option, with stories over a picture and on the page.
- **Button on a scrim, matching BackLink:** the label and icon are `--verity-color-content-default` (white) in every state except disabled, which keeps secondary’s disabled color, and at `md` the icon is `--verity-icon-size-sm` (20). Other sizes keep Button’s own icon size. Figma’s scrim variants match.
- **Shell:** `action`, an optional element in focused mode’s top-right corner, the back link’s mirror image: the same insets and safe area, fixed as the page scrolls, and right after the back link in the tab order. Its docs page and stories show it with a “Download” Button on a scrim.
- **BackLink:** `onClick`, passed to its link, and through Shell’s `backLink`, so a site can go back in its history instead when the previous page is on the site. It stays a real link to `href`, the page above, for visitors who arrived from outside, before JavaScript loads, and in a new tab. Its docs page shows how, with React Router.
- **Image:** `shadow` (`sm`, `md`, or `lg`, from the shadow tokens), around its rounded box, none by default. And `aspectRatio="3:4"`, Verity’s first portrait ratio, for a page of paper like the résumé. Its docs page and stories show both.

### Changed

- **BackLink and Shell:** “Back” is the label in every example, and Shell’s default back link says “Back” instead of “Portfolio.” Its docs no longer say a back link goes to the page above: a click returns to the previous page when the site handles it.

## [0.11.4] – 2026-11-19

Storybook’s Introduction is written for visitors.

### Changed

- **Introduction:** it now opens for the people who’ll arrive from the site, like hiring managers and designers: what Verity is, why Erin built it (with a link to the case study, How I built my design system with AI), and how to explore it, through the Guidelines, the Foundations, and each component’s Docs page, the Theme menu, and the Accessibility panel. The setup sections follow under a new For developers heading, each one level down, unchanged.

## [0.11.3] – 2026-11-19

ProjectCard’s arrow moves onto the thumbnail, so it’s on screen as soon as any of the card is, and the title gets a smaller size of its own, so cards are shorter.

### Added

- **Tokens:** `project-card/title/font-family`, `font-weight`, `font-size`, `line-height`, and `letter-spacing`, ProjectCard’s own title tokens. They point to `heading-1` on XL and Large (48/56) and `heading-1-mobile` on Medium and Small (40/48), so `heading-1` keeps meaning the page title. `npm run tokens` now reads Typography Tier 2 when it writes the container widths, since a Tier 3 token can point to a typography token.

### Changed

- **ProjectCard:** the arrow is now in the thumbnail’s top-right corner, inset `--verity-spacing-xs`: `IconButton` with `as="span"`, `background="scrim"`, size `md`, and the `forward` icon, above the picture and still while it zooms. It takes the hover fill while the card is hovered or focused and the pressed fill while it’s pressed, and stays hidden from screen readers; the card is still one link named by its title. The → under the title is gone. The title uses the new `project-card/title/*` tokens instead of `display-sm`, so long titles take a line fewer and cards are about 150 shorter on XL and Large and 130 on Medium and Small. Its props are unchanged.
- **ProjectCard docs:** the Arrow, States, Space, and In Figma sections describe the new arrow and the title’s tokens.

## [0.11.2] – 2026-11-19

Focus lands on the new page after a page change, including from the phone menu.

### Added

- **Shell:** `focusPageStart()`, which moves focus to the page’s heading, the first `h1` in Main, after a page change in the app, so a screen reader announces the new page by name (VoiceOver: “Profile, heading level 1”), not “main.” The heading gets `tabindex="-1"` and no focus ring, since it isn’t a control. With no `h1`, focus goes to Main. It doesn’t scroll. A site calls it after each page change except the first load, in place of focusing `<main>`; Shell’s docs show how.

### Fixed

- **NavOverlay:** after following one of its links, focus no longer lands back on the menu button. While the menu was open, the page behind it couldn’t take focus, so the site’s move to the new page came too early, and as the dialog closed, focus went back to the menu button. Now NavOverlay sends focus to the new page’s heading with `focusPageStart()`. Closed with the back button, Escape, or a link with a modifier key, focus still returns to the menu button. Its docs say so.

## [0.11.1] – 2026-11-19

Grid gets an xl gap.

### Added

- **Grid:** `gap="xl"`, `--verity-spacing-xl` (56 on XL and Large, 40 on Medium and Small) between items and between rows, the same space Section puts between blocks, for cards with a lot of padding, like ActionCard. Its docs page explains when to use it, with a new story, and the `gap` control lists it.

## [0.11.0] – 2026-11-19

A new Footer made of cards, with two new components, IconTile and ActionCard. **Breaking:** Footer’s `callToAction` (with its `secondaryAction`) and `aside` props are gone; `cards` replaces them.

### Removed

- **Breaking — Footer:** `callToAction` (and its `secondaryAction`) and `aside`. The new `cards` prop replaces them. To upgrade, delete both from your Footer and pass `cards`: an `ActionCard` for each thing you want a visitor to do, each with `headingLevel={2}`. Your old call to action becomes a card whose actions are its Button and IconButton; the aside becomes a card of its own.

### Added

- **Icons:** `hand` (a stroke icon), `verity` (filled: the slanted dot from the Verity mark), and `music` (filled), on the 24 grid, in `currentColor`.
- **IconTile:** a new component under Media, an icon on a small colored tile, beside a heading. `icon`, and `color` (`accent-one` to `accent-six`) for its `--verity-color-background-accent-*` fill. The icon is `--verity-icon-size-lg` in `--verity-color-content-brand`, with `--verity-padding-xxs` around it and `--verity-border-radius-sm` corners, so it’s 48 square. It’s decorative, so the whole tile is hidden from screen readers.
- **ActionCard:** a new component under Content blocks, a card that offers something to do: a heading with an IconTile, a sentence or two (`body`, which can hold a `Link`), and its buttons (`actions`). `heading`, `headingLevel` (2 or 3, default 3), `icon`, `iconColor`, `body`, and `actions`. On `--verity-color-background-subtle`, with `--verity-padding-md` and `--verity-border-radius-md`. It fills the height it’s given, with the buttons at the bottom, so in a Grid row they line up across cards. The card isn’t a link; its buttons are.
- **ActionCard:** its body text is at most `--verity-action-card-text-max-width` (600) wide, so a card that wraps onto a row of its own and stretches across it keeps a readable line length. The header and the actions still span the card, so the tile stays in the top-right corner.
- **Button:** `tooltip`, a short hint on hover and keyboard focus. A disabled Button with a tooltip uses `aria-disabled` instead of `disabled`, so it stays in the tab order: keyboard users can reach it, see “Coming soon,” and screen readers hear the label, then the hint. Pressing it does nothing. The Footer’s Verity card needs it.
- **Tokens:** `action-card/text-max-width`, a Responsive Tier 3 width, 600 at every breakpoint.
- **Footer:** `cards`, ActionCards in a Grid (`itemWidth="lg"`, `fillRows`) at the Footer’s full wide width: three across on wide screens, one per row on phones, and in between two, with a card alone on the last row taking the full width. The copyright line follows, `--verity-spacing-md` below.

### Changed

- **Footer:** no fill, padding, or rounded corners of its own: the cards carry the surface. Its link color overrides moved to ActionCard, whose fill they were for. The tokens `footer/call-to-action/min-width`, `footer/call-to-action/max-width`, and `footer/links/min-width` are no longer used.
- **Docs:** the Footer’s page and stories show Erin’s three cards (Let’s chat, Verity with its button disabled and “Coming soon,” and Music). VerityMark’s and LinkGroup’s pages say nothing in the Footer uses them now. Shell, ThemeToggle, Link, LinkProvider, and NavItem no longer describe the old Footer.

## [0.10.2] – 2026-11-19

An edge on ThemeToggle, so the button stands out from the page.

### Added

- **Tokens:** `theme-toggle/color/border`, a Themes Tier 3 color that points to `color/border/subtle` in both themes.

### Changed

- **ThemeToggle:** a `--verity-border-width-sm` border in `--verity-theme-toggle-color-border`, on every state. The scrim alone is only about 1.1:1 against the page, so the button disappeared and the star seemed to float; the edge is about 1.9:1. A lighter fill would have pulled the star under 3:1, so nothing behind the star changes. The border is inside the button, as in Figma: it stays `control/size/md` square, with the star centered, and the focus ring stays outside it. Its docs page describes the edge.

## [0.10.1] – 2026-11-19

Buttons lift and grow on hover, like the cards. No prop changes.

### Changed

- **Button, IconButton, and BackLink:** on hover and keyboard focus, they rise by `--verity-motion-lift-sm`, grow to `--verity-motion-scale-hover`, and take `shadow-md`; pressed, they settle back down with no growth or shadow; disabled, none of it. No shadow at rest. The shadow fades over `--verity-motion-duration-fast`, and the lift and growth move over `--verity-motion-duration-playful`, both with the standard easing; each button’s colors are unchanged. Hover lifts only with a real pointer, and with reduce motion on there’s no movement, only the shadow. While raised, Button and IconButton keep their resting hit area, so the hover doesn’t flicker at the bottom edge. One shared rule (`Button/lift.module.css`) keeps the three in step. Not on the `as="span"` look or ThemeToggle. BackLink, which lifted with no shadow, now grows and takes the shadow on hover and focus too.
- **Docs:** Button, IconButton, and BackLink describe the lift in their States sections, and Button and IconButton have a new Motion section.

## [0.10.0] – 2026-11-19

A simpler Footer: no link groups, a second action, and an aside. **Breaking:** Footer’s `linkGroups` prop is gone.

### Removed

- **Breaking — Footer:** `linkGroups` and the layout that held them. With the nav fixed to the top of every page, the footer’s page links repeated what’s always on screen. What replaces them: `callToAction.secondaryAction`, for a second way to get in touch, like LinkedIn, and `aside`, for anything else on the right. To upgrade, delete `linkGroups` from your Footer, and move what you still need into those two. LinkGroup stays in the library, though nothing in Verity uses it now.

### Added

- **Icons:** `linkedin`, the LinkedIn “in” logo, one color, from LinkedIn’s brand assets.
- **VerityMark:** a new component under Media, the Verity mark (the slanted dot of its i) from `brand/verity-mark.svg`, in `currentColor`, hidden from screen readers. `size` (`sm`, `md`, `lg`) sets its height from the icon size tokens.
- **Footer:** `callToAction.secondaryAction` (`icon`, `label`, `href`, `opensInNewTab`), an IconButton right after the button, the same size, `--verity-spacing-xs` after it, with IconButton’s `none` background. Its label is its name and its tooltip.
- **Footer:** `aside`, anything else, on the right where the link groups were: top-aligned with the call to action, `--verity-footer-links-min-width` wide (never narrower than the call to action’s text, so it’s the full width on a phone), and wrapping below it as the links did. Its text takes the footer’s text style and link colors, and what it holds stacks `--verity-spacing-sm` apart.
- **IconButton:** `href` and `opensInNewTab`, so it can be a link (`<a>`) with the same look, as Button can. With `opensInNewTab`, its name ends with “(opens in a new tab).” The Footer’s second action needs it.
- **Docs:** Footer’s page covers the second action and the aside, with stories for a footer with and without each. IconButton’s page has a new section, As a link, with a story. VerityMark has its own page. LinkGroup’s page says nothing in Verity uses it now.

## [0.9.16] – 2026-11-18

Hero’s intro can hold links.

### Added

- **Hero:** each paragraph of `intro` can be inline content, not only a string: text with a `Link`, `<em>`, or `<strong>` in it. A list still means paragraphs, and the Hero still renders each `<p>`, so a paragraph can’t hold blocks. A `Link` in the intro takes `body-xl` from the text around it, and the link colors and focus ring for the Hero’s background, with no `color` passed. A string, or a list of strings, renders as before.
- **Link:** uses `--background-focus-ring` for its focus ring when a surface sets it, as Button does. Only Hero sets it, so no other Link changes.
- **Docs:** Hero’s page covers links in the intro (the link colors on each background, their contrast, and that a paragraph is inline only), with a new story, Intro with links. Link’s page says Hero sets its colors and focus ring, as Footer sets its colors.

## [0.9.15] – 2026-11-18

More space between ExperienceItem rows.

### Changed

- **ExperienceItem:** the space above and below each row is `--verity-padding-lg` instead of `--verity-padding-md`, in both layouts, as in Figma: 80 instead of 48 on XL, 80 instead of 32 on Large, 48 instead of 24 on Medium, and 40 instead of 24 on Small. The side padding, the top border, and the gaps inside don’t change. No props change.
- **Docs:** ExperienceItem’s Space table and the comment in its CSS say `padding/lg`.

## [0.9.14] – 2026-11-18

ExperienceItem’s description can have more than one paragraph.

### Added

- **ExperienceItem:** `description` takes a string, as before, or a list of strings, one per paragraph, the same as Hero’s `intro`. Each paragraph is its own `<p>` in `body-lg`, `--verity-color-content-subtle`, with `--verity-viewport-typography-body-lg-space-before` between them. A string renders as it always has.
- **Docs:** ExperienceItem’s page covers description paragraphs: when to use two, the space between them, and how Figma’s single text layer maps to a list of strings. A new story, Two-paragraph description, shows one.

### Changed

- **ExperienceItem:** the description’s lines break evenly (`text-wrap: pretty`), as Hero’s intro does, so a last line isn’t left with one short word. Only where lines break changes.

## [0.9.13] – 2026-11-18

Hero’s intro uses the headline’s color on every background.

### Changed

- **Hero:** the intro is `--verity-color-content-default` on the `subtle` and `brand` backgrounds too, as it has been on `default` since 0.9.12, instead of `--verity-color-content-subtle`, which looked faded next to the headline. On `knockout` it stays `--verity-color-content-knockout`. Since the intro now always matches the headline, it takes the Hero’s text color instead of a color of its own (the `--intro` property is gone). No props change.
- **Docs:** Hero’s colors-by-background table and the note about the intro say so. Every pair passes 3:1 for large text with room to spare; the closest is about 6.2:1, on the Red brand band.

## [0.9.12] – 2026-11-18

Hero’s intro reads better on the default background.

### Changed

- **Hero:** on the `default` background, the intro is `--verity-color-content-default`, the headline’s color, instead of `--verity-color-content-subtle`, which looked faded next to the headline; the size difference already sets them apart. `subtle` and `brand` keep the subtle intro, and `knockout` the knockout one. No props change.
- **Docs:** Hero’s colors-by-background table and the note about the intro’s color say so.

## [0.9.11] – 2026-11-18

Text renders thinner on macOS, closer to Figma.

### Changed

- **Global styles:** the root element sets `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`. Verity’s backgrounds are dark, and macOS’s default smoothing drew light text on dark heavier than it is, so Plus Jakarta Sans 400 looked thicker than in Figma. It only affects macOS browsers; every weight renders slightly thinner, and no tokens or weights change.
- **Docs:** the Typography page and the Imperfecto page explain the smoothing and why, so a future light theme revisits it.

## [0.9.10] – 2026-11-18

A new Content blocks component, ExperienceItem, for the list of roles on Erin’s Profile.

### Added

- **Tokens:** `experience-item/credentials-max-width` (600) and `experience-item/stack-width` (800). The stack width is added to the container widths `npm run tokens` writes out (`CONTAINER_WIDTHS` in `build-tokens.ts`).
- **ExperienceItem:** one role in a list of experience: the company, a `Heading` at `headingLevel` (3 by default), and its credentials: the title (`title-default`), the dates (`meta-default`, subtle), and a description (`body-lg`, subtle), at most `--verity-experience-item-credentials-max-width` wide. A top border in `--verity-color-border-subtle`, `--verity-padding-md` above and below, no background. Its own width decides its layout: a row at or above `--verity-experience-item-stack-width`, stacked below it. The root is a `<div>`; a page puts each item in an `<li>` of a `VerticalStack as="ul" gap="none"`. Exported with `ExperienceItemProps`.
- **Docs:** ExperienceItem has a docs page and stories under **Content blocks › ExperienceItem**: one item in a row, stacked, and with a long company name, and a list of three in a column and a wide Section.

## [0.9.9] – 2026-11-18

Hero’s intro can have more than one paragraph, and wraps its lines more evenly.

### Added

- **Hero:** `intro` takes a string, as before, or a list of strings, one paragraph each. Each paragraph is a `<p>` in `body-xl`, `--verity-viewport-typography-body-xl-space-before` apart (as a gap). A string renders exactly as before, and the space around the intro doesn’t change.

### Changed

- **Hero:** the intro wraps with `text-wrap: pretty`, so the browser avoids a lone short word on the last line and spreads the breaks more evenly. It only moves line breaks; browsers without it wrap as before.
- **Docs:** Hero’s page has an Intro section, with stories of a two-paragraph intro on its own and beside a photo, and says how two paragraphs look in Figma: one text layer with a paragraph break and `body/xl`’s paragraph spacing.

## [0.9.8] – 2026-11-18

Fixes a flash in the logo’s color cycle: with the pointer resting near the logo’s edge, tiny movements in and out flickered the letters between colors and white.

### Fixed

- **MainNav:** the home link’s hover and tap area reaches `--verity-spacing-xs` past the logo on every side (16px on XL and Large, 8px on Medium and Small), with an invisible layer, so a pointer near the logo’s edge still counts as hovering, and a click there goes home. The link’s size, its focus ring, and the nav’s layout don’t change, and the area never reaches the links or the menu button.
- **ErinTozourLogo:** when hover or focus ends, the wave keeps running for `--verity-motion-duration-fast` before the letters fade back, so a pointer that slips off and comes back within that time changes nothing visible. A real exit fades as before, 150ms later. With reduce motion on, the colors wait the same time. Docs for both are updated. No props change.

## [0.9.7] – 2026-11-18

The Erin Tozour logo lights up in a wave of the accent colors while its link is hovered or focused.

### Added

- **Tokens:** Core `duration/180`, and `erin-tozour-logo/duration/color-step` (`--verity-erin-tozour-logo-duration-color-step`), which points to it: 180ms, code only.
- **ErinTozourLogo:** inside a link that opts in, as MainNav’s home link does, the letters cycle through the six content accents (`--verity-color-content-accent-one` to `-six`, which follow the theme) while the link is hovered or has keyboard focus: a wave from left to right, every letter switching at the same moment, one step per `--verity-erin-tozour-logo-duration-color-step`, with no blend. Every letter takes its color at once, and fades back over `--verity-motion-duration-fast` when the hover or focus ends. With reduce motion on, the colors appear but don’t move. It’s all CSS. Each letter is numbered in reading order in `logoGlyphs.ts`. Anywhere else, the logo stays one color, and its size, accessible name, and look at rest don’t change. No props change.
- **Docs:** ErinTozourLogo’s page has a Color cycle section and stories with the logo in a link, held in its hover state. MainNav’s page describes the logo’s hover.

## [0.9.6] – 2026-11-18

NavIcon gets a mirrored hover pose, so Erin’s site can tip the Profile icon one way and then the other.

### Added

- **NavIcon:** a new pose, `hover-mirrored`: the hover pose tipped the other way. For Profile, every part turns −6.2° instead of 6.2°, and the sideways part of each move flips, so the bun slides left instead of right. Only Profile has a mirrored version so far; Portfolio and Playground show their usual hover pose for it. Moving between any two poses takes the same playful timing, and reduce motion still switches at once. The other poses, NavItem, NavCard, MainNav, and PageLoader don’t change.
- **Docs:** NavIcon’s stories show `hover-mirrored` for every icon, and its docs page describes the pose and its fallback.

## [0.9.5] – 2026-11-18

MainNav stays at the top of the screen as the page scrolls, so the way to the other pages never disappears on a long page. This reverses the earlier choice to let the nav scroll away.

### Changed

- **Shell:** in default mode, MainNav sticks to the top of the screen at every width and in every layout (`position: sticky`, so it works before JavaScript runs), on a solid `--verity-color-background-default`, without changing size. Once the page has scrolled away from the top, a divider (`--verity-color-border-divider` at `--verity-border-width-sm`) fades in along its bottom edge, at once with reduce motion on; without JavaScript, the nav still sticks, without the divider. The nav sits above the page’s content, a Hero’s Reel and a LayeredImage’s shapes included, and above PageLoader, so it stays usable while a page loads. Shell measures the nav’s height and sets the page’s `scroll-padding-top` to it, so links to headings, the skip link’s target, and focused elements land below the nav (WCAG 2.4.11). Focused mode doesn’t change. **PageLoader** starts at the stuck nav’s bottom edge once the page has scrolled. No props change.
- **Docs:** Shell’s page has a new Nav section (what sticks, the divider, and why) and a Long page story. MainNav’s and PageLoader’s pages describe the nav staying at the top.

## [0.9.4] – 2026-11-18

A new Media component, LayeredImage, for Erin’s Profile photo: a picture built from layers that move at different depths with the pointer.

### Added

- **LayeredImage:** layers stacked in a frame with an aspect ratio, each placed and sized in percent of the frame, with a `depth`. As a mouse or trackpad moves over it, each layer moves depth × max offset (40px at a 560px frame, scaled with the frame) × the pointer’s position, easing toward it at the same speed at any frame rate, and the frame tilts up to 4° toward the pointer (`tilt`, on by default). It stays at rest on touch and with reduce motion on, uses transforms only, and stops its loop at rest. It’s one image for screen readers, named by `alt`; the layers are decorative. A layer can have rounded corners (`radius`, from the border radius tokens) and be drawn in one Verity color (`color`). Exported with its prop types `LayeredImageProps` and `LayeredImageLayer`.
- **Docs:** LayeredImage has a docs page and stories under **Media › LayeredImage**: shapes in Verity’s colors, shapes on a photo, without tilt, and with reduce motion on. The page covers when to use it, its motion values, accessibility, and how Shell keeps its overflow from scrolling the page sideways.

## [0.9.3] – 2026-11-18

ProjectCard’s arrow is now a character in Imperfecto, so it reads as part of the title, and “résumé” is written with its accents.

### Changed

- **ProjectCard:** the arrow is the → character in the `heading-2` text style (`--verity-viewport-typography-heading-2-*`), so it changes size by breakpoint, instead of a drawn icon in an IconButton’s circle. It’s a `<span>`, hidden from screen readers as before. It stays `--verity-color-content-default` in every state, as in Figma, while the title takes `--verity-color-content-default-hover`. Its props are unchanged.
- **Writing style:** a new Spelling section: write “résumé” with both accents in any text people read. Code names, file names, and URLs stay plain (`resume`, `erin-tozour-resume.pdf`). Docs pages, story text, story names (NavItem’s Résumé story), and comments now spell it “résumé.” The `resume` icon name and prop values are unchanged.
- **Storybook:** its browser tab shows the Verity favicon, the Verity mark in white on brand blue, instead of Storybook’s own. It’s Storybook only, not in the package.

## [0.9.2] – 2026-11-18

Erin’s site shows the Profile nav icon as a picture of her, in its hover pose, on its Portfolio intro card. NavIcon, where the nav icons’ poses live, is now exported, so the site uses it instead of copying the colors and the tilt.

### Added

- **NavIcon** is exported, with its prop types `NavIconProps` and `NavIconPose`. It shows one of the nav icons (Portfolio, Playground, or Profile) on its own, in a fixed pose. Its props are unchanged: `page`, `pose`, and `fill`. It’s decorative, hidden from screen readers. Inside a link, `NavItem` and `NavCard` are still the way to get the hover and current poses.
- **Docs:** NavIcon has a docs page and stories under **Navigation › NavIcon**: each page’s icon in each pose, and one filling a larger box. The page says when to use NavIcon on its own and when to use NavItem or NavCard, and that its colors are made for `--verity-color-background-default`.

## [0.9.1] – 2026-11-18

Erin redrew her logos in her own typeface, Imperfecto. “Erin Tozour” is capitalized, its i is one shape, and the marks are new: an E for Erin Tozour, and the i’s slanted dot for Verity.

### Changed

- **ErinTozourLogo and ErinTozourBadge** draw the new logos, each from its own file exported from Figma: `brand/erin-tozour-logo.svg` (“Erin Tozour”), `brand/erin-tozour-logo-first.svg` (“Erin”), and `brand/erin-tozour-mark.svg` (the E). They no longer count and crop shapes from the full logo. Their props and their accessible name, “Erin Tozour,” are unchanged. The full logo is wider at the same height: in MainNav, about 235px at 32px tall (was 212) and 176px at 24px (was 159).
- **Storybook:** its interface shows the new Verity logo, `brand/verity-logo.svg`, recolored for each theme as before. `brand/verity-mark.svg` is added; nothing uses it yet.
- **Docs:** ErinTozourLogo’s and ErinTozourBadge’s pages describe the new logos and their three files. ErinTozourBadge’s page lists its `fill` prop. MainNav’s and Shell’s pages write the first name “Erin.”

## [0.9.0] – 2026-11-18

Erin designed her own typeface, Imperfecto, in Glyphs. It’s made for large type, so it replaces Schibsted Grotesk in display, headings, and blockquotes. Titles move to Plus Jakarta Sans, which reads better at their smaller sizes.

### Breaking

- **Tokens:** `typography/font-family/schibsted-grotesk` is renamed `typography/font-family/imperfecto`, so `--verity-typography-font-family-schibsted-grotesk` is now `--verity-typography-font-family-imperfecto`. Nothing in Verity used the old name directly; a site that did needs the new one.

### Added

- **Imperfecto,** self-hosted (`src/fonts/imperfecto/`), in one weight: Bold (700). The library build copies it into `dist/fonts/` and writes its `@font-face` rule into `dist/styles.css`, beside the Fontsource fonts. Its font stack falls back to Plus Jakarta Sans, so the characters Imperfecto doesn’t have yet (the em dash, ampersand, parentheses, and a few symbols) use Verity’s other typeface, not a system font.

### Changed

- **Tokens:** display (default and sm, desktop and mobile), the headings, and blockquote use Imperfecto. Display’s weight is 700 (was 800) and blockquote’s is 700 (was 600). Display and the headings have no letter-spacing (display was −1.5, and −1 for display-sm on mobile; the headings were +0.5), which suits Imperfecto’s own spacing. This changes Hero’s and CaseStudyHeader’s headlines, PortfolioCard’s large heading, ProjectCard’s heading, StatCard’s value, Quote, Heading, and Prose’s headings and blockquotes.
- **Tokens:** `title/lg`, `title/default`, and `title/sm` (and `title-lg-mobile`) use Plus Jakarta Sans (were Schibsted Grotesk). This changes PortfolioCard’s small heading.
- **Tokens:** `color/border/subtle` is brand neutral 700 (was 500) in both themes. No component uses it yet.
- **Text in Imperfecto** never has a bolder weight or an italic faked by the browser (`font-synthesis: none`), since Imperfecto has only Bold. A `<strong>` or `<em>` inside a heading or a quote looks the same as the text around it.

### Removed

- **Schibsted Grotesk** (`@fontsource-variable/schibsted-grotesk`): its files are no longer in `dist/fonts/` or `dist/styles.css`.

## [0.8.12] – 2026-11-13

PortfolioCard grew complex: two types, two sizes, a company, a year, and a label. ProjectCard is a simpler card for the work: the project’s title, an arrow that says it’s clickable, and a thumbnail flush to the card’s edges, in one size that adapts to its width. PortfolioCard stays for now.

### Added

- **Tokens:** `project-card/stack-width` (960, 820, 660, 560), `text-max-width` (600, 600, 500, 420), `thumbnail/width-row` and `thumbnail/height-stacked` (400, 300, 300, 200), and `thumbnail/scale-hover` (1.05).
- **ProjectCard,** in Content blocks: one link (through LinkProvider), named by its title, in display-sm. Under it, an arrow with an IconButton’s look that follows the card’s state, hidden from screen readers. A decorative thumbnail sits flush to the card’s edges. At or above `project-card/stack-width`, a row with the thumbnail on the right; below it, stacked, with the thumbnail on top, decided by the card’s own width. It fills the height it’s given, so cards in a Grid row match. States and motion are exactly PortfolioCard’s. Props: `href`, `heading`, `headingLevel`, and `thumbnail`.
- **Docs:** ProjectCard’s page and stories (row and stacked at the stack width, each state, and a Grid with one to four cards). PortfolioCard’s page says ProjectCard replaces it, and it will be removed in a later breaking release.

### Changed

- **Tokens:** `typography/display-sm` is 56/64 on XL and Large (was 64/72); mobile is unchanged. This changes PortfolioCard’s large heading. `padding/lg` is 40 on Small (was 32), which changes Hero’s bands (and default’s top and bottom), CaseStudyHighlights’ sides, and PortfolioCard’s padding on Small.
- **PortfolioCard:** its fill, shadow, states, and motion now come from a file shared with ProjectCard. It looks and behaves exactly as before.
- **Tokens:** `npm run tokens` writes `project-card/stack-width` into the container widths, one per breakpoint, for ProjectCard’s container queries.

## [0.8.11] – 2026-11-13

Every Verity link was a plain `<a href>`, so every click on the site reloaded the whole page, and a router like React Router never saw a page change coming, so PageLoader (v0.8.10) could never show. Links to the site’s own pages can now use the site’s router.

### Added

- **LinkProvider,** in Actions: takes the component Verity renders links to the site’s own pages with, like the site’s router link (`<LinkProvider component={SiteLink}>`). The component takes the same props as an `<a>`, `href` included, and must render a real `<a href>`. Only page addresses on the same site go through it: an `href` that starts with one `/`, with no `target`, no `download`, and no file extension. Other sites, `mailto:`, new tabs, and files like the resume PDF stay plain `<a>`s. Without a LinkProvider, everything is a plain `<a>`, exactly as before. Also exports the `LinkComponent` type.
- **Docs:** a Links and routing section in the Introduction, with a React Router example, and LinkProvider’s page, with a story where Shell’s links log whether they went through it.

### Changed

- **Links:** NavItem, MainNav’s logo, BackLink, PortfolioCard, NavCard, Link (and through it LinkGroup and Footer), and Button with `href` render their links through LinkProvider. With no provider, their HTML is the same as before; their look, states, focus, and accessible names don’t change. NavOverlay still closes when a link in it is followed.

## [0.8.10] – 2026-11-13

Moving between the site’s sections now shows some personality: a loader built from motion visitors already know from the nav. It shows on purpose on the first visit to each section, and after that only when a page is actually slow, so nobody waits for it twice.

### Added

- **Tokens:** Core `duration/400`, `700`, `800`, and `1600`, and `page-loader/duration/first-visit-minimum` (1600), `delay` (400), `minimum` (800), `hold` (600), `turn` (700), `word` (1600), and `fade` (`motion/duration/fast`), and `page-loader/size/icon` (96), the same at every breakpoint.
- **PageLoader,** in Feedback and status: covers the page below MainNav while moving between sections. The section’s NavIcon (at 96, accent colors on) swaps between poses it already has, Portfolio between hover and current, Profile and Playground between default and hover; Home’s ErinTozourBadge makes full turns. Under it, the site’s words for the section, shuffled, each with an ellipsis, rising in and out. The first visit to a section in a tab shows it at once, for at least 1.6s; later visits only if the page isn’t ready by 400ms, for at least 800ms. Visits are remembered in `sessionStorage`. A polite status message says “Loading Portfolio” once; the motion stops after 5 seconds. With reduce motion on, it only shows on slow page changes, with one still pose and one word. Props: `pending`, `current`, `words`, and `onVisibleChange`. Not in the Figma library yet.
- **Shell:** `pending` (the section a page change is going to) and `loaderWords` (each section’s words). Shell places PageLoader below the nav, and lifts ThemeToggle, BackLink, and the skip link above it.
- **MainNav:** `pending`. **NavItem:** `pending`. While a page change is going, or the loader shows, that section’s nav link swaps its icon between the loader’s poses, in step with it. Home’s link, the logo, doesn’t move.
- **ErinTozourBadge:** `fill`, to fill its container in the same proportions.
- **Docs:** PageLoader’s page and stories, including one where you click each section and pick how long the page change takes, with “Forget visits.” Skeleton’s docs say it’s for media loading in place, and PageLoader for moving between sections.

### Changed

- **Tokens:** `npm run tokens` now reads Styles Tier 2 when it writes the container widths, so a Responsive Tier 3 token can point to one (like `page-loader/duration/fade`).

## [0.8.9] – 2026-11-12

Every card sitting perfectly straight felt a little stiff. Like slides mounted slightly askew on a View-Master reel, each card now leans at its own angle, and the lean rides the disc as it turns.

### Added

- **Tokens:** `reel/angle/rest-tilt` (6), a plain number in degrees, the same at every breakpoint.
- **Reel:** each card has a resting lean: `reel/angle/rest-tilt` times a fixed factor by its place in the list, in a cycle of five (−1, +0.55, −0.8, +0.35, −0.7, so −6°, +3.3°, −4.8°, +2.1°, −4.2°), alternating left and right. It’s added to the card’s turn everywhere (`d × tilt + lean`), so it rides the disc and never animates on its own; the dip, rise, fall, settle, timing, scrim, and entrance don’t change. With reduce motion on, the cards keep their lean as they crossfade. The pause button stays upright in the corner. At rest, the −6° card’s corners reach about 28px past the Reel’s square at 560.

### Fixed

- **Hero:** on `default` outside `Shell` (like Hero’s own stories with `background` set to `default`), a Reel’s cards were hidden behind the page’s background. A default Hero now puts moving media behind the page only inside Shell, which offers that layer (`--page-back-layer`) and clips at the window’s sides. Elsewhere, the cards stay in the media’s own layer, where they show, and swing out freely; the Hero never clips them, so whatever holds it should clip at the window’s sides (Hero’s stories now do). Inside Shell nothing changes.

## [0.8.8] – 2026-11-12

On Large, Home’s Reel (440) wrapped under the headline below about 1076px, though the screen is Large down to 960. Rather than move a breakpoint for one component, a Hero’s media now gives up a little width before it wraps, so it stays beside the text across all of Large.

### Added

- **Tokens:** `hero/media-min-width` (560, 320, 260, 280 on XL, Large, Medium, Small). It equals `hero/media-width` except on Large (320, against 440), so only Large changes.

### Changed

- **Hero:** beside the text, the media is as wide as it can be, up to `hero/media-width`, and shrinks toward `hero/media-min-width` before it wraps. It wraps only when the text’s minimum, the gap, and the media’s minimum don’t fit, and when there’s room, it reaches its widest before the text grows. Wrapped, it’s up to `hero/media-width`, as before. On `default` in Shell, Home’s Reel is now beside the text across all of Large: 440 from 1076px, shrinking to 324 at 960. On a band, it’s beside the text on Large from 1116px (was 1236px). XL, Medium, and Small don’t change.
- **Reel:** it no longer sets `data-own-size`. A Hero’s media now always has a width the Reel fills, so the Hero doesn’t need it.

## [0.8.7] – 2026-11-12

**XL now starts at 1600, not 1280.** Most people will see the site on a laptop, 1280 to 1536 wide, and the Large design (64 margins, a slightly tighter nav and Footer) suits those widths better. XL is now for desktop monitors. The breakpoints: Small 320–559, Medium 560–959, Large 960–1599, XL 1600 and up.

### Changed

- **Tokens:** `viewport/min-width` for XL is 1600 (was 1280), and `viewport/max-width` for Large is 1600 (was 1280). The generated breakpoints (`breakpoints.module.css`, `breakpoints.generated.ts`, and the media queries in `styles.css`) all switch at 1600, so a screen from 1280 to 1599 wide now gets Large: 64 margins instead of 80, and Large’s nav, Footer, type, and spacing. A site that imports `xl` from `breakpoints.module.css` moves with it.
- **Tokens:** `hero/media-width` on Large is 440 (was 320), since Large now covers screens up to 1600 wide. A Reel follows it. A wide Hero in Shell has its media beside the text on Large from 1076px on `default` (1236px on a band), and on XL at every width.
- **Storybook:** one viewport menu for every story: Small phone (375), Medium tablet (768), Large (1200), Large laptop (1440), XL (1600), and XL monitor (1920). Shell and NavOverlay use it.
- **Docs:** Hero, Reel, and Shell give the new ranges and widths.

## [0.8.6] – 2026-11-12

Home’s Hero is now on the default background, with no band, so the Reel’s cards swing out across the page. Cards away from their spot now dim, so they read as further back and never put a bright screenshot behind the headline, and they pass behind the rest of the page instead of over it.

### Added

- **Tokens:** `reel/scrim-opacity` (0.7).
- **Reel:** a scrim on each card, `color/background/default` at an opacity that follows the card’s distance from its spot: none as far as a turn carries a card (13.9° for five, so the dip, the overshoot, and the settle stay bright), rising smoothly to `reel/scrim-opacity` by half the spacing between images (36° for five). No scrim with reduce motion on.
- **Shell:** a Home story: a wide default Hero with a Reel, then the page.

### Changed

- **Tokens:** `reel/angle/dip`, `reel/angle/settle`, and `reel/radius` changed type: they’re plain numbers now (10, 3, 1.7), not dimensions (`10px`, `3px`, `1.7px`). Reel reads them as numbers; the turn is the same.
- **Hero:** on `default`, moving media passes behind the page: a Reel’s cards go behind MainNav, the content after the Hero, the Footer, ThemeToggle, and BackLink, as well as the Hero’s own text. A default Hero has no fill now (the page shows through), and sets `--media-moving-layer`, which Reel reads. On `subtle`, `knockout`, and `brand`, nothing changes: the band clips the cards.
- **Shell:** the page is one layer (`isolation`), so moving media behind it stays above Shell’s background, and the page column clips sideways only (`overflow-x: clip`), so a card past the window’s edge never makes the page scroll sideways.
- **Reel:** the cards never take the pointer, so they never block a click on what they pass behind or over. The pause button, and holding on hover and keyboard focus, work as before.

## [0.8.5] – 2026-11-12

A Hero’s media now sits beside its text in more cases, and a Reel and a photo in a Hero are always the same size.

### Changed

- **Tokens:** `hero/text-min-width` is 460, 460, 300, 200 on XL, Large, Medium, Small (was 560, 560, 400, 200), and `hero/media-width` is 560, 320, 260, 280 (was 560, 480, 400, 320). A wide Hero in Shell now has its media beside the text from 1388px on XL, 1116px on Large, and 768px on Medium; on Small it’s always under the text.
- **Tokens:** `reel/size` points to `hero/media-width` (was 420, 420, 360, 320), so a Reel and a photo in a Hero are always the same size. On Home, the Reel is larger on XL (560, was 420) and smaller on Large and Medium.
- **Tokens:** `typography/body-xl-mobile` line height is 36 (was 32), so body-xl is 24/36 on Medium and Small.
- **Docs:** Hero’s and Reel’s pages give the new sizes, say that `reel/size` follows `hero/media-width`, and list the widths at which the media sits beside the text.

## [0.8.4] – 2026-11-12

In the Profile mockup, the intro reads more easily with more space between its lines.

### Changed

- **Tokens:** `typography/body-xl/line-height` is 40 again (v0.8.3 set it to 36), so body-xl is 28/40 on XL and Large. The mobile size is unchanged at 24/32.

## [0.8.3] – 2026-11-12

On Profile, a photo in the Hero’s media came out at its full size, because nothing told it how wide to be: Hero said how wide its text was, but not its media. The text is also brighter.

### Added

- **Tokens:** `hero/media-width` (560, 480, 400, 320 on XL, Large, Medium, Small).

### Changed

- **Tokens:** body text is now white. `color/content/default` is `color/neutral/white` in both themes (was brand 100), and `color/content/subtle` is brand 200 (was brand 300), so subtle text has more contrast too. `typography/body-xl` is 28/36 on XL and Large (was 32/40); the mobile size is unchanged at 24/32.
- **Hero:** its media is at most `hero/media-width`, and never wider than the Hero. It’s a maximum, not a fixed width: a photo (an `Image`) grows to it and keeps its aspect ratio; a `Reel` keeps its own size, so Home’s Hero doesn’t move. A new story, With a photo, shows a 1:1 Image as the media, and the docs say a photo goes in as an `Image`, not a `MediaBlock`.

## [0.8.2] – 2026-11-12

At 2.5 seconds, someone scanning the page could read the Reel as a still image and move on before it ever turned. Motion gets noticed when it starts, so the Reel now turns once as the page loads, and the holds are a little shorter.

### Added

- **Reel:** an entrance. It opens on its last image at rest (the first paint, from CSS alone, and what shows without JavaScript), then `reel/duration/entrance-delay` after the page loads it does one normal turn to the first image, and the usual holds and turns continue from there. The entrance waits on the same things as any turn: hover, keyboard focus, off screen, or a hidden tab. The last image is now the one that loads right away at high priority. With reduce motion on, there’s no entrance: it opens on the first image and crossfades as before. A new Entrance story replays it, and Slow motion includes it.
- **Tokens:** `reel/duration/entrance-delay` (600ms, Core `duration/600`).

### Changed

- **Tokens:** `reel/duration/hold` is 2000ms (Core `duration/2000`), was 2500ms.

### Removed

- **Tokens:** Core `duration/2500`. Nothing else used it.

## [0.8.1] – 2026-11-12

Home’s Hero says “Product designer with a creative toolkit.” Reel shows it: a View-Master-style reel of design screenshots that turns on its own, in place of the NavCards, which repeated the nav.

### Added

- **Reel,** in Media: square images on a disc, one at a time, `reel/size` square (420, 420, 360, 320) and at most its space. Each holds for `reel/duration/hold`, then the disc turns: a dip, a rise past the spot on `reel/easing/rise` (only up to the curve’s peak), a fall just below it, and a settle, with no pause between them. A pause button (“Pause the reel”) sits in the bottom-right corner, shown only when it’s needed, by the same rule as Animation and Video: hidden while it plays, until hover or keyboard focus; always while paused, and on touch screens. The Reel also holds on hover, on keyboard focus, off screen, and in a hidden tab. With reduce motion on, the images crossfade in place. Props: `images` (at least two) and `label`, the group’s name (“Examples of my design work”). The first image loads right away at high priority; the rest load after the page.
- **Hero:** `background="subtle"`, a quieter band (`color/background/subtle`) with `padding/lg` on every side, and the default background’s button colors and focus ring.
- **Tokens:** Core `duration/260`, `340`, `525`, and `2500`, and eleven `reel/*` tokens: `duration/hold`, `duration/dip`, `duration/rise`, `duration/fall`, `duration/settle`, `easing/rise`, `angle/dip`, `angle/settle`, `tilt`, `radius`, and `size`.

### Changed

- **Hero:** the text is always drawn above the media, on every background, so moving media passes behind it and never covers it. On a visible band (`subtle`, `knockout`, and `brand`), the band clips what moves past its edges, keeping its rounded corners, so a NavCardGroup’s lifted cards are now clipped there too. The media is never wider than the band, and beside the text it sits at the end of the row, against the band’s padding, with any leftover space between the text and the media (it used to collect after the media at Large and XL). Wrapped under the text, it stays at the start. Its With media stories show a Reel on subtle.
- **Animation and Video:** the rule that hides the pause button while playing moved into a shared file, `fadingControl.module.css`, which Reel uses too. Nothing changes in how it looks.

## [0.8.0] – 2026-11-12

The nav moves to the top of the page. The side nav took horizontal room and pulled the eye first; a simple bar across the top lets the page’s content be the focus.

### Breaking

- **NavContainer** is removed: the component, its stories, its docs, and its export. MainNav sits directly in Shell.
- **MainNav:** `state`, `placement`, `menuOpen`, and `onMenuOpenChange` are removed, and so is the `resume` href. MainNav now owns NavOverlay and whether it’s open. A site that passes `resume` in `hrefs` (or checks an hrefs object against `ShellProps['hrefs']` with `resume` in it) needs to keep the resume link’s address somewhere else; the Footer still links to it.
- **NavItem:** `showLabel` is removed, with its tooltip. The label always shows.
- **useBreakpoint** is removed from the exports. Nothing in Verity used it after this change. `BREAKPOINTS` stays.
- **Tokens:** nine are removed: all six `nav-container/*`, `main-nav/group-gap`, `main-nav/site-title-padding`, and `nav-overlay/thickness`.

### Added

- **ErinTozourBadge,** in Media: the “e” mark, the logo’s own first letter, at `icon/size/md` on a round `color/background/brand` badge with `padding/xxs` (40px in all). It’s decorative and hidden from screen readers. NavOverlay shows it opposite the back button.
- **ErinTozourLogo:** `name`, `full` (the default) or `first`, which draws only “erin,” using the full logo’s own shapes, so the two match exactly at the same height. Screen readers hear “Erin Tozour” either way.
- **Tokens:** `main-nav/gap` (`spacing/md`, the least space between the logo and the links), `main-nav/short-logo-width` (620, 620, 544, 544 on XL, Large, Medium, and Small), and `main-nav/menu-width` (484, 484, 440, 440).
- **`npm run tokens`** also writes `src/styles/container-widths.generated.module.css`: a token’s width per breakpoint, for container queries, which can’t read custom properties.

### Changed

- **Tokens:** `main-nav/logo-height` is 32, 32, 24, 24 (was 22 everywhere); `main-nav/logo-offset` is 16, 16, 8, 8; `main-nav/link-gap` points to `spacing/sm`; `nav-overlay/padding` points to `padding/sm`.
- **NavItem:** it hugs its contents, as wide as its icon, gap, and label, instead of filling its parent. Its look, states, and icon animations are unchanged.
- **MainNav:** a bar across the top of the page: the logo, linking home, then Portfolio, Profile, and Playground at the end. Resume isn’t in the nav anymore; it stays in the Footer. It scrolls away with the page. Its own width, not the screen’s, picks one of three layouts: the full logo and the links; “erin” and the links, below `main-nav/short-logo-width`; or the full logo and a menu button, below `main-nav/menu-width`. It’s all CSS, so the first paint is right.
- **NavOverlay:** covers the whole screen and slides in from the right edge over `motion/duration/playful`, and back out the same way, with `shadow-md` and no dimmed backdrop. With reduce motion on, it appears and disappears at once. The header has the back button (“Close menu”) and ErinTozourBadge, then the links in a column. It closes on the back button, Escape, following a link, or when the nav widens past its menu layout; focus moves to the back button when it opens and back to the menu button when it closes.
- **Shell:** one column at every width: MainNav, then Main, then the Footer. The skip link, ThemeToggle in the bottom-right corner, and focused mode are unchanged.
- **Docs:** MainNav, NavItem, NavOverlay, Shell, and ErinTozourLogo describe the top nav, and Spacing and rhythm lists `main-nav/*` and `nav-overlay/*` in place of `nav-container/*`.

## [0.7.5] – 2026-11-12

### Changed

- **BackLink:** no fill on hover or focus: it keeps its scrim and lifts. On the brand-colored page, the hover fill over the scrim came out almost exactly the page’s color, so the surface disappeared. Press keeps its stronger fill.

## [0.7.4] – 2026-11-12

### Changed

- **BackLink:** no shadow in any state. On a button this small, the blurred shadow looked fuzzy; the lift alone shows it responds. The scrim, the hover and press fills, the lift on hover and focus (settling back down on press), the focus ring, and the still hit area are unchanged.

## [0.7.3] – 2026-11-12

### Changed

- **Tokens:** `scrim` is darker in both themes: Blue `#010035bf` (was `#02006abf`), Red `#210000bf` (was `#3c0000bf`), still 75% opacity. The old scrim was the same color as the page’s background, so it vanished behind ThemeToggle, BackLink, and IconButton’s `background="scrim"`.
- **Footer:** the fill is `color/background/subtle` (brand 800, was `brand-dark`, now the page’s own color). On it, the usual link color is below 4.5:1, so the Footer’s links use `color/content/default` at rest and when visited, and `content/default-hover` on hover and press, still underlined. Disabled links and links anywhere else are unchanged.
- **Link:** a parent surface can set its links’ colors with `--background-link`, `--background-link-visited`, `--background-link-hover`, and `--background-link-active`, like Hero sets its buttons’ focus ring. The Footer uses them; there’s no new prop.

## [0.7.2] – 2026-11-12

### Changed

- **PortfolioCard:** a deeper fill at rest, `color/background/brand-active` (was `brand`), and no border in any state. Hover and focus keep `brand-hover`; press keeps `brand-active`, with the card settling back down. A small card still switches to side by side at exactly 640.

## [0.7.1] – 2026-11-12

### Changed

- **Tokens:** the themes use their brand colors instead of the tinted neutrals. `color/background/default`, `subtle`, `knockout`, and `disabled`; `color/content/knockout` and `disabled`; `color/border/knockout` and `divider`; and `skeleton/color/shine` now point to each theme’s brand ramp (blue or red). White is unchanged. The page’s side margins, `main/padding-inline`, are 80, 64, 40, and 24 on XL, Large, Medium, and Small (were 72, 56, 32, and 24). `display-default`’s letter spacing is `minus-1-half` (was `minus-2`).
- **Hero:** on the default background, `padding/lg` on the top and bottom, to give the page’s opening more room, and still none on the sides, so the text lines up with the column. Brand and knockout are unchanged.

## [0.7.0] – 2026-11-11

### Changed

- **PortfolioCard (breaking):** `project` is renamed `company`. The line under a case study’s heading is now the company the work was for, from the case study’s Company fact (“Laguna”), not the project’s name. A site that passes `project` needs to pass `company` instead.

## [0.6.1] – 2026-11-11

### Added

- **VideoEmbed:** a video hosted elsewhere (Vimeo for now), with sound, the provider’s own controls, and full screen. Click to load: at first only a poster and a play button, with no request to Vimeo; pressing play swaps in Vimeo’s player (`autoplay=1&dnt=1`, with autoplay, full screen, picture-in-picture, and encrypted media allowed) in the same box and moves focus into it. The whole poster is one button, named “Play” plus the `title`, with the shared focus ring around it. Props: `provider`, `videoId`, `title`, `poster`, `alt`, and `aspectRatio` (`16:9` by default, like Image). For short, silent clips we host, `Video` is still the one to use.
- **IconButton:** `as="span"`, its look without a button, for inside another button or link, like VideoEmbed’s play button. It follows the parent’s hover, focus, and press, with no tooltip or ring of its own, and is hidden from screen readers.

## [0.6.0] – 2026-11-11

### Added

- **Section:** a `width` prop, `column` (the default, unchanged) or `wide`. With `wide`, the header (heading and intro) starts at the wide edge, lined up with wide blocks, and is still at most `content/column-width` long; blocks keep their own widths. Use it only when the section’s content is wide, like a wide Grid of cards. The rule is also on the Spacing and rhythm guideline.
- **Tokens:** `main/padding-top`, pointing to `main/spacing/section-gap` (72, 72, 64, 56); `portfolio-card/stack-width` (640); Core `font-size/44` and `line-height/52`.

### Changed

- **Shell:** on default pages, the space above Main is `main/padding-top`, the same as the space between sections (was `spacing/lg`). Focused mode is unchanged.
- **Tokens:** the page’s side margins, `main/padding-inline`, are 72, 56, 32, and 24 on XL, Large, Medium, and Small (were 48, 40, 24, and 24). `display/default` and `display/sm` are 44/52 on Medium and Small (were 48/56).
- **Hero:** no padding on the default background, where there’s no visible band, so its text lines up with the blocks around it. Brand and knockout keep `padding/lg`.
- **PortfolioCard:** a small card (`size="sm"`) stacks, picture on top, when it’s narrower than `portfolio-card/stack-width` (640), and puts its picture and text side by side, sharing the width equally, at 640 or wider. It’s measured on the card itself, with no breakpoint and no prop. The large card is unchanged.

### Removed

- **Tokens (breaking):** `portfolio-card/content-min-width`, replaced by `portfolio-card/stack-width`. Nothing in Verity uses it; a site that used `--verity-portfolio-card-content-min-width` directly needs to stop.

## [0.5.3] – 2026-11-11

### Added

- **Grid:** a `fillRows` prop, off by default. On, items still wrap at their `itemWidth` minimum and match heights in a row, but grow to share it, so an item alone on the last row takes the full width: three items go three across, then two plus one, then one.
- **PortfolioCard:** a `size` prop, `lg` (the default, unchanged) or `sm`, for several cards side by side. A small card has `padding/md` and a `title-lg` heading; its picture and text are each at least `portfolio-card/content-min-width`, side by side (picture on the left) when both fit and stacked (picture on top) when not, with no breakpoint. Stretched by a Grid row, its extra height goes above the label, so labels line up.
- **Tokens:** `portfolio-card/content-min-width` (180).

### Changed

- **Tokens:** `grid/item-min-width/md` is 280 (was 300), so three md items fit a 904-wide Grid. `display/default` is 80/88 on desktop (was 88/96), so Hero’s and CaseStudyHeader’s titles are a little smaller on Large and XL; mobile stays 48/56.

## [0.5.2] – 2026-11-10

### Added

- **Hero:** an optional `media` prop, something beside the text, like a NavCardGroup on Home. The headline, intro, and actions stay one group on the left (at least `hero/text-min-width`, at most the content column) and the media sits to its right, `spacing/lg` apart, vertically centered; when both don’t fit, the media wraps under the text. Without media, Hero looks the same as before.
- **Tokens:** `hero/text-min-width` (560 on XL and Large, 400 on Medium, 200 on Small); `typography/body-xl-mobile/*` (24/32); Core font sizes 72, 80, 88, and 96, and line heights 80, 88, 96, and 104.

### Changed

- **Typography:** `display/default` is 88/96 on desktop (was 100/110) and 48/56 on mobile (was 56/64), the same as `display/sm` there. `body-xl` uses its new mobile set, 24/32, on Medium and Small (desktop stays 32/40), so Hero’s intro is 24px there.
- **NavCard:** on Small, cards are 144 (was 200) with a 64px icon (was 96), so two in a NavCardGroup fit a 320px screen.

## [0.5.1] – 2026-11-10

### Added

- **NavCardGroup:** a row of two or more NavCards, each overlapping the one before it by `nav-card-group/gap` and tilted left, right, left. The last card starts on top. A card that’s hovered (devices with a real pointer) or keyboard-focused comes to the top and stays there: if it’s underneath, it slides out sideways until it clears its neighbor (quickly), comes to the front at that moment, and slides back into place with a slight overshoot, while it straightens, lifts, and grows. With reduce motion on, it simply comes to the front.
- **Tokens:** `nav-card-group/gap` (−24).

### Changed

- **NavCard:** the pair story moved to NavCardGroup, which sets the cards’ tilt. No props changed.

## [0.5.0] – 2026-11-10

### Added

- **NavCard:** a large, square link to one of the site’s pages, with its nav icon above its label, on PortfolioCard’s surface. Props: `page` (`portfolio` or `profile`), `label`, `href`, and `tilt` (`none`, `left`, or `right`). On hover and focus it lifts, grows, straightens, and comes in front, and the icon takes its hover pose and accent colors. Two, tilted each way, make the pair on Home.
- **Icons:** `forward`, the mirror of `back`.
- **Grid:** `itemWidth` `lg` (`grid/item-min-width/lg`) and `xl` (`grid/item-min-width/xl`).
- **Button:** `as="span"`, its look without a link or button, for inside another link: it follows the parent’s hover, focus, and press.
- **Tokens:** shared motion tokens `motion/lift/sm`, `motion/lift/md`, and `motion/scale/hover`; `nav-card/size`, `nav-card/icon-size` (with Core `size/96`), `nav-card/tilt`, and `nav-card/icon/color/accent-brand`; `grid/item-min-width/xl`; and `color/background|content|border/accent-one-hover`.

### Changed

- **Hero:** the intro is `color/content/subtle` on the default and brand backgrounds (knockout keeps one color). Actions are optional: with no `primaryAction`, there’s no actions group and no space for one, as on Home.
- **PortfolioCard:** the Badge is now a label that looks like a secondary Button, with the `forward` arrow, and follows the card’s hover, focus, and press. It’s a span, not a second link. A brand gallery’s thumbnails take the rest of the card, with no maximum width.
- **Button:** the brand primary background is `color/background/accent-one`, and `accent-one-hover` on hover.
- **BackLink and PortfolioCard:** use the shared motion tokens. Nothing looks different.
- **NavItem:** its icon poses and accent colors moved to a shared place, used by NavCard too. Nothing looks or moves differently.
- **PortfolioCard docs:** the Grid example shows two cards to a row, in a wide Grid with `itemWidth="xl"`, so the large headings have room.

### Removed

- **Breaking:** the tokens `back-link/lift-hover`, `portfolio-card/lift-hover`, and `portfolio-card/scale-hover`. Use `motion/lift/sm`, `motion/lift/md`, and `motion/scale/hover`.

## [0.4.8] – 2026-11-10

### Added

- **Tokens:** Core `border/radius/40`.

### Changed

- **Tokens:** every Tier 2 radius is a step larger: `border/radius/xs` 2 (was 1), `sm` 8 (was 4), `md` 16 (was 8), `lg` 32 (was 16), and `x-lg` 40 (was 32). `none` and `round` are unchanged. Every component that uses them is rounder: buttons, cards, images, the nav, and tooltips. At Large and XL a 32px-tall `sm` Button is a full pill and an `sm` IconButton a circle. Storybook’s own interface follows. No props changed.

## [0.4.7] – 2026-11-10

### Added

- **Hero:** a `width` prop, `column` (the default) or `wide`. A wide Hero breaks out of the column to `content/wide-width`, like a wide MediaBlock, so the band can line up with wide content, as on Home. Only the band goes wide.

### Changed

- **Hero:** the headline and intro are one group, never wider than `content/column-width`, so the text keeps a readable measure in a wide Hero. The spacing is now `spacing/sm` between the headline and intro and `spacing/lg` between the text and the actions (it was `spacing/md` between all three). No other props changed.
- **Tokens:** Figma scopes only: `border/radius/*` apply to corner radius and `border/width/*` to stroke width. No CSS changes.

## [0.4.6] – 2026-11-10

### Added

- **Tokens:** `typography/font-weight/800`.

### Changed

- **Typography:** display text is extra bold. `display-default`, `display-default-mobile`, `display-sm`, and `display-sm-mobile` use weight 800 (they were 700), so Hero’s headline, CaseStudyHeader’s title, and PortfolioCard’s heading are heavier. Headings stay at 700. Schibsted Grotesk is a variable font (400 to 900), so it renders a real 800 with no font change. No props changed.

## [0.4.5] – 2026-11-10

### Added

- **Tokens:** `back-link/lift-hover` (`spacing/4`).

### Changed

- **BackLink:** a small shadow at rest. On hover and keyboard focus it lifts by `back-link/lift-hover` with the large shadow, and the focus ring moves with it; pressed, it settles back down with the small shadow. Only the visible surface moves, so the link’s hit area stays put under the pointer. The lift moves over `motion/duration/playful`; hover’s only on devices with a real pointer, and there’s no lift with reduce motion on. No props changed.

## [0.4.4] – 2026-11-10

### Added

- **Tokens:** `portfolio-card/scale-hover` (1.02) and `portfolio-card/lift-hover` (`spacing/8`).

### Changed

- **PortfolioCard:** on hover and keyboard focus, the whole card rises by `portfolio-card/lift-hover` and grows to `portfolio-card/scale-hover`, with the large shadow (it was medium). The focus ring moves and grows with it. Pressed, it settles back down with the small shadow. The lift and growth move over `motion/duration/playful`; hover’s only on devices with a real pointer, and none of it with reduce motion on. No props changed.

## [0.4.3] – 2026-11-09

### Fixed

- **Global styles:** body has no margin, so pages no longer start 8px in from the browser’s edge, and wide content is as wide as in Figma.
- **Shell:** in focused mode, Main’s top space is `main/padding-top-focused` plus its usual `spacing/lg`, as in Figma, so the title sits `spacing/lg` below the BackLink (120 down on XL) instead of right under it. Jumps to a heading stop at the same place.

## [0.4.2] – 2026-11-09

### Added

- **PortfolioCard:** a link to one piece of work, for the Portfolio and Home pages. Two types: `case-study` (one 3:2 `thumbnail`, the `project`, and a “Case study” Badge) and `brand-gallery` (three 1:1 `thumbnails` and a “Brand gallery” Badge). The whole card is one link, named by its heading. It lays itself out by its own width, with the pictures wrapping below the text when there isn’t room, and on hover and focus the pictures zoom (none with reduce motion on).
- **Tokens:** `color/background/brand-active` and `color/border/brand-active`; `grid/item-min-width/lg`; `portfolio-card/text-max-width` and `portfolio-card/image/scale-hover`.

### Changed

- **Tokens:** `color/border/brand` and `color/border/brand-hover` are one step lighter, so each brand border is one step lighter than its fill. No component used them before PortfolioCard.

## [0.4.1] – 2026-11-09

### Changed

- **Typography:** `display/sm` is now 64/72 (48/56 on mobile), between `heading-1` and `display/default`. `display/default` on mobile is now 56/64 (it was 48/56), so Hero’s headline and CaseStudyHeader’s title are larger on Medium and Small. No props changed.

## [0.4.0] – 2026-11-09

### Added

- **BackLink:** a link back to the page above, with a back arrow and a label, on `color/background/scrim`, with hover and press fills over it like IconButton’s `background="scrim"`. Props: `href` and `label`.
- **Shell:** a `mode` prop, `default` or `focused`, and `backLink` (`href` and `label`) for focused mode. Focused mode has no MainNav: a BackLink floats in the top-left corner (`spacing/md` from the top and `main/padding-inline` from the left, plus the safe area), ThemeToggle stays in the bottom-right, and Main starts lower so the title clears the link. In the tab order: BackLink, ThemeToggle, then Main.
- **Icons:** `back`.
- **Tokens:** `main/padding-top-focused` (72 at every breakpoint), the space above Main in focused mode.

### Changed

- **CaseStudyHeader:** the heading, still the page’s `<h1>`, is now in `display-default`, like Hero’s headline.

### Removed

- **Breaking:** CaseStudyHeader’s `badge` prop. Remove `badge` from every CaseStudyHeader; the header is now the title and the facts.

## [0.3.10] – 2026-11-09

### Changed

- **ThemeToggle:** it floats in the screen’s bottom-right corner at every width, rendered by Shell, `spacing/md` from the edges plus the safe area. It sits above the page’s content and below NavOverlay, and comes right after the nav and before Main in the tab order. It’s always on `color/background/scrim`, with hover and press fills over it like IconButton’s `background="scrim"`, and its tooltip opens above it (`top-end`).
- **MainNav:** ThemeToggle is gone from the side rail and the Small top bar. The rail ends after Resume, and the top bar is the menu button and the logo. NavOverlay follows.
- **Shell:** it renders ThemeToggle in the corner.

No props changed.

## [0.3.9] – 2026-11-09

### Changed

- **Tokens:** both themes’ brand neutrals (`color/brand/neutral/100` to `900`) are about 30% more saturated: the same lightness and hue, with more chroma, so they lean a little further toward each theme’s brand color. The page background, subtle backgrounds, borders, dividers, disabled states, and Storybook’s own interface pick up the new tint. Text contrast stays the same or improves slightly. No props changed.

## [0.3.8] – 2026-11-09

### Added

- **CaseStudyHighlights:** a wide box of images that shows a project at a glance, under a centered heading (“Project highlights” by default, level 3, set with `headingLevel`). It goes in a case study’s Overview Section and is always wide, like a MediaBlock with `width="wide"`. Its MediaBlocks fill the box.
- **Guidelines (Spacing and rhythm):** CaseStudyHighlights joins the Footer as a block that’s always wide.

## [0.3.7] – 2026-11-09

### Added

- **Tokens:** `color/background/transparent-50`, black at 50%.

### Changed

- **Tokens:** `shadow/sm`, `shadow/md`, and `shadow/lg` now take their color from `color/background/transparent-50` instead of `transparent-25`, so every shadow is darker. NavOverlay, the only component with a shadow, changes slightly. No props changed.

## [0.3.6] – 2026-11-09

### Added

- **Tokens:** `shadow/md` (y 4, blur 12) and `shadow/lg` (y 8, blur 24), each with x and spread 0 and a color from `color/background/transparent-25`. No component uses them yet. **Foundations › Motion and effects** shows them after `shadow/sm`.

### Changed

- **Tokens:** `shadow/sm`’s x offset is now 0 (it was 2px), so the shadow falls straight down. NavOverlay, the only component that uses it, changes slightly. No props changed.

## [0.3.5] – 2026-11-09

### Added

- **VerticalStack:** an `xl` gap (`spacing/xl`), for separate blocks that need as much room as Section puts between its blocks. HorizontalStack keeps its gaps.

## [0.3.4] – 2026-11-09

### Changed

- **MediaBlock:** caption text is centered, matching Figma in both widths. The caption block is still centered under the media and no wider than the content column. No props changed.

## [0.3.3] – 2026-11-06

### Added

- **Tokens:** `color/border/divider` (`--verity-color-border-divider`), neutral 800 in each theme, for decorative lines that group items. It’s low contrast on purpose; borders that show a control’s edge still use `color/border/subtle`.

### Changed

- **MainNav:** Resume moves up from the bottom to sit under the pages, below a thin line, because it opens a PDF rather than a page on the site. ThemeToggle is now alone at the bottom. The line is a decorative border, so screen readers don’t announce it. ThemeToggle now sits after the list of links instead of inside it, so screen readers hear a list of four links, and the tab order follows the new visual order. The Small top bar is unchanged, and NavOverlay picks up the new order. No props changed.

## [0.3.2] – 2026-11-06

### Added

- **Image:** a `4:3` aspect ratio, for screenshot boards and slides. Animation and Video keep their three ratios.

## [0.3.1] – 2026-11-06

### Added

- **Button and Link:** an `opensInNewTab` prop, for pages on other sites that people come back from. It adds `target="_blank"` and `rel="noopener noreferrer"`, and screen readers hear “opens in a new tab” after the label, from text that isn’t shown.
- **Footer:** `callToAction.opensInNewTab`, passed to its Button.

### Changed

- **Button docs:** a Button is now also for a call to action that goes to another page, like “Book a call,” and the rule against that is removed. A Button with `href` is a link that looks like a button.

## [0.3.0] – 2026-11-06

### Added

- **Animation:** plays a Lottie file over its poster, using lottie-web’s light build, which loads only when the animation is near the screen. It loops while on screen, with a pause and play button, and starts paused for anyone with “reduce motion” turned on.
- **Video:** the same pattern for short, silent MP4 clips, such as prototype walkthroughs, using the browser’s own player. Animation and Video share one playback control.
- **Icons:** `play` and `pause`.
- **IconButton:** `background="scrim"`, for buttons that sit on top of media.
- **Tooltip and IconButton:** a `top-end` placement: above the button, with their right edges lined up.

### Changed

- **Footer:** it’s now its own block on `color/background/brand-dark`, with no divider, and it’s wide, up to `content/wide-width`. Side by side, the call to action sits at the start and the link groups stay together at the end.
- **MediaBlock:** the caption uses `body-default`, sits `spacing/xs` below the media, and sits in a centered block no wider than the content column, with its text aligned left.

### Removed

- **Breaking:** Image’s and Hero’s `borderRadius` prop. Both are always rounded (`border/radius/md`), since Verity has no edge-to-edge layouts.

### Fixed

- Animation’s button shows on hover anywhere over the animation, not only over the button.
- The skip link shows on keyboard focus in Storybook.

## [0.2.0] – 2026-11-05

### Added

- **One centered content column:** every block in a Section or Container sits in `content/column-width` (880), so all blocks share left and right edges. Shell now owns the page’s side margins (`main/padding-inline`).
- **`width="wide"`** on MediaBlock, Gallery, Grid, VerticalStack, and HorizontalStack, to break out to `content/wide-width` (1824).
- **Grid:** a `gap` prop, `md` (the default) or `lg`, with `lg` for text items like quotes.
- **Tokens:** `spacing/xl`, now the space between a Section’s blocks.
- **Guidelines (Spacing and rhythm):** a heading that introduces a component goes in a TextBlock; a Container holds one thing; blocks fill their slot (in Figma).

### Changed

- **Image:** rounded by default (`borderRadius="md"`).

### Removed

- **Breaking:** the `width` prop on Container, Section, and Footer (`constrained`, `wide`, and `full-bleed`). Width now comes from the content column, and only media and grids can be wide. Full-bleed layouts were removed.

## [0.1.0] – 2026-11-03

The first library release: everything in the Figma library except Animation, with stories and a docs page for each in Storybook.

### Added

- **Tokens** exported from Figma as W3C design tokens and built into CSS custom properties prefixed `--verity-`, with Blue and Red themes, four breakpoints, and generated breakpoint values for page layout.
- **Foundations and guidelines** in Storybook: color, typography, spacing, motion, and the Naming, Spacing and rhythm, and Writing style guidelines.
- **Components:**
  - Actions: Button, IconButton, Link, ThemeToggle, Tooltip
  - Content blocks: CaseStudyHeader, Hero, MediaText, ProblemOpportunityBlock, Quote, StatCard
  - Feedback and status: Badge, Skeleton
  - Layout: Container, Divider, Footer, Grid, HorizontalStack, Shell, VerticalStack
  - Media: ErinTozourLogo, Gallery, Icon, Image, MediaBlock
  - Navigation: LinkGroup, MainNav, NavContainer, NavItem, NavOverlay
  - Text: Heading, MetaItem, Prose, Section, TextBlock, UnorderedList
- **Theme helpers:** `themeScript`, `useTheme`, and `setTheme`, so a site applies the saved theme before the first paint.
- **The library build:** one entry point with every component and its prop types, one stylesheet (`verity-design-system/styles.css`) with the fonts inside it, and `npm run build:watch` for working with a linked copy.

[0.11.7]: https://github.com/erinpantz/verity-design-system/compare/v0.11.6...v0.11.7
[0.11.6]: https://github.com/erinpantz/verity-design-system/compare/v0.11.5...v0.11.6
[0.11.5]: https://github.com/erinpantz/verity-design-system/compare/v0.11.4...v0.11.5
[0.11.4]: https://github.com/erinpantz/verity-design-system/compare/v0.11.3...v0.11.4
[0.11.3]: https://github.com/erinpantz/verity-design-system/compare/v0.11.2...v0.11.3
[0.11.2]: https://github.com/erinpantz/verity-design-system/compare/v0.11.1...v0.11.2
[0.11.1]: https://github.com/erinpantz/verity-design-system/compare/v0.11.0...v0.11.1
[0.11.0]: https://github.com/erinpantz/verity-design-system/compare/v0.10.2...v0.11.0
[0.10.2]: https://github.com/erinpantz/verity-design-system/compare/v0.10.1...v0.10.2
[0.10.1]: https://github.com/erinpantz/verity-design-system/compare/v0.10.0...v0.10.1
[0.10.0]: https://github.com/erinpantz/verity-design-system/compare/v0.9.16...v0.10.0
[0.9.16]: https://github.com/erinpantz/verity-design-system/compare/v0.9.15...v0.9.16
[0.9.15]: https://github.com/erinpantz/verity-design-system/compare/v0.9.14...v0.9.15
[0.9.14]: https://github.com/erinpantz/verity-design-system/compare/v0.9.13...v0.9.14
[0.9.13]: https://github.com/erinpantz/verity-design-system/compare/v0.9.12...v0.9.13
[0.9.12]: https://github.com/erinpantz/verity-design-system/compare/v0.9.11...v0.9.12
[0.9.11]: https://github.com/erinpantz/verity-design-system/compare/v0.9.10...v0.9.11
[0.9.10]: https://github.com/erinpantz/verity-design-system/compare/v0.9.9...v0.9.10
[0.9.9]: https://github.com/erinpantz/verity-design-system/compare/v0.9.8...v0.9.9
[0.9.8]: https://github.com/erinpantz/verity-design-system/compare/v0.9.7...v0.9.8
[0.9.7]: https://github.com/erinpantz/verity-design-system/compare/v0.9.6...v0.9.7
[0.9.6]: https://github.com/erinpantz/verity-design-system/compare/v0.9.5...v0.9.6
[0.9.5]: https://github.com/erinpantz/verity-design-system/compare/v0.9.4...v0.9.5
[0.9.4]: https://github.com/erinpantz/verity-design-system/compare/v0.9.3...v0.9.4
[0.9.3]: https://github.com/erinpantz/verity-design-system/compare/v0.9.2...v0.9.3
[0.9.2]: https://github.com/erinpantz/verity-design-system/compare/v0.9.1...v0.9.2
[0.9.1]: https://github.com/erinpantz/verity-design-system/compare/v0.9.0...v0.9.1
[0.9.0]: https://github.com/erinpantz/verity-design-system/compare/v0.8.12...v0.9.0
[0.8.12]: https://github.com/erinpantz/verity-design-system/compare/v0.8.11...v0.8.12
[0.8.11]: https://github.com/erinpantz/verity-design-system/compare/v0.8.10...v0.8.11
[0.8.10]: https://github.com/erinpantz/verity-design-system/compare/v0.8.9...v0.8.10
[0.8.9]: https://github.com/erinpantz/verity-design-system/compare/v0.8.8...v0.8.9
[0.8.8]: https://github.com/erinpantz/verity-design-system/compare/v0.8.7...v0.8.8
[0.8.7]: https://github.com/erinpantz/verity-design-system/compare/v0.8.6...v0.8.7
[0.8.6]: https://github.com/erinpantz/verity-design-system/compare/v0.8.5...v0.8.6
[0.8.5]: https://github.com/erinpantz/verity-design-system/compare/v0.8.4...v0.8.5
[0.8.4]: https://github.com/erinpantz/verity-design-system/compare/v0.8.3...v0.8.4
[0.8.3]: https://github.com/erinpantz/verity-design-system/compare/v0.8.2...v0.8.3
[0.8.2]: https://github.com/erinpantz/verity-design-system/compare/v0.8.1...v0.8.2
[0.8.1]: https://github.com/erinpantz/verity-design-system/compare/v0.8.0...v0.8.1
[0.8.0]: https://github.com/erinpantz/verity-design-system/compare/v0.7.5...v0.8.0
[0.7.5]: https://github.com/erinpantz/verity-design-system/compare/v0.7.4...v0.7.5
[0.7.4]: https://github.com/erinpantz/verity-design-system/compare/v0.7.3...v0.7.4
[0.7.3]: https://github.com/erinpantz/verity-design-system/compare/v0.7.2...v0.7.3
[0.7.2]: https://github.com/erinpantz/verity-design-system/compare/v0.7.1...v0.7.2
[0.7.1]: https://github.com/erinpantz/verity-design-system/compare/v0.7.0...v0.7.1
[0.7.0]: https://github.com/erinpantz/verity-design-system/compare/v0.6.1...v0.7.0
[0.6.1]: https://github.com/erinpantz/verity-design-system/compare/v0.6.0...v0.6.1
[0.6.0]: https://github.com/erinpantz/verity-design-system/compare/v0.5.3...v0.6.0
[0.5.3]: https://github.com/erinpantz/verity-design-system/compare/v0.5.2...v0.5.3
[0.5.2]: https://github.com/erinpantz/verity-design-system/compare/v0.5.1...v0.5.2
[0.5.1]: https://github.com/erinpantz/verity-design-system/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/erinpantz/verity-design-system/compare/v0.4.8...v0.5.0
[0.4.8]: https://github.com/erinpantz/verity-design-system/compare/v0.4.7...v0.4.8
[0.4.7]: https://github.com/erinpantz/verity-design-system/compare/v0.4.6...v0.4.7
[0.4.6]: https://github.com/erinpantz/verity-design-system/compare/v0.4.5...v0.4.6
[0.4.5]: https://github.com/erinpantz/verity-design-system/compare/v0.4.4...v0.4.5
[0.4.4]: https://github.com/erinpantz/verity-design-system/compare/v0.4.3...v0.4.4
[0.4.3]: https://github.com/erinpantz/verity-design-system/compare/v0.4.2...v0.4.3
[0.4.2]: https://github.com/erinpantz/verity-design-system/compare/v0.4.1...v0.4.2
[0.4.1]: https://github.com/erinpantz/verity-design-system/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/erinpantz/verity-design-system/compare/v0.3.10...v0.4.0
[0.3.10]: https://github.com/erinpantz/verity-design-system/compare/v0.3.9...v0.3.10
[0.3.9]: https://github.com/erinpantz/verity-design-system/compare/v0.3.8...v0.3.9
[0.3.8]: https://github.com/erinpantz/verity-design-system/compare/v0.3.7...v0.3.8
[0.3.7]: https://github.com/erinpantz/verity-design-system/compare/v0.3.6...v0.3.7
[0.3.6]: https://github.com/erinpantz/verity-design-system/compare/v0.3.5...v0.3.6
[0.3.5]: https://github.com/erinpantz/verity-design-system/compare/v0.3.4...v0.3.5
[0.3.4]: https://github.com/erinpantz/verity-design-system/compare/v0.3.3...v0.3.4
[0.3.3]: https://github.com/erinpantz/verity-design-system/compare/v0.3.2...v0.3.3
[0.3.2]: https://github.com/erinpantz/verity-design-system/compare/v0.3.1...v0.3.2
[0.3.1]: https://github.com/erinpantz/verity-design-system/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/erinpantz/verity-design-system/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/erinpantz/verity-design-system/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/erinpantz/verity-design-system/releases/tag/v0.1.0
