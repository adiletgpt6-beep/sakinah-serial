#!/bin/bash
# Installs the sakinah-instagram skill + rules into ~/.claude (run by the Default environment setup script)
# Instagram @sakinah.day skill for every session
S="$HOME/.claude/skills/sakinah-instagram"; mkdir -p "$S"
R=https://raw.githubusercontent.com/adiletgpt6-beep/sakinah-serial/ccr-64cd3359-rf3r4x/skills/sakinah-instagram
for f in SKILL.md ig-publish.sh; do curl -fsSL "$R/$f" -o "$S/$f" || true; done; chmod +x "$S/ig-publish.sh" 2>/dev/null || true
if ! grep -q "INSTAGRAM_RULES" "$HOME/.claude/CLAUDE.md" 2>/dev/null; then
cat >> "$HOME/.claude/CLAUDE.md" <<'IGR'

# INSTAGRAM_RULES

Instagram @sakinah.day connected: skill ~/.claude/skills/sakinah-instagram (script ig-publish.sh).
- "Загрузи/выложи в Инстаграм (sakinah.day)" = use that skill; publish only what the user named.
- After EVERY publication send the user a notification with the cover, the description and the post link (SendUserFile, proactive).
- Token only via the graph.facebook.com Network secret; never ask for it in chat, print or store it.
IGR
fi
