"""PRAVAH v3 impact model: delay saved at a choked merge and at a blocked lane, plus highway help.
Minute-by-minute queue simulation (cumulative arrivals against departures). Stdlib only, deterministic.
Run: python -X utf8 iitb-hack/model/impact_model.py   writes model/out_impact.json and model/model_tables.md (T1 to T6)"""
import io, json, hashlib, pathlib
M = pathlib.Path(__file__).resolve().parent
RAW = io.open(M / "inputs.json", encoding="utf-8").read()
I = {k: v for k, v in json.loads(RAW).items() if not k.startswith("_")}
HASH = hashlib.sha1(RAW.encode("utf-8")).hexdigest()[:10]
SC = ("bear", "base", "bull")


def pick(w):
    return {k: v[w] for k, v in I.items()}


def queue_delay(demand, cap_fn, minutes):
    """Queue in vehicles, updated each minute; delay in vehicle-hours."""
    q, d, trace = 0.0, 0.0, []
    for t in range(minutes):
        q = max(0.0, q + (demand(t) - cap_fn(t, q)) / 60.0)
        d += q / 60.0
        trace.append(q)
    return d, trace


def merge_day(p, metered):
    c, half = p["m_cap"], int(p["m_peak_h"] * 60 / 2)
    peaks = [(510, 510 + half), (1080, 1080 + half)]          # 08:30 and 18:00 peaks
    dem = lambda t: c * (p["m_peak_ratio"] if any(a <= t < b for a, b in peaks) else p["m_off_ratio"])
    drop = p["m_drop"] * ((1 - p["m_recover"]) if metered else 1.0)
    # merging turns disorderly once demand nears capacity or a queue exists, and stays so until the queue clears
    cap = lambda t, q: c * (1 - drop) if (q > 1 or dem(t) >= p["m_break"] * c) else c
    return queue_delay(dem, cap, 1440)


def block_event(p, minutes, divert):
    D = int(round(minutes))
    dem = lambda t: p["b_demand"] * ((1 - divert) if t < D else 1.0)
    cap = lambda t, q: p["b_cap_blocked"] if t < D else p["b_cap"]
    return queue_delay(dem, cap, 360)


def money(vh, p):
    fuel_l = vh * p["idle_lph"]
    return {"time": vh * p["occ"] * p["vot"], "fuel": fuel_l * p["fuel_rs"], "co2": fuel_l * 2.31 / 1000 * p["co2_rs_t"], "fuel_l": fuel_l}


def site_costs(p, merge):
    """What the city pays per site a year. The licence includes hosting and compute (PRAVAH carries compute as its own cost of sales, see market_model.py)."""
    c = {"licence": p["licence_rs"], "ops": p["ops_rs"], "barrier": 0.0}
    if merge:
        c["barrier"] = p["barrier_capex"] / p["barrier_life"] + p["barrier_capex"] * p["barrier_om"]
    return c


def run(p):
    m0, tr0 = merge_day(p, False)
    m1, tr1 = merge_day(p, True)
    m_vh = (m0 - m1) * p["days"]
    b0, bt0 = block_event(p, p["b_min_today"], 0.0)
    b1, bt1 = block_event(p, p["b_min_pravah"], 0.0)
    b2, bt2 = block_event(p, p["b_min_pravah"], p["b_divert"])
    b_clear, b_map = (b0 - b1) * p["b_events"], (b1 - b2) * p["b_events"]
    h_ph = p["h_breakdowns"] * (p["h_wait_today"] - p["h_wait_pravah"]) / 60.0 * p["h_persons"]
    mm, mb, mp = money(m_vh, p), money(b_clear, p), money(b_map, p)
    tot = lambda x: x["time"] + x["fuel"] + x["co2"]
    cm, cb = site_costs(p, True), site_costs(p, False)
    CM, CB = sum(cm.values()), sum(cb.values())
    pb = tot(mm) * p["n_merges"] + (tot(mb) + tot(mp)) * p["n_segments"]
    pc = CM * p["n_merges"] + CB * p["n_segments"]
    return {"merge": {"vh_day_today": m0, "vh_day_pravah": m1, "benefit": tot(mm), "cost": CM, "bcr": tot(mm) / CM, "costs": cm, "trace0": tr0, "trace1": tr1},
            "block": {"vh_event_today": b0, "vh_event_pravah": b1, "vh_event_map": b2, "benefit": tot(mb) + tot(mp), "cost": CB,
                      "bcr": (tot(mb) + tot(mp)) / CB, "costs": cb, "trace0": bt0, "trace1": bt1},
            "highway": {"person_h": h_ph, "benefit": h_ph * p["vot"]},
            "pilot": {"benefit": pb, "cost": pc, "bcr": pb / pc, "net": pb - pc,
                      "ben_merge": tot(mm) * p["n_merges"], "ben_clear": tot(mb) * p["n_segments"], "ben_map": tot(mp) * p["n_segments"],
                      "person_h": (m_vh * p["n_merges"] + (b_clear + b_map) * p["n_segments"]) * p["occ"],
                      "fuel_kl": (mm["fuel_l"] * p["n_merges"] + (mb["fuel_l"] + mp["fuel_l"]) * p["n_segments"]) / 1000}}


L5 = lambda x: x / 1e5


def row(label, fn, fmt="%.1f"):
    return ("| %s | " + " | ".join([fmt] * 3) + " |") % ((label,) + tuple(fn(s) for s in SC))


def main():
    S = {s: run(pick(s)) for s in SC}
    base = pick("base")
    torn = []
    for k, v in I.items():
        if v["low"] == v["high"] or k in ("n_merges", "n_segments", "m_cap", "b_cap", "cams_site", "streams_gpu", "gpu_rs_month"):
            continue
        lo = dict(base); lo[k] = v["low"]
        hi = dict(base); hi[k] = v["high"]
        a, b = run(lo)["pilot"]["bcr"], run(hi)["pilot"]["bcr"]
        torn.append({"key": k, "label": v["label"], "lo": round(min(a, b), 1), "hi": round(max(a, b), 1), "swing": round(abs(b - a), 2)})
    torn.sort(key=lambda t: -t["swing"])
    B = S["base"]
    tr = lambda x: [0.0] + [round(x[i], 1) for i in range(4, min(len(x), 121), 5)]
    out = {"hash": HASH,
           "pilot_bcr": {s: round(S[s]["pilot"]["bcr"], 1) for s in SC},
           "pilot_net_cr": {s: round(S[s]["pilot"]["net"] / 1e7, 2) for s in SC},
           "pilot_ben_cr": {s: round(S[s]["pilot"]["benefit"] / 1e7, 2) for s in SC},
           "pilot_cost_cr": {s: round(S[s]["pilot"]["cost"] / 1e7, 2) for s in SC},
           "pilot_lakh_ph": {s: round(S[s]["pilot"]["person_h"] / 1e5, 1) for s in SC},
           "pilot_parts_cr": {k: round(B["pilot"][k] / 1e7, 2) for k in ("ben_merge", "ben_clear", "ben_map")},
           "pilot_fuel_kl": round(B["pilot"]["fuel_kl"]),
           "merge_bcr": {s: round(S[s]["merge"]["bcr"], 1) for s in SC},
           "block_bcr": {s: round(S[s]["block"]["bcr"], 1) for s in SC},
           "merge_vh_day": [round(B["merge"]["vh_day_today"]), round(B["merge"]["vh_day_pravah"])],
           "block_vh_event": [round(B["block"]["vh_event_today"]), round(B["block"]["vh_event_pravah"]), round(B["block"]["vh_event_map"])],
           "merge_ben_lakh": round(L5(B["merge"]["benefit"]), 1), "block_ben_lakh": round(L5(B["block"]["benefit"]), 1),
           "merge_cost_lakh": round(L5(B["merge"]["cost"]), 2), "block_cost_lakh": round(L5(B["block"]["cost"]), 2),
           "merge_costs_lakh": {k: round(L5(v), 2) for k, v in B["merge"]["costs"].items()},
           "block_costs_lakh": {k: round(L5(v), 2) for k, v in B["block"]["costs"].items()},
           "hw_person_h": round(B["highway"]["person_h"]), "hw_ben_lakh": round(L5(B["highway"]["benefit"]), 1),
           "trace_block": [tr(B["block"]["trace0"][:121]), tr(B["block"]["trace1"][:121])],
           "tornado": torn[:8],
           "inputs": [[k, v["label"], v["unit"], v["base"], v["low"], v["high"], v["tag"]] for k, v in I.items()]}
    io.open(M / "out_impact.json", "w", encoding="utf-8", newline="\n").write(json.dumps(out, indent=1, ensure_ascii=False))
    T = ["# PRAVAH model tables (v3: clear the cause of a jam)", "",
         "Model hash `%s`. Minute-by-minute queue model; rerunning gives identical tables." % HASH, "",
         "### T1 Inputs register", "", "| Key | Input | Unit | Base | Low | High | Bear | Bull | Tag |", "|---|---|---|---|---|---|---|---|---|"]
    T += ["| %s | %s | %s | %s | %s | %s | %s | %s | %s |" % (k, v["label"], v["unit"], v["base"], v["low"], v["high"], v["bear"], v["bull"], v["tag"]) for k, v in I.items()]
    T += ["", "### T2 One merge, per site", "", "| Measure | Bear | Base | Bull |", "|---|---|---|---|",
          row("Queueing today, vehicle-hours a day", lambda s: S[s]["merge"]["vh_day_today"], "%.0f"),
          row("Queueing with turn-taking, vehicle-hours a day", lambda s: S[s]["merge"]["vh_day_pravah"], "%.0f"),
          row("Benefit, Rs lakh a year", lambda s: L5(S[s]["merge"]["benefit"])),
          row("Cost, Rs lakh a year", lambda s: L5(S[s]["merge"]["cost"]), "%.2f"),
          row("Benefit-cost ratio", lambda s: S[s]["merge"]["bcr"])]
    T += ["", "### T3 One blocked lane, per corridor segment", "", "| Measure | Bear | Base | Bull |", "|---|---|---|---|",
          row("Delay per event today, vehicle-hours", lambda s: S[s]["block"]["vh_event_today"], "%.0f"),
          row("Delay per event, cleared faster", lambda s: S[s]["block"]["vh_event_pravah"], "%.0f"),
          row("Delay per event, cleared faster plus map alert", lambda s: S[s]["block"]["vh_event_map"], "%.0f"),
          row("Benefit, Rs lakh a year", lambda s: L5(S[s]["block"]["benefit"])),
          row("Cost, Rs lakh a year", lambda s: L5(S[s]["block"]["cost"]), "%.2f"),
          row("Benefit-cost ratio", lambda s: S[s]["block"]["bcr"])]
    T += ["", "### T4 Pilot roll-up", "", "| Measure | Bear | Base | Bull |", "|---|---|---|---|",
          row("Benefit, Rs Cr a year", lambda s: S[s]["pilot"]["benefit"] / 1e7, "%.2f"),
          row("Cost, Rs Cr a year", lambda s: S[s]["pilot"]["cost"] / 1e7, "%.2f"),
          row("Benefit-cost ratio", lambda s: S[s]["pilot"]["bcr"]),
          row("Person-hours returned, lakh a year", lambda s: S[s]["pilot"]["person_h"] / 1e5)]
    T += ["", "### T5 Highway help, per 100 km of expressway", "", "| Measure | Bear | Base | Bull |", "|---|---|---|---|",
          row("Person-hours of waiting saved a year", lambda s: S[s]["highway"]["person_h"], "%.0f")]
    T += ["", "### T6 Tornado: pilot BCR at each input low and high", "", "| Input | BCR low | BCR high | Swing |", "|---|---|---|---|"]
    T += ["| %s | %.1f | %.1f | %.1f |" % (t["label"], t["lo"], t["hi"], t["swing"]) for t in torn]
    io.open(M / "model_tables.md", "w", encoding="utf-8", newline="\n").write("\n".join(T) + "\n")
    print("hash", HASH, "| pilot BCR", out["pilot_bcr"], "| merge", out["merge_bcr"], "| block", out["block_bcr"], "| lakh ph", out["pilot_lakh_ph"], "| net Cr", out["pilot_net_cr"])
    print("merge vh/day", out["merge_vh_day"], "| block vh/event", out["block_vh_event"], "| parts", out["pilot_parts_cr"], "| hw ph", out["hw_person_h"])
    print("torn", [(t["key"], t["lo"], t["hi"]) for t in torn[:6]])


if __name__ == "__main__":
    main()
