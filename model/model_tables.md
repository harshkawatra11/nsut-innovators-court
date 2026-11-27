# PRAVAH model tables (v3: clear the cause of a jam)

Model hash `54e2c10e30`. Minute-by-minute queue model; rerunning gives identical tables.

### T1 Inputs register

| Key | Input | Unit | Base | Low | High | Bear | Bull | Tag |
|---|---|---|---|---|---|---|---|---|
| m_cap | Merge capacity, free flow | veh/h | 3000 | 2400 | 3600 | 3000 | 3000 | A01 |
| m_peak_ratio | Peak demand over merge capacity | ratio | 0.96 | 0.95 | 1.0 | 0.955 | 0.97 | A02 |
| m_break | Demand share at which merging turns disorderly | ratio | 0.95 | 0.95 | 0.95 | 0.95 | 0.95 | A34 |
| m_peak_h | Peak hours a day at the merge | h/day | 2 | 1 | 4 | 1.5 | 2.5 | A03 |
| m_off_ratio | Off-peak demand over capacity | ratio | 0.6 | 0.5 | 0.7 | 0.6 | 0.6 | A04 |
| m_drop | Capacity lost to disorderly merging | share | 0.08 | 0.05 | 0.15 | 0.06 | 0.09 | A05 |
| m_recover | Share of that loss turn-taking wins back | share | 0.4 | 0.3 | 0.8 | 0.3 | 0.5 | A06 |
| days | Working days a year | days | 300 | 250 | 330 | 280 | 310 | A07 |
| b_demand | Corridor demand at a blockage | veh/h | 2400 | 1800 | 3000 | 2200 | 2500 | A08 |
| b_cap | Corridor capacity, two lanes | veh/h | 3600 | 3400 | 3800 | 3600 | 3600 | A09 |
| b_cap_blocked | Capacity with one lane blocked | veh/h | 1500 | 1260 | 1800 | 1600 | 1500 | A10 |
| b_events | Lane-blocking stops per segment a year | events | 100 | 50 | 200 | 60 | 120 | A11 |
| b_min_today | Minutes a lane stays blocked today | min | 45 | 30 | 60 | 40 | 48 | A12 |
| b_min_pravah | Minutes blocked with PRAVAH | min | 20 | 15 | 30 | 28 | 18 | A13 |
| b_divert | Share of arriving traffic that reroutes on a map alert | share | 0.1 | 0.0 | 0.2 | 0.05 | 0.15 | A14 |
| occ | Persons per vehicle, mixed traffic | persons | 1.6 | 1.3 | 2.0 | 1.4 | 1.7 | A15 |
| vot | Value of travel time | Rs/person-h | 120 | 80 | 200 | 100 | 150 | A16 |
| idle_lph | Fuel burnt in a queue | L/veh-h | 0.6 | 0.4 | 0.9 | 0.5 | 0.7 | A17 |
| fuel_rs | Fuel price | Rs/L | 95 | 90 | 105 | 95 | 100 | A18 |
| co2_rs_t | Shadow price of CO2 | Rs/t | 1500 | 0 | 3000 | 1500 | 2000 | A19 |
| h_breakdowns | Breakdowns per 100 km of expressway a year | events | 1500 | 800 | 3000 | 1000 | 2000 | A20 |
| h_wait_today | Wait for help on an expressway today | min | 75 | 45 | 120 | 60 | 90 | A21 |
| h_wait_pravah | Wait for help with PRAVAH | min | 35 | 25 | 50 | 45 | 30 | A22 |
| h_persons | People in a stranded car | persons | 2.5 | 2.0 | 3.5 | 2.2 | 2.8 | A23 |
| cams_site | Camera streams per site | streams | 3 | 2 | 6 | 4 | 3 | A24 |
| streams_gpu | Streams one shared GPU serves | streams | 12 | 6 | 24 | 8 | 20 | A25 |
| gpu_rs_month | Shared GPU cost | Rs/month | 35000 | 20000 | 50000 | 45000 | 25000 | A26 |
| licence_rs | PRAVAH licence per site | Rs/yr | 180000 | 120000 | 300000 | 240000 | 180000 | A27 |
| ops_rs | Operations and approval desk share | Rs/yr | 100000 | 60000 | 150000 | 120000 | 80000 | A28 |
| barrier_capex | Two barriers, two lights, controller, install | Rs | 800000 | 500000 | 1500000 | 1200000 | 600000 | A29 |
| barrier_life | Barrier kit life | years | 7 | 5 | 10 | 6 | 8 | A30 |
| barrier_om | Barrier upkeep a year, share of capex | share | 0.1 | 0.06 | 0.15 | 0.12 | 0.08 | A31 |
| n_merges | Pilot merges | sites | 6 | 4 | 10 | 4 | 10 | A32 |
| n_segments | Pilot corridor segments | sites | 20 | 10 | 30 | 10 | 30 | A33 |

### T2 One merge, per site

| Measure | Bear | Base | Bull |
|---|---|---|---|
| Queueing today, vehicle-hours a day | 26 | 135 | 336 |
| Queueing with turn-taking, vehicle-hours a day | 0 | 25 | 73 |
| Benefit, Rs lakh a year | 14.0 | 83.2 | 267.0 |
| Cost, Rs lakh a year | 7.04 | 4.74 | 3.83 |
| Benefit-cost ratio | 2.0 | 17.5 | 69.7 |

### T3 One blocked lane, per corridor segment

| Measure | Bear | Base | Bull |
|---|---|---|---|
| Delay per event today, vehicle-hours | 190 | 443 | 611 |
| Delay per event, cleared faster | 93 | 88 | 86 |
| Delay per event, cleared faster plus map alert | 72 | 57 | 44 |
| Benefit, Rs lakh a year | 13.4 | 97.0 | 223.3 |
| Cost, Rs lakh a year | 3.60 | 2.80 | 2.60 |
| Benefit-cost ratio | 3.7 | 34.6 | 85.9 |

### T4 Pilot roll-up

| Measure | Bear | Base | Bull |
|---|---|---|---|
| Benefit, Rs Cr a year | 1.90 | 24.38 | 93.68 |
| Cost, Rs Cr a year | 0.64 | 0.84 | 1.16 |
| Benefit-cost ratio | 3.0 | 28.9 | 80.5 |
| Person-hours returned, lakh a year | 1.4 | 15.5 | 48.5 |

### T5 Highway help, per 100 km of expressway

| Measure | Bear | Base | Bull |
|---|---|---|---|
| Person-hours of waiting saved a year | 550 | 2500 | 5600 |

### T6 Tornado: pilot BCR at each input low and high

| Input | BCR low | BCR high | Swing |
|---|---|---|---|
| Corridor demand at a blockage | 11.3 | 81.8 | 70.5 |
| Minutes a lane stays blocked today | 14.2 | 49.4 | 35.1 |
| Lane-blocking stops per segment a year | 17.4 | 51.8 | 34.4 |
| Peak hours a day at the merge | 24.4 | 46.6 | 22.2 |
| Value of travel time | 21.5 | 43.6 | 22.1 |
| Capacity with one lane blocked | 19.4 | 37.9 | 18.5 |
| Capacity lost to disorderly merging | 24.6 | 39.1 | 14.4 |
| PRAVAH licence per site | 21.1 | 35.4 | 14.3 |
| Persons per vehicle, mixed traffic | 24.7 | 34.4 | 9.7 |
| Operations and approval desk share | 25.0 | 32.9 | 7.9 |
| Minutes blocked with PRAVAH | 24.6 | 30.3 | 5.7 |
| Fuel burnt in a queue | 26.6 | 32.3 | 5.7 |
| Two barriers, two lights, controller, install | 25.8 | 30.4 | 4.7 |
| Share of arriving traffic that reroutes on a map alert | 27.0 | 30.4 | 3.3 |
| Share of that loss turn-taking wins back | 27.5 | 30.2 | 2.7 |
| Peak demand over merge capacity | 28.2 | 30.3 | 2.0 |
| Barrier kit life | 28.0 | 29.6 | 1.6 |
| Working days a year | 27.9 | 29.5 | 1.6 |
| Barrier upkeep a year, share of capex | 28.1 | 29.5 | 1.5 |
| Fuel price | 28.5 | 29.6 | 1.0 |
| Off-peak demand over capacity | 28.7 | 29.2 | 0.5 |
| Shadow price of CO2 | 28.6 | 29.1 | 0.5 |
| Breakdowns per 100 km of expressway a year | 28.9 | 28.9 | 0.0 |
| Wait for help on an expressway today | 28.9 | 28.9 | 0.0 |
| Wait for help with PRAVAH | 28.9 | 28.9 | 0.0 |
| People in a stranded car | 28.9 | 28.9 | 0.0 |

### T7 Market by paying layer, Rs Cr a year (bottom-up)

| Layer | TAM | SAM | SOM (year 3) |
|---|---|---|---|
| Cities (sites) | 101.2 | 21.2 | 3.8 |
| Highways (km) | 157.9 | 9.2 | 0.9 |
| Maruti (assists) | 1.7 | 0.7 | 0.2 |
| Tow and JCB (jobs) | 15.0 | 4.5 | 0.5 |
| **Total** | 276 | 36 | 5.3 |

### T8 Revenue mix, Rs Cr (base)

| Year | Cities | Highways | Maruti | Tow and JCB | Total |
|---|---|---|---|---|---|
| Y1 | 0.49 | 0.00 | 0.00 | 0.01 | 0.50 |
| Y2 | 1.50 | 0.18 | 0.04 | 0.12 | 1.84 |
| Y3 | 3.75 | 0.90 | 0.18 | 0.45 | 5.28 |
| Y4 | 8.44 | 2.40 | 0.38 | 1.20 | 12.41 |
| Y5 | 15.00 | 4.50 | 0.60 | 2.40 | 22.50 |

### T9 Unit economics, one city contract

| Measure | Value |
|---|---|
| ACV | Rs 1.80 Cr |
| Compute per site, year 1 and year 3 | Rs 1.05 lakh, Rs 0.53 lakh |
| Gross margin, year 1 | 31% |
| Gross margin, year 3 | 60% |
| CAC (presales plus free pilot) | Rs 60.0 lakh |
| CAC payback after go-live | 13.1 months |
| LTV, 5 years, no discounting or churn | Rs 4.06 Cr |
| LTV to CAC | 6.8x |

### T10 Pricing tiers

| Tier | Price | Unit |
|---|---|---|
| Pilot | ₹0 | 90 days, 26 sites, shadow mode |
| Site | ₹1.8 L | per merge or segment a year, hosting in |
| Highway | ₹30,000 | per km a year; price untested |
| Assist | ₹150 | per breakdown routed for Maruti |

