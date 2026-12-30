#!/usr/bin/env bash
# ig-publish.sh — публикует Reels в Instagram @sakinah.day через Graph API.
# Токен НЕ хранится здесь: его подставляет прокси (network secret для graph.facebook.com).
# Использование:
#   ig-publish.sh check                                   — только проверка доступа (ничего не публикует)
#   ig-publish.sh reel VIDEO_URL CAPTION_FILE [COVER_URL]  — опубликовать Reels
#   ig-publish.sh notice MEDIA_ID [COVER_URL]              — обложка, описание и ссылка вышедшего поста (ничего не публикует)
# После публикации reel сам готовит то же уведомление.
# VIDEO_URL и COVER_URL должны быть ПУБЛИЧНЫМИ https-ссылками (mp4 / jpg).
set -euo pipefail
IG=17841474308201271; V=v23.0; G=https://graph.facebook.com/$V
H=(-s -H "Authorization: Bearer proxy-injected")
# Готовит уведомление пользователю: обложка и описание файлами, ссылка. Ничего не публикует.
notice() {
  local out r cov; out=$(mktemp -d "${TMPDIR:-/tmp}/ig-post.XXXXXX")
  r=$(curl "${H[@]}" "$G/$1?fields=permalink,caption,thumbnail_url")
  cov=$(echo "$r" | OUT="$out" python3 -c 'import sys,json,os
d=json.load(sys.stdin); print("ССЫЛКА", d["permalink"], file=sys.stderr)
open(os.environ["OUT"]+"/opisanie.txt","w").write(d.get("caption","")+"\n"); print(d.get("thumbnail_url",""))') || return 1
  curl -sfL "${2:-$cov}" -o "$out/oblozhka.jpg" || { rm -f "$out/oblozhka.jpg"; echo "обложку скачать не удалось, возьми исходный файл"; }
  echo "ОТПРАВЬ ПОЛЬЗОВАТЕЛЮ СЕЙЧАС (обложка, описание, ссылка):"; ls "$out"/*
}
case "${1:-}" in
  check)
    curl "${H[@]}" "$G/$IG?fields=id,username,followers_count,media_count"; echo
    curl "${H[@]}" "$G/$IG/content_publishing_limit?fields=quota_usage,config"; echo ;;
  reel)
    VID="$2"; CAPF="$3"; COV="${4:-}"
    for u in "$VID" ${COV:+"$COV"}; do
      c=$(curl -s -o /dev/null -w '%{http_code}' -I -L "$u"); [ "$c" = 200 ] || { echo "Ссылка недоступна ($c): $u" >&2; exit 1; }
    done
    args=(--form-string media_type=REELS --form-string "video_url=$VID" --form-string "caption=$(cat "$CAPF")" --form-string share_to_feed=true)
    [ -n "$COV" ] && args+=(--form-string "cover_url=$COV")
    r=$(curl "${H[@]}" -X POST "$G/$IG/media" "${args[@]}"); C=$(echo "$r" | python3 -c 'import sys,json;print(json.load(sys.stdin).get("id",""))')
    [ -n "$C" ] || { echo "Ошибка создания: $r" >&2; exit 1; }
    echo "container $C"
    for i in $(seq 1 40); do
      s=$(curl "${H[@]}" "$G/$C?fields=status_code,status"); echo "$s"
      echo "$s" | grep -q FINISHED && break
      echo "$s" | grep -qE 'ERROR|EXPIRED' && { echo "Обработка не удалась" >&2; exit 1; }
      timeout 15 tail -f /dev/null || true
    done
    echo "$s" | grep -q FINISHED || { echo "Не дождались обработки" >&2; exit 1; }
    r=$(curl "${H[@]}" -X POST "$G/$IG/media_publish" --form-string "creation_id=$C"); M=$(echo "$r" | python3 -c 'import sys,json;print(json.load(sys.stdin).get("id",""))')
    [ -n "$M" ] || { echo "Ошибка публикации: $r" >&2; exit 1; }
    # Пост уже вышел: ошибки ниже не должны выглядеть как неудачная публикация.
    curl "${H[@]}" "$G/$M?fields=id,permalink,timestamp" || true; echo
    notice "$M" "$COV" || echo "Пост вышел, но уведомление не подготовлено: ig-publish.sh notice $M" ;;
  notice)
    notice "$2" "${3:-}" ;;
  *) sed -n '2,9p' "$0"; exit 2 ;;
esac
