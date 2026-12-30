#!/usr/bin/env python3
"""yt.py — публикация видео на шесть YouTube-каналов Sakinah Day (YouTube Data API v3).

Без сторонних библиотек: один файл работает в облаке Claude Code, на ноутбуке и в Termux.

  auth КОД --client ФАЙЛ   вход в канал (на устройстве с браузером)
  export --out ФАЙЛ        сохранить доступы в файл для настроек окружения Claude Code
  check [КОД ...]          проверить каналы (только чтение)
  preview ЗАДАНИЕ.json     предпросмотр, без обращения к сети
  upload ЗАДАНИЕ.json --confirm КОД   !!! ПЕРЕДАЁТ ВИДЕО НА YOUTUBE !!!
  status КОД VIDEO_ID      видимость, обработка, статистика (только чтение)
  jobs                     локальный журнал загрузок

Значения токенов никогда не печатаются.
"""
import argparse, base64, contextlib, hashlib, http.client, http.server, json, os, re, secrets, shutil
import subprocess, sys, time, urllib.error, urllib.parse, urllib.request, webbrowser
import tempfile
from datetime import datetime, timedelta, timezone
from pathlib import Path

CHANNELS = {  # код: (рабочее название, язык, код языка)
    "KG": ("Sakinah Day KG", "Кыргызский", "ky"), "RU": ("Sakinah Day RU", "Русский", "ru"),
    "KZ": ("Sakinah Day KZ", "Казахский", "kk"), "UZ": ("Sakinah Day UZ", "Узбекский", "uz"),
    "TR": ("Sakinah Day TR", "Турецкий", "tr"), "EN": ("Sakinah Day EN", "Английский", "en"),
}
SCOPES = ["https://www.googleapis.com/auth/youtube.upload",    # загрузка видео и обложки
          "https://www.googleapis.com/auth/youtube.readonly"]  # какой это канал, статус, статистика
API = "https://www.googleapis.com/youtube/v3"
UPLOAD = "https://www.googleapis.com/upload/youtube/v3"
TOKEN_URL = "https://oauth2.googleapis.com/token"
AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
CHUNK = 8 * 1024 * 1024          # кратно 256 КБ — требование YouTube
MIN_LEAD = timedelta(minutes=15)  # publishAt в прошлом = мгновенная публикация, держим запас
TZ_FIXED = {"Asia/Bishkek": timezone(timedelta(hours=6), "Asia/Bishkek")}


http_server = http.server  # имя http ниже занято параметрами функций


class YTError(Exception):
    def __init__(self, msg, reason=""):
        super().__init__(msg)
        self.reason = reason


class NetError(Exception):
    pass


# ---------- сеть ----------
class _NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):  # 308 у YouTube значит «продолжай», а не переадресацию
        return None


def http_request(method, url, headers=None, body=None, timeout=300):
    req = urllib.request.Request(url, data=body, method=method, headers=headers or {})
    try:
        with urllib.request.build_opener(_NoRedirect).open(req, timeout=timeout) as r:
            return r.status, {k.lower(): v for k, v in r.headers.items()}, r.read()
    except urllib.error.HTTPError as e:
        return e.code, {k.lower(): v for k, v in e.headers.items()}, e.read()
    except (OSError, urllib.error.URLError, http.client.HTTPException) as e:
        raise NetError(type(e).__name__ + ": " + str(getattr(e, "reason", e)))


REASONS = {
    "quotaExceeded": "Закончилась дневная квота проекта. Она обновится в полночь по тихоокеанскому времени.",
    "rateLimitExceeded": "Слишком много запросов подряд. Повторите позже.",
    "uploadLimitExceeded": "Канал достиг своего дневного лимита загрузок. Повторите завтра.",
    "insufficientPermissions": "При входе выданы не все разрешения. Нужен повторный вход с обеими галочками.",
    "ACCESS_TOKEN_SCOPE_INSUFFICIENT": "При входе выданы не все разрешения. Нужен повторный вход с обеими галочками.",
    "youtubeSignupRequired": "У выбранного аккаунта нет YouTube-канала. Войдите заново и выберите нужный канал.",
    "accessNotConfigured": "В проекте Google Cloud не включён YouTube Data API v3.",
}


def api_error(status, body):
    try:
        err = json.loads(body)["error"]
        reason = (err.get("errors") or [{}])[0].get("reason", "")
        msg = err.get("message", "")
    except Exception:
        reason, msg = "", ""
    if status == 401:
        return YTError("YouTube не принял доступ. Нужен повторный вход в канал.", "authError")
    return YTError(REASONS.get(reason) or f"Ошибка YouTube {status} {reason}: {msg}"[:400], reason or str(status))


# ---------- хранилище ----------
def home():
    return Path(os.environ.get("SAKINAH_YT_HOME", Path.home() / ".sakinah-youtube"))


@contextlib.contextmanager
def locked(name):
    home().mkdir(parents=True, exist_ok=True, mode=0o700)
    with open(home() / (name + ".lock"), "w") as f:
        try:
            import fcntl
            fcntl.flock(f, fcntl.LOCK_EX)
        except ImportError:  # Windows
            import msvcrt
            msvcrt.locking(f.fileno(), msvcrt.LK_LOCK, 1)
        yield


def load(name):
    p = home() / name
    return json.loads(p.read_text("utf-8")) if p.exists() else {}


def change(name, fn):
    """Прочитать-изменить-записать под блокировкой; запись атомарная, права 0600."""
    with locked(name):
        data = load(name)
        out = fn(data)
        tmp = home() / f"{name}.{os.getpid()}.tmp"
        fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, home() / name)
        return out


def creds(code):
    """Доступ к каналу: сначала переменные окружения, затем локальный файл."""
    e = os.environ
    if e.get(f"YT_REFRESH_{code}"):
        c = {"client_id": e.get("YT_CLIENT_ID"), "client_secret": e.get("YT_CLIENT_SECRET"),
             "refresh_token": e[f"YT_REFRESH_{code}"], "channel_id": e.get(f"YT_CHANNEL_{code}"), "src": "env"}
    else:
        s = load("store.json")
        ch = s.get("channels", {}).get(code)
        if not ch:
            raise YTError(f"{code}: нужен вход в канал.", "needLogin")
        c = {**s["client"], **ch, "src": "file"}
    if not c.get("client_id") or not c.get("channel_id"):
        raise YTError(f"{code}: доступ настроен не полностью (нет client_id или ID канала).", "needLogin")
    return c


def bindings():
    out = {}
    for code in CHANNELS:
        try:
            out[code] = creds(code)["channel_id"]
        except YTError:
            pass
    return out


def assert_distinct():
    seen = {}
    for code, cid in bindings().items():
        if cid in seen:
            raise YTError(f"{seen[cid]} и {code} привязаны к одному каналу {cid}. Загрузка остановлена.", "duplicateBinding")
        seen[cid] = code


# ---------- клиент ----------
class Client:
    def __init__(self, code, http=http_request, sleep=time.sleep):
        self.code, self.http, self.sleep = code, http, sleep
        self.c = creds(code)
        self.token, self.exp = None, 0

    def access(self, force=False):
        if self.token and not force and time.time() < self.exp - 60:
            return self.token
        form = {"client_id": self.c["client_id"], "refresh_token": self.c["refresh_token"], "grant_type": "refresh_token"}
        if self.c.get("client_secret"):
            form["client_secret"] = self.c["client_secret"]
        st, _, body = self.retry("POST", TOKEN_URL, {"Content-Type": "application/x-www-form-urlencoded"},
                                 urllib.parse.urlencode(form).encode())
        try:
            r = json.loads(body)
        except ValueError:
            r = {}
        if st != 200:
            if r.get("error") == "invalid_grant":
                raise YTError(f"{self.code}: вход истёк или отозван. Нужен повторный вход в этот канал.", "needLogin")
            raise YTError(f"{self.code}: Google не обновил доступ ({st} {r.get('error', '')}).", "tokenError")
        self.token, self.exp = r["access_token"], time.time() + int(r.get("expires_in", 3600))
        new = r.get("refresh_token")
        if new and new != self.c["refresh_token"]:
            self.c["refresh_token"] = new
            if self.c["src"] == "file":
                change("store.json", lambda d: d["channels"][self.code].update(refresh_token=new))
            else:
                print(f"ВНИМАНИЕ: Google сменил токен {self.code}; в настройках окружения остался старый.", file=sys.stderr)
        return self.token

    def retry(self, method, url, headers, body=None, tries=4):
        for i in range(tries):
            try:
                r = self.http(method, url, headers, body)
                if r[0] < 500 or i == tries - 1:
                    return r
            except NetError:
                if i == tries - 1:
                    raise
            self.sleep(2 ** i)

    def call(self, method, url, body=None, headers=None, once=False):
        for attempt in (0, 1):
            h = {"Authorization": "Bearer " + self.access(force=attempt == 1), **(headers or {})}
            st, hd, b = self.retry(method, url, h, body, tries=1 if once else 4)
            if st != 401:
                break
        if st >= 400:
            raise api_error(st, b)
        return hd, (json.loads(b) if b else {})

    def get(self, path, **q):
        return self.call("GET", f"{API}/{path}?{urllib.parse.urlencode(q)}")[1]

    def channel(self):
        items = self.get("channels", part="snippet,contentDetails,statistics", mine="true").get("items") or []
        if len(items) != 1:
            raise YTError(f"{self.code}: ожидался один канал, получено {len(items)}.", "channelMismatch")
        return items[0]

    def verified_channel(self):
        ch = self.channel()
        if ch["id"] != self.c["channel_id"]:
            raise YTError(f"{self.code}: вход ведёт на канал {ch['id']} ({ch['snippet']['title']}), а закреплён "
                          f"{self.c['channel_id']}. Операция остановлена.", "channelMismatch")
        return ch

    def find_uploaded(self, ch, file_mark, pages=4):
        """Ищет среди последних загрузок канала видео с меткой этого файла."""
        pl, tok = ch["contentDetails"]["relatedPlaylists"]["uploads"], None
        for _ in range(pages):
            q = dict(part="contentDetails", playlistId=pl, maxResults=50)
            if tok:
                q["pageToken"] = tok
            try:
                r = self.get("playlistItems", **q)
            except YTError as e:
                if e.reason == "playlistNotFound":  # канал без единого видео
                    return None
                raise
            ids = [i["contentDetails"]["videoId"] for i in r.get("items", [])]
            if ids:
                for v in self.get("videos", part="snippet,status", id=",".join(ids), maxResults=50).get("items", []):
                    if any(t.startswith(file_mark) for t in v["snippet"].get("tags", [])):
                        return v
            tok = r.get("nextPageToken")
            if not tok:
                return None
        return None


# ---------- подготовка ----------
def file_sha(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""):
            h.update(b)
    return h.hexdigest()


def probe(path):
    if not shutil.which("ffprobe"):
        return None
    r = subprocess.run(["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(path)],
                       capture_output=True, text=True)
    if r.returncode:
        raise YTError(f"Файл не читается как видео: {path}", "badFile")
    d = json.loads(r.stdout)
    v = next((s for s in d["streams"] if s["codec_type"] == "video"), None)
    if not v:
        raise YTError(f"В файле нет видеодорожки: {path}", "badFile")
    w, h = v["width"], v["height"]
    rot = next((abs(int(x["rotation"])) for x in v.get("side_data_list", []) if "rotation" in x), 0)
    if rot in (90, 270):
        w, h = h, w
    dur = float(d["format"].get("duration", 0))
    return {"w": w, "h": h, "dur": dur, "audio": any(s["codec_type"] == "audio" for s in d["streams"]),
            "shorts": h >= w and 0 < dur <= 180}


def parse_when(text, tz):
    try:
        dt = datetime.fromisoformat(text.replace("Z", "+00:00"))
    except ValueError:
        raise YTError(f"Не понял дату «{text}». Нужен вид 2026-12-24 19:00.", "badTime")
    if dt.tzinfo is None:
        if tz in TZ_FIXED:
            z = TZ_FIXED[tz]
        else:
            from zoneinfo import ZoneInfo
            try:
                z = ZoneInfo(tz)
            except Exception:
                raise YTError(f"Неизвестный часовой пояс: {tz}", "badTime")
        dt = dt.replace(tzinfo=z)
    return dt


def check_lead(dt):
    if dt < datetime.now(timezone.utc) + MIN_LEAD:
        raise YTError("Время выхода уже прошло или наступит раньше чем через 15 минут. "
                      "YouTube открыл бы видео сразу, поэтому загрузка остановлена.", "badTime")


def tags_len(tags):
    return sum(len(t) + (2 if " " in t else 0) for t in tags) + max(0, len(tags) - 1)


def prepare(item, job_id, base):
    code = str(item.get("channel", "")).upper()
    if code not in CHANNELS:
        raise YTError(f"Неизвестный канал «{code}». Есть: {', '.join(CHANNELS)}.", "badJob")
    lang = item.get("language", CHANNELS[code][2])
    if lang not in {v[2] for v in CHANNELS.values()}:
        raise YTError(f"{code}: неизвестный код языка «{lang}».", "badJob")
    if lang != CHANNELS[code][2] and item.get("allow_other_language") is not True:
        raise YTError(f"{code}: язык видео «{lang}», а канал ведётся на «{CHANNELS[code][2]}».", "langMismatch")
    path = (base / item.get("file", "")).resolve()
    if not path.is_file() or path.stat().st_size == 0:
        raise YTError(f"{code}: файл не найден или пустой: {item.get('file')}", "noFile")
    title, desc = str(item.get("title", "")).strip(), str(item.get("description", ""))
    if not title or len(title) > 100:
        raise YTError(f"{code}: заголовок должен быть от 1 до 100 знаков (сейчас {len(title)}).", "badJob")
    if len(desc) > 5000 or len(desc.encode()) > 5000:
        raise YTError(f"{code}: описание длиннее 5000 байт (кириллица занимает по 2 байта на букву).", "badJob")
    if re.search("[<>]", title + desc):
        raise YTError(f"{code}: YouTube не принимает знаки < и > в заголовке и описании.", "badJob")
    if not isinstance(item.get("made_for_kids"), bool):
        raise YTError(f"{code}: не указано, предназначено ли видео для детей (made_for_kids: true/false).", "needAudience")
    privacy = item.get("privacy", "public")  # правило владельца: открыто, если не сказано иное
    if privacy not in ("private", "unlisted", "public"):
        raise YTError(f"{code}: видимость должна быть private, unlisted или public.", "badJob")
    when = None
    if item.get("publish_at"):
        if privacy == "unlisted":
            raise YTError(f"{code}: по расписанию видео выходит открытым, «по ссылке» запланировать нельзя.", "badJob")
        when = parse_when(item["publish_at"], item.get("tz", "Asia/Bishkek"))
        check_lead(when)
        privacy = "private"  # требование YouTube: до publishAt видео закрыто
    thumb = None
    if item.get("thumbnail"):
        thumb = (base / item["thumbnail"]).resolve()
        if not thumb.is_file() or thumb.suffix.lower() not in (".jpg", ".jpeg", ".png"):
            raise YTError(f"{code}: обложка не найдена или не JPG/PNG: {item['thumbnail']}", "noFile")
    sha = file_sha(path)
    file_mark = "sd" + sha[:12]
    mark = file_mark + "j" + hashlib.sha256(job_id.encode()).hexdigest()[:6]
    tags = [str(t) for t in item.get("tags", [])] + [mark]
    if tags_len(tags) > 500:
        raise YTError(f"{code}: теги длиннее 500 знаков вместе со служебной меткой.", "badJob")
    status = {"privacyStatus": privacy, "selfDeclaredMadeForKids": item["made_for_kids"]}
    if when:
        status["publishAt"] = when.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    if isinstance(item.get("synthetic_media"), bool):
        status["containsSyntheticMedia"] = item["synthetic_media"]
    body = {"snippet": {"title": title, "description": desc, "tags": tags, "defaultLanguage": lang,
                        "defaultAudioLanguage": lang, "categoryId": str(item.get("category", "22"))}, "status": status}
    try:
        cid = creds(code)["channel_id"]
    except YTError:
        cid = None
    return {"code": code, "path": str(path), "size": path.stat().st_size, "sha": sha, "file_mark": file_mark,
            "body": body, "when": when, "thumb": str(thumb) if thumb else None, "channel_id": cid,
            "thumb_sha": file_sha(thumb) if thumb else None, "info": probe(path), "job": job_id,
            "repeat": bool(item.get("allow_repeat")), "key": f"{cid}:{sha}:{job_id}"}


def load_job(path):
    p = Path(path)
    if not p.is_file():
        raise YTError(f"Нет файла задания: {path}", "badJob")
    try:
        d = json.loads(p.read_text("utf-8"))
    except ValueError as e:
        raise YTError(f"Задание не читается: {e}", "badJob")
    if not d.get("id") or not d.get("items"):
        raise YTError("В задании нужны поля id и items.", "badJob")
    good, bad, seen = [], [], set()
    for it in d["items"]:
        code = str(it.get("channel", "?")).upper()
        try:
            i = prepare(it, str(d["id"]), p.parent)  # на один канал можно несколько разных видео
            if (code, i["sha"]) in seen:
                raise YTError(f"{code}: один и тот же файл указан для канала дважды: {it.get('file')}", "duplicate")
            seen.add((code, i["sha"]))
            good.append(i)
        except YTError as e:
            bad.append((code, e))
    return good, bad


def confirm_code(items):
    """Код меняется при любой правке содержания, поэтому загрузить можно только то, что показано."""
    raw = [[i["code"], i["channel_id"], i["sha"], i["body"], i["thumb_sha"], i["job"], i["repeat"]] for i in items]
    return hashlib.sha256(json.dumps(raw, sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:8]


def show(i):
    b, s, info = i["body"]["snippet"], i["body"]["status"], i["info"]
    name, lang, lc = CHANNELS[i["code"]]
    print(f"\n[{i['code']}] {name} · {lang} ({lc}) · канал {i['channel_id'] or 'НУЖЕН ВХОД'}")
    if b["defaultLanguage"] != lc:
        print(f"  ВНИМАНИЕ: язык видео {b['defaultLanguage']}, а канал ведётся на {lc}")
    print(f"  Файл: {i['path']} ({i['size'] / 1e6:.1f} МБ)")
    if info:
        kind = "подходит под Shorts (решает YouTube)" if info["shorts"] else "обычное видео"
        print(f"  Видео: {info['w']}x{info['h']}, {info['dur']:.0f} с, {'звук есть' if info['audio'] else 'БЕЗ ЗВУКА'}, {kind}")
    else:
        print("  Видео: параметры не проверены (нет ffprobe)")
    print(f"  Заголовок: {b['title']}\n  Описание: " + b["description"].replace("\n", "\n    "))
    print("  Теги: " + ", ".join(b["tags"][:-1]) + f"  (+ служебная метка {b['tags'][-1]})")
    if i["when"]:
        local = i["when"].strftime("%d.%m.%Y %H:%M ") + str(i["when"].tzinfo)
        print(f"  Выход: {local} = {s['publishAt']} UTC, до этого закрыто")
    else:
        print("  Видимость: " + {"private": "закрыто", "unlisted": "по ссылке", "public": "ОТКРЫТО ДЛЯ ВСЕХ СРАЗУ"}[s["privacyStatus"]])
    print("  Для детей: " + ("да" if s["selfDeclaredMadeForKids"] else "нет") + " · реалистичный ИИ-контент: "
          + {True: "да", False: "нет"}.get(s.get("containsSyntheticMedia"), "не указано"))
    print(f"  Обложка: {i['thumb'] or 'нет'}")


# ---------- загрузка ----------
def save(key, **kw):
    change("jobs.json", lambda d: d.setdefault(key, {}).update(kw, updated=datetime.now(timezone.utc).isoformat(timespec="seconds")))


def session_state(cl, uri, size):
    """Сколько байт уже принял YouTube. -> ('done', video) | ('more', offset) | ('dead', None)"""
    st, hd, b = cl.retry("PUT", uri, {"Authorization": "Bearer " + cl.access(), "Content-Length": "0",
                                      "Content-Range": f"bytes */{size}"}, b"")
    if st in (200, 201):
        return "done", json.loads(b)
    if st == 308:
        m = re.search(r"-(\d+)$", hd.get("range", ""))
        return "more", int(m.group(1)) + 1 if m else 0
    if st in (404, 410):
        return "dead", None
    raise api_error(st, b)


def send_file(cl, i, uri, offset):
    fails = 0
    with open(i["path"], "rb") as f:
        while True:
            f.seek(offset)
            data = f.read(CHUNK)
            end = offset + len(data)
            if end >= i["size"]:
                save(i["key"], last_chunk=True)  # дальше потеря ответа может означать готовое видео
            try:
                st, hd, b = cl.http("PUT", uri, {"Authorization": "Bearer " + cl.access(), "Content-Type": "video/*",
                                    "Content-Range": f"bytes {offset}-{end - 1}/{i['size']}"}, data)
            except NetError:
                st = 599
            if st in (200, 201):
                return json.loads(b)
            if st == 308:
                m = re.search(r"-(\d+)$", hd.get("range", ""))
                new = int(m.group(1)) + 1 if m else 0
                fails = 0 if new > offset else fails + 1
                offset = new
            elif st == 401 or st >= 500:
                fails += 1
            else:
                raise api_error(st, b)
            if fails > 5:
                raise YTError("Связь прервалась. Повторите ту же команду: загрузка продолжится с того же места.", "network")
            if st == 401 or st >= 500:
                cl.sleep(2 ** fails)
                if st == 401:
                    cl.access(force=True)
                kind, val = session_state(cl, uri, i["size"])
                if kind == "done":
                    return val
                if kind == "dead":
                    raise YTError("Сессия загрузки закрыта сервером. Повторите ту же команду.", "sessionDead")
                offset = val


def upload_one(i, *a, **k):
    with locked("upload-" + i["code"]):  # две команды сразу не создадут два видео
        return _upload_one(i, *a, **k)


def _upload_one(i, http=http_request, sleep=time.sleep, wait=300):
    code, key = i["code"], i["key"]
    assert_distinct()
    cl = Client(code, http, sleep)
    ch = cl.verified_channel()
    if i["channel_id"] != ch["id"]:
        raise YTError(f"{code}: канал в задании не совпадает с каналом входа.", "channelMismatch")
    st = load("jobs.json").get(key, {})
    vid = st.get("video_id")
    if not vid:
        if i["when"]:
            check_lead(i["when"])
        for k, v in load("jobs.json").items():  # тот же файл в другом задании, даже если канал ещё не обновил список
            if k != key and k.startswith(f"{ch['id']}:{i['sha']}:") and not i["repeat"] and (v.get("video_id") or v.get("session")):
                raise YTError(f"{code}: этот же файл уже загружался на канал: {v.get('video_id') or 'загрузка не завершена'}. "
                              "Повтор не загружаю.", "duplicate")
        video, uri = None, st.get("session")
        if uri and st.get("meta") != i["body"]:
            raise YTError(f"{code}: начатая загрузка этого файла имеет другое описание или время. "
                          "Верните прежние данные или задайте новый id задания.", "metaChanged")
        if uri:
            kind, val = session_state(cl, uri, i["size"])
            if kind == "done":
                video = val
            elif kind == "more":
                video = send_file(cl, i, uri, val)
            else:
                uri = None
        if not video and not uri:
            found = cl.find_uploaded(ch, i["file_mark"])
            if found and found["snippet"]["tags"] and i["body"]["snippet"]["tags"][-1] in found["snippet"]["tags"]:
                video = found
                print(f"{code}: это задание уже загружено раньше, второе видео не создаю.")
            elif found and not i["repeat"]:
                raise YTError(f"{code}: этот же файл уже есть на канале: https://youtu.be/{found['id']}. "
                              "Повтор не загружаю.", "duplicate")
            elif st.get("last_chunk"):
                raise YTError(f"{code}: прошлая загрузка могла завершиться, но на канале видео пока не видно. "
                              "Проверьте YouTube Studio. Новую загрузку вслепую не начинаю.", "unknown")
        if not video:
            raw = json.dumps(i["body"], ensure_ascii=False).encode()
            hd, _ = cl.call("POST", f"{UPLOAD}/videos?uploadType=resumable&part=snippet,status", raw,
                            {"Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": "video/*",
                             "X-Upload-Content-Length": str(i["size"])})
            uri = hd.get("location")
            if not uri:
                raise YTError(f"{code}: YouTube не открыл сессию загрузки.", "noSession")
            save(key, session=uri, meta=i["body"], state="загружается", code=code, title=i["body"]["snippet"]["title"])
            video = send_file(cl, i, uri, 0)
        vid = video["id"]
        save(key, video_id=vid, session=None, meta=None, state="обрабатывается", code=code, title=i["body"]["snippet"]["title"])
    if i["thumb"] and st.get("thumb_done") != i["thumb_sha"]:
        # для Shorts YouTube принимает обложку только после обработки
        deadline = time.time() + wait
        while video_state(cl, vid)["state"] == "обрабатывается" and time.time() < deadline:
            sleep(15)
        ctype = "image/png" if i["thumb"].lower().endswith("png") else "image/jpeg"
        try:
            cl.call("POST", f"{UPLOAD}/thumbnails/set?videoId={vid}&uploadType=media", Path(i["thumb"]).read_bytes(),
                    {"Content-Type": ctype})
            save(key, thumb_done=i["thumb_sha"])
        except (YTError, NetError) as e:
            print(f"{code}: видео загружено, но обложка не установилась: {e} Повтор той же команды поставит только обложку.")
    s = video_state(cl, vid)
    save(key, state=s["state"])
    return s


def video_state(cl, vid):
    items = cl.get("videos", part="snippet,status,processingDetails,statistics", id=vid).get("items")
    if not items:
        raise YTError(f"{cl.code}: видео {vid} не найдено на YouTube.", "notFound")
    v = items[0]
    if v["snippet"]["channelId"] != cl.c["channel_id"]:
        raise YTError(f"{cl.code}: видео {vid} принадлежит другому каналу.", "channelMismatch")
    s, up = v["status"], v["status"].get("uploadStatus")
    proc = v.get("processingDetails", {}).get("processingStatus")
    if up in ("failed", "rejected", "deleted"):
        state = f"ошибка: {up} {s.get('failureReason') or s.get('rejectionReason') or ''}".strip()
    elif proc in ("failed", "terminated"):
        state = "ошибка: обработка не удалась"
    elif up == "uploaded" or proc == "processing":
        state = "обрабатывается"
    elif s.get("publishAt"):
        state = "запланировано"
    else:
        state = {"public": "опубликовано", "unlisted": "доступно по ссылке"}.get(s["privacyStatus"], "закрыто")
    return {"code": cl.code, "id": vid, "url": f"https://youtu.be/{vid}", "state": state, "title": v["snippet"]["title"],
            "privacy": s["privacyStatus"], "publishAt": s.get("publishAt"), "stats": v.get("statistics", {})}


# ---------- вход ----------
def read_client(path):
    p = Path(path).expanduser()
    if not p.is_file():
        raise YTError(f"Не найден файл клиента: {p}", "noFile")
    try:
        d = json.loads(p.read_text("utf-8"))
    except ValueError:
        raise YTError("Файл клиента не является JSON.", "badClient")
    if "installed" not in d or not d["installed"].get("client_id"):
        raise YTError("Это не JSON клиента типа Desktop app.", "badClient")
    return {k: d["installed"].get(k) for k in ("client_id", "client_secret")}


def exchange(client, code, verifier, redirect, http=http_request):
    form = {**{k: v for k, v in client.items() if v}, "code": code, "code_verifier": verifier,
            "redirect_uri": redirect, "grant_type": "authorization_code"}
    st, _, b = http("POST", TOKEN_URL, {"Content-Type": "application/x-www-form-urlencoded"}, urllib.parse.urlencode(form).encode())
    r = json.loads(b or b"{}")
    if st != 200:
        raise YTError(f"Google не завершил вход: {r.get('error', st)}", "tokenError")
    if not set(SCOPES) <= set(r.get("scope", "").split()):
        raise YTError("Выданы не все разрешения. Повторите вход и отметьте обе галочки.", "insufficientPermissions")
    if not r.get("refresh_token"):
        raise YTError("Google не выдал постоянный доступ. Повторите вход.", "tokenError")
    return r


def bind(code, client, tok, http=http_request, ask=input):
    st, _, b = http("GET", f"{API}/channels?part=snippet&mine=true", {"Authorization": "Bearer " + tok["access_token"]}, None)
    if st != 200:
        raise api_error(st, b)
    items = json.loads(b).get("items") or []
    if len(items) != 1:
        raise YTError("У выбранного аккаунта не нашёлся YouTube-канал. Повторите вход и выберите канал.", "channelMismatch")
    cid, sn = items[0]["id"], items[0]["snippet"]
    print(f"\nВы вошли в канал:\n  Имя:    {sn['title']}\n  ID:     {cid}\n  Адрес:  {sn.get('customUrl', 'не задан')}"
          f"\n  Ссылка: https://www.youtube.com/channel/{cid}")
    have = load("store.json").get("channels", {})
    if code in have and have[code]["channel_id"] != cid:
        raise YTError(f"{code} уже закреплён за каналом {have[code]['channel_id']}. Прежняя привязка сохранена. "
                      "Повторите вход и выберите правильный канал.", "channelMismatch")
    for other, v in have.items():
        if other != code and v["channel_id"] == cid:
            raise YTError(f"Этот канал уже закреплён за {other}. Повторите вход и выберите канал {CHANNELS[code][0]}.", "duplicateBinding")
    if code not in re.findall(r"[A-Z]+", sn["title"].upper()):
        print(f"  ВНИМАНИЕ: в названии нет «{code}». Проверьте, тот ли это канал.")
    if ask(f"Закрепить его за {code} ({CHANNELS[code][1]})? Введите {code} и нажмите Enter: ").strip().upper() != code:
        raise YTError("Привязка отменена, ничего не сохранено.", "cancelled")

    def put(d):
        old = d.get("client")
        if old and old["client_id"] != client["client_id"] and d.get("channels"):
            raise YTError("Другие каналы подключены через другой OAuth-клиент. Используйте тот же JSON.", "badClient")
        d["client"] = client
        d.setdefault("channels", {})[code] = {"refresh_token": tok["refresh_token"], "channel_id": cid, "title": sn["title"]}
    change("store.json", put)
    print(f"Готово: {code} подключён.")


def auth(code, client_path, http=http_request, ask=input, opener=None, timeout=600):
    client = read_client(client_path) if client_path else load("store.json").get("client")
    if not client:
        raise YTError("Укажите файл клиента: --client путь/к/client_secret....json", "badClient")
    verifier, state, got = secrets.token_urlsafe(64), secrets.token_urlsafe(24), {}

    class H(http_server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = dict(urllib.parse.parse_qsl(urllib.parse.urlparse(self.path).query))
            ok = secrets.compare_digest(q.get("state", "").encode(), state.encode())
            if ok:
                got.update(q)
            self.send_response(200 if ok else 400)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write(("Вернитесь в окно программы и подтвердите канал." if ok else "Неверный запрос.").encode())

        def log_message(self, *a):  # адрес содержит код входа — в журнал не пишем
            pass

    srv = http_server.HTTPServer(("127.0.0.1", 0), H)
    srv.timeout = 2
    redirect = f"http://127.0.0.1:{srv.server_port}"
    url = AUTH_URL + "?" + urllib.parse.urlencode({
        "client_id": client["client_id"], "redirect_uri": redirect, "response_type": "code", "scope": " ".join(SCOPES),
        "code_challenge": base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).rstrip(b"=").decode(),
        "code_challenge_method": "S256", "state": state, "access_type": "offline", "prompt": "consent select_account"})
    print(f"Сейчас откроется вход Google. Выберите канал «{CHANNELS[code][0]}» и отметьте обе галочки.")
    if opener:
        opener(url)
    elif shutil.which("termux-open-url"):
        subprocess.run(["termux-open-url", url])
    elif not webbrowser.open(url):
        print("Откройте эту ссылку в браузере на этом же устройстве:\n" + url)
    end = time.time() + timeout
    try:
        while not got and time.time() < end:
            srv.handle_request()
    finally:
        srv.server_close()
    if not got.get("code"):
        raise YTError("Вход отменён." if got else "Вход не завершён за отведённое время.", "cancelled")
    bind(code, client, exchange(client, got["code"], verifier, redirect, http), http, ask)


def export(out):
    s = load("store.json")
    if not s.get("channels"):
        raise YTError("Пока не подключён ни один канал.", "needLogin")
    p = Path(out).expanduser().resolve()
    if any((d / ".git").exists() for d in p.parents):
        raise YTError("Нельзя сохранять доступы внутри Git-репозитория.", "unsafe")
    lines = [f"YT_CLIENT_ID={s['client']['client_id']}", f"YT_CLIENT_SECRET={s['client'].get('client_secret') or ''}"]
    for c, v in s["channels"].items():
        lines += [f"YT_REFRESH_{c}={v['refresh_token']}", f"YT_CHANNEL_{c}={v['channel_id']}"]
    fd = os.open(p, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w") as f:
        f.write("\n".join(lines) + "\n")
    print(f"Сохранено каналов: {len(s['channels'])}. Файл: {p}\nВ нём секреты: никому не отправляйте и удалите после переноса.")


# ---------- команды ----------
def cmd_check(codes, http=http_request):
    bad = 0
    try:
        assert_distinct()
    except YTError as e:
        print("ОШИБКА:", e)
        bad = 1
    for c in codes or CHANNELS:
        try:
            ch = Client(c, http).verified_channel()
            print(f"{c} | {CHANNELS[c][1]} | {ch['snippet']['title']} | {ch['id']} | {ch['snippet'].get('customUrl', '-')} | "
                  f"https://www.youtube.com/channel/{ch['id']} | доступ работает")
        except (YTError, NetError) as e:
            bad = 1
            print(f"{c} | {CHANNELS[c][1]} | {e}")
    return bad


def notice(text, cover, *head):
    """Обложка и описание файлами, чтобы сразу отправить пользователю. Ошибка здесь не портит уже сделанную отправку."""
    try:
        d = Path(tempfile.mkdtemp(prefix="yt-post-"))
        (d / "opisanie.txt").write_text(text + "\n", "utf-8")
        if cover:
            shutil.copyfile(cover, d / ("oblozhka" + Path(cover).suffix.lower()))
        print("\nОТПРАВЬ ПОЛЬЗОВАТЕЛЮ СЕЙЧАС (обложка, описание, ссылка):", *head, *sorted(map(str, d.iterdir())), sep="\n")
        if not cover:
            print("Обложки в команде не было: приложи исходный файл обложки.")
    except OSError as e:
        print("Уведомление не подготовлено:", e)


def cmd_notice(code, vid, cover=None, http=http_request):
    """Уведомление о видео, которое уже на YouTube, например когда вышло запланированное. Ничего не меняет."""
    cl = Client(code, http)
    s = video_state(cl, vid)
    if cover and not Path(cover).is_file():
        raise YTError(f"Обложка не найдена: {cover}")
    text = cl.get("videos", part="snippet", id=vid)["items"][0]["snippet"].get("description", "")
    notice(f"{s['title']}\n\n{text}", cover, f"{s['code']}: {s['state']}", s["url"])


def cmd_upload(job, confirm, http=http_request, sleep=time.sleep):
    good, bad = load_job(job)
    if bad:
        for c, e in bad:
            print(f"{c}: {e}")
        raise YTError("В задании есть ошибки, ничего не загружено.", "badJob")
    if confirm != confirm_code(good):
        raise YTError("Код подтверждения не подходит: сначала preview, затем upload с показанным кодом.", "notConfirmed")
    rc = 0
    for i in good:  # ошибка одного канала не мешает остальным
        try:
            s = upload_one(i, http, sleep)
            print(f"{s['code']} | {s['title']} | {s['state']} | {s['url']}" + (f" | выход {s['publishAt']} UTC" if s["publishAt"] else ""))
            sn = i["body"]["snippet"]
            notice(f"{sn['title']}\n\n{sn['description']}", i["thumb"], f"{s['code']}: {s['state']}", s["url"])
        except (YTError, NetError) as e:
            rc = 1
            print(f"{i['code']} | {i['body']['snippet']['title']} | ошибка | {e}")
    return rc


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    code = lambda s: s.upper() if s.upper() in CHANNELS else ap.error("канал: " + ", ".join(CHANNELS))
    p = sub.add_parser("auth"); p.add_argument("code", type=code); p.add_argument("--client")
    p = sub.add_parser("export"); p.add_argument("--out", required=True)
    p = sub.add_parser("check"); p.add_argument("codes", nargs="*", type=code)
    p = sub.add_parser("preview"); p.add_argument("job")
    p = sub.add_parser("upload"); p.add_argument("job"); p.add_argument("--confirm", required=True)
    p = sub.add_parser("status"); p.add_argument("code", type=code); p.add_argument("video")
    p = sub.add_parser("notice"); p.add_argument("code", type=code); p.add_argument("video"); p.add_argument("--cover")
    sub.add_parser("jobs")
    a = ap.parse_args(argv)
    try:
        if a.cmd == "auth":
            auth(a.code, a.client)
        elif a.cmd == "export":
            export(a.out)
        elif a.cmd == "check":
            return cmd_check(a.codes)
        elif a.cmd == "preview":
            good, bad = load_job(a.job)
            for i in good:
                show(i)
            for c, e in bad:
                print(f"\n[{c}] ОШИБКА: {e}")
            missing = [c for c in CHANNELS if c not in {i["code"] for i in good} | {c for c, _ in bad}]
            if missing:
                print("\nНет версий для каналов: " + ", ".join(missing))
            if bad:
                return 1
            if any(not i["channel_id"] for i in good):
                print("\nЗагрузка пока невозможна: не все каналы подключены.")
            else:
                print(f"\nНичего не загружено. Код подтверждения: {confirm_code(good)}")
        elif a.cmd == "upload":
            return cmd_upload(a.job, a.confirm)
        elif a.cmd == "status":
            s = video_state(Client(a.code), a.video)
            print(json.dumps(s, ensure_ascii=False, indent=1))
        elif a.cmd == "notice":
            cmd_notice(a.code, a.video, a.cover)
        elif a.cmd == "jobs":
            for v in load("jobs.json").values():
                print(f"{v.get('code')} | {v.get('state')} | {v.get('title')} | {v.get('video_id') or '-'} | {v.get('updated')}")
    except YTError as e:
        print("ОШИБКА:", e, file=sys.stderr)
        return 1
    except NetError as e:
        print("Нет связи с YouTube:", e, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
