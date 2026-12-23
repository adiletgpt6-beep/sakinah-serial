---
name: sakinah-youtube
description: Prepare and publish videos and Shorts to the six Sakinah Day YouTube channels (KG, RU, KZ, UZ, TR, EN) through the YouTube Data API. Use when the user says "загрузи/выложи/подготовь на YouTube/Ютуб", "Shorts", names a language channel, asks to schedule a YouTube video, or asks for the status or statistics of one. Not for Instagram (see sakinah-instagram).
---

# YouTube Sakinah Day

Скрипт: `yt.py` рядом с этим файлом. Каналы: KG (ky), RU (ru), KZ (kk), UZ (uz), TR (tr), EN (en).
YouTube и Instagram независимы: команда для одного никогда не запускает другой.

## Правила
- «Подготовь» = только `preview`. «Загрузи / выложи / запланируй» = разрешение на названное, но сначала покажи предпросмотр. `upload` запускай только после согласия пользователя на показанное.
- По умолчанию видимость `private`. `public` — только если пользователь сказал опубликовать.
- `made_for_kids` спроси, если пользователь не говорил. Не переноси настройки детских проектов.
- Не подставляй файл на другом языке вместо недостающего: скажи, какой версии нет.
- Доступы лежат в переменных окружения `YT_*`. Не выводи их (`env`, `echo`), не проси в чате, не клади в Git.
- «Нужен вход» → попроси повторить `auth` этого канала на своём устройстве.
- Не обещай, что ролик станет Shorts: YouTube решает сам (вертикальный или квадратный, до 3 минут).

## Команды
```
python3 yt.py check                             # проверить каналы, только чтение
python3 yt.py preview job.json                  # предпросмотр, сеть не используется
python3 yt.py upload job.json --confirm КОД     # !!! ПЕРЕДАЁТ ВИДЕО НА YOUTUBE; КОД показывает preview
python3 yt.py status KG VIDEO_ID                # обработка, видимость, статистика
python3 yt.py jobs                              # журнал этой машины
python3 -m unittest discover -s tests           # тесты на имитации
```
Повтор той же команды `upload` безопасен: готовые видео не дублируются, прерванная загрузка продолжается, неудавшаяся обложка ставится отдельно.

## Задание
Можно по одному видео на разные каналы или несколько разных видео на один канал: у каждого свои название, описание, теги, обложка и время.
```json
{"id": "s1-reklama", "items": [
  {"channel": "KG", "file": "kg.mp4", "title": "…", "description": "…\n#sakinahday #той", "tags": ["той"],
   "thumbnail": "kg.jpg", "made_for_kids": false, "synthetic_media": false, "privacy": "private",
   "publish_at": "2027-01-05 19:00", "tz": "Asia/Bishkek"}
]}
```
- `id` не меняй при повторе. Пути — относительно файла задания. `publish_at` необязателен; до него видео закрыто, потом YouTube сам его откроет.
- `synthetic_media: true` — если есть реалистичный контент, созданный ИИ.
- Видео на другом языке: `"language": "ru", "allow_other_language": true`, только если пользователь так решил.
- `allow_repeat: true` — сознательно загрузить тот же файл ещё раз.

## Первый вход (Termux на Android или ноутбук, не облако)
```
python3 yt.py auth KG --client ПУТЬ/client_secret_….json   # и так же RU KZ UZ TR EN
python3 yt.py export --out ПУТЬ/sakinah-youtube-env.txt
```
Содержимое файла пользователь сам вставляет в Environment variables окружения Claude Code, потом удаляет файл. Переменные видны всем, кто пользуется окружением, и самой сессии. Network secret не подходит: Google меняет рабочий токен каждый час, а каналов шесть.
Разрешения: `youtube.upload` (загрузка, обложка) и `youtube.readonly` (проверка канала, статус, статистика). Менять уже загруженное видео скрипт не умеет: это делается в YouTube Studio.

## Ограничения Google (проверено 23.12.2026)
- В режиме Testing вход живёт 7 дней. Для постоянной работы нужен статус In production (Google Auth Platform → Audience → Publish app); меняет только владелец.
- 100 загрузок в сутки на весь проект, остальные запросы — 10 000 единиц. У канала есть и свой дневной лимит.
- Со 2.11.2026 проекты без аудита могут публиковать открыто. Первую загрузку всё равно проверь через `status`.
