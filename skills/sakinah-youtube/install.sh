#!/bin/bash
# Ставит навык sakinah-youtube в ~/.claude (строка для Setup script окружения). Instagram не трогает.
S="$HOME/.claude/skills/sakinah-youtube"; mkdir -p "$S"
R=https://raw.githubusercontent.com/adiletgpt6-beep/sakinah-serial/ccr-64cd3359-rf3r4x/skills/sakinah-youtube
for f in SKILL.md yt.py; do curl -fsSL "$R/$f" -o "$S/$f.new" && mv "$S/$f.new" "$S/$f" || { rm -f "$S/$f.new"; echo "sakinah-youtube: $f не скачан" >&2; }; done
exit 0
