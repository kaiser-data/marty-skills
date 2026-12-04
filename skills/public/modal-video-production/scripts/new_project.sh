#!/usr/bin/env bash
# Copy the video-production kit into a new project directory and install the editor.
#   bash new_project.sh <project-dir>
set -euo pipefail
dest="${1:?usage: new_project.sh <project-dir>}"
kit="$(cd "$(dirname "$0")/kit" && pwd)"
if [ -e "$dest/script.json" ]; then
  echo "refusing to overwrite: $dest/script.json exists" >&2; exit 1
fi
mkdir -p "$dest"/{capture/clips,out,edit/public}
cp -R "$kit"/. "$dest"/
( cd "$dest/edit" && npm install --no-audit --no-fund >/dev/null )
command -v modal >/dev/null || echo "note: install the Modal CLI (pip install modal) and run 'modal setup'"
python3 -c "import playwright" 2>/dev/null || echo "note: pip install playwright && python3 -m playwright install chromium"
python3 -c "import faster_whisper" 2>/dev/null || echo "note: pip install faster-whisper (narration scoring)"
cat <<EOF
kit copied to $dest
next:
  1. edit script.json (one line per scene)
  2. edit capture/record.py BASE + SCENES, run: python3 capture/record.py
  3. modal run modal/tts.py --dry-run   then   modal run modal/tts.py
  4. edit SHOTS in modal/wan.py; dry-run, one anchor shot, then the rest
  5. python3 prep.py && python3 music_cue.py cue && modal run modal/music.py --cue out/cue.json && python3 music_cue.py fit out/music-underscore/take-*.wav --apply && python3 prep.py && (cd edit && npx tsc -p . && npm run render)
EOF
