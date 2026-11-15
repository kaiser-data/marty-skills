# Evidence: what Apart judges rewarded (collected 2026-11-04)

Sources: public critiques on apartresearch.com project pages. AI Collusion sprint (Oct 2026, 392 entries,
421 reviews); AI Incident Response (Sep 2026, 231 entries); Digital Minds (Aug 2026, 233); AI Control
(Mar 2026, 125). Winners = 1st-4th place as listed on the sprint pages (12 projects).

## Rubric (identical across 2026 sprints)

- **Impact & Innovation**: 3 = clear problem, some novelty; 4 = important problem with an original approach,
  or a neglected problem area, others could build on; 5 = genuinely novel, opens a direction. "For scores of
  4-5: is this actually new to the field, or replicating recent work?"
- **Execution**: 3 = competent given the short duration; 4 = thorough, convincing validation, immediately
  useful; 5 = ambitious scope executed rigorously, unusually robust validation.
- **Presentation**: 3 = clear enough; 4 = well structured, audience gets it quickly; 5 = a pleasure to read,
  could serve as a model.

## Winner quotes, by theme

Comparison with other entries (8 of 12 winners):
- "Strongest submission I've reviewed." (AI Control 3rd, ActionLens)
- "The best-executed project I reviewed in this track." (Digital Minds 2nd)
- "This was the clearest and best-validated submission I reviewed." (Digital Minds 3rd)
- "This is probably the most useful submission for defenders that I've read." (Incident Response 1st)
- "An unusually strong sprint submission." (Digital Minds 1st)
- "Hard to criticize for a hackathon project." (AI Control 3rd)

Breadth and rigour:
- "36-task native benchmark, 30-task BashArena transfer, ablation across probe types, 26-model cross-family
  evaluation ... plus an adversarial evasion study."
- "Factorial SELF x OTHER x affect design, held-out scenario families and unseen renderings, lexical
  baselines, ... full-vector and random controls."
- "Every number I checked came back exact." / "I checked your arithmetic and all five ratios reproduce."

Honest failure:
- "The instrument can actually fail. It did fail, you reported the failure as the result."
- "Six predictions published as failures." / "I also like that you report where the method fails."

Neglected problem / artifact:
- "A seriously understudied attack class in AI control." (AI Control 1st, Omission Attacks)
- "Using real low-level software vulnerabilities is a feature missing from existing work ... I'm mostly
  excited by your contribution of the setting itself." (AI Control 2nd)
- "A complete artifact. A dataset, an environment, a benchmark, a trained model and a transfer analysis."
- Policy entries placed too when actionable: "actionable, common-sense, and reasonable to deploy" with an
  implementation pathway and pilot plan (Incident Response 4th).

Presentation:
- "Nice abstract! clear, easy to understand, concise." (Incident Response 1st)
- "Squeaky clean structure."

## Our own entry (AI Collusion sprint, "How Price-Aware Are AI Agents?")

Three reviews, all favourable, no correctness complaint. Praised: regulatory relevance, "potentially novel"
execution-rule confound, the replay "clean and something other groups should borrow". Criticised: one
market only ("test more sets of market parameters"), inconsistent names (Hold rule vs Rule 1). No reviewer
mentioned the 16-model price-awareness panel, the intended core. No comparison with other entries.
Estimated placing from text, calibrated: most likely rank 60-200 of 392.

## Calibration of review-text scoring

Method: each public critique scored on the three criteria by Qwen3-235B and DeepSeek-V4-Pro (agreement
r = 0.88), averaged per project, shrunk toward the mean for review count. Against the 12 known winners:
median winner at top 9% by text score, 7 of 12 in the top 10%, 3 of 12 at top 32-35%. Fitted latent
correlation with true ranking r ~ 0.5. Review count was not predictive (winners had 1-3 reviews).
