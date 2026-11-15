# Video manuals (how-to films)

A promo makes someone want the product. A manual gets them from "installed nothing" to "it
worked" without pausing to search. Same pipeline (real capture, TTS on Modal, Remotion, render
on Modal), different rules.

## Shape

- **One task per chapter**, 30–60 s each, 3–6 chapters. Each chapter can also be posted alone.
- Chapter order: *what you'll have at the end* (5 s, show the finished result) → set-up →
  first success → the one thing people get wrong → what to try next.
- Open every chapter with a title card that names the task in the viewer's words
  ("Fix a tool without restarting"), not the feature name (`reload()`).
- End with a recap card listing what the viewer just did, and the docs link.

## Pace and voice

- ~130 words per minute (a promo runs ~150). Leave 1–2 s of silence after every action so the
  viewer can see what changed.
- Calm, friendly, second person: "Now type…", "You'll see…". No hype; the result is the hook.
- Offer a female and a male voice sample before rendering everything (see SKILL.md, step 4).
- Duck the music hard (or drop it) under instructions; music belongs on title cards.

## On screen

- The exact command or click appears **on screen and in the caption**, word for word, in a
  mono font, large enough to read on a phone (terminal font ≥ 28 px at 1080p).
- Zoom into the part of the screen being talked about; never make the viewer hunt.
- Highlight the one thing that changed (a ring, an underline) for ~1 s after each action.
- Secrets, tokens, personal data: hide them in the capture itself (`vhs` `Hide`, demo accounts),
  never blur afterwards.

## Truth check before recording

1. Run every step in a **clean environment** (fresh venv / container / new browser profile)
   exactly as the script says. If a step needs something not in the script, the script is wrong.
2. Record the real session (`record.py` for web, `vhs` for terminals — see
   `footage-sources.md`). No generated UI, ever.
3. Verify every number and output shown on screen against the run's log.
4. After a product release or redesign, re-run the whole manual and re-record what changed.

## Recording a web-app manual (learned on Linfluence, 2026-11)

- **Check the brief against the app before scripting.** The brief said "six specialists" and
  "a mark out of 100" per KPI; the app had five agents and KPIs out of 10 (only the overall was
  /100), and one promised chapter (job alerts) was a separate mock page. Grep the app's step
  list, scales and labels; fix the script, and tell the user what the brief got wrong.
- **One truth run, then free replays.** When a step is paid or slow (scraper import, API
  credit), record it once for real — that clip is both the truth check and footage — and save
  the response (`page.on("response")` → `private/.../import.json`). Retakes serve it back with
  `page.route(url, fulfill(body=saved))`: same real data, no spend. For the waiting step, cut
  a slice of the truth clip (its live counter) and label it "sped up".
- **The pointer is not in the screencast.** Inject `CURSOR_JS` (kit `record.py`, on by
  default) so viewers see where each click lands; the ripple marks the click.
- **Playwright's click scrolls the target into view** and can push the panel the narration is
  about off-screen (the agent steps ticked while the page showed the button). Click, then
  scroll back deliberately to what the line describes.
- **Mark events, cut from marks.** `mark("run")` per action → `clips/<scene>.marks.json`;
  set each scene's clip window from those seconds. Planned timings drift several-fold.
- **LLM output changes every take.** Overall scores ran 77, 72, 76, 81 on the same profile;
  one take's "rewritten" headline was identical to the original. So: never narrate a number
  the model produces; read each take's output (`innerText` of the results) before using it;
  pick on-screen elements by content, not "first button" (the first copy button belonged to
  a different section); read the clipboard back after a copy click
  (`grant_permissions(["clipboard-read","clipboard-write"])`).
- **Pin the model for filming** when the app falls back between providers mid-run: the first
  take showed the score jump 57 → 77 when a fallback model re-ran the agents.
- **Hide, don't fake.** CSS-hide UI that is false or private for this setup (a "runs entirely
  in your browser" banner on a server preset, the settings card) via `HIDE_CSS`, and tell the
  user — it's a product bug to fix, not a film fix. Undecided prices/paywalls: film the
  unlocked state (e.g. `?pro=1`) rather than show a price nobody agreed on.
- **Export artefacts from the same take** (`page.pdf()` after the run) and look at them:
  page 1 of the report PDF printed blank — a product bug, reported, and the film shows the
  real pages instead.
- Personal data of the maker's own consenting profile is fine; keep the raw import, report
  and PDF in the product's gitignored `private/` folder, not in the video project.

## Deliverables

- `out/<product>-manual-16x9.mp4` (full manual, chapters as YouTube timestamps).
- `out/<product>-ch<N>-<slug>-4x5.mp4` per chapter for feeds.
- A text version of the chapters (commands + one-line explanations) to paste under the video
  and into the docs.

## Per-product brief

Write a short `VIDEO-MANUAL.md` in the product folder before scripting:

```markdown
# <Product>: video manual brief
Audience: who, and what they already know.
Promise: what they can do after watching (one sentence).
Chapters: 1 … 2 … 3 … (task in the viewer's words, footage source, length)
Words to explain: the 2–4 terms the film cannot avoid, each with an everyday picture.
Must not show: secrets, other people's data, unfinished features.
Verify first: commands / flows to run in a clean environment before recording.
Open questions for the user: …
```
