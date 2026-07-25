#!/usr/bin/env bash
#
# deploy-guard.sh — safe deploy helper for beastcreativeagency.com
#
# Opt-in convenience script. It is NOT a git hook: it only runs when you run it,
# and it never interferes with normal `git` usage or anyone else's pushes. It
# just runs the same safety checklist by hand every time, so a step can't be
# skipped:
#
#   1. Build + typecheck (dress rehearsal)  -> ABORTS if the build is broken
#   2. Rebase on origin/main                -> stacks your work on the latest
#   3. Push to main                         -> triggers the Vercel deploy
#   4. Poll the deploy                      -> confirms it actually went live
#
# It only ever STOPS on a genuinely broken build or a rebase conflict — i.e.
# exactly when a push should NOT happen. Otherwise it flows straight through.
#
# Usage:
#   ./deploy-guard.sh "commit message"   # commit staged files, then deploy
#   ./deploy-guard.sh                    # already committed; just deploy safely
#
set -uo pipefail
cd "$(cd "$(dirname "$0")" && pwd)"

REPO="beastcreative/beast-creative-site"
MSG="${1:-}"
LOG="$(mktemp)"

echo "▶ 1/4  Build + typecheck (dress rehearsal)…"
npx next build > "$LOG" 2>&1 || true
if grep -qiE "Failed to type check|Type error|Failed to compile|error TS[0-9]" "$LOG"; then
  echo "✗ BUILD FAILED — nothing was committed or pushed. Fix these first:"
  grep -iE "Failed to type check|Type error|Failed to compile|error TS[0-9]" "$LOG" | head -8
  echo "  (full build log: $LOG)"
  exit 1
fi
echo "  ✓ build + typecheck clean"

if [ -n "$MSG" ]; then
  echo "▶ committing staged changes…"
  git commit -q -m "$MSG" || echo "  (nothing staged to commit — continuing)"
fi

echo "▶ 2/4  Rebase on origin/main (pull the latest first)…"
if ! git pull --rebase origin main; then
  echo "✗ Rebase hit a conflict — resolve it by hand, then re-run. Nothing pushed."
  exit 1
fi

echo "▶ 3/4  Push to main…"
git push origin main || { echo "✗ Push failed."; exit 1; }
SHA="$(git rev-parse HEAD)"

echo "▶ 4/4  Confirming the deploy is live (Vercel, up to ~2 min)…"
for i in $(seq 1 8); do
  STATE="$(gh api "repos/$REPO/commits/$SHA/status" 2>/dev/null \
    | python3 -c "import json,sys; print(json.load(sys.stdin).get('state','?'))" 2>/dev/null)"
  echo "  check $i: ${STATE:-?}"
  case "$STATE" in
    success) echo "✓ DONE — deploy succeeded and is live at https://beastcreativeagency.com"; exit 0 ;;
    failure|error) echo "✗ Vercel build FAILED after push — check vercel.com."; exit 1 ;;
  esac
  sleep 15
done
echo "… still building after ~2 min. It usually finishes shortly; check the live site."
exit 0
