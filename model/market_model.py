"""PRAVAH v3 market model: bottom-up TAM/SAM/SOM by paying layer, five-year revenue mix, unit economics of one city contract, pricing tiers.
Run after impact_model.py: python -X utf8 iitb-hack/model/market_model.py  writes model/out_market.json and appends T7 to T10 to model_tables.md"""
import io, json, pathlib
M = pathlib.Path(__file__).resolve().parent
Q = {k: v for k, v in json.load(io.open(M / "inputs_market.json", encoding="utf-8")).items() if not k.startswith("_")}
I = {k: v["base"] for k, v in json.load(io.open(M / "inputs.json", encoding="utf-8")).items() if not k.startswith("_")}
v = lambda k: Q[k]["v"]
CR = 1e7


def main():
    lic = I["licence_rs"]
    site_rev = lic + v("barrier_kits_share") * v("barrier_margin_rs") / 5       # kit margin spread over a 5-year contract
    sam_sites = sum(v("city_sam_sites").values())
    layers = [
        ["Cities (sites)", v("city_tam_sites") * site_rev / CR, sam_sites * site_rev / CR, v("city_som_sites_y3") * site_rev / CR],
        ["Highways (km)", v("hw_tam_km") * v("hw_price_km") / CR, v("hw_sam_km") * v("hw_price_km") / CR, v("hw_som_km_y3") * v("hw_price_km") / CR],
        ["Maruti (assists)", v("rsa_tam_calls") * v("rsa_fee_rs") / CR, v("rsa_tam_calls") * v("rsa_sam_share") * v("rsa_fee_rs") / CR, v("rsa_som_calls_y3") * v("rsa_fee_rs") / CR],
        ["Tow and JCB (jobs)", v("tow_tam_jobs") * v("tow_fee_rs") / CR, v("tow_tam_jobs") * v("tow_sam_share") * v("tow_fee_rs") / CR, v("tow_som_jobs_y3") * v("tow_fee_rs") / CR]]
    tot = [sum(l[i] for l in layers) for i in (1, 2, 3)]
    rev = []
    for y in range(5):
        c = v("ramp_sites")[y] * site_rev / CR; h = v("ramp_hw_km")[y] * v("hw_price_km") / CR
        r = v("ramp_rsa_calls")[y] * v("rsa_fee_rs") / CR; t = v("ramp_tow_jobs")[y] * v("tow_fee_rs") / CR
        rev.append([round(c, 2), round(h, 2), round(r, 2), round(t, 2), round(c + h + r + t, 2)])
    compute1 = I["cams_site"] / I["streams_gpu"] * I["gpu_rs_month"] * 12
    compute3 = compute1 / 2                                                       # INT8 and batching double streams a GPU by year 3
    acv = v("city_acv_sites") * lic
    gm1 = 1 - (compute1 + v("support_rs_site")) / lic
    gm3 = 1 - (compute3 + v("support_rs_site")) / lic
    payback_m = v("cac_city_rs") / (acv * gm1 / 12)
    ltv = acv * v("contract_years") * (gm1 + gm3) / 2
    unit = {"acv_cr": round(acv / CR, 2), "gm1": round(gm1, 3), "gm3": round(gm3, 3), "cac_lakh": round(v("cac_city_rs") / 1e5, 1),
            "payback_m": round(payback_m, 1), "ltv_cr": round(ltv / CR, 2), "ltv_cac": round(ltv / v("cac_city_rs"), 1),
            "compute1_lakh": round(compute1 / 1e5, 2), "compute3_lakh": round(compute3 / 1e5, 2)}
    tiers = [["Pilot", "₹0", "90 days, 26 sites, shadow mode"], ["Site", "₹%.1f L" % (lic / 1e5), "per merge or segment a year, hosting in"],
             ["Highway", "₹%s" % format(v("hw_price_km"), ","), "per km a year; price untested"], ["Assist", "₹%d" % v("rsa_fee_rs"), "per breakdown routed for Maruti"]]
    out = {"layers": [[l[0]] + [round(x, 1) for x in l[1:]] for l in layers], "tam_cr": round(tot[0]), "sam_cr": round(tot[1]), "som_cr": round(tot[2], 1),
           "sam_cities": len(v("city_sam_sites")), "sam_sites": sam_sites, "rev": rev, "unit": unit, "tiers": tiers}
    io.open(M / "out_market.json", "w", encoding="utf-8", newline="\n").write(json.dumps(out, indent=1, ensure_ascii=False))
    L = ["", "### T7 Market by paying layer, Rs Cr a year (bottom-up)", "", "| Layer | TAM | SAM | SOM (year 3) |", "|---|---|---|---|"]
    L += ["| %s | %.1f | %.1f | %.1f |" % tuple(l) for l in layers]
    L += ["| **Total** | %.0f | %.0f | %.1f |" % tuple(tot), "", "### T8 Revenue mix, Rs Cr (base)", "", "| Year | Cities | Highways | Maruti | Tow and JCB | Total |", "|---|---|---|---|---|---|"]
    L += ["| Y%d | %.2f | %.2f | %.2f | %.2f | %.2f |" % tuple([i + 1] + r) for i, r in enumerate(rev)]
    L += ["", "### T9 Unit economics, one city contract", "", "| Measure | Value |", "|---|---|",
          "| ACV | Rs %.2f Cr |" % unit["acv_cr"], "| Compute per site, year 1 and year 3 | Rs %.2f lakh, Rs %.2f lakh |" % (unit["compute1_lakh"], unit["compute3_lakh"]),
          "| Gross margin, year 1 | %.0f%% |" % (gm1 * 100), "| Gross margin, year 3 | %.0f%% |" % (gm3 * 100),
          "| CAC (presales plus free pilot) | Rs %.1f lakh |" % unit["cac_lakh"], "| CAC payback after go-live | %.1f months |" % unit["payback_m"],
          "| LTV, %d years, no discounting or churn | Rs %.2f Cr |" % (v("contract_years"), unit["ltv_cr"]), "| LTV to CAC | %.1fx |" % unit["ltv_cac"]]
    L += ["", "### T10 Pricing tiers", "", "| Tier | Price | Unit |", "|---|---|---|"] + ["| %s | %s | %s |" % tuple(t) for t in tiers] + [""]
    io.open(M / "model_tables.md", "a", encoding="utf-8", newline="\n").write("\n".join(L) + "\n")
    print("TAM", out["tam_cr"], "SAM", out["sam_cr"], "SOM", out["som_cr"], "| unit", unit, "| rev", [r[4] for r in rev])


if __name__ == "__main__":
    main()
