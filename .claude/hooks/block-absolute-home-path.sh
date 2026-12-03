#!/usr/bin/env bash
# PreToolUse（Edit・Write）: リポジトリ内のファイルにマシン固有のホームの絶対パスを書くのを拒否する。
# AGENTS.md の「マシン固有の絶対パスをリポジトリに書かない」を機械的に守るため。
set -euo pipefail

input=$(cat)
file=$(jq -r '.tool_input.file_path // empty' <<<"$input")
[ -n "$file" ] || exit 0

root="${CLAUDE_PROJECT_DIR:?}"
case "$file" in
  "$root"/*) ;;
  *) exit 0 ;;
esac

text=$(jq -r '.tool_input.content // .tool_input.new_string // empty' <<<"$input")

# このファイル自身が引っかからないよう、パターンの先頭を [U] と書く。
# <name> のような説明用の書き方は、ユーザー名の文字に当たらないので通す。
if grep -Eq '/[U]sers/[A-Za-z0-9._-]+/' <<<"$text"; then
  jq -n '{hookSpecificOutput: {
    hookEventName: "PreToolUse",
    permissionDecision: "deny",
    permissionDecisionReason: "リポジトリにマシン固有の絶対パス（ホームの下）は書けません。リポジトリ内は相対パス、ホームの下は ~ で始まるパスで書いてください。"
  }}'
fi
