---
name: apart-sprint-research
description: Plans, scopes and writes an Apart Research sprint or hackathon project so it competes for a top placing - picking an uncrowded question, building the controls and artifact judges reward, and writing title, abstract and intro around one named contribution. Use when starting, scoping or polishing an Apart sprint entry (Swarm Alignment, AI Collusion, AI Control, Digital Minds, Incident Response, any "research sprint" or weekend AI-safety hackathon with the Impact / Execution / Presentation rubric), when choosing between project ideas for a sprint, when a draft is due in hours, or when reading judge reviews and estimating a placing afterwards.
---

# Apart Sprint Research

Judges score three things 1-5: **Impact & Innovation**, **Execution Quality**, **Presentation & Clarity**.
Each judge reads a batch of entries. Winners are the entries a judge ranks at the **top of their batch**:
8 of 12 winning reviews (three 2026 sprints) compare the entry with the others - "strongest submission
I've reviewed", "best-executed project I reviewed", "clearest and best-validated", "hard to criticize for a
hackathon project". Good is not enough; be the best in the pile on at least one axis and solid on the others.

Evidence and quotes: `references/evidence.md`. Post-sprint placing estimate: `scripts/` (see end).

## 1. Pick a question nobody else in the sprint will pick (hour 0-2)

Impact 4-5 needs "an original approach, or a neglected problem area"; the rubric asks "is this actually new,
or replicating recent work?" The bigger risk is **crowding inside the sprint**: 392 entries in the
AI Collusion sprint, about 14 of them on "innocent behaviour looks like collusion" and 3 using the same
forced-cut audit. A strong paper in a crowded cluster reads as one of many and caps near Impact 3.5.

- List the 3 ideas the track text most obviously suggests. Most teams will do those. Don't, or take a twist
  no one else can (a field you know, a real-world rule, a dataset you own).
- The sprints reward **old problems from other fields with AI agents in place of people** (economics, security,
  epidemiology, institutions). Bring the other field's established method, name it, cite it.
- Winning frames from reviews: an "underexplored attack class", a "setting missing from existing work",
  a construct-validity gap ("readable but not causal"), an instrument that "can actually fail".
- Write the one-sentence contribution now: *"We are the first to measure X, and X changes Y."* If you can't,
  keep choosing.

## 2. Build what earns Execution 4-5 (hour 2-36)

Reviewers of winners name these specifically - plan them in, don't add them at the end:

| Signal judges praise | Concrete form |
|---|---|
| Ground truth / controls | known-positive and known-negative agents, random / null / shuffled-label baselines (`detection-needs-a-denominator`) |
| Breadth that kills "one setting" | sweep models (winners ran 26), parameters, tasks; vary cheap scripted parts on a full grid (`systematic-study`) |
| Held-out / transfer | held-out scenario families, a second benchmark, adversarial evasion attempt |
| Honest failure | report failed predictions and negative results as results; "reported the failure as the result" was praised |
| Verifiable numbers | every number in the paper reproduces from the public repo; judges check ("every number I checked came back exact") |
| Uncertainty | CIs or seed replicates on headline numbers (`seed-replicates-before-effects`) |
| A reusable artifact | benchmark, setting, dataset, monitor, detection rules - 4 of 12 winners were mainly an artifact |

With an agent swarm doing the work: fix the protocol (question, conditions, predictions) in a file first,
let agents fan out over conditions, and keep one owner who reads raw outputs. Volume without a frozen
design reads as a fishing expedition.

## 3. Write so the judge remembers the right thing (hour 30-46)

The judge remembers what the title, abstract, first figure and intro say first. In our AI Collusion entry
the core idea (measuring "price awareness" across 16 models) was in the title and abstract, but the intro and
results led with the legal-rule result; all three judges reviewed only the rule part.

- **One named contribution, same words everywhere**: title, abstract sentence 1-2, intro paragraph 1, first
  figure, conclusion. Name the metric or artifact ("Postcondition Monitor", "twin-pair benchmark").
- **One name per concept.** "Hold rule" in one place and "Rule 1" in another was a reviewer complaint.
- Plain language is rewarded, not penalised ("Nice abstract! clear, easy to understand, concise").
  Concrete examples and units help - but put the technical claim next to them.
- 4-8 pages; first two pages decide (`front-loading-findings`). Limitations stated plainly, near the end.
- Required extras: limitations / dual-use appendix, public repo, optional 3-5 min video.

## 4. Pre-submission check (hour 44-48)

- [ ] Can a judge state the contribution in one sentence after reading the abstract?
- [ ] Is anything in the sprint likely to be the same paper? If yes, does the abstract say what is different?
- [ ] At least one control with a known answer, shown giving that answer.
- [ ] More than one model / setting / parameter value for the headline claim.
- [ ] Every headline number reproduces from the repo; repo link works logged-out.
- [ ] Terms consistent (search the PDF for each concept's synonyms).
- [ ] Failed predictions and limits reported, not hidden.
- [ ] Title is the finding, not the topic ("Omission Attacks: When Doing Nothing Is the Attack").

## 5. After judging: reading reviews and estimating a placing

- Review text predicts placing only weakly. Scoring public critiques on the rubric with two LLMs and
  testing against 12 known winners gave correlation r ~ 0.5 with the true ranking.
  Winners sat anywhere from the top 1% to the top 35% by text score.
- **Number of reviews does not signal a shortlist**: winners had 1-3 reviews, the usual count.
- Politeness is universal ("valuable", "interesting"). The signal is a **comparison with other entries**
  or praise for checked execution; its absence lowers the odds of a prize.
- An invitation to the grantmaking.ai funding form / Apart Studio is a positive signal but not a placing.
- To estimate: `scripts/fetch_reviews.py` (sprint URL → all entries' public reviews, winners marked if
  announced), `scripts/rate_reviews.py` (rubric scores per review via an OpenAI-compatible API).
  Calibrate against a past sprint with announced winners before trusting the rank.
