"""Render pravah-research.md to a government-report-style PDF (markdown-it -> HTML/CSS -> headless Chrome).
Run: python -X utf8 iitb-hack/research/build_pdf.py"""
import re, html, shutil, subprocess, pathlib
from markdown_it import MarkdownIt
HERE = pathlib.Path(__file__).resolve().parent
SRC, HTML_OUT, PDF_OUT = HERE / "pravah-research.md", HERE / "pravah-research.html", HERE / "pravah-research.pdf"
text = SRC.read_text(encoding="utf-8")
head, body = text.split("\n---\n", 1)
title = re.search(r"^# (.+)$", head, re.M).group(1)
subtitle = re.search(r"^\*\*(.+?)\*\*", head, re.M).group(1)
author = [ln for ln in head.splitlines() if ln.startswith("Harsh Kawatra")][0]
prepared = re.search(r"^Prepared for: (.+)$", head, re.M).group(1)
md = MarkdownIt("commonmark").enable("table")
tokens = md.parse(body)
toc = []
def slug(s): return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
for i, t in enumerate(tokens):
    if t.type == "heading_open" and t.tag in ("h2", "h3"):
        txt = tokens[i + 1].content; t.attrSet("id", slug(txt))
        if t.tag == "h2" and not txt.startswith("Contents"): toc.append((txt, slug(txt)))
out = md.renderer.render(tokens, md.options, {})
out = re.sub(r"<h2 id=\"contents\">Contents</h2>\s*<ul>.*?</ul>", "", out, count=1, flags=re.S)
TAG = re.compile(r"\[((?:LIT |MODEL |ASSUMP )?(?:S\d{3,4}|T\d+|A\d{2})(?:[,;] ?(?:LIT |MODEL |ASSUMP )?(?:S\d{3,4}|T\d+|A\d{2}))*)\]")
segs = re.split(r"(<code>.*?</code>|<a [^>]*>.*?</a>)", out, flags=re.S)
out = "".join(s if s.startswith(("<code>", "<a ")) else TAG.sub(lambda m: '<span class="tag">' + m.group(1) + "</span>", s) for s in segs)
out = out.replace("TARGET", '<span class="tgt">TARGET</span>')
CSS = """
@page { size: A4; margin: 20mm 17mm 20mm 17mm;
  @bottom-left { content: "PRAVAH  |  Junction Intelligence for Indian Roads  |  Round 1 research"; font: 600 7.5pt 'Noto Sans', sans-serif; color: #475467; }
  @bottom-right { content: counter(page); font: 700 8pt 'IBM Plex Mono', monospace; color: #0B1F4B; } }
@page :first { margin: 0; @bottom-left { content: none } @bottom-right { content: none } }
:root { --navy:#0B1F4B; --blue:#1D4ED8; --sky:#E8EFFE; --amber:#F2A900; --ink:#101828; --slate:#475467; --line:#D0D5DD; --mist:#F2F4F7; --saf:#FF9933; --grn:#138808; --red:#D7263D; }
* { box-sizing: border-box; }
body { font: 9.4pt/1.52 'Noto Sans', 'Segoe UI', sans-serif; color: var(--ink); margin: 0; }
.cover { height: 297mm; background: var(--navy); color: #fff; position: relative; page-break-after: always; padding: 34mm 22mm; }
.tri { position:absolute; left:0; right:0; top:0; height:6mm; background: linear-gradient(90deg, var(--saf) 0 33.3%, #fff 33.3% 66.6%, var(--grn) 66.6% 100%); }
.road { position:absolute; left:22mm; right:22mm; top:118mm; height:3mm; background: repeating-linear-gradient(90deg, var(--amber) 0 12mm, transparent 12mm 20mm); }
.kicker { font: 700 9pt 'IBM Plex Mono', monospace; letter-spacing: .16em; color: var(--amber); text-transform: uppercase; }
.cover h1 { font: 800 44pt/1.02 'Noto Sans', sans-serif; margin: 10mm 0 5mm; color: #fff; border: 0; }
.cover .sub { font: 600 15pt/1.35 'Noto Sans', sans-serif; color: #C9D6F7; max-width: 150mm; margin-top: 18mm; }
.cover .meta { position:absolute; left:22mm; right:22mm; bottom:24mm; border-top: 1.5px solid var(--amber); padding-top: 6mm; font-size: 10pt; }
.cover .meta b { color: var(--amber); }
.tocpage { page-break-after: always; }
.tocpage h2 { font: 800 20pt 'Noto Sans', sans-serif; color: var(--navy); border-bottom: 3px solid var(--amber); padding-bottom: 3mm; }
.tocpage ol { padding-left: 0; list-style: none; }
.tocpage li { padding: 1.4mm 0; border-bottom: 1px solid var(--line); font-weight: 600; font-size: 9.2pt; }
.tocpage a { color: var(--ink); text-decoration: none; }
h2 { font: 800 15pt/1.22 'Noto Sans', sans-serif; color: var(--navy); margin: 11mm 0 4mm; padding: 0 0 2.4mm 5mm; border-left: 2.4mm solid var(--blue); border-bottom: 1px solid var(--line); page-break-after: avoid; }
h3 { font: 700 11.2pt 'Noto Sans', sans-serif; color: var(--blue); margin: 7mm 0 2mm; page-break-after: avoid; }
h4 { font: 700 10pt 'Noto Sans', sans-serif; margin: 5mm 0 1mm; }
p { margin: 0 0 3mm; }
table { width: 100%; border-collapse: collapse; margin: 3mm 0 5mm; font-size: 8.1pt; line-height: 1.34; }
thead { display: table-header-group; } tr { page-break-inside: avoid; }
th { background: var(--navy); color: #fff; text-align: left; font: 700 7.8pt 'Noto Sans', sans-serif; padding: 2mm; border: 1px solid var(--navy); }
td { padding: 1.6mm 2mm; border: 1px solid var(--line); vertical-align: top; overflow-wrap: anywhere; }
tbody tr:nth-child(even) td { background: var(--mist); }
td:first-child { font-weight: 600; }
blockquote { margin: 4mm 0; padding: 3mm 5mm; background: var(--sky); border-left: 1.5mm solid var(--blue); }
.tag { font: 600 6.8pt 'IBM Plex Mono', monospace; color: var(--navy); background: var(--sky); padding: 0 1.2mm; white-space: nowrap; }
.tgt { font: 700 6.8pt 'IBM Plex Mono', monospace; color: #7A4B00; background: #FFF1CC; padding: 0 1.2mm; }
code { font: 500 8pt 'IBM Plex Mono', monospace; background: var(--mist); padding: 0 1mm; }
"""
cover = ('<section class="cover"><div class="tri"></div><div class="kicker">Maruti Suzuki Innovation x IIT Bombay E-Summit x I Hack | Round 1 research</div>'
         '<h1>' + html.escape(title.split(":")[0]) + '</h1><div class="kicker" style="color:#fff">' + html.escape(title.split(":", 1)[1].strip()) + '</div>'
         '<div class="road"></div><div class="sub">' + html.escape(subtitle) + '</div>'
         '<div class="meta"><b>' + html.escape(author) + '</b><br><br>' + html.escape(prepared) + '</div></section>')
toc_html = '<section class="tocpage"><h2>Contents</h2><ol>' + "".join('<li><a href="#%s">%s</a></li>' % (s, html.escape(t)) for t, s in toc) + "</ol></section>"
doc = ('<!doctype html><html><head><meta charset="utf-8"><title>' + html.escape(title) + '</title>'
       '<link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600;700;800&family=IBM+Plex+Mono:wght@500;600;700&display=swap" rel="stylesheet">'
       '<style>' + CSS + '</style></head><body>' + cover + toc_html + out + '</body></html>')
HTML_OUT.write_text(doc, encoding="utf-8")
chrome = shutil.which("chrome") or r"C:\Program Files\Google\Chrome\Application\chrome.exe"
r = subprocess.run([chrome, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=25000",
                    "--print-to-pdf=" + str(PDF_OUT), HTML_OUT.resolve().as_uri()], capture_output=True, text=True, timeout=400)
print(r.returncode, r.stderr[-300:])
print(PDF_OUT, PDF_OUT.exists() and PDF_OUT.stat().st_size)
