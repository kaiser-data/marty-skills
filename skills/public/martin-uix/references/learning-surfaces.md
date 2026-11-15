# Learning surfaces: study guides, exam prep, explainers

Mode: **Read** for the chapters, **Operate** for the tools. The reader's job is to
understand, remember and prove it. Design for all three, in that order.

## Structure that teaches

1. **Orientation first.** Start with what the exam or topic consists of and how the page
   is meant to be used, as a real ordered path (watch → read → recall → drill → test).
   If an official blueprint exists (domains with weights), show it as a proportional
   bar the reader can click. Weight is information, so let it set the widths.
2. **Per chapter**: 2–4 learning objectives ("After this you can…"), then the content,
   then a "Mark as understood" control that feeds the progress shown in the navigation.
3. **Margin notes** for traps and tips: in the right margin at ≥1200px and inline below
   that. Traps are what exams test; label them plainly ("Trap", "Tip").
4. **Must-know facts** marked once, consistently (for example a highlighter swipe).
   The same marking powers **recall mode**: covered facts that the reader clicks to
   reveal. Active recall beats rereading.
5. **Worked examples** from the real domain: a real request, real response fields, a
   real cost calculation. Never toy placeholders.

## Tools that make it stick

- **Flashcards with Leitner boxes** (1→2→3→4, a wrong answer sends the card back to
  box 1). Draw from lower boxes more often. Store box state in localStorage
  (try/catch). Show counts per box.
- **Practice exam**:
  - Study mode gives instant feedback with an explanation.
  - Exam mode samples by the official weights, runs a timer, and hides answers until
    grading.
  - After grading, show per-domain scores and offer "Retry missed only".
  - Keep the best score.
- **Calculator or simulator** for anything numeric the exam asks (costs, limits,
  concurrency). Show the formula next to the result so the reader learns the method.
- **Narrated walkthrough** ("video"): scenes with step-revealed elements, captions
  always visible, and the browser's speechSynthesis as an optional voice. Controls:
  play/pause, step, chapters, speed, and keyboard (Space, ←, →). Offer a real MP4 only
  if asked.
- **Cheat sheet** that prints to one or two pages (`@media print`: hide navigation and
  tools, keep the numbers).

## Accuracy

Every number comes from a primary source fetched in-session (official exam guide, API
docs/OpenAPI). List the sources in the footer with the retrieval date. Flag doc
contradictions to the reader instead of picking silently. Practice questions are marked
as not official.
