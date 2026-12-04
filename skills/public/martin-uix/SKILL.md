---
name: martin-uix
description: Designs and builds Martin's visual deliverables as polished, self-contained local HTML files - study guides, exam prep, explainers, reports, dashboards, landing pages, one-pagers - with a committed visual direction, embedded self-hosted fonts, zero external requests, and a screenshot-verified quality floor. Use when Martin asks to make a page, report, guide, explainer, dashboard or mockup look professional, "professioneller gestalten", "make it high quality", "schöner machen", "bessere UI", redesign or polish an existing HTML page, or when any HTML deliverable is about to be written. Not for app code inside an existing framework design system (follow that system), email HTML (use html-email), or charts alone (use dataviz).
metadata:
  version: 1.0.0
---

# Martin UIX

Martin's house method for visual deliverables. It condenses the design rules from
impeccable (modes, craft floor), taste-skill (tells registry) and frontend-design
(design-plan process), and adds Martin's own guardrails. One page has one idea, one
signature move and a hard quality floor. Every page is checked by looking at it,
never by assuming.

**Core principle: decide the world first, then build, then look.** A page that only
avoids the tells is still empty. The idea comes from the subject. The checks come last.

## Guardrails (Martin's, non-negotiable)

- **Local first.** Write one self-contained `.html` in the working directory: full
  `<!doctype html>`, inline CSS and JS, **no external requests** (no CDNs, no Google
  Fonts). Open it with `open <file>` and give the absolute path.
- **No Artifact tool** unless Martin says "publish", "online" or "share link". When he
  does, publish from the local file so the two never diverge.
- **Fonts are embedded**, never system defaults for display type. Pick from
  `references/fonts.md` and inline them with `scripts/embed_fonts.py`. Keep the
  readable source as `src/<page>.src.html` with `{{FONT:/abs/path.woff2}}` placeholders.
- **Real content only.** Use the brief's actual material. No lorem ipsum, invented
  testimonials, logos or "10,000+ users".
- **Answer in Martin's language** (often German) and keep the page in the content's language.

## Workflow

1. **Name the mode** from the surface, not the product:
   - **Read**: guides, docs, study material. Calm reading column, wayfinding.
   - **Operate**: dashboards, tools. Scanability, consistency.
   - **Persuade**: landing pages, pitches. Bold, committed.
   - **Experience**: showcases. Let the work lead.

   Learning pages are Read plus Operate pieces (quiz, cards, calculator). See
   `references/learning-surfaces.md`.
2. **Write a design plan in 6–10 lines before any code** and show it to Martin in one block:
   - **Palette**: 4–6 named hex values plus the dark-mode mapping.
   - **Type**: 1–2 families with clear roles, plus mono for code only.
   - **Layout**: a one-line concept and an ASCII wireframe.
   - **Signature move**: one, tied to the subject.
   - **Deliberately not**: the defaults you are refusing.
3. **Review the plan against `references/tells.md`.** If any axis lands on a listed
   default without a reason from the brief, change it and say what changed.
4. **Build** following `references/craft-floor.md`.
5. **Verify by looking.** Run `scripts/shot.sh <file.html> [outdir] [anchor-id]` to get
   desktop (1440) and true phone (390) screenshots in light and dark, plus an overflow
   check per render. Shoot the key sections by anchor, not just the top. Read the PNGs and fix everything one look
   shows before you look again. Then syntax-check the JS: extract the `<script>` and
   run `node --check`.
6. **Report briefly**: the path, what the signature move is, what is interactive, and
   any content caveats.

## Fast defaults when the brief leaves an axis free

- Ground: a low-chroma stone or a deep ink. Not cream, and not near-black with neon.
- One accent, used for meaning (state, focus, the signature). Never as decoration.
- Radius chosen once (square-ish 3–4px or fully round). Never 12–16px on everything.
- At most 5 type sizes, far apart. Body 17–19px serif or 16–17px sans, measure 60–75ch.
- Structure from space and tone steps, not boxes, hairlines or card grids.
- Callouts: a tinted background with a bold lead word. No coloured `border-left`.
- Icons: authored inline SVG with one stroke weight, or words. Never emoji.
- Motion: one orchestrated moment, plus feedback on user actions. Respect
  `prefers-reduced-motion`.
- Theme the browser surfaces: `::selection`, `:focus-visible`, `accent-color`,
  scrollbar, `font-variant-numeric: tabular-nums` for numbers.
- Persistence for per-viewer conveniences only (progress, last tab): `localStorage`
  wrapped in try/catch, and the page must work without it.
- Print stylesheet for anything Martin might print (cheat sheets, reports).

## References

- `references/tells.md`: the dated registry of generated-page tells, with status.
- `references/craft-floor.md`: the quality floor, checks and refusals.
- `references/learning-surfaces.md`: patterns for study guides, exam prep and explainers.
- `references/fonts.md`: local woff2 sources ready to embed, with suggested pairings.
- `scripts/embed_fonts.py`: inlines `{{FONT:path}}` placeholders as base64 data URIs.
- `scripts/shot.sh`: headless-Chrome screenshots at desktop and phone, light and dark.

Sources distilled: pbakaus/impeccable (Apache-2.0), Leonxlnx/taste-skill,
Anthropic frontend-design. Re-check the upstream repos when the tells feel dated.
