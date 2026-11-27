"""Build deck/data/values.json (the V object every slide reads) from facts.json and the v3 model outputs.
Run: python -X utf8 iitb-hack/deck/tools/make_values.py [--final]   (--final refuses any VERIFY fact and an empty research_url)"""
import io, json, sys, pathlib
D = pathlib.Path(__file__).resolve().parents[1]; IH = D.parent
ld = lambda p: json.load(io.open(p, encoding="utf-8"))
FA = ld(D / "data" / "facts.json"); OI = ld(IH / "model" / "out_impact.json"); OM = ld(IH / "model" / "out_market.json")
MAP = ld(D / "data" / "map.json"); MI = ld(IH / "model" / "inputs.json")
FINAL = "--final" in sys.argv
bad = [k for k, v in FA.items() if isinstance(v, dict) and v.get("status") == "VERIFY" and k != "research_url"]
if FINAL:
    assert not bad, ("facts still VERIFY", bad)
    assert FA["research_url"]["v"].startswith("http"), "research_url missing"
f = lambda k: FA[k]["v"]


def ind(n):
    s = str(int(round(n)))
    if len(s) <= 3:
        return s
    head, tail, grp = s[:-3], s[-3:], []
    while len(head) > 2:
        grp.insert(0, head[-2:]); head = head[:-2]
    if head:
        grp.insert(0, head)
    return ",".join(grp) + "," + tail


V = {}
inp = {k: v["base"] for k, v in MI.items() if not k.startswith("_")}
V["bcr"] = {k: "%.1f" % x for k, x in OI["pilot_bcr"].items()}
V["merge_bcr"] = {k: "%.1f" % x for k, x in OI["merge_bcr"].items()}
V["block_bcr"] = {k: "%.1f" % x for k, x in OI["block_bcr"].items()}
V["lakh_ph"] = {k: "%.1f" % x for k, x in OI["pilot_lakh_ph"].items()}
V["net_cr"] = "%.1f" % OI["pilot_net_cr"]["base"]; V["ben_cr"] = "%.1f" % OI["pilot_ben_cr"]["base"]; V["cost_cr"] = "%.2f" % OI["pilot_cost_cr"]["base"]
pp = OI["pilot_parts_cr"]
V["wf"] = [["Merges", pp["ben_merge"]], ["Faster clearing", pp["ben_clear"]], ["Map alerts", pp["ben_map"]], ["Cost", -OI["pilot_cost_cr"]["base"]], ["Net", OI["pilot_net_cr"]["base"]]]
bv = OI["block_vh_event"]; V["block_vh"] = bv
V["block_cut_pct"] = "%.0f" % (100 * (1 - bv[1] / bv[0])); V["map_cut_pct"] = "%.0f" % (100 * (1 - bv[2] / bv[1]))
V["merge_vh"] = OI["merge_vh_day"]
V["fuel_kl"] = ind(OI["pilot_fuel_kl"])
V["flow"] = [["Two lanes, clear", inp["b_cap"]], ["One lane blocked", inp["b_cap_blocked"]], ["Merge, orderly", inp["m_cap"]], ["Merge, disorderly", round(inp["m_cap"] * (1 - inp["m_drop"]))]]
V["trace"] = OI["trace_block"]; V["drain"] = ["%d" % (5 * next(i for i in range(len(t) - 1, -1, -1) if t[i] > 0.5) + 5) for t in OI["trace_block"]]; V["peak_q"] = "%d" % round((inp["b_demand"] - inp["b_cap_blocked"]) * inp["b_min_today"] / 60.0)
V["min_today"] = "%d" % inp["b_min_today"]; V["min_pravah"] = "%d" % inp["b_min_pravah"]
V["n_merges"] = "%d" % inp["n_merges"]; V["n_segments"] = "%d" % inp["n_segments"]; V["n_sites"] = "%d" % (inp["n_merges"] + inp["n_segments"])
V["licence_l"] = "%.1f" % (inp["licence_rs"] / 1e5); V["divert_pct"] = "%.0f" % (100 * inp["b_divert"])
V["hw_wait"] = ["%d" % inp["h_wait_today"], "%d" % inp["h_wait_pravah"]]
SHORT = {"b_demand": "Corridor traffic", "b_min_today": "Minutes blocked today", "b_events": "Blockages a year", "m_peak_h": "Merge peak hours",
         "vot": "Value of time", "b_cap_blocked": "Flow past a block", "b_min_pravah": "Minutes with PRAVAH", "occ": "People per vehicle",
         "m_peak_ratio": "Merge demand", "m_drop": "Merge capacity loss", "m_recover": "Loss won back", "licence_rs": "Licence price",
         "ops_rs": "Approval desk cost", "barrier_capex": "Barrier kit cost", "days": "Working days", "idle_lph": "Idle fuel", "b_divert": "Drivers who reroute",
         "fuel_rs": "Fuel price", "co2_rs_t": "CO2 price", "barrier_life": "Barrier life", "barrier_om": "Barrier upkeep", "m_off_ratio": "Off-peak demand"}
V["torn"] = [[SHORT.get(t["key"], t["label"]), t["lo"], t["hi"]] for t in OI["tornado"][:6]]
V["scen"] = [["Benefit, ₹ Cr a year"] + ["%.1f" % OI["pilot_ben_cr"][s] for s in ("bear", "base", "bull")],
             ["Cost, ₹ Cr a year"] + ["%.2f" % OI["pilot_cost_cr"][s] for s in ("bear", "base", "bull")],
             ["Benefit per ₹1, pilot"] + [V["bcr"][s] for s in ("bear", "base", "bull")],
             ["Per ₹1, one merge"] + [V["merge_bcr"][s] for s in ("bear", "base", "bull")],
             ["Per ₹1, one segment"] + [V["block_bcr"][s] for s in ("bear", "base", "bull")],
             ["Person-hours, lakh"] + [V["lakh_ph"][s] for s in ("bear", "base", "bull")]]
V["concl7"] = [["₹%s of road-user value per rupee, ₹%s in the bear case: " % (V["bcr"]["base"], V["bcr"]["bear"]), "Y"],
               ["%s and %s move it most; the pilot measures both." % (V["torn"][0][0], V["torn"][1][0].lower()), ""]]
num = lambda x: ind(x) if isinstance(x, (int, float)) and x >= 1000 else (("%g" % x) if isinstance(x, float) else str(x))
KEEP = ("b_demand", "b_cap_blocked", "b_events", "b_min_today", "b_min_pravah", "m_peak_h", "m_drop", "m_recover", "vot", "licence_rs")
V["inputs"] = [[r[1], num(r[3]), num(r[4]), num(r[5])] for r in OI["inputs"] if r[0] in KEEP]
V["tam"] = "₹" + ind(OM["tam_cr"]) + " Cr"; V["sam"] = "₹" + ind(OM["sam_cr"]) + " Cr"; V["som"] = "₹%.1f Cr" % OM["som_cr"]
V["layers"] = OM["layers"]; V["rev"] = OM["rev"]; u = OM["unit"]
V["unit"] = [["ACV, one city of 100 sites", "₹%.2f Cr" % u["acv_cr"]], ["Gross margin, year 1", "%.0f%%" % (u["gm1"] * 100)], ["Gross margin, year 3", "%.0f%%" % (u["gm3"] * 100)],
             ["CAC: presales plus free pilot", "₹%.0f lakh" % u["cac_lakh"]], ["CAC payback after go-live", "%.1f months" % u["payback_m"]],
             ["Lifetime value, 5 years", "₹%.2f Cr" % u["ltv_cr"]], ["LTV to CAC", "%.1fx" % u["ltv_cac"]]]
V["gm1"] = "%.0f" % (u["gm1"] * 100); V["gm3"] = "%.0f" % (u["gm3"] * 100); V["tiers"] = OM["tiers"]
for k in ("tomtom", "cong_cost", "cities167", "lit_det", "mix", "team", "waves"):
    V[k] = f(k)
for k in ("n1_sources", "n1_pilot_area", "n1_merges", "n1_next", "n2_tim_ratio", "n2_nhai", "n2_assets", "n3_lit_ramp", "n3_lit_stall", "n3_lit_queue", "n3_evidence", "n4_parity", "n4_maruti_outlets", "n5_quotes"):
    V[k[3:]] = f(k)
for k in ("lit_det", "lit_ramp", "lit_stall", "lit_queue"):
    assert len(V[k]) <= 30, ("LIT strings must be 30 characters or fewer", k, V[k])
assert len(V["next"]) == 5 and all(len(r[0]) <= 18 for r in V["next"]), V["next"]
assert len(V["sources"]) == 6, V["sources"]
V["choke_share"] = "%d" % (V["sources"][0][1] + V["sources"][1][1])
V["wave_rows"] = [["Wave %d, %s" % (w, y), ", ".join(sorted(s for s, x in V["waves"].items() if x == w)[:3]) + ("" if sum(1 for x in V["waves"].values() if x == w) <= 3 else " and more")]
                  for w, y in ((1, "2027"), (2, "2028"), (3, "2029 on"))]
V["datasets"] = [["IISc UVH-26", "26,646 images", "CC BY 4.0", "Vehicle detection"], ["IIIT-H IDD", "10,004 images", "Research", "Road scenes"],
                 ["OpenStreetMap", "Delhi roads", "ODbL", "Twin, routing"], ["SUMO", "Simulator", "EPL 2.0", "Merge twin"],
                 ["OSRM", "Router", "BSD-2", "Nearest help"], ["Public CCTV clips", "Recorded video", "Per source", "Stop timer tests"]]
V["url"] = f("research_url")
V["n_inputs"] = str(len([k for k in MI if not k.startswith("_")])); V["n_datasets"] = str(len(V["datasets"]))
V["h"] = {
 "2": "A city jam often starts at one spot; PRAVAH gets it cleared using city cameras, with a modelled ₹%s of road-user value per ₹1 in a pilot" % V["bcr"]["base"],
 "3": "A lane blocked for %s minutes leaves about %s vehicles queued, so the minutes from seeing a stop to clearing it set the jam" % (V["min_today"], V["peak_q"]),
 "4": "PRAVAH names the cause of each jam, proposes the fix, and an officer approves it in one tap, aiming to clear a breakdown in %s minutes, not %s" % (V["min_pravah"], V["min_today"]),
 "5": "Each fix borrows published practice: ramp metering, quick towing and map feeds; modelled, a 20-minute clear cuts breakdown delay by %s%%" % V["block_cut_pct"],
 "6": "Every module starts from public data or open tools, so we plan a working prototype on one laptop in the eleven days of Round 2",
 "7": "A modelled %s pilot gives road users ₹%s of value per rupee and %s lakh person-hours a year in the base case" % (V["pilot_area"], V["bcr"]["base"], V["lakh_ph"]["base"]),
 "8": "Cities, highways, Maruti and tow crews are planned payers: a %s serviceable market, with modelled margin rising from %s%% to %s%%" % (V["sam"], V["gm1"], V["gm3"]),
 "9": "PRAVAH scales from %s Delhi sites to India's %s camera cities in three horizons, and every risk has a named control" % (V["n_sites"], V["cities167"]),
 "10": "The numbers behind the case: %s impact-model inputs, %s public datasets and tools, and a sensitivity test on every input that matters" % (V["n_inputs"], V["n_datasets"])}
for k, h in V["h"].items():
    assert len(h) <= 150, (k, len(h), h)
V["src"] = {
 "1": "Brand marks identify bodies referenced in the analysis; no endorsement or partnership is implied | Maruti Suzuki Innovation x IIT Bombay E-Summit x I Hack problem statement",
 "2": "TomTom Traffic Index 2025 | BCG for Uber 2018 | FHWA sources of congestion | MoRTH Rule 167A | Team estimate on stated assumptions",
 "3": "TomTom Traffic Index 2025 | BCG for Uber 2018 | FHWA | Delhi Traffic Police advisories | NHAI | Maruti Suzuki | Team queue model on stated assumptions",
 "4": "Team design rules and worked example on the stated queue model | Delhi Traffic Police | NHAI | Google Maps and Mappls public documentation",
 "5": "Minnesota ramp-meter study | FHWA traffic incident management | Kim and Mauborgne (ERRC) | Wardley mapping | Team estimate on stated assumptions",
 "6": "IISc UVH-26 (arXiv 2511.02563) | IIIT-H IDD | SUMO | OpenStreetMap | OSRM | published ramp-metering and incident-detection studies | team targets",
 "7": "Team benefit-cost estimate on a minute-by-minute queue model | TomTom 2025 | value-of-time and fuel studies for India",
 "8": "Team market estimate, bottom-up by named counts | Smart Cities Mission | NHAI | Maruti Suzuki | Indian SaaS benchmarks | company websites",
 "9": "MoRTH Rule 167A and SOP 2025 | DPDP Act 2023 | NHAI | team plan and rollout logic",
 "10": "Team estimate on stated assumptions | dataset cards and licences as published | the full research document lists every source",
 "11": "PRAVAH | Junction Intelligence for Indian Roads | Round 1 submission"}
for k, s in V["src"].items():
    assert len(s) <= 200, (k, len(s))
V["must"] = ["PRAVAH", "THANK YOU", "CONCLUSIVELY", "THEREFORE", "Harsh Kawatra", "₹" + V["bcr"]["base"], "READ THE FULL RESEARCH"]
io.open(D / "data" / "values.json", "w", encoding="utf-8", newline="\n").write(json.dumps(V, ensure_ascii=False, indent=0))
print("values", len(V), "| VERIFY left:", bad if bad else "none", "| bcr", V["bcr"], "| lakh ph", V["lakh_ph"], "| sam", V["sam"], "| peak q", V["peak_q"])
