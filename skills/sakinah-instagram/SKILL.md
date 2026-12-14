---
name: sakinah-instagram
description: Publish videos (Reels) to the user's Instagram account @sakinah.day (Sakinah, sakinah.day) through the Instagram Graph API. Use when the user says "загрузи/выложи/опубликуй в Инстаграм", "в sakinah.day", "в аккаунт Сакина", "Reels", "Instagram", or asks to post a series episode, an ad or any video there. Also for checking the account or the posting limit.
---

# Публикация в Instagram @sakinah.day

Аккаунт: **@sakinah.day**, IG user id `17841474308201271` (портфолио Muslim Kids Media, приложение Meta «Sakinah Reels»).
Скрипт: `ig-publish.sh` рядом с этим файлом (`~/.claude/skills/sakinah-instagram/ig-publish.sh`).

## Доступ
- Токен (начинается на EAA) хранится ТОЛЬКО как network secret окружения для хоста **graph.facebook.com**. Прокси подставляет его сам — в запросах пиши `Authorization: Bearer proxy-injected`.
- Никогда не проси токен в чате, не печатай и не сохраняй его. Если `ig-publish.sh check` даёт ошибку 190/401 — вызови `request_credential` (host `graph.facebook.com`, bearer) и попроси пользователя заново: developers.facebook.com → приложение Sakinah Reels → Варианты использования → Instagram API → «2. Сгенерируйте маркеры доступа» → «Сгенерировать маркер».
- graph.instagram.com НЕ используется (токен EAA там не работает). rupload.facebook.com закрыт сетью.

## Порядок
1. Команда пользователя «загрузи/выложи в Инстаграм …» — это и есть разрешение на публикацию указанного. Не публикуй ничего, о чём не просили. Если неясно, что именно выкладывать, — уточни.
2. `bash ~/.claude/skills/sakinah-instagram/ig-publish.sh check` — проверка доступа и лимита (100 публикаций/сутки).
3. Видео и обложка должны иметь ПУБЛИЧНЫЕ https-ссылки:
   - если файл уже в публичном GitHub-репозитории (например `adiletgpt6-beep/sakinah-serial` — публичный) и запушен: `https://raw.githubusercontent.com/<owner>/<repo>/<branch>/<path>`;
   - иначе закоммить файл в публичный репозиторий текущей сессии и запушь (только в разрешённую ветку), либо спроси пользователя, где разместить. Проверь, что ссылка отдаёт 200.
   - видео: mp4 H.264/AAC, вертикальное 9:16, до 15 мин; обложка: JPG 1080×1920 (PNG сконвертируй: `PIL ... .convert('RGB').save(x.jpg, quality=90)`).
4. Подпись — в файл (scratchpad), на кыргызском, по образцу ниже. Указывай только РЕАЛЬНЫЕ функции sakinah.day (без выдуманных цен и функций).
5. `bash ig-publish.sh reel VIDEO_URL CAPTION_FILE COVER_URL` — ждёт обработку и публикует.
6. Дай пользователю ссылку permalink. Обложку уже вышедшего поста API сменить не может; удалить пост через API нельзя — только в приложении («⋯» → «Удалить»).

## Сериал «Убада» (репо sakinah-serial)
Видео: `ubada/out/ubada_epNN.mp4`, обложки: `ubada/out/cover_epNN.png` (JPG-версию сделай `cover_epNN.jpg`, закоммить и запушь). Серии 1–30. Названия/сюжет — `ubada/README.md`.

## Реальные функции sakinah.day (для подписи)
Личная ссылка с именем гостя; 6 языков (кыргызча, орусча, казакча, өзбекче, түркчө, англисче); место тоя на карте; таймер до тоя; музыка; ответ гостя «келем» с числом гостей; все ответы и пожелания в админке (поиск, CSV).

## Образец подписи
```
🌙 «Убада» — 30-бөлүм: «Аманат»
1-сезондун соңу! Берилген убада аткарылдыбы? Аягына чейин көрүңүз 💚

💌 Тоюңузга онлайн чакыруу — sakinah.day
✨ Ар бир конокко анын аты жазылган жеке шилтеме
🌍 6 тил: кыргызча, орусча, казакча, өзбекче, түркчө, англисче
📍 Той өтүүчү жер картада
⏳ Тойго чейинки таймер
🎵 Музыка
✅ Конок «келем» деп жооп берет, канча киши келерин жазат
📊 Бардык жооптор жана каалоолор админкада: издөө, CSV тизме

Чакыруу жасатуу үчүн: sakinah.day
#убада #sakinahday #той #үйлөнүүтоюу #чакыруу #онлайнчакыруу #кыргызстан #мультсериал
```
