"""Тесты на имитации YouTube: сеть не используется, ничего не публикуется.  python3 -m unittest discover -s tests"""
import contextlib, io, json, os, re, sys, tempfile, threading, unittest, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
sys.dont_write_bytecode = True
import yt

SECRET = "SECRET-REFRESH-"


class Fake:
    """Мини-YouTube: каналы, токены, возобновляемая загрузка."""
    def __init__(self):
        self.titles = {c: f"Sakinah Day {c}" for c in yt.CHANNELS}
        self.videos, self.sessions, self.calls, self.fail, self.n = {}, {}, [], {}, 0
        self.scope = " ".join(yt.SCOPES)
        self.login = "KG"
        self.map = {c: "UC" + c for c in yt.CHANNELS}
        self.hide = False

    def err(self, st, reason):
        return st, {}, json.dumps({"error": {"errors": [{"reason": reason}], "message": reason}}).encode()

    def ok(self, d, **h):
        return 200, h, json.dumps(d).encode()

    def __call__(self, method, url, headers=None, body=None):
        headers = headers or {}
        u = urllib.parse.urlparse(url)
        q = dict(urllib.parse.parse_qsl(u.query))
        name = f"{method} {u.path.rsplit('/', 1)[-1]}" + (" status" if headers.get("Content-Range", "").startswith("bytes */") else "")
        self.calls.append(name)
        if self.fail.get(name):
            f = self.fail[name].pop(0)
            if f == "net":
                raise yt.NetError("обрыв")
            if f == "lost":           # сервер всё принял, но ответ потерян
                self.route(method, u, q, headers, body)
                raise yt.NetError("обрыв")
            if f:
                return self.err(*f)
        return self.route(method, u, q, headers, body)

    def route(self, method, u, q, h, body):
        if url_is(u, yt.TOKEN_URL):
            f = dict(urllib.parse.parse_qsl(body.decode()))
            if f["grant_type"] == "authorization_code":
                return self.ok({"access_token": "at-" + self.login, "refresh_token": SECRET + self.login, "scope": self.scope})
            return self.ok({"access_token": "at-" + f["refresh_token"][-2:], "expires_in": 3600})
        code = h["Authorization"][-2:]
        cid = self.map[code]
        if u.path.endswith("/channels"):
            return self.ok({"items": [{"id": cid, "snippet": {"title": self.titles[code]},
                                       "contentDetails": {"relatedPlaylists": {"uploads": "UU" + cid}}}]})
        if u.path.endswith("/playlistItems"):
            ids = [] if self.hide else [i for i, v in self.videos.items() if v["snippet"]["channelId"] == cid]
            return self.ok({"items": [{"contentDetails": {"videoId": i}} for i in ids]})
        if u.path.endswith("/youtube/v3/videos") and method == "GET":
            return self.ok({"items": [self.videos[i] for i in q["id"].split(",") if i in self.videos]})
        if method == "POST" and u.path.endswith("/videos"):
            sid = f"s{len(self.sessions)}"
            self.sessions[sid] = {"meta": json.loads(body), "got": 0, "size": int(h["X-Upload-Content-Length"]), "cid": cid, "vid": None}
            return self.ok({}, location="https://up.example/" + sid)
        if method == "POST" and u.path.endswith("/set"):
            self.videos[q["videoId"]]["thumb"] = len(body)
            return self.ok({})
        s = self.sessions.get(u.path[1:])
        if not s:
            return 404, {}, b""
        if not h["Content-Range"].startswith("bytes */"):
            a, b = map(int, re.match(r"bytes (\d+)-(\d+)/", h["Content-Range"]).groups())
            assert a == s["got"] and b - a + 1 == len(body)
            s["got"] = b + 1
        if s["got"] == s["size"]:
            if not s["vid"]:
                self.n += 1
                s["vid"] = f"vid{self.n}"
                m = s["meta"]
                self.videos[s["vid"]] = {"id": s["vid"], "snippet": {**m["snippet"], "channelId": s["cid"]},
                                         "status": {**m["status"], "uploadStatus": "processed"}}
            return self.ok(self.videos[s["vid"]])
        return 308, ({"range": f"bytes=0-{s['got'] - 1}"} if s["got"] else {}), b""


def url_is(u, full):
    return f"{u.scheme}://{u.netloc}{u.path}" == full


class Base(unittest.TestCase):
    def setUp(self):
        t = tempfile.TemporaryDirectory()
        self.addCleanup(t.cleanup)
        self.dir = Path(t.name)
        env = {"SAKINAH_YT_HOME": str(self.dir / "home"), "YT_CLIENT_ID": "cid", "YT_CLIENT_SECRET": "SECRET-CLIENT"}
        for c in yt.CHANNELS:
            env |= {f"YT_REFRESH_{c}": SECRET + c, f"YT_CHANNEL_{c}": "UC" + c}
        for p in (mock.patch.dict(os.environ, env), mock.patch.object(yt, "CHUNK", 1000), mock.patch.object(yt, "probe", lambda p: None)):
            p.start()
            self.addCleanup(p.stop)
        self.f = Fake()
        (self.dir / "v.mp4").write_bytes(os.urandom(3500))

    def item(self, code="KG", **kw):
        return {"channel": code, "file": "v.mp4", "title": "Тест", "description": "О", "tags": ["той"], "made_for_kids": False, "privacy": "private", **kw}

    def job(self, *items, id="j1"):
        p = self.dir / "job.json"
        p.write_text(json.dumps({"id": id, "items": list(items)}))
        return p

    def prep(self, *items, **kw):
        good, bad = yt.load_job(self.job(*items, **kw))
        if bad:
            raise bad[0][1]
        return good

    def up(self, i, **kw):
        with contextlib.redirect_stdout(io.StringIO()) as o:
            r = yt.upload_one(i, self.f, lambda s: None, **kw)
        self.out = o.getvalue()
        return r

    def reason(self, reason, fn, *a, **k):
        with self.assertRaises(yt.YTError) as e:
            fn(*a, **k)
        self.assertEqual(e.exception.reason, reason, str(e.exception))
        self.assertNotIn("SECRET", str(e.exception))

    def file_store(self):
        for c in yt.CHANNELS:
            del os.environ[f"YT_REFRESH_{c}"]


class Upload(Base):
    def test_six_channels(self):
        for i, (c, l) in zip(self.prep(*[self.item(c) for c in yt.CHANNELS]), [(c, v[2]) for c, v in yt.CHANNELS.items()]):
            s = self.up(i)
            v = self.f.videos[s["id"]]["snippet"]
            self.assertEqual((v["channelId"], v["defaultLanguage"], s["state"]), ("UC" + c, l, "закрыто"))
        self.assertEqual([v[2] for v in yt.CHANNELS.values()], ["ky", "ru", "kk", "uz", "tr", "en"])

    def test_wrong_channel(self):
        i, = self.prep(self.item())
        self.f.map["KG"] = "UCother"
        self.reason("channelMismatch", self.up, i)
        self.assertNotIn("POST videos", self.f.calls)

    def test_two_same_ids(self):
        os.environ["YT_CHANNEL_RU"] = "UCKG"
        self.reason("duplicateBinding", self.up, self.prep(self.item())[0])

    def test_repeat_is_one_video(self):
        i, = self.prep(self.item())
        self.assertEqual(self.up(i)["id"], self.up(i)["id"])
        self.assertEqual(len(self.f.videos), 1)

    def test_repeat_after_machine_lost(self):
        i, = self.prep(self.item())
        a = self.up(i)
        os.environ["SAKINAH_YT_HOME"] = str(self.dir / "new")
        self.assertEqual(self.up(i)["id"], a["id"])
        self.assertEqual(len(self.f.videos), 1)

    def test_same_file_other_job(self):
        self.up(self.prep(self.item())[0])
        self.f.hide = True
        self.reason("duplicate", self.up, self.prep(self.item(), id="j2")[0])
        self.up(self.prep(self.item(allow_repeat=True), id="j2")[0])
        self.assertEqual(len(self.f.videos), 2)

    def test_network_drop_resumes(self):
        self.f.fail["PUT s0"] = [None, "net", "lost"]
        self.up(self.prep(self.item())[0])
        self.assertEqual((len(self.f.videos), len(self.f.sessions)), (1, 1))

    def test_lost_last_answer(self):
        self.f.fail["PUT s0"] = [None, None, None, "lost"]
        self.up(self.prep(self.item())[0])
        self.assertEqual((len(self.f.videos), len(self.f.sessions)), (1, 1))

    def test_long_outage_then_rerun(self):
        i, = self.prep(self.item())
        self.f.fail = {"PUT s0": [None, "net"], "PUT s0 status": ["net"] * 4}
        with self.assertRaises(yt.NetError):
            self.up(i)
        self.up(i)
        self.assertEqual((len(self.f.videos), len(self.f.sessions)), (1, 1))

    def test_unknown_outcome_stops(self):
        i, = self.prep(self.item())
        self.f.fail = {"PUT s0": [None, None, None, "lost"], "PUT s0 status": ["net"] * 4}
        with self.assertRaises(yt.NetError):
            self.up(i)
        self.f.sessions.clear()
        self.f.hide = True
        self.reason("unknown", self.up, i)
        self.f.hide = False
        self.up(i)
        self.assertEqual(len(self.f.videos), 1)

    def test_token_expired_during_upload(self):
        self.f.fail["PUT s0"] = [None, (401, "authError")]
        self.up(self.prep(self.item())[0])
        self.assertEqual(len(self.f.videos), 1)

    def test_revoked(self):
        i, = self.prep(self.item())
        with mock.patch.object(self.f, "route", lambda *a: (400, {}, b'{"error":"invalid_grant"}')):
            self.reason("needLogin", self.up, i)

    def test_scope_and_quota(self):
        i, = self.prep(self.item())
        for r in ("insufficientPermissions", "quotaExceeded"):
            self.f.fail["POST videos"] = [(403, r)]
            self.reason(r, self.up, i)
        self.assertFalse(self.f.videos)

    def test_thumbnail_retry_only(self):
        (self.dir / "c.jpg").write_bytes(b"x" * 10)
        i, = self.prep(self.item(thumbnail="c.jpg"))
        self.f.fail["POST set"] = [(403, "forbidden")]
        self.up(i)
        self.assertIn("обложка не установилась", self.out)
        self.up(i)
        self.up(i)
        self.assertEqual((len(self.f.videos), self.f.calls.count("POST set")), (1, 2))

    def test_batch_isolated(self):
        self.f.map["RU"] = "UCother"
        p = self.job(self.item("KG"), self.item("RU"), self.item("EN"))
        code = yt.confirm_code(yt.load_job(p)[0])
        with contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(yt.cmd_upload(p, code, self.f, lambda s: None), 1)
            self.assertEqual(len(self.f.videos), 2)
            self.f.map["RU"] = "UCRU"
            self.assertEqual(yt.cmd_upload(p, code, self.f, lambda s: None), 0)
        self.assertEqual(len(self.f.videos), 3)

    def test_notice(self):
        (self.dir / "c.jpg").write_bytes(b"cover")
        p = self.job(self.item(thumbnail="c.jpg", description="Описание #той"))
        with contextlib.redirect_stdout(io.StringIO()) as o:
            self.assertEqual(yt.cmd_upload(p, yt.confirm_code(yt.load_job(p)[0]), self.f, lambda s: None), 0)
        self.assertIn("https://youtu.be/", o.getvalue().split("ОТПРАВЬ")[1])
        files = [Path(l) for l in o.getvalue().splitlines() if "yt-post-" in l]
        self.assertEqual([f.name for f in files], ["oblozhka.jpg", "opisanie.txt"])
        self.assertEqual(files[1].read_text("utf-8"), "Тест\n\nОписание #той\n")

    def six(self):
        items = []
        for n in range(6):
            (self.dir / f"v{n}.mp4").write_bytes(os.urandom(2500))
            (self.dir / f"c{n}.jpg").write_bytes(b"x" * (n + 1))
            items.append(self.item("KG", file=f"v{n}.mp4", title=f"Видео {n}", description=f"Описание {n}", thumbnail=f"c{n}.jpg"))
        return items

    def test_six_different_videos_one_channel(self):
        p = self.job(*self.six())
        code = yt.confirm_code(yt.load_job(p)[0])
        self.f.fail["POST videos"] = [None, None, (403, "forbidden")]  # третье видео сначала не проходит
        with contextlib.redirect_stdout(io.StringIO()):
            self.assertEqual(yt.cmd_upload(p, code, self.f, lambda s: None), 1)
            self.assertEqual(yt.cmd_upload(p, code, self.f, lambda s: None), 0)
        got = sorted((v["snippet"]["title"], v["snippet"]["description"], v["thumb"], v["snippet"]["channelId"]) for v in self.f.videos.values())
        self.assertEqual(got, [(f"Видео {n}", f"Описание {n}", n + 1, "UCKG") for n in range(6)])

    def test_same_file_twice_in_job(self):
        self.reason("duplicate", self.prep, self.item(), self.item(title="Другое"))

    def test_other_language_needs_flag(self):
        self.reason("langMismatch", self.prep, self.item(language="ru"))
        i, = self.prep(self.item(language="ru", allow_other_language=True))
        self.assertEqual(i["body"]["snippet"]["defaultAudioLanguage"], "ru")

    def test_confirm_required_and_bound_to_content(self):
        code = yt.confirm_code(self.prep(self.item()))
        self.reason("notConfirmed", yt.cmd_upload, self.job(self.item(title="Другое")), code, self.f)
        self.assertFalse(self.f.calls)


class Prepare(Base):
    def test_errors(self):
        for reason, kw in [("noFile", {"file": "нет.mp4"}), ("langMismatch", {"language": "ru"}), ("needAudience", {"made_for_kids": None}),
                           ("badJob", {"title": "x" * 101}), ("badJob", {"title": "<b>"}), ("badJob", {"tags": ["я" * 490]}),
                           ("badTime", {"publish_at": "2020-01-01 10:00"}), ("badJob", {"channel": "DE"})]:
            with self.subTest(kw):
                self.reason(reason, self.prep, self.item(**kw))

    def test_bishkek_to_utc(self):
        self.assertEqual(yt.parse_when("2027-01-05 19:00", "Asia/Bishkek").astimezone(timezone.utc).hour, 13)
        d = datetime.now(timezone(timedelta(hours=6))) + timedelta(days=1)
        i, = self.prep(self.item(publish_at=d.strftime("%Y-%m-%d 19:00"), privacy="public"))
        self.assertEqual(i["body"]["status"]["privacyStatus"], "private")
        self.assertTrue(i["body"]["status"]["publishAt"].endswith("T13:00:00Z"))
        self.assertEqual(self.up(i)["state"], "запланировано")

    def test_public_by_default(self):
        it = self.item()
        del it["privacy"]
        self.assertEqual(self.up(self.prep(it)[0])["state"], "опубликовано")
        self.assertEqual(self.prep(self.item())[0]["body"]["status"]["privacyStatus"], "private")

    def test_schedule_passed_on_resume(self):
        d = (datetime.now(timezone.utc) + timedelta(days=1)).isoformat()
        i, = self.prep(self.item(publish_at=d))
        i["when"] -= timedelta(days=2)
        self.reason("badTime", self.up, i)

    def test_preview_no_network(self):
        with mock.patch.object(yt, "http_request", side_effect=AssertionError), \
                mock.patch("urllib.request.OpenerDirector.open", side_effect=AssertionError), \
                contextlib.redirect_stdout(io.StringIO()) as o:
            self.assertEqual(yt.main(["preview", str(self.job(self.item("KG"), self.item("KZ")))]), 0)
        self.assertIn("Нет версий для каналов: RU, UZ, TR, EN", o.getvalue())
        self.assertNotIn("SECRET", o.getvalue())


class Auth(Base):
    def setUp(self):
        super().setUp()
        self.file_store()
        self.cl = self.dir / "client.json"
        self.cl.write_text(json.dumps({"installed": {"client_id": "cid", "client_secret": "SECRET-CLIENT"}}))

    def login(self, code, account=None, answer=None, state=None):
        self.f.login = account or code

        def browser(url):
            q = dict(urllib.parse.parse_qsl(urllib.parse.urlparse(url).query))
            self.assertEqual(q["code_challenge_method"], "S256")

            def go():
                for st in ([state] if state else []) + [q["state"]]:
                    with contextlib.suppress(urllib.error.HTTPError):
                        urllib.request.build_opener(urllib.request.ProxyHandler({})).open(q["redirect_uri"] + "/?" + urllib.parse.urlencode({"code": "c", "state": st})).read()
            threading.Thread(target=go, daemon=True).start()
        with contextlib.redirect_stdout(io.StringIO()) as o:
            try:
                yt.auth(code, self.cl, self.f, lambda _: answer or code, browser, timeout=10)
            finally:
                self.out = o.getvalue()

    def test_login_all_and_export(self):
        for c in yt.CHANNELS:
            self.login(c, state="чужой")
            self.assertNotIn("SECRET", self.out)
        self.assertEqual(oct((yt.home() / "store.json").stat().st_mode & 0o777), "0o600")
        out = self.dir / "env.txt"
        with contextlib.redirect_stdout(io.StringIO()) as o:
            yt.export(out)
        self.assertNotIn("SECRET", o.getvalue())
        self.assertEqual(len(out.read_text().split()), 14)
        (self.dir / ".git").mkdir()
        self.reason("unsafe", yt.export, out)

    def test_wrong_pick_keeps_old(self):
        self.login("KG")
        self.reason("duplicateBinding", self.login, "RU", account="KG")
        self.reason("channelMismatch", self.login, "KG", account="RU")
        self.reason("cancelled", self.login, "RU", answer="нет")
        self.assertEqual({k: v["channel_id"] for k, v in yt.load("store.json")["channels"].items()}, {"KG": "UCKG"})

    def test_missing_scope(self):
        self.f.scope = yt.SCOPES[0]
        self.reason("insufficientPermissions", self.login, "KG")

    def test_new_refresh_token_saved_only_if_sent(self):
        self.login("KG")
        yt.Client("KG", self.f).access()
        self.assertEqual(yt.load("store.json")["channels"]["KG"]["refresh_token"], SECRET + "KG")
        yt.Client("KG", lambda *a: (200, {}, b'{"access_token":"a","refresh_token":"new"}')).access()
        self.assertEqual(yt.load("store.json")["channels"]["KG"]["refresh_token"], "new")

    def test_web_client_rejected(self):
        self.cl.write_text('{"web":{"client_id":"x"}}')
        self.reason("badClient", self.login, "KG")


if __name__ == "__main__":
    unittest.main()
