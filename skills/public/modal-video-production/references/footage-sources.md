# Footage sources when there is no web app

Real footage beats generated footage for anything a viewer should believe. Pick the source
that shows the actual work.

| Story | Capture | Tool |
|---|---|---|
| Web app / dashboard | CDP screencast | `kit/capture/record.py` |
| CLI, library, challenge entry (e.g. a Python package, a data pipeline) | Scripted terminal session rendered to video | `vhs` (charmbracelet) `.tape` file → mp4; or `asciinema rec` + `agg` → gif → ffmpeg |
| Code walkthrough | Code as motion graphics in Remotion: syntax-highlighted blocks, line highlights, typed reveals | Remotion component + `shiki` for highlighting |
| Notebook / results | Render the notebook to HTML, then screencast-scroll it like a web page | `jupyter nbconvert --to html` + `record.py` |
| Article / LinkedIn long post | Pull-quotes and key figures as kinetic type over b-roll; charts rebuilt in Remotion from the article's real numbers | Remotion + `dataviz` skill for chart rules |
| Benchmark / leaderboard | Animated bar race or table built from the result JSON, never from memory | Remotion, data loaded from the run's output file |

## Terminal capture recipe (vhs)

```tape
Output demo.mp4
Set FontSize 28
Set Width 1920
Set Height 1080
Set Theme "Catppuccin Mocha"
Set TypingSpeed 45ms
Type "pip install mloda" Enter
Sleep 2s
Type "python run_pipeline.py" Enter
Sleep 6s
```

- Run the commands for real first and make sure they succeed — the tape replays a real session.
- Hide secrets: use `Hide` / `Show` around setup lines, never type tokens on screen.
- Big font (28+) — feed viewers watch on phones.

## Challenge / competition videos

- Open on the problem the challenge poses, in one sentence, not on your name.
- Show the result number on screen with its source (eval command, log line), then explain how.
- Keep it inside the challenge's length limit; check the submission rules for required
  disclosures (AI use, team members, licence).
