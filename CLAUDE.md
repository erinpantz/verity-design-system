# Verity design system

Verity is Erin Tozour's personal design system. Its only consumer is her portfolio site (a separate repo, `erins-portfolio-site`), which uses Verity as a dependency. Storybook in this repo is Verity's documentation. Both repos are portfolio pieces, so clean structure and clear reasoning matter as much as working code.

The Figma source of truth is the **Verity Library** file: https://www.figma.com/design/3Da0PcmwQjC19SKRduBuQD/Verity-Design-System. The rules this code follows live in this repo, in `src/guidelines/` (see Guidelines below).

## Working with Erin

- Erin is a senior product designer and new to code: she has never written JavaScript or TypeScript. She's learning the end-to-end workflow so she can direct and review AI-built code.
- Before running a command or adding a new kind of file, explain in a sentence or two what it does and why. Define jargon the first time it comes up.
- Ask before installing extra libraries, changing the folder structure, or doing anything hard to undo.
- Commit in small steps with `git commit -m "…"`. Messages are short and start with a verb ("Add Button component", "Fix focus outline").
- After a change, tell her how to see it (for example, which Storybook page to open).

## Stack

- React and **TypeScript**, built with Vite
- **Storybook** for development and documentation
- **CSS Modules** plus CSS custom properties for styling. No Tailwind or CSS-in-JS: every value comes from a Verity token.
- **Style Dictionary** turns token JSON (W3C Design Tokens format) into CSS custom properties

Commands are added here as they're set up.

- `npm run tokens`: build `src/styles/tokens.css` from `tokens/` (run after each Figma export). It also writes `.storybook/theme-tokens.generated.ts`, the final token values for Storybook's theme, and the breakpoint widths, from the `viewport/min-width` tokens: `src/styles/breakpoints.generated.module.css` for media queries and `src/styles/breakpoints.generated.ts` for code. It also writes `src/styles/container-widths.generated.module.css`, the widths components compare their own width to in container queries (the tokens listed in `CONTAINER_WIDTHS` in `build-tokens.ts`), one per breakpoint.
- `npm run icons`: build `src/icons/icons.generated.ts` from the SVGs in `icons/` (run after each icon export)
- `npm run storybook`: start Storybook at http://localhost:6006
- `npm run build-storybook`: build the static Storybook site into `storybook-static/`
- `npm run build`: build the library into `dist/` (type check, then `dist/index.js`, `dist/styles.css` with the fonts in `dist/fonts/`, `dist/breakpoints.module.css`, and the type files in `dist/types/`). npm also runs it after `npm install` here, and when a project installs Verity from GitHub (the `prepare` script).
- `npm run build:watch`: rebuild `dist/` on every save, while a site uses a linked copy of this folder (see README.md)
- `npm run typecheck`: type-check with TypeScript
- `npm run lint`: check code with oxlint

## Folder structure

```
tokens/                    token source JSON, exported from Figma
icons/                     icon SVGs, exported from Figma (never edit by hand)
brand/                     logos, exported from Figma (never edit by hand)
illustrations/             illustrations, exported from Figma (never edit by hand)
templates/                 starting points for new files, such as ComponentDocs.mdx
src/
  index.ts                 the library's public exports: every component and its prop types,
                           and the hooks and helpers a site needs
  library.ts               where the library build starts: index.ts plus the global styles
  styles/                  generated token CSS, breakpoints, and container widths, global
                           styles (global.css), the fonts (fonts.css), and theme.ts
                           (useTheme, setTheme, and the <head> script that applies the
                           saved theme)
  icons/                   generated icon markup and the IconName type, from icons/
  foundations/             Storybook pages documenting every token, generated from tokens/,
                           and VerityDocs, the wrapper for MDX docs pages
    sample-images/         pictures for stories only (generated; not part of the library)
    sample-animations/     .lottie files and their posters for stories only (not part of the library)
    sample-videos/         MP4 clips and their posters for stories only (not part of the library)
  components/
    <Category>/<Component>/
      <Component>.tsx
      <Component>.module.css
      <Component>.stories.tsx
      <Component>.mdx        docs page, made from templates/ComponentDocs.mdx
      index.ts
    ContentBlocks/ArticleDate/  an article's date as ArticleItem and ArticleHeader show it: the
                           formatting helper and the <time> (not a component: no stories or
                           docs page, and not exported)
    ContentBlocks/SplitItem/  the layout ExperienceItem and ArticleItem share: the top border,
                           the padding, and the row or stack, from each one's own tokens
                           (not a component: no stories or docs page, and not exported)
    Media/Playback/        the playback rules and pause button Animation and Video share
                           (not a component: no stories or docs page, and not exported)
    Navigation/NavIcon/    the nav icons' poses and accent colors NavItem and NavCard share
                           (not a component: no stories or docs page, and not exported)
    Text/Paragraphs/       the Paragraphs type and ParagraphGroup, how Hero's intro and
                           ExperienceItem's description render one or more paragraphs
                           (not a component: no stories or docs page; only the type is exported)
dist/                      the built library (generated by `npm run build`; not committed)
vite.lib.config.ts         the library build; Storybook uses vite.config.ts
build-styles.ts            finishes dist/styles.css: copies the fonts and adds their rules
.storybook/
  verityTheme.ts           Storybook's theme for its interface and docs blocks, from Verity tokens
  theme-tokens.generated.ts  generated by `npm run tokens` (never edit by hand)
```

Categories match the Figma pages. There are seven: Actions, Content blocks (folder `ContentBlocks`), Feedback and status (folder `FeedbackAndStatus`), Layout, Media, Navigation, and Text. Storybook's sidebar uses the same categories, alphabetically.

**Every component is exported:** when you build a component, export it and its prop types from its `index.ts` and from `src/index.ts`, under its category. Storybook-only code (VerityDocs, PropsTable, Foundations) is never exported.

**Sidebar order** (set by a rule in `.storybook/preview.tsx`, so new pages need no changes there):

- Top-level sections: Introduction, Guidelines, Foundations, then the component categories alphabetically.
- Inside each section, items are alphabetical: categories, components, and Foundations pages.
- Stories inside a component keep the order they're written in, with Docs first.

## Storybook docs

- **Every story and docs page follows the Theme toolbar** (Blue or Red). Stories get it from the decorator in `.storybook/preview.tsx`; docs pages from `.storybook/ThemedDocsContainer.tsx`. Nothing to add per page.
- **Storybook's own UI and docs blocks** (sidebar, toolbar, addon panel, the example frame, and code panels) are styled through `.storybook/verityTheme.ts`, not CSS that targets Storybook's class names. Those class names can change in any Storybook upgrade.
- **MDX docs pages use Verity styles:** wrap the page's content in `<VerityDocs>` from `src/foundations/VerityDocs`, with a blank line inside each tag. It styles headings, paragraphs, lists, and links with tokens and applies the prose spacing rule. See `src/Introduction.mdx`.
- **Every component gets a docs page:** when you build a component, also write `<Component>.mdx` next to its stories, made from `templates/ComponentDocs.mdx`. Follow the instructions at the top of the template, fill every section, and tell Erin which optional sections you left out. `src/components/Media/Icon/Icon.mdx` is a finished example.
- **Story-only layout may use inline styles:** placing a component on an image or arranging a demo can use `style={{ … }}` in the story, with every value from a Verity token (`var(--verity-…)`). It's scaffolding that never ships. Components never use inline styles: their styles live in their CSS Modules.

## Guidelines

The rules for naming, spacing, and writing live in `src/guidelines/` and appear in Storybook under Guidelines. They're the only copy: the Figma file links to them. Read the matching page before you name, space, or write anything. Each page has an "In code" section for how its rules apply here.

- `src/guidelines/Naming.mdx`: component, prop, variant value, and token names
- `src/guidelines/SpacingAndRhythm.mdx`: who owns each space, gaps instead of margins, prose rhythm, and control sizes
- `src/guidelines/WritingStyle.mdx`: component default text and docs copy

To change a rule, change it on its guideline page, not here. If something in this file seems to disagree with a guideline page, follow the guideline page and tell Erin.

## Reading Figma

- `get_design_context` labels the icon inside every Icon instance `icon/resume` (a node ID ending in `;177:1768`), whatever icon is swapped in. That's the name of the icon slot in the Icon component, whose default icon is resume, not the layer's name in the file. The icon actually shown is the one in the instance (check its image). It's not a naming slip: don't report or rename it.
- Before reporting any naming problem in Figma, check the layer in the file itself, not only in `get_design_context` output.

## Tokens

- Never hard-code a color, size, space, radius, or font value. Use a `--verity-` custom property. If a token is missing, stop and ask; don't invent a value.
- **Tiers:** Core Tier 1 holds raw values and is never used directly in components. Tier 2 (themes, `spacing/*`, `padding/*`) is what components normally use. Tier 3 tokens are named after one component (`button/…`, `nav-item/…`, `container/…`).
- **Themes:** Blue and Red, switched with a `data-theme` attribute. Figma's Responsive modes (XL, Large, Medium, Small) become breakpoints.
- **Media queries:** only with the generated breakpoint values: `@value medium from '…/breakpoints.generated.module.css';`, then `@media medium { … }`. Never type a breakpoint width by hand. Components respond to their own width instead, like Gallery and MainNav, so they're right wherever they're placed. For how things look, use CSS, so the page is right before JavaScript runs.
- **Container queries with a token's width:** `@container` can't read a custom property either. Add the token to `CONTAINER_WIDTHS` in `build-tokens.ts`, run `npm run tokens`, and import its generated value for each breakpoint from `container-widths.generated.module.css`, with each `@container` rule inside that breakpoint's `@media` rule (see `MainNav.module.css`). Never type the width by hand.
- **Code text** comes in the same sizes as body text: code inside `body-*` text uses the matching `code-*` tokens (`code-xl`, `code-lg`, `code-default`, `code-sm`).
- **Color** scales use OKLCH. Accents are positional (`accent-one`, `accent-two`, …) because they map to different hues in each theme.

## Accessibility

- Every interactive component needs **default, hover, focus, active, and disabled** states. Focus must be clearly visible (WCAG 2.4.7).
- Use real HTML elements (`<button>`, `<a>`, `<nav>`), meet color-contrast requirements, and give images alt text. Logos use the name as their accessible label.
- Logos and icons are single color and use `currentColor`.
