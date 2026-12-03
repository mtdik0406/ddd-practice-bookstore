#!/usr/bin/env bash
# PostToolUse（Edit・Write）: 編集したファイルに Biome をかけ、自動で直せない違反を Claude に返す。
set -euo pipefail

file=$(jq -r '.tool_input.file_path // empty')
[ -n "$file" ] || exit 0

root="${CLAUDE_PROJECT_DIR:?}"
case "$file" in
  "$root"/*) ;;
  *) exit 0 ;;
esac
[ -f "$file" ] || exit 0

cd "$root"
if output=$(pnpm exec biome check --write --files-ignore-unknown=true --no-errors-on-unmatched "$file" 2>&1); then
  exit 0
fi

jq -n --arg reason "Biome の違反が残っています（自動で直せる分は直しました）:
$output" '{decision: "block", reason: $reason}'
