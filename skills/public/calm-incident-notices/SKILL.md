---
name: calm-incident-notices
description: Writes and reviews calm, neutral notices that tell members, customers or a community about a security incident — hacked website, malware, phishing, data breach, compromised account — so the few who may be affected recognise themselves and act, without alarming everyone else. Use when drafting or correcting a newsletter, email, WhatsApp/Slack/group message, website banner or FAQ answer about a hack or breach, when a draft sounds scary, technical or lecturing, or when someone asks to "inform the members", "write a warning", "don't make people panic".
---

# Calm Incident Notices

A public incident notice has two readers: the many who are fine and the few who must act.
Write so the many can stop worrying and the few recognise themselves and act fast. Every
sentence must serve one of the two. Anything that only explains, impresses or warns in
general gets cut.

## The core move: split the readers, reassure first, then a scoped warning

Tell readers what happened in plain words, then give each group its own short block:

> **What happened** — Between 25 and 27 October, some visitors saw a box that looked like
> the usual "I'm not a robot" check. Clicking it secretly copied a command, and the page
> then asked people to press a few keys, for example Windows key + R, then Ctrl + V, then
> Enter. Doing this ran the command on the computer and could install harmful software.
>
> **If you only visited the website**, you very likely have nothing to worry about. A quick
> virus scan and an up-to-date browser are still a good idea.
>
> **If you pressed those keys, please act quickly:** disconnect the computer from the
> internet · from another device, change your email password and other important
> passwords · if it's a work computer, let your company's IT know.

- **Concrete cue + absolute dates** let people sort themselves. Name exactly what the
  affected person saw and did; vague cues ("were asked to press certain keys") leave the
  people who are actually affected unsure whether this is about them.
- **Reassurance comes before the warning.** The unaffected majority reads its own clear
  answer first, so the urgent block that follows reads as "not me".
- **Urgency is fine when it's tied to a condition.** "If you pressed those keys, please act
  quickly" helps the few and doesn't alarm the rest. Unconditional urgency ("act now",
  "urgent" in the subject line) alarms everyone.

This explicit two-tier version is the default; it is what was actually sent in the
reference case (see `references/template-and-example.md`). A softer version without key
sequences or steps only fits when nobody needs to act fast, e.g. a leaked newsletter list
with no passwords in it.

## Rules

1. **Describe the effect in one plain clause, no more.** "could install harmful software"
   tells the affected group why speed matters. Don't list everything an attacker could do
   with it.
2. **Calibrate, never absolute.** "very likely", "as a precaution". Never "100 % safe",
   "no data was affected" or "nothing happened" before it is verified. Say "we're checking
   whether any data was affected and will keep you posted" instead.
3. **Plain words, no jargon.** "hacked" is fine if it's true and the sender wants it said
   plainly. Avoid jargon like ClickFix, payload, C2, exfiltration. At most one ⚠️, on the
   scoped warning block only, never in the subject line.
4. **The reader's actions are public, internals are not.** Keys the visitor pressed,
   dates and what they saw: include them. IPs, entry point, plugin or malware names,
   compromised accounts, how the attacker got in: keep them internal.
5. **No judging, no blame, no names.** Don't comment on how convincing the trick was or
   who reported it, don't thank or name individuals, don't hint at whose password leaked.
6. **Short apology, then forward.** "We're sorry for the trouble this causes." Then what
   happens next ("a new website was already in preparation, we're bringing it forward").
7. **Teach the tell, plus a phishing shield.** One line on how the real thing behaves
   ("A real robot check only ever asks you to click a box or choose images, never to press
   keys or open a program") and "We will never ask you for a password or to install
   anything." Attackers often follow up with fake "security" mails.
8. **One contact, live and tested before sending.** A dedicated address (e.g. `website@…`)
   that forwards to the person answering. If it doesn't exist yet or no test mail arrived,
   that blocks sending: create and test it, or use an address that already works.
9. **Absolute dates**, never "the last 2 days". Promise the next update or "we'll let you
   know once …".
10. **Same facts everywhere.** The newsletter is the master; WhatsApp/group text is the
    short version with identical dates and wording. Same content in every language.

## Layering — what goes where

| Layer | Audience | Content |
|---|---|---|
| Public notice | everyone | what happened (reader's view), reassurance for visitors, scoped steps for the affected, the tell, phishing line, contact |
| 1:1 reply | someone who says "that was me" | follow-up help: sign out of all devices, full scan or have the computer checked, check for strange logins or forwarding rules |
| Internal | team, leadership | timeline, IPs, entry point, legal deadlines (e.g. GDPR 72 h), open tasks |

## Workflow

1. Collect the verified facts: what visitors saw and did, date range, current status, contact.
2. Draft with the template in `references/template-and-example.md`.
3. Run the checklist below; cut every sentence that serves neither reader.
4. When correcting a colleague's draft: send reasons first, as suggestions ("a few small
   ideas, totally optional"), then the full revised text as a second message. The sender
   has the final say on tone. Once they've chosen, check facts and the contact address,
   and don't re-argue the style.
5. Render check: remove artefacts that don't work in the medium (e.g. "Calendar Loading…"
   from an embed in an email).

## Checklist before sending

- [ ] Can an affected person recognise themselves from the concrete cue and dates?
- [ ] Does someone who only visited get a clear "very likely nothing to worry about" before any warning?
- [ ] Is every urgent word tied to an "If you …" condition?
- [ ] No absolute claims, no unverified "no data affected"?
- [ ] Contact address live and a test mail received? (blocker)
- [ ] Absolute dates, the tell and the phishing line present?
- [ ] No names, no thanks to individuals, no blame, no internal technical detail?
- [ ] Same facts in every channel and language?

This is communication guidance, not legal advice: a calm notice does not replace a required
breach notification to an authority or to affected people. Leadership decides that separately.

## References

- `references/template-and-example.md` — fill-in template, the real sent example, a
  German version, word swaps, and how the draft evolved.
- `FIELD-NOTES.md` — what happened when the skill was used.
