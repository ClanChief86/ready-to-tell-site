#!/usr/bin/env bash
# Numbered versions of the site's code. GitHub runs this by itself (.github/workflows/versions.yml).
#   tools/version.sh save        give the published copy the next version number
#   tools/version.sh back v3     put the site's code back to version 3, as a new version
set -euo pipefail

save() {
  git fetch -q --tags origin
  if [ -n "$(git tag --points-at HEAD --list 'v[0-9]*')" ]; then echo "Already saved."; return; fi
  last=$(git tag --list 'v[0-9]*' --sort=-v:refname | head -1)
  next="v$(( ${last#v} + 1 ))"
  range=${last:+$last..HEAD}
  { echo "Published $(TZ=America/Denver date '+%B %-d, %Y at %-I:%M %p') Mountain time."
    echo; echo "**What changed**"; echo
    git log --no-merges --format='- %s (%an)' ${range:-HEAD} | head -40
    echo; echo "**To come back to this version:** Actions > Go back to a version > Run workflow > type \`$next\`."
  } > /tmp/notes.md
  gh release create "$next" --target "$(git rev-parse HEAD)" --title "Version ${next#v}: $(git log -1 --no-merges --format=%s | cut -c1-90)" --notes-file /tmp/notes.md
}

back() {
  want=${1:-}; [[ "$want" =~ ^[0-9]+$ ]] && want="v$want"
  [[ "$want" =~ ^v[0-9]+$ ]] || { echo "Type a version like v3."; exit 1; }
  git fetch -q --tags origin main live
  git rev-parse -q --verify "refs/tags/$want" >/dev/null || { echo "There is no $want. See the Releases page."; exit 1; }
  git config user.name "Ready to Tell versions"; git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
  git checkout -q -B main origin/main
  # Published work already has a version number. Work that wasn't published yet is kept on its own branch.
  if ! git diff --quiet origin/live HEAD -- animations preview; then
    keep="kept/$(date -u +%Y-%m-%d-%H%M%S)"; git push -q origin "HEAD:refs/heads/$keep"
    echo "Work that wasn't published yet is kept on branch $keep."
  fi
  git merge-base --is-ancestor origin/live HEAD || git merge -q -s ours origin/live -m "Join live into main"
  # Only the code and preview go back. The guides and rules stay current.
  git rm -rq --ignore-unmatch animations preview
  git checkout "$want" -- animations preview
  if git diff --cached --quiet; then echo "The code already matches $want."; else git commit -qm "Went back to version ${want#v}"; fi
  git push -q --atomic origin HEAD:main HEAD:live
  echo "The site's code is back to $want."
}

"$@"
