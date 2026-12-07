# Website color systems

Choose a palette by deciding where the reader spends time. A journal needs a comfortable reading surface. A trading terminal needs a quiet field behind changing values. Record the combination ID or palette name, each role, the supported modes and the measured foreground/background pairs in the [design contract](./design-contract.md).

## Sanzo Wada — A Dictionary of Color Combinations (all 348 combos)

The local edition indexes SW-001 through SW-348 across 159 pigments. Each record gives the original combination order, pigment names and sRGB hex values. Use the ID to retrieve a complete combination. Preserve the dataset spelling when crediting it. The hex values describe this digital edition. [All 348 combinations in Figma](https://www.figma.com/design/509ovM80smi4FEWSXVsxMP/A-Dictionary-of-Color-Combinations-%E2%80%93-Sanzo-Wada---All-348-Color-Combos--Community-?node-id=0-1&m=dev&t=kJkFbfQZdsm1z79p-1) · [Machine-readable dataset](./data/sanzo-wada-348.json)

### Sanzo Wada → website token mapping protocol

1. Start from the stored swatches. Assign the quieter pigment to a surface family and the most identifiable pigment to the primary accent. With **two colors**, tint/shade the ground pigment for the structural roles and reuse the primary accent for secondary emphasis at a lower area or adjusted lightness. With **three**, reserve the third for a second accent. With **four**, use the fourth as an elevated field or ink when its contrast permits. Keep at least one original pigment visible, e.g. as a swatch or illustration fill.
2. Allocate approximately **60% ground, 30% supporting fields and 10% combined accents** across the principal composition. Estimate areas on a screenshot, excluding photography and text glyphs. A 10% accent budget can be a single button and a few small editorial marks. Treat the ratio as a composition starting point.
3. Derive `--ground` and `--elevated` from low-chroma versions of the surface hue. Start near OKLCH lightness 95% and 99% for paper, or 18% and 23% for a dark canvas. Derive `--ink` toward the opposite end, then move `--ink-muted` toward the surface only as far as body contrast allows. Use `--border` for a crisp 1px edge. An input whose outline identifies the control needs a stronger edge than a decorative divider.
4. Assign `--accent-1` to the primary action or key data series and `--accent-2` to a distinct secondary role. Choose an explicit label color on filled actions. If a source accent fails as link text, retain the original fill in artwork and adjust the link role's lightness. Add underlines, labels or marker shapes wherever hue carries meaning.
5. For dark mode, exchange the lightness roles of paper and ink, raise the elevated surface above the ground and retune each accent against both surfaces. Keep each action's semantic identity. In 3D views, check overlays against the brightest and darkest rendered frames, or put text on an opaque backing.
6. Measure composited sRGB pairs in each supported mode and state. AA requires **4.5:1** for normal text and **3:1** for large text (24 CSS px regular or about 18.67 CSS px bold). AAA text requires **7:1** and **4.5:1**, respectively. Essential component boundaries, state indicators and meaningful graphics need **3:1** against adjacent colors at AA. Test both inks on both surfaces, every button label on its fill, links, hover and focus. Compare unrounded ratios. The dataset's `maxContrast` describes only the strongest original pair. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

### Curated domain-to-Sanzo-Wada matrix

Each row preserves the complete source combination. The last column identifies a place to use the original pigments before deriving the structural tokens.

| Domain | ID | Pigments in dataset order | Website application |
|---|---|---|---|
| Editorial/Publishing | SW-016 | Vandyke Red `#82241f` · Pale King's Blue `#a7d4e4` | Book review masthead |
| Editorial/Publishing | SW-126 | Ivory Buff `#ebd3a2` · Yellow Ocher `#e2b540` · Deep Lyons Blue `#1c4286` | Atlas captions and folios |
| Editorial/Publishing | SW-261 | Red `#a72144` · Pale Lemon Yellow `#ffefae` · Calamine BLue `#78cdd0` · Warm Gray `#a1a39a` | Magazine section tabs |
| Luxury/Fashion | SW-101 | Cameo Pink `#e0b3b6` · Deep Lyons Blue `#1c4286` | Lookbook title plate |
| Luxury/Fashion | SW-236 | Khaki `#bc892b` · Deep Lyons Blue `#1c4286` · Purple Drab `#84565b` | Tailoring collection index |
| Luxury/Fashion | SW-331 | Indian Lake `#c53c69` · Dull Violet Black `#1e0e3f` · Light Mauve `#9a72aa` · Violet `#4f4086` | Eveningwear image mat |
| SaaS/DevTools | SW-006 | Grenadine Pink `#f48067` · Deep Indigo `#051230` | Terminal command highlight |
| SaaS/DevTools | SW-141 | Orange `#f37420` · Yellow Green `#afd472` · Dark Tyrian Blue `#12354e` | Build queue activity |
| SaaS/DevTools | SW-281 | Pale Lemon Yellow `#ffefae` · Benzol Green `#00978d` · Cobalt Green `#96d1aa` · Antwarp Blue `#007190` | Trace timeline series |
| Architecture/Industrial | SW-011 | Ivory Buff `#ebd3a2` · Mineral Gray `#a2b0ad` | Material library sheets |
| Architecture/Industrial | SW-146 | Khaki `#bc892b` · Deep Grayish Olive `#635a3a` · Diamine Green `#1a7444` | Site plan layers |
| Architecture/Industrial | SW-296 | Sulpher Yellow `#f5ecc2` · Ochraceous Salmon `#d8a37b` · Pale Raw Umber `#71502f` · Slate Color `#34454c` | Survey drawing legend |
| Food/Craft/Botanical | SW-086 | Raw Sienna `#bb7125` · Sea Green `#00b49b` | Glazed ceramics catalogue |
| Food/Craft/Botanical | SW-121 | Brown `#7c4226` · Ochraceous Salmon `#d8a37b` · Lincoln Green `#555832` | Orchard harvest labels |
| Food/Craft/Botanical | SW-311 | Pompeian Red `#ab2439` · Cream Yellow `#fdbf68` · Dark Greenish Glaucous `#b7c2a9` · Light Green Yellow `#c7d14f` | Seasonal menu chapters |
| Athletic/Energy | SW-046 | Orange `#f37420` · Black `#111314` | Race bib numerals |
| Athletic/Energy | SW-151 | Sulpher Yellow `#f5ecc2` · Yellow Orange `#f99d1b` · Vandar Poel's Blue `#064f6e` | Split time emphasis |
| Athletic/Energy | SW-326 | Sulpher Yellow `#f5ecc2` · Peach Red `#f15a30` · Yellow Green `#afd472` · Night Green `#87c540` | Track meet lane markers |
| Music/Culture/Zine | SW-051 | Carmine Red `#a62c37` · Blue `#006eb8` | Gig poster blocks |
| Music/Culture/Zine | SW-181 | Carmine Red `#a62c37` · Violet `#4f4086` · Cotinga Purple `#501345` | Record sleeve typography |
| Music/Culture/Zine | SW-276 | Eosine Pink `#f37f94` · Seashell Pink `#fdd4bd` · Yellow Green `#afd472` · Black `#111314` | Festival stage tabs |
| Finance/Institutional | SW-002 | Yellow Orange `#f99d1b` · Dark Tyrian Blue `#12354e` | Annual report callouts |
| Finance/Institutional | SW-191 | Light Brown Drab `#b59392` · Yellow Ocher `#e2b540` · Blue `#006eb8` | Portfolio overview |
| Finance/Institutional | SW-321 | Light Brown Drab `#b59392` · Sulpher Yellow `#f5ecc2` · Deep Slate Olive `#253122` · Salvia Blue `#97acc8` | Economic outlook charts |
| 3D/Creative Studios | SW-036 | Sulphine Yellow `#c19f2c` · Turquoise Green `#b5decc` | Sculpture viewer backdrop |
| 3D/Creative Studios | SW-211 | Apricot Orange `#f68c50` · Olive Yellow `#a6a159` · Deep Indigo `#051230` | Model inspection points |
| 3D/Creative Studios | SW-286 | Burnt Sienna `#ae5224` · Orange Yellow `#fcb315` · Peacock Blue `#00939b` · Violet Blue `#40456a` | Material turntable lighting |

### Worked pair and OKLCH surface stepping

SW-002 pairs Dark Tyrian Blue `#12354e` with Yellow Orange `#f99d1b`. Their contrast is approximately 6.0:1. On paper, a blue action can carry an orange label. On a dark canvas the orange action can carry the blue label. Both combinations support AA body text. For AAA body text use a separately tested label. For the low-contrast SW-001 pair, preserve both source colors in an illustration and derive a deep ink and pale surface for reading.

In HSL, yellow and blue can share a lightness value while appearing dramatically different in brightness. OKLCH separates perceptual lightness (L), chroma (C) and hue angle (h). Step L while keeping C low and hue stable to create related surfaces. Reduce C when a color falls outside sRGB and retest the mapped result. WCAG contrast uses relative luminance, so equal steps in L do not guarantee equal contrast. [CSS Color 4](https://www.w3.org/TR/css-color-4/)

This Tailwind CSS v4 recipe implements SW-002. Set `data-theme="dark"` on the root for the dark version. Use `bg-ground text-ink` for the page and `bg-accent-1 text-accent-2` for the action. A colored label on a different background requires its own contrast check. [Tailwind theme variables](https://tailwindcss.com/docs/theme)

```css
@import "tailwindcss";

:root {
  color-scheme: light;
  --ground: oklch(96% 0.012 85);
  --elevated: oklch(99% 0.005 85);
  --border: oklch(59% 0.025 245);
  --ink: #12354e;
  --ink-muted: oklch(44% 0.035 245);
  --accent-1: #12354e;
  --accent-2: #f99d1b;
}

:root[data-theme="dark"] {
  color-scheme: dark;
  --ground: oklch(18% 0.025 245);
  --elevated: oklch(23% 0.03 245);
  --border: oklch(58% 0.03 245);
  --ink: oklch(95% 0.012 85);
  --ink-muted: oklch(75% 0.025 85);
  --accent-1: #f99d1b;
  --accent-2: #12354e;
}

@theme inline {
  --color-ground: var(--ground);
  --color-elevated: var(--elevated);
  --color-border: var(--border);
  --color-ink: var(--ink);
  --color-ink-muted: var(--ink-muted);
  --color-accent-1: var(--accent-1);
  --color-accent-2: var(--accent-2);
}
```

## Additional curated systems

These print, material and historical references use **UI Forge screen interpretations**. Pigment, paper, illumination and print processes affect physical color. Use the specified hex values to reproduce these website treatments.

| System | Ground and supporting surface | Ink | Accent roles |
|---|---|---|---|
| Nippon traditional colors | Washi `#f6f1e7` page, Kinari `#e8dfca` inset | Sumi `#282723` | Shu vermilion `#c53d28` seal, Ai Indigo `#244760` link, Matcha `#94a478` illustration |
| Bauhaus | Plaster `#f3ead9`, buff `#e2d2b6` navigation | Charcoal `#242424` | Red `#bd3028` action, yellow `#edbd36` geometric index, blue `#244b85` chapter bar |
| Josef Albers color interaction | Clay `#b65a42` and petrol `#28575a` adjacent exhibit panels | Umber `#302922` on cream `#f4e9d4` caption strip | Repeat the same ochre `#d8a552` square on both panels to show how a surround changes its appearance |
| Risograph spot inks | Warm Newsprint `#f2e9d7`, buff `#e6d8bd` inset | Federal Blue `#3d5588` | Fluorescent Orange `#ff7477` overprint motif, Teal `#00838a` series, Sunflower `#ffb511` edition mark |
| Dieter Rams / Braun industrial precision | Warm Alabaster `#ede9dc`, Aluminum `#c3c5be` panel | Olive Charcoal `#373a32` | Braun Signal Orange `#ed671c` active switch with a position marker |
| Swiss International editorial | Paper White `#f6f3eb`, Warm Stone `#dad5cb` section band | Swiss Black `#20201f` | Signal Red `#c83229` folio or primary action |

### Published digital palettes

The swatches come from the named editions. The table assigns them to website roles. Accents in this table are mark or fill colors. Derive any additional border, muted ink or text-on-fill colors with the protocol above.

| Edition | Ground | Elevated | Ink | Accent 1 / accent 2 | Source |
|---|---|---|---|---|---|
| Flexoki Light (Steph Ango) | `#fffcf0` | `#f2f0e5` | `#100f0f` | `#205ea6` reference link / `#bc5215` marginal mark | [Flexoki](https://stephango.com/flexoki) |
| Catppuccin Latte | `#eff1f5` | `#e6e9ef` | `#4c4f69` | `#1e66f5` selection / `#fe640b` annotation | [Catppuccin](https://catppuccin.com/palette/) |
| Catppuccin Mocha | `#1e1e2e` | `#313244` | `#cdd6f4` | `#89b4fa` selection / `#fab387` annotation | [Catppuccin](https://catppuccin.com/palette/) |
| Nord — Polar Night surfaces and Frost accents | `#2e3440` | `#3b4252` | `#eceff4` | `#88c0d0` active tab / `#8fbcbb` series marker | [Nord](https://www.nordtheme.com/docs/colors-and-palettes/) |
| Gruvbox Dark Medium | `#282828` | `#3c3836` | `#ebdbb2` | `#fabd2f` cursor / `#8ec07c` diff marker | [Gruvbox](https://github.com/morhetz/gruvbox) |
| Rosé Pine main | `#191724` | `#1f1d2e` | `#e0def4` | `#ebbcba` selection / `#9ccfd8` reference | [Rosé Pine](https://rosepinetheme.com/palette/) |
| Everforest Dark Medium | `#2d353b` | `#343f44` | `#d3c6aa` | `#a7c080` selection / `#dbbc7f` highlight | [Everforest](https://github.com/sainnhe/everforest/blob/master/palette.md) |
| Kanagawa Wave | `#1f1f28` | `#2a2a37` | `#dcd7ba` | `#7e9cd8` reference / `#ffa066` annotation | [Kanagawa](https://github.com/rebelot/kanagawa.nvim/blob/master/lua/kanagawa/colors.lua) |

### Contemporary editorial, mineral and studio palettes

| Palette | Ground | Elevated | Ink | Primary fill / secondary mark |
|---|---|---|---|---|
| Terracotta & Sage Limestone | Limestone `#f1ecdf` | `#e0e4d6` | `#332f29` | Terracotta `#aa5038` booking / sage `#81947b` map |
| Deep Petrol & Coral Sand | Petrol `#143d40` | `#204d50` | `#f4e8d6` | Coral `#f49a83` play / sand `#d3b98b` progress |
| Espresso, Champagne & Brass | Champagne `#f4e7cf` | `#e7d5b8` | Espresso `#36271f` | Espresso `#36271f` order / brass `#a48144` stamp |
| Matte Obsidian & Volt Lime | Obsidian `#1c201d` | `#292f2a` | `#eceee3` | Volt lime `#c5f044` start / slate `#99aba4` trace |
| Warm Cream, Cobalt & Saffron | Cream `#f9f0da` | `#eee2c4` | `#22283b` | Cobalt `#2849b8` link / saffron `#eab635` index |
| Deep Forest, Ochre & Linen | Linen `#f1e9d8` | `#e3dac5` | Forest `#233d32` | Forest `#233d32` reserve / ochre `#bf8a39` season |

## Anti-slop ban list

- Ban default purple/cyan gradients on hero text, buttons and panels. Put the primary pigment on the element that owns the action.
- Ban washed-out neon glows used to separate every card. Establish depth with surface lightness and a crisp edge.
- Ban pure `#000` / `#fff` as the default full-page reading pair. Choose a near-black ink and a tinted paper, then measure the pair. Honor user-selected forced colors.
- Reject palettes where color alone communicates an error, selected series or toggle state. Pair the color with text, shape or position.
