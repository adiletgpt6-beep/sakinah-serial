#!/usr/bin/env python3
"""tt.py — черновики видео в TikTok-аккаунты Sakinah Day (Content Posting API, video.upload).

  setup                     ввести Client key и Client secret (ввод скрыт, остаются на этом устройстве)
  auth КОД                  вход в аккаунт (KG RU KZ UZ TR EN) в браузере этого же устройства
  check                     проверить аккаунты, только чтение
  send КОД ФАЙЛ.mp4 [--caption ФАЙЛ.txt] [--again]   ОТПРАВЛЯЕТ ЧЕРНОВИК; публикует человек в TikTok
  status КОД                состояние последних отправок
  move --out ФАЙЛ           перенести доступы в облачное хранилище Upstash, чтобы черновики отправлял Claude Code

Черновик не публикуется сам: приходит уведомление в TikTok, подпись вставляется там.
Значения ключей и токенов не печатаются. TikTok меняет токен при каждом обновлении,
поэтому хранилище одно: на устройстве, а после move в Upstash (зашифровано, общее для телефона и Claude Code).
"""
import argparse, base64, contextlib, getpass, hashlib, hmac, http.client, http.server, json, os, secrets, shutil
import subprocess, sys, time, urllib.error, urllib.parse, urllib.request, webbrowser
import tempfile
from pathlib import Path

ACCOUNTS = {"KG": "sakinah.day.kg", "RU": "sakinah.day.ru", "KZ": "sakinah.day.kz",
            "UZ": "sakinah.day.uz", "TR": "sakinah.day.tr", "EN": "sakinah.day.en"}
SCOPES = "user.info.basic,video.upload"
PORT = 8765
REDIRECT = f"http://127.0.0.1:{PORT}/callback/"
AUTH = "https://www.tiktok.com/v2/auth/authorize/"
API = "https://open.tiktokapis.com/v2"
MB = 1 << 20
HTTPServer, Handler = http.server.HTTPServer, http.server.BaseHTTPRequestHandler
HELP = {
    "spam_risk_too_many_pending_share": "В TikTok уже 5 неопубликованных черновиков за сутки. Опубликуйте или удалите их и повторите.",
    "spam_risk_user_banned_from_posting": "TikTok запретил этому аккаунту публиковать. Проверьте уведомления в приложении.",
    "scope_not_authorized": "При входе не выдано право загружать видео. Войдите заново и включите оба разрешения.",
    "access_token_invalid": "Вход больше не действует. Нужен повторный вход: auth.",
    "rate_limit_exceeded": "Слишком много запросов. Подождите минуту и повторите.",
}


class TTError(Exception):
    pass


def http_request(method, url, headers=None, body=None):
    req = urllib.request.Request(url, data=body, method=method, headers=headers or {})
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            return r.status, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.read()
    except (OSError, http.client.HTTPException) as e:
        raise TTError(f"Нет связи с TikTok ({type(e).__name__}). Повторите ту же команду.")


def home():
    return Path(os.environ.get("SAKINAH_TT_HOME", Path.home() / ".sakinah-tiktok"))


def seal(key, data):
    """Шифрование только на стандартной библиотеке (Termux): поток HMAC-SHA256 со счётчиком, затем HMAC-подпись."""
    k, n = bytes.fromhex(key), secrets.token_bytes(16)
    c = _xor(k, n, data)
    return base64.b64encode(n + c + hmac.digest(k, b"mac" + n + c, "sha256")).decode()


def unseal(key, text):
    k, b = bytes.fromhex(key), base64.b64decode(text)
    n, c, m = b[:16], b[16:-32], b[-32:]
    if not hmac.compare_digest(m, hmac.digest(k, b"mac" + n + c, "sha256")):
        raise TTError("Ключ SAKINAH_TT_KEY не подходит к хранилищу. Проверьте переменные окружения.")
    return _xor(k, n, c)


def _xor(k, n, data):
    ks = b"".join(hmac.digest(k, b"enc" + n + i.to_bytes(8, "big"), "sha256") for i in range(len(data) // 32 + 1))
    return bytes(a ^ b for a, b in zip(data, ks))


class Cloud:
    """Одно хранилище на всех, Upstash Redis по HTTPS. Запись возможна, только пока блокировка наша."""
    STORE, LOCK, TTL = "sakinah-tt:store", "sakinah-tt:lock", 900
    SAVE = "if redis.call('GET',KEYS[1])==ARGV[1] then redis.call('SET',KEYS[2],ARGV[2]) return 1 end return 0"
    FREE = "if redis.call('GET',KEYS[1])==ARGV[1] then return redis.call('DEL',KEYS[1]) end return 0"
    http, sleep = staticmethod(lambda *a: http_request(*a)), staticmethod(time.sleep)

    def __init__(self, c):
        self.c, self.me = c, secrets.token_hex(8)

    def cmd(self, *a):
        for t in range(5):
            try:
                st, b = self.http("POST", self.c["url"], {"Authorization": "Bearer " + self.c["token"],
                                                          "Content-Type": "application/json"}, json.dumps(a).encode())
            except TTError:
                st, b = 599, b""
            if st < 500 and st != 429:
                break
            self.sleep(2 ** t)
        if st != 200:
            raise TTError({401: "Upstash не принял токен. Проверьте SAKINAH_TT_TOKEN.",
                           403: "Нет доступа к Upstash: закрыта сеть окружения (нужен хост *.upstash.io) или неверный токен."}
                          .get(st, f"Хранилище Upstash недоступно ({st})."))
        return json.loads(b)["result"]

    @contextlib.contextmanager
    def store(self, empty=False):
        for _ in range(45):
            if self.cmd("SET", self.LOCK, self.me, "NX", "EX", str(self.TTL)) or self.cmd("GET", self.LOCK) == self.me:
                break
            self.sleep(2)
        else:
            raise TTError("Хранилище занято другой командой. Повторите через 15 минут или дождитесь её конца.")
        try:
            raw = self.cmd("GET", self.STORE)
            if not raw and not empty:
                raise TTError("Облачное хранилище пустое. Нужен перенос с телефона: move.")
            d = json.loads(unseal(self.c["key"], raw)) if raw and not empty else {}

            def save():
                if not self.cmd("EVAL", self.SAVE, "2", self.LOCK, self.STORE, self.me,
                                seal(self.c["key"], json.dumps(d, ensure_ascii=False).encode())):
                    raise TTError("Команда шла слишком долго, запись отменена. Повторите.")
            yield d, save
        finally:
            with contextlib.suppress(TTError):
                self.cmd("EVAL", self.FREE, "1", self.LOCK, self.me)


ENV = {"url": "SAKINAH_TT_URL", "token": "SAKINAH_TT_TOKEN", "key": "SAKINAH_TT_KEY"}


def cloud():
    """Настройки облака: из переменных окружения (Claude Code) или с телефона после move."""
    c = {k: os.environ.get(v, "").strip() for k, v in ENV.items()}
    if any(c.values()):
        if not all(c.values()):
            raise TTError("Не хватает переменных: " + ", ".join(ENV[k] for k in c if not c[k]))
        return checked(c)
    p = home() / "store.json"
    c = json.loads(p.read_text("utf-8")).get("cloud") if p.exists() else None
    return c if c and c.get("ready") else None


def checked(c):
    u = urllib.parse.urlparse(c["url"])
    if u.scheme != "https" or not (u.hostname or "").endswith(".upstash.io"):
        raise TTError("Адрес должен быть вида https://….upstash.io (UPSTASH_REDIS_REST_URL).")
    if len(c["key"]) != 64 or set(c["key"]) - set("0123456789abcdef"):
        raise TTError("SAKINAH_TT_KEY повреждён: скопируйте строку из файла целиком.")
    return c


@contextlib.contextmanager
def store():
    c = cloud()
    with (Cloud(c).store() if c else local()) as (d, save):
        d.setdefault("accounts", {}), d.setdefault("sent", {})
        yield d, save


def move(out, ask=getpass.getpass):
    if cloud():
        c = cloud()
    else:
        with local() as (d, save):
            if not d.get("client") or not d.get("accounts"):
                raise TTError("На этом устройстве нет подключённых аккаунтов, переносить нечего.")
            print("Вставьте два значения из Upstash. На экране они не появятся: вставили, нажали Enter.")
            clean = lambda s: s.strip().split("=", 1)[-1].strip().strip("\"'") if s.strip().startswith("UPSTASH") else s.strip().strip("\"'")
            c = checked({"url": clean(ask("URL: ")).rstrip("/"), "token": clean(ask("Token: ")),
                         "key": (d.get("cloud") or {}).get("key") or secrets.token_hex(32)})
            cl = Cloud(c)
            raw = cl.cmd("GET", cl.STORE)
            if raw:  # своё после обрыва можно переписать, чужое нельзя
                unseal(c["key"], raw)
            d["cloud"] = c
            save()
            with cl.store(empty=True) as (r, put):
                r.update({k: v for k, v in d.items() if k != "cloud"})
                put()
            with cl.store() as (r, _):
                if r != {k: v for k, v in d.items() if k != "cloud"}:
                    raise TTError("Проверка переноса не прошла. Доступы остались на телефоне, повторите.")
            n = len(d["accounts"])
            d.clear()
            d["cloud"] = {**c, "ready": True}
            save()
        print(f"Перенесено аккаунтов: {n}. Телефон теперь пользуется тем же хранилищем.")
    p = Path(out).expanduser()
    fd = os.open(p, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        f.write("".join(f"{v}={c[k]}\n" for k, v in ENV.items()))
    print(f"Строки для Claude Code: {p}\nЭто секрет: вставьте в настройки окружения и удалите файл.")


@contextlib.contextmanager
def local():
    """Прочитать-изменить-записать под блокировкой, атомарно, права 0600."""
    import fcntl
    home().mkdir(parents=True, exist_ok=True, mode=0o700)
    p = home() / "store.json"
    with open(home() / "lock", "w") as lk:
        fcntl.flock(lk, fcntl.LOCK_EX)
        d = json.loads(p.read_text("utf-8")) if p.exists() else {}

        def save():
            fd = os.open(p.with_suffix(".tmp"), os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
            with os.fdopen(fd, "w", encoding="utf-8") as f:
                json.dump(d, f, ensure_ascii=False, indent=1)
                f.flush()
                os.fsync(f.fileno())
            os.replace(p.with_suffix(".tmp"), p)
        yield d, save


def token_call(d, http, **form):
    if not d.get("client"):
        raise TTError("Сначала введите ключи приложения: python tt.py setup")
    st, b = http("POST", API + "/oauth/token/", {"Content-Type": "application/x-www-form-urlencoded"},
                 urllib.parse.urlencode({**d["client"], **form}).encode())
    try:
        r = json.loads(b)
    except ValueError:
        r = {}
    if st != 200 or not r.get("access_token"):
        e = r.get("error") or st
        raise TTError(f"TikTok не выдал доступ ({e}). " + ("Проверьте Client key и secret: setup." if "client" in str(e)
                      else "Нужен вход заново: auth."))
    return r


def keep(d, code, r):
    d["accounts"].setdefault(code, {}).update(open_id=r["open_id"], refresh_token=r["refresh_token"],
                                             access_token=r["access_token"], exp=time.time() + int(r.get("expires_in", 7200)))


def access(code, http):
    with store() as (d, save):
        a = d["accounts"].get(code)
        if not a:
            raise TTError(f"{code}: аккаунт не подключён. Нужен вход: python tt.py auth {code}")
        if time.time() > a["exp"] - 300:
            r = token_call(d, http, grant_type="refresh_token", refresh_token=a["refresh_token"])
            if r["open_id"] != a["open_id"]:
                raise TTError(f"{code}: TikTok вернул другой аккаунт. Остановлено.")
            keep(d, code, r)
            save()  # прежний refresh_token уже недействителен
        return a["access_token"]


def api(http, tok, method, path, body=None):
    st, b = http(method, API + path, {"Authorization": "Bearer " + tok, "Content-Type": "application/json; charset=UTF-8"},
                 json.dumps(body).encode() if body is not None else None)
    try:
        r = json.loads(b)
    except ValueError:
        r = {}
    err = r.get("error") or {}
    if st >= 400 or err.get("code", "ok") != "ok":
        c = err.get("code", str(st))
        raise TTError(HELP.get(c) or f"Ошибка TikTok: {c} {err.get('message', '')}"[:300])
    return r.get("data", {})


def who(http, tok):
    return api(http, tok, "GET", "/user/info/?fields=open_id,display_name")["user"]


def setup(ask=getpass.getpass):
    print("Вставьте ключи со страницы Sandbox. На экране они не появятся: вставили, нажали Enter.")
    k, s = ask("Client key: ").strip(), ask("Client secret: ").strip()
    if not k or not s or k == s:
        raise TTError("Ключи не похожи на правильные. Ничего не сохранено.")
    with store() as (d, save):
        if d.get("client", {}).get("client_key") != k:
            d["accounts"] = {}  # входы от другого приложения не подойдут
        d["client"] = {"client_key": k, "client_secret": s}
        save()
    print("Ключи сохранены на этом устройстве.")


def auth(code, http=http_request, ask=input, opener=None, timeout=600):
    with store() as (d, _):
        client = d.get("client")
    if not client:
        raise TTError("Сначала введите ключи приложения: python tt.py setup")
    verifier, state, got = secrets.token_urlsafe(64), secrets.token_urlsafe(24), {}

    class H(Handler):
        def do_GET(self):
            u = urllib.parse.urlparse(self.path)
            q = dict(urllib.parse.parse_qsl(u.query))
            ok = u.path == "/callback/" and secrets.compare_digest(q.get("state", "").encode(), state.encode())
            if ok:
                got.update(q)
            self.send_response(200 if ok else 404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write(("<h1>Вернитесь в Termux</h1>" if ok else "Неверный запрос").encode())

        def log_message(self, *a):  # в адресе код входа
            pass

    try:
        srv = HTTPServer(("127.0.0.1", PORT), H)
    except OSError:
        raise TTError("Прошлый вход ещё ждёт ответа. Закройте его (CTRL, затем c) и повторите.")
    srv.timeout = 2
    # TikTok требует SHA256 в hex, а не base64url
    url = AUTH + "?" + urllib.parse.urlencode({
        "client_key": client["client_key"], "response_type": "code", "scope": SCOPES, "redirect_uri": REDIRECT,
        "state": state, "code_challenge": hashlib.sha256(verifier.encode()).hexdigest(), "code_challenge_method": "S256"})
    print(f"Сейчас откроется TikTok. Войдите в @{ACCOUNTS[code]} и разрешите оба пункта.")
    if opener:
        opener(url)
    elif shutil.which("termux-open-url"):
        subprocess.run(["termux-open-url", url])
    elif not webbrowser.open(url):
        print("Откройте в браузере на этом устройстве:\n" + url)
    end = time.time() + timeout
    try:
        while not got and time.time() < end:
            srv.handle_request()
    finally:
        srv.server_close()
    if not got.get("code"):
        raise TTError(f"Вход не завершён ({got.get('error', 'время вышло')}).")
    with store() as (d, save):
        r = token_call(d, http, grant_type="authorization_code", code=got["code"], redirect_uri=REDIRECT, code_verifier=verifier)
        if "video.upload" not in r.get("scope", ""):
            raise TTError(HELP["scope_not_authorized"])
        name = who(http, r["access_token"])["display_name"]
        for c, a in d["accounts"].items():
            if c != code and a["open_id"] == r["open_id"]:
                raise TTError(f"Это аккаунт «{name}», он уже подключён как {c}. Смените аккаунт в TikTok и повторите.")
        old = d["accounts"].get(code)
        if old and old["open_id"] != r["open_id"]:
            raise TTError(f"Это другой аккаунт («{name}»), не тот, что закреплён за {code}. Прежняя привязка сохранена.")
        print(f"\nВы вошли в аккаунт: {name}")
        if ask(f"Закрепить его за {code}? Введите {code} и нажмите Enter: ").strip().upper() != code:
            raise TTError("Отменено, ничего не сохранено.")
        keep(d, code, r)
        d["accounts"][code]["name"] = name
        save()
    print(f"Готово: {code} подключён.")


def plan(size):
    """(размер части, число частей): до 64 МБ одним куском, остаток уходит в последнюю часть."""
    return (size, 1) if size <= 64 * MB else (32 * MB, size // (32 * MB))


def state_of(http, tok, pid):
    return api(http, tok, "POST", "/post/publish/status/fetch/", {"publish_id": pid})


def notice(text, cover, *head):
    """Обложка и описание файлами, чтобы сразу отправить пользователю. Ошибка здесь не портит уже сделанную отправку."""
    try:
        d = Path(tempfile.mkdtemp(prefix="tt-post-"))
        (d / "opisanie.txt").write_text(text + "\n", "utf-8")
        if cover:
            shutil.copyfile(cover, d / ("oblozhka" + Path(cover).suffix.lower()))
        print("\nОТПРАВЬ ПОЛЬЗОВАТЕЛЮ СЕЙЧАС (обложка, описание, ссылка):", *head, *sorted(map(str, d.iterdir())), sep="\n")
        if not cover:
            print("Обложки в команде не было: приложи исходный файл обложки.")
    except OSError as e:
        print("Уведомление не подготовлено:", e)


def send(code, path, caption=None, again=False, http=http_request, sleep=time.sleep, cover=None):
    p = Path(path)
    if not p.is_file() or not p.stat().st_size:
        raise TTError(f"Файл не найден или пустой: {path}")
    if p.suffix.lower() not in (".mp4", ".mov", ".webm"):
        raise TTError("Нужен файл MP4, MOV или WebM.")
    text = Path(caption).read_text("utf-8").strip() if caption else ""
    if cover and not Path(cover).is_file():
        raise TTError(f"Обложка не найдена: {cover}")
    size = p.stat().st_size
    sha = hashlib.sha256()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(MB), b""):
            sha.update(b)
    key = f"{code}:{sha.hexdigest()}"
    tok = access(code, http)

    def note(**kw):
        with store() as (d, save):
            d["sent"].setdefault(key, {"code": code, "file": p.name}).update(kw, at=int(time.time()))
            for k in sorted(d["sent"], key=lambda k: d["sent"][k]["at"])[:-300]:
                del d["sent"][k]
            save()
    with store() as (d, _):
        old = d["sent"].get(key)
    if old and not again:
        s = state_of(http, tok, old["publish_id"])["status"]
        if s != "FAILED":
            raise TTError(f"{code}: этот файл уже отправлялся ({RU.get(s, s)}). Второй черновик не создаю. "
                          "Если он нужен, добавьте --again.")
    chunk, n = plan(size)
    r = api(http, tok, "POST", "/post/publish/inbox/video/init/",
            {"source_info": {"source": "FILE_UPLOAD", "video_size": size, "chunk_size": chunk, "total_chunk_count": n}})
    note(publish_id=r["publish_id"], status="PROCESSING_UPLOAD")
    mime = {".mp4": "video/mp4", ".mov": "video/quicktime", ".webm": "video/webm"}[p.suffix.lower()]
    with open(p, "rb") as f:
        for i in range(n):
            a = i * chunk
            data = f.read(chunk if i < n - 1 else size - a)
            for t in range(4):
                try:
                    st, _ = http("PUT", r["upload_url"], {"Content-Type": mime, "Content-Length": str(len(data)),
                                                         "Content-Range": f"bytes {a}-{a + len(data) - 1}/{size}"}, data)
                except TTError:
                    st = 599
                if st < 500 or t == 3:
                    break
                sleep(2 ** t)
            if st not in (200, 201, 206):
                break  # ответ мог потеряться: решает проверка состояния ниже
    s = {}
    for _ in range(30):
        s = state_of(http, tok, r["publish_id"])
        if s["status"] in ("SEND_TO_USER_INBOX", "PUBLISH_COMPLETE", "FAILED"):
            break
        sleep(5)
    note(status=s["status"])
    if s["status"] == "FAILED":
        raise TTError(f"{code}: TikTok не принял видео ({s.get('fail_reason')}).")
    print(f"{code}: {RU.get(s['status'], s['status'])}")
    if text:
        print("\nПодпись для вставки в TikTok:\n\n" + text)
    notice(text, cover, f"{code}: {RU.get(s['status'], s['status'])}")
    return s["status"]


RU = {"PROCESSING_UPLOAD": "загружается", "SEND_TO_USER_INBOX": "черновик в TikTok, откройте уведомление и опубликуйте",
      "PUBLISH_COMPLETE": "опубликовано", "FAILED": "не принято"}


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    code = lambda s: s.upper() if s.upper() in ACCOUNTS else ap.error("аккаунт: " + ", ".join(ACCOUNTS))
    sub.add_parser("setup")
    sub.add_parser("auth").add_argument("code", type=code)
    sub.add_parser("check")
    sub.add_parser("move").add_argument("--out", required=True)
    p = sub.add_parser("send")
    p.add_argument("code", type=code), p.add_argument("file")
    p.add_argument("--caption"), p.add_argument("--cover"), p.add_argument("--again", action="store_true")
    sub.add_parser("status").add_argument("code", type=code)
    a = ap.parse_args(argv)
    try:
        if a.cmd == "setup":
            setup()
        elif a.cmd == "auth":
            auth(a.code)
        elif a.cmd == "move":
            move(a.out)
        elif a.cmd == "send":
            send(a.code, a.file, a.caption, a.again, cover=a.cover)
        elif a.cmd == "check":
            with store() as (d, _):
                have = list(d["accounts"])
            print("Хранилище: " + ("облако, общее" if cloud() else "это устройство"))
            for c in ACCOUNTS:
                try:
                    print(f"{c} | " + (who(http_request, access(c, http_request))["display_name"] + " | доступ работает"
                                       if c in have else "не подключён"))
                except TTError as e:
                    print(f"{c} | {e}")
        elif a.cmd == "status":
            tok = access(a.code, http_request)
            with store() as (d, _):
                rows = sorted((v for v in d["sent"].values() if v["code"] == a.code), key=lambda v: -v["at"])[:5]
            for v in rows:
                s = state_of(http_request, tok, v["publish_id"])["status"]
                print(f"{v['file']} | {RU.get(s, s)}")
    except TTError as e:
        print("ОШИБКА:", e, file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
