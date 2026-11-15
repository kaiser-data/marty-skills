---
name: modal-video-production
description: "Produces narrated promo, demo and explainer videos for LinkedIn posts, articles, product launches and challenge submissions: real Playwright screen footage, AI b-roll from LTX-2.5 / Wan2.2, an open TTS voice (VoxCPM2 / Qwen3-TTS / VibeVoice) and an ACE-Step score written to the cut, rendered on Modal GPUs, checked with earshot and Whisper, and cut in Remotion into 16:9 and 4:5 feed versions with burned-in captions. Use when asked to make a video, promo, teaser, demo reel, launch clip or LinkedIn video for a product, repo, article or challenge (e.g. 'make an astounding video for the product', 'a video for the LinkedIn post', 'demo video for the mloda challenge'), when newly starred sound or video libraries should be used in a film ('use these sound libraries and make a new video'), when Seedance/ElevenLabs/Runway-style output is wanted without a paid API, or when a Remotion + Modal video pipeline needs fixing."
metadata:
  version: "1.10.0"
---

# Modal Video Production

Script → real footage → GPU b-roll and voice on Modal → Remotion edit → 16:9 master + 4:5 feed cut.
A starter kit with every piece lives in `scripts/kit/`; copy it, don't rewrite it:

```bash
bash ~/.claude/skills/modal-video-production/scripts/new_project.sh <project-dir>
```

## Non-negotiables

1. **Never let AI draw the product.** Product UI, terminals, numbers and charts come from real
   capture. Generated video is only for mood b-roll (sky, objects, abstract motion). A generated
   "UI" is a fabricated feature.
2. **Every narrated claim must be true on screen.** Before locking the script, run any live
   feature you will show (AI answers, search, counts) and read the output. If it is wrong, change
   the shot or the line — not the truth. Verify on-screen numbers against the data source.
3. **Label synthetic media.** End card line: "Narration: AI-generated voice (<model>). <shots>:
   AI-generated (<model>). App footage: real screen recording." (EU AI Act Art. 50.)
4. **Heavy compute never runs on the user's laptop.** Rendering (Remotion), ffmpeg
   interpolation/re-encoding, transcription batches and generation go to Modal
   (`modal/render.py`, `modal/wan.py`, `modal/tts.py`) or a home GPU box (e.g. a Jetson) if the
   user has one. The laptop only edits text, captures footage and views results. A local
   Remotion render pegs every core for minutes and its frame cache can fill the disk (ENOSPC
   mid-render). Check `df -h` before writing anything large, delete your own intermediates
   (screencast frames, stills) as soon as they are encoded.
5. **Pick models by Hugging Face evidence, not GitHub commits.** A model repo goes quiet once the
   weights ship, so GitHub "health" calls good models "Declining" — and a tool card that says
   Declining undercuts a promo. Rank candidates per task with
   `HfApi().list_models(pipeline_tag=..., sort="trendingScore", expand=["likes","downloads","trendingScore","cardData"])`
   (likes = "hearts", 30-day downloads, trending), then check the licence in the card before use.
   Show those numbers on the tool cards. Prefer open weights the user can run on their own Modal.
   **Candidates first from the user's own stars:** the Astrolab landscape reports
   (`~/claude-projects/products/github-stars-analyzer/reports/<topic>.md`, e.g. `voice-agents.md` lists
   every starred TTS repo) give the shortlist; Hugging Face ranks it; the model card's licence decides.
   2026-11-02 TTS check: k2-fsa/OmniVoice led on downloads (2.9M/30d) but its weights are CC-BY-NC — out.
   **Start from `reports/video-creation.md`** (the Astrolab guide "How the Best Videos Are Made"): 45 starred tools
   per film step, task rankings, and a Hugging Face table (hearts, 30-day downloads, licence, "commercial film in
   the EU?") per model. **MiniMax H3** (open weights, 6.3M downloads/30 d on 2026-11-04, native stereo audio, 2K)
   leads on downloads, but its licence excludes the EU, UK, USA and South Korea, *outputs included* — never use it
   for Martin (Germany), however good the numbers look.
6. **Write for someone who has never heard of the product.** Unless the user says the audience
   is developers, assume the viewer does not know the jargon. Name the 3–4 words the video cannot
   avoid and give each a one-line everyday picture ("a repository is one project's home, like one
   book in a public library"; "a star is a public vote of trust"). Keep technical terms off screen
   or in small print for the developers who look for them. The same rule applies to the product's
   own landing page: if the film says "constellations", the site should too.
7. **Mix for a phone in a noisy room.** Most views are on phone speakers, which cannot play
   anything under ~200 Hz. See *Audio for mobile* below; check the mix there, not on headphones.
8. **Re-record after any redesign.** App footage is a snapshot. If the product's UI changed since
   the capture, the film is out of date; recapture before re-cutting.
9. **Keep the previous cut.** Before overwriting a delivered render, copy it to
   `out/<name>-prev.mp4` for an A/B listen, and archive the old version off the laptop (e.g. the
   user's Jetson storage) rather than deleting it.
10. **Use the project's own evidence to pick tools when it has some** (a stars dataset, a
   benchmark, a report). "Picked by X" is a strong closing beat — but only say what X actually did.

11. **Say what the product does, never what others can't.** "You have to restart your client after
   every change" was false for some clients (desktop apps can reload servers); the user struck it.
   Write "it does X with ease", not "without it you're stuck". Same for numbers the narration
   leans on: use the user's own published figure (README/docs) and say where it comes from, or
   leave it out.
12. **On-screen overlays follow the footage clock.** An overlay that states a result (a counter,
   "15°C") must appear no earlier than the frame where the real recording shows it. Find that frame
   on a 1 s contact sheet of the clip, convert to scene frames (`(t - cut.start) / rate * 30` + the
   Terminal fade-in), then grab the rendered frame at that moment and look.
13. **Ask "voice or text only?" before any TTS run, and default to text only for German or
   internal films.** On 2026-11-02 Martin rejected a German Qwen3-TTS narration for a club
   explainer ("not narration … sound is not good") after the GPU run had already started. The
   films run muted in WhatsApp and LinkedIn feeds anyway. A silent cut carries the story with
   large, short on-screen headings per scene (one claim each, e.g. "3 Stimmen = Sieg?"), with
   scene lengths set by reading time (~2.5 words/s + 1.5 s) instead of voice-line length.
   Offer voice only as an option, after the silent cut, with two sample lines to listen to first.
14. **Modal only where the laptop can't do it, and say why up front.** Martin asked "why do we
   have Modal?" because nothing explained it. Modal earns its place for GPU jobs (TTS, Wan/LTX
   b-roll, music) and for renders when `df -h` shows little free disk. A silent screen-capture
   film with no generated media needs no GPU: render it locally once disk allows (≥ 10 GB free),
   and in the plan name which steps use Modal and the reason for each.

## Workflow

1. **Script first** (`script.json`): 6–9 lines, one per scene, 60–75 s total (~150 wpm).
   LinkedIn: hook in the first 3 s with no logo, product name by second 10, one idea per scene,
   CTA + URL last. Pattern that works: **scale → why it matters → 3–4 feature beats → proof/meta
   → call to build**. **Product-first hook** (preferred when the product has a result screen): open on
   the product's own reveal — a score ring drawing 0→N, bars growing — zoomed 3× and pulling out, with the
   question the product answers as the title ("What does a recruiter see?"). If the app has no reveal
   animation, add one to the app (a real improvement), then record it; never fake it in the edit. Dark,
   slow, pensive AI b-roll as the opener was rejected (Linfluence, 2026-11) as unengaging.
   Otherwise open on the biggest *true* number the data gives (e.g. total stars across the
   collection), counting up on screen — impact beats a pain-point opener. On-screen headings must
   be rewritten with every script change; they carry the story when the feed plays muted.
2. **Recon the footage source** — screenshot every page/tab at 1920×1080 before scripting
   interactions (`capture/record.py` has a `recon` style helper; read the screenshots).
   No web app (library, CLI, challenge)? See `references/footage-sources.md`.
3. **Capture real footage** with `capture/record.py` (CDP screencast → JPEG q95 → constant
   30 fps H.264). Never use Playwright `record_video`: its fixed low bitrate blurs UI text.
   Contact-sheet every clip (`ffmpeg ... tile=3x2`) and look before editing.
   **Record web apps at a 1200×675 CSS viewport with `device_scale_factor=1.6`**: frames stay 1920×1080, text is 1.6×
   larger. At a 1920 CSS viewport a report's tables were unreadable even zoomed 1.5× in the edit (2026-11-04). Jump to
   a section by its heading text, re-measuring until late-loading images stop shifting the layout, then scroll
   slowly. Hide dev-only banners with `HIDE_CSS`. Filming an unreleased feature from a local dev server is fine —
   deploy it before the post goes out, or the CTA points at a page without it.
   **Strong logo, little UI?** Make the logo the hero instead of generated scenery: build it up in
   Remotion layers (tails/rays growing, eyes lighting, breathing, blinking) and let a generated
   character in the logo's style match-cut into it. See the `animating-logos` skill.
4. **Voice on Modal** (`modal/tts.py`): render every line with two models, score with
   `modal/score_tts.py` (faster-whisper WER, peak, longest gap). Digits-vs-words WER is noise;
   real misreads and peak ≥ 0.99 (clipping) are signal. **Upbeat / presenter voices: Qwen3-TTS**
   (Apache-2.0) "design then clone": `modal run modal/casting_qwen.py` (VoiceDesign from a text persona,
   vs VoxCPM2 on the same lines) → pick a take → `modal/tts_qwen.py` clones it with the Base model for
   every line × 3 seeds → `python3 modal/pick_qwen.py <voice> script.json <Product>`. Measured
   2026-11-02: Qwen takes stayed within −18…−24 LUFS across seeds and lines spread ≤ 2 LU after cloning;
   VoxCPM2 seeds of one voice swung −14…−44 LUFS. Qwen read "Linfluence" right from the display
   spelling (no alias needed). Calm documentary voices: VoxCPM2; Chatterbox is the
   alternative. Tell the user where both takes are so they can listen — the user's ear decides.
   **Tone:** default to hushed, curious, wonder-filled storytelling; write lines as images and
   questions, not slogans. Punchy ad copy read by TTS comes out shouting ("military", "crazy
   screaming"). Exclamation marks, all-caps words and short imperative lines make TTS shout —
   write full, gentle sentences. **Offer female voices too:** render the same 2 lines in 2–3 calm
   female and male voices and let the user choose by ear before rendering the whole script.
   Reject any take whose loudest line is >3 LU above the median line, or whose peak is ≥ 0.99.
   Cast adult, serious voices as well as warm ones ("a mature narrator in his fifties, grounded,
   calm authority"): a young, bright voice can sound unserious for a product film.
   `modal run modal/casting.py` (edit its `VOICES`/`LINES`) renders every designed voice on the
   same 2 lines × 2 seeds in one L40S call (~3 min); concat each voice's lines and `loudnorm` them
   to one level so the comparison is fair, then open the folder for the user. If the user says
   "go" without choosing, pick one, say which, and render a second voice as the alternative. **Deliver 2–3 finished voice
   versions** (`out/voices/<name>-<voice>-<format>.mp4`) so the user can switch later, rather
   than forcing one choice up front.
   **Consistency:** once the user likes one take, clone it for every other line
   (`modal run modal/tts.py --soft all --ref out/casting/<voice>.wav --ref-text "<its words>"
   --dest-name <voice>-takes`), render 3 seeds per line and keep the quietest correct take
   (`python3 modal/pick_takes.py <voice>`: WER ≤ 0.12, then lowest LUFS + loudness spread).
   Two voices = two `modal run`s in parallel.
5. **B-roll on Modal** — default **LTX-2.5** (`modal/ltx.py`, 22B distilled, native 1080p, 121 frames;
   as of 2026-11 ♥10k, 2.4M downloads/30d, top trending; licence free under $10M revenue; gated on
   HF — the user must accept the terms first; the weights, ~71 GB, are cached into a Volume in
   wave 0). Wan2.2 (`modal/wan.py`, Apache-2.0) is the fallback. Either way, run it in waves —
   follow the `modal-gpu-sweeps` skill: `--dry-run` (CPU: image + weight download into a Volume)
   → one anchor shot → contact-sheet it → remaining shots in parallel (`.map`, one container each).
   Then `modal/wan_fast.py --takes 3` (LightX2V Lightning LoRA, 4 steps: ~85 s/take vs ~25 min)
   for extra seeds; contact-sheet original vs takes per shot and set `PICKS` in `prep.py`.
   Lightning takes look different (busier, more stylised) — they add options, not a free upgrade.
   Measured 2026-11-04 with weights cached in the Volume: 114–126 s per LTX-2.5 shot on an H200 (anchor, then the
   rest in parallel: ~2 min wall). Label each generated shot on screen ("This sky: AI-generated · LTX-2.5").
   Paid alternative with the best quality: Seedance via a provider API (fal/BytePlus) as a Modal
   secret; it cannot run on Modal itself. Wan is 720p-native — don't promise native 1080p.
5b. **Score to the locked cut — music comes last, not first.** Follow *Scoring to picture* below:
   `prep.py` → `python3 music_cue.py cue` (bpm + bar-snapped scenes + exact length) →
   `modal run modal/music.py --cue out/cue.json` (ACE-Step 1.5 turbo, 4 takes, section tags from the
   cue, ~2 min on L40S) → `python3 music_cue.py fit out/music-underscore/take-*.wav --apply` → `prep.py`
   again. Verify "no vocals" with a VAD/Whisper pass; play the top two takes to the user — the ear decides.
   **Plan for 2–3 batches** (65–100 s each on an L40S): on 2026-11-04 one of 12 takes passed every `fit` gate. A
   no-drum caption with a plucked ostinato read as double time (185 bpm) and ran short — keep a soft pulse.
   A synthesized sine pad is a placeholder, not a score.
6. **Stage + edit**: `prep.py` (one shared gain + gentle compressor + soft room for all lines —
   never per-line loudnorm, it lifts quiet lines into a shout; trim silence, minterpolate Wan 16→60 fps so
   slowed shots stay smooth, manifest with real data) → Remotion `edit/` → `npx tsc` →
   render a few stills at scene midpoints and look at them → render both compositions **on
   Modal** with `modal run modal/render.py` (16 CPU, one container per format; it also
   interpolates b-roll to 60 fps and masters the whole mix to −14 LUFS, LRA 7). Check text contrast on
   the brightest b-roll frames: dim ≥ 0.45 under titles, more under gold-on-gold.
7. **Deliver**: `out/<name>-16x9.mp4` (YouTube, site, README) and `out/<name>-4x5.mp4`
   (LinkedIn/Instagram feed, captions burned in, title above). Open the folder, report cost
   from `out/runs.jsonl`, list anything that looked wrong in the product.

**Product-name check (do this per take, by ear or transcript).** WER hides it: a take with
WER 0.05 can still say "Kitsuna" instead of "Kitsune". Grep each transcript for the exact product
name; `pick_takes.py` picks by loudness only, so override its pick by hand when the name is wrong.
TTS mispronounces names most at the **start of a sentence** — "Meet Kitsune MCP, …" fixed a line
where all 3 sentence-initial takes failed. Un-cloned VoxCPM2 lines drifted 19 LU apart (−25 to
−44 LUFS); cloning every line from one good take brought them within 2.5 LU.

## Audio for mobile

Measured on the Astrolab promo (2026-11): the master was −15 LUFS, yet the user found the music
too quiet on a phone. Half the score's energy sat under 200 Hz, which phone speakers drop.

- **EQ the score for small speakers, around the voice** (`prep.py` `phone_score()`): high-pass 45 Hz,
  −5 dB low shelf at 160 Hz, +2.5 dB at 700 Hz, **−3.5 dB at 2.5 kHz**, +3 dB high shelf at 5.5 kHz.
  1–4 kHz is where narration is understood; the old +4 dB at 1.8 kHz pushed the music into the voice.
- **Duck the music under the voice, lift it between lines** (`Promo.tsx` `musicVolume`):
  bed 0.34, 0.17 under speech, 0.3 s ramps. A flat bed is either too quiet in the gaps or
  fights the voice.
- **Master loud but not flat**: gentle compressor (ratio 1.6), then `loudnorm=I=-14:TP=-1.5:LRA=11`; LRA 7 flattened the score's build.
- **Check the phone band**: `ffmpeg -i out.mp4 -af "highpass=f=250,highpass=f=250,ebur128" -f null -`
  shows what a phone actually plays. Compare it with the previous cut, not just the full-band number.
- Voice lines from TTS come out around −26 LUFS; the shared gain in `prep.py` lifts them together.

## Scoring to picture (why the music "doesn't fit")

Silverblock promo, 2026-11-04 — Martin: "the video music is not harmonic to the video". Measured causes,
all four common:
1. **Wrong length, fixed by stretching.** An 84 s take was `atempo`-stretched to 93 s for a 91.6 s cut,
   then the cut was rewritten to ~69 s and the score was never regenerated (the manifest still held
   the old script's lines). Stretching smears transients and moves the tempo; trimming chops phrases.
2. **No arc.** Loudness sat at −13…−15 dB from 8 s to the end: a loop, not a score. Every take was flat.
3. **Cuts off the grid.** Scene lengths came from voice length alone, so scene changes fell at random
   points in the bar; at ~66 bpm a scene change can sit almost a full beat off.
4. **No ending.** The film's 2 s fade cut the take before its final chord; the CTA had no resolution.

Rules (from film/TV scoring practice and the ACE-Step 1.5 tutorial):
- **Lock picture, then score.** Any script or voice-take change that moves a scene length means a new cue
  sheet and new takes. Never reuse a score from an earlier cut.
- **Scenes are whole bars.** `music_cue.py cue` picks a bpm in 72–108 that needs the least padding and
  rounds each scene up to whole bars (`manifest.cue`, read by `Promo.tsx`). Cuts then land on downbeats.
- **Generate the exact length plus ~2 bars, then back-time.** Align the take's own ending to the end card
  and trim the head in whole bars (+ beat phase); `fit --apply` does this. **Never time-stretch** more than
  ~3 %; if the take is short, regenerate.
  **A good take at the wrong tempo: re-cue the picture, not the music.** Astrolab v3 (2026-11-04): asked 92 bpm,
  the only take with a real arc measured ~89–90 (clarity 0.76), so cuts drifted off (4 OK, 3 off). `music_cue.py cue
  --bpm 90` re-snapped the scenes to its real bar length: 6 OK + 2 near. Build earshot `--cues` with the *same head
  trim `fit` reports* — a 60 ms trim mismatch shows up as a constant +85–94 ms offset on every cut.
- **Write the arc into the lyrics field** as section tags — `[Intro - sparse, soft]`, `[Main Theme - gentle
  pulse]`, `[Build - fuller, rising]`, `[Outro - resolve, final chord]` — one short descriptor each (stacked
  descriptors can be sung). Style goes in the caption; **tempo and key go only in `bpm`/`keyscale`**, a BPM
  in the caption fights the parameter. `bpm` is an anchor, not exact (±2–4 %): measure it.
- **Underscore, not a song, under narration** (`--style underscore`, now the default): chords, pads, soft
  pulse, a short returning motif; no lead melody, no busy arpeggios, no risers, no vocals. Glitchy
  arpeggios (the old `tech` caption) compete with speech rhythm.
- **Gate takes on numbers before listening** (`music_cue.py fit`): scene loudness spread ≥ 2.5 dB, lift
  into the last feature beats ≥ 1.5 dB, no dropout before the end, measured tempo within 4 % of the cue.
  On 2026-11-04 every existing take failed the first two — the checker reproduces the complaint.
- **Let earshot listen** (`~/claude-projects/tools/earshot`, MIT, CPU; [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot)).
  Per take: `earshot timeline take.wav --cues "<scene starts + trim>"` → beat clarity (want ≥ 0.5),
  section genres (reject "house", "lo-fi hip hop", "vocal chop" under narration — but ACE-Step electric-piano
  underscore got "lo-fi hip hop / vocal chop / trap" on 11 of 12 takes (2026-11-04), so rank on cue sync and `fit`
  first and name the tag to the user; tags are hints, confirm
  by ear), % of cues on an onset. Per render: `earshot timeline film.mp4 --cues ...` and `earshot critique
  film.mp4`. **`critique` is a mastering gate, not a fit test:** the old Silverblock cut scored
  "launch-grade 22/22" while the music clearly did not fit — only `timeline` with cues showed it
  (pulse clarity 0.18, 38 % of cuts on the grid, genre drifting corporate→house with vocal chops).
  Use the venv python (`.venv/bin/python -m earshot`); each call loads models for ~60 s.
- **Crossfades hide cuts — put an accent on each.** Silverblock v3 (`edit/src/Promo.tsx` `CutAccents`):
  `earshot sfx render knock/wood --pitch A4 --peak -3` on every scene start (vol 0.5, one frame early) and
  `cut_hit/sub --pitch D1` on the 2–3 big beats (vol 0.55) — pitched to the score's key, below the voice
  band. Cue sync went from 67 % to 100 % within 40 ms (median 21 ms). earshot's own "visual events" come
  from frame difference: it misses crossfades and flags in-scene motion instead, so judge sync with
  `--cues`, not with its cut list.
- **Bed follows the arc, master keeps it.** Bed level per cue arc (`manifest.cue_arc`): intro 0.30, main
  0.34, lift 0.42, outro 0.46, ramped over 1.5 s at each cut; −6 dB under speech (earshot's tip: 3–6 dB).
  Master: `acompressor ratio=1.6 threshold=-18dB`, `loudnorm I=-14:TP=-1.5:LRA=11` (was ratio 2.5, LRA 7).
  A voice-led film still measures LRA ~2.5–3 LU overall — the voice sets the integrated level — so read
  the arc from the music stem and by ear, not from the film's LRA.
- **Expect half the takes to fail; batch 6 with a fresh seed.** Silverblock sales cut (88 bpm, 84.5 s): batch 1
  (4 takes, +2 bars headroom) — 0 passed (two ended ~10 s early, others flat or dropped out). Batch 2
  (`--seed 2000 --takes 6`, +4 bars + 4 s headroom) — 2 passed. Seeds were fixed at 1000+k before, so a
  rerun with the same cue returned the same takes.
- **Segment cut-downs reuse the score in bar-aligned slices.** One 20–28 s 4:5 film per wallet/segment
  (Silverblock `Root.tsx` `CUTS`, `Promo only=[...]`): a standalone line ("This DeFi wallet …", not "The second …"),
  then the CTA. Music: each scene plays its own section of the main score (`MusicSlices`: `startFrom` = that
  scene's start in the full film), crossfaded over the scene crossfade — the edit stays on the bar grid, no new
  generation. Short files overshoot single-pass `loudnorm` (+2.2 dBTP, clipped): the master now ends with
  `alimiter=limit=0.8:level=false`. Titles: one line, `nowrap`, ≤ ~38 characters at 46 px on 1080 wide.
- **Then listen at the cuts.** Scrub 2 s around every scene change and the last 6 s; a take that passes the
  numbers can still clash in mood with the voice.

## Video manuals (tutorials)

A manual teaches; a promo persuades. For a "how to use it" film, follow
`references/video-manual.md`: one task per chapter, slower pace (~130 wpm), the exact command or
click on screen and in the caption, every step run in a clean environment first.

## Costs and timings

Measured GPU/CPU times and costs per job (Wan, LTX-2.5, TTS, ACE-Step, renders): `references/costs.md`.
Renders of a ~60 s film took 14–17 min per format on 16 CPUs in 2026-11 — start them early.

## Gotchas

- A CDP screencast has no mouse pointer: viewers of a manual cannot see what was clicked. The kit
  injects `CURSOR_JS` (pointer + click ripple); keep it on for manuals.
- Playwright `click()` scrolls its target into view, which can move the part the narration is
  about off-screen. Click, then scroll back on purpose.

- `pip install voxcpm` can lag its README: `generate(seed=...)` raised `TypeError`. Seed via
  `torch.manual_seed` instead.
- Playwright headless shell needs `python3 -m playwright install chromium`; launch with
  `channel="chromium"` and `--use-gl=angle --enable-webgl --ignore-gpu-blocklist` for WebGL apps.
- Scripted mouse moves run 3–4× slower than planned while a WebGL screencast is active. Record
  generously, then pick `start` and `rate` per clip in `prep.py` `CUTS`.
- `window.scrollTo` silently fails on apps that scroll an inner container — use mouse-wheel
  steps (`smooth_scroll`).
- Elements that act on click (suggestion chips) may submit themselves — don't add a second click
  that waits for a button that never needs pressing.
- Small UI text is unreadable at 1600 px wide: give every app scene a `zoom` + `origin` push-in
  toward the part the narration is about.
- ffmpeg concat of screencast frames: last entry must repeat the final file; durations come
  from CDP `metadata.timestamp`.
- VoxCPM2 style prefixes like `(softly, a hushed storyteller...)` are hidden instructions only
  without a reference voice. In clone mode the model reads them aloud — drop the prefix there.
  A WER check catches this immediately (every take scores > 0.9).
- Remotion `OffthreadVideo` times out (`delayRender ... 28000ms`) on huge screen recordings:
  re-encode clips with `-g 15` (keyframe every 0.5 s) and pass `--timeout 120000`.
- Mac-only fonts (Hoefler Text, SF) don't exist in a Linux render container: list a Linux
  fallback (`EB Garamond`, `Inter`, `DejaVu Sans Mono`, installed via apt) and put it before
  `system-ui`, which otherwise resolves to DejaVu.
- zsh eats `$VAR:c` in ffmpeg filter strings (history modifier) — write `${VAR}`.
- ffmpeg `tremolo` has a 0.1 Hz floor; for slow swells use
  `volume='a*(0.55+0.45*sin(2*PI*f*t))':eval=frame`.
- Lifecycle/health scores built from commit activity under-rate **model-weight repos** (they go
  quiet once weights ship). When choosing a model, compare models with models; "Hot" video
  repos are usually orchestration pipelines that call a model, not the model.
- faster-whisper with `device="cuda"` on a `debian_slim` + pip image fails with
  `libcublas.so.12 is not found` (the TTS wheels don't ship cuBLAS 12 for CTranslate2). Score takes
  with `device="cpu", compute_type="int8"`, or add `nvidia-cublas-cu12` + `nvidia-cudnn-cu12` and set
  `LD_LIBRARY_PATH`. The TTS takes are already rendered by then; put scoring in its own function so a
  crash there doesn't throw away the GPU work.
- Local footage without a site (an explainer HTML file): `BASE = "file:///abs/path.html"`, record at a
  1200×675 CSS viewport with `device_scale_factor=1.6` (= 1920×1080, text stays readable), drop the
  clipboard `grant_permissions(origin=BASE)` (it rejects file URLs), and pad each clip's last frame
  (`tpad=stop_mode=clone:stop_duration=12`) so a scene longer than its recording doesn't go black.
- Never pipe `modal run` into `head`: when head closes, SIGPIPE kills the run mid-job. Redirect
  to a log file and grep it afterwards.
- Modal ships only the entry file: importing a sibling module needs
  `image.add_local_python_source("<module>")`. A failing import makes Modal restart the container
  in a loop — stop it with `modal app stop -y <id>`.
- `ephemeral_disk` has a 512 GiB minimum; leave it unset, the default disk is enough to render.
- ACE-Step 1.5 must be installed with `uv pip install --system -e .` (it pulls `nano-vllm` via uv
  sources); plain pip fails.
- VibeVoice: Microsoft removed the long-form TTS; only Realtime-0.5B (preset voices, no cloning)
  remains. Its demo needs `PYTHONPATH=<repo>`, `flash_attention_2`→`sdpa`, and `voices/` next to
  the script.
- Licences before "commercial promo": F5-TTS weights are CC-BY-NC, fish-speech weights are a
  research licence, LTX-2 is free only under $10M revenue, HunyuanVideo excludes the EU.
- LTX-2.5 weights are gated on Hugging Face: the user must click "request access" first
  (`modal/ltx.py`; its `natten` extra pins a wheel that doesn't exist — the kit strips it).
- Repos like `seedance-2-generator` / `muapi-comfyui` are wrappers around a paid reseller API
  (muapi.ai), not self-hostable models. Seedance has no open weights.
- A rewritten `script.json` with an old `edit/src/manifest.json` renders silently wrong: old voice lines,
  old score. `music_cue.py cue` refuses when a scene id is missing from the manifest; re-run `prep.py`.
- Whisper invents "Thank you for watching." on music-only tails — not a narration bug.
- VibeVoice-Realtime preset "Grace" read "Astrolab" as "Astrolabe"; its output is 24 kHz. Name-check every line of
  every preset voice; `prep.py` resamples to 48 kHz.
- A product-first hook zoomed 1.5× with a linear pull-out cut the page title mid-word halfway through. Give the clip
  `keys` in `CUTS` (`[[0, 1.5], [1.8, 1.5], [2.9, 1.0]]`: hold on the card, open out right after the click).
- A Modal entry file that reads `script.json` at import time fails in the container (`FileNotFoundError:
  /script.json`): only the entry file ships. Keep the lines literal or pass them as arguments.
- A disk cleanup can also delete Playwright's browsers ("Executable doesn't exist … chromium-1217"):
  `python3 -m playwright install chromium` (92 MiB).
- Never pass the product name in Whisper's `initial_prompt` when checking pronunciation: the prompt makes
  it "hear" the name even when the TTS mangled it. Strip apostrophes before WER ("recruiter's" vs
  "recruiters" scored 0.14 on a perfect take).
- Recording an in-app reveal animation (count-up, ring draw): (1) play it once per run, not on every
  re-render as agents stream in; (2) park the camera on the result area *before* it renders; (3) never
  scroll right after it renders — a jump-scroll at 150% zoom stalled the CDP screencast for the whole
  1.5 s count (frames went 0 → final); (4) read the number when the element appears and fail the take
  if it is already past ~20. Live LLM scores vary per run (72/68/82/75 in four runs): take every beat
  that shows the number from the same run.
- zsh: an unmatched glob (`ls out/x-*.mp4`) aborts the whole command line — later steps never run.
- `modal app logs` streams forever — run it in the background and kill it after a few seconds.
- Emoji (🔒 etc.) render as tofu in the Linux render container (no emoji font). Draw icons as inline SVG.
- CSS `hue-rotate` on a raster logo also tints its solid background plate into a visible coloured
  box. Wrap the hued layer in a radial `mask-image` that fades before the plate's edges.
- Homebrew ffmpeg has no `drawtext`; label contact sheets elsewhere. Loudness from ebur128:
  `ffmpeg -nostats -i x -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1`.
- An ACE-Step take asked for 70 s can go silent after ~62 s (fade + early end). Measure 8 s windows
  and make sure the take still has sound under the end card.
- A disk-cleanup run outside the session can delete `edit/node_modules` mid-project (`npx tsc`
  suddenly says "This is not the tsc command you are looking for"). `npm ci` and carry on.
- Wan2.2 Lightning T2V can match a logo's style from words alone: "a stylized low-poly geometric
  fox made of dark faceted obsidian glass with sharp silver edges and glowing white eyes" looked
  like the Kitsune logo's fox. One take per shot (~3 min wall, both shots in parallel) was
  usable; generated scenes come out too bright for a night-palette film: grade with
  `brightness(0.6–0.8) saturate(1.2) contrast(1.1)` plus a navy `multiply` gradient.

## References

- `references/footage-sources.md` — capturing terminals, code, notebooks and articles when there is no web app.
- `references/video-manual.md` — chaptered how-to videos: structure, pacing, verification, brief template, and recording a web-app manual (truth run + free replays, pointer, marks, LLM-variance checks).
- `references/costs.md` — measured times and costs per Modal job.
- `references/linkedin-format.md` — feed specs, caption rules, post copy that goes with the video.
- `scripts/new_project.sh` + `scripts/kit/` — the full working pipeline to copy.
- `animating-logos` skill — turn a static logo into the film's living hero (layer masks, sway, blink, match-cut).
