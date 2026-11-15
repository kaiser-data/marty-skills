# Video kit

A worked example: a 62 s promo for a web app, built from a real screen recording, four Wan2.2
b-roll shots and VoxCPM2 narration. Swap the content and keep the plumbing.

| File | Edit for a new video |
|---|---|
| `script.json` | narration lines (ids = scene ids in `edit/src/Promo.tsx`) and the VoxCPM style prefix |
| `capture/record.py` | `BASE` and the `scene_*` functions; one function per clip |
| `modal/wan.py` | `SHOTS` prompts, `STYLE`, `NEG`; `GPU` |
| `modal/tts.py` | nothing, usually; add a model branch if needed |
| `modal/score_tts.py` | nothing |
| `prep.py` | `CUTS` (start, rate, zoom, origin per clip), `TOOLS`, disclosure text; `VIDEO_DATA=<json>` for real-number cards |
| `music_cue.py` | after the cut is locked: `cue` (bpm, bar-snapped scenes) and `fit takes... --apply` (rank, back-time, stage the score) |
| `edit/src/Promo.tsx` | `SCENES` (what each scene shows), colours `C`, fonts |

Outputs: `out/tts/<model>/*.wav`, `out/wan/*.mp4`, `out/runs.jsonl` (cost log),
`edit/src/manifest.json`, and the renders.

Render both formats:

```bash
cd edit
npx remotion render src/index.ts Promo     ../out/video-16x9.mp4 --codec h264 --crf 16
npx remotion render src/index.ts PromoFeed ../out/video-4x5.mp4  --codec h264 --crf 18
```
