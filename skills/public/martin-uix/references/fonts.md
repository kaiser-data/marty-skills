# Fonts ready to embed

All of these are bundled in `assets/fonts/` with the Latin subset. Every family is under
the SIL Open Font License, so they can be embedded in any deliverable. Reference them
in the source page as `{{FONT:assets/fonts/<file>}}` (resolved relative to this skill)
or by absolute path, then run `scripts/embed_fonts.py`.

| File | Family / weight | Character | Good for |
|---|---|---|---|
| `newsreader-300.woff2`, `newsreader-400.woff2` | Newsreader 300/400 | Optical-size text serif, warm, bookish | Long reading columns, study guides, essays |
| `public-sans-400.woff2`, `public-sans-600.woff2` | Public Sans 400/600 | Neutral civic grotesque, sturdy | Headings and UI next to a serif body; dashboards |
| `plex-sans-400/500/600.woff2` | IBM Plex Sans | Engineered, slightly technical | Technical reports, tool UIs |
| `plex-serif-500/600/700.woff2` | IBM Plex Serif | Sturdy slab-ish serif | Display headings with Plex Sans body |
| `plex-mono-400/500/600.woff2` | IBM Plex Mono | Clear code mono | Code, parameters, numbers in tables only |
| `inter-var.woff2` | Inter (variable) | The default of the decade | Only when the brief asks for it; it is a warned tell as a display face |

## Pairings that work

- **Reading-first guide**: Newsreader 400 body (18–19px, line-height 1.6), Public Sans
  600 headings and UI, Plex Mono 400 code.
- **Technical report**: Plex Sans body, Plex Serif 600 headings, Plex Mono code.
- **Dashboard**: Public Sans 400/600 throughout, Plex Mono for data columns, with
  `tabular-nums` either way.

Missing italics are not synthesized well. Avoid `font-style: italic` on these faces
(emphasise with weight instead), or add the italic file.

Need a face that isn't bundled? Look for `@fontsource/*` packages in local
`node_modules` (`find ~/claude-projects -path '*@fontsource*' -name '*.woff2'`). Copy
the Latin file into `assets/fonts/`, check that its license is OFL or Apache, and add a
row here.

## @font-face template

```css
@font-face{font-family:"Newsreader";src:url({{FONT:assets/fonts/newsreader-400.woff2}}) format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:"Public Sans";src:url({{FONT:assets/fonts/public-sans-600.woff2}}) format("woff2");font-weight:600;font-display:swap}
@font-face{font-family:"Plex Mono";src:url({{FONT:assets/fonts/plex-mono-400.woff2}}) format("woff2");font-weight:400;font-display:swap}
```
