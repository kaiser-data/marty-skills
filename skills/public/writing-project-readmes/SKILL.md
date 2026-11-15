---
name: writing-project-readmes
description: Use when writing, restructuring or polishing the README of a project people should try, judge or build on — a hackathon entry, a demo, a prototype, an open-source tool, a portfolio repo — especially before a submission, a launch, a pitch or making a repo public. Also use when a README opens with setup instructions, has no live link or "try it" path, lists a stack without saying why, quotes numbers nobody re-measured, or reads like notes to self.
---

# Writing Project READMEs

A README is the project's front door. Most visitors read the top screen and leave, so that screen must
answer three questions: **what is it, does it work, can I try it now.** Everything else is for the few
who scroll: the idea, how it works, how it's built, how to run it.

Reference: the Friends with Benefits README (2nd place, Stripe × Supabase Hack Berlin, Oct 2026),
`~/claude-projects/hackathons/gtm-stripe-supabase/README.md`. Read it once before writing; it is the
shape this skill describes.

## First: collect the facts, then write

A README is made of claims. Gather them before drafting, and only from things you checked today:

- **Live URL and a deep link** a stranger can use in 30 seconds (open it; it must load).
- **Test count**: run the suite and copy the number. Never reuse a number from old notes.
- **Result or award**, event name, place, date. Only if it happened.
- **Media**: pitch video, walkthrough, slides, deck URL. Check each link.
- **Real numbers** for anything quantitative (latency, cost per run, eval scores) with where they came from.
- **Test credentials** the demo needs (Stripe `4242…`, a demo account), and what is fake or test-mode.

Missing a fact? Leave the element out. Never write a placeholder badge, an invented metric or "coming soon".

## The shape

Sections in this order. Skip any that the project hasn't earned (no award → no award badge; nothing
pitched → no go-to-market), but keep the order.

1. **Centered header** (`<div align="center">`):
   - `# <emoji> Name`, then `### <the promise in one line>` written for the user, not the tech.
   - Two bold lines: what it does, in plain words, with the key mechanism.
   - Badges, one row each: result (if any) · live demo + a "try" deep link (`for-the-badge`) · stack badges
     with logos, each naming *what* of the tool is used (`Stripe — Connect · Checkout`) · `tests-N passing`.
   - One credit line: place, event, date, "Built in one day" if true.
   - Media links in one line: `[Pitch video (1:45)] · [Walkthrough] · [Slides]`.
2. **Try it** blockquote: the single fastest path, with exact clicks, test data, and what is not real
   ("No real money moves").
3. **One hero diagram** (`docs/img/*.png`) with an alt text that tells the story by itself.
4. **The idea**: who has the problem and why it hurts, in 3–5 sentences of plain language. Then a
   **Without / With** table: 3–5 rows, each a concrete difference.
5. **How it works**: a numbered list by role or stage. Bold the actor, put one real example input in
   italics (*"Sauna in Kreuzberg, day pass €80…"*). Variants (reward models, verdicts, modes) go in a table
   with an example column.
6. **Go-to-market** (pitched projects only): beachhead, wedge, pricing, unit economics with a real
   number, distribution as a short numbered list, retention, moat. One line each.
7. **Demo script**: table `Time | Beat | On screen`, 5–6 rows, then **Questions we expect** with honest
   answers, including the limits.
8. **Stack**: table `Layer | Tech | Why`. The *why* column is the point; a stack without reasons is noise.
9. **Architecture**: a diagram image, the Mermaid text version inside `<details>`, a sequence diagram for
   the one flow that matters (money, data, a request), a table of functions or endpoints
   (`Function | Does`), and a **Security** list of what is actually enforced.
10. **Repo layout**: a code block tree, one short comment per folder.
11. **Run it locally**: one copy-paste block with commented env vars and the test command with its count.
    Then where each secret lives in production.
12. **Deploy**: the exact commands.
13. **What's next**: one line, items separated by ` · `.
14. **Footer** after `---`: who built it and their roles, tools used, links to design notes, and a
    one-line "never commit keys" note.

## Writing rules

- Short sentences. Bold the phrase a skimmer must not miss; never whole paragraphs.
- Tables for anything compared or enumerated; prose only for the idea.
- Every sentence a reader can check must be true today: links load, numbers re-measured, features exist.
- Name limits plainly ("test mode", "local only", "50 claims is a small set"). Honest limits read as competence.
- No marketing filler (seamless, revolutionary, unlock). No emoji except the one in the title and medal emojis.
- Code, commands, file names, env vars in backticks. Paths relative to the repo root.
- Same language as the repo's audience; for hackathons, English.

## Before you call it done

- Open every link and badge target. Run the commands in "Run it locally" from a clean shell.
- Re-run the tests and compare the count with the badge.
- Render it (GitHub preview, or `gh markdown-preview`): centered block intact, tables not broken,
  Mermaid renders, images load.
- Read only the top screen: are *what, does it work, try it now* all answered there?
