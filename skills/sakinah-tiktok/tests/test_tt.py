"""Имитация TikTok, сеть не используется.  python3 -m unittest discover -s tests"""
import contextlib, hashlib, io, json, os, re, sys, tempfile, threading, unittest, urllib.parse, urllib.request
from pathlib import Path
from unittest import mock
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.dont_write_bytecode = True
import tt


class Fake:
    def __init__(self):
        self.user, self.n, self.valid, self.posts, self.challenge = "KG", 0, {}, {}, None
        self.scope, self.pending, self.lose, self.puts = tt.SCOPES, 0, 0, []

    def tokens(self, u):
        self.n += 1
        self.valid = {k: v for k, v in self.valid.items() if v != u} | {f"SECRET-r{self.n}": u}
        return 200, json.dumps({"access_token": f"SECRET-a-{u}", "refresh_token": f"SECRET-r{self.n}", "open_id": "o" + u,
                                "expires_in": 7200, "scope": self.scope}).encode()

    def __call__(self, m, url, h=None, body=None):
        if url.endswith("/oauth/token/"):
            f = dict(urllib.parse.parse_qsl(body.decode()))
            if f["grant_type"] == "refresh_token":
                u = self.valid.get(f["refresh_token"])
                return self.tokens(u) if u else (400, b'{"error":"invalid_grant"}')
            assert hashlib.sha256(f["code_verifier"].encode()).hexdigest() == self.challenge
            assert f["redirect_uri"] == tt.REDIRECT
            return self.tokens(self.user)
        if m == "PUT":
            pid = url.rsplit("/", 1)[1]
            a, b, t = map(int, re.match(r"bytes (\d+)-(\d+)/(\d+)", h["Content-Range"]).groups())
            p = self.posts[pid]
            assert b - a + 1 == len(body) and (a == p["got"] or b + 1 == p["got"])
            p["got"] = b + 1
            self.puts.append(len(body))
            if self.lose:
                self.lose -= 1
                raise tt.TTError("обрыв")
            return (201 if b + 1 == t else 206), b""
        ok = lambda d: (200, json.dumps({"data": d, "error": {"code": "ok"}}).encode())
        u = h["Authorization"][-2:]
        if "/user/info/" in url:
            return ok({"user": {"open_id": "o" + u, "display_name": "Sakinah " + u}})
        q = json.loads(body)
        if url.endswith("/init/"):
            if self.pending >= 5:
                return 403, b'{"error":{"code":"spam_risk_too_many_pending_share"}}'
            s, self.pending = q["source_info"], self.pending + 1
            pid = f"p{len(self.posts)}"
            self.posts[pid] = {"got": 0, "size": s["video_size"], "st": None, "s": s}
            return ok({"publish_id": pid, "upload_url": "https://up/" + pid})
        p = self.posts[q["publish_id"]]
        return ok({"status": p["st"] or ("SEND_TO_USER_INBOX" if p["got"] == p["size"] else "PROCESSING_UPLOAD"), "fail_reason": "x"})


class Redis:
    def __init__(self):
        self.d, self.fail = {}, 0

    def __call__(self, m, url, h, body):
        assert h["Authorization"] == "Bearer SECRET-up"
        if self.fail:
            self.fail -= 1
            return 503, b""
        c = json.loads(body)
        if c[0] == "GET":
            r = self.d.get(c[1])
        elif c[0] == "SET":
            r = None if c[1] in self.d else self.d.setdefault(c[1], c[2]) and "OK"
        elif c[1] == tt.Cloud.SAVE:
            r = int(self.d.get(c[3]) == c[5])
            if r:
                self.d[c[4]] = c[6]
        else:
            r = int(self.d.get(c[3]) == c[4] and bool(self.d.pop(c[3])))
        return 200, json.dumps({"result": r}).encode()


class T(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory()
        self.addCleanup(t.cleanup)
        self.d = Path(t.name)
        e = mock.patch.dict(os.environ, {"SAKINAH_TT_HOME": str(self.d / "h")})
        e.start()
        self.addCleanup(e.stop)
        for v in tt.ENV.values():  # в облаке Claude Code тут настоящие доступы: без этого тест затирает рабочее хранилище
            os.environ.pop(v, None)
        n = mock.patch.object(tt, "http_request", side_effect=AssertionError("тест полез в настоящую сеть"))
        n.start()
        self.addCleanup(n.stop)
        self.f, self.out = Fake(), io.StringIO()
        k = iter(["key", "SECRET-c"])
        with contextlib.redirect_stdout(self.out):
            tt.setup(lambda _: next(k))
        (self.d / "v.mp4").write_bytes(os.urandom(5000))
        (self.d / "c.txt").write_text("Подпись #той")

    def tearDown(self):
        self.assertNotIn("SECRET", self.out.getvalue())

    def login(self, code, user=None, answer=None):
        self.f.user = user or code

        def br(url):
            q = dict(urllib.parse.parse_qsl(urllib.parse.urlparse(url).query))
            self.f.challenge = q["code_challenge"]

            def go():
                for st in ("чужой", q["state"]):
                    with contextlib.suppress(urllib.error.HTTPError):
                        urllib.request.build_opener(urllib.request.ProxyHandler({})).open(tt.REDIRECT + "?" + urllib.parse.urlencode({"code": "c", "state": st})).read()
            threading.Thread(target=go, daemon=True).start()
        with contextlib.redirect_stdout(self.out):
            tt.auth(code, self.f, lambda _: answer or code, br, 10)

    def send(self, code="KG", **kw):
        with contextlib.redirect_stdout(self.out):
            return tt.send(code, self.d / "v.mp4", self.d / "c.txt", http=self.f, sleep=lambda s: None, **kw)

    def expire(self):
        with tt.store() as (d, save):
            for a in d["accounts"].values():
                a["exp"] = 0
            save()

    def test_draft_and_caption(self):
        self.login("KG")
        self.assertEqual(self.send(), "SEND_TO_USER_INBOX")
        self.assertIn("Подпись #той", self.out.getvalue())
        self.assertEqual((tt.home() / "store.json").stat().st_mode & 0o777, 0o600)

    def test_notice(self):
        self.login("KG")
        (self.d / "c.jpg").write_bytes(b"cover")
        self.send(cover=self.d / "c.jpg")
        files = [Path(l) for l in self.out.getvalue().splitlines() if "tt-post-" in l]
        self.assertEqual([f.name for f in files], ["oblozhka.jpg", "opisanie.txt"])
        self.assertEqual(files[1].read_text("utf-8").strip(), "Подпись #той")
        with self.assertRaisesRegex(tt.TTError, "Обложка не найдена"):
            self.send(cover=self.d / "нет.jpg", again=True)
        self.assertEqual(len(self.f.posts), 1)

    def test_no_second_draft(self):
        self.login("KG")
        self.send()
        with self.assertRaisesRegex(tt.TTError, "уже отправлялся"):
            self.send()
        self.send(again=True)
        self.assertEqual(len(self.f.posts), 2)

    def test_failed_can_repeat(self):
        self.login("KG")
        self.send()
        self.f.posts["p0"]["st"] = "FAILED"
        self.send()
        self.assertEqual(len(self.f.posts), 2)

    def test_token_rotation(self):
        self.login("KG")
        for _ in range(3):
            self.expire()
            tt.access("KG", self.f)
        self.f.valid = {}
        self.expire()
        with self.assertRaisesRegex(tt.TTError, "вход заново"):
            tt.access("KG", self.f)

    def test_wrong_accounts(self):
        self.login("KG")
        with self.assertRaisesRegex(tt.TTError, "уже подключён как KG"):
            self.login("RU", user="KG")
        with self.assertRaisesRegex(tt.TTError, "другой аккаунт"):
            self.login("KG", user="RU")
        with self.assertRaisesRegex(tt.TTError, "Отменено"):
            self.login("RU", answer="нет")
        with tt.store() as (d, _):
            self.assertEqual(list(d["accounts"]), ["KG"])

    def test_scope_missing(self):
        self.f.scope = "user.info.basic"
        with self.assertRaisesRegex(tt.TTError, "оба разрешения"):
            self.login("KG")

    def test_pending_limit(self):
        self.login("KG")
        self.f.pending = 5
        with self.assertRaisesRegex(tt.TTError, "5 неопубликованных"):
            self.send()

    def test_lost_answer(self):
        self.login("KG")
        self.f.lose = 1
        with mock.patch.object(tt, "http_request", None):
            self.assertEqual(self.send(), "SEND_TO_USER_INBOX")
        self.assertEqual(len(self.f.posts), 1)

    def test_chunks(self):
        self.login("KG")
        with mock.patch.object(tt, "plan", lambda s: (2000, s // 2000)):
            self.send()
        self.assertEqual(self.f.puts, [2000, 3000])
        self.assertEqual(tt.plan(64 * tt.MB), (64 * tt.MB, 1))
        self.assertEqual(tt.plan(100 * tt.MB), (32 * tt.MB, 3))

    def move(self):
        self.r = Redis()
        for k, v in (("http", self.r), ("sleep", lambda s: None)):
            p = mock.patch.object(tt.Cloud, k, staticmethod(v))
            p.start()
            self.addCleanup(p.stop)
        k = iter(["UPSTASH_REDIS_REST_URL=\"https://x.upstash.io\"", "SECRET-up"])
        with contextlib.redirect_stdout(self.out):
            tt.move(self.d / "env.txt", lambda _: next(k))
        return dict(l.split("=", 1) for l in (self.d / "env.txt").read_text().split())

    def test_cloud(self):
        self.login("KG"), self.login("RU")
        env = self.move()
        self.assertNotIn("SECRET-r", (tt.home() / "store.json").read_text())
        self.assertNotIn("SECRET", json.dumps(self.r.d))
        self.expire()  # телефон и облако по очереди обновляют один и тот же вход
        tt.access("KG", self.f)
        self.expire()
        with mock.patch.dict(os.environ, {**env, "SAKINAH_TT_HOME": str(self.d / "новая машина")}):
            self.assertEqual(self.send("KG"), "SEND_TO_USER_INBOX")
        self.expire()
        with self.assertRaisesRegex(tt.TTError, "уже отправлялся"):
            self.send("KG")
        self.login("RU")  # повторный вход с телефона попадает в облако
        self.assertEqual(list(self.r.d), [tt.Cloud.STORE])
        with mock.patch.dict(os.environ, {**env, "SAKINAH_TT_KEY": "0" * 64}), self.assertRaisesRegex(tt.TTError, "не подходит"):
            tt.access("KG", self.f)
        with mock.patch.dict(os.environ, {**env, "SAKINAH_TT_KEY": ""}), self.assertRaisesRegex(tt.TTError, "Не хватает"):
            tt.access("KG", self.f)

    def test_cloud_faults(self):
        self.login("KG")
        self.move()
        self.expire()
        self.r.fail = 3
        tt.access("KG", self.f)
        self.r.d[tt.Cloud.LOCK] = "другой"
        with self.assertRaisesRegex(tt.TTError, "занято"):
            tt.access("KG", self.f)
        self.assertEqual(self.r.d.pop(tt.Cloud.LOCK), "другой")
        with self.assertRaisesRegex(tt.TTError, "слишком долго"), tt.store() as (d, save):
            self.r.d[tt.Cloud.LOCK] = "другой"
            save()

    def test_move_empty(self):
        with self.assertRaisesRegex(tt.TTError, "переносить нечего"):
            self.move()

    def test_not_connected(self):
        with self.assertRaisesRegex(tt.TTError, "не подключён"):
            self.send()


if __name__ == "__main__":
    unittest.main()
