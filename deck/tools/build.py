"""PRAVAH deck build tool.
  python -X utf8 iitb-hack/deck/tools/build.py mock [n ...]     compose and dry-run slides on the offline mock (all if none); exit 1 on any issue
  python -X utf8 iitb-hack/deck/tools/build.py bind [n ...]     write deck/build/slide_NN[_k].js for use_figma, validate_NN.js, sweeps_all.js, probe.js
  python -X utf8 iitb-hack/deck/tools/build.py copy             dump every slide's text to deck/slide-copy.md and run copy checks; exit 1 on any issue
  python -X utf8 iitb-hack/deck/tools/build.py grep "<text>"    find a string across deck/, research/parts/, model/
  python -X utf8 iitb-hack/deck/tools/build.py size             print composed sizes per slide part"""
import io, os, re, sys, json, subprocess, pathlib
D = pathlib.Path(__file__).resolve().parents[1]; IH = D.parent
SPLIT = "// ===== PART 2 ====="
LIMIT = 49000
BAN = ["here's", "let's", "bottom line", "delve", "game-changer", "game changer", "unlock", "it's not just", "make no mistake", "landscape", "robust", "seamless",
       "holistic", "tapestry", "paradigm", "navigate", "revolutioni", "cutting-edge", "leverage", "empower", "transformative", "journey", "synergy", "world-class",
       "best-in-class", "next-gen", "reimagine", "supercharge", "harness", "crucial", "pivotal", "furthermore", "moreover", "in today's", "ever-evolving", "imagine",
       "testament", "elevate", "what if", "picture this", "dive into", "groundbreaking", "state-of-the-art", "plethora", "myriad", "underscore", "showcase", "foster",
       "bolster", "spearhead", "nuanced", "intricate", "meticulous", "realm", "fast-paced", "in conclusion", "it is important to note", "smart solution", "ai-powered",
       "powered by ai", "unleash", "cutting edge", "seamlessly"]
CODEY = re.compile(r"\.(py|js|json|md)\b|\bT\d{1,2}\b|\bA\d{2}\b|\bS\d{3,4}\b|model hash|research §|lane R\d|values\.|facts\.")
def rd(p): return io.open(p, encoding="utf-8").read().replace("\r", "")
def wr(p, s): p.parent.mkdir(parents=True, exist_ok=True); io.open(p, "w", encoding="utf-8", newline="\n").write(s)
def V(): return json.loads(rd(D / "data" / "values.json"))
def compose(n, sid, part=None):
    kit = rd(D / "kit" / "pravah-kit.js"); s = rd(D / "slides" / ("s%02d.js" % n))
    if part is not None: s = s.split(SPLIT)[part]
    vals = V(); keys = sorted(set(re.findall(r"\bV\.([A-Za-z_][A-Za-z0-9_]*)", s)))
    miss = [k for k in keys if k not in vals]; assert not miss, ("unknown V keys in s%02d" % n, miss)
    head = "const V = " + json.dumps({k: vals[k] for k in keys}, ensure_ascii=False) + ";\n"
    if "MAP." in s or "MAP," in s or "MAP)" in s: head += "const MAP = " + rd(D / "data" / "map.json") + ";\n"
    body = s.replace('getNodeByIdAsync("S%d")' % n, 'getNodeByIdAsync("%s")' % sid)
    return kit + "\n" + head + "const results=[];\n" + body + "\nreturn {results,warnings};\n"
def parts(n, sid):
    s = rd(D / "slides" / ("s%02d.js" % n)); return [compose(n, sid, i) for i in range(len(s.split(SPLIT)))] if SPLIT in s else [compose(n, sid)]
def run_mock(code, dump=False):
    env = dict(os.environ, METRICS=str(D / "data" / "metrics.json"))
    if dump: env["DUMP"] = "1"
    r = subprocess.run(["node", str(D / "tools" / "mock.js")], input=code, capture_output=True, text=True, encoding="utf-8", env=env)
    return r.stdout + r.stderr
def mock(only):
    ok = True
    for n in range(1, 12):
        if only and n not in only: continue
        cs = parts(n, "S%d" % n); full = compose(n, "S%d" % n).replace(SPLIT, "")
        out = run_mock(full); lens = [len(c) for c in cs]; good = "warnings: []" in out and "ISSUES 0" in out and max(lens) < LIMIT
        ok = ok and good; print("s%02d" % n, "OK" if good else "FAIL", lens); 
        if not good or "-v" in sys.argv: print("   " + "\n   ".join(out.strip().splitlines()[:60]))
    return ok
def bind(only):
    ids = json.loads(rd(D / "slide-ids.json")); v1 = rd(D / "tools" / "validate.js"); sw = rd(D / "tools" / "sweeps.js")
    for n in range(1, 12):
        if only and n not in only: continue
        cs = parts(n, ids["S%d" % n])
        for i, c in enumerate(cs):
            assert len(c) < LIMIT, ("too long", n, i, len(c)); wr(D / "build" / (("slide_%02d.js" % n) if len(cs) == 1 else ("slide_%02d_%d.js" % (n, i + 1))), c)
        wr(D / "build" / ("validate_%02d.js" % n), v1.replace("IDS", json.dumps([ids["S%d" % n]])))
        print("bound s%02d" % n, [len(c) for c in cs])
    allids = json.dumps([ids["S%d" % n] for n in range(1, 12)]); vals = V()
    wr(D / "build" / "validate_all.js", v1.replace("IDS", allids))
    wr(D / "build" / "sweeps_all.js", sw.replace("IDS", allids).replace("MUST_LIST", json.dumps(vals["must"], ensure_ascii=False)).replace("URL_VALUE", json.dumps(vals["url"])))
    wr(D / "build" / "probe.js", rd(D / "tools" / "probe.js").replace("__HOST__", ids["S11"]))
def copy():
    out = ["# Slide copy: every text node, read from the offline mock", ""]; bad = []
    for n in range(1, 12):
        res = run_mock(compose(n, "S%d" % n).replace(SPLIT, ""), dump=True); tl = [l for l in res.splitlines() if l.startswith("@@T")]
        texts = json.loads(tl[0][3:]) if tl else ["(no output)"]; out += ["## S%d" % n, ""] + ["%d. %s" % (i + 1, t.replace("\n", " / ")) for i, t in enumerate(texts)] + [""]
        for t in texts:
            lo = t.lower()
            if re.search("[—–]", t): bad.append((n, "dash", t[:60]))
            if "?" in t or "!" in t: bad.append((n, "? or !", t[:60]))
            if CODEY.search(t): bad.append((n, "code-like", t[:60]))
            bad += [(n, "banned " + b, t[:60]) for b in BAN if b in lo]
    wr(D / "slide-copy.md", "\n".join(out) + "\n"); print("copy issues", len(bad)); [print("  ", b) for b in bad]; return not bad
def grep(s):
    for base in (D, IH / "research" / "parts", IH / "model"):
        for p in base.rglob("*"):
            if p.is_file() and p.suffix in (".js", ".json", ".md", ".py") and "build" not in p.parts:
                for i, ln in enumerate(rd(p).splitlines(), 1):
                    if s in ln: print("%s:%d: %s" % (p.relative_to(IH), i, ln.strip()[:160]))
if __name__ == "__main__":
    a = sys.argv[1:]; only = set(int(x) for x in a[1:] if x.isdigit()) or None
    if a[0] == "mock": sys.exit(0 if mock(only) else 1)
    if a[0] == "bind": bind(only)
    if a[0] == "copy": sys.exit(0 if copy() else 1)
    if a[0] == "grep": grep(a[1])
    if a[0] == "size": [print(n, [len(c) for c in parts(n, "S%d" % n)]) for n in range(1, 12)]
