# Costs and timings (measured, H200 / L40S)

| Job | Time | Cost |
|---|---|---|
| Wan2.2 A14B, 1280×720, 81 frames, 40 steps | ~25 min/shot (36.6 s/step) + ~100 s load | ~$2/shot |
| Wan weights download (CPU, once, into Volume) | ~10 min | cents |
| VoxCPM2, 8 lines | ~3 min on L40S | cents |
| Chatterbox, 8 lines | ~1 min on L40S | cents |
| VoxCPM2 clone, 6 lines × 3 takes | ~3 min on L40S | cents |
| Wan2.2 + Lightning LoRA, 1 take | ~85 s + ~90 s load on H200 | ~$0.2/take |
| ACE-Step 1.5 turbo, 4 × ~80 s | ~2 min on L40S | cents |
| LTX-2.5 distilled, 1920×1088, 121 frames, weights cached | ~2 min/shot on H200 | well under $1/shot |
| VibeVoice-Realtime, 8 lines × 1 preset voice | ~2.5 min on L40S | cents |
| Remotion render, 60 s 1080p, both formats | ~4–5 min on Modal (16 CPU, parallel) | cents |

Four shots ≈ $8; run them in parallel so wall time is one shot, not four.
