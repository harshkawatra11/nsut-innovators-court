"""Assemble IH/research/pravah-research.md from parts A to H and appendices, then enforce floors and voice.
Run: python -X utf8 iitb-hack/research/assemble.py      (exit 0 = PASS, 1 = FAIL)"""
import io, re, sys, json, pathlib
R = pathlib.Path(__file__).resolve().parent
IH = R.parent
HEADER = ("# PRAVAH: Junction Intelligence for Indian Roads\n\n"
          "**Finding the one spot that jams an Indian road, and clearing it in minutes**\n\n"
          "Harsh Kawatra, Delhi Technological University (Team Leader)\n\n"
          "Prepared for: Maruti Suzuki Innovation x IIT Bombay E-Summit x I Hack Ideathon, Round 1, November 2026\n\n---\n\n")
BAN = ["here's", "let's", "bottom line", "delve", "game-changer", "game changer", "unlock", "it's not just", "make no mistake",
       "landscape", "robust", "seamless", "holistic", "tapestry", "paradigm", "navigate", "revolutioni", "cutting-edge",
       "leverage", "empower", "transformative", "journey", "synergy", "world-class", "best-in-class", "next-gen", "reimagine",
       "supercharge", "harness", "crucial", "pivotal", "furthermore", "moreover", "in today's", "ever-evolving", "imagine",
       "testament", "elevate", "what if", "picture this", "dive into", "groundbreaking", "state-of-the-art", "plethora",
       "myriad", "underscore", "showcase", "foster", "bolster", "spearhead", "nuanced", "intricate", "meticulous", "realm",
       "fast-paced", "in conclusion", "it is important to note", "smart solution", "ai-powered", "powered by ai", "unleash",
       "cutting edge", "seamlessly"]
FLOOR = {"words": 35000, "tables": 80, "answers": 40, "sources": 150}


def rd(p):
    return io.open(p, encoding="utf-8").read().replace("\r", "")


def strip_h1(t):
    return re.sub(r"^# .*\n", "", t.strip() + "\n", count=1).strip()


def main():
    parts = [rd(R / "parts" / ("part-%s.md" % x)).strip() for x in "ABCDEFGH"]
    body = "\n\n".join(parts)
    reg = {}
    for ln in rd(R / "raw" / "sources.md").splitlines():
        m = re.match(r"^\|\s*(S\d{3,4})\s*\|\s*(.+?)\s*\|\s*(\S+)\s*\|", ln)
        if m:
            reg[m.group(1)] = (m.group(2), m.group(3))
    apx = {k: rd(R / "parts" / ("appendix-%s.md" % k)).strip() for k in "CDE"}
    prose = body + "\n" + "\n".join(apx.values())
    cited = sorted(set(re.findall(r"\bS\d{3,4}\b", prose)), key=lambda s: int(s[1:]))
    missing = [s for s in cited if s not in reg]
    bib = "| ID | Source | Available at |\n|---|---|---|\n" + "\n".join(
        "| %s | %s | %s |" % (s, reg[s][0], reg[s][1]) for s in cited if s in reg)
    model = strip_h1(rd(IH / "model" / "model_tables.md"))
    heads = re.findall(r"^## (.+)$", body, re.M)
    toc = "## Contents\n\n" + "\n".join("- " + h for h in heads) + "\n- Appendix A: Bibliography\n- Appendix B: Model tables\n" \
          "- Appendix C: Dataset cards\n- Appendix D: Glossary\n- Appendix E: Conflicts, method limits and validation plan\n"
    doc = (HEADER + toc + "\n" + body +
           "\n\n## Appendix A: Bibliography\n\nOnly sources cited in the text are listed. All were opened in November 2026.\n\n" + bib +
           "\n\n## Appendix B: Model tables\n\n" + model +
           "\n\n" + apx["C"] + "\n\n" + apx["D"] + "\n\n" + apx["E"] + "\n")
    io.open(R / "pravah-research.md", "w", encoding="utf-8", newline="\n").write(doc)
    prose_lines = [ln for ln in prose.splitlines() if not ln.startswith("**Q")]
    all_heads = re.findall(r"^#{2,4} (.+)$", doc, re.M)
    low = prose.lower()
    res = {
        "words": len(doc.split()),
        "tables": len(re.findall(r"^\|(\s*:?-{3,}:?\s*\|)+\s*$", doc, re.M)),
        "answers": len(re.findall(r"^\*\*Answer\.\*\*", doc, re.M)),
        "sources": len(cited),
        "missing_source_ids": missing,
        "dashes": len(re.findall("[\u2014\u2013]", prose)),
        "exclamations": sum(ln.count("!") for ln in prose_lines),
        "question_marks_outside_Q": sum(ln.count("?") for ln in prose_lines),
        "question_headings": [h for h in all_heads if h.strip().endswith("?")],
        "dup_headings": sorted({h for h in all_heads if all_heads.count(h) > 1})[:10],
        "banned": {b: low.count(b) for b in BAN if b in low},
        "untagged_number_lines": sum(1 for ln in body.splitlines()
                                     if re.search(r"(₹|\d{2,}%|\blakh\b|\bcrore\b)", ln) and not ln.startswith(("|", "#"))
                                     and not re.search(r"\[(LIT |MODEL |ASSUMP )?(S\d{3,4}|T\d+|A\d{2})", ln)),
    }
    print(json.dumps(res, indent=1, ensure_ascii=False))
    ok = (res["words"] >= FLOOR["words"] and res["tables"] >= FLOOR["tables"] and res["answers"] >= FLOOR["answers"]
          and res["sources"] >= FLOOR["sources"] and not missing and res["dashes"] == 0 and res["exclamations"] == 0
          and res["question_marks_outside_Q"] == 0 and not res["question_headings"] and not res["dup_headings"]
          and not res["banned"] and res["untagged_number_lines"] == 0)
    print("ASSEMBLY PASS" if ok else "ASSEMBLY FAIL")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
