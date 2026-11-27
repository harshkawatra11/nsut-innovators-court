# PRAVAH: Junction Intelligence for Indian Roads

**Finding the one spot that jams an Indian road, and clearing it in minutes**

Harsh Kawatra, Delhi Technological University (Team Leader)

Prepared for: Maruti Suzuki Innovation x IIT Bombay E-Summit x I Hack Ideathon, Round 1, November 2026

---

## Contents

- §0 Five tag types keep sourced fact, published result, model output, assumption and target apart in this document
- §1 PRAVAH answers 3 of the brief's 5 focus areas, covers one in part and leaves one out
- §2 The model puts road-user value at ₹28.9 per rupee in the base case and ₹3.0 in the bear case
- §3 Rush hour takes 36 minutes per 10 km in Bengaluru, and BCG priced four metros' jams at ₹1.44 lakh crore a year
- §4 US data puts 40% of congestion at bottlenecks and 25% at incidents, and India has no matching table
- §5 A lane blocked for 45 minutes costs about 443 vehicle-hours of delay, against 88 when cleared in 20 with PRAVAH
- §6 India has camera rules for 132 cities and Delhi has 76 police cranes, and no public source shows the two joined
- §7 Five whys and six outside forces point to one root: no one owns the minutes from stop to clear
- §8 Ten actors share the 45 minutes between a stopped vehicle and a clear lane
- §9 One 45 minute breakdown shows what changes for five people
- §10 A plan to hear 66 people from 2 to 8 December, none of whom has been asked yet
- §11 Five steps from the theory of constraints turn a jam into 1 spot to clear
- §12 The loop runs in 5 steps: see, find, propose, approve, confirm
- §13 The officer rules fit on 1 card of 6 lines
- §14 Merge control lets 2 roads take turns, with the barrier cost shown openly
- §15 Blockage clearing cuts a 45 minute stop to a planned 20 minutes
- §16 A map alert moves the 10 percent of drivers who can still choose
- §17 Highway help targets a 75 minute wait that is assumed, not measured
- §18 The app gives 3 kinds of people 3 things to do
- §19 The jam atlas grows the loop from 4 causes toward every cause
- §20 The claim is 1 sentence: new for this combination
- §21 PRAVAH can start from 6 public datasets and tools, and none of them holds a Delhi merge
- §22 The Delhi merge twin tests turn-taking against 3 baselines before any barrier touches a road
- §23 Five modules start from published model families, and a 160 ms stage budget keeps alerts under 200 ms
- §24 Every claim is tested against a named baseline on 5 seeds, and one 15.7 GB laptop carries the prototype
- §25 A minute-by-minute queue model turns 25 fewer blocked minutes into 355 vehicle-hours saved per event
- §26 The pilot return runs from ₹3.0 in the bear case to ₹80.5 in the bull case, and corridor demand moves it most
- §27 Four paying layers add up to a ₹276 crore total market and a ₹36 crore serviceable one
- §28 A ₹1.8 lakh site licence gives a city contract 31% gross margin in year 1 and 60% in year 3
- §29 Only the PRAVAH design claims all 4 clearance steps, and Maruti fits as a help partner more than as a payer
- §30 Roll out from 26 Delhi sites to the 132 camera cities in 3 horizons and 3 state waves
- §31 Build a software prototype in 11 days, 2 to 12 December, and report what is cut
- §32 Manage 20 risks by probability times impact, starting with a barrier arm over a rider
- §33 Meet 5 rule areas before live use: barriers, towing, owner lookup, data protection and camera evidence
- §34 Judge the pilot on 1 north-star number, 12 supporting measures and 3 gates
- §35 Test 59 numbered assumptions, starting with the 3 that move the return most
- §36 Forty jury questions have answers built on a base return of ₹28.9 per rupee and a bear return of ₹3.0
- §37 A seven-minute finale runs 6 shots and closes on the ₹28.9 return in its last 70 seconds
- §38 Eleven slides answer 5 judging criteria, and each exhibit has a named source of its numbers
- Appendix A: Bibliography
- Appendix B: Model tables
- Appendix C: Dataset cards
- Appendix D: Glossary
- Appendix E: Conflicts, method limits and validation plan

## §0 Five tag types keep sourced fact, published result, model output, assumption and target apart in this document

This document sits behind the 11 slides of the Round 1 presentation for PRAVAH. It is written for the Maruti Suzuki Innovation team and the IIT Bombay E-Summit jury, who may want to check a number after seeing it on a slide.

PRAVAH is at the idea stage. No prototype has been run, no pilot has been held, no police force has agreed to anything and no customer has been interviewed. Every performance number for the system is therefore either a computed estimate or a Round 2 acceptance threshold, and the tag beside it says which of the two it is.

In plain words, PRAVAH watches the road cameras a city already has. When traffic jams, it works out the cause, proposes a fix, waits for a control-room officer to approve it with one tap, and then checks on the same camera that traffic is moving again.

### 0.1 Document control

The table below fixes which version of the idea, the model and the numbers this text describes.

| Item | Value |
|---|---|
| Project | PRAVAH |
| Subtitle | Finding the one spot that jams an Indian road, and clearing it in minutes |
| Event | Maruti Suzuki Innovation x IIT Bombay E-Summit x I Hack Ideathon, Round 1 |
| Author | Harsh Kawatra, Delhi Technological University, Team Leader |
| Document version | 3, written after the change of scope on 27 November 2026 |
| Companion presentation | 11 slides |
| Impact model hash | 54e2c10e30 [MODEL T1] |
| Numbers freeze | 27 November 2026 |
| Stage | Idea; nothing built or tested |
| Pilot proposed | 6 merge points and 20 corridor segments in North-West Delhi [ASSUMP A32] |

An earlier draft also proposed driver fatigue detection, lane discipline enforcement and vehicle-to-everything messages, and all three were dropped because city cameras cannot judge fatigue, nobody was named to supervise lane discipline, and cars from 2010 and 2026 share the road with no common radio.

### 0.2 Tag legend

A tag at the end of a sentence says what kind of evidence the sentence rests on, and a model output should never be read as an observed result.

| Tag as it appears | What it means | How much weight to give it |
|---|---|---|
| [S + source number] | A fact taken from a numbered source in the bibliography | High for official and peer-reviewed sources, lower for press and vendor pages |
| [LIT + source number] | A published experiment or model result, measured by someone else on their own data | Shows what is attainable and does not show what PRAVAH achieves |
| [MODEL + table number] | A value computed by the impact or market model, tables T1 to T10 | Only as good as the inputs behind it |
| [ASSUMP + input number] | An input the team chose, with a range and a reason | A hypothesis to be measured |
| TARGET | A Round 2 or pilot threshold set by the team | A promise to test, with no result behind it |

On the slides, the same distinctions collapse into a source line at the foot of each page and small labels reading MODEL, LIT, TARGET and PLANNED. Several press pages behind this document could only be read as search extracts, and the text says so where a number depends on one.

### 0.3 Source hierarchy

Official statistics and legal texts rank first and the team's own assumptions rank last; where two sources disagree, the higher rank wins and the conflict is recorded in an appendix.

| Rank | Source type | Example | How it is used |
|---|---|---|---|
| 1 | Government rules, orders, audits and agency pages | Rule 167A notification [S019]; NHAI traffic management standard [S1225] | Headline facts |
| 2 | Peer-reviewed papers and official evaluations | Minnesota ramp meter evaluation [S1400]; Delhi-Gurgaon merge study [S1011] | Methods and published results |
| 3 | Company releases about the company's own assets | Maruti Suzuki annual report [S1600] | Asset counts, stated as the company's figure |
| 4 | Press reports | Delhi bus breakdown report [S1204] | Used with the word reported |
| 5 | Vendor pages and marketplace listings | Boom barrier asking prices [S1422] | Price ranges only |
| 6 | Team assumptions | Minutes a lane stays blocked today [ASSUMP A12] | Used in the model and stress-tested |

### 0.4 How to read

The eight parts run from the problem to the people, the design, feasibility, value, execution and defence. A reader short of time can read §2 and then jump to the part that tests it.

| Reader | Start at | Then read | Question it settles |
|---|---|---|---|
| Business jury member | §2 | Part F | Whether the money and the partner logic hold |
| Technical jury member | §2 | Parts D and E | Whether the design can be built and tested |
| Maruti Suzuki team | §2 | Parts C and F | What the company contributes and gains |
| Traffic police or city official | Part B | Parts C and G | What changes in the control room and on the street |
| Sceptic | §2.9 | Parts G and H | Where the case is weakest |

## §1 PRAVAH answers 3 of the brief's 5 focus areas, covers one in part and leaves one out

The brief accepts a solution to one or more of five focus areas, and asks how emerging technology can deliver an integrated intelligent urban mobility solution that cuts congestion, improves safety, identifies unsafe driving, enables smarter traffic management and improves the Joy of mobility. PRAVAH puts congestion first and is explicit about what it does not do.

### 1.1 Coverage matrix

Areas A, D and E are covered by the design, area B is covered only for a vehicle parked in a lane, and area C is not covered.

| Focus area in the brief | Status | What PRAVAH does | What it does not do | Research part | Slides |
|---|---|---|---|---|---|
| A. Smart traffic signal and congestion management | Covered | Finds the cause of a jam; takes turns at merge points with a barrier and a light; clears blockages; reroutes drivers; logs every jam | Does not retime a city's signals | B, D, E | S2 to S5 |
| B. Intelligent lane discipline and violation detection | Partial | Detects a vehicle parked or stopped in a moving lane and drafts the record | Does not police lane changes or lane departures | D | S4, S5 |
| C. Driver behaviour monitoring and fatigue detection | Not covered | Nothing | A city camera cannot judge a driver's fatigue; see the note under 0.1 | none | none |
| D. IoT-based connected mobility solutions | Covered | Links city cameras, merge barriers and lights, a help app and map closure feeds | Needs no radio or device fitted to any car | D, E | S4 to S6 |
| E. Intelligent safety alerts and corrective interventions | Covered | Alerts the officer and the stranded driver, sends help, and prepares a simulated challan draft for a vehicle parked in a lane | Does not score drivers or issue a real penalty | C, D | S4, S5 |

Area A is covered on its congestion half. Adaptive signal timing is left to the programmes already buying it, including Delhi's ₹1,789.52 crore intelligent traffic system approved on 30 September 2026 with 1,092 adaptive signal locations [S1805].

Area E touches the brief's phrase "simulated penalty workflows". The draft challan exists only inside the prototype, goes to a human reviewer, and is sent to nobody. Rule 167A already lists parking in unauthorised places among the offences that camera footage may support [S019].

### 1.2 What is deliberately left out

Four things a reader might expect are absent by choice, and each has a stated reason.

| Left out | Reason | Who handles it today |
|---|---|---|
| Retiming every signal | US data puts poor signal timing at about 5% of congestion [S1000] | Adaptive control programmes such as Delhi's [S1805] |
| Being the first system to detect a stopped vehicle | NHAI's 2023 standard and city traffic systems already include it [S1225, S1805] | PRAVAH works on dispatch and clearance after detection |
| Owner lookup by a private operator | Plate-to-owner data sits in VAHAN and the lookup belongs with police [S1240] | Police, under their own login |
| A national road safety claim | The model counts no crash benefit at all [MODEL T1] | Road safety programmes |

### 1.3 Judging criteria

Round 1 is judged on five criteria, and each is answered by at least one slide that carries it as a label.

| Round 1 criterion | The question being asked | Slides | Research part | Strongest evidence offered |
|---|---|---|---|---|
| Problem statement relevance and user need | Is this the real problem | S3, S4 | B, C | One blocked lane worked through minute by minute [MODEL T3] |
| Unique business impact and user value | What changes, for whom, by how much | S4, S5, S7 | D, F | Pilot return of ₹28.9 per rupee in the base case [MODEL T4] |
| Technical feasibility and scalability | Can it be built and rolled out | S6, S9 | E, G | Public datasets, an open simulator and published model families |
| Viability | Can it pay for itself | S8 | F | Bottom-up market of ₹36 crore serviceable a year [MODEL T7] |
| Desirability from a mobility perspective | Would people use it | S4, S5 | C | A Customer Validation Plan that is planned and not yet run |

The desirability row is the weakest of the five. It rests on a plan for interviews from 2 to 8 December 2026, and no interview has taken place.

### 1.4 Later rounds

Round 1 screening runs on 1 and 2 December and picks 10 to 15 finalists. The later rounds ask for more than a presentation, and each demand has a section waiting.

| Organiser requirement | Where PRAVAH takes it up | Slide |
|---|---|---|
| Working prototype in Round 2 | Parts E and G, build plan on one laptop | S6, S9 |
| Testing and learning | Part E, evaluation protocol | S6, S10 |
| Midpoint check on 7 and 8 December, not an elimination | Part G | S9 |
| Seven-minute pitch with five minutes of questions on 12 December | Part H, talk track and forty answers | S9, S10 |
| Test evidence and implementation roadmap | Parts E and G | S9 |
| Relevance to Maruti Suzuki's business | Parts C and F | S4, S8 |

## §2 The model puts road-user value at ₹28.9 per rupee in the base case and ₹3.0 in the bear case

Do not retime every signal. Find the one spot that is jamming the road and clear it within minutes, using cameras, cranes and map apps that already exist. The brief invites adaptive signals, more cameras or a driver app, and PRAVAH argues for a smaller and faster job.

### 2.1 The problem on one page

A road jams at a constraint: two roads squeezing into one, or a lane lost to a stopped vehicle, a dug-up stretch or a parked car. US Federal Highway Administration estimates put bottlenecks at 40% of congestion and traffic incidents at 25%, against 5% for poor signal timing [S1000]. These are US national shares, and no equivalent Indian table was found.

The cost of delay grows quickly with time. In the team's queue model, a lane blocked for 45 minutes on a two-lane corridor causes about 443 vehicle-hours of delay, and the same block cleared in 20 minutes causes about 88 [MODEL T3]. The peak queue behind the 45-minute block is about 675 vehicles [MODEL T3].

India has the pieces to see and move these obstructions. Camera enforcement is notified for 132 cities [S019], Delhi Traffic Police flagged off 76 new cranes in July 2026 [S1215], and Google says traffic police in 18 Indian cities feed it road closures [S1412]. The weak link the team sees is the handful of minutes between a camera seeing a stop and a crane being told to go. That reading comes from public material and has to be confirmed with police in the validation interviews.

### 2.2 The loop

Five steps run for every jam, and a person is accountable at the one step that changes anything on the road.

| Step | Who acts | What happens | Check on it |
|---|---|---|---|
| 1. See | City camera | A queue grows or a vehicle stops moving | Evidence frame kept |
| 2. Find | Software | The cause is named, or marked unsure | Unsure cases go to the officer |
| 3. Propose | Software | Barrier turns, nearest tow or crane, map alert | Help ranked by vehicle weight class |
| 4. Approve | Duty officer | One tap approves or rejects | Name and time logged |
| 5. Confirm | Same camera | Traffic is seen moving again | Clearance time recorded |

Every confirmed clearance adds a row to a log of why and where the road jammed. Over months that log becomes an atlas of jam causes, which is the long-term scope.

### 2.3 Four causes, four fixes

Each cause has its own fix and its own owner, so that the officer is never asked to improvise.

| Cause of the jam | What PRAVAH does | Owner of the action |
|---|---|---|
| Two roads squeezing into one | Both roads go in turns behind a barrier and a red or green light; barriers stay up once traffic eases | Traffic police |
| Broken-down bus or truck, or a car parked in a narrow lane | Sends the nearest suitable tow, crane or JCB; police reach the owner through the number plate | Tow operator and police |
| Roadwork, pothole or closed road | Posts the closure to map apps so drivers go round | Road agency and map platform |
| Car stopped on a highway with hazard lights on | Alerts NHAI 1033 and the nearest service van; the owner is called | NHAI, service partner and police |

A help app sits beside the loop. A stranded driver can call a mechanic or a tow, crews receive the nearest paid job, and anyone can report a blocked road. The camera does the seeing, so an old car and a new car are treated alike.

### 2.4 Why not the obvious answers

Four answers the brief invites each leave the stopped vehicle where it is.

| Obvious answer | Why it is not enough on its own |
|---|---|
| Smarter signals | Signal timing is about 5% of US congestion [S1000], and a retimed signal does not tow a bus |
| Wider roads and flyovers | A new structure can move the merge, as the Barapullah Phase III queue showed in October 2026 [S1014, S1802] |
| More cameras and challans | A penalty issued later does not open the lane during the jam |
| Driver apps | The app helps only the drivers who run it, and it moves no obstruction |

### 2.5 The value

The proposed pilot of 6 merge points and 20 corridor segments gives ₹28.9 of time, fuel and carbon value to road users for every rupee in the base case, none of it cash to the city [MODEL T4]. The bear case returns ₹3.0 and the bull case ₹80.5 [MODEL T4].

| Pilot measure, one year | Bear | Base | Bull | Source |
|---|---|---|---|---|
| Benefit (₹ crore) | 1.90 | 24.38 | 93.68 | [MODEL T4] |
| Cost (₹ crore) | 0.64 | 0.84 | 1.16 | [MODEL T4] |
| Benefit per ₹1 | 3.0 | 28.9 | 80.5 | [MODEL T4] |
| Person-hours returned (lakh) | 1.4 | 15.5 | 48.5 | [MODEL T4] |

Net benefit in the base case is ₹23.5 crore a year [MODEL T4]. Most of it comes from clearing blockages faster, and the merge barrier, which is the most visible part, is not the largest.

| Source of base-case pilot benefit | ₹ crore a year | Source |
|---|---|---|
| Merge turn-taking at 6 points | 4.99 | [MODEL T4] |
| Faster clearing on 20 segments | 17.85 | [MODEL T4] |
| Map alerts on the same segments | 1.54 | [MODEL T4] |
| Less annual cost | 0.84 | [MODEL T4] |
| Net | 23.54 | [MODEL T4] |

Benefits count time, fuel and a shadow price on carbon. They count no avoided crashes and no tow fees. The figures are estimates from a minute-by-minute queue model on stated inputs, and none of them has been measured on a Delhi road.

### 2.6 What moves the answer

Traffic at the blockage and the minutes a lane stays blocked today move the ratio most, so the pilot measures them first.

| Input | Ratio at low value | Ratio at high value | Source |
|---|---|---|---|
| Corridor demand at a blockage | 11.3 | 81.8 | [MODEL T6] |
| Minutes a lane stays blocked today | 14.2 | 49.4 | [MODEL T6] |
| Lane-blocking stops per segment a year | 17.4 | 51.8 | [MODEL T6] |
| Peak hours a day at the merge | 24.4 | 46.6 | [MODEL T6] |
| Value of travel time | 21.5 | 43.6 | [MODEL T6] |
| Capacity with one lane blocked | 19.4 | 37.9 | [MODEL T6] |

No single input taken to either end of its range pushes the pilot below a return of one [MODEL T6]. The bear case moves many inputs together and still returns ₹3.0 [MODEL T4].

### 2.7 The business

Cities, highway operators, Maruti Suzuki and tow operators would each pay for a different layer, for a total market of ₹276 crore a year and a serviceable market of ₹36 crore [MODEL T7].

| Measure | Value | Source |
|---|---|---|
| Total addressable market, a year | ₹276 crore | [MODEL T7] |
| Serviceable market, a year | ₹36 crore | [MODEL T7] |
| Obtainable in year 3, a year | ₹5.3 crore | [MODEL T7] |
| Licence per merge or segment, a year | ₹1.8 lakh | [ASSUMP A27] |
| Annual contract value, one city of 100 sites | ₹1.80 crore | [MODEL T9] |
| Gross margin, year 1 and year 3 | 31% and 60% | [MODEL T9] |
| Payback on acquisition cost after go-live | 13.1 months | [MODEL T9] |
| Lifetime value to acquisition cost, 5 years, no discounting | 6.8 times | [MODEL T9] |

Maruti Suzuki is pitched as a dispatch partner and channel more than as a revenue pool. Its Quick Response Teams already handle more than 9,600 breakdowns a month [S1600], and the model's Maruti layer is small at ₹1.7 crore of the total market [MODEL T7]. Any Suzuki Connect feed about a stopped car is a proposal that would need owner consent, since no such feature appears in public material [S1604].

### 2.8 What Round 2 would show

If shortlisted, the build is software on recorded video and a traffic simulator. Every threshold below is a TARGET that has not been measured.

| Piece | What the jury would see | Threshold (TARGET) |
|---|---|---|
| Stop finder | A stopped vehicle flagged on recorded clips | Found within 2 minutes in 90% of test clips |
| Queue meter | Queue length drawn on the frame | Within 15 m of hand labels |
| Merge twin | A simulated Delhi merge with and without turns | Learned timing beats fixed alternation on delay, with a 95% interval over 5 seeds |
| Officer screen | A proposed fix with approve and reject | One tap, with the name and time logged |
| Alert path | Camera frame to alert on screen | Under 200 ms of compute |

### 2.9 What is not yet proven

Eight open points stand between this idea and a claim that it works, and each has a way to close it.

| Open point | Why it matters | How it is closed |
|---|---|---|
| Whether merging causes the jams at the six North-West Delhi points | No source says so | Site survey before any barrier is proposed |
| Whether alternating barriers help at an Indian merge | No published trial was found | Twin first, then a closed-site test |
| Barrier safety for two-wheelers | A barrier arm can injure a rider [S1824] | Design rules tested before any street use |
| Legal authority to lower a barrier | No Indian provision naming a merge barrier was found [S1424, S1425] | Written permission and legal review |
| Minutes a lane stays blocked today | The second largest swing in the model [MODEL T6] | Timed logs with traffic police |
| Added value over Delhi's approved traffic system | That system already detects incidents [S1805] | Position PRAVAH as the dispatch and clearance layer |
| Camera accuracy on Indian mixed traffic | The best stall result read is from US highways [S1416] | Hand-labelled Indian clips |
| Whether officers, drivers and crews want it | No interview has been run | Customer Validation Plan, 2 to 8 December |

The novelty claim is limited in the same spirit. A narrow search found no work joining a camera trigger, alternating barriers at an urban merge and learned timing, so PRAVAH is described as new for this combination.

## §3 Rush hour takes 36 minutes per 10 km in Bengaluru, and BCG priced four metros' jams at ₹1.44 lakh crore a year

Indian city speeds are well measured, and the causes behind each slow stretch are poorly measured.

### 3.1 TomTom 2025 travel times

Of the five cities read, Bengaluru is slowest at 36 minutes 9 seconds per 10 km, followed by Kolkata at 35 minutes 18 seconds [S004, S007].

| City | Time per 10 km, 2025 (min:sec) | Change on 2024 (min:sec) | Rush hour speed (km/h) | Congestion level (%) | Source |
|---|---|---|---|---|---|
| Bengaluru | 36:09 | 2:04 slower | 13.9 | 74.4 | S004 |
| Kolkata | 35:18 | 0:25 slower | 14.3 | 58.9 | S007 |
| Pune | 33:20 | 0:11 slower | 15.1 | 71.1 | S008 |
| Mumbai | 28:51 | 2:05 faster | 17.6 | 63.2 | S005 |
| New Delhi | 24:00 | 0:28 slower | 20.8 | 60.2 | S006 |

Four of the five cities got slower on the year and only Mumbai improved [S004, S005]. Press analysis of the same index puts the time lost in a year at 168 hours in Bengaluru and 152 hours in Pune [S049].

TomTom measures travel through navigation and fleet probe data. That makes it a consistent comparison between cities. It does not say which junction, merge or stopped vehicle produced the delay, and a city cannot act on an average.

### 3.2 What the jams cost

BCG's 2018 study for Uber put the avoidable social cost of congestion in Delhi, Mumbai, Bengaluru and Kolkata at ₹1.44 lakh crore a year, with peak congestion near 149 percent [S014].

| Item in the BCG estimate | Value | Source |
|---|---|---|
| Cities covered | Delhi, Mumbai, Bengaluru, Kolkata | [S014] |
| Avoidable social cost a year | ₹1.44 lakh crore | [S014] |
| Peak congestion | about 149% | [S014] |
| Components counted | fuel, productivity, health | [S014] |
| Year published | 2018 | [S014] |
| Commissioned by | Uber, a ride hailing company | [S014] |

The study is eight years old, covers four cities and was paid for by a company with an interest in the answer. It gives only a sense of scale. A later figure of ₹1.47 lakh crore appears in one secondary outlet only and is not used [S015]. No PRAVAH benefit number is built from either figure; the model counts delay at its own sites from the bottom up.

### 3.3 The price of an hour and a litre

The model values an hour of travel time at ₹120, below both figures from an IIT Bombay stated preference study in Mumbai [ASSUMP A16] [S016].

| Reference or input | Value | Basis | Source |
|---|---|---|---|
| Mumbai commuter, idle during travel | ₹179.2 per person-hour | stated preference study | [S016] |
| Mumbai commuter, occupied during travel | ₹132.2 per person-hour | stated preference study | [S016] |
| Model base value of time | ₹120 per person-hour | team choice, range ₹80 to ₹200 | [ASSUMP A16] |
| Persons per vehicle, mixed traffic | 1.6 | team choice; no Indian figure found | [ASSUMP A15] |
| Fuel burnt in a queue | 0.6 litres per vehicle-hour | team choice | [ASSUMP A17] |
| Delhi petrol price, 25 November 2026 | ₹102.12 a litre | retail price | [S018] |
| Model fuel price | ₹95 a litre | team choice for a mixed fuel fleet | [ASSUMP A18] |

Idling is a visible part of the waste. A Delhi measurement study fitted flow meters to 341 vehicles at 11 signals and, scaling to about 950 intersections, estimated about 9,036 litres of petrol, diesel and LPG plus 5,461 kg of CNG wasted a day [S017]. The measurement dates from 2019 and covers signal idling, so it indicates an order of magnitude for engines running without moving. It says nothing about merge queues.

### 3.4 Why this document counts delay and not deaths

India recorded 4,80,583 road accidents and 1,72,890 road deaths in 2023 [S001]. Those figures matter more than any travel time, and PRAVAH still claims none of them. Its model counts no avoided crash, because no Indian evidence was found that links faster clearance of a stopped vehicle to a measured fall in deaths.

One US rule of thumb suggests the link is real: the Federal Highway Administration says the likelihood of a secondary crash rises by 2.8% for each minute the first incident remains a hazard [S1200]. It is quoted here as a reason to measure, and it sits outside the benefit figures.

### 3.5 Where cities themselves say they choke

Delhi Traffic Police identified 233 locations prone to jams in a survey reported in 2025, and a later plan names 62 hotspots as a priority set [S1002, S1612, S1611].

| City or list | Count | What it counts | Date | Source |
|---|---|---|---|---|
| Delhi police survey | 233 | locations prone to traffic jams | reported 2025 | [S1002] |
| Delhi hotspot list | 62 | congestion hotspots | April 2025, plan June 2026 | [S1004, S1611] |
| Delhi list shared with the urban affairs ministry | 134 | congestion points | 2024 | [S1025] |
| Delhi list still open | 89 | hotspots pending action | August 2025 | [S1612] |
| Bengaluru | 246 | junctions under severe pressure | trade press, September 2026 | [S1613] |

These lists come from different surveys with different definitions, so they should never be added together. No equivalent count was found for Mumbai, Pune, Chennai, Hyderabad or Gurugram, and that search stopped before six queries had run. The lists do show that city police already think in terms of named spots, which is the unit PRAVAH sells and measures.

### 3.6 When the road is full

Delhi's weekday traffic peaks between 09:00 and 11:00 and between 18:00 and 20:00, with evening volume about 40% above the morning [S1015].

| Peak fact | Value | Source |
|---|---|---|
| Weekday morning window | 09:00 to 11:00 | [S1015] |
| Weekday evening window | 18:00 to 20:00 | [S1015] |
| Speed in the two peaks | about 30 and 28 km/h | [S1015] |
| Speed at night | about 51 km/h | [S1015] |
| Weekends | no morning peak | [S1015] |
| South Delhi neighbourhood roads, peak volume to capacity, 2017 | 1.27 to 1.52 | [S1016] |

The counts behind the first study date from 2018 and cover 08:00 to 14:00, with the rest of the day modelled [S1015]. The South Delhi survey found volume well above capacity on the roads it studied, and far higher on one stretch of Outer Ring Road [S1016]. The model assumes demand sits near capacity for only 2 of the 4 peak hours a day, which is a cautious reading [ASSUMP A03].

## §4 US data puts 40% of congestion at bottlenecks and 25% at incidents, and India has no matching table

An officer needs the cause of a jam before acting on it. The best known breakdown of causes is American, and the Indian evidence is partial and counts different things.

### 4.1 The FHWA shares

The US Federal Highway Administration's national composite gives six sources of congestion, with bottlenecks and incidents together at 65% [S1000].

| Source of congestion (US national estimate) | Share | Job PRAVAH offers | Source |
|---|---|---|---|
| Bottlenecks | 40% | turn-taking at merge points; evidence for redesign | [S1000] |
| Traffic incidents | 25% | find the stopped vehicle and clear it | [S1000] |
| Bad weather | 15% | log waterlogging and post closures | [S1000] |
| Work zones | 10% | post the closure and reroute | [S1000] |
| Poor signal timing | 5% | none; left to signal programmes | [S1000] |
| Special events and other | 5% | log and reroute where a road is closed | [S1000] |

FHWA defines traffic incidents to include crashes, breakdowns and debris in the travel lanes [S1001]. It also cautions that a national estimate need not hold for any given corridor [S1001]. The 65% is therefore a sum of two US shares. It is a reason to look at bottlenecks and blockages first, and it should always be read with the words US data beside it.

### 4.2 What the shares do and do not say

Three readings of the table are safe and three are not.

| Statement | Verdict | Reason | Source |
|---|---|---|---|
| Signal timing is a small share of US congestion | Safe | it is listed at 5% | [S1000] |
| Blockages and narrowings are large shares in the US | Safe | 25% and 40% | [S1000] |
| The mix varies between corridors | Safe | FHWA says so | [S1001] |
| 65% of Indian jams start at a bottleneck or incident | Not safe | no Indian measurement was found | [S1000] |
| Signals do not matter in India | Not safe | the figure is American and says nothing about Indian timers | [S1000] |
| Fixing incidents removes a quarter of Indian delay | Not safe | share and removable share are different things | [S1000] |

The argument for PRAVAH does not depend on the exact percentages. It depends on a mechanism that holds on any road: when capacity falls below demand, a queue forms and keeps growing until capacity returns.

### 4.3 Indian evidence on causes

The Indian evidence is made of police logs and surveys, and it places vehicle breakdowns first in Bengaluru's incident log [S1017].

| Evidence | City and period | What it says | Limit | Source |
|---|---|---|---|---|
| Police incident log | Bengaluru, February to April 2024 | breakdowns 71% of more than 2,462 road incidents, mostly buses and heavy goods vehicles | read as a search extract; year inferred | [S1017] |
| Police incident log | Bengaluru, May 2024 | waterlogging, poor roads, tree falls and construction together over 26% of 1,736 incidents; 39 waterlogging events tied to 82 km of congestion | read as a search extract | [S1018] |
| Police data | Delhi, July 2022 to June 2023 | 79 transport corporation or cluster buses broke down a day | buses only | [S1204] |
| Police survey | Delhi, 2025 | damaged dividers, narrow roads, construction, potholes, too few U-turns | names causes, gives no shares | [S1003] |
| Police survey | Delhi, 2025 | bus stops, road surface, signage, verge grilles, street lights flagged across 233 spots | infrastructure view | [S1002] |
| Police list shared with the urban affairs ministry | Delhi, 2024 | encroachment, construction, narrow roads, parking, broken roads | no shares | [S1025] |

The Bengaluru figures count incidents. The FHWA figures estimate shares of delay. A breakdown that blocks a side lane for 10 minutes and one that shuts a flyover for 2 hours each count once in a log, so the two measures must not be set side by side. No study by an Indian road research institute or engineering college giving the incident share of delay was found.

### 4.4 The sample the team tried to build and could not

The plan was to count 30 days of public police traffic advisories by cause, and that sample could not be built.

| Attempt | Result |
|---|---|
| Searches for Delhi and Bengaluru advisories by month and cause | no countable set of posts returned |
| Delhi police congestion page and April 2026 newsletter | not reachable on the day |
| Direct download from the police site | blocked and not retried |
| Queries tried for this row | seven, with no result |
| Effect on the case | the cause chart stays on US data, labelled as such |

This is the largest evidence gap in the problem statement. The pilot can narrow it, because every jam PRAVAH handles is logged with its cause, place, approver and clearing time. After a few weeks on a handful of sites, a city would hold the table that could not be found.

### 4.5 Other causes seen in India

Beyond breakdowns and merges, the team ranks waterlogging first among causes with some evidence of frequency and duration, and the ranking is a judgement [ASSUMP A11].

| Rank | Cause | Frequency evidence | Duration evidence | Source |
|---|---|---|---|---|
| 1 | Waterlogging | 445 hotspots identified in Delhi, 57 recurrent; 225 logged instances from May to early September 2025 | 82 km of congestion from 39 events in a month in Bengaluru | [S1021, S1020, S1018] |
| 2 | Encroachment, parking and e-rickshaw stopping | 2,30,617 e-rickshaw challans in about five and a half months of 2025, parking the top offence | none found | [S1022, S1025] |
| 3 | Buses stopping at junction and flyover mouths | named among causes in the police survey | none found | [S1002, S1023] |
| 4 | Weddings and processions | seasonal | commuters stuck for hours past midnight, 21 November 2026 | [S1007] |
| 5 | Stray cattle | 25,593 police calls from January 2023 to February 2025 | one reported 15-minute stop on a flyover | [S1010] |

Three candidates are left out of the top five. Wrong-side driving drew more than 1.09 lakh challans in Delhi in 2026 up to late May, but no evidence ties it to jams [S1024]. Potholes and road works are already handled by the closed or broken road job. No frequency figure was found for official convoys.

### 4.6 Causes mapped to the four jobs

Each ranked cause maps to a job the loop already does or to a later addition.

| Cause | First release | Later | Action available to PRAVAH |
|---|---|---|---|
| Merge squeeze | yes | | turns at a barrier and light |
| Broken-down or parked vehicle | yes | | tow or crane, owner contacted by police |
| Roadwork or broken road | yes | | map closure feed |
| Highway stop with hazards | yes | | alert to 1033 and a service van |
| Waterlogging | | yes | closure feed; alert to the road agency |
| Encroachment and stopping | partly | yes | parked-vehicle detection; repeat spots reported |
| Buses at junction mouths | | yes | report to the transport operator and road agency |
| Processions | | yes | planned closure posted in advance |
| Stray cattle | | yes | call routed to the municipal body |

The first four are the release scope. The rest form the future atlas, in which every cause of every jam has a name, a count and an owner.

## §5 A lane blocked for 45 minutes costs about 443 vehicle-hours of delay, against 88 when cleared in 20 with PRAVAH

The two constraints PRAVAH acts on first are a blocked lane and a merge.

### 5.1 What a blocked lane takes away

One blocked lane out of two removes far more than half the road, because US capacity data leaves only 0.35 of capacity [S1203].

| Situation, two lanes in one direction | Share of capacity left (US freeway data) | Source |
|---|---|---|
| Shoulder disablement | 0.95 | [S1203] |
| Shoulder crash | 0.81 | [S1203] |
| One lane blocked | 0.35 | [S1203] |
| One lane of three blocked | 0.49 | [S1203] |

The model uses a two-lane corridor carrying 3,600 vehicles an hour when clear and 1,500 when one lane is blocked [ASSUMP A09, A10]. The US ratio would give 1,260. The higher figure assumes that two-wheelers and light vehicles filter past, no Indian measurement was found either way, and the choice reduces the delay PRAVAH can claim to save. An Indian capacity table for a blocked urban lane was not found.

| Road state used in the model | Vehicles an hour | Source |
|---|---|---|
| Two lanes, clear | 3,600 | [ASSUMP A09] |
| One lane blocked | 1,500 | [ASSUMP A10] |
| Merge, orderly | 3,000 | [ASSUMP A01] |
| Merge, disorderly, 8% lower | 2,760 | [ASSUMP A05] |

### 5.2 The queue behind a stopped vehicle

With 2,400 vehicles an hour arriving and 1,500 able to pass, the queue grows by 900 vehicles an hour for as long as the lane is blocked [ASSUMP A08, A10].

| Quantity | 45-minute block | 20-minute block | Source |
|---|---|---|---|
| Queue growth while blocked, vehicles a minute | 15 | 15 | [MODEL T1] |
| Peak queue, vehicles | about 675 | about 300 | [MODEL T1] |
| Drain rate after reopening, vehicles a minute | 20 | 20 | [MODEL T1] |
| Minutes from stop until the queue is gone | about 80 | about 35 | [MODEL T1] |
| Delay, vehicle-hours | 443 | 88 | [MODEL T3] |

The arithmetic is simple enough to check by hand. Before reopening, the surplus of 900 an hour is 15 vehicles a minute. After reopening, the road passes 3,600 an hour while 2,400 still arrive, so the queue shrinks by 20 a minute. The delay is the area of the triangle between the queue and the time axis. The 20-minute figure assumes no rerouting; a map alert that moves 10% of arrivals elsewhere lowers it to 57 vehicle-hours [ASSUMP A14] [MODEL T3].

### 5.3 Why minutes matter more than they look

Delay grows with the square of the time the lane stays shut, so halving a block cuts the delay by about three quarters [MODEL T1].

| Minutes blocked | Peak queue (vehicles) | Delay (vehicle-hours) | Source |
|---|---|---|---|
| 15 | 225 | about 49 | [MODEL T1] |
| 20 | 300 | about 88 | [MODEL T1] |
| 30 | 450 | about 197 | [MODEL T1] |
| 45 | 675 | about 443 | [MODEL T1] |
| 60 | 900 | about 788 | [MODEL T1] |

This table runs the same queue arithmetic at other durations on the base inputs, without rerouting. Going from 45 minutes to 20 removes about 80% of the delay behind one breakdown [MODEL T3]. The benefit comes from minutes saved early, with no new road.

### 5.4 How often vehicles break down

Delhi's own figures show breakdowns are daily events, with police reporting 79 corporation and cluster bus breakdowns a day over a year to June 2023 [S1204].

| Evidence | Figure | Caveat | Source |
|---|---|---|---|
| Delhi corporation and cluster buses | 79 breakdowns a day | July 2022 to June 2023 | [S1204] |
| Delhi commercial vehicles | about 100 breakdowns a day | undated police page | [S1210] |
| Delhi corporation buses, audit | 2.90 to 4.57 breakdowns per 10,000 km | 2015-16 to 2021-22 | [S1206] |
| Delhi cluster buses, audit | 0.01 to 0.03 per 10,000 km | same years | [S1206] |
| Bengaluru Peenya flyover, goods vehicles | 1,226 breakdowns in 19 months | search summary | [S1213] |
| Same, per km a year | about 184 | team arithmetic over 4.2 km | [S1213, S1214] |
| Mumbai BEST buses, 2023 | 6,278 breakdowns | search summary | [S1208] |

The government auditor found that a Delhi corporation bus broke down once in 12 days on average, against once in 2,300 days for a cluster bus, and that 1,770 of 3,937 corporation buses were over age in March 2023 [S1206]. Bengaluru police restricted goods vehicles on five flyovers from September 2026, citing breakdowns among other reasons [S1213]. The model assumes 100 lane-blocking stops per corridor segment a year, below the Peenya rate for goods vehicles alone [ASSUMP A11]. No count by road was found for the Delhi pilot area.

### 5.5 How long clearing takes today

Police data show about 40 minutes just to attend a broken-down bus, and the model takes 45 minutes of blocked lane as today's value [S1204] [ASSUMP A12].

| Reference | Time | Meaning | Source |
|---|---|---|---|
| Police data, bus breakdown | about 40 minutes | to attend | [S1204] |
| 2018 report quoting a traffic joint commissioner | 2 hours or more in most cases | to remove | [S1205] |
| Transport corporation operating procedure, May 2025 | 15 minutes, with 5 minute response and teams at 30 locations | a target for removal | [S1823] |
| Model value today | 45 minutes | mixed vehicles | [ASSUMP A12] |
| Model value with PRAVAH | 20 minutes | planning value | [ASSUMP A13] |
| Noida Expressway report | alerted within 5 minutes, cranes typically within 10 | a watched corridor, search summary | [S1234] |

The corporation's 15-minute target is tighter than PRAVAH's 20 minutes. That target covers its own buses, and no published measure shows how often it is met. PRAVAH's 20 minutes is an assumption for a mix of buses, trucks and cars, and it should be read as a goal to test in the pilot.

The team's worked example splits the 45 minutes into stages, and each split is an assumption to be replaced by timed logs [ASSUMP A12, A13].

| Stage of one breakdown | Today (minutes) | With PRAVAH (minutes) | Source |
|---|---|---|---|
| Someone notices | 12 | 2 | [ASSUMP A12] |
| Report is confirmed | 5 | 1 | [ASSUMP A12] |
| Help is sent | 8 | 2 | [ASSUMP A13] |
| Help travels | 12 | 8 | [ASSUMP A13] |
| Vehicle is moved | 8 | 7 | [ASSUMP A13] |
| Lane blocked in total | 45 | 20 | [ASSUMP A12, A13] |

Clearing can also fail outright. On 17 October 2026 Delhi Traffic Police posted about a loaded heavy vehicle on Ring Road: "Crane could not remove due to loaded. Likely to remove after AM" [S1800]. The post was read from a press reproduction. The lesson for design is that the camera's estimate of vehicle class has to choose the crane, because a light crane sent to a loaded truck adds its own travel time and moves nothing.

### 5.6 What each blocked minute is said to cost

The US rule of thumb is that each minute a freeway lane is blocked in peak use produces about 4 minutes of delay [S1200, S1406].

| Claim | Source of claim | Scope | Source |
|---|---|---|---|
| About 4 minutes of delay per blocked minute | FHWA fact sheet and responder training | US freeways, peak use | [S1200, S1406] |
| Range of 4 to 6 | presenter notes crediting a state transport department | US | [S1201] |
| Rule is rough and needs caveats | National Academies guide, search summary | use when volume to capacity is above 0.8 | [S1202] |
| Secondary crash likelihood up 2.8% a minute | FHWA fact sheet | US | [S1200] |

The rule is quoted to show that the direction of the model matches field experience. The model computes its own delay from its own inputs, and the two are not mixed.

### 5.7 Highways

On highways the gap is narrower, because NHAI's 2023 traffic management standard already asks for cameras every 1 km that detect stalled vehicles and for alerts to route patrols [S1225].

| Highway fact | Value | Source |
|---|---|---|
| 1033 helpline coverage | about 1.46 lakh km, 24 hours | [S1226, S1227] |
| Calls a day, all types | about 15,000 | [S1226] |
| Fleet on about 50,000 km | about 3,000 ambulances and 1,000 patrol vehicles and cranes | [S1228] |
| Camera spacing in the 2023 standard | 1 km, with stalled vehicle detection | [S1225] |
| Incident detection cameras in the standard | every 10 km, 14 incident types | [S1225] |
| Rule for new stretches, 26 November 2026 | no opening without ambulances, patrol and tow cranes linked to 1033 | [S1229] |
| Planned helpline upgrade | location tracking and automated dispatch of the nearest unit | [S1226, S1227] |

PRAVAH should plug into 1033 and not duplicate it. The remaining gaps are stretches without such equipment, dispatch and an owner call after detection, and a logged record that the lane was cleared. No Indian count of expressway breakdowns and no Indian highway help response time for breakdowns was found. The model's 1,500 breakdowns per 100 km a year and 75-minute wait today are assumptions, and the wait is the weakest input in the highway case [ASSUMP A20, A21].

### 5.8 Merges and the capacity they lose

A study of an eight-lane Delhi-Gurgaon expressway found about 8% less capacity at a merging section than on the plain road [S1011].

| Evidence on merge capacity | Finding | Setting | Source |
|---|---|---|---|
| Speed and flow curves compared | about 8% difference | one Delhi-Gurgaon expressway site | [S1011] |
| Literature review | capacity drop of 2 to 25% | highway bottlenecks | [S1012] |
| Field experiment with ramp metering | higher discharge recovered | one US merge | [S1013, S1403] |
| Same experiment | not held beyond 13 minutes | one US merge | [S1403] |

The Delhi-Gurgaon figure compares a merge section with a basic section, which is close to the queue discharge drop in the US work but is not the same quantity. No Indian figure was found that isolates the effect of two-wheelers weaving at a flyover ramp. The model takes an 8% loss and assumes turns win back 40% of it [ASSUMP A05, A06].

### 5.9 Six points to survey in North-West Delhi

Six recurring jam points in north and west Delhi are on record, and no source shows that merging causes the jam at any of them [S1005].

| Point | Evidence on record | Source |
|---|---|---|
| Mukarba Chowk | in the 62 hotspot list under roundabouts and flyovers; road-over-bridge widening from six to ten lanes approved in September 2026 | [S1004, S1008] |
| Madhuban Chowk | in the police congestion list; jammed in rain in July 2026 and during weddings in November 2026 | [S1005, S1006, S1007] |
| Britannia Chowk | in the police congestion list; a flyover corridor under study for peak delays | [S1005, S1009] |
| Peeragarhi | police-listed stretch towards the Nangloi depot; jammed in July and November 2026 | [S1005, S1006, S1007] |
| Azadpur Chowk | in the police congestion list and the work plan | [S1005, S1003] |
| Netaji Subhash Place | stretch from Madhuban Chowk jammed in rain on 28 July 2026 | [S1006] |

These are jam points to survey for merge control. Netaji Subhash Place is the weakest of the six, resting on one rain-day report. The survey at each point has to answer whether two streams compete for one road, whether demand is near capacity, whether a queue could be held safely upstream and whether a stopped vehicle or a bus stop is the real cause. A point that fails the survey gets no barrier.

A Delhi transport department study of a junction in the area counted peak approach volumes at Punjabi Bagh of 1,998 to 4,442 vehicles an hour, which brackets the model's corridor demand of 2,400 [S1224] [ASSUMP A08]. The same appendix records vendors and e-rickshaws standing at the Netaji Subhash Place junction and hindering vehicles [S1224].

### 5.10 A merge that failed in public

On 5 October 2026 the new Barapullah Phase III flyover jammed where several streams meet a narrower old section, and the police described the cause as structural [S1802, S1827].

| Statement made at the time | Speaker | Source |
|---|---|---|
| "traffic of approx 8-9 lanes is converging into 3 lanes at a single point on Old Barapulah flyover" | Delhi Police, post on X | [S1802] |
| "Traffic personnel have been deployed at the merging points to regulate vehicle movement" | Delhi Traffic Police, post on X | [S1804] |
| A three-lane stream flyover merges into a two-lane stretch | press report | [S1014] |
| The near 8 km stretch from Safdarjung Hospital to Sarai Kale Khan took over an hour | press report | [S1014] |

Both quotes were read from press reproductions of the posts. The second shows that police already regulate a merge by hand, which is the job a barrier and light pair would do. The first sets a limit, because a lane mismatch of that size is a design fault that no timing can fix, so PRAVAH should report such a site for redesign and send drivers elsewhere.

### 5.11 What turn-taking could be worth at one merge

At one merge on base inputs, modelled queueing falls from 135 to 25 vehicle-hours a day [MODEL T2].

| Measure per merge | Bear | Base | Bull | Source |
|---|---|---|---|---|
| Queueing today, vehicle-hours a day | 26 | 135 | 336 | [MODEL T2] |
| With turn-taking, vehicle-hours a day | 0 | 25 | 73 | [MODEL T2] |
| Benefit, ₹ lakh a year | 14.0 | 83.2 | 267.0 | [MODEL T2] |
| Cost, ₹ lakh a year | 7.04 | 4.74 | 3.83 | [MODEL T2] |
| Benefit-cost ratio | 2.0 | 17.5 | 69.7 | [MODEL T2] |

The closest large test of metering a merge is American. When the Twin Cities switched ramp meters off in 2000, peak freeway travel time rose 22% on the tested corridors [S1400]. That was signal control of lane-disciplined ramp traffic, with an average ramp wait of 2.3 minutes that vanished with the meters off [S1400]. Alternating barriers at a mixed-traffic merge have no field evidence at all. A Gurugram police trial of barriers and lane assignment, done by hand near Ambience Mall from 9 October 2025, produced a queue several kilometres long on its first day [S1426]. The twin and a closed-site test have to show the idea helps before it touches a road.

## §6 India has camera rules for 132 cities and Delhi has 76 police cranes, and no public source shows the two joined

The case for software rests on what is already paid for. A statement that something stops short means that no public evidence of the next step was found. It does not mean the owner could not add it.

### 6.1 The inventory

Six assets already exist, each bought for its own purpose.

| Asset | Scale on record | Owner | Where it stops, on public evidence | Source |
|---|---|---|---|---|
| Camera enforcement under Rule 167A | 132 notified cities, plus million-plus cities and highway corridors | states and city police | records offences; clears nothing | [S019] |
| Delhi intelligent traffic system | ₹1,789.52 crore, 42 corridors, approved 30 September 2026 | Delhi government | detects congestion and incidents; no tow dispatch described | [S1805] |
| Police cranes | 76 in Delhi | Delhi Traffic Police | sent by call or by officers on the ground | [S1215, S1210] |
| Map apps | police of 18 Indian cities feed closures to Google | map platforms | learn of closures from police and users | [S1412] |
| NHAI 1033 and patrols | about 1.46 lakh km of national highway | NHAI | largely call-based outside equipped stretches | [S1226, S1225] |
| Maruti Suzuki service | 6,000+ touchpoints | Maruti Suzuki and dealers | helps the driver who calls | [S1601, S1603] |

The row about maps replaces a stronger claim that was not sourced. Whether Delhi is one of the 18 cities was not stated in the text read.

### 6.2 Cameras

Rule 167A, notified as G.S.R. 575(E) on 11 August 2021, lets footage from electronic devices support challans in 132 notified cities, in million-plus cities and on high risk highway corridors [S019].

| Camera programme | Scale | What it is built to do | Source |
|---|---|---|---|
| Rule 167A enforcement | speed cameras, CCTV, number plate readers and others | evidence for offences including parking in unauthorised places | [S019] |
| Smart City command centres | 100 reported operational, over 83,000 cameras | city monitoring | [S035] |
| Maruti Suzuki traffic system, Gurugram, first phase | about 400 cameras at 23 junctions | violation detection | [S022] |
| Same programme, second phase | about 1,000 more cameras at about 70 junctions | violation detection | [S023, S1822] |
| Delhi intelligent traffic system | 1,092 adaptive signal and 1,029 enforcement locations | signals, enforcement, incident detection | [S1805] |

The Smart Cities Mission formally ended on 31 March 2025, and the urban affairs ministry has asked states to plan upkeep and keep command centres in use [S1621]. No PRAVAH plan assumes fresh mission capital. A camera count for the Delhi pilot points was not found, and the pilot would have to confirm which of the six sites has a usable view of the approach, the queue and the merge.

Delhi's approved system is the most important change to the problem statement. It includes detection of congestion and road incidents, in three phases over 24 months [S1805]. PRAVAH therefore does not claim to be the first detector in Delhi. Its job is to turn a detection into a named crane, an approved action, a map closure and a confirmed clearance. The published summary read does not describe tow dispatch, merge turns or a confirmation step, and that absence comes from reading a summary, since the tender was not seen.

### 6.3 Cranes, towing and the legal power to move a vehicle

The Motor Vehicles Act allows a police officer to have a vehicle that is causing a traffic hazard or impediment removed immediately, with the owner paying the towing cost [S1218].

| Provision or practice | What it says | Source |
|---|---|---|
| Section 127(1) | vehicle abandoned or unattended in a public place for 10 hours or more may be removed on police authority | [S1218] |
| Section 127(2) | abandoned, unattended, wrecked or partly dismantled vehicle creating a hazard or impediment may be removed at once | [S1218] |
| Section 127(3) | owner pays towing costs besides any penalty | [S1218] |
| Section 201 | penalty up to ₹500 for keeping a vehicle so as to impede free flow | [S1219] |
| Police practice | traffic inspectors use government or private cranes and hire a heavy private crane when needed | [S1211] |
| Delhi crane fleet | 76 new cranes flagged off in July 2026; 76 deployed in October 2026 | [S1215, S1216] |
| Rented cranes, January 2025 | 76 at about ₹3,000 a day each, plus 20 old owned ones | [S1217] |

A broken-down vehicle with its driver present is not abandoned, so the design relies on the obstruction offence, police traffic powers and the officer's approval, and counsel should confirm that reading. The statute texts were read from a bare-act site and may predate later amendments.

Delhi publishes towing charges by vehicle class for violations [S1220].

| Vehicle class | Towing charge | Source |
|---|---|---|
| Two-wheeler and e-rickshaw | ₹200 | [S1220] |
| Car | ₹400 | [S1220] |
| Light goods vehicle | ₹1,000 | [S1220] |
| Medium and heavy vehicle | ₹1,500 | [S1220] |
| Multi-axle trailer | ₹2,000 | [S1220] |

Marketplace listings put a JCB at ₹1,200 to ₹3,200 an hour and vendor pages put hydraulic and mobile cranes from ₹8,000 to ₹12,000 a day, and neither is a government rate [S1222, S1223]. The police crane fleet also removes illegally parked vehicles, and 1,24,906 vehicles had been towed in 2026 up to 5 October, mostly in a parking context [S1216]. A crane assigned to parking enforcement across town is not free for a stalled bus, and knowing where each crane is matters as much as how many there are.

No published average crane response time for Delhi was found after six queries. The pilot's first measurement is therefore the timestamp from first sight to lane clear.

### 6.4 Maps and closures

Google states that it already works with traffic police in 18 Indian cities to map closures and disruptions [S1412].

| Channel | Public basis | Limit | Source |
|---|---|---|---|
| Google Maps | police partnership for closures in 18 cities | Delhi's membership not confirmed in the text read | [S1412] |
| Waze closure feed | government partners send closures in a standard feed | no claim that the feed reaches Google Maps | [S1413, S1414] |
| Mappls | agreement with Bengaluru Traffic Police from April 2024 | no standing Delhi agreement found | [S1415] |
| Map user reports | community reports of disruptions | needs a driver to report | [S1607] |

Most PRAVAH events block one lane and not the whole road. The Waze closure format treats a full closure as all lanes shut and handles a partial blockage as a lane impact [S1413]. The alert must therefore say which lane and how long, or drivers will be sent away from an open road. Field data from a Florida freeway put the share of drivers who divert during incidents at 4 to 22%, and no Indian or map-app measurement was found [S1411]. The model uses 10% [ASSUMP A14].

### 6.5 Owner contact

Reaching the owner of a stopped car means a police-side lookup in the national vehicle register, since private access to that register stopped from 1 October 2026 [S1240].

| Fact | Value | Source |
|---|---|---|
| Query credentials recorded | 62 government and 338 private | [S1240] |
| Private sharing | discontinued from 1 October 2026 | [S1240] |
| Mobile numbers in the register | many owners have not updated them | [S1241] |
| Data protection basis for State processing | performance of a function under law; prevention and investigation of contraventions | [S1238, S1239] |
| Main data protection duties apply | about May 2027 | [S036, S037] |

The design keeps the lookup on police terminals. PRAVAH passes the plate to the officer and never receives the owner's name or number, and every lookup is logged with who, why and when. Because numbers are often stale, the phone call is a bonus and the crane is the default action. These are team design rules, and counsel has to confirm that a software vendor can act as a processor for the police.

### 6.6 Maruti Suzuki's service network

Maruti Suzuki reports 6,000+ service touchpoints as of July 2026 and Quick Response Teams that handle more than 9,600 breakdowns a month [S1601, S1600].

| Maruti asset | Figure | Source |
|---|---|---|
| Service touchpoints | 6,000+, in 3,000+ cities and towns | [S1601] |
| Quick Response Team vehicles | 811 across 457 cities (806 elsewhere in the same report) | [S1600] |
| Breakdowns handled by those teams | 9,600+ a month | [S1600] |
| Mobile workshops | 594 | [S1600] |
| Roadside assistance | 24 hours with towing, by app or phone | [S1603] |
| Suzuki Connect | car assistance call and tow-away alert; eCall on newest models | [S1600, S1604] |

This network answers a driver who asks. PRAVAH's proposal is to let a camera-confirmed stop reach the same teams, with consent, for a Maruti car and for any car on a corridor where the company agrees to help. None of that is agreed. Public material shows no feature by which Suzuki Connect reports a stopped car or flashing hazard lights to a third party, so the integration is a proposal [S1604].

### 6.7 Who does which step today

Rated on public material, existing systems cover pieces of the loop and none was found to cover all of it.

| System | Names the cause | Clears the road | Handles merges | Confirms the loop | Source |
|---|---|---|---|---|---|
| City traffic system vendors | part | no public evidence | no public evidence | no public evidence | [S1605, S1606] |
| Google Maps | part | no public evidence | no public evidence | part | [S1607, S1608] |
| NHAI highway systems | part | part | no public evidence | part | [S1609] |
| Tow apps | no | yes | no | no | [S1610] |
| PRAVAH, design intent | yes | yes | yes | yes | team design, not built |

The ratings are the team's reading of public pages. Vendors list stationary vehicle and incident detection, and a capable integrator could add dispatch [S1605, S1606]. The claim made here is limited to that: no public evidence of the joined loop was found.

## §7 Five whys and six outside forces point to one root: no one owns the minutes from stop to clear

### 7.1 Five whys behind one evening jam

The chain starts from the visible jam and ends at a missing owner, and its example timings are assumptions.

| Why | Observation | Because | Evidence status |
|---|---|---|---|
| 1 | An evening queue builds on a feeder road | a bus has broken down where two roads merge | illustrative example |
| 2 | Both roads stall | one lane is lost and two streams squeeze into one | queue model [MODEL T1] |
| 3 | The queue grows for many minutes | nobody acts until someone notices, about 12 minutes in the example | assumption [ASSUMP A12] |
| 4 | Help arrives late | the nearest suitable crane is not told at once | assumption; police practice runs through officers on the ground [S1211] |
| 5 | The delay repeats elsewhere | no single owner measures the minutes from stop to clear | team assessment, to be tested in interviews |

The fifth answer is a judgement. No document states that nobody owns that interval; police, a control room, a crane contractor and a map platform each own a part. The validation interviews should ask a duty officer to walk through the last breakdown with timestamps, and the answer could overturn the root cause.

### 7.2 Issue tree

The question is why a stopped vehicle or a merge holds a road for so long, and the answer splits into four stages that do not overlap.

| Branch | Sub-issue | PRAVAH response | Source |
|---|---|---|---|
| 1. Seeing | stops go unnoticed outside watched stretches | stop timer on existing cameras | [S1225, S1805] |
| 2. Diagnosing | a queue has no named cause | cause card with an evidence frame; unsure goes to the officer | team design |
| 3. Acting | the right crew is not sent, or merging is left to drivers | ranked help by vehicle class; turns at merge points | [S1800, S1804] |
| 4. Learning | nobody records why each jam began | clearance log by spot and cause | team design |

Vehicle design, road widening, new flyovers and post-crash medical care sit outside the tree. Where the cause is geometry, the tree ends in a report to the road agency.

### 7.3 PESTLE

Six dated forces shape the next three years, and each either opens or constrains the design.

| Factor | Dated fact | Effect on the design | Source |
|---|---|---|---|
| Political | Delhi cabinet approval of a ₹1,789.52 crore traffic system, 30 September 2026 | build on top of it and not beside it | [S1805] |
| Economic | Smart Cities Mission ended 31 March 2025 | sell through operating budgets, integrators and command centre operators | [S1621] |
| Social | wedding traffic kept Delhi crawling late into the night, 21 November 2026 | seasonal causes belong in the later atlas | [S1007] |
| Technological | NHAI 2023 standard already asks for stalled vehicle detection | compete on dispatch and proof of clearance, not detection | [S1225] |
| Legal | data protection rules notified 14 November 2025, main duties about May 2027 | police-side lookup, logs and deletion from day one | [S036, S037] |
| Environmental | Delhi waterlogging: 445 hotspots identified in 2025 | weather is the next cause to add | [S1021] |

### 7.4 The legal question behind the barrier

State governments and authorised bodies may restrict traffic and erect signs under sections 115 and 116 of the Motor Vehicles Act, and no provision naming an automatic merge barrier was found [S1424, S1425].

| Question | What the text says | What is open | Source |
|---|---|---|---|
| Restricting vehicle use | an authorised authority may do so for public safety or convenience | whether a barrier counts | [S1424] |
| Duration | a restriction longer than one month needs a Gazette notification | trial design and publicity | [S1424] |
| Signs | the same bodies may erect traffic signs to regulate traffic | whether a signal and arm are signs | [S1425] |
| Road owner | not covered in the sections read | role of the public works department, municipal body or NHAI | [S1424, S1425] |

This is not legal advice. Searches for ministry, road congress or Delhi police provisions on such barriers did not succeed, partly because the fetches failed. A pilot needs written permission from the competent authority, and the same turn logic can run as signals only, or as advice to a constable, if no barrier is allowed.

### 7.5 What the problem statement rules in and out

The evidence supports three claims and rejects four.

| Statement | Verdict | Reason | Source |
|---|---|---|---|
| Indian cities lose heavily to congestion | supported | travel times and the BCG estimate | [S004, S014] |
| Blockages clear slowly enough for minutes to matter | supported for Delhi buses | 40 minutes to attend | [S1204] |
| Cameras and cranes already exist in the pilot city | supported | Delhi system approval and crane fleet | [S1805, S1215] |
| Indian roads lack any stalled vehicle detection | rejected | NHAI standard and the Delhi system include it | [S1225, S1805] |
| Merging causes the jams at the six named points | rejected until surveyed | no source says so | [S1005] |
| Most Indian jams start at one bottleneck | rejected as a stated fact | the only shares are American | [S1000] |
| Software alone clears a road | rejected | a crane and a crew still have to move the vehicle | [S1800] |

What survives is narrow and testable. On a named stretch, with a camera view and a crane within reach, software can shorten the minutes between a stop and a clear lane, and can keep a record of why the road jammed. The size of the gain depends on how long clearing takes today, which nobody has published and the pilot would measure first.

## §8 Ten actors share the 45 minutes between a stopped vehicle and a clear lane

A blocked lane in an Indian city passes through many hands before it opens again. A camera may record it, a constable may see it, a control room may hear of it by phone, a crane has to travel to it, and a road agency may own the surface under it. PRAVAH is only useful if each of these parties gets something from joining the same record of the same event. The gain and fear entries are team judgement built on public evidence, and no actor named here has been interviewed [ASSUMP].

The planning figure of 45 minutes blocked today is itself an assumption for mixed vehicles, anchored on a reported 40 minutes to attend a Delhi bus breakdown [ASSUMP A12] [S1204].
A 2018 press report put removal of a broken bus at two hours or more in most cases, and a May 2025 DTC procedure sets a target of 15 minutes for removal [S1205] [S1823].
We found no published measured average for all vehicle types, so the first job of a pilot is to time it [ASSUMP].

### 8.1 What each of the ten actors holds today

The table shows that no single actor holds both the full picture of the jam and the means to clear it.

| Actor | Sees the jam today | Can clear it today | Role in the PRAVAH loop |
|---|---|---|---|
| Traffic police (officers and constables) | Partly, by phone, radio and camera wall | Yes, by sending a crane or staff | Approve or reject every proposal, override at the spot |
| Command centre operator | Yes, where cameras exist | No | Watches proposals and the clearance log |
| PWD | Late, through complaints and surveys | Only road works and repairs | Receives road fault and merge records |
| MCD | Late, through complaints | Encroachment and civic faults | Receives cattle, vending and civic records |
| NHAI and 1033 | Partly, through calls and ATMS cameras | Yes, on national highways | Receives highway stopped-car alerts |
| Tow, crane and JCB crews | No, until told | Yes | Take the nearest job by app or radio |
| Commuters | Only their own queue | No | Receive reroute alerts, report blocks |
| Stranded drivers | Yes, they are the blockage | Sometimes | Ask for help, see an arrival time |
| Maruti Suzuki | Its own customers who call | Its own customers | Dispatch partner and channel |
| Map platforms | Partly, from user and police reports | No | Publish closures to drivers |

Map platforms carry the message to drivers and clear nothing themselves, yet the reroute step depends on them.
Google states that traffic police in 18 Indian cities already work with it on closures and restrictions [S1816].
The sources for the police, highway and map rows are given in the sub-sections below.

### 8.2 Who can stop a pilot and who only benefits from it

Three parties can stop a pilot on their own: the traffic police, the camera owner and the road owner.

| Actor | Stake in faster clearance | Power to stop a pilot | How the team would work with them |
|---|---|---|---|
| Traffic police | High | High | Build with them from the first week |
| Command centre or camera owner | Medium | High | Ask for read-only video access first |
| Road owner (PWD, MCD or NHAI) | Medium | High for barriers | Written permission before any hardware |
| Tow and crane operators | High | Medium | Offer paid jobs and fair ranking |
| Commuters | High | Low | Give an alert they can act on |
| Stranded drivers | High | Low | Give help with an arrival time |
| Maruti Suzuki | Medium | Low for the city, high for its own channel | Propose it as a dispatch partner |
| Map platforms | Low | Medium for the reroute step | Apply through partner programmes |

These ratings are the team's placement and are to be tested by the Customer Validation Plan in §10 [ASSUMP].
The order of work follows from the table. Police and the camera owner come first because nothing runs without video and an approver. The road owner comes next, and only the merge barrier needs that step. Crews, commuters and stranded drivers have high stakes and little say, so the product has to give each of them something direct.

### 8.3 Traffic police: the officer who approves and the constable who stands there

Delhi Traffic Police come first because they already do each step of the loop by hand. Their emergency services page describes cranes placed at strategic locations and light cranes in each traffic circle [S1210]. Traffic inspectors use government or private cranes and hire a heavy private crane when police cranes cannot move a vehicle [S1211]. In July 2026 the Delhi Police Commissioner flagged off 76 new traffic cranes [S1215]. At the Barapullah merge in October 2026 the force posted that personnel had been deployed at the merging points to regulate vehicle movement [S1804].

The work PRAVAH proposes to take away is the noticing, the phoning and the choosing of which crane goes. The decision stays with the police. Each proposal reaches one duty officer as a card with the frame, the cause, the suggested crew and the choice to approve or reject. The officer's name and the time are stored with the answer (DESIGN).

The gain for the police is shorter queues on the roads they are judged on, and a log that shows which spot failed, how often and why. The fears are specific. A wrong tow or a wrong penalty can end in court; Chandigarh Traffic Police asked a court to cancel 69 wrongly levied challans [S814]. A stream of alerts can add work to a control room that is already busy. A barrier that causes a longer queue would be blamed on the officer who allowed it, and a Gurugram police trial of barriers and designated lanes produced a queue several kilometres long on its first day in October 2025 [S1426]. That trial used manual barriers and lane assignment, which differs from turn-taking at a merge, yet it is the memory a Delhi or Gurugram officer is likely to carry.

The constable at the merge is a separate user. A constable regulating a merge does the same alternating job that the barrier pair would do, and also sees things a camera misses. The design gives the constable a physical override that lifts both arms, and ranks that override above the agent's timing (DESIGN).

### 8.4 Command centres: screens that need a reason to act

Integrated command and control centres already hold the video. The government reports that all 100 Smart Cities have an operational centre with over 83,000 CCTV cameras among them [S035]. Under Rule 167A, electronic monitoring and enforcement is notified for 132 cities, which is a count of cities and not of working cameras [S019].

The Smart Cities Mission formally ended on 31 March 2025, and the housing ministry asked states to plan operation and maintenance, repurpose the special purpose vehicles and keep the centres in use [S1621]. A command centre therefore has two reasons to want PRAVAH. It gives the video a daily operational use, and the clearance log is something a city can show when it argues for the centre's running budget. The second reason is the team's reading and has not been confirmed by any centre [ASSUMP].

The centre's fear is a tool that works in a demonstration and stops after commissioning. A 2025 CAG report on Uttarakhand recorded smart city projects that were dropped or not working [S812]. The design answer is to read existing camera streams without changing them, to run beside the current software, and to fail quietly so that the centre loses nothing if PRAVAH stops (DESIGN).

Delhi adds an overlap that must be said openly. The Union Cabinet cleared a ₹1,789.52 crore intelligent traffic management system for Delhi on 30 September 2026, covering 42 corridors and 1,092 adaptive signal locations with detection of congestion and road incidents over 24 months [S1805].
PRAVAH is positioned as the dispatch and clearance layer on top of that detection, and never as the first detector [ASSUMP].
Delhi's AI-enabled traffic cameras are also planned to rise from 209 to about 2,500, with other cameras connected to AI tools [S1806].

### 8.5 PWD: the owner of the road shape

The Public Works Department owns much of the geometry that creates a merge. When police raised the Barapullah Phase III merge in October 2026, where streams from three directions meet a stretch that narrows to two lanes, they wrote to PWD asking for a redesign [S1014]. A Delhi traffic police survey of 233 congestion-prone spots has also been taken up as a work list for road agencies [S1002] [S1003].

PWD's gain from PRAVAH is evidence. A log of how many minutes each merge queued, on which days and under what demand, is the material a redesign case needs. PWD's fear is that a software layer will be offered as a substitute for civil work, or that a camera record will be used to assign blame for a pothole or a drain. PRAVAH states plainly that turn-taking cannot add a lane. Where demand stays far above what the narrow section can carry, the record should say that the site needs redesign (DESIGN).

PWD is also a party to any barrier. A permanent barrier on a PWD road would need the road owner's consent alongside police permission and a legal basis, and we have found no rule that names an automatic merge barrier [S1424] [S1425].

### 8.6 MCD: encroachment, cattle and civic faults

The Municipal Corporation of Delhi enters through the causes that are neither a broken vehicle nor road geometry. Delhi Police recorded 25,593 calls about stray cattle between January 2023 and February 2025 [S1010]. Police surveys and lists name encroachment, vending, parking and broken roads among the reasons for jams [S1002] [S1025]. A traffic police newsletter lists 445 identified waterlogging hotspots, 57 of them recurrent [S1021].

A tow truck handles none of these. PRAVAH would record them with a place and a time and pass them to the body that can act. Which agency owns each cause varies by road and is not established here, so the pilot should agree a routing table with the city before the first alert is sent (DESIGN).

MCD's gain is a located, timed list in place of a complaint without a photograph. Its fear is a public ranking of failures. We propose that the cause record goes to the agency first and that any public view shows only aggregated counts with identities removed (DESIGN).

### 8.7 NHAI and 1033: help that starts with a call, beside a camera standard that already exists

On national highways the structure differs. The 1033 helpline covers 1.46 lakh km and receives about 15,000 calls a day of all types [S1226].
NHAI reports about 3,000 ambulances and 1,000 patrol vehicles and cranes over about 50,000 km [S1228].
Ambulances carry a 10 minute response rule within a 10 km reach, and that rule is for ambulances, not for breakdown cranes [S1228].
In November 2026 NHAI said no new highway stretch would open without ambulances, patrol vehicles and tow cranes linked to 1033 [S1229].

Indian highway standards already include stopped-vehicle detection. NHAI's 2023 ATMS specification calls for monitoring cameras every 1 km with automated detection of accidents and stalled vehicles, video incident detection every 10 km and a control centre every 100 km [S1225].
NHAI has also announced a planned 1033 upgrade with AI, location tracking and automated dispatch of the nearest ambulance, crane or patrol [S1226] [S1227].

PRAVAH's place on highways is therefore narrow. It can help on stretches without ATMS, connect a detection to a dispatch and an owner call, and keep a record that the lane or shoulder was cleared. It must plug into 1033 and must not run a parallel helpline (DESIGN). NHAI's gain is a closed record per event. Its fear is a second system giving a second set of instructions to the same patrol.

### 8.8 Tow, crane and JCB crews: paid by the job and short of the next one

Crews are the hands of the loop. Delhi publishes towing charges for violations of ₹200 for a two-wheeler, ₹400 for a car, ₹1,000 for a light goods vehicle, ₹1,500 for a medium or heavy vehicle and ₹2,000 for a multi-axle trailer [S1220].
A January 2025 report put rented police cranes at about ₹3,000 a day each [S1217].
Marketplace listings put a JCB at ₹1,200 to ₹3,200 an hour, which is an indicative asking range and not a government rate [S1222].

A crew's gain is a nearer job, a clear location with a frame showing the vehicle, and a record of the trip. The weight class matters. On 17 October 2026 a Delhi Traffic Police alert said a crane could not remove a loaded heavy vehicle on Ring Road [S1800]. Sending a light crane to a loaded truck wastes the trip for the crew and the minutes for the road.

The crew's fears are unpaid trips, a ranking that always favours one operator, and a fee taken out of each job. The market model assumes a PRAVAH charge of ₹100 on a routed tow or JCB job [ASSUMP A56].
No operator has agreed to that figure, and the Customer Validation Plan tests it [ASSUMP].
Who pays when a breakdown is not a violation is also open. Under section 127 of the Motor Vehicles Act the owner bears towing costs where police authorise removal [S1218].
A broken-down vehicle with its driver present is not abandoned, so the legal route may differ and needs counsel [ASSUMP].

### 8.9 Commuters: no say and the largest total loss

The commuter bears most of the delay and controls nothing. The base case of the pilot model returns 15.5 lakh person-hours a year across 26 sites [MODEL T4].
The model counts 1.6 persons per vehicle in mixed traffic [ASSUMP A15].
The commuter's gain is a shorter queue and, for some, an early alert that lets them take another road. The planning model assumes 10 percent of arriving traffic reroutes on a map alert, with a range from zero to 20 percent [ASSUMP A14].
A Florida study measured 4 to 22 percent diversion during freeway incidents from detector data, and no Indian figure was found [LIT S1411].

The commuter's fears are false alerts, a detour into a worse road and being watched. The design posts an alert only after an officer approves it and lifts it when the camera sees flow return (DESIGN). PRAVAH does not track the commuter's phone. A commuter with no app still benefits, because the lane clears for every vehicle on it, and a 2010 car is treated like a 2026 car.

### 8.10 Stranded drivers: the person who is also the obstruction

The stranded driver is the actor most easily treated only as a problem. A bus driver, a truck driver or a family in a car with hazard lights on wants someone to arrive. Maruti's own roadside help is requested through its app or a toll-free number, and 1033 starts with a call [S1243] [S1226]. A driver who does not know the number or has no signal waits longer.

PRAVAH's offer to the driver is a call or message, help sent with an arrival time, and an app with three actions: call a mechanic, call a tow, report a block (DESIGN). The fears are a challan for breaking down, a tow fee set without warning, and a stranger reaching them through a number plate. The design treats a breakdown as a call for help and not as an offence, and keeps any plate lookup on the police side (DESIGN). MoRTH has noted that many owners and licence holders have not updated mobile numbers, so a call will sometimes fail and the crew must be sent without waiting for it [S1241].

### 8.11 Maruti Suzuki: a dispatch partner with a small revenue line

Maruti already runs a private version of the help layer. Its Quick Response Teams handle more than 9,600 breakdowns a month with 811 vehicles across 457 cities, according to one page of its FY26 annual report; another page gives 806 vehicles [S1600].
It reported its 6,000th service touchpoint in July 2026 [S1601].
Suzuki Connect offers an assistance call, an airbag alert to emergency contacts and a tow-away alert, and no public feature was found that reports a stopped car to a third party [S1600] [S1604].
Any stopped-car feed from Suzuki Connect is a proposal that would need the owner's consent and Maruti's agreement [ASSUMP].

Maruti also funds road cameras, with 400 cameras at 23 Gurugram junctions and 1,000 more planned under its social responsibility programme [S1822].

The revenue available from Maruti assists is small. Annualised, 9,600 a month is about 1.15 lakh cases, and the market model gives the Maruti layer a total addressable value of ₹1.7 crore a year [MODEL T7].
The right pitch is Maruti as dispatch partner and channel. Its gain is faster help for its own customers and a public good attached to its name. Its fears are liability for a failed or wrong dispatch, criticism if its network is seen to receive city money, and handling data about drivers of other brands. Dispatch should rank every empanelled operator by road time and capability under a published rule, and the city should decide who is empanelled (DESIGN).

### 8.12 Map platforms: the channel to drivers who have no PRAVAH app

Maps are how many drivers learn of a closure early. Google says it already partners with traffic police authorities in 18 cities to map closures, disruptions and restrictions [S1412].
Waze takes a closure feed from government partners [S1413] [S1414].
Waze's help pages say partner data should also appear on Google Maps, while the feed documentation does not itself promise it [S1814] [S1413].
Mappls signed an agreement with Bengaluru Traffic Police in April 2024 for verified closure and incident data [S1415].
We found no standing public agreement for Delhi with either platform [ASSUMP].

A platform's gain is verified, timed closure data from an authority. Its fear is stale or false closures that send drivers into side streets and cost it trust. PRAVAH must lift every alert when flow returns and must expire alerts that nobody confirms (DESIGN). The city or police would be the applicant to any partner programme, and PRAVAH has not applied to one.

### 8.13 Where the incentives collide

Five collisions between actors can stop a pilot, and each needs a rule agreed before launch.

| Collision | Between | Rule proposed (DESIGN) |
|---|---|---|
| Faster tow against fair choice of operator | Police and operators | Published ranking by road time and capability, logged |
| Camera record against agency blame | Police, PWD, MCD | Cause record goes to the owning agency before any public view |
| Plate lookup against privacy | Police, driver, vendor | Lookup only on the police side under police login |
| Reroute alert against residential streets | Maps, commuters, residents | Officer picks the detour and lifts it when flow returns |
| Barrier order against driver freedom | Police and commuters | Barriers act only in a jam and lift on any fault |

## §9 One 45 minute breakdown shows what changes for five people

The same event is followed here for each person who touches it. A bus stops in a lane near Madhuban Chowk, which appears in the Delhi Traffic Police list of congestion areas, in the evening peak [S1005]. The bus, the times and the people are a worked example and did not happen [ASSUMP].

### 9.1 The event on one clock

The worked example takes the blocked time from 45 minutes to 20, mostly by shortening the noticing and the sending.

| Stage | Today (min) | With PRAVAH (min) | What changes |
|---|---|---|---|
| Notice | 12 | 2 | The camera raises the stop; nobody has to phone |
| Confirm | 5 | 1 | The officer sees the frame on one card |
| Send help | 8 | 2 | The nearest suitable crew is ranked and shown |
| Travel | 12 | 8 | A nearer crew, chosen by road time |
| Clear | 8 | 7 | The right vehicle class arrives first time |
| Lane blocked in total | 45 | 20 | Sum of the five stages |

The totals are the model inputs, and the split into stages is a team assumption that no one has timed on a road [ASSUMP A12] [ASSUMP A13].
The travel stage is the least certain, because a nearer free crew may not exist at that hour.
The detection rule in §13 flags a vehicle still for 2 minutes, which matches the notice time used here; a longer wait would add to the blocked time minute for minute [ASSUMP].
The 21 minute case stays inside the tested range of 15 to 30 minutes, and the pilot should settle which rule and which budget hold [ASSUMP A13].

On the model's corridor, with 2,400 vehicles an hour arriving and 1,500 able to pass the block, 45 minutes leaves about 675 vehicles queued and 443 vehicle-hours of delay [MODEL T3].
Clearing in 20 minutes gives 88 vehicle-hours, and adding a map alert gives 57 [MODEL T3].
The queue is gone about 80 minutes after the stop today and about 35 minutes after it with PRAVAH [MODEL T3].

### 9.2 The control room officer

Today the officer learns of the bus from a call, a radio message or a glance at one screen among many. The officer then has to find out what is stopped, where, how heavy it is and which crane is free. Each question is a separate conversation.

With PRAVAH the officer receives one card. It shows the frame, the stop timer, the queue length, the proposed cause, the vehicle class and the suggested crew with its distance. The officer approves, edits or rejects it. If the system is unsure of the cause, the card says so and asks the officer to look (DESIGN). The officer's day does not get shorter. The gain is that the first minutes go into deciding. The cost is a new queue of cards, and if too many are wrong the officer will stop reading them.

### 9.3 The commuter

Today the commuter reaches the back of the queue and cannot see its head. The map may still show the road as clear; Delhi Police said in October 2026 that a map was showing green over a jammed Barapullah merge [S1802].

With PRAVAH a commuter still some distance back may see a closure or slow-down mark placed on approval and take another road. A commuter already in the queue gains only from the earlier clearance. The model counts both effects, and the map part is the smaller one. Of the pilot benefit, ₹1.54 crore a year comes from map alerts against ₹17.85 crore from faster clearing [MODEL T4].

### 9.4 The stranded bus or car driver

Today the driver phones a depot, a mechanic or a helpline, explains the location from memory and waits without a time. Under the DTC procedure of May 2025 a broken bus should get a response within 5 minutes and removal within 15, though we found no published record of how often that is met [S1823].

With PRAVAH the driver is contacted or presses one button, and sees the crew assigned and an arrival time. For a private car on a highway, the model compares a 75 minute wait today with 35 minutes with PRAVAH, and both are assumptions with no Indian source [ASSUMP A21] [ASSUMP A22].
The driver may not want to be called. The design lets a driver decline help in the app, while the police keep their power to remove a hazard (DESIGN).

### 9.5 The tow or crane crew

Today the crew waits until radioed, learns little about the vehicle and may find a load it cannot lift. With PRAVAH the crew receives the nearest paid job for its vehicle class, with the location and one frame. The crew can decline, and a declined job moves to the next crew with the reason logged (DESIGN). The gain is fewer wasted trips. The loss is some freedom to pick work informally, and an app charge if one is agreed.

### 9.6 The constable at a merge

The fifth person appears only at a merge. Today a constable stands where two roads become one and stops each in turn by hand, as police staff did at the Barapullah merge [S1804]. With the barrier pair the constable watches, checks that no rider is caught near an arm, and overrides when an ambulance or a procession needs the road. During the pilot a constable stays at the site whenever the arms are live, so the system never runs unattended in its first months (DESIGN).

### 9.7 Before and after, side by side

Each of the five people trades one kind of effort for another and takes on something new.

| Person | Today | With PRAVAH | New duty or cost |
|---|---|---|---|
| Control room officer | Phone calls and radio | One ranked fix to approve | Answer cards within a time limit |
| Commuter | Stuck, no idea why | Rerouted before the jam, or a shorter wait | Trust and check an alert |
| Stranded driver | Calls and waits without a time | Help sent, arrival time shown | May be contacted by police |
| Tow or JCB crew | Idle, or far away | Nearest paid job for its class | App charge if agreed |
| Merge constable | Stops traffic by hand | Watches and overrides barriers | Learn the override and fault states |

The before and after rows describe the intended design and have not been observed [ASSUMP].

### 9.8 Who could be worse off

A working PRAVAH leaves some people worse off. A vendor or an e-rickshaw stand at a junction mouth may be reported more often; Delhi issued 2,30,617 e-rickshaw challans between 1 January and 15 June 2025, with parking the top offence [S1022].
A driver who left a car in a narrow lane for a short errand may be towed sooner. Residents of a side road may receive diverted traffic. The road held at a barrier waits while the other moves, and some drivers will feel that wait even when the total is shorter. A tow operator far from the corridor may lose jobs to a nearer one.

| Group | Possible loss | Safeguard proposed (DESIGN) |
|---|---|---|
| Vendors and e-rickshaw drivers | More frequent action | Record goes to the civic body, no automatic penalty |
| Short-stay parkers | Faster towing | Stillness rule and officer approval |
| Side-road residents | Diverted traffic | Officer chooses detours and lifts them |
| Held road at a merge | Visible waiting | Capped red time and a visible countdown |
| Distant tow operators | Fewer jobs | Published ranking rule and a decline log |

## §10 A plan to hear 66 people from 2 to 8 December, none of whom has been asked yet

**Status: PLANNED, NOT YET RUN.** No interview, survey, pilot result, letter of intent or willingness-to-pay figure exists for PRAVAH as of 27 November 2026. Every pass line below is a TARGET fixed in advance, and the result column is empty. The plan matches the one printed on the deck appendix, so a juror can check one against the other.

### 10.1 Public evidence shows the problem and cannot show acceptance

Three public statements show that the problem is real, and none shows that anyone would use this answer.

| Public statement | What it supports | What it cannot show | Source |
|---|---|---|---|
| A crane could not remove a loaded heavy vehicle on Ring Road, 17 October 2026 | Crew and vehicle class matter | That an officer would approve a ranked crew | [S1800] |
| About 8 to 9 lanes converge into 3 on the Old Barapulah flyover, in Delhi Police words | A merge can choke a corridor | That turn-taking would help at that spot | [S1802] |
| Personnel deployed at merging points to regulate movement | Police already control merges by hand | That police would accept a barrier | [S1804] |

The quotes were read from press reproductions of the police posts, and the original posts should be checked before any further external use [S1800] [S1802] [S1804].

### 10.2 Five groups, 66 people and one pass line each

The five groups add to 66 people, and each has one pass line written before any conversation.

| Role | Planned (count) | What is tested | Pass if (TARGET) | Result |
|---|---|---|---|---|
| Traffic police | 5 | Would approve a ranked fix in one tap | 4 of 5 say yes | Not run |
| Control room staff | 3 | An approval queue fits a shift | 3 of 3 would use it | Not run |
| Tow and JCB crews | 8 | Would take jobs from an app at ₹100 a job | 5 of 8 say yes | Not run |
| Commuters | 30 | Would trust a map alert from the city | 20 of 30 say yes | Not run |
| Car owners | 20 | Would accept a police call after a breakdown | 15 of 20 agree | Not run |

The ₹100 job charge is a team assumption used to test a price, and no crew has seen it [ASSUMP A56].
The counts are small by design. Five officers and three control room staff can show that a design is clearly wrong; they cannot estimate how common a view is across India. Thirty commuters and twenty car owners give a first reading that a larger survey would need to confirm.

### 10.3 What each script asks first

Each conversation opens with the respondent's last real experience before the proposal is described, so the answer is tied to something that happened.

| Role | Opening prompt about the past | Proposal shown | Follow-up prompt |
|---|---|---|---|
| Traffic police | Describe the last stopped vehicle that caused a long queue, and who moved it | A mock approval card, labelled as mock | Say what would make you reject the card |
| Control room staff | Walk through one incident from the last shift | A mock queue of cards | State how long each card would take in a peak hour |
| Tow and JCB crews | Describe the last job you could not complete | A mock job offer with class and distance | Name what you earn and lose on a typical job |
| Commuters | Describe the last jam where you did not know the cause | A mock closure mark on a map | Say when you would ignore it |
| Car owners | Describe the last time your car stopped on a road | A mock police call after a stop | Say what would make the call unwelcome |

Three further topics go to police and control room staff only, because they decide the design: how long a vehicle should stand still before it is called stalled, the longest red time a held road should face at a merge, and how many wrong cards a shift can tolerate. Their answers replace the current TARGET values where they differ (DESIGN).

### 10.4 Seven days of fieldwork

The week front-loads police and control room conversations because their answers can change the other scripts.

| Date (2026) | Activity | Interviews planned (count) | Output |
|---|---|---|---|
| 2 December | Fix consent text and scripts, trial each once | 0 | Final scripts |
| 3 December | Traffic police and control room staff | 4 | Notes |
| 4 December | Remaining police and control staff, first crews | 7 | Notes |
| 5 December | Remaining tow and JCB crews, first commuters | 10 | Tallies |
| 6 December | Commuters | 20 | Tallies |
| 7 December | Remaining commuters and car owners | 25 | Tallies |
| 8 December | Close counts, score pass lines, write findings | 0 | Results record |

The daily counts add to 66 [ASSUMP].
The window overlaps the Round 2 build from 2 to 12 December, and with a solo team the interview count is the item most likely to slip [ASSUMP].
No access to police, control rooms or tow operators has been arranged. Possible routes are an institutional letter, a visit to a tow stand and campus and neighbourhood networks, and none is assumed to succeed.
If a role cannot be reached by 8 December, the record will show the shortfall as a count and mark the role as not tested.

### 10.5 Consent and the record of each answer

Each answer is stored as a coded row with no name, phone number or vehicle number.

| Field | Content | Rule |
|---|---|---|
| Respondent code | Role prefix and sequence number | No name stored with answers |
| Date and mode | Day, in person or call | Mode noted for bias review |
| Consent | Yes or no, with text version | No consent means no interview |
| Past event | Short summary in the interviewer's words | No quotation marks without a recording |
| Test answer | Yes, no or conditional, with condition | Conditional counts as no |
| Refusal reason | Short note | Kept even if the person stops early |

The DPDP Rules require a clear consent notice with a stated purpose, and most duties apply from about May 2027 [S036].
The team will follow that standard now. No face images, number plates or video of respondents are collected, and any audio is recorded only with consent and deleted after the notes are checked (DESIGN).

### 10.6 What a failed pass line changes

Each failed line triggers a named change, so a poor result narrows the product.

| Failed test | Likely meaning | Change |
|---|---|---|
| Police below 4 of 5 | The card is not enough to act on | Redesign the card with officers before any dispatch work |
| Control staff below 3 of 3 | Approval does not fit a shift | Raise thresholds, merge cards, or keep only the log |
| Crews below 5 of 8 | The app or the charge is unwelcome | Drop the per-job charge and dispatch by radio |
| Commuters below 20 of 30 | City alerts are not trusted | Remove the reroute benefit from the headline case |
| Car owners below 15 of 20 | Plate-based contact is unwelcome | Contact only drivers who ask through the app |

A police failure would be the most serious, because every action in the loop needs an officer. A commuter failure would be survivable, since the model's tested range already includes a reroute share of zero [ASSUMP A14].

### 10.7 Biases that could flatter the answers

Five biases could make the results look better than they are, and each has a stated control.

| Bias | How it could mislead | Control |
|---|---|---|
| Politeness | People agree to please a student interviewer | Ask about past events first, count only a firm yes |
| Convenience sampling | Only easy-to-reach people answer | Record how each person was found |
| Stated against real behaviour | Saying yes costs nothing | Treat results as interest, not adoption |
| Language | Meaning lost in translation | Interview in the respondent's language and note it |
| Single interviewer | One framing shapes answers | Fixed script, every deviation recorded |

A passing result justifies a shadow-mode pilot and no more. The pilot then measures real behaviour, such as the share of cards approved, the share of crews that accept a job and the minutes from stop to clear. Nothing from this plan will appear on a slide as a finding until it has been run and counted.

## §11 Five steps from the theory of constraints turn a jam into 1 spot to clear

A jam is a queue behind a constraint. The road upstream can deliver more vehicles than one spot can pass, so vehicles stack up behind that spot and nowhere else. Eliyahu Goldratt's theory of constraints, written for factories, gives five steps for a system limited in this way, and PRAVAH borrows them as a design frame. The mapping to traffic is the team's reasoned extrapolation and has not been tested as a traffic method [ASSUMP].

### 11.1 The five steps and their road equivalents

Each of the five steps maps to one PRAVAH action, and four of the five act on a single spot.

| Constraint step | Factory meaning | Road meaning in PRAVAH | Part that does it |
|---|---|---|---|
| Identify the constraint | Find the slowest station | Find the merge or the blockage and name its cause | Camera, stop timer, cause finder |
| Exploit it | Waste none of its capacity | Let the two roads at a merge go in turns | Barrier and light pair |
| Subordinate the rest | Pace everything else to it | Reroute traffic upstream of a block | Map alert |
| Lift the limit | Add capacity at the station | Tow or clear what blocks the lane | Tow, crane and JCB dispatch |
| Repeat | Look for the next constraint | Log every cleared jam and study the pattern | Clearance log and cause atlas |

The fourth step carries the textbook name of raising the constraint's capacity. On a road the cheapest way to raise capacity at a blocked lane is to give the lane back, and the costliest is to build, which PRAVAH leaves to PWD and the highway authority (DESIGN).

### 11.2 Why one spot, and why minutes

The queue model shows that delay behind a blockage grows much faster than the length of the blockage. The model takes 2,400 vehicles an hour arriving on a two-lane corridor that carries 3,600 when clear and 1,500 with one lane blocked [ASSUMP A08] [ASSUMP A09] [ASSUMP A10].
While the lane is blocked the queue grows by 900 vehicles an hour, or 15 a minute; after it opens the queue drains at 1,200 an hour [MODEL T3].
Total delay is then the area of a triangle whose height and base both grow with the blocked time, so it rises with the square of that time.

The table shows that cutting the blocked time from 45 to 20 minutes cuts vehicle-hours of delay by about four fifths.

| Case | Lane blocked (min) | Queue at its worst (vehicles) | Delay (vehicle-hours) | Queue gone after (min) |
|---|---|---|---|---|
| Today | 45 | about 650 to 675 | 443 | about 80 |
| Cleared faster | 20 | about 300 | 88 | about 35 |
| Cleared faster plus map alert | 20 | below 300 | 57 | not separately reported |

The 443, 88 and 57 vehicle-hour figures come from the minute-by-minute simulation, and the drain times are read from its five-minute trace [MODEL T3].
Twenty squared over forty-five squared is close to 0.2, which is why the deck states an 80 percent cut [MODEL T3].

The same arithmetic explains the choice to put minutes before everything else. A traffic incident management guide from the US Federal Highway Administration gives a rule of thumb of about 4 minutes of delay for each minute a freeway lane is blocked in peak use [LIT S1406].
A National Academies guide calls the rule rough and asks for it to be used with caveats [S1202].
It also puts the rise in secondary crash likelihood at 2.8 percent for each minute an incident remains a hazard [LIT S1200].
Both are US freeway figures. The PRAVAH model computes its own delay from stated inputs and does not borrow the factor of four.

### 11.3 Where signal retiming sits

The theory also explains what PRAVAH does not try to do first. Improving a station that is not the constraint adds nothing to the output of the line. The FHWA chart of congestion sources gives bottlenecks 40 percent, incidents 25 percent and poor signal timing 5 percent [S1000].
These are US national shares of an older estimate, and FHWA says national figures need not hold on a given corridor [S1000].
Bottlenecks and incidents together are 65 percent on that chart, and they are the two PRAVAH acts on [S1000].
No equivalent Indian delay split was found. A 2024 press report of Bengaluru police data put breakdowns first among logged road incidents at 71 percent of more than 2,462, which counts incidents and not hours of delay, and the article was read only as a search extract [S1017].
Adaptive signals still help at junctions, and PRAVAH is meant to sit beside them.

### 11.4 What the frame does not give

The theory of constraints assumes one binding constraint at a time. A city grid can have several, and clearing one can move the queue to the next. A merge where demand stays far above capacity will queue whatever order the roads go in. The frame gives a sequence of questions and gives no proof of benefit, so each step is tested separately: the cause finder against labelled clips, the turns in a traffic simulator, the alert against reroute counts and the tow against timed events (TARGET).

## §12 The loop runs in 5 steps: see, find, propose, approve, confirm

The product is one loop that a duty officer can run. A camera sees a queue growing or a vehicle that has stopped. Software names the cause within a minute of the rule firing. It proposes a fix. An officer approves it with one tap. The same camera confirms that traffic is moving again, and the cleared jam is written to a log [ASSUMP].

### 12.1 The five steps at a glance

The table shows that a person is named at one step only, the approval, and that no action leaves the system before it.

| Step | Who or what | What happens | Record kept | Round 2 TARGET |
|---|---|---|---|---|
| 1 See | City camera | A queue grows or a vehicle stops | Frame and time | Stalled vehicle found in 2 min |
| 2 Find | No person | Names the cause or says it is unsure | Cause and confidence | Cause named in under a minute |
| 3 Propose | No person | Barrier turns, nearest tow, map alert | Proposal and ranking | Nearest crew in 95 of 100 cases |
| 4 Approve | Duty officer | One tap, edit or reject | Name and time | Frame to alert under 200 ms before the tap |
| 5 Confirm | Same camera | Traffic moving again | Clear time | Queue length within 15 m |

The targets are acceptance thresholds set by the team for the prototype and are not measured results (TARGET).

### 12.2 See: what the camera has to notice

Two events start the loop. The first is a queue that keeps growing at a place where two roads become one. The second is a single vehicle that has not moved while others pass it or stack behind it. A vehicle waiting at a red light is also still, so stillness alone is not enough; the rule requires that the vehicle stays still while the traffic around it moves or piles up behind it (DESIGN).

The detector finds vehicles by class, a tracker follows each box from frame to frame, a timer counts how long a box has stayed in place, and a queue meter estimates how far back the slow vehicles reach. The IISc UVH-26 dataset gives 26,646 Bengaluru camera images with Indian vehicle classes, and the best published model on it, RT-DETR-X, scores 0.67 mAP50:95 on the shared classes [LIT S809].
PRAVAH plans the smaller RT-DETRv2-S for a laptop, so its score will differ and must be measured (TARGET).

On stalled vehicles, the strongest result read was the winner of the 2021 AI City anomaly track, with an F1 of 0.95 for stalls and crashes in US highway video [LIT S1416] [LIT S1417].
Indian mixed traffic is harder, and the figure must not be quoted as PRAVAH's accuracy. On queue length no verified camera accuracy figure was found, so the 15 m figure is a target only and has to be measured against hand-labelled clips (TARGET).

The camera does the seeing for every vehicle alike. A car from 2010 and a car from 2026 are the same kind of box on the screen, and neither needs a fitted device.

### 12.3 Find: naming one of four causes

The cause finder sorts an event into one of four causes, each with its own fix and owner.

| Cause | Camera evidence | Fix proposed | Owner |
|---|---|---|---|
| Merge choke | Queues on both approaches, narrow exit, no stopped vehicle | Barrier turns | Traffic police |
| Breakdown | One vehicle still in a moving lane, often hazards on or a person beside it | Nearest crane or tow | Tow operator |
| Parked in a lane | Vehicle still in a narrow lane with no driver visible | Tow sent, owner told | Police, through VAHAN |
| Roadwork or road closed | Barricades, machines or damaged surface; police or PWD report | Maps reroute drivers | PWD and map platforms |

The camera evidence column is a design hypothesis about what separates the causes, and the prototype has to show which of these cues can be read reliably (TARGET). The camera cannot always separate a breakdown from a parked car, because a driver may be inside and unseen. When the evidence does not separate them the card says unsure and the officer looks (DESIGN).

Causes outside these four, such as waterlogging, cattle or a procession, are shown to the officer as other and logged with a free label, and §19 sets out how they grow into the atlas.

### 12.4 Propose: one card, ranked

A proposal is one card per event. It carries the frame, the cause, the stop time, the queue length, the fix and, for a tow, the crew with its distance and vehicle class. Cards are ordered by how fast the queue is growing, so the worst event sits first (DESIGN). A card that nobody answers expires and is logged as unanswered, because acting on a stale picture is worse than raising a fresh card (DESIGN).

Help is ranked by road travel time over the street map, using the OSRM routing engine on OpenStreetMap data, and by whether the vehicle can lift the load. A loaded truck can defeat the crane sent to it, as a Delhi police alert recorded in October 2026 [S1800]. Weight class is therefore an input to ranking, read from the camera and corrected by the officer (DESIGN).

### 12.5 Approve: the human step

Nothing moves until an officer approves. The officer can approve, change the fix or reject it. A rejection is stored with a reason, and rejections are the first source of training examples for the cause finder (DESIGN). A merge session needs one approval to start and one override to end, not an approval for every turn, since the turns run on a fixed rule once the officer has allowed them (DESIGN).

Approval does not by itself settle liability. The Motor Vehicles Act sections that were read do not say who answers if an approved action causes harm [S1809] [S1810].
The pilot agreement has to assign liability and require insurance before any barrier is installed (DESIGN).

### 12.6 Confirm: closing the event

The camera that raised the event closes it. The event is cleared when the stopped vehicle is gone and the queue is back below the trigger length for a short hold period, which stops a single moving frame from closing a case (DESIGN). If the camera does not see flow return, the card reopens and the officer is told. A closed event stores the cause, the approver, the minutes from first sight to clear and the helper used. Map alerts are lifted at the same moment.

The log is the part that lasts after the jam. Every cleared jam adds one row saying where, why and for how long, and those rows are what the city learns from. The loop on the deck states this as a feed from every confirmed clearance into the next day's jam map.

## §13 The officer rules fit on 1 card of 6 lines

Rules have to be short enough for an officer to check a proposal against them. The deck shows six rules, all marked TARGET because none has been tried on a road. This section states each rule, the reason for the number and what happens at its edges.

### 13.1 The six rules

The table shows that every rule has a trigger, a number and a way back to normal.

| Rule | Value (TARGET) | Why this value | Way back to normal |
|---|---|---|---|
| Jam | Queue over 150 m for 3 minutes | Long and steady enough to rule out one signal cycle | Queue below 150 m |
| Stalled vehicle | Still for 2 minutes in a moving lane | Keeps notice inside the planned blocked time | Vehicle moves |
| Barrier turns | 30 to 60 seconds a side, only in a jam | Long enough to clear a platoon, short enough to bear | Both arms up when traffic eases |
| Barrier lowers | Only when the camera sees a clear gap | Protects riders and a vehicle astride the line | Arm stays up while the zone is occupied |
| Tow sent | Nearest free crew within 5 km | Keeps travel time short | Widen the radius if none is free |
| Map alert | Posted on approval, lifted on flow | No alert without a person behind it | Lift on confirmed flow or expiry |

The reasons are team judgement. No Indian study was found that fixes any of these numbers, so the pilot should treat them as starting values [ASSUMP].

### 13.2 The jam rule

The 150 m length and the 3 minute duration are the team's judgement. The duration is meant to span more than one signal cycle, and neither value has been checked against a Delhi junction [ASSUMP]. A queue that forms behind a red light and clears on green should never raise a card. The rule is applied only at sites marked as merges or chosen corridor segments, so a long queue at an ordinary signal does not trigger turn-taking (DESIGN). At the edges, a queue that hovers around 150 m can open and close cards repeatedly. A hold time after closing, set in the test plan, prevents this (TARGET).

### 13.3 The stalled vehicle rule

A vehicle still for 2 minutes in a moving lane is treated as stalled, which matches the 2 minute notice in the worked example (TARGET). The shorter wait can raise false alerts from brief stops, and only recorded video can show how often. Moving blocked time with PRAVAH across 15 to 30 minutes moves the pilot ratio between 24.6 and 30.3 [MODEL T6].

The highway rule is longer, 5 minutes with hazard lights on, because a car on a shoulder is a weaker blockage and drivers stop there for ordinary reasons (TARGET).

### 13.4 Barrier turn rules

Turns of 30 to 60 seconds a side apply only during a jam. The agent chooses the length inside that band from the queues on both roads. The lower end avoids wasting time on changeovers, and the upper end caps the wait a driver sees. Outside a jam both arms stay up and the lights show nothing that stops anyone (DESIGN). A held queue that reaches a marked limit upstream, such as the previous junction, ends the red early whatever the timer says, because spillback to another junction is worse than a poor turn (DESIGN).

### 13.5 Tow and alert rules

The nearest free crew within 5 km gets the job. Where none is free, the radius widens and the card says the estimate has grown. Where the vehicle needs a heavier crane than any nearby crew holds, the card says so, and the lane is coned off and a map alert posted while a heavier unit travels (DESIGN). The map alert goes out only on approval and is lifted on confirmed flow. An alert that nobody confirms or renews expires, so a stale closure does not sit on a map overnight (DESIGN).

### 13.6 Who may change a rule

A rule change is a policy act. Thresholds should be editable only by a named senior officer, every change should be logged with the old value and a reason, and the pilot report should list the values in force during each measured period (DESIGN). Without this, a good week could be produced by loosening a rule, and nobody could tell afterwards.

## §14 Merge control lets 2 roads take turns, with the barrier cost shown openly

At a flyover ramp or a point where two roads become one, drivers from both sides push into the same gap. Near capacity the pushing itself loses road space: vehicles nose in at angles, stop, and block each other. PRAVAH proposes that, only while a queue is growing, the two roads go in turns, each held by an automatic barrier arm and a red and green light, like a toll gate. Road 1 moves while road 2 waits, then they swap. When traffic eases both arms stay up. This is the only part of PRAVAH that needs new hardware, and it is the least proven part.

### 14.1 The four phases

The table shows the cycle that runs only after an officer has approved a merge session.

| Phase | Road 1 | Road 2 | Length (TARGET) | Ends when |
|---|---|---|---|---|
| 1 Road 1 goes | Arm up, green | Arm down, red | 30 to 60 s | Timer or upstream limit |
| 2 Road 2 goes | Arm down, red | Arm up, green | 30 to 60 s | Timer or upstream limit |
| 3 Repeat | Alternates | Alternates | While queues build | Queue falls |
| 4 Both open | Arm up | Arm up | Until the next jam | A new jam is confirmed |

Each change from green to red passes through amber, and the arm moves only after the red has shown and the zone check has passed (DESIGN).

### 14.2 What the evidence supports and what it does not

The nearest large evidence is ramp metering. In 2000 the Minneapolis and Saint Paul area switched its freeway ramp meters off for a trial, and peak freeway travel time rose 22 percent, freeway throughput fell 14 percent and peak crashes rose 26 percent [LIT S1400].
Waits at ramps averaged 2.3 minutes with meters on, and fuel use was higher with meters by 5.5 million gallons a year [LIT S1400].
The programme was changed afterwards, with slightly lower benefits and higher public approval, which is a warning that long held waits cost public support [S1401].
At a single merge, field work found metering could restore higher discharge flow, though one experiment did not hold it beyond 13 minutes [LIT S1403].

All of that is lane-disciplined US freeway traffic with one vehicle released per green. An alternating barrier at an Indian mixed-traffic merge is a different control and has no field evidence [ASSUMP].
The Indian measurement closest to the question found about 8 percent less capacity at a Delhi to Gurugram expressway merge section than on the basic road [LIT S1011].
Highway literature reports capacity drop from 2 to 25 percent [LIT S1012].
The police already stop and release streams at some merges by hand [S1804]. We found no report of Indian police alternating two merging arms on a fixed rhythm, and the search was cut short, so this is weak evidence either way.

### 14.3 What the model assumes

The model treats a disorderly merge as losing 8 percent of capacity, and turn-taking as winning back 40 percent of that loss [ASSUMP A05] [ASSUMP A06].
With merge capacity of 3,000 vehicles an hour and peak demand at 96 percent of it for two hours a day, the flow in a disorderly merge falls to 2,760 and with turns recovers to about 2,856 [ASSUMP A01] [ASSUMP A02] [ASSUMP A03].

The table shows that on these inputs turns cut queueing at one merge from 135 to 25 vehicle-hours a day, and that the bear and bull cases differ widely.

| Measure at one merge | Bear | Base | Bull |
|---|---|---|---|
| Queueing today (vehicle-hours a day) | 26 | 135 | 336 |
| Queueing with turns (vehicle-hours a day) | 0 | 25 | 73 |
| Benefit (₹ lakh a year) [MODEL T2] | 14.0 | 83.2 | 267.0 |
| Cost (₹ lakh a year) [MODEL T2] | 7.04 | 4.74 | 3.83 |
| Benefit per ₹1 [MODEL T2] | 2.0 | 17.5 | 69.7 |

The merge result lives in a narrow window of demand. Below about 95 percent of capacity the model assumes merging stays orderly and there is nothing to recover [ASSUMP A34].
Far above capacity, turns cannot add road space and the queue grows either way. A site must therefore be measured before any hardware is bought. The model also folds the lost time at each changeover into the recovery share; it does not simulate changeovers separately. The twin must, since short turns can lose more than they gain (TARGET).

Most of the pilot benefit comes from faster clearing and not from merges. Merges give ₹4.99 crore a year in the base case against ₹17.85 crore from faster clearing [MODEL T4].
The barrier is the most visible part of PRAVAH and the smaller source of value, and the team should say so whenever it is shown.

### 14.4 Candidate sites in North-West Delhi

Six points in north and west Delhi appear in police lists or recent jam reports, and no source shows that merging causes the jams at any of them.

| Point | What the record says | Source |
|---|---|---|
| Mukarba Chowk | In a police hotspot list; road overbridge widening approved September 2026 | [S1004] [S1008] |
| Madhuban Chowk | In the police congestion list; jammed in July and November 2026 | [S1005] [S1006] [S1007] |
| Britannia Chowk | In the congestion list; PWD studying a raised corridor | [S1005] [S1009] |
| Peeragarhi | Police list stretch; jammed in July and November 2026 | [S1005] [S1006] [S1007] |
| Azadpur Chowk | In the congestion list and the 233-spot work plan | [S1005] [S1003] |
| Netaji Subhash Place | Stretch from Madhuban Chowk jammed in rain, July 2026 | [S1006] |

These are jam points to survey for merge control. The survey counts approach volumes, lanes, exit width and the cause of each jam over several weeks. A point whose jams come from rain, weddings or encroachment gets no barrier (DESIGN). The Barapullah Phase III merge in south-east Delhi, where police described 8 to 9 lanes converging into 3 at one point, is a clearer example of a choking merge, and it is a geometry fault that a barrier could manage and could not remove [S1802].

### 14.5 Barrier hardware and cost

Barriers are ordinary at toll plazas and level crossings. One toll barrier maker states a design life of 10 million cycles and a flange that releases the boom in a collision, which are vendor claims [S1420]. Vendor guidance requires added safety equipment and slower closing where people may pass [S1421]. EN 12453 is the European safety standard for powered barriers, read here only as a search summary [S1826].

The price evidence covers only the arm and the signal head.

| Item | Price found | Basis | Source |
|---|---|---|---|
| Boom barrier | ₹32,000 to ₹1,75,000 each | Vendor asking price | [S1422] |
| LED signal head | ₹2,000 to ₹11,500 each | Vendor asking price | [S1423] |
| Kit of two arms, two lights, controller, install | ₹8 lakh, range ₹5 lakh to ₹15 lakh | Team assumption | [ASSUMP A29] |
| Kit life | 7 years, range 5 to 10 | Team assumption | [ASSUMP A30] |
| Upkeep a year | 10 percent of capex | Team assumption, no source | [ASSUMP A31] |

Two arms and two signal heads come to roughly ₹2 lakh to ₹4 lakh at the listed prices, so most of the ₹8 lakh planning value rests on assumed controller, sensor, pole, power and civil costs [ASSUMP A29].
Spread over life and with upkeep, the base kit costs about ₹1.94 lakh a year per site, on top of a ₹1.8 lakh licence and ₹1 lakh of operations [MODEL T2].
At one cycle a minute through two peak hours on 300 days, each arm would run about 36,000 cycles a year, a team estimate [ASSUMP].

### 14.6 Safety design before any arm comes down

The barrier is a new hazard on a public road and the first row of the risk register. A level-crossing barrier pole in Punjab broke and killed a motorcyclist in 2018 [S1824]. The proposed rules below are a team design, are untested and are not a published standard (DESIGN).

The table lists the safety layers and the failure each one answers.

| Layer | Rule (DESIGN) | Failure it answers |
|---|---|---|
| Light first | Amber, then red, then a pause, then the arm | A driver with no warning |
| Two checks | Camera and a physical presence sensor, loop or radar, must both show a clear zone | One sensor missing a rider |
| Two-wheeler height | Sensing covers a rider's height and a bicycle | A small vehicle under the arm |
| Soft arm | Light, breakaway or swing-away arm, slow closing | Injury on contact |
| Fail open | Power loss, lost link or software hang raises both arms with amber flashing | A closed road in a fault |
| Watchdog | A roadside controller drops to fail open without needing the server | A server outage |
| Hard limits | Maximum red time and maximum wait fixed in the controller | A stuck red |
| Override | Police button and physical key lift both arms | Ambulance, fire engine, procession |
| Marshal | A constable or marshal at the site during the pilot | Behaviour nobody planned for |

The camera check holds the arm up while anyone is under it, so a rider who runs the line costs flow and does not get hit. Some riders will try to slip past a lowering arm, and there is no compliance data for Indian merge barriers. If weaving defeats the barrier at a site, that site drops to lights only (DESIGN). Emergency vehicle detection has no measured accuracy here, so the manual override is the primary path, and where the approved Delhi ITMS offers a green corridor signal for ambulances the merge controller should accept it [S1805].

Cyber risk applies to anything that moves an arm. The proposed controls are signed commands, no direct internet control of the arms, hard limits inside the local controller and a physical override, followed by a threat model and a penetration test before street use. No security assessment has been run (DESIGN).

### 14.7 Legal route

No provision naming an automatic barrier for merge control was found. Section 115 of the Motor Vehicles Act lets the State Government or an authorised authority restrict vehicle use for public safety or convenience, and a restriction in force for more than one month needs a Gazette notification [S1424].
Section 116 lets the same bodies erect traffic signs to regulate traffic [S1425].
Our reading is that a permanent barrier needs an authorised authority and a notification, and a short trial needs local publicity; a lawyer must confirm whether a barrier falls under these sections at all and what role the road owner has [ASSUMP].
Provisions of the Delhi Police Act or road congress standards on barriers were not found.

Until permission exists, the same turn logic can run as lights only or as advice on a constable's phone. This is the fallback, and it also isolates how much of any gain comes from the physical arm (DESIGN).

### 14.8 The order of tests and the stop rules

The merge module moves from simulation to a street in five stages, each with a rule that stops it.

| Stage | What runs | Stop if (TARGET) |
|---|---|---|
| 1 Twin | Simulated merge with the Indian vehicle mix | Turns do not cut delay against no control |
| 2 Recorded video | Rules run on footage of the chosen site | Triggers fire on queues that clear on their own |
| 3 Shadow | Proposals shown, nothing actuated | Officers reject most proposals |
| 4 Closed site | Arms and sensors tested off the road | Any presence check fails |
| 5 Street trial | Arms live with a marshal and a short, publicised period | Any injury, or delay worse than before |

The twin uses SUMO with an Indian vehicle mix of two-wheelers, cars, three-wheelers, buses and trucks, and a PPO agent that chooses turn lengths. Reinforcement learning has been applied to ramp metering at par with the ALINEA controller and to SUMO merge benchmarks, mostly by steering vehicles and not by moving barriers [LIT S1419] [LIT S1418].
Indian signal control with PPO in SUMO has also been published [LIT S417].
The agent must beat fixed turns in the twin; if it does not, fixed turns are used and the agent is dropped (TARGET).
The twin should also be run with settings where control makes things worse, such as heavy rider weaving and demand far above capacity, and those runs should be shown.

## §15 Blockage clearing cuts a 45 minute stop to a planned 20 minutes

The second job is the one that carries most of the value. A broken-down bus, a stuck truck or a car left in the middle of a narrow lane takes a lane away until somebody removes it. PRAVAH's part is to shorten the time before the right person knows and moves.

### 15.1 How often lanes are lost

Delhi police data show 79 DTC or cluster buses broke down a day between July 2022 and June 2023, with about 40 minutes to attend [S1204].
The police emergency page puts commercial vehicle breakdowns at about 100 a day, on an undated page [S1210].
In Bengaluru, goods vehicle breakdowns on the Peenya raised road numbered 1,226 in the 19 months to July 2026, read as a search summary [S1213].

The table shows that no source counts all lane-blocking stops on one road, which is why the model's event rate is an assumption.

| Figure | Value | What it counts | Source |
|---|---|---|---|
| Delhi bus breakdowns | 79 a day | DTC and cluster buses only | [S1204] |
| Delhi commercial breakdowns | about 100 a day | Commercial vehicles, undated | [S1210] |
| Peenya goods vehicle breakdowns | about 184 per km a year | One raised road, derived | [S1213] [S1214] |
| Model input | 100 stops per segment a year, range 50 to 200 | All lane-blocking stops | [ASSUMP A11] |

### 15.2 Who has the power to move a vehicle

Under section 127 of the Motor Vehicles Act, a vehicle abandoned or left unattended in a public place for ten hours or more may be removed on a police officer's authority, and an abandoned, unattended or wrecked vehicle creating a traffic hazard may be removed at once, with the owner paying towing costs besides any penalty [S1218].
Section 201 sets a penalty of up to ₹500 for keeping a vehicle so as to impede free flow, read from a handbook copy that should be checked against the gazette [S1219].
A broken-down vehicle with its driver present is not abandoned, so PRAVAH relies on police traffic powers and officer approval for removal, and counsel should confirm the basis [ASSUMP].

### 15.3 The clearance clock

The model takes 45 minutes blocked today, within a range of 30 to 60, and 20 minutes with PRAVAH, within 15 to 30 [ASSUMP A12] [ASSUMP A13].
The DTC target of removal within 15 minutes for its own buses is shorter than the PRAVAH figure [S1823].
The two are not the same thing. The DTC figure is a procedure for DTC buses with teams at 30 places, and the PRAVAH figure is an assumption for mixed vehicles including trucks and private cars. A 2018 report said removal took two hours or more in most cases [S1205].
There are reasons to think 20 minutes is reachable on a watched road: Noida expressway officers have reported alerts within 5 minutes and cranes typically within 10, as read in a search summary [S1234], and Tennessee metro patrols cleared 85 percent of urban lane blockages in under 30 minutes [LIT S1410].
Neither is evidence for Delhi arterials. The pilot's first output is a timed clearance record.

US freeway service patrols, the closest programme type, returned benefit to cost of 2 to 36 per 1 across 26 studies from 1994 to 2005, with 3 to 10 the common band for delay-only counting [LIT S1408] [LIT S1409].
The PRAVAH model's ratio per blocked-lane segment is 34.6 in the base case, at the high end of that US range, which is a reason to treat the base case with caution [MODEL T3].

### 15.4 Choosing and sending the right crew

Delhi has 76 police cranes, flagged off as new in July 2026 [S1215].
Ranking uses road time from the crew's position, the vehicle class the crew can lift and whether it is free. The officer sees the top choice and the next one. The crew accepts or declines in the app; a decline passes to the next crew (DESIGN). Crew positions need a feed that does not exist today, from police radio logs, an app run by empanelled operators or both. Without it the ranking is by station location, which is weaker.

The ladder below shows what happens when the first plan fails.

| Situation | Next step (DESIGN) |
|---|---|
| Nearest crew declines | Offer the next ranked crew |
| No crew within 5 km | Widen the radius and update the arrival estimate |
| Vehicle too heavy for any nearby crane | Request a heavy unit, cone off, post a map alert |
| Driver can move the vehicle | Constable guides it to the kerb, tow cancelled |
| Load must be transferred | Alert the owner's firm, keep the alert up |

### 15.5 Parked vehicles in a lane

A car left in a narrow lane is handled as an offence as well as a blockage. The police find the owner through the number plate on their own system and tell the owner that a tow is on its way. The camera system passes the plate to the officer and never receives the owner's name or number (DESIGN). NIC recorded 62 government and 338 private query credentials for vehicle records, and private sharing was discontinued from 1 October 2026 on MoRTH direction [S1240].
The DPDP Act allows processing without consent for a State function under law and for prevention and investigation of contraventions, read from unofficial copies of sections 7 and 17 [S1238] [S1239].
Whether a given lookup for a blocked lane falls within that is a legal review item. Because many registered mobile numbers are out of date, the tow stays the default and the call is a courtesy [S1241].

PRAVAH can draft a simulated penalty note with the evidence frame for an officer to review. It issues nothing and a breakdown is never drafted as an offence (DESIGN). Electronic enforcement has been contested before, as with the 69 challans Chandigarh police asked a court to cancel [S814].

## §16 A map alert moves the 10 percent of drivers who can still choose

When a road is closed or broken, whether by roadwork, a pothole, water or a breakdown, drivers upstream can still take another road if they know in time. PRAVAH posts the closure to the map platforms on the officer's approval and lifts it when flow returns.

### 16.1 The routes into the maps

There is no open interface by which any city application writes a closure straight into every map, and each route runs through a partner programme.

| Platform route | What is documented | What is not | Source |
|---|---|---|---|
| Waze for Cities | Government partners send closures in a feed format | PRAVAH has not applied or been accepted | [S1413] [S1414] |
| Waze data on Google Maps | Help pages say partner data should also appear | Not promised in the feed documentation | [S1814] |
| Google police partnerships | Police in 18 cities map closures and restrictions | Whether Delhi is one of them | [S1412] |
| Mappls police agreements | Bengaluru agreement, April 2024; MoRTH and IIT Madras, 2021 | A standing Delhi agreement | [S1415] [S1625] |

Delhi Police did share closures and diversions with Mappls for the G20 summit in 2023, read as a search summary, which shows the channel exists for an event [S1829].

### 16.2 A lane is not a road

Most PRAVAH events block one lane and not the whole road. The Waze documentation uses a full road closure entry only when all lanes are closed and a lane impact element for partial blockage [S1413].
A one-lane stop posted as a full closure would send drivers away from a road that is still open and would damage trust in later alerts. The alert type follows the camera evidence, and an unsure case is posted as a slow-down or not posted at all (DESIGN).

### 16.3 What the alert is worth

The model assumes 10 percent of arriving traffic reroutes during an alert, with a range from zero to 20 percent [ASSUMP A14].
Field detector data from Florida freeway incidents show 4 to 22 percent diversion, limited by the capacity of off-ramp signals, and surveys report up to 40 percent [LIT S1411].
No Indian measurement and no measurement for map app alerts was found.
Across the pilot the alert adds ₹1.54 crore a year of benefit in the base case, the smallest of the three parts [MODEL T4].
For one 45 minute event cleared in 20, it takes delay from 88 to 57 vehicle-hours, which is the roughly 35 percent cut shown on the deck [MODEL T3].

### 16.4 Choosing the detour

Diverted drivers have to go somewhere. The officer picks from detours prepared in advance for each pilot segment, so a closure never sends heavy traffic into a school lane or a market by default (DESIGN). The alert carries an expected end time, is renewed only while the camera still sees the blockage and is lifted on confirmed flow. If the map platforms decline the partnership, tow dispatch, merge turns and the log still work and only the reroute benefit is lost.

The reroute also has to be checked after the fact. On 5 October 2026 Delhi Police reported that the map was still showing green over a jammed merge [S1802]. A closure posted is not a closure shown, so the log records when the alert was sent, and a pilot check records when it appeared on a phone (TARGET).

## §17 Highway help targets a 75 minute wait that is assumed, not measured

On a highway, one stopped car with hazard lights is a hazard to itself and others. PRAVAH's highway job is to notice it where cameras exist, alert NHAI 1033 and the nearest service van and have the owner called.

### 17.1 What already exists

NHAI's 2023 ATMS standard already places cameras every 1 km that detect stalled vehicles, with video incident detection every 10 km that alerts route patrols or ambulances [S1225].
The Eastern Peripheral Expressway has a traffic management system, with cameras about every 2 km and patrol vans about every 25 km, read as search summaries [S1230] [S1231].
The gap PRAVAH addresses is on stretches without such systems, in the handover from detection to dispatch and owner call, and in a logged record of clearance.

### 17.2 The three highway steps

The deck shows three steps, and each has a limit that must be stated with it.

| Step | What happens | Limit |
|---|---|---|
| Camera sees a car still for 5 minutes with hazards on | Stop timer plus a hazard light check | Hazard light reading at night or in rain is untested |
| PRAVAH alerts 1033 and the nearest van | The alert enters the existing helpline, not a new one | No interface to 1033 has been agreed |
| Police reach the owner from the plate | The owner is called | Many registered numbers are out of date |

A planned 1033 upgrade with AI, location tracking and automated dispatch of the nearest ambulance, crane or patrol was announced in September 2026 [S1226] [S1227].
PRAVAH should plug into that and drop any step the upgrade covers (DESIGN).

### 17.3 Waiting time, and the weakest number in the model

The model compares a 75 minute wait for help today, range 45 to 120, with 35 minutes, range 25 to 50 [ASSUMP A21] [ASSUMP A22].
No Indian highway help time for breakdowns was found, and this is the weakest input in the project.
It also assumes 1,500 breakdowns per 100 km of expressway a year, under half a rate derived for England's strategic roads [ASSUMP A20] [S1235].
With 2.5 people in a stranded car, the base case saves 2,500 person-hours of waiting a year per 100 km [MODEL T5].
The highway benefit is not part of the pilot ratio, which covers only merges and city segments [MODEL T4].

A gap in the business case follows from these numbers. At the model's ₹120 per person-hour, 2,500 person-hours are worth about ₹3 lakh a year per 100 km [MODEL T5].
The highway price tier of ₹30,000 per km a year comes to ₹30 lakh for the same 100 km [ASSUMP A48].
Waiting time alone does not support the price [MODEL T10].
Either the highway buyer values something the model does not count, such as lane blockage delay or secondary crash risk, or the price has to fall. This must be resolved before the highway tier is offered, and the research does not claim a highway return until it is.

## §18 The app gives 3 kinds of people 3 things to do

The app is the part of PRAVAH that people outside the control room touch. It has three actions on one screen: call a mechanic, call a tow, report a block. Nobody needs it for the camera loop to work, and a driver without a smartphone is served by the camera and the officer.

### 18.1 Three users and their screens

The table shows that each user gets one clear return for opening the app.

| User | Action | What they get back | What PRAVAH stores |
|---|---|---|---|
| Stuck driver | Call a mechanic or tow | Help assigned and an arrival time | Location, vehicle type, outcome |
| Tow or JCB crew | Accept or decline a job | The nearest paid job it can do | Crew position while on duty, job record |
| Any citizen | Report a blocked road | Confirmation when an officer reviews it | Location, photo, time |

Data kept is the least needed to run the job, and crew position is shared only while the crew marks itself on duty (DESIGN).

### 18.2 Keeping reports honest

A citizen report is treated as a lead to be checked. It enters the same approval queue as a camera event and is marked as a report; if a camera covers the spot, the camera frame is attached for the officer. Repeated reports from one phone are merged, and a phone whose reports are rejected often is ranked lower (DESIGN). Photos with faces or plates are blurred on the server before anyone other than the officer sees them (DESIGN). The DPDP Rules require a clear consent notice with a stated purpose, and most duties apply from about May 2027 [S036].

### 18.3 Where Maruti fits in the app

A Maruti owner who asks for help could be handed to Maruti's roadside assistance, which already runs 24 hours with towing, through its own app or toll-free numbers [S1600] [S1603].
Whether PRAVAH hands off to it, and with what consent, is a proposal that Maruti has not seen [ASSUMP].
Owners of other brands go to empanelled operators, ranked by the same published rule. The market model prices a breakdown routed for Maruti at ₹150 and a routed tow or JCB job at ₹100, both assumptions [ASSUMP A52] [ASSUMP A56].

### 18.4 Round 2 app scope

For Round 2 the app is a simple screen flow against simulated crews and events: raise a request, see a ranked crew, accept as a crew, close the job. No live crew, police system or Maruti system is connected, and each screen that would need one is labelled as planned (TARGET).

## §19 The jam atlas grows the loop from 4 causes toward every cause

Four causes cover the first product. The log of cleared jams is the start of something larger: a record, for each spot, of why it jams, how often and for how long. The future scope is a national atlas of every cause of every jam. This is a direction and is not part of the Round 2 build.

### 19.1 The next five causes

Five further causes were ranked by the evidence found for them, and the ranking is a team judgement with thin duration data for all five [ASSUMP].

| Rank | Cause | Evidence found | Camera can likely see it | Source |
|---|---|---|---|---|
| 1 | Waterlogging | 445 hotspots, 57 recurrent; 225 logged instances May to September 2025 | Yes, in daylight | [S1021] [S1020] |
| 2 | Encroachment, carts and e-rickshaw stopping | 2,30,617 e-rickshaw challans in five and a half months | Partly | [S1022] |
| 3 | Buses stopping at junction mouths | Named in a police survey of 233 spots | Yes | [S1002] |
| 4 | Weddings and processions | Commuters stuck for hours on 21 November 2026 | Partly | [S1007] |
| 5 | Stray cattle | 25,593 police calls, January 2023 to February 2025 | Hard | [S1010] |

Waterlogging also has a Bengaluru record: 39 events in May 2024 linked to 82 km of congestion, read as a search extract [S1018].
Wrong-side driving had 1.09 lakh challans in Delhi by late May 2026, but no source tied it to jams, so it is not ranked [S1024].

Each new cause needs a new fix and a new owner. Water needs a drain crew and PWD or the civic body; carts need MCD; a procession needs police planning in advance. The atlas records the cause even where PRAVAH can offer no fix.

### 19.2 What one atlas row holds

An atlas row is the closed event with the identity removed.

| Field | Example form | Use |
|---|---|---|
| Spot | Segment or merge identifier | Find recurring sites |
| Cause | One of the listed causes or a free label | Route to the owner |
| Start and clear time | Date and time | Measure duration |
| Queue at its worst | Metres | Rank by harm |
| Fix and helper type | Tow, barrier, alert, other | Learn what works |
| Weather and day type | Rain, holiday, match day | Find patterns |

No vehicle plate, face or name enters the atlas (DESIGN). The city owns the event log from its roads and PRAVAH would hold a licence for aggregated, de-identified statistics; nothing has been negotiated (DESIGN).

### 19.3 What the atlas could support

A year of rows would let a city see which spots jam from breakdowns and which from geometry, where to station a crane, which drains fail first and which merges need civil work. It could also give map platforms a forecast of where queues usually form. None of these uses has been tested, and an atlas built from camera sites says nothing about roads without cameras.

### 19.4 Horizons for the atlas

The atlas follows the rollout in three horizons.

| Horizon | Period | Cause coverage | Gate (TARGET) |
|---|---|---|---|
| H1 Pilot | December 2026 to June 2027 | Four causes at 26 Delhi sites | Jam minutes down 30 percent [ASSUMP] |
| H2 City | 2027 to 2028 | Add water and encroachment, two more metros | Three paying cities |
| H3 National | 2029 to 2031 | Camera cities and highway corridors | Every logged jam has a cause |

The 30 percent gate is a target for the pilot and is not predicted by the model [ASSUMP].

## §20 The claim is 1 sentence: new for this combination

Nothing in PRAVAH is new on its own. Turn-taking is a form of metering, quick towing is a service patrol, a closure feed is a partner programme and stalled-vehicle detection is published research. The claim is that joining them at one spot, in minutes, with an officer's approval and a record of the cause, is new for this combination, as far as a limited search found. It is never stated as first.

### 20.1 What each part borrows

The table shows where each part comes from and what PRAVAH changes.

| Part | Proven or published elsewhere | What PRAVAH changes | Source |
|---|---|---|---|
| Turns at a merge | Ramp metering, Minnesota 2000 | Two urban roads, physical arms, mixed traffic | [LIT S1400] |
| Quick clearance | US freeway service patrols | Camera starts the clock, ranked crews | [LIT S1408] |
| Closure feeds | Police and map partnerships | Sent on one tap and lifted on camera-confirmed flow | [S1412] |
| Stalled detection | AI City anomaly research | One step inside a loop | [LIT S1416] |
| Learned timing | RL on ramp metering and SUMO merges | Turn length at barriers | [LIT S1418] [LIT S1419] |

### 20.2 What others already do

No public material found shows any named product closing the whole loop, and this is not the same as proof that none can.

| System | Sees the jam | Names the cause | Sends help | Tells drivers | Checks it cleared |
|---|---|---|---|---|---|
| Junction cameras | Yes | No | No | No | No |
| E-challan | Partly | No | No | No | No |
| Google Maps and Mappls | Partly | No | No | Yes | No |
| NHAI highway cameras | Yes | Partly | Partly | Partly | No |
| PRAVAH (design intent, not built) | Yes | Yes | Yes | Yes | Yes |

The grid is a team assessment from public material, and integrators could add dispatch to their systems [ASSUMP].
Traffic management vendors list stationary vehicle, congestion and incident detection in their public material [S1605] [S1606].
The Delhi ITMS includes incident detection [S1805]. Roadside assistance apps dispatch help on request [S1610].

### 20.3 What to build, adapt and use

A Wardley view puts the effort where nothing off the shelf exists.

| Part | Evolution stage | Choice |
|---|---|---|
| Cause finder | Genesis | Build |
| Merge turn timing | Custom | Build |
| Help ranking | Custom | Build |
| Vehicle detection | Product | Adapt an open detector |
| Maps and routing | Utility | Use |
| Cameras and cranes | Utility | Use what the city has |

### 20.4 The change for the city in four moves

An eliminate, reduce, raise and create grid states the change in the city's own terms.

| Move | What changes |
|---|---|
| Eliminate | Phone calls to find a crane |
| Reduce | Minutes a lane stays blocked |
| Raise | Order at merges in every peak |
| Create | A record of why each jam began |

### 20.5 What would defeat the claim

The novelty claim and the value case are separate, and the value case does not depend on novelty. A prior system that already joins camera triggers, alternating barriers and learned timing at an urban merge would end the novelty claim, and the team's search was narrow and cut short, so a proper literature search is still owed. If the Delhi ITMS or an integrator delivers dispatch, merge control and a clearance log, PRAVAH's case in Delhi shrinks to integration, and the team should say so. A stopped-vehicle alert alone is not a moat. What accumulates with use is the record of causes by spot, which a city may rightly ask to take with it.

## §21 PRAVAH can start from 6 public datasets and tools, and none of them holds a Delhi merge

Part E asks whether a student team can build a working PRAVAH prototype in the eleven days of Round 2, 2 to 12 December, on one laptop. We think it can, for a prototype that runs on recorded video and a simulator. Nothing described here has been built, trained or measured. Every figure marked LIT is another team's published result, every figure marked TARGET is a threshold we set for ourselves, and every figure marked ASSUMP is a planning value that the pilot has to replace.

### 21.1 The core register

Six public datasets and tools carry the prototype, and the licence column decides which of them can travel into a city deployment.

| Dataset or tool | What it supplies | Size or scope | Licence | PRAVAH use | Source |
|---|---|---|---|---|---|
| IISc UVH-26 | Annotated Indian junction camera images and released detectors | 26,646 images, 14 vehicle classes | Data CC BY 4.0; RT-DETR weights Apache 2.0 | Vehicle detection | [S200] [S201] [S202] |
| IIIT-H IDD | Indian road scenes from vehicle-mounted cameras | 10,004 images, 34 classes | Shown at download; text not retrieved | Scene checks only | [S204] [S205] |
| OpenStreetMap | Road geometry | Delhi roads, extract not yet pulled | ODbL, not read in this cycle | Twin geometry, routing graph | [S437] |
| SUMO | Open traffic simulator | Tool | EPL 2.0 | Delhi merge twin | [S268] [S437] |
| OSRM | Open road router | Tool | BSD 2-clause as commonly listed; not read | Road time to the nearest help | not in the source register |
| Public CCTV clips | Recorded video of stopped vehicles and queues | Not yet selected | Differs by source | Stop timer and queue tests | none yet |

Two rows are weaker than the rest. The OSRM licence has no entry in our source register, so it must be read before the first download. The CCTV clip set does not exist yet. Each clip will need a named source, a licence or written permission, and a note of the city and camera height before it enters a test.

### 21.2 Indian vehicle detection data

UVH-26 from IISc is the reason the detector can be started on day one. The release holds 26,646 images at 1080p drawn from about 2,800 Bengaluru Safe City cameras over four weeks, with about 18 lakh raw boxes reduced to consensus labels [S201]. Its 14 classes include three-wheelers, tempo travellers, mini-buses and light commercial vehicles, which a detector trained on the COCO set does not separate [S200]. The authors released trained weights for YOLO11, RT-DETRv2 and DAMO-YOLO in two sizes each [S202].

On the paper's 400-image held-out set, the small RT-DETR model scores well above the small YOLO model, and the headline 0.67 belongs to the largest RT-DETR model over three classes only.

| Model, majority-vote training | mAP50:95, all 14 classes | mAP50:95, car, bus and truck | COCO weights, car, bus and truck | Source |
|---|---|---|---|---|
| YOLO11-S | 0.3391 | 0.4293 | 0.3055 | [LIT S201] |
| YOLO11-X | 0.3600 | 0.4744 | 0.3901 | [LIT S201] |
| RT-DETR-S | 0.5362 | 0.6441 | 0.3299 | [LIT S201] |
| RT-DETR-X | 0.5652 | 0.6706 | 0.4033 | [LIT S201] |
| DAMO-YOLO-T | 0.4761 | 0.5547 | 0.2899 | [LIT S201] |
| DAMO-YOLO-L | 0.5126 | 0.6017 | 0.3924 | [LIT S201] |

The deck quotes 0.67 for RT-DETR-X. The model PRAVAH plans to run is the small one, whose published figures are 0.5362 over all classes and 0.6441 over cars, buses and trucks [LIT S201]. Those are the figures to give a juror who asks. For the largest model, per-class scores are 0.5831 for two-wheelers, 0.6866 for three-wheelers, 0.5211 for buses, 0.5913 for trucks and 0.1412 for mini-buses [LIT S201].

The data also has a geography. All of it comes from Bengaluru, and we have no measured accuracy for Delhi cameras, for monsoon rain or for night glare. A detector that misses a stalled mini-bus after dark would fail at the one job it exists for, so Delhi validation frames are the first thing the pilot has to collect.

The release is also large. The dataset card lists about 90 GB [S200], and the build laptop had 111 GB free on its system drive when checked on 25 November 2026. A full download would leave little room for containers, model files and video. The plan is to use released weights, pull only the validation split and a small training subset, and fine-tune only if a measured gap calls for it.

### 21.3 Road scene data

IDD supplies a second view of Indian roads. It holds 10,004 finely annotated images from 182 drive sequences in Hyderabad and Bengaluru with 34 classes [S204]. Its viewpoint is a camera inside a moving car, which is unlike a pole camera above a junction. We would use it to check that road, kerb and drivable-area logic holds outside the UVH-26 sites, and for nothing that ships. The licence text appears only at download and was not retrieved [S205]. No published detection accuracy on IDD was found.

DriveIndia, from IIT Hyderabad, is a further cross-check outside the core six. It reports 66,986 images and 24 classes, including temporary barriers, traffic cones, animals and potholes, under academic and non-commercial terms [S206]. Those classes matter for road-closed and cattle causes, which sit in the future atlas. Under those terms it cannot train any model that a city would pay for.

### 21.4 Roads, simulator and router

OpenStreetMap gives the geometry of the twin and the graph for routing. SUMO ships a converter, netconvert, that builds a network from a map extract, with options that guess ramps, join junctions and set signal programmes [S437]. SUMO's own documentation warns that its default signal programmes may work poorly in heavy traffic [S437]. Our one earlier map query covered a Gurugram study box for a previous idea [S458]. No query has been run for the six North-West Delhi jam points, so lane counts, ramp lengths and merge angles are still unknown.

OSRM turns the same map into road travel times. PRAVAH needs it to rank tow trucks, cranes and service vans by time to reach, since the straight-line nearest vehicle can sit on the wrong side of a divider. OSRM computes on static speeds unless traffic is fed to it, so the first ranking in the prototype ignores the very jam it is trying to clear. The Round 2 fix is to penalise road segments that PRAVAH's own cameras mark as queued.

### 21.5 Code licences

Four licences decide what could be delivered to a city without source-disclosure duties.

| Component | Licence | Consequence for a city contract | Source |
|---|---|---|---|
| Ultralytics YOLO code and YOLO weights | AGPL 3.0 | Network use can trigger source disclosure; avoid | [S264] [S201] |
| RT-DETR code and UVH-26 RT-DETRv2 weights | Apache 2.0 | Usable with notices | [S265] [S201] [S202] |
| ByteTrack tracker | MIT | Usable with notices | [S269] |
| SUMO | EPL 2.0 | Used as a tool; changes to SUMO itself carry sharing terms | [S268] |

The detector choice is therefore RT-DETRv2-S, which is the more accurate small model on Indian traffic and carries the lighter licence [LIT S201].

### 21.6 Data PRAVAH does not have

The largest gaps concern jam causes and clearance, which are what PRAVAH sells. No public set labels the cause of a jam. No set records how long a broken bus stayed on a Delhi road from first sight to removal. No Indian count of stalled vehicles per camera-hour was found. The six pilot points are sourced as recurring jam points, and no source shows that merging causes the jam at any of them [S1002] [S1003] [S1005].

The table lists the five missing datasets and how the pilot would create each one.

| Missing data | Why it matters | How the pilot creates it |
|---|---|---|
| Labelled stalls on Indian arterials | Stall detection accuracy is unmeasured | Hand-label recorded clips, with start and end times |
| Queue length ground truth | No accuracy benchmark exists for the meter | Mark road distances on the frame and label queue tails |
| Time from stop to clearance today | The 45 minute base is an assumption | Log events beside the control room in shadow mode |
| Turning and merging counts at the six points | The twin cannot be calibrated without them | Manual counts from video in peak hours |
| Merge cause at each point | The barrier is only useful where merging is the cause | Site survey and video review before any hardware |

## §22 The Delhi merge twin tests turn-taking against 3 baselines before any barrier touches a road

The barrier is the part of PRAVAH most able to do harm. A queue held too long on one road can block a junction behind it, and an arm that closes on a rider can kill. In Round 2 the team will test it only in a simulator. The twin does not exist yet.

### 22.1 What the twin represents

The twin is a SUMO model of one merge where two roads squeeze into one, with a camera view of each approach, a barrier and a red and green light on each, and the downstream road. The sketch on the engine slide shows the planned layout and vehicle mix.

The first site to model should be chosen after a survey, from among Mukarba Chowk, Madhuban Chowk, Britannia Chowk, Peeragarhi, Azadpur Chowk and Netaji Subhash Place [S1005]. A documented merge failure elsewhere in Delhi, Barapullah Phase III, makes a useful second test shape: police described several lanes converging into far fewer at a single point [S1802] [S1014]. That fault is geometric, so a barrier could at most manage it.

### 22.2 Vehicle mix

The planned mix is two-wheeler heavy, and one Delhi junction suggests the car share may be higher than we set.

| Class | Twin share | Status |
|---|---|---|
| Two-wheeler | 40% | Planning mix inside published ranges, not a count |
| Car | 38% | Planning mix, not a count |
| Three-wheeler | 8% | Planning mix, not a count |
| Bus | 4% | Planning mix, not a count |
| Truck, including light commercial | 10% | Planning mix, not a count |

A published conference paper places two-wheelers at 40 to 50% at signalised intersections across India, read as a search extract [S461]. A North-West Delhi road safety report shows about 47% cars and 32% two-wheelers at the Netaji Subhash Place junction, read from a chart and therefore approximate [S1224]. The twin should run both mixes. If turn-taking helps under one mix and hurts under the other, the count at each site decides.

### 22.3 Demand and capacity

Demand in the twin starts from the same values as the value model, and each has a stated origin.

| Parameter | Value | Basis |
|---|---|---|
| Merge capacity in free flow | 3,000 vehicles an hour | [ASSUMP A01] |
| Peak demand over capacity | 0.96 | [ASSUMP A02]; roads in South Delhi have been measured above capacity at peak [S1016] |
| Off-peak demand over capacity | 0.60 | [ASSUMP A04] |
| Capacity lost to disorderly merging | 8% | [LIT S1011], one Delhi-Gurgaon expressway merge |
| Published range for that loss | 2% to 25% | [LIT S1012] |
| Peak hours a day | 2 | [ASSUMP A03]; weekday peaks run 09:00 to 11:00 and 18:00 to 20:00 [S1015] |

The 8% figure compares a merging section with a basic section on one eight-lane expressway [LIT S1011]. It is close to, and not the same as, the discharge drop that ramp-metering studies measure. An urban flyover mouth with weaving two-wheelers may behave quite differently, and no Indian study that isolates that effect was found.

### 22.4 Network, two-wheelers and calibration

The network will be built from an OpenStreetMap extract with netconvert and then corrected by hand against imagery and a site visit [S437]. Two-wheelers filter between larger vehicles, which lane-based car following does not reproduce. SUMO has a sublane option for lateral movement; we have not read that documentation page or tested it, so it is a day-one check. Indian calibration of SUMO has been attempted on a Chennai segment [S438], and a Sri Lankan study of mixed traffic used GEH below 5 as its acceptance measure [S439].

Calibration is passed only when GEH is under 5 on at least 85% of counted links, a TARGET we set ourselves. The GEH limit of 5 follows the practice in that study, and neither figure is an Indian standard [S439]. Until counts exist, the twin runs on assumed demand. Its results can rank controllers against one another but cannot predict minutes saved at a named Delhi point.

### 22.5 The barrier inside the simulator

The simulated barrier follows the safety sequence proposed for the street. It is a team design that no standard has approved and no field trial has tested.

| Step | Rule in the twin | Failure case to simulate |
|---|---|---|
| Trigger | Queue on an arm grows past a set length | False trigger from a red signal nearby |
| Warn | Amber then red before any arm moves | Driver runs the amber |
| Check | Camera and presence sensor both show the zone clear | Rider stopped under the arm; sensor disagreement |
| Close | Arm lowers slowly, breakaway design assumed | Vehicle strikes the arm |
| Swap | Maximum wait per arm is enforced | Queue spills back into an upstream junction |
| Release | Both arms up when the queue eases | Oscillation between on and off |
| Fault | Arms fail open on power or network loss; police override | Loss of power mid-cycle |

Two real incidents shape these cases. A level-crossing pole fell on a youth, which shows the physical hazard [S1824]. A Gurugram police trial that placed barriers and set lanes produced a queue several kilometres long on its first day [S1426]. Those were manual barriers with lane assignment and not alternating automatic arms, but they show that a control drivers do not understand can make a jam worse.

### 22.6 Controllers compared

Four controllers run on the same demand and the same random seeds, so any difference comes from the control rule. Three of them are the baselines for the fourth.

| Controller | Rule | Role |
|---|---|---|
| No control | Both roads merge freely | Baseline representing today |
| Fixed turns | Swap on a timer | Simplest barrier; the bar to beat |
| Queue-actuated turns | Serve the longer queue, with minimum and maximum waits | Strong hand-written rule |
| PPO agent | Learns when to swap from queue states | The learned controller under test |

The agent observes queue length and waiting time on each arm, the downstream occupancy and the current state of each barrier. It chooses to hold or swap. The reward is the negative of total waiting, with a penalty for conflicts counted by SUMO's surrogate safety device, which reports time to collision and post-encroachment time [S436]. The minimum and maximum waits are hard limits outside the agent, so a poorly trained policy cannot starve a road.

A learned controller is not assumed to win. Model-free reinforcement learning on freeway ramp metering reached performance on par with the classical ALINEA rule in a macroscopic simulator [LIT S1419]. In SUMO merge benchmarks where PPO controlled vehicles, not barriers, average speed rose well above the human baseline [LIT S1418]. An Indian study of PPO signal control in SUMO reported about 29% shorter queues than a Webster timing [LIT S417]. If the hand-written queue rule matches the agent, the city should get the hand-written rule, which an officer can read.

### 22.7 What the twin cannot show

The twin cannot show whether drivers will obey a new barrier, how a rider behaves when an arm starts to move, whether the law accepts it, or how much police time it takes. Compliance is a parameter in the model, so the team will sweep it and report the level below which turn-taking stops helping. No Indian measurement of that level exists, and only a supervised pilot with a marshal can supply it.

The twin may also show that the idea fails. If metering recovers no capacity in mixed traffic, the merge barrier is removed from the pilot and the merge sites get camera alerts only. The value case survives that outcome, because merges contribute ₹4.99 crore of the ₹24.38 crore modelled pilot benefit [MODEL T4].

## §23 Five modules start from published model families, and a 160 ms stage budget keeps alerts under 200 ms

PRAVAH does not need a new model architecture. Each module takes a published method and applies it to one narrow question. The risk sits in the Indian video, the thresholds and the handover between modules.

### 23.1 The module register

Each module has a public data source, a published reference where one exists, and an acceptance target that we set and have not met.

| Module | Method | Public data | Published reference | Round 2 TARGET |
|---|---|---|---|---|
| Vehicle detection | RT-DETRv2-S | IISc UVH-26 | 0.5362 mAP50:95 on 14 classes [LIT S201] | At least 15 frames a second on the laptop GPU |
| Stalled vehicle | Tracker plus stop timer | Public CCTV clips | F1 0.95 on US highway video [LIT S1416] | Stall found within 2 minutes |
| Queue length | Track positions mapped to road distance | UVH-26 frames, SUMO | No verified benchmark | Tail position within 15 m |
| Merge timing | PPO agent in SUMO | Delhi merge twin | Meters off raised freeway time 22% [LIT S1400] | Beats fixed turns |
| Help ranking | Road-time ranking with OSRM | OpenStreetMap | None needed | Nearest unit chosen in 95% of test cases |

The merge-timing reference needs a plain reading. The Minnesota result comes from switching off signal meters on US freeway ramps in 2000, where peak travel time on the tested segments rose 22% [LIT S1400]. It shows that holding vehicles back at a merge can help. It says nothing about barriers or Indian mixed traffic.

### 23.2 Vehicle detection

RT-DETRv2-S runs on each sampled frame and returns boxes with one of the UVH-26 classes. RT-DETRv2 refines the real-time detection transformer family with improved training and deployment options [S214] [S216]. The released weights are used first. A fine-tune on a UVH-26 subset is a fallback if Delhi validation frames show a large gap.

The class matters downstream. A stalled truck needs a heavy crane, and a stalled car does not. A Delhi police alert on 17 October 2026 reported that a crane could not remove a loaded truck on Ring Road [S1800]. The detector's class label therefore travels with the alert so that the officer can send suitable equipment the first time. Load cannot be read reliably from a box, so the officer confirms it.

A further validation TARGET is at least 0.50 mAP50:95 across classes on a hand-labelled set of 200 Delhi-style frames, and at least 0.60 average precision at 0.50 overlap for two-wheelers. If the released weights miss either, the fine-tune starts.

### 23.3 Tracking and the stop timer

ByteTrack links detections across frames into tracks. It reports MOTA 80.3 and IDF1 77.3 on the MOT17 pedestrian benchmark [LIT S221]. That benchmark is not Indian traffic, where two-wheelers hide one another, so identity switches will be counted on our own clips. BoT-SORT is the fallback because it adds appearance cues [S222].

The stop timer is a rule on top of tracks, and it can be read line by line:

1. A track's road position moves less than a small tolerance for a set time.
2. The track lies in a running lane mask drawn once per camera, not in a parking bay or on the kerb.
3. Vehicles ahead in the same lane have moved on, which separates a broken vehicle from a red-light queue.
4. A queue grows behind it, or vehicles merge around it from its lane.
5. The alert carries the clip, the lane, the class and the time stationary.

The third condition handles red signals, where a waiting car is also still. Where signal state is available, the timer pauses during red. Where it is not, the movement ahead of the vehicle has to answer the question. This rule will be wrong in some cases, such as a bus held at a badly placed stop, which is itself a cause worth logging.

The strongest published result we read is the 2021 AI City anomaly winner, with F1 0.9524 and a root mean square error of 5.31 seconds on the estimated start time of stalls and crashes in Iowa highway video [LIT S1416] [S1417]. The start-time error is an offline estimate and not an alert delay. Indian vendors list stationary-vehicle or incident detection in their traffic systems [S1605] [S1606]; no accuracy figure from them was read. Delhi's approved city traffic system also includes incident detection [S1805], so PRAVAH accepts a detection feed from another system as a valid input and does not insist on being the first detector.

### 23.4 Queue length

Four ground points marked on each camera view give a mapping from image pixels to road metres. The bottom centre of each box is mapped to the road, and the queue tail is the furthest slow vehicle that still connects to the head. The output is metres of queue and the rate at which it grows.

No camera queue-length accuracy figure was read from a primary source, so the deck shows none. The 15 metre TARGET is a judgement about what an officer needs to tell a short queue from one that reaches the previous junction. Accuracy will fall with distance from the camera, with low mounting and with large vehicles hiding smaller ones. The test reports error by distance band, so each camera gets a stated usable range.

### 23.5 Cause finder

The cause finder is a set of written rules in Round 2 and not a trained model. No labelled data of jam causes exists to train one.

| Observed pattern | Cause proposed | Action drafted |
|---|---|---|
| Stationary vehicle in a running lane, queue behind | Breakdown or blocking vehicle | Tow, crane or JCB request; plate shown to officer |
| Queues on two joining roads, no stationary vehicle | Merge congestion | Turn-taking where a barrier exists; officer alert elsewhere |
| Lane unused across many frames, vehicles steering around a fixed area | Road closed or broken | Map closure draft and civic ticket |
| Highway vehicle stopped with hazard lights | Highway breakdown | Alert to 1033 and a service van |
| Queue with none of the above | Unknown | Show the clip to the officer; log as unknown |

The system must be able to say it does not know, which is the purpose of the last row. An unknown rate that stays high tells the team which rule is missing, and it feeds the future atlas of causes.

### 23.6 Merge timing agent

The agent is described in §22.6. Training uses SUMO and PyTorch on the laptop processor, with 5 random seeds, following the practice of the RESCO benchmark for reinforcement-learning traffic control [S400] [S401]. A training run is accepted when its mean beats fixed turns with a 95% confidence interval that excludes zero, a TARGET set by us. In shadow mode the agent only suggests. In any field trial the first controller should be the rule that an officer can read.

### 23.7 Help ranking

For a confirmed event, candidate tow trucks, cranes, JCBs, police units or service vans are filtered by capability and then sorted by road travel time. The output is a ranked list of three with the reason for each. The officer picks, and nothing is dispatched on its own.

The test is simple. For a set of staged events with known unit positions, the first-ranked unit should match the unit with the shortest checked road time in at least 19 of every 20 cases, as a TARGET. Live positions of police cranes and private operators are not available to us today. Round 2 uses simulated positions, labelled as simulated on screen.

### 23.8 Map alert feed

The feed turns a confirmed closure into a structured message. Waze accepts a closure feed from partner bodies and treats a full closure differently from a lane impact [S1413] [S1414]. Most PRAVAH events block one lane, so the message must use the lane-impact form and must not mark the road closed. Google states that traffic police in 18 Indian cities already feed it disruptions [S1412], and Mappls has an agreement with Bengaluru Traffic Police for verified closure data [S1415]. We hold no partnership and no write access. The prototype writes the feed file to the command centre and sends nothing outside the laptop.

### 23.9 What is not modelled

Plate reading is not trained in Round 2. Owner contact would run through police access to VAHAN under police login, and PRAVAH would never receive the owner's name or number. An official text setting out police query rules was not found; a civil society account records who holds query credentials, and counsel must confirm the route [S1240]. Face recognition is excluded. The prototype uses recorded clips only and stores no identity data.

### 23.10 Two clocks, in milliseconds and in minutes

Two clocks run in PRAVAH. The machine clock runs from a camera frame to an alert on the officer's screen and is counted in milliseconds. The field clock runs from a vehicle stopping to a lane reopening and is counted in minutes. The value case depends on the minutes.

### 23.11 Frame to alert

The six stages add to 160 ms, leaving 40 ms of margin under the target. None has been measured.

| Stage | Budget, ms | What runs | Status |
|---|---|---|---|
| Decode | 20 | Video frame decode and resize | TARGET |
| Detect | 60 | RT-DETRv2-S at 640 pixels on the laptop GPU | TARGET |
| Track | 15 | ByteTrack on the processor | TARGET |
| Cause | 30 | Stop timer, queue meter and rules | TARGET |
| Rank | 15 | Help ranking from precomputed road times | TARGET |
| Publish | 20 | Message to the command centre screen | TARGET |
| Total | 160 | Limit of 200 | TARGET |

Detection takes the largest share. Published figures put the larger RT-DETR-L model at 8.0 ms a frame on a data-centre T4 card [LIT S215]. The laptop's RTX 3050 with 4 GB is a different and smaller part, so the figure does not transfer. The 60 ms budget is consistent with the 15 frames a second TARGET, which allows about 67 ms a frame.

### 23.12 The field clock

The machine delay is small next to the wait needed to confirm a stop. The stop timer waits until a vehicle has not moved for about two minutes, because a shorter wait would flag every driver who pauses to drop a passenger.

The value model's 20 minutes is mostly travel and removal, which software can shorten only by choosing the right unit and sending it early.

| Step | Planned minutes | Who acts | Status |
|---|---|---|---|
| Stop detected | 2 | PRAVAH | [ASSUMP A13] |
| Officer approves and dispatches | 2 | Duty officer | [ASSUMP A13] |
| Travel and removal | 16 | Tow, crane or JCB crew | [ASSUMP A13] |
| Lane open, total | 20 | Confirmed by the same camera | [ASSUMP A13] |

The comparison value of 45 minutes today is also an assumption, anchored on a police figure of about 40 minutes to attend a Delhi bus breakdown [S1204] [ASSUMP A12]. Delhi Transport Corporation has set a 15 minute removal target with a 5 minute response for its own buses [S1823], and a 2018 report said removal often took two hours [S1205]. The Delhi Transport Corporation figure is a stated goal with no published measurement behind it. On freeways in Tennessee metropolitan areas, patrols cleared lane blockages within 30 minutes 85% of the time [LIT S1410]. None of these is a Delhi arterial with a camera trigger.

### 23.13 Compute per site

A site is planned at 3 camera streams and a shared GPU at 12 streams. The 12 comes from a published T4 detector rate of 125 frames a second for RT-DETR-L, halved for decode, tracking and scheduling overhead, at 5 analysed frames a second per stream [S215] [ASSUMP A25].

| Quantity | Value | Basis |
|---|---|---|
| Camera streams per site | 3 | [ASSUMP A24] |
| Streams per shared GPU | 12 | [ASSUMP A25] |
| Shared GPU rent | ₹35,000 a month | [ASSUMP A26]; on-demand L4 prices in India support the order of size [S648] |
| Compute per site, year 1 | ₹1.05 lakh a year | [MODEL T9] |
| Compute per site, year 3 | ₹0.53 lakh a year | [MODEL T9], assumes batching and integer quantisation double the streams |

Stall detection tolerates a low frame rate, because the event lasts minutes. Merge control and any safety check near a barrier need a higher rate and a local fail-safe. The barrier's final check therefore runs at the roadside controller with its presence sensor and does not depend on a distant GPU or a network link. This is a design rule, and no roadside controller has been built.

### 23.14 Degraded modes

Each failure has a defined fallback that is meant to leave the road no worse than today.

| Failure | Behaviour | Effect on the road |
|---|---|---|
| Camera feed lost | Site marked blind; no alerts | As today |
| GPU or server down | Barriers lift; command centre shows outage | As today |
| Network lost at barrier | Controller fails open | As today |
| Detector uncertain | Alert held for officer review | Slower response |
| Power lost | Arm releases upward, subject to hardware choice | As today if the release works |
| Officer does not respond | Alert repeats and escalates; nothing is dispatched | Slower response |

## §24 Every claim is tested against a named baseline on 5 seeds, and one 15.7 GB laptop carries the prototype

The jury should be able to ask of any PRAVAH number how it was measured. The protocol below is written before any measurement, so that the thresholds cannot drift toward the results.

### 24.1 Test layers

Four layers are tested separately, because a good detector can still feed a bad decision.

| Layer | Question tested | Test material | Primary measure |
|---|---|---|---|
| Perception | Are vehicles found and kept as one track | Labelled Delhi-style frames and clips | mAP50:95, identity switches |
| Event | Is a real stall flagged in time and a red-light queue ignored | Recorded clips with marked events | Event precision, recall, delay to alert, false alerts per camera-hour |
| Control | Does turn-taking reduce delay without new conflicts | Delhi merge twin | Total delay, longest wait, conflicts per hour |
| System | Does the whole loop run on one laptop | Replay of clips plus twin | Latency at the 50th and 95th percentile, memory, uptime over a full demo |

### 24.2 Splits and leakage

Clips from one camera never appear in both tuning and testing. Thresholds for the stop timer are set on tuning clips and frozen before the test clips are opened. The count of test events is reported with every score, because a precision of one on three events means little. Day, night and rain clips are scored apart, and a condition with no clips is reported as untested.

Published scores are never placed in the same column as ours. A LIT score came from other data, other cameras and other rules.

### 24.3 Acceptance thresholds

Seven thresholds decide whether a module is shown as working at the finale.

| Test | TARGET | Baseline | If missed |
|---|---|---|---|
| Detector rate on the laptop | At least 15 frames a second | None | Reduce input size, then sample fewer frames |
| Detection on 200 local frames | At least 0.50 mAP50:95 | Released weights | Fine-tune on a UVH-26 subset |
| Stall found | Within 2 minutes of stopping | Marked start time in the clip | Show as assisted detection only |
| Queue tail position | Within 15 m | Hand label | State a usable range per camera |
| Merge control | Lower delay than fixed turns, no more conflicts | No control, fixed turns, queue rule | Ship the queue rule or no barrier |
| Help ranking | Nearest suitable unit first in 95% of cases | Straight-line nearest | Show road times without a recommendation |
| Frame to alert | Under 200 ms | None | Report the measured figure |

### 24.4 Seeds and statistics

Each controller runs on 5 seeds with identical demand per seed, so comparisons are paired. We report the mean difference against fixed turns and against no control with a 95% confidence interval, and the worst seed beside the mean, in line with multi-seed practice [S401]. A controller that wins on average and starves one road on one seed fails.

Safety measures come from SUMO's surrogate safety device [S436]. Surrogate conflicts are not crashes. SUMO's default thresholds are not calibrated for India, so conflicts are used only to compare controllers inside the same twin. Throughput is reported next to conflicts, so that a controller cannot look safer simply by letting fewer vehicles through.

### 24.5 Sensitivity runs

The twin sweeps the assumptions most likely to be wrong.

| Sweep | Range | Reason |
|---|---|---|
| Peak demand over capacity | 0.95 to 1.00 | Merge benefit exists only near capacity [ASSUMP A02] |
| Capacity loss from disorderly merging | 5% to 15% | One sourced point, wide literature [ASSUMP A05] |
| Share of that loss recovered | 0.3 to 0.8 | No sourced value [ASSUMP A06] |
| Driver compliance with the barrier | From full down to the level where gains vanish | No Indian data |
| Two-wheeler share | Both mixes in §22.2 | Sources disagree |

### 24.6 Publishing failures

The finale report will carry one table with every threshold, the measured value and a pass or fail mark. A failed row stays in the table. The demo will include at least one case the system gets wrong, chosen from the test set, with the officer rejecting the suggestion. This is the reason a person approves every action.

### 24.7 Field test after Round 2

A laptop prototype shows that the parts connect without proving any minutes saved. The pilot therefore begins in shadow mode, where PRAVAH watches and proposes while the control room acts as it does today. The team logs when each stop began, when the room learned of it, when help arrived and when the lane opened. That log gives the first measured value to replace the 45 minute assumption [ASSUMP A12]. No claim of minutes saved is made until matched before and after events exist at the same sites.

### 24.8 Software only on one laptop

PRAVAH's prototype has no hardware component. Cameras are recorded clips, the merge is a simulator, the barrier is a software controller that receives the same messages a real one would, and tow crews are simulated positions. The screen will say so, because it limits what the demo proves.

### 24.9 The machine

The build machine was checked on 25 November 2026.

| Part | Specification |
|---|---|
| Processor | Intel Core i5-13420H, 8 cores, 12 threads |
| Memory | 15.7 GB |
| Graphics | NVIDIA RTX 3050 Laptop with 4 GB, plus Intel UHD |
| Free disk | 111 GB on the system drive |
| System | Windows 11 |

### 24.10 Toolchain

Day one installs what is missing: Docker Desktop with the Windows Subsystem for Linux, SUMO through its Python package or installer, a Python 3.11 environment and a CUDA build of PyTorch for the RTX 3050. Node is already present. Installation is planned work with its own time, and the team does not design around a missing tool.

### 24.11 What runs where

Containers hold the platform, and the heavy graphics and simulation jobs run directly on the host.

| Component | Where it runs | Job |
|---|---|---|
| Mosquitto message broker | Container | Carries events and barrier commands |
| PostgreSQL with TimescaleDB | Container | Event history and the clearance log |
| Redis | Container | Live state of sites and units |
| FastAPI services | Container | Cause finder, help ranker, map feed writer, approvals |
| Next.js command centre | Container | Live jam map, one-tap approval, log |
| Detector and tracker | Host, GPU | Reads recorded clips and publishes events |
| SUMO twin and agent training | Host, processor | Merge simulation and overnight training |
| Barrier controller emulator | Container with processor and memory limits | Stands in for the roadside unit |

One command, `docker compose up`, brings up the platform, and one demo command then starts the clip replay and the twin against it.

### 24.12 Budgets

Each workload has a time or size budget that is a TARGET until measured.

| Workload | Plan | TARGET |
|---|---|---|
| Vehicle detection | Released RT-DETRv2-S weights, 640 pixels | At least 15 frames a second on GPU |
| Optional fine-tune | UVH-26 subset, mixed precision, small batch | Finishes overnight within 4 GB of GPU memory |
| Tracking and rules | ByteTrack and rules on the processor | Real time on one stream |
| Merge twin | SUMO through its library interface, one merge | Episodes much faster than real time |
| Agent training | PPO, 5 seeds | Each seed done in one night or less |
| Command centre | Web page over the event store | Page response within 1 second |
| Whole stack | All of the above during a demo | Laptop memory under 12 GB |

The machine imposes limits. The 4 GB of GPU memory limits fine-tuning batch size. Detection and agent training should not run at the same time, so training goes overnight. The 111 GB of free disk rules out keeping the full UVH-26 release beside container images and video.

### 24.13 Build order

The modules are built in an order that keeps a showable loop alive at every stage.

| Order | Build | Showable result |
|---|---|---|
| 1 | Clip replay, detector, tracker | Boxes and tracks on Indian video |
| 2 | Stop timer and queue meter | A stall alert with a clip |
| 3 | Command centre with approval | The officer's one tap |
| 4 | Help ranking and clearance log | A simulated crane sent and the lane confirmed open |
| 5 | Merge twin with fixed and queue turns | Barrier behaviour on screen |
| 6 | Learned merge agent and map feed file | Controller comparison table |

If time runs short, the last row drops first. The breakdown loop is rows one to four, and faster clearing is where most of the modelled benefit sits [MODEL T4].

### 24.14 From laptop to city

A city deployment would differ in four ways. Video would arrive as live streams under an agreement with the camera owner, which we do not have. Compute would be a shared server in the city command centre or a leased GPU, sized as in §23.13. Approval would sit inside the control room's own login and audit trail. Barrier hardware would come from a vendor and an electrical contractor, with a safety certificate and the road owner's permission. No law naming an automatic barrier at an urban merge was found; sections 115 and 116 of the Motor Vehicles Act let an authorised authority restrict traffic and erect signs, and a lawyer must confirm whether a barrier falls under them [S1424] [S1425].

## §25 A minute-by-minute queue model turns 25 fewer blocked minutes into 355 vehicle-hours saved per event

Part F puts a rupee figure on PRAVAH and then tries to break it. Every output in this part comes from two small deterministic programs with fixed inputs, model version 54e2c10e30. None of it is a measurement. The pilot it describes, 6 merges and 20 corridor segments in North-West Delhi, has not started and has no agreement with any authority.

### 25.1 What the model counts

The model keeps a queue for each minute of a day or an event. Vehicles arrive at the demand rate and leave at whatever capacity the road has in that minute. The waiting vehicles in each minute add up to delay in vehicle-hours. Delay is then priced as people's time, fuel burnt while idling and the CO2 from that fuel.

Each saved vehicle-hour is worth about ₹251 in the base case, and people's time is about three quarters of it [MODEL T1].

| Part of one saved vehicle-hour | Arithmetic | Value, ₹ | Basis |
|---|---|---|---|
| Time | 1.6 persons at ₹120 an hour | 192.0 | [ASSUMP A15] [ASSUMP A16] |
| Fuel | 0.6 litres at ₹95 | 57.0 | [ASSUMP A17] [ASSUMP A18] |
| CO2 | 0.6 litres at 2.31 kg a litre, ₹1,500 a tonne | 2.1 | [ASSUMP A19] |
| Total | Sum of the three | 251.1 | Team arithmetic on [MODEL T1] |

Two of these prices lean low. An IIT Bombay stated-preference study in Mumbai put the value of travel time between about ₹132 and ₹179 an hour, above the ₹120 used here [S016]. Delhi petrol was ₹102.12 a litre on 25 November 2026, above the ₹95 used here [S018]. The 2.31 kg emission factor is a commonly used figure that we have not verified against an official inventory.

### 25.2 One blocked lane

The base event is a two-lane direction carrying 2,400 vehicles an hour, with capacity falling from 3,600 to 1,500 while one lane is blocked [ASSUMP A08] [ASSUMP A09] [ASSUMP A10]. The queue grows by 900 vehicles an hour, or 15 a minute. After 45 minutes that is 675 vehicles. The deck shows the same 675.

Once the lane reopens, the queue drains at 20 vehicles a minute, the gap between 3,600 of capacity and 2,400 of demand. The whole disturbance lasts about 80 minutes. If the lane reopens at 20 minutes, the queue peaks near 300 and is gone at about 35 minutes.

| Case | Lane blocked, minutes | Peak queue, vehicles | Queue gone, minutes after the stop | Delay, vehicle-hours |
|---|---|---|---|---|
| Today | 45 | 675 | About 80 | 443 |
| Cleared faster | 20 | 300 | About 35 | 88 |
| Cleared faster plus map alert | 20 | Lower than 300 | Sooner than 35 | 57 |

Cutting the blockage from 45 to 20 minutes removes 80% of the delay [MODEL T3]. The cut is far larger than the 56% cut in blocked minutes because delay grows roughly with the square of the block time. The map alert, with one arriving driver in ten taking another road, removes a further 31 vehicle-hours [MODEL T3] [ASSUMP A14].

The FHWA rule of thumb says each minute a freeway lane is blocked in peak use produces about 4 minutes of delay [S1200]. The team model computes its own relationship from its own demand and capacity, and the two should not be mixed on one chart. HCM figures also suggest that one blocked lane of two leaves only 0.35 of capacity, which is 1,260 here [S1203]. We use 1,500, which assumes two-wheelers and light vehicles squeeze past, and that choice lowers the benefit.

### 25.3 One merge

At a merge the model has two peaks a day, together lasting 2 hours, with demand at 0.96 of a 3,000 vehicle capacity [ASSUMP A02] [ASSUMP A03]. Merging turns disorderly once demand passes 0.95 of capacity, and capacity then falls by 8% [ASSUMP A34] [LIT S1011]. Turn-taking is assumed to win back 0.4 of that loss [ASSUMP A06].

Queueing falls from 135 to 25 vehicle-hours a day in the base case, and the bear case shows a merge that barely queues at all.

| Measure per merge | Bear | Base | Bull | Table |
|---|---|---|---|---|
| Queueing today, vehicle-hours a day | 26 | 135 | 336 | [MODEL T2] |
| Queueing with turn-taking, vehicle-hours a day | 0 | 25 | 73 | [MODEL T2] |
| Benefit, ₹ lakh a year | 14.0 | 83.2 | 267.0 | [MODEL T2] |
| Cost, ₹ lakh a year | 7.04 | 4.74 | 3.83 | [MODEL T2] |
| Benefit per ₹1 | 2.0 | 17.5 | 69.7 | [MODEL T2] |

The merge result rests on the most fragile logic in the model. A queue forms only because demand sits between the disorderly capacity and the free capacity. If the survey finds peak demand below 0.95 of capacity at a site, the model gives that site no benefit at all. The model also does not simulate the alternation itself. It charges no time for the barrier to close and open, and simply assumes that a share of the lost capacity returns. The Delhi merge twin of §22 exists to test that assumption.

### 25.4 One corridor segment

A segment is a stretch of road watched by the same camera set. The base assumes 100 lane-blocking stops a year on it [ASSUMP A11].

| Measure per segment | Bear | Base | Bull | Table |
|---|---|---|---|---|
| Delay per event today, vehicle-hours | 190 | 443 | 611 | [MODEL T3] |
| Delay cleared faster, vehicle-hours | 93 | 88 | 86 | [MODEL T3] |
| Delay with map alert, vehicle-hours | 72 | 57 | 44 | [MODEL T3] |
| Benefit, ₹ lakh a year | 13.4 | 97.0 | 223.3 | [MODEL T3] |
| Cost, ₹ lakh a year | 3.60 | 2.80 | 2.60 | [MODEL T3] |
| Benefit per ₹1 | 3.7 | 34.6 | 85.9 | [MODEL T3] |

One cleared event with a map alert saves 386 vehicle-hours, worth about ₹97,000 at the rate above [MODEL T3]. A segment costs ₹2.80 lakh a year, so about 3 such events a year cover it [MODEL T3]. This break-even view is easier to defend than the ratio, because a control room can check from its own log whether 3 events a year on a stretch really did clear 25 minutes sooner.

The 100 stops a year is below one rate we could derive. Goods vehicle breakdowns on a Bengaluru flyover corridor work out to about 184 per km a year, from a figure read as a search extract [S1213] [S1214]. Across 20 segments the assumption means 2,000 events a year, or between 5 and 6 a day [ASSUMP A11]. Delhi police data show 79 bus breakdowns a day across the whole city [S1204], so the pilot rate is plausible only if the chosen stretches are among the busiest.

### 25.5 Costs

The city pays a licence and an operations share at every site, and a barrier kit only at merges.

| Annual cost per site, ₹ lakh | Merge | Segment | Basis |
|---|---|---|---|
| PRAVAH licence, hosting and compute included | 1.80 | 1.80 | [ASSUMP A27] |
| Operations and approval desk share | 1.00 | 1.00 | [ASSUMP A28] |
| Barrier kit, spread over its life, plus upkeep | 1.94 | 0.00 | [ASSUMP A29] [ASSUMP A30] [ASSUMP A31] |
| Total | 4.74 | 2.80 | [MODEL T2] [MODEL T3] |

The barrier kit is priced at ₹8 lakh with a 7 year life [ASSUMP A29] [ASSUMP A30]. Vendor listings put a boom between ₹32,000 and ₹1.75 lakh and an LED signal head between about ₹2,000 and ₹11,500 [S1422] [S1423]. Controller, presence sensors, poles, power backup and civil work are unpriced, so the team needs two written quotes before this figure is trusted.

Several costs are absent. The model adds no money for more tow trucks, cranes or crew hours, no cost for cameras, no one-time integration with the control room, and no legal or safety certification for barriers. A rented police crane costs about ₹3,000 a day [S1217], so adding even a few crane-days would change the segment cost noticeably. The model assumes that faster dispatch of the same fleet delivers the saving. The pilot has to show whether that is true.

### 25.6 Pilot roll-up

The base pilot returns ₹28.9 per rupee, and faster clearing supplies about three quarters of the gross benefit [MODEL T4].

| Pilot, a year | ₹ crore | Share of gross benefit | Basis |
|---|---|---|---|
| Merge turn-taking, 6 sites | 4.99 | About 20% | [MODEL T4] |
| Faster clearing, 20 segments | 17.85 | About 73% | [MODEL T4] |
| Map alerts, 20 segments | 1.54 | About 6% | [MODEL T4] |
| Gross benefit | 24.38 | 100% | [MODEL T4] |
| Cost | 0.84 | Not applicable | [MODEL T4] |
| Net benefit | 23.5 | Not applicable | [MODEL T4] |

The money moves mostly because lanes reopen sooner. The merge barrier, the part that looks most like a product and carries the most safety and legal risk, supplies about a fifth [MODEL T4]. If it were dropped, the pilot would still show a large return. The shares do not add to exactly 100% because of rounding.

The same run gives 15.5 lakh person-hours returned a year and about 583 kilolitres of fuel not burnt in queues [MODEL T4]. These benefits go to road users. A traffic police budget does not receive ₹24 crore back in cash, and the pitch to a buyer must say so [MODEL T4].

### 25.7 Highway help

Highway help is modelled only as shorter waiting for the people in a stranded car. Per 100 km of expressway it saves 2,500 person-hours a year in the base case, 550 in the bear case and 5,600 in the bull case [MODEL T5].

| Input | Base | Status |
|---|---|---|
| Breakdowns per 100 km a year | 1,500 | [ASSUMP A20], no Indian count found |
| Wait for help today, minutes | 75 | [ASSUMP A21], no Indian source |
| Wait with PRAVAH, minutes | 35 | [ASSUMP A22], no Indian source |
| People in a stranded car | 2.5 | [ASSUMP A23], all-trip occupancy is lower [S1237] |

These four are the weakest inputs in the model. Highway help contributes nothing to the pilot return, which is why the tornado shows no movement when they change [MODEL T6]. It also exposes a pricing problem, taken up in §28.5.

## §26 The pilot return runs from ₹3.0 in the bear case to ₹80.5 in the bull case, and corridor demand moves it most

A single ratio of ₹28.9 invites doubt [MODEL T4], so the inputs are moved here both together and one at a time.

### 26.1 Three scenarios

The bear and bull cases move every input at once to its pessimistic or optimistic planning value, and also change the number of pilot sites.

| Measure, pilot a year | Bear | Base | Bull | Table |
|---|---|---|---|---|
| Merges and segments | 4 and 10 | 6 and 20 | 10 and 30 | [MODEL T1] |
| Benefit, ₹ crore | 1.90 | 24.38 | 93.68 | [MODEL T4] |
| Cost, ₹ crore | 0.64 | 0.84 | 1.16 | [MODEL T4] |
| Benefit per ₹1 | 3.0 | 28.9 | 80.5 | [MODEL T4] |
| Person-hours returned, lakh | 1.4 | 15.5 | 48.5 | [MODEL T4] |

The spread from bear to bull is wide, about 27 times in the ratio. The width reflects how little a team without field data knows. The bear case still returns ₹3.0 per rupee [MODEL T4], which sits inside the range of 2 to 36 reported for US freeway service patrols across 26 studies from 1994 to 2005 [LIT S1408]. The FHWA patrol handbook notes that ratios of 3 to 10 are common when only delay is counted [S1409]. The base case of ₹28.9 is therefore near the top of the published patrol experience, and a jury is right to treat the bear case as the planning figure until the shadow pilot reports [MODEL T4].

The comparison has limits of its own. Those patrols run on US freeways, with trained crews and vehicles whose cost is inside the ratio. PRAVAH's cost line carries software and a desk share, and assumes the crews already exist. That difference alone would push PRAVAH's ratio up without making the idea any better.

### 26.2 Tornado

Each input is moved to its low and high value while the rest stay at base. The six widest swings are listed first, followed by those that matter for the design.

| Input | Return at one end | Return at the other | Swing | Table |
|---|---|---|---|---|
| Corridor demand at a blockage | 11.3 | 81.8 | 70.5 | [MODEL T6] |
| Minutes a lane stays blocked today | 14.2 | 49.4 | 35.1 | [MODEL T6] |
| Lane-blocking stops per segment a year | 17.4 | 51.8 | 34.4 | [MODEL T6] |
| Peak hours a day at the merge | 24.4 | 46.6 | 22.2 | [MODEL T6] |
| Value of travel time | 21.5 | 43.6 | 22.1 | [MODEL T6] |
| Capacity with one lane blocked | 19.4 | 37.9 | 18.5 | [MODEL T6] |
| Capacity lost to disorderly merging | 24.6 | 39.1 | 14.4 | [MODEL T6] |
| PRAVAH licence per site | 21.1 | 35.4 | 14.3 | [MODEL T6] |
| Minutes blocked with PRAVAH | 24.6 | 30.3 | 5.7 | [MODEL T6] |
| Share rerouting on a map alert | 27.0 | 30.4 | 3.3 | [MODEL T6] |
| Share of merge loss won back | 27.5 | 30.2 | 2.7 | [MODEL T6] |

No single input takes the return below 11.3 [MODEL T6]. The three that move it most describe the road as it is today, namely how busy it is, how long a stop lasts and how often one happens. All three can be measured in shadow mode before a city pays anything. The inputs that describe PRAVAH's own performance, its clearance minutes and its map alerts, move the answer much less. The product can therefore miss its own targets somewhat without losing the case, but most of the value rests on conditions the team has not observed.

The rows for licence price and turn-taking recovery matter for negotiation and design. Even at a ₹3 lakh licence the base ratio stays above 20 [MODEL T6] [ASSUMP A27]. Even if turn-taking recovers the low end of its range, the pilot ratio hardly moves, because merges are a small share of benefit [MODEL T6].

### 26.3 What the tornado cannot show

A one-at-a-time test misses joint effects, which is why the bear case is much lower than any single tornado bar. The test also holds the structure of the model fixed. It does not ask whether the alerts are accurate, whether officers approve them, whether a crane is free, or whether the city would have improved clearance without PRAVAH.

The missing city baseline is the largest of these. Delhi approved an intelligent traffic management system worth ₹1,789.52 crore in September 2026 that includes incident detection [S1805]. If that system alone shortens blockages, the minutes PRAVAH can claim shrink. The pilot must therefore measure the change at PRAVAH sites against similar sites without it.

Five questions decide whether the model survives contact with the road, and each has a pilot measurement.

| Question | Measurement | What it replaces |
|---|---|---|
| How long does a stop block a lane today | Event log from stop to lane open | [ASSUMP A12] |
| How often does a stop happen | Camera count per segment per week | [ASSUMP A11] |
| How busy is the stretch | Peak and off-peak vehicle counts | [ASSUMP A08] |
| Does demand reach the merge threshold | Peak counts at each merge | [ASSUMP A02] |
| Did clearing get faster because of PRAVAH | Matched sites without PRAVAH | A baseline the model does not have |

### 26.4 What would stop the case

The team will treat any of three findings as a reason to change the plan. If the shadow log shows that most stops are already cleared in about 20 minutes, the clearing benefit largely disappears. If counts show demand well below capacity at the chosen merges, no barrier is installed. If officers reject most suggestions, the product is a detector that adds work, and the deployment stops.

## §27 Four paying layers add up to a ₹276 crore total market and a ₹36 crore serviceable one

The market is built from counts of places and jobs multiplied by a price. No analyst forecast for intelligent transport is used as a PRAVAH market, because those figures cover cameras, signals, civil work and more.

### 27.1 The method

Each layer is a count times a price, and three of the four prices are assumptions.

| Layer | Unit sold | Price | Serviceable count | Basis |
|---|---|---|---|---|
| Cities | A choke site a year | ₹1.875 lakh, licence plus barrier kit margin | 1,129 sites in 7 cities | [ASSUMP A41] [ASSUMP A43] [ASSUMP A44] |
| Highways | A km a year | ₹30,000 | 3,052 km | [ASSUMP A46] [ASSUMP A48] [S1615] |
| Maruti | An assisted breakdown | ₹150 | 46,080 a year | [ASSUMP A50] [ASSUMP A52] |
| Tow and JCB | A booked job | ₹100 | 4.5 lakh a year | [ASSUMP A54] [ASSUMP A56] |

The city price is the ₹1.8 lakh licence plus a barrier kit margin of ₹1.5 lakh at one site in four, spread over a 5 year contract [ASSUMP A27] [ASSUMP A43] [ASSUMP A44].

### 27.2 Market by layer

Highways make up more than half of the total market and only about a quarter of the serviceable one.

| Layer, ₹ crore a year | TAM | SAM | SOM, year 3 | Table |
|---|---|---|---|---|
| Cities, by sites | 101.2 | 21.2 | 3.8 | [MODEL T7] |
| Highways, by km | 157.9 | 9.2 | 0.9 | [MODEL T7] |
| Maruti, by assists | 1.7 | 0.7 | 0.2 | [MODEL T7] |
| Tow and JCB, by jobs | 15.0 | 4.5 | 0.5 | [MODEL T7] |
| Total | 276 | 36 | 5.3 | [MODEL T7] |

SAM is the serviceable part of the total, and SOM is what we think could be won by year 3. Cities carry most of the serviceable and obtainable value, so the city sale decides the business.

### 27.3 City counts

Two of the seven city counts are sourced, and five are assumptions.

| City | Serviceable sites | Status |
|---|---|---|
| Delhi | 233 | Police congestion locations, March 2025 [S1612] |
| Bengaluru | 246 | Junctions under severe pressure, trade press [S1613] |
| Mumbai | 200 | [ASSUMP A41] |
| Hyderabad | 150 | [ASSUMP A41] |
| Chennai | 120 | [ASSUMP A41] |
| Pune | 120 | [ASSUMP A41] |
| Gurugram | 60 | [ASSUMP A41] |
| Total | 1,129 | Of which 479 counted |

The total market assumes 5,400 sites across the cities notified for camera enforcement, which comes from about 240 sites in 7 large cities plus 30 in each of 125 others [ASSUMP A40]. The 132 city count is sourced [S019]; the sites per city are not. At 3,500 sites instead, the city layer of the total market would be about ₹66 crore rather than ₹101 crore [ASSUMP A40].

### 27.4 Highways, Maruti and tow operators

The highway total uses 52,647 km on which the government has said it plans traffic management systems, which is a plan and not installed road [S1614]. The serviceable figure uses 3,052 km of operating access-controlled corridors [S1615]. No awarded per-km price for such a software layer was found, so ₹30,000 is an assumption [ASSUMP A48].

The Maruti layer is small by construction. Maruti reports that its Quick Response Teams handle more than 9,600 breakdowns a month, about 1.15 lakh a year [S1600]. An earlier planning figure of 10 lakh calls was about nine times too high and was replaced. At ₹150 an assist the whole layer is under ₹2 crore a year [ASSUMP A52].

The tow layer rests on the weakest count. Only Delhi has a figure, 1,60,799 vehicles towed by traffic police in 2023, read as a search extract and mostly for parking [S1618]. The national figure of 15 lakh jobs is scaled from that single point [ASSUMP A53].

### 27.5 Revenue over five years

Revenue grows from ₹0.50 crore in year 1 to ₹22.50 crore in year 5 in the base plan [MODEL T8].

| Year | Cities | Highways | Maruti | Tow and JCB | Total, ₹ crore | Table |
|---|---|---|---|---|---|---|
| 1 | 0.49 | 0.00 | 0.00 | 0.01 | 0.50 | [MODEL T8] |
| 2 | 1.50 | 0.18 | 0.04 | 0.12 | 1.84 | [MODEL T8] |
| 3 | 3.75 | 0.90 | 0.18 | 0.45 | 5.28 | [MODEL T8] |
| 4 | 8.44 | 2.40 | 0.38 | 1.20 | 12.41 | [MODEL T8] |
| 5 | 15.00 | 4.50 | 0.60 | 2.40 | 22.50 | [MODEL T8] |

Behind these sit site ramps of 26, 80, 200, 450 and 800 city sites and highway ramps of 0, 60, 300, 800 and 1,500 km [ASSUMP A57] [ASSUMP A58]. Year 5 needs about 7 in 10 of all serviceable city sites in the seven cities, which is ambitious for a public buyer [ASSUMP A57].

Year 1 revenue is overstated in the model. The pricing table offers a free 90 day pilot on 26 sites, yet the year 1 city revenue of ₹0.49 crore equals 26 sites at the full price [MODEL T8] [MODEL T10]. Year 1 revenue should be read as zero from the pilot sites unless they convert to paid contracts within the year.

## §28 A ₹1.8 lakh site licence gives a city contract 31% gross margin in year 1 and 60% in year 3

The price has to satisfy two tests at once. It must be small against the benefit a city receives, and large enough to pay for compute, support and a long public sale.

### 28.1 Four ways to pay

The pilot is free, and each later tier charges the party that gains from that service.

| Tier | Price | Unit | Table |
|---|---|---|---|
| Pilot | ₹0 | 90 days, 26 sites, shadow mode | [MODEL T10] |
| Site | ₹1.8 lakh | Per merge or segment a year, hosting included | [MODEL T10] |
| Highway | ₹30,000 | Per km a year, stopped-car help | [MODEL T10] |
| Assist | ₹150 | Per breakdown routed for Maruti | [MODEL T10] |

Tow and JCB operators would pay ₹100 for a job booked through the app [ASSUMP A56]. None of these prices has been tested with a buyer. The team has no letter of intent and no quote from any authority.

### 28.2 The licence against outside prices

The site licence sits above analytics-only prices and below the all-in cost of a camera enforcement system.

| Comparator | Annual figure per location | What it includes | Source |
|---|---|---|---|
| PRAVAH site licence | ₹1.8 lakh | Cause finding, dispatch workflow, log, hosting | [ASSUMP A27] |
| Analytics vendor price pages, 3 cameras | About ₹29,000 to ₹90,000 | Video analytics only, vendor-reported | [S1624] |
| Karnataka tender, per location | About ₹8.1 lakh | Cameras, enforcement licences, 5 years maintenance, GST | [S1619] |

The Karnataka figure is team arithmetic on a tender estimate of ₹10.16 crore before GST for 25 locations, and its scope is enforcement, not clearance [S1619]. The comparison with analytics vendors is the harder one. A city can ask why it should pay 2 to 6 times the price of camera analytics. The answer has to be the dispatch workflow, the clearance log and the confirmation that the lane reopened, and the pilot must show that these are worth the difference [S1624] [ASSUMP A27].

### 28.3 Unit economics of one city contract

A city contract is planned at 100 sites for 5 years [ASSUMP A61] [ASSUMP A63].

| Measure | Value | Table |
|---|---|---|
| Annual contract value | ₹1.80 crore | [MODEL T9] |
| Compute per site, year 1 and year 3 | ₹1.05 lakh and ₹0.53 lakh | [MODEL T9] |
| Support cost per site a year | ₹20,000 | [ASSUMP A64] |
| Gross margin, year 1 | 31% | [MODEL T9] |
| Gross margin, year 3 | 60% | [MODEL T9] |
| Cost to win one city | ₹60 lakh | [MODEL T9] |
| Payback after go-live | 13.1 months | [MODEL T9] |
| Lifetime value over 5 years | ₹4.06 crore | [MODEL T9] |
| Lifetime value to acquisition cost | 6.8 times | [MODEL T9] |

The ₹60 lakh cost of winning a city is ₹30 lakh of presales work and ₹30 lakh for the free pilot [ASSUMP A62]. Year 1 margin is thin because compute takes more than half of the licence [MODEL T9]. The improvement to 60% depends on serving twice as many camera streams on one GPU through smaller number formats and batching, which is untested [MODEL T9].

The lifetime value is generous. It applies no discounting, assumes no city leaves and assumes all 100 sites go live at once [MODEL T9]. It also takes gross margin as the only cost after winning the city, leaving out product development and company overheads. The payback of 13.1 months starts at go-live, not at the first meeting [MODEL T9]. For a government buyer, the time before go-live may be much longer than the payback itself, and no sourced sales-cycle length was found.

Software-as-a-service benchmarks do not help here. A 2026 table of Indian business software firms gives acquisition costs of a few lakh and payback of 10 to 20 months [S641], but those firms sell to private buyers. A city sale with a free pilot works differently, so we do not use those figures to support ours.

### 28.4 Margin sensitivities

Three assumptions decide the margin, and none has a quote behind it.

| Assumption | Base | Range in the model | Effect if worse | Tag |
|---|---|---|---|---|
| Streams per GPU | 12 | 6 to 24 | Halving doubles compute per site | [ASSUMP A25] |
| GPU rent a month, ₹ | 35,000 | 20,000 to 50,000 | Raises compute in proportion | [ASSUMP A26] |
| Camera streams per site | 3 | 2 to 6 | Doubling doubles compute | [ASSUMP A24] |

If streams per GPU fell to 6 with everything else unchanged, compute would be ₹2.10 lakh a site, above the ₹1.8 lakh licence, and year 1 gross margin would turn negative [ASSUMP A25]. That is the clearest single threat to the business case. Measuring streams per GPU on the actual model is a Round 2 task with a direct price consequence.

### 28.5 The highway price problem

The highway tier does not yet pass its own value test. The model's only highway benefit is shorter waiting: 2,500 person-hours per 100 km a year [MODEL T5]. At ₹120 a person-hour that is ₹3 lakh per 100 km, or about ₹3,000 per km [MODEL T5] [ASSUMP A16]. The proposed price is ₹30,000 per km a year, about 10 times the modelled time benefit [ASSUMP A48].

The benefit model leaves out things a highway authority values, such as the queue behind a stopped vehicle, secondary crashes and the safety of people standing on the shoulder. We have not modelled any of them, so we cannot claim them. The 2023 national standard for highway traffic management already calls for cameras every kilometre that detect stalled vehicles [S1225]. On such stretches PRAVAH would add only dispatch and follow-up, which makes a high price harder still. The highway tier should be repriced or shown as an option without revenue until a highway operator states what clearance is worth to it. Removing it would take ₹4.50 crore out of the ₹22.50 crore planned for year 5 [MODEL T8].

### 28.6 Who actually signs

A young company is unlikely to win an urban tender alone. The Karnataka tender asks for ₹48 crore of annual turnover in 2 of 5 years, a similar earlier project and installed violation licences [S1619]. Startup procurement rules can relax turnover and experience conditions at the buyer's discretion [S1620]. The Smart Cities Mission formally ended on 31 March 2025, so its capital budget is not an open source of funds [S1621].

The realistic routes are three. First, a free shadow pilot with Delhi Traffic Police on feeds it already holds. Second, a module sold under a prime integrator of city traffic systems. Third, a sub-vendor role to a highway operator's traffic management package, aligned with the unified highway software interfaces [S1622] [S1623]. None of the three has been approached.

## §29 Only the PRAVAH design claims all 4 clearance steps, and Maruti fits as a help partner more than as a payer

Competition is judged on four jobs: finding the cause, getting it cleared, controlling a merge and confirming that traffic moved again. The ratings are the team's reading of public material. A "No" means no public evidence was found, not that a supplier cannot do it.

### 29.1 Parity grid

The incumbents see well and stop short of the clearance loop.

| Player | Finds cause | Gets it cleared | Controls merges | Confirms the loop | Evidence |
|---|---|---|---|---|---|
| PRAVAH, design only | Yes | Yes | Yes | Yes | Not built |
| City traffic system vendors | Part | No | No | No | Stationary-vehicle and incident detection [S1605] [S1606] |
| Google Maps | Part | No | No | Part | Police closure feeds in 18 cities and user reports [S1607] [S1608] |
| Highway traffic management | Part | Part | No | Part | Stalled-vehicle detection and patrol alerts [S1609] |
| Towing apps | No | Yes | No | No | On-request towing [S1610] |

PRAVAH's row is a promise and the others describe products in use. Any of the first three could add dispatch. A large integrator already holds the control room, the cameras and the contract, which is why PRAVAH aims to sit on top of such systems and not to replace them.

### 29.2 Five forces

Buyer power is the strongest force on this market.

| Force | Strength | Reason |
|---|---|---|
| Buyer power | High | Few public buyers, tender rules, long approvals |
| Rivalry | Medium | Integrators and map firms overlap on detection |
| Threat of new entrants | Medium | Models and trackers are public; access to control rooms is not |
| Threat of substitutes | High | A constable, a phone call or an existing system feature does the same job |
| Supplier power | Medium | Camera owners and map platforms control the inputs and outputs |

The most serious substitute needs no new spending. A control room that watches its screens and phones a crane can do much of what PRAVAH proposes. The case for software is consistency across many cameras and many hours, plus a record of what happened. The pilot has to show that consistency in minutes.

### 29.3 Seven Powers test

Hamilton Helmer's 7 Powers asks what would let a business keep its margin once rivals copy it. PRAVAH holds none today. Three could be built.

| Power | How it might arise | What would defeat it | Verdict |
|---|---|---|---|
| Cornered resource | A record of why each site jams and what cleared it | The city owns the data and may share it with anyone | Weak unless contracts give use rights |
| Process power | Clearance practice tuned over many events | Copied by a vendor with access to the same room | Possible after years |
| Switching costs | Site masks, thresholds and desk habits built per city | A tender re-run every 5 years | Moderate |
| Scale economies | Shared model training across cities | Public models narrow the gap | Weak |
| Network economies | More tow crews attract more jobs | Existing towing firms already have networks | Weak |
| Counter-positioning | A layer sold per site where integrators sell large systems | An integrator adds a cheap module | Weak to moderate |
| Brand | Trust from a respected partner | None yet | Not present |

The cause record is the least secure of these. The data belongs to the public body whose cameras produced it, and privacy law applies to plate images. The team should not claim ownership of a jam atlas. It can claim the know-how to build one, and ask for the right to use anonymised, site-level results.

### 29.4 Where PRAVAH differs

PRAVAH raises some factors and drops others compared with a large city traffic system.

| Action | Factor |
|---|---|
| Eliminate | New cameras and new signal hardware at most sites |
| Reduce | Capital cost and installation time per site |
| Raise | Minutes from stop to dispatch; confirmation that the lane reopened |
| Create | A cause label on every jam; one-tap approval; a clearance log |

The claim of novelty is limited to this combination: a camera trigger, a named cause, a proposed fix, officer approval and a confirmed clearance, with alternating turns at merges. Our search was narrow, so the wording is "new for this combination", with no claim of being first.

### 29.5 Why Maruti: 6,000+ service touchpoints and 9,600 breakdowns a month

Maruti Suzuki already answers stranded drivers at scale. PRAVAH is designed to learn of a stopped car before the phone call and to suggest the nearest help.

### 29.6 What Maruti has today

Each asset below is reported by the company. None has been offered to PRAVAH.

| Asset | Scale | Possible use | Source |
|---|---|---|---|
| Service touchpoints | 6,000+ as of 9 July 2026, in 3,000+ cities and towns | Nearby help for breakdowns | [S1601] |
| Quick Response Team vehicles | 811 in 457 cities | First responder for a stopped Maruti car | [S1600] |
| Breakdowns handled | 9,600+ a month | Volume for a dispatch trial | [S1600] |
| Roadside assistance | Round the clock, by app or phone, with towing | The existing call path to plug into | [S1603] |
| Suzuki Connect | Car assistance call, alerts to emergency contacts | A proposed consent-based feed | [S1604] |
| Traffic cameras in Gurugram | About 400 at 23 junctions, 1,000 more planned | A possible second pilot geography | [S1822] |
| Accelerator programme | Paid proof of concept route for startups | A route to a first paid test | [S645] [S646] |

The company report gives 806 quick-response vehicles on one page and 811 on another [S1600], so any slide that needs a figure should say more than 800. Public material on Suzuki Connect shows no automatic feed of a stopped car or hazard lights to a third party [S1604]. Such a feed is a proposal that needs product work and the owner's consent.

### 29.7 What Maruti would get

The value to Maruti is service quality and learning, not licence revenue.

| Gain | How it would show | Measure in a trial |
|---|---|---|
| Faster help for its drivers | Camera or car signals reach the response team sooner | Minutes from stop to arrival |
| Better use of response vehicles | Road-time ranking picks the nearer unit | Kilometres per assist |
| A visible road safety and mobility contribution | Fewer long blockages near pilot sites | Clearance minutes against matched sites |
| Insight into where cars stop | Site-level breakdown patterns, without identity | Count by site and vehicle class |

A trial would compare assisted breakdowns with and without a PRAVAH alert in the same area and period. The modelled Maruti revenue layer is under ₹2 crore a year at full serviceable reach and far less at year 3 [MODEL T7]. A deck that presented Maruti as a major payer would overstate it.

### 29.8 Why a carmaker rather than a signal vendor

Three reasons apply. A breakdown is a carmaker's customer moment, and Maruti already runs the response. Camera-based help treats a 2010 car and a 2026 car alike, so it does not depend on the car being connected. And Maruti has already funded traffic camera systems in Gurugram, reported at about ₹75 crore of social responsibility spending across two phases [S1822].

Three reasons cut the other way. A carmaker may not want to be seen directing traffic or operating barriers. Helping every stopped vehicle, whatever its make, may not fit a brand programme. And Maruti may prefer to build any car-side feed itself. PRAVAH's answer is to keep the barrier and the police interface with the public authority, and to offer Maruti only the help side of the loop.

### 29.9 The ask

The request to Maruti is small and testable: a mentor from the service and connected-car teams during Round 2, a discussion on a consent-based breakdown signal, and consideration for an Accelerator proof of concept after the finale [S645]. The team asks for no funding in Round 1 and claims no agreement.

## §30 Roll out from 26 Delhi sites to the 132 camera cities in 3 horizons and 3 state waves

PRAVAH starts with 26 sites in North-West Delhi: 6 jam points to survey for merge control and 20 corridor segments for blockage clearing [ASSUMP A32] [ASSUMP A33]. It grows only after the stage before it has passed a written gate. Dates, site counts and gates in this section are the team's plan, and no city, ministry or company has agreed to any of them.

The six candidate points are Mukarba Chowk, Madhuban Chowk, Britannia Chowk, Peeragarhi, Azadpur Chowk and Netaji Subhash Place. Each appears as a jam point in a police list or a news report [S1005]. No source shows that merging causes the jam at any of them, so the first job of the pilot is a survey that records the cause at each point before any barrier is discussed. Netaji Subhash Place rests on the thinnest evidence, a single rain-day report [S1006].

### 30.1 Horizons and gates

Each horizon has one gate, and a missed gate holds the rollout where it is.

| Horizon | Window | Scope | Gate to pass (TARGET) | What stops it |
|---|---|---|---|---|
| H1 pilot | Dec 2026 to Jun 2027 | 26 sites in Delhi, shadow mode then live dispatch; tow crews on the app | Jam minutes down 30% at pilot sites | No police partner, or no camera access |
| H2 city | 2027 to 2028 | Delhi plus two metros; barrier kits at merges that pass the survey; Maruti assist routing | 2 paying cities | No legal permission for barriers, or no buyer |
| H3 national | 2029 to 2031 | The 132 camera cities, highway corridors, a national jam atlas | Every logged jam carries a cause | Cause log too thin to compare cities |

The 132 camera cities are those notified for electronic monitoring under Rule 167A [S019]. A notification shows that a city is expected to run enforcement cameras. It does not show that the cameras cover its jam points or that the feeds can be shared.

The H1 gate needs a measured baseline. The model assumes a lane stays blocked for 45 minutes today and 20 minutes with PRAVAH [ASSUMP A12] [ASSUMP A13]. Neither figure has been measured at a pilot site. The Delhi Transport Corporation (DTC) already sets a 15 minute removal target for its own broken-down buses [S1823], while a 2018 report said removal often took two hours [S1205]. The first eight weeks of H1 should therefore log the real minutes by vehicle type before any change is claimed (DESIGN).

### 30.2 Order of switching on inside the pilot

Inside H1 the system gains authority one step at a time, and the barrier comes last.

| Step | What PRAVAH may do | Evidence needed to move on (TARGET) | Who decides |
|---|---|---|---|
| 1 Survey | Record video where the camera owner allows; count causes by hand and by software | Cause log for each of the 26 sites | Traffic police and team |
| 2 Shadow | Propose fixes that no one acts on; compare with what officers did | Proposals agree with the officer in most cases; false alerts counted | Duty officer |
| 3 Dispatch | Officer approves tow or crane calls through the screen | Camera detection is faster than the first phone call | Police control room |
| 4 Map alerts | Post approved closures through a partner programme | A map partner accepts the applicant city | City or police as applicant |
| 5 Light-only merge | Turn-taking with red and green lights or advice to a constable | Twin and field observation both show less delay | Competent authority |
| 6 Barrier | Arms added at one surveyed merge | Written permission, bench safety tests, a marshal on site | Competent authority and police |

A site can stop at any step and still return value from the steps below it. Most of the modelled pilot benefit comes from faster clearing, ₹17.85 crore a year, against ₹4.99 crore from merges and ₹1.54 crore from map alerts [MODEL T4]. If a barrier is never permitted, the largest part of the case remains.

### 30.3 State waves

States enter in three waves, ordered by where camera networks and choke-point lists are easiest to reach (team judgement).

| Wave | Year | States and union territories | Entry logic |
|---|---|---|---|
| 1 | 2027 | Delhi, Haryana | Pilot city and the neighbouring Gurugram camera network |
| 2 | 2028 | Karnataka, Maharashtra, Telangana, Tamil Nadu, Uttar Pradesh | Large metros with command centres |
| 3 | 2029 on | Gujarat, Rajasthan, West Bengal, Punjab, Kerala, Madhya Pradesh, Andhra Pradesh, Odisha, Bihar, Chandigarh | Follow once two cities have paid |

The serviceable market is built from seven cities, Delhi, Bengaluru, Mumbai, Hyderabad, Chennai, Pune and Gurugram, with 1,129 choke-point sites between them [ASSUMP A41]. Only the Delhi count of 233 and the Bengaluru count of 246 come from published lists [S1612] [S1613]. The other five are team estimates [ASSUMP A41].

Maruti Suzuki already pays for road cameras in Gurugram through its corporate social responsibility (CSR) programme: 400 cameras at 23 junctions, with 1,000 more planned and about ₹75 crore across both phases [S1822]. That makes Gurugram a natural second site in wave 1. No access to those cameras has been requested or offered.

### 30.4 Site and revenue ramp

The base case adds sites from 26 in year one to 800 in year five, and total revenue rises from ₹0.50 crore to ₹22.50 crore [MODEL T8].

| Programme year | City sites | Highway km | Maruti assists | Tow and JCB jobs | Revenue, ₹ crore [MODEL T8] |
|---|---|---|---|---|---|
| Y1 | 26 | 0 | 0 | 1,500 | 0.50 |
| Y2 | 80 | 60 | 3,000 | 12,000 | 1.84 |
| Y3 | 200 | 300 | 12,000 | 45,000 | 5.28 |
| Y4 | 450 | 800 | 25,000 | 1,20,000 | 12.41 |
| Y5 | 800 | 1,500 | 40,000 | 2,40,000 | 22.50 |

The volumes in the table are planning ramps [ASSUMP A57] [ASSUMP A58] [ASSUMP A59] [ASSUMP A60]. Year one books the 26 sites at a full licence although the pilot tier is free for 90 days, so the first-year figure is an upper value [ASSUMP A57]. Year five holds 800 sites against a serviceable pool of 1,129 [ASSUMP A57].

### 30.5 Stop rules

Each module has a result that ends it, written before the pilot so that no one moves the line afterwards (DESIGN).

| Module | Stop it when | What stays |
|---|---|---|
| Merge control | Turns do not reduce delay in the calibrated twin and in shadow observation | Cause log and map alerts at that point |
| Barrier arms | Any injury, or a failed presence check in testing | Light-only turns or constable advice |
| Dispatch | Officers reject most proposals, or detection is no faster than a phone call | Cause log |
| Map alerts | No map partner accepts the city | Dispatch and log |
| Highway help | The stretch already runs camera detection linked to patrols | Nothing is added there |
| Whole programme | Measured pilot benefit does not cover measured cost | Published findings and the data returned to the city |

The highway row reflects a standard that already exists. The National Highways Authority of India (NHAI) specification of 2023 for advanced traffic management systems (ATMS) calls for cameras every 1 km that detect accidents and stalled vehicles [S1225]. PRAVAH has a highway role only where that equipment is absent, or where dispatch and clearance after detection are still handled by hand.

## §31 Build a software prototype in 11 days, 2 to 12 December, and report what is cut

Round 2 asks for a prototype, an updated deck and a demonstration video, with a midpoint review on 7 and 8 December and the finale on 12 December. The whole prototype is software and runs on one laptop with an i5 processor, 16 GB of memory and an RTX 3050 graphics card with 4 GB (TARGET until measured). No barrier hardware, live city feed, police system or map partnership is part of Round 2.

### 31.1 Day plan

The plan runs detection and the merge twin in parallel from the first day, so that the two longest pieces cannot block each other.

| Days (December) | Work package | Output the team can show | Check at the end (TARGET) |
|---|---|---|---|
| 2 | Setup and data pulls | UVH-26 images, public clips, OpenStreetMap extract on disk | Each licence recorded |
| 2 to 3 | Delhi merge twin | SUMO network of one merge with mixed vehicles | Simulation runs with no teleporting vehicles |
| 3 to 4 | Detection and tracking | Boxes and track ids on recorded video | 15 frames a second or better on the laptop |
| 4 to 5 | Stop timer and queue meter | A stopped vehicle flagged and a queue length drawn | Stop found within 2 minutes in 90% of test clips |
| 4 to 7 | Merge timing agent | A learned policy and a fixed alternation to compare it with | Both run on the same seeds |
| 6 to 8 | Help ranking and app mock | Nearest tow or crane by road time | Nearest crew chosen in 95% of test cases |
| 7 | Midpoint review | Updated deck, one working path from clip to proposal | Gaps listed in writing |
| 7 to 9 | Command centre | Live map, one-tap approval, clearance log | Approval takes one tap and records name and time |
| 9 to 11 | Tests, evaluation, film | Report with failures as well as wins, recorded demo | Every metric rerun from a clean start |
| 12 | Finale | Seven-minute talk and five minutes of questions | Offline copy of every shot |

### 31.2 Packages and what each is allowed to claim

Each package ends in a measured number or an honest blank.

| Package | What it contains | Allowed claim after Round 2 | Claim that stays off limits |
|---|---|---|---|
| Perception | Detector, tracker, stop timer, queue meter | Accuracy on the clips tested | Accuracy on Delhi streets at night or in rain, if untested |
| Cause | Rules and a small classifier over track features | Share of test clips labelled correctly | Any rate for causes the clips do not contain |
| Merge | SUMO twin, fixed turns, learned policy | Delay in simulation over five seeds | Delay saved on a real merge |
| Dispatch | Road-time ranking, tow and JCB marketplace mock | Ranking quality on mapped test cases | That any tow operator has joined |
| Maps | Closure messages in Waze-style format, mock Mappls endpoint | That the message is well formed | That a map shows it |
| Highway | Stopped car with hazard lights on recorded clips | Detection on those clips | Coverage of any expressway |
| Govern | Approval queue, audit log, police-only owner lookup mock | That no action runs without approval | Access to the VAHAN register |
| Web and app | Command centre and help app | A working walkthrough | Field use by officers |

The detector starts from the released RT-DETRv2-S weights trained on the UVH-26 set of 26,646 Bengaluru camera images from the Indian Institute of Science (IISc) [S200] [S201]. The published score of 0.67 belongs to the larger RT-DETR-X model on cars, buses and trucks only, and the small model scores 0.5362 across all 14 classes [LIT S201]. The Round 2 report quotes whichever figure matches what was run.

### 31.3 Experiments and their baselines

Every result is compared with something a judge already understands (DESIGN).

| Experiment | Baselines | Measure | Pass (TARGET) |
|---|---|---|---|
| Merge control in the twin | No control and fixed alternation | Mean delay per vehicle, queue length | Learned policy beats fixed alternation, 95% confidence interval over 5 seeds |
| Stalled-vehicle detection | A timer on raw boxes without tracking | Share found, false alerts per hour of video | Found within 2 minutes in 90% of clips |
| Queue length | Hand-labelled frames | Error in metres | Within 15 m |
| Frame to alert | None | Compute time per stage | Under 200 ms of compute |
| Help ranking | Straight-line distance | Road time to site | Nearest crew chosen in 95% of cases |

The twin must also be run in the cases where turn-taking should fail: demand well below capacity, demand far above it, and a heavy two-wheeler share. A seed or a setting where turns make things worse is shown to the jury, because it marks where the control should stay off.

No published accuracy figure for camera queue length was found, so the 15 m figure is a threshold set by the team and nothing more (TARGET). The published stalled-vehicle score of 0.95 F1 comes from United States highway video and does not transfer to Indian junctions without a test [LIT S1416].

### 31.4 Cut order

When a day slips, work is removed in a fixed order, so the jury still sees a full path from camera to cleared road (DESIGN).

| Order | Cut | What replaces it |
|---|---|---|
| 1 | Highway hazard-light detection | A described extension with no claim |
| 2 | Help app screens beyond the tow request | A single request screen |
| 3 | Learned merge policy | Fixed alternation in the twin, reported as the controller |
| 4 | Queue length in metres | Queue shown as a count of stopped vehicles |
| 5 | Map message in two formats | One mock closure message |

Detection, the stop timer, the cause card, the approval step and the clearance log are never cut. Without them there is no product to judge.

## §32 Manage 20 risks by probability times impact, starting with a barrier arm over a rider

Probability and impact are scored from 1 to 5 by the team's judgement, with no field data behind them. A product of 12 or more is red, 8 to 11 is amber and 7 or less is green. Each risk has one control, so that an owner can be named for it.

### 32.1 Register

The six risks shown on the roadmap slide carry the same scores here, and fourteen more are added.

| ID | Risk | P | I | P × I | Status | One control |
|---|---|---|---|---|---|---|
| K01 | Barrier arm hits a rider | 2 | 5 | 10 | Amber | Arm lowers only on a clear gap seen by camera and presence sensor, and fails open |
| K02 | Wrong alert sends a crew to nothing | 3 | 3 | 9 | Amber | Officer approves every fix after seeing the frame |
| K03 | Owner privacy breach through plate lookup | 2 | 4 | 8 | Amber | Lookup by police only, with no name or address stored by PRAVAH |
| K04 | No law permits an automatic merge barrier | 3 | 4 | 12 | Red | Written police trial permit and legal review before any arm |
| K05 | Camera access refused | 3 | 4 | 12 | Red | Start on public and recorded clips and offer a free shadow pilot |
| K06 | Simulation result fails on the street | 3 | 4 | 12 | Red | Shadow mode first, with a stop rule at each step |
| K07 | Turn-taking pushes the queue back into another junction | 3 | 4 | 12 | Red | Cap on each red phase tied to the held queue length |
| K08 | Pilot points turn out not to be merge problems | 3 | 3 | 9 | Amber | Cause survey before any control design |
| K09 | No tow or crane can lift the vehicle in time | 4 | 3 | 12 | Red | Rank help by vehicle weight class, with coning and rerouting as fallback |
| K10 | Duty officer ignores or cannot keep up with proposals | 3 | 4 | 12 | Red | Rank cards by queue growth and expire stale cards |
| K11 | Night, rain, fog or glare cuts detection | 4 | 3 | 12 | Red | Low confidence raises a flag only, and barriers stay up |
| K12 | Map companies do not take the feed | 3 | 2 | 6 | Green | City or police applies to the partner programme |
| K13 | Delhi traffic system tender covers the same ground | 3 | 4 | 12 | Red | Sell dispatch and clearance on top of its detection |
| K14 | Startup fails tender turnover tests | 4 | 4 | 16 | Red | Join as a module under a prime integrator |
| K15 | Blockage demand or minutes are far below the model | 3 | 4 | 12 | Red | Measure both first and restate the return |
| K16 | Power cut or software hang with arms down | 2 | 4 | 8 | Amber | Roadside watchdog lifts arms and flashes amber |
| K17 | Cyber attack on the barrier controller | 2 | 5 | 10 | Amber | No direct internet control of arms, plus a physical key override |
| K18 | Liability for injury or wrong dispatch left open | 3 | 4 | 12 | Red | Pilot agreement assigns liability and requires insurance |
| K19 | Dispatch seen as favouring Maruti workshops | 2 | 3 | 6 | Green | Published ranking rule and a city-held list of empanelled operators |
| K20 | Parked-vehicle note read as a challan machine | 2 | 3 | 6 | Green | Simulated draft only, decided by an officer |

### 32.2 Where the red risks sit

Eleven risks are red, and they fall into four groups.

| Group | Red risks | What closes them | Earliest point it can close |
|---|---|---|---|
| Permission and law | K04, K18 | Written permit, legal opinion, insurance | Before step 6 of the pilot |
| Access and buying | K05, K13, K14 | A police partner and an integrator | Early H1 |
| Street behaviour | K06, K07, K11 | Shadow observation and stop rules | End of H1 |
| Operations and case | K09, K10, K15 | Measured clearance times and officer workload | First eight weeks of H1 |

None of these closes during Round 2. The prototype can show how each control would behave, and it cannot show that a police station will follow it.

### 32.3 The barrier risk in detail

The barrier is the most visible part of PRAVAH and the one most able to hurt someone. A barrier pole at a Punjab railway crossing broke and killed a motorcyclist in February 2018 [S1824]. Gurugram police trialled manual barriers with lane assignment near Ambience Mall from 9 October 2025, and the first day produced a queue several kilometres long [S1426]. That trial used a different control, yet it shows that a barrier placed without testing can make a jam.

The proposed arm sequence is amber, then red, then a pause, then the arm, with a camera and a loop or radar both confirming a clear zone (DESIGN, untested). The arm swings away on impact and fails to the open position on loss of power or signal (DESIGN). Powered barriers have a European safety standard, EN 12453, which the team has seen only in a summary [S1826]. An Indian standard for a traffic barrier of this kind was not found.

### 32.4 Controls against enforcement harm

A camera that triggers towing can be misused or simply wrong. Chandigarh traffic police sought to cancel 69 wrongly levied challans [S814], and a Srinagar court held police to approved electronic devices [S815]. PRAVAH therefore issues no penalty. It drafts a simulated note with the evidence frame, an officer decides, and a rejected proposal is logged with the officer's reason (DESIGN).

### 32.5 Risks no design change removes

Three risks stay open however the software is built. A road with eight or nine lanes narrowing to three, as Delhi Police described at the Barapullah flyover [S1802], is a design fault that turn-taking cannot widen. A city may own cameras that do not see its jam points. A public buyer may also take longer than the plan allows.

## §33 Meet 5 rule areas before live use: barriers, towing, owner lookup, data protection and camera evidence

This section records what the team read and what it did not. It is not legal advice, and a lawyer must confirm each point before a pilot.

### 33.1 Regulation matrix

Each rule area has one open question that blocks a specific pilot step.

| Area | Instrument read | What it appears to allow | Open question | Blocks |
|---|---|---|---|---|
| Barriers and signs | Motor Vehicles Act sections 115 and 116 [S1424] [S1425] | State Government or an authorised authority may restrict use and place traffic signs | Whether an automatic merge barrier falls under either | Barrier step |
| Removal of vehicles | Motor Vehicles Act sections 122, 127 and 201 [S1810] [S1808] [S1219] | Police-authorised removal of vehicles that obstruct or endanger | How a broken vehicle with its driver present is treated | Dispatch step |
| Owner lookup | MoRTH data sharing policy of 18 August 2025 [S1811] | Police get access to parameters required under law | Whether a lookup for a blocked lane qualifies | Owner call |
| Personal data | Digital Personal Data Protection (DPDP) Act sections 7 and 17 and Rules of November 2025 [S1812] [S1813] [S036] | Processing for State functions under law, and exemptions for notified bodies | The duties of a private operator working for police | Any live video |
| Camera evidence | Rule 167A and the standard operating procedure of 28 October 2025 [S019] [S020] | Electronic monitoring and enforcement with approved devices | Whether any PRAVAH frame may support a penalty | Penalty drafts |

### 33.2 Authority to restrict and signal traffic

Section 115 lets the State Government or an authority it authorises restrict the use of vehicles for public safety or convenience, and a restriction that lasts more than one month needs a Gazette notification [S1424]. Section 116 lets the same bodies erect traffic signs to regulate traffic [S1425]. The team's reading is that a permanent barrier would need an authorised authority and a notification, and that a short trial would need local publicity. The role of the road owner, whether Public Works Department (PWD), Municipal Corporation of Delhi (MCD) or NHAI, also has to be settled. No provision naming an automatic barrier for merge control was found.

### 33.3 Towing and removal

Section 127 allows a vehicle left unattended for ten hours or more to be removed on a police officer's authority, allows immediate removal of an abandoned, unattended or wrecked vehicle that creates a traffic hazard, and makes the owner liable for towing costs besides any penalty [S1808]. Section 122 bars leaving a vehicle where it causes danger or obstruction [S1810]. Section 201 sets a penalty of up to ₹500 for keeping a vehicle so as to impede traffic [S1219]. An older consolidated text shows ₹50 an hour, so the current figure should be checked against the Gazette [S1219].

A broken-down bus with its driver beside it is not abandoned. Dispatch in that case should rest on police traffic powers and the officer's approval, and counsel has to confirm that this is enough (DESIGN). Delhi Traffic Police publish towing charges for violations of ₹200 for a two-wheeler, ₹400 for a car, ₹1,000 for a light goods vehicle, ₹1,500 for a medium or heavy vehicle and ₹2,000 for a multi-axle trailer [S1220]. The value model counts no tow fee as income or benefit.

### 33.4 Owner lookup through VAHAN

VAHAN is the national vehicle register. The MoRTH policy of 18 August 2025 gives police and law enforcement access to the parameters required under law, and other recipients get narrower access on conditions [S1811]. A report of October 2026 says private sharing was discontinued from 1 October 2026 [S1240]. PRAVAH, a tow driver and Maruti therefore never query the register. The plate goes to the officer's screen, the officer calls the owner, and PRAVAH keeps no owner name, address or number (DESIGN).

### 33.5 Data protection

The DPDP Rules were notified on 14 November 2025 with phased commencement over 18 months, and the main duties are scheduled for about May 2027 [S036] [S037]. That date falls inside H1. The Act allows processing without consent for a State function under law [S1812] and lets the Central Government exempt notified State bodies on listed grounds [S1813]. Neither provision settles what a private operator may do with video of identifiable people.

| Data item | Purpose | Kept for (proposed) | Who can see it |
|---|---|---|---|
| Live video | Detect a stop or a queue | Not stored by PRAVAH | Camera owner |
| Event clip | Let the officer check a proposal | A short fixed period set in the pilot agreement | Duty officer, auditor |
| Number plate | Let police reach an owner | Until the event closes | Police only |
| Event log | Learn why jams start | Long term, with no identity | City, PRAVAH |
| App location | Send help to the caller | Until the job closes | Assigned crew, control room |
| Officer name and time | Account for each approval | As the city's audit rule requires | City auditor |

All retention rules above are design proposals (DESIGN). The pilot agreement should name the data fiduciary, the processor, the purpose and the deletion date.

### 33.6 Map feeds

A city that joins the Waze for Cities programme can send closures as a data feed [S1414]. The feed's full road-closed entry applies only when every lane is closed, and a partial blockage uses a lane-impact element [S1413]. Most PRAVAH events block one lane of two, so they would travel as lane impacts. Google says it works with traffic police in 18 cities on closures and disruptions [S1816], and Bengaluru Traffic Police signed an agreement with Mappls on 10 April 2024 [S1415]. A standing Delhi agreement with either was not found.

### 33.7 Procurement

Large intelligent traffic tenders set turnover tests that a student venture fails. A Karnataka tender for 25 locations asked bidders for ₹48 crore of turnover in two of five years and similar completed work [S1619]. Startup relaxations exist in public procurement [S1620], and the buyer has to choose to grant them. The Smart Cities Mission formally ended on 31 March 2025 [S1621], so no capital fund from it is assumed. The realistic route is a free shadow pilot, then a work order as a module under a prime integrator, and on highways a sub-contract to an ATMS operator [S1622].

## §34 Judge the pilot on 1 north-star number, 12 supporting measures and 3 gates

The north-star number is the median number of minutes from a vehicle stopping to the lane flowing again at pilot sites (TARGET). The same camera measures it before and after. It also moves the value case more than almost any other quantity: setting minutes blocked today to 30 or to 60 moves the pilot return from ₹14.2 to ₹49.4 per rupee [MODEL T6].

### 34.1 KPI tree

Each supporting measure has an owner and a definition that can show it failing.

| Branch | Measure | Definition | Owner | Target |
|---|---|---|---|---|
| See | Detection time | Stop begins to proposal raised | Perception | Within 2 minutes in 90% of clips (TARGET) |
| See | False alerts | Rejected or empty proposals per site per day | Perception | Baseline set in shadow mode (TARGET) |
| See | Missed stops | Stops found by hand that the system missed | Evaluation | Reported by condition (TARGET) |
| Find | Cause accuracy | Cause card matches the officer's finding | Cause finder | Baseline set in shadow mode (TARGET) |
| Approve | Approval time | Card shown to officer tap | Command centre | One tap, with time logged (TARGET) |
| Approve | Rejection rate | Share of cards rejected, with reason | Command centre | Reported weekly (TARGET) |
| Clear | Dispatch to arrival | Call sent to crew on site | Dispatch | Compared with the time logged today (TARGET) |
| Clear | Minutes blocked | Stop begins to lane flowing | Programme | 20 minutes against 45 assumed today [ASSUMP A13] |
| Merge | Delay per vehicle | Camera travel time through the merge | Merge control | Below no-control days (TARGET) |
| Merge | Held queue length | Longest queue behind a red arm | Merge control | Never past the marked limit (TARGET) |
| Safety | Arm contacts | Any contact between arm and person or vehicle | Safety owner | Zero, and one contact stops the module (TARGET) |
| Trust | Map alerts lifted on time | Alerts removed when flow returns | Maps | Every alert closed (TARGET) |

### 34.2 Gates

The three gates match the three horizons, and each needs a named piece of evidence.

| Gate | Passes when (TARGET) | Evidence file | If it fails |
|---|---|---|---|
| G1, end of H1 | Jam minutes at pilot sites down 30% against the logged baseline | Event log with camera frames | Hold at pilot scale and find the slow step |
| G2, end of H2 | 3 cities pay for the service | Signed work orders | Stay a module under one integrator |
| G3, end of H3 | Every logged jam carries a cause | The jam atlas | Publish what is covered and stop expanding |

A 30% cut is a smaller claim than the model's assumed move from 45 to 20 minutes, which is a cut of more than half [ASSUMP A12] [ASSUMP A13]. The gate is set lower on purpose, because the first measured baseline may already be better than 45 minutes.

### 34.3 What the pilot cannot prove

A pilot of 26 sites for a few months cannot show a change in deaths or injuries, and the model counts none. It cannot show that drivers across a city take a reroute. It can show minutes blocked, queue length and officer behaviour, which is enough to decide whether to continue.

### 34.4 Reporting rules

Every report separates measured, simulated and assumed numbers, shows the days where the system did worse, and states which sites were dropped and why. A number that comes from the twin is never written as a street result.

## §35 Test 59 numbered assumptions, starting with the 3 that move the return most

The register runs from A01 to A64. Codes A35 to A39 are not used in the frozen model, which leaves 59 entries. A01 to A34 drive the impact model, and A40 to A64 drive the market and unit economics. Where a value is anchored on a source, the source bears on the order of size and the exact value remains the team's choice.

The three widest swings in the pilot return come from corridor demand at a blockage (₹11.3 to ₹81.8 per rupee), minutes a lane stays blocked today (₹14.2 to ₹49.4) and blockages per segment a year (₹17.4 to ₹51.8) [MODEL T6]. The base return is ₹28.9 per rupee, with ₹3.0 in the bear case and ₹80.5 in the bull case [MODEL T4]. These three are measured first.

### 35.1 Impact model assumptions

Base values drive the headline, low and high drive the tornado, and bear and bull move all inputs together [MODEL T1].

| Code | Assumption | Unit | Base | Low to high | Basis |
|---|---|---|---|---|---|
| A01 | Merge capacity, free flow | veh/h | 3,000 | 2,400 to 3,600 | Team assumption, no site count |
| A02 | Peak demand over merge capacity | ratio | 0.96 | 0.95 to 1 | Anchor: peak volume above capacity on South Delhi roads [S1016] |
| A03 | Peak hours a day at the merge | h/day | 2 | 1 to 4 | Anchor: 4 hours of weekday peaks [S1015] |
| A04 | Off-peak demand over capacity | ratio | 0.6 | 0.5 to 0.7 | Team assumption |
| A05 | Capacity lost to disorderly merging | share | 0.08 | 0.05 to 0.15 | About 8% merge capacity difference at one Delhi-Gurgaon site [S1011] |
| A06 | Share of that loss turn-taking wins back | share | 0.4 | 0.3 to 0.8 | Not sourced; US ramp studies show recovery is possible [S1403] |
| A07 | Working days a year | days | 300 | 250 to 330 | Team assumption informed by an hourly traffic study [S1015] |
| A08 | Corridor demand at a blockage | veh/h | 2,400 | 1,800 to 3,000 | Anchor: junction approach volumes at Punjabi Bagh [S1224] |
| A09 | Corridor capacity, two lanes | veh/h | 3,600 | 3,400 to 3,800 | Team assumption |
| A10 | Capacity with one lane blocked | veh/h | 1,500 | 1,260 to 1,800 | US manual gives 1,260; base set higher, which lowers benefit [S1203] |
| A11 | Lane-blocking stops per segment a year | events | 100 | 50 to 200 | Anchor: goods vehicle breakdowns on one Bengaluru flyover corridor [S1213] |
| A12 | Minutes a lane stays blocked today | min | 45 | 30 to 60 | Anchor: about 40 minutes to attend a Delhi bus [S1204] |
| A13 | Minutes blocked with PRAVAH | min | 20 | 15 to 30 | Target; US patrols cleared 85% of blockages under 30 minutes [S1410] |
| A14 | Share of arriving traffic that reroutes on a map alert | share | 0.1 | 0 to 0.2 | US detector data, 4 to 22% [S1411] |
| A15 | Persons per vehicle, mixed traffic | persons | 1.6 | 1.3 to 2 | Team assumption |
| A16 | Value of travel time | ₹/person-h | 120 | 80 to 200 | Team assumption [ASSUMP A16] |
| A17 | Fuel burnt in a queue | L/veh-h | 0.6 | 0.4 to 0.9 | Team assumption |
| A18 | Fuel price | ₹/L | 95 | 90 to 105 | Team assumption [ASSUMP A18] |
| A19 | Shadow price of CO2 | ₹/t | 1,500 | 0 to 3,000 | Team assumption [ASSUMP A19] |
| A20 | Breakdowns per 100 km of expressway a year | events | 1,500 | 800 to 3,000 | No Indian count; under half the England rate [S1235] |
| A21 | Wait for help on an expressway today | min | 75 | 45 to 120 | No Indian source; weakest input |
| A22 | Wait for help with PRAVAH | min | 35 | 25 to 50 | No Indian source; target |
| A23 | People in a stranded car | persons | 2.5 | 2 to 3.5 | No occupancy survey; all-trip figure is lower [S1237] |
| A24 | Camera streams per site | streams | 3 | 2 to 6 | Team assumption |
| A25 | Streams one shared GPU serves | streams | 12 | 6 to 24 | Team assumption |
| A26 | Shared GPU cost | ₹/month | 35,000 | 20,000 to 50,000 | Anchor: published cloud GPU hourly price [S648] |
| A27 | PRAVAH licence per site | ₹/yr | 1,80,000 | 1,20,000 to 3,00,000 | Cross-check against a Karnataka tender [S1619] |
| A28 | Operations and approval desk share | ₹/yr | 1,00,000 | 60,000 to 1,50,000 | Team assumption [ASSUMP A28] |
| A29 | Two barriers, two lights, controller, install | ₹ | 8,00,000 | 5,00,000 to 15,00,000 | Boom and signal parts listed by vendors; the rest unpriced [S1422] |
| A30 | Barrier kit life | years | 7 | 5 to 10 | Vendor cycle rating is far above merge use [S1420] |
| A31 | Barrier upkeep a year, share of capex | share | 0.1 | 0.06 to 0.15 | Not sourced |
| A32 | Pilot merges | sites | 6 | 4 to 10 | Pilot design |
| A33 | Pilot corridor segments | sites | 20 | 10 to 30 | Pilot design |
| A34 | Demand share at which merging turns disorderly | ratio | 0.95 | 0.95 to 0.95 | Model threshold, held fixed |

### 35.2 Market and business assumptions

Each of these carries one value in the frozen model, so no tornado is run on them [MODEL T7].

| Code | Assumption | Unit | Value | Basis |
|---|---|---|---|---|
| A40 | City sites, total market | sites | 5,400 | Built on Delhi and Bengaluru counts [S1612] |
| A41 | City sites, serviceable in 7 cities | sites | Delhi 233; Bengaluru 246; Mumbai 200; Hyderabad 150; Chennai 120; Pune 120; Gurugram 60 | Two counts sourced, five estimated [S1612] |
| A42 | City sites won by year 3 | sites | 200 | Team assumption |
| A43 | Share of sites needing a barrier kit | share | 0.25 | Not sourced |
| A44 | Margin on one barrier kit | ₹ | 1,50,000 | Not sourced [ASSUMP A44] |
| A45 | Highway length, total market | km | 52,647 | Planned ATMS roadmap, not installed length [S1614] |
| A46 | Highway length, serviceable | km | 3,052 | Operational access-controlled length [S1615] |
| A47 | Highway length won by year 3 | km | 300 | Team assumption |
| A48 | Highway price | ₹ per km a year | 30,000 | No per-km licence price found [ASSUMP A48] |
| A49 | Maruti assist cases a year | cases | 1,15,200 | Maruti quick response cases times 12 [S1600] |
| A50 | Share of cases in PRAVAH areas | share | 0.4 | Not sourced |
| A51 | Cases routed in year 3 | cases | 12,000 | Team assumption |
| A52 | Fee per routed case | ₹ | 150 | Not sourced [ASSUMP A52] |
| A53 | Tow, crane and JCB jobs a year | jobs | 15,00,000 | Scaled from one Delhi towing figure [S1618] |
| A54 | Share of jobs serviceable | share | 0.3 | Not sourced |
| A55 | Jobs booked in year 3 | jobs | 45,000 | Team assumption |
| A56 | Fee per booked job | ₹ | 100 | Not sourced [ASSUMP A56] |
| A57 | City sites, years 1 to 5 | sites | 26; 80; 200; 450; 800 | Planning ramp |
| A58 | Highway km, years 1 to 5 | km | 0; 60; 300; 800; 1,500 | Planning ramp |
| A59 | Routed cases, years 1 to 5 | cases | 0; 3,000; 12,000; 25,000; 40,000 | Planning ramp |
| A60 | Booked jobs, years 1 to 5 | jobs | 1,500; 12,000; 45,000; 1,20,000; 2,40,000 | Planning ramp |
| A61 | Sites in one city contract | sites | 100 | Team assumption |
| A62 | Cost to win one city | ₹ | 60,00,000 | Not sourced; private software figures do not transfer [S641] |
| A63 | Contract length | years | 5 | Karnataka tender bundles 5 years [S1619] |
| A64 | Support cost per site a year | ₹ | 20,000 | Not sourced [ASSUMP A64] |

### 35.3 How the pilot tests the largest assumptions

Eight assumptions can be replaced by measurement inside the first horizon (DESIGN).

| Code | What the pilot records | Method | When |
|---|---|---|---|
| A08 | Vehicles arriving per hour at each blockage | Camera count during the event | From the first week of shadow mode |
| A12 | Minutes a lane stays blocked today, by vehicle type | Camera clock from stop to flow | Before any dispatch change |
| A11 | Lane-blocking stops per segment | Event log, checked by hand on sample days | Across the whole pilot |
| A03 | Hours a day each merge runs near capacity | Queue meter by hour | Survey step |
| A05 | Capacity lost when merging turns disorderly | Discharge counts with and without a queue | Survey step |
| A13 | Minutes blocked once approval is live | Same camera clock | Dispatch step |
| A14 | Share of traffic that takes a reroute | Counts on the main road and the detour | Map alert step |
| A27 | What a city will pay per site | Written quotation request to the buyer | End of H1 |

A measured value replaces the assumption in the model, the tables are rerun, and the headline changes even if it falls far below the figure in this document.

### 35.4 Demand pattern behind the blocked-lane result

The blocked-lane model holds arriving traffic constant at 2,400 vehicles an hour for every one of the 100 yearly events on a segment [ASSUMP A08] [ASSUMP A11]. A stop late at night, when arrivals fall below the 1,500 an hour that one open lane can pass, would leave no queue and earn no benefit [ASSUMP A10]. The base case therefore reads as 100 stops a year during busy hours. The pilot has to count busy-hour stops separately, and if only a part of all stops fall in busy hours, the blocked-lane benefit falls with that part (team reading of the model).

## §36 Forty jury questions have answers built on a base return of ₹28.9 per rupee and a bear return of ₹3.0

The pilot return is ₹28.9 for every rupee in the base case, ₹3.0 in the bear case and ₹80.5 in the bull case [MODEL T4]. Every answer below separates what a source says, what the model computes, what the team proposes (DESIGN) and what would have to be measured (TARGET). Where a fact was not found, the answer says so.

Five of the questions matter most and should be rehearsed until they can be answered without notes.

| Order to rehearse | Question | Why it matters | Opening line of the answer |
|---|---|---|---|
| 1 | Q1 on barrier safety | A hazard the team would be adding to the road | Yes, it is a new hazard and it is our first risk |
| 2 | Q12 on the Delhi traffic system | An approved programme that overlaps | We sit on top of its detection |
| 3 | Q25 on the return | The headline can look too large | It is a model output and the bear case is 3.0 |
| 4 | Q2 on legal power | Nothing ships without permission | We do not have it and do not claim it |
| 5 | Q40 on what was dropped | The brief asked for more areas | One area is not covered, and here is why |

### 36.1 Barrier safety, law and failure (Q1 to Q8)

**Q1. A barrier on a public road can hit someone. How is that not a new hazard?**
**Answer.** It is a new hazard, and it is the first entry in the risk register. A barrier pole at a Punjab railway crossing broke and killed a motorcyclist in 2018 [S1824]. The proposed rules are red light first, then a pause, then the arm, with a camera check and a physical presence sensor that must both show a clear zone, and an arm that fails to the open position (DESIGN, untested). No street arm moves until the logic passes tests in the twin and on a closed site.

**Q2. Who gives you the legal power to stop traffic with a barrier?**
**Answer.** PRAVAH has no such power and does not claim it. The Motor Vehicles Act lets the State Government or an authority it authorises restrict vehicle use and place traffic signs to regulate traffic [S1424] [S1425]. No provision naming an automatic merge barrier was found, so a pilot needs written permission from the competent state authority and the traffic police, plus legal review. Without it the same turn logic can run as lights only, or as advice to a constable standing at the merge (DESIGN).

**Q3. Two-wheelers will slip under or around the arm. What then?**
**Answer.** We expect some will, and we have no compliance data for Indian merge barriers. The camera check holds or lifts the arm whenever a rider is in the zone, so a violation costs flow and spares the rider (DESIGN). Arm length, a stop line set back from the arm and a constable during the first weeks are pilot design items. If weaving defeats the barrier at a site, that site drops to light-only control.

**Q4. What happens to an ambulance or fire engine at a lowered barrier?**
**Answer.** Both arms lift when an officer presses override, when an emergency vehicle is detected or on any fault (DESIGN). We claim no measured accuracy for emergency vehicle detection, so the manual override is the primary path. The approved Delhi traffic system lists green corridors for ambulances [S1805], and a merge controller should accept that signal where it is available.

**Q5. What happens in a power cut or when the software hangs?**
**Answer.** The proposed fail state is arms up, lights flashing amber and an alert to the control room (DESIGN). A watchdog in the roadside controller drops to that state without needing the server. The merge then behaves as it does today, so a failure removes the benefit and should not close a road. A bench test with the power pulled has to prove this before any arm goes outdoors (TARGET).

**Q6. Holding road 1 only moves the queue upstream. Do you not create a second jam?**
**Answer.** Turn-taking can spill a queue back, and that is why the queue camera caps each red phase and lifts the arm when the held queue reaches a marked limit (DESIGN). In the Twin Cities study, switching ramp meters off raised peak freeway travel time by 22% and cut throughput by 14%, with the ramp waits that disappeared already counted [LIT S1400]. That is United States freeway evidence with signals and no barriers, so the twin and the pilot have to show the same for an Indian merge.

**Q7. What is the evidence that taking turns beats drivers sorting it out themselves?**
**Answer.** The closest large test is ramp metering: Minnesota switched its meters off in 2000 and saw longer travel times, lower throughput and 26% more peak crashes [LIT S1400]. A study of a single merge found that the recovered outflow was not sustained beyond 13 minutes [LIT S1403], which we count against ourselves. We found no published trial of automatic alternating barriers at an Indian merge. The model assumes disorderly merging loses 8% of capacity and turns win back 40% of that loss, and the pilot measures both [ASSUMP A05] [ASSUMP A06].

**Q8. Barapullah is eight or nine lanes into three. No timing fixes a design fault.**
**Answer.** Correct, and Delhi Police described that narrowing in October 2026 [S1802]. Turn-taking can only protect the capacity the narrow section already has, and it cannot add lanes. Where demand stays far above capacity, PRAVAH reports the site for redesign and sends drivers elsewhere through map alerts (DESIGN). The log of how long and how often each merge chokes is evidence a road agency can use for that decision.

### 36.2 Towing, detection of causes and the overlap with Delhi (Q9 to Q14)

**Q9. Who pays for the tow truck?**
**Answer.** Where a police officer authorises removal under section 127 of the Motor Vehicles Act, the owner pays the towing costs besides any penalty [S1808]. Delhi Traffic Police publish charges for violation towing from ₹200 for a two-wheeler to ₹2,000 for a multi-axle trailer [S1220]. Who advances the money for a breakdown that breaks no rule has to be agreed with the city and the tow operator before a pilot. The value model counts no tow fee as income or benefit.

**Q10. No tow truck or crane is nearby, or it cannot lift the vehicle. Then your fix is gone?**
**Answer.** This happens: a Delhi Traffic Police alert of 17 October 2026 said a crane could not remove a loaded heavy vehicle [S1800]. PRAVAH reads the vehicle class from the camera and moves to the next step by weight, which is a heavier recovery unit, transfer of the load, or coning off and rerouting (DESIGN). It cannot create a crane that does not exist, and the 20 minute figure would be missed at that site [ASSUMP A13]. The log of unmet calls tells the city where to station one.

**Q11. DTC already promises to remove broken buses in 15 minutes. Where is your gain?**
**Answer.** DTC's May 2025 procedure sets removal within 15 minutes, a 5 minute response and teams at 30 locations [S1823]. That is a target; police data for 2022 to 2023 showed about 40 minutes just to attend a bus breakdown [S1204], and a 2018 report said removal often took two hours [S1205]. PRAVAH starts the clock from the camera instead of from a phone call and also covers trucks, cars and goods vehicles. Our 45 minutes today and 20 with PRAVAH are planning assumptions for mixed vehicles [ASSUMP A12] [ASSUMP A13].

**Q12. Delhi just approved ₹1,789 crore for intelligent traffic management. Why does anyone need PRAVAH?** [S1805]
**Answer.** The approval of 30 September 2026 covers adaptive signals at 1,092 locations, enforcement, and detection of congestion and road incidents on 42 corridors over 24 months [S1805]. PRAVAH does not duplicate its cameras, signals or detection. The published summary we read does not describe tow dispatch, turn barriers at merges or a log of clearance times, which is the layer we build. If the Delhi system delivers those too, our case in Delhi shrinks to integration work and we should say so.

**Q13. Why not adaptive signals, which everyone else is doing?**
**Answer.** The United States Federal Highway Administration (FHWA) gives poor signal timing 5% of congestion, against 40% for bottlenecks and 25% for incidents [S1000]. That is a national estimate for the United States, and the slide labels it that way. A breakdown or a choked flyover merge is also not something a green phase can remove. Adaptive signals still help at junctions, and PRAVAH is meant to sit beside them.

**Q14. Your headline data on causes is American. Why should it hold in Delhi?**
**Answer.** It may not, so the split is shown only as a pointer [S1000]. The Indian evidence we found counts incidents and not delay: breakdowns were 71% of road incidents logged in Bengaluru from February to April 2024, read from a search extract [S1017]. Indian roads also add waterlogging, processions and stopping at junction mouths, which the jam atlas is meant to count. The pilot logs causes at its sites for weeks before any control starts, and a small share for blockages and bottlenecks would move or stop it.

### 36.3 Cameras, operations and law on data (Q15 to Q21)

**Q15. Where do your cameras come from, and what about places with none?**
**Answer.** PRAVAH uses cameras that a city or police force already runs, under an agreement with that owner, and we have none today. Delhi's AI-enabled cameras are planned to rise from 209 to about 2,500 [S1806], and Maruti's CSR project in Gurugram has 400 cameras at 23 junctions with 1,000 more planned [S1822]. Many merges and most lanes have no camera, so PRAVAH is blind there. Citizen reports through the app cover part of the gap, and we do not claim full coverage.

**Q16. Night, rain, fog and glare will break your detector.**
**Answer.** These are the conditions where we expect accuracy to fall, and we have measured none of them. The detection set we use, UVH-26, is drawn from Bengaluru traffic cameras [S809], and we have not verified its night or rain share. Low confidence raises a flag for an officer and no automatic proposal, and barriers stay up (DESIGN). Round 2 reports night and rain results separately for any clips we can lawfully obtain (TARGET).

**Q17. A vehicle waiting at a red light is also still. How do you avoid false tow calls?**
**Answer.** A stop becomes a candidate only when one vehicle stays still in a moving lane while others pass or pile up behind it for a set number of minutes (DESIGN). A published system for stalled and crashed vehicles reports an F1 score of 0.95 on United States video [LIT S1416], and we have no figure for Indian junctions. No crew is sent until an officer has seen the frame and approved. Rejected proposals are logged and the false alert rate is published with the pilot results.

**Q18. An officer has no time to approve alerts all day. Will this be ignored?**
**Answer.** That is a real risk and we have no workload study. Proposals arrive ranked by queue growth, one cause per card, and stale cards expire (DESIGN). A merge session needs one approval to start and one override to stop, with no tap for each cycle. How many cards an officer can handle in a peak hour is a question in the Customer Validation Plan, which is planned and not yet run.

**Q19. Looking up an owner from a number plate is surveillance. Who is allowed to do it?**
**Answer.** Police do it, and PRAVAH, tow drivers and Maruti do not. The MoRTH data sharing policy of 18 August 2025 gives police and law enforcement agencies access to the parameters required under law, while other recipients get narrower access on conditions [S1811]. PRAVAH passes the plate to the officer's screen and keeps no owner name or address (DESIGN). Whether a lookup for a blocked lane falls inside that access is a legal review item before any pilot.

**Q20. Does this comply with the DPDP Act?**
**Answer.** We cannot certify that. The Act allows processing without consent for a State function under law [S1812] and lets the Central Government exempt notified State bodies on listed grounds [S1813], and neither removes the need to check each use. A private operator working for police needs a written processing contract, a stated purpose and a deletion period. We propose keeping event clips only, for a short fixed period, and counts without identity after that (DESIGN).

**Q21. Who owns the data and the jam atlas?**
**Answer.** The camera owner keeps the video, and owner records stay in the government register. We propose that the city owns the event log from its roads and that PRAVAH holds a licence to produce aggregated cause statistics with no identities (DESIGN). Nothing has been negotiated. Selling records about a person or a vehicle is excluded.

### 36.4 Map companies, the value case and the model (Q22 to Q27)

**Q22. How do you get closures into Google Maps when there is no open write API?**
**Answer.** The route is a partner programme. A government body joins Waze for Cities and sends closures as a feed [S1414], and the full road-closed entry applies only when all lanes are closed, so a one-lane block goes in as a lane impact [S1413]. Google separately says it works with traffic police in 18 cities on closures and restrictions [S1816]. The city or police must be the applicant, we have not applied, and we do not promise that a feed entry appears on Google Maps.

**Q23. Is Mappls an option, and does the product survive if the map companies say no?**
**Answer.** Bengaluru Traffic Police signed an agreement with Mappls in April 2024 for closure and incident data [S1415], and we found no standing Delhi agreement. If both map companies decline, tow dispatch, merge turns and the clearance log still work and only the reroute benefit is lost. Map alerts are the smallest part of the pilot benefit at ₹1.54 crore a year, against ₹17.85 crore for faster clearing and ₹4.99 crore for merges [MODEL T4].

**Q24. How many drivers will actually take the reroute?**
**Answer.** We do not know. The model uses 10% with a range from zero to 20% [ASSUMP A14], informed by United States detector data that found 4 to 22% diversion during freeway incidents [LIT S1411]. Zero sits inside the range on purpose, so the case can be read with no reroute at all, and at zero the pilot return is still ₹27.0 per rupee [MODEL T6].

**Q25. A return of ₹28.9 per rupee sounds too good. Why believe it?** [MODEL T4]
**Answer.** It is a model output on stated assumptions and nothing has been measured: ₹3.0 in the bear case, ₹28.9 in the base and ₹80.5 in the bull case [MODEL T4]. The largest swings come from corridor demand, minutes blocked today and blockages a year [MODEL T6], and none of the three is measured at a pilot site. The model also holds busy-hour traffic constant for every blockage [ASSUMP A08], which favours the result if many stops happen off peak. The pilot measures these first, and the headline is replaced by the measured figure even if it is far lower.

**Q26. Delay saved in a model is not money. Why should a city believe it?**
**Answer.** A city should read it as an estimate of social value and not as a saving in its budget. It rests on a value of travel time of ₹120 per person-hour with a range of ₹80 to ₹200 [ASSUMP A16]. The same run gives hours directly, 15.5 lakh person-hours a year in the base case [MODEL T4], so a juror can apply a different value. The queue arithmetic points the same way as the FHWA rule of about 4 minutes of delay for each minute a peak freeway lane is blocked [LIT S1406].

**Q27. Will a simulation result survive a real street?**
**Answer.** It may not, and we say so. The twin does not capture all two-wheeler weaving, driver disobedience or broken signals. The order is twin, recorded video, shadow mode where PRAVAH proposes and nothing is actuated, approved dispatch, and barriers last (DESIGN). Each step has a stop rule, and any gap between twin and street is reported as found.

### 36.5 Maruti, NHAI, rivals and liability (Q28 to Q34)

**Q28. Why should Maruti back this when it sells cars?**
**Answer.** A stopped car is both a customer problem and a traffic problem for a carmaker. Maruti already funds road cameras in Gurugram [S1822], runs quick response teams that handle 9,600 or more breakdowns a month with 811 vehicles in 457 cities [S1600], and has more than 6,000 service touchpoints [S1601]. We pitch it as dispatch partner and channel, since the routed-case revenue is only ₹0.2 crore of the year-3 obtainable market [MODEL T7]. This is our reading of fit, and Maruti has made no commitment to PRAVAH.

**Q29. Would public money not flow to Maruti's own tow and service network?**
**Answer.** Dispatch ranks every empanelled operator by road time and capability, and the ranking rule is published and logged (DESIGN). The camera treats every make and age of vehicle alike. Maruti's roadside help is offered to its own customers [S1821], so it cannot be assumed to attend other vehicles. The city decides who is empanelled.

**Q30. NHAI already runs 1033 and cameras that spot stalled vehicles. What do you add?**
**Answer.** NHAI's 2023 standard calls for cameras every 1 km that detect stalled vehicles and alerts that route patrols [S1225], and 1033 takes about 15,000 calls a day over 1.46 lakh km [S1226]. We claim no detection gap on those stretches. PRAVAH adds value only where that equipment is not installed, or in handing a detected stop into dispatch, owner contact and a confirmed clearance through 1033 (DESIGN). Our highway wait figures of 75 and 35 minutes have no Indian source and are labelled assumptions [ASSUMP A21] [ASSUMP A22].

**Q31. Camera vendors can add a stopped-vehicle rule in a month. What is your moat?**
**Answer.** A stop alert on its own is no moat, and it is not new: vendors list stationary-vehicle detection [S1605] and published research detects stalls in video [LIT S1416]. The harder part is the chain from cause to the right helper, officer approval, camera confirmation and a log of causes by spot. That log builds with use, though a city can ask for it to be portable. Our claim is "new for this combination", from a limited search, and no stronger.

**Q32. Can someone hack the system, drop the barriers and stop a city?**
**Answer.** Any connected actuator can be attacked, and we have run no security assessment. The proposed controls are a local controller with hard limits on red time, signed commands, no direct internet control of the arms, a physical key override and fail-open on loss of signal (DESIGN). A threat model and a penetration test are conditions for street use. Until then barriers exist only in the twin.

**Q33. Who is liable if a barrier injures someone or a wrong dispatch causes harm?**
**Answer.** We claim no settled answer and found no Indian ruling specific to this. The officer approves actions, and we do not assume that approval removes the liability of the maker, the installer or the road owner. The pilot agreement has to assign liability, require insurance and keep a full event log with the camera frame. No barrier goes in before that is signed.

**Q34. You also act on a car parked in a lane. Is this a challan machine?**
**Answer.** The aim is to clear the lane, and the Motor Vehicles Act already bars leaving a vehicle where it causes danger or obstruction [S1810]. PRAVAH only drafts a simulated penalty note with the evidence frame for an officer, and issues nothing. Electronic enforcement has been challenged where it was wrong, including 69 challans that Chandigarh police sought to cancel [S814]. A breakdown is treated as a call for help.

### 36.6 Users, money, delivery and scope (Q35 to Q40)

**Q35. Where is your user research?**
**Answer.** We have not done any, and we claim no interview, letter of intent or willingness-to-pay figure. The Customer Validation Plan for 2 to 8 December names 5 traffic police, 3 control-room staff, 8 tow and JCB crews, 30 commuters and 20 car owners, with a pass mark for each, and it is planned and not yet run (TARGET). Public police posts show that the problem exists [S1800] [S1804]. They do not show that anyone will buy our answer, which is the first gap to close.

**Q36. Who is the buyer, what do they pay and how big is the market?**
**Answer.** The licence is ₹1.8 lakh per merge or segment a year, with a range of ₹1.2 to ₹3 lakh [ASSUMP A27]. The bottom-up market is ₹276 crore total, ₹36 crore serviceable and ₹5.3 crore obtainable in year 3 [MODEL T7]. Gross margin moves from 31% in year 1 to 60% in year 3, and a city contract pays back its winning cost in 13.1 months at a lifetime value 6.8 times that cost [MODEL T9]. No buyer has agreed a price, and a public tender with turnover tests means joining a prime integrator [S1619].

**Q37. What does a merge barrier kit cost, and why show it?**
**Answer.** The planning value is ₹8 lakh for two arms, two lights, a controller and installation, with a range of ₹5 to ₹15 lakh and 10% a year upkeep [ASSUMP A29] [ASSUMP A31]. Vendor asking prices cover only parts, from ₹32,000 to ₹1,75,000 for a boom and about ₹2,000 to ₹11,500 for a signal head [S1422] [S1423]. It is not a quotation. One merge returns ₹17.5 per rupee in the base case and ₹2.0 in the bear case [MODEL T2].

**Q38. Can a student team build this in eleven days?**
**Answer.** A prototype, yes within a fixed scope, and a street system, no. The build is detection and a stop timer on recorded video, a queue measure, a cause card with an approval screen, a SUMO merge twin, a mock map feed and a log. Barrier hardware, live feeds, police systems and map partnerships are outside Round 2 and are labelled planned. If a module slips it is cut in a stated order and the cut is reported.

**Q39. What result would make you stop?**
**Answer.** The merge module stops if turns do not reduce delay in the calibrated twin and in shadow observation. Dispatch stops if officers reject most proposals or if camera detection is no faster than the first phone call. Barriers stop on any injury or on a presence-check failure in testing. The numeric thresholds are TARGET values to be fixed in the Round 2 test plan.

**Q40. You dropped fatigue, lane discipline and vehicle messaging. Does that leave the brief unanswered?**
**Answer.** It leaves one focus area uncovered, driver behaviour and fatigue monitoring, and one covered only in part, lane violations. City cameras cannot judge fatigue, no one is placed to supervise lane discipline, and old and new cars share the road with no common vehicle-to-vehicle link, with the spectrum still at consultation in 2026 [S820]. We chose congestion and the clearing of its causes, and we state the gap openly. A jury that wants breadth may mark this down, and we accept that trade for a solution that can be tested.

## §37 A seven-minute finale runs 6 shots and closes on the ₹28.9 return in its last 70 seconds

The finale of 12 December gives 7 minutes for the pitch and 5 for questions, and asks for test evidence and an implementation roadmap. The talk uses recorded or simulated video and the twin, claims no live city feed and labels every video RECORDED or SIMULATED. Lines below that refer to results assume Round 2 has produced them; any result not produced is dropped from the script.

### 37.1 Running order

The six shots take 5 minutes 50 seconds, and the value and close take the remaining 70 seconds.

| Part | Time | On screen | What it proves | Fallback if it fails |
|---|---|---|---|---|
| Shot 1, a jam on replay | 0:00 to 0:55 | Recorded clip with a stopped heavy vehicle and a growing queue, clock running | The problem is a single stop | Pre-rendered clip on the same laptop |
| Shot 2, the cause found | 0:55 to 2:05 | Vehicle boxes, stop timer, queue bar, cause card with evidence frame | The system names the cause and shows why | Still frames of each stage |
| Shot 3, one-tap approval | 2:05 to 3:00 | Officer screen with proposed tow, distance, weight class, Approve and Reject | A person stays in charge | Scripted click on a recorded screen |
| Shot 4, the merge twin | 3:00 to 4:15 | SUMO twin, no control against turns, including a case where turns do nothing | Turn-taking is tested honestly | Recorded twin run with the same seed |
| Shot 5, map message | 4:15 to 4:50 | Mock closure message and detour on OpenStreetMap, labelled MOCK | The way into maps is known | Static before and after route |
| Shot 6, the clearance log | 4:50 to 5:50 | Camera confirms flow, log row with cause, approver and minutes | The city learns why it jams | Printed log extract |
| Value and ask | 5:50 to 7:00 | Return gauge, bear and bull, three-horizon line, the ask | Why it is worth a pilot | The value slide from the deck |

### 37.2 Spoken script

The script is written to be said, with numbers rounded only where the slides round them.

| Time | Line to say |
|---|---|
| 0:00 | "One bus stops where two roads meet. Watch the queue. The camera has already seen it, and today someone still has to notice, decide and phone." |
| 0:30 | "On our model of a typical corridor, a lane blocked for 45 minutes leaves about 675 vehicles queued." [MODEL T3] |
| 0:55 | "PRAVAH names the cause. Here is the vehicle, here is how long it has not moved, here is the queue behind it. If it is not sure, it says so and asks the officer to look." |
| 2:05 | "Nothing moves until an officer taps. I would like one of you to press Reject first." |
| 2:40 | "The rejection is logged with a name and a time. So is the approval." |
| 3:00 | "Where two roads squeeze into one, we test taking turns. This is simulation. Here is where turns help, and here is where they do nothing." |
| 3:50 | "The arm is designed to stay up while anyone is under it. Watch it hold in the twin with a two-wheeler underneath." |
| 4:15 | "This is the closure message we would send. A city has to be the applicant, and none has applied yet." |
| 4:50 | "The same camera confirms the road is moving. This row says why it jammed, who approved the fix and how long it took." |
| 5:50 | "Cleared in 20 minutes instead of 45, the delay behind one breakdown falls by about 80%. These minutes are our assumption, and the pilot measures them first." [MODEL T3] |
| 6:10 | "For 26 sites in North-West Delhi the model puts road-user time and fuel value at ₹28.9 for every rupee. In the bear case it is ₹3.0, in the bull case ₹80.5." [MODEL T4] |
| 6:30 | "We ask for one traffic police partner and a 90-day pilot in shadow mode. Every fix is tested in the twin first. Thank you." |

Rehearse to 6:40 so that 20 seconds of margin remain. If the run is long, cut the second line of shot 3 and the map shot's second sentence, in that order.

### 37.3 Numbers to carry into questions

Eight numbers cover most follow-up questions.

| Number | Meaning | Tag |
|---|---|---|
| ₹28.9, ₹3.0, ₹80.5 | Pilot return per rupee: base, bear, bull | [MODEL T4] |
| ₹24.4 crore, ₹0.84 crore, ₹23.5 crore | Pilot benefit, cost and net a year, base | [MODEL T4] |
| 15.5 lakh | Person-hours returned a year, base | [MODEL T4] |
| 443, 88, 57 | Vehicle-hours behind one breakdown: today, cleared faster, with map alert | [MODEL T3] |
| 135, 25 | Vehicle-hours a day at one merge: today and with turns | [MODEL T2] |
| ₹276, ₹36, ₹5.3 crore | Total, serviceable and year-3 obtainable market | [MODEL T7] |
| 31%, 60% | Gross margin in year 1 and year 3 | [MODEL T9] |
| ₹1.8 lakh | Licence per site a year | [ASSUMP A27] |

### 37.4 Question handling

Two speakers are not available, since the team is one person, so the handling rules are simple. Answer in the first sentence, give one number with its tag, say what is not known, and stop. If a juror disputes a number, offer the low and high case and say which measurement would settle it. If asked about something dropped, say it was dropped and why, in two sentences.

## §38 Eleven slides answer 5 judging criteria, and each exhibit has a named source of its numbers

The deck has a cover, eight core slides, one appendix slide and a closing slide. Exactly one figure is treated as the moneyshot, the pilot return on slide 7, and slide 2 previews it. Slide source lines name outside publishers and team estimates only, with no internal codes. The codes below are for this document.

### 38.1 Slide map and criteria

Every Round 1 criterion has a primary slide.

| Slide | Section label | Criterion shown on the slide | Job |
|---|---|---|---|
| S1 | Cover | None | What PRAVAH clears, in one look |
| S2 | Answer | All five Round 1 criteria | Problem, loop and payoff |
| S3 | Problem | Problem relevance and user need | Where jams start and why no one clears them fast |
| S4 | Product | Desirability and user value | The loop a duty officer runs |
| S5 | Fixes | Unique business impact and innovation | Proven ideas moved to a new place |
| S6 | Engine | Technical feasibility and scalability | Stack, models, latency, twin, command centre |
| S7 | Value | Business impact and user value | The return and what moves it |
| S8 | Business | Viability | Market, revenue, unit economics, moat |
| S9 | Roadmap | Feasibility and scalability | Horizons, rollout, Round 2 plan, risks |
| S10 | Appendix | Defensive depth | Inputs, datasets, validation plan, short forms |
| S11 | Close | None | Thank you, research link, team |

### 38.2 Headlines as written on the slides

Each core headline is a finding with a number.

| Slide | Headline | Closing bar, in brief |
|---|---|---|
| S2 | A city jam often starts at one spot; PRAVAH gets it cleared using city cameras, with a modelled ₹28.9 of road-user value per ₹1 in a pilot [MODEL T4] | Do not retime every signal. Clear the one spot that jams. |
| S3 | A lane blocked for 45 minutes leaves about 675 vehicles queued, so the minutes from seeing a stop to clearing it set the jam | India has cameras and cranes and lacks the minutes that link them |
| S4 | PRAVAH names the cause of each jam, proposes the fix, and an officer approves it in one tap, aiming to clear a breakdown in 20 minutes, not 45 | One loop a duty officer can run |
| S5 | Each fix borrows published practice: ramp metering, quick towing and map feeds; modelled, a 20-minute clear cuts breakdown delay by 80% | New for this combination; barrier turns are untested |
| S6 | Every module starts from public data or open tools, so we plan a working prototype on one laptop in the eleven days of Round 2 | Planned for 2 to 12 December |
| S7 | A modelled North-West Delhi pilot gives road users ₹28.9 of value per rupee and 15.5 lakh person-hours a year in the base case [MODEL T4] | ₹28.9 back per rupee and ₹3.0 in the bear case; the pilot measures traffic and minutes first [MODEL T4] |
| S8 | Cities, highways, Maruti and tow crews are planned payers: a ₹36 Cr serviceable market, with modelled margin rising from 31% to 60% [MODEL T7] [MODEL T9] | A plan not yet tested with a buyer |
| S9 | PRAVAH scales from 26 Delhi sites to India's 132 camera cities in three horizons, and every risk has a named control | Fund a 90-day pilot in shadow mode |
| S10 | The numbers behind the case: 34 stated inputs, 6 public datasets and tools, and a sensitivity test on every input that matters | Every number traces to a public source or a stated assumption |

### 38.3 Cover and problem exhibits (S1 to S3)

The cover states the answer and the actors, and slides 2 and 3 carry the problem.

| Exhibit | Shows | Source of the numbers |
|---|---|---|
| S1 verdict card | The one-line answer | None |
| S1 junction mind map | City, Maruti, State and road users around one junction | Team design; Maruti links are proposals |
| S1 areas and loop strip | Merges, breakdowns, parking, closures, highways; see, find, clear, confirm | Team design |
| S2 Ex 2.1 | 36.2 minutes per 10 km in Bengaluru, ₹1.44 lakh crore lost in four metros, 65% from bottlenecks or incidents | TomTom 2025 [S004], BCG for Uber [S014], FHWA [S1000] |
| S2 Ex 2.2 and 2.3 | Why obvious fixes stall; who sees and who clears | FHWA for signals [S1000]; team judgement for the grid |
| S2 Ex 2.4 and 2.5 | The loop; four causes and four fixes | Team design |
| S2 Ex 2.6 and 2.7 | Person-hours by scenario; licence, return, minutes and net value | Model [MODEL T4] [ASSUMP A27] |
| S2 Ex 2.8 | Which slide answers which criterion | Brief |
| S3 Ex 3.1 | Rush-hour minutes per 10 km in five cities | TomTom 2025 [S004] to [S008] |
| S3 Ex 3.2 | Sources of congestion, labelled United States data | FHWA [S1000] |
| S3 Ex 3.3 | Queue over time for a 45 minute and a 20 minute block | Model [MODEL T3] |
| S3 Ex 3.4 | Five whys for an evening jam | Team reasoning; an illustration, not an observed case |
| S3 Ex 3.5 | Road capacity clear, blocked, orderly merge and disorderly merge | Model inputs [ASSUMP A09] [ASSUMP A10] |
| S3 Ex 3.6 | Assets India owns and where each stops | [S019], [S1805], [S1215], [S1227], [S1601] |

### 38.4 Product and fix exhibits (S4 and S5)

Slides 4 and 5 show the product at work and the evidence behind each fix.

| Exhibit | Shows | Source or tag on the slide |
|---|---|---|
| S4 Ex 4.1 | One breakdown stage by stage, today against PRAVAH | MODEL pill; the stage split is illustrative |
| S4 Ex 4.2 | Officer rules: queue over 150 m for 3 minutes, turns of 30 to 60 s, tow within 5 km | TARGET pill |
| S4 Ex 4.3 and 4.4 | Four causes with owners; before and after per person | Team design |
| S4 Ex 4.5 and 4.6 | Who closes the loop today; eliminate, reduce, raise, create | Team judgement |
| S5 Ex 5.1 | Merge drawn with barriers and phases | Team design |
| S5 Ex 5.2 | Ramp meters, quick clearance, tow patrols, map feeds | LIT pill [S1400] [S1406] [S1408] [S1607] |
| S5 Ex 5.3 | 443, 88 and 57 vehicle-hours behind one breakdown | MODEL pill [MODEL T3] |
| S5 Ex 5.4 | Highway help with 75 and 35 minute waits | Assumed waits, with no Indian source [ASSUMP A21] [ASSUMP A22] |
| S5 Ex 5.5 and 5.6 | The help app; what is built, adapted or used | Team design |

### 38.5 Engine and value exhibits (S6 and S7)

Slide 6 shows what is built, and slide 7 shows what it returns.

| Exhibit | Shows | Source or tag on the slide |
|---|---|---|
| S6 Ex 6.1 | Stack from camera frame to cleared road | Team design |
| S6 Ex 6.2 | Model, public data, published result and Round 2 target per module | LIT and TARGET pills [S201] [S1416] [S1400] |
| S6 Ex 6.3 | Frame to alert in 160 ms of stages against a 200 ms ceiling | TARGET |
| S6 Ex 6.4 | Delhi merge twin with a vehicle mix of 40% two-wheelers and 38% cars | Assumed mix carried from the earlier twin design [S460] |
| S6 Ex 6.5 | Command centre sketch | PLANNED pill |
| S7 Ex 7.1 | Gauge of the pilot return, bear and bull marked | MODEL pill [MODEL T4] |
| S7 Ex 7.2 | Waterfall: merges 5.0, clearing 17.9, map alerts 1.5, cost 0.8, net 23.5 in ₹ crore | Model [MODEL T4] |
| S7 Ex 7.3 | Tornado on the six widest inputs | Model [MODEL T6] |
| S7 Ex 7.4 and 7.5 | Bear, base and bull; hours, fuel and net value | Model [MODEL T4] |

### 38.6 Business, roadmap and backup exhibits (S8 to S11)

The last four slides carry viability, delivery, backup and the close.

| Exhibit | Shows | Source or tag on the slide |
|---|---|---|
| S8 Ex 8.1 and 8.2 | Market of ₹276, ₹36 and ₹5.3 crore; five-year revenue | MODEL pill [MODEL T7] [MODEL T8] |
| S8 Ex 8.3 and 8.4 | Unit economics and four pricing tiers | Model [MODEL T9] [MODEL T10] |
| S8 Ex 8.5 | Funnel from 132 camera cities to 200 sites live | TARGET pill |
| S8 Ex 8.6 | Parity grid and three sources of defence | Team judgement [S1605] [S1606] [S1607] [S1609] [S1610] |
| S9 Ex 9.1 and 9.2 | Three horizons with gates; next jam causes | Team plan [S1021] |
| S9 Ex 9.3 | Rollout waves by state | Team plan |
| S9 Ex 9.4 and 9.5 | Round 2 build chart; six scored risks with controls | Team plan and judgement |
| S10 Ex A.1 and A.2 | Key inputs with ranges; datasets and tools with licences | Model [MODEL T1] and dataset cards |
| S10 Ex A.3 and A.4 | Validation plan; short forms | PLANNED pill |
| S11 | Thank you, research link button, team table | None until the link is set |

### 38.7 Wording checks before export

Seven checks keep the slides within the evidence.

| Check | Why | Slides |
|---|---|---|
| Call the six Delhi points jam points to survey | No source shows merging causes them | S2, S9 |
| Never say highways lack stalled-vehicle detection | The 2023 ATMS standard requires it [S1225] | S2, S3, S4, S5 |
| Show the Suzuki Connect stopped-car alert as a proposal | No existing feed of that kind was found [S1604] | S1 |
| Keep the United States label on the congestion split | The figure is a US national estimate [S1000] | S2, S3 |
| Keep MODEL, LIT, TARGET and PLANNED pills | Computed and measured numbers must look different | All |
| Label the highway wait figures as assumptions | No Indian source [ASSUMP A21] | S4, S5 |
| Set the research link before export | The closing button is empty until a link is given | S11 |

## Appendix A: Bibliography

Only sources cited in the text are listed. All were opened in November 2026.

| ID | Source | Available at |
|---|---|---|
| S001 | MoRTH, Road Accidents in India 2023 (272 pp; Wayback copy of the morth.nic.in PDF, because the live link now returns an HTML shell), 2025 | https://morth.nic.in/sites/default/files/Road-Accident-in-India-2023-Publications.pdf |
| S004 | TomTom Traffic Index, Bengaluru traffic report 2025 | https://www.tomtom.com/traffic-index/bengaluru-traffic/ |
| S005 | TomTom Traffic Index, Mumbai traffic report 2025 | https://www.tomtom.com/traffic-index/mumbai-traffic/ |
| S006 | TomTom Traffic Index, New Delhi traffic report 2025 | https://www.tomtom.com/traffic-index/new-delhi-traffic/ |
| S007 | TomTom Traffic Index, Kolkata traffic report 2025 | https://www.tomtom.com/traffic-index/kolkata-traffic/ |
| S008 | TomTom Traffic Index, Pune traffic report 2025 | https://www.tomtom.com/traffic-index/pune-traffic/ |
| S014 | Business Today, India wastes as much as Rs 1.44 lakh crore due to traffic congestion (BCG for Uber), 19 Apr 2018 | https://www.businesstoday.in/latest/economy-politics/story/india-wastes-as-much-as-rs-1-44-lakh-crore-due-to-traffic-congestion-says-uber-study-104587-2018-04-19 |
| S015 | NewsBytes, BCG analysis says Delhi Mumbai Bengaluru Kolkata lose Rs 1.47 lakh crore annually (single secondary source) | https://www.newsbytesapp.com/news/india/bcg-analysis-says-delhi-mumbai-bengaluru-kolkata-lose-rs147lcr-annually/tldr |
| S016 | Hindustan Times (PressReader), Mumbai ready to pay Rs 179 more to travel an hr less (IIT Bombay stated-preference study), 9 Jun 2018 | https://www.pressreader.com/india/hindustan-times-st-mumbai/20180609/281526521753805 |
| S017 | Sharma et al., Idling fuel consumption and emissions of air pollutants at selected signalized intersections in Delhi, J Cleaner Production 2019 (record page) | https://agris.fao.org/search/en/records/65df61520f3e94b9e5d7ec4e |
| S018 | Business Today, Petrol price in Delhi, 25 Nov 2026 (Rs 102.12 per litre, unchanged since 28 Aug 2026) | https://www.businesstoday.in/fuel-price/petrol-price-in-delhi-today |
| S019 | PIB, Notification for Electronic Monitoring and Enforcement of Road Safety, G.S.R. 575(E), 19 Aug 2021 | https://pib.gov.in/PressReleasePage.aspx?PRID=1747285 |
| S020 | Supreme Court of India, order of 28 Sep 2026 in S. Rajaseekaran v. Union of India (WP(C) 295/2012) | https://api.sci.gov.in/supremecourt/2012/20376/20376_2012_6_301_74787_Order_28-Sep-2026.pdf |
| S022 | Maruti Suzuki, press release on ITMS with GMDA and Utkrisht Society, 5 Mar 2025 | https://www.marutisuzuki.com/corporate/media/press-releases/2025/march/maruti-suzuki-to-implement-integrated-traffic-management-system |
| S023 | Maruti Suzuki, press release expanding ITMS in Gurugram, 19 Oct 2026 | https://www.marutisuzuki.com/corporate/media/press-releases/2026/october/maruti-suzuki-expands-integrated-traffic-management-system-itms-initiative-in-gurugram |
| S035 | PIB (MoHUA), Smart Cities Mission note, Sep 2024 (PDF; figures read from search summary) | https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/sep/doc202492385101.pdf |
| S036 | PIB, DPDP Rules 2025 Notified (explainer), 17 Nov 2025 | https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf |
| S037 | AZB and Partners, Update: India's DPDP framework comes into effect, 19 Nov 2025 | https://www.azbpartners.com/bank/update-indias-digital-personal-data-protection-framework-comes-into-effect/ |
| S049 | Down To Earth, Bengaluru and Kolkata among world's slowest cities as India ranks high on congestion index | https://www.downtoearth.org.in/amp/story/urbanisation/bengaluru-kolkata-among-worlds-slowest-cities-as-india-ranks-high-on-congestion-index |
| S200 | UVH-26 dataset card, AIM@IISc, Hugging Face, 2025 (CC BY 4.0, 14 classes, MV and ST COCO JSON, 80/20 split, read with hf datasets info) | https://huggingface.co/datasets/iisc-aim/UVH-26 |
| S201 | Sharma et al., Towards Image Annotations and Accurate Vision Models for Indian Traffic (UVH-26), arXiv 2511.02563, Nov 2025 | https://arxiv.org/abs/2511.02563 |
| S202 | UVH-26 model repository, iisc-aim, Hugging Face (YOLO11 S/X, RT-DETRv2 S/X, DAMO-YOLO T/L; MV weights; ST coming soon) | https://huggingface.co/iisc-aim/UVH-26 |
| S204 | Varma et al., IDD: A Dataset for Exploring Problems of Autonomous Navigation in Unconstrained Environments, arXiv 1811.10200, WACV 2019 | https://arxiv.org/abs/1811.10200 |
| S205 | IDD project site, IIIT Hyderabad (download page states licence is shown before download) | https://idd.insaan.iiit.ac.in/ |
| S206 | Kumar, Reddy, Rajalakshmi, DriveIndia: An Object Detection Dataset for Diverse Indian Traffic Scenes, arXiv 2507.19912 v4, ITSC 2025 | https://arxiv.org/abs/2507.19912 |
| S214 | Zhao et al., DETRs Beat YOLOs on Real-time Object Detection (RT-DETR), arXiv 2304.08069, CVPR 2024 | https://arxiv.org/abs/2304.08069 |
| S215 | Ultralytics docs, RT-DETR model page (L 53.0 AP 114 FPS, X 54.8 AP 74 FPS; TensorRT 10.11 T4 8.0 ms for L) | https://docs.ultralytics.com/models/rtdetr/ |
| S216 | Lv et al., RT-DETRv2: Improved Baseline with Bag-of-Freebies, arXiv 2407.17140 | https://arxiv.org/abs/2407.17140 |
| S221 | Zhang et al., ByteTrack: Multi-Object Tracking by Associating Every Detection Box, arXiv 2110.06864 | https://arxiv.org/abs/2110.06864 |
| S222 | Aharon et al., BoT-SORT, arXiv 2206.14651 | https://arxiv.org/abs/2206.14651 |
| S264 | ultralytics/ultralytics repository licence (AGPL-3.0), GitHub API read | https://github.com/ultralytics/ultralytics |
| S265 | lyuwenyu/RT-DETR repository licence (Apache-2.0), GitHub API read | https://github.com/lyuwenyu/RT-DETR |
| S268 | eclipse-sumo/sumo repository licence (EPL-2.0), GitHub API read | https://github.com/eclipse-sumo/sumo |
| S269 | FoundationVision/ByteTrack (MIT) and NirAharon/BoT-SORT (MIT) repository licences, GitHub API read | https://github.com/FoundationVision/ByteTrack |
| S400 | Ault and Sharon, Reinforcement Learning Benchmarks for Traffic Signal Control (RESCO), NeurIPS Datasets and Benchmarks 2021 | https://people.engr.tamu.edu/guni/papers/NeurIPS-signals.pdf |
| S401 | RESCO abstract page, NeurIPS 2021 Datasets and Benchmarks | https://datasets-benchmarks-proceedings.neurips.cc/paper/2021/hash/f0935e4cd5920aa6c7c996a5ee53a70f-Abstract-round1.html |
| S417 | Nandakumar, Banerjee, Vanajakshi, RL traffic signal design to minimise queue lengths (PPO, SUMO, Indian conditions), arXiv 2509.21745 | https://arxiv.org/abs/2509.21745 |
| S436 | SUMO documentation, SSM Device | https://sumo.dlr.de/docs/Simulation/Output/SSM_Device.html |
| S437 | SUMO documentation, OpenStreetMap import via netconvert | https://sumo.dlr.de/docs/Networks/Import/OpenStreetMap.html |
| S438 | Sashank, Navali, Bhanuprakash, Calibration of SUMO for Indian Heterogeneous Traffic Conditions, Lecture Notes in Civil Engineering 69, 2020 | https://link.springer.com/10.1007/978-981-15-3742-4_13 |
| S439 | SUMO calibration for heterogeneous traffic at signalised intersections, Sri Lanka, MAPE and GEH below 5 | https://dl.lib.uom.lk/bitstreams/711759fb-6cb8-4cf7-a11c-3302a59d262a/download |
| S458 | OpenStreetMap data via Overpass API (own query, 26 Nov 2026), traffic_signals nodes and named ways, Gurugram bbox 28.455 to 28.495 N, 77.050 to 77.105 E | https://overpass-api.de/api/interpreter |
| S460 | Savithramma et al., Variability Analysis of Isolated Intersections Through Case Study, IJETT 70(8), 2022 (Tumakuru) | https://arxiv.org/pdf/2210.03908 |
| S461 | Two-wheeler share 40 to 50% at signalised intersections across India, ASCE 13th APTD Conference | https://ascelibrary.com/doi/10.1061/9780784482902.005 |
| S641 | upGrowth, CAC benchmarks for Indian B2B SaaS by ARR band, 19 Apr 2026 | https://upgrowth.in/cac-benchmarks-indian-b2b-saas-arr-band-2026/ |
| S645 | Autocar Pro, Maruti Suzuki expands its Accelerator program to include global startups | https://www.autocarpro.in/news/maruti-suzuki-expands-its-accelerator-program-to-include-global-startups-121424 |
| S646 | Entrepreneur India, Maruti Suzuki selects 6 startups for Accelerator Cohort 10 | https://india.entrepreneur.com/business-news/maruti-suzuki-selects-6-startups-for-accelerator-cohort-10 |
| S648 | TechBloat, GPU cloud alternatives in India (E2E L4 at Rs 49 per hour) | https://www.techbloat.com/gpu-cloud-alternatives-in-india-for-training-and-inference.html |
| S809 | IISc, AIM@IISc public release of UVH-26 dataset | https://www.iisc.ac.in/events/aim-iisc-announces-public-release-of-uvh-26-dataset-and-vision-models-for-indian-urban-traffic/ |
| S812 | CAG Report No. 05 of 2025, Smart Cities Uttarakhand | https://cag.gov.in/webroot/uploads/download_audit_report/2025/Report-No.-05-Smart-Cities-UK---19-11-2025-signed-069b02aa24e1a16.54541284.pdf |
| S814 | The Tribune, Chandigarh Traffic Police requests cancellation of 69 wrongly levied challans | https://www.tribuneindia.com/news/chandigarh/chandigarh-traffic-police-requests-cancellation-of-69-wrongly-levied-challans |
| S815 | LiveLaw, Srinagar court on e-challan issued via personal phone, Rule 167A | https://www.livelaw.in/news-updates/jammu-and-kashmir-srinagar-court-stick-to-electronic-enforcement-devices-only-e-challan-issued-through-personal-mobile-phone-of-police-officer-is-procedurally-defective-and-legally-infirm-533554 |
| S819 | Bar and Bench, MeitY notifies final DPDP Rules 2025 | https://www.barandbench.com/view-point/meity-notifies-final-digital-personal-data-protection-rules-2025 |
| S820 | TRAI Consultation Paper 08/2026 on V2X, 30 Apr 2026 | https://trai.gov.in/sites/default/files/2026-05/CP_30042026.pdf |
| S1000 | FHWA, Figure 2 The Sources of Congestion, long description, FHWA-HOP-08-031 | https://ops.fhwa.dot.gov/publications/fhwahop08031/figure2_longdesc.htm |
| S1001 | FHWA, Traffic Congestion and Reliability, chapter 2 | https://ops.fhwa.dot.gov/congestion_report/chapter2.htm |
| S1002 | The Tribune, PWD seeks action on 89 traffic hotspots, Aug 2025 | https://www.tribuneindia.com/news/delhi/pwd-seeks-action-on-89-traffic-hotspots/amp |
| S1003 | The Week (PTI), Delhi Police identifies 233 spots prone to traffic jams, 14 May 2025 | https://www.theweek.in/wire-updates/national/2025/05/14/des39-dl-traffic-study.html |
| S1004 | ThePrint (PTI), Delhi Traffic Police identifies 62 congestion hotspots, 14 Apr 2025 | https://theprint.in/india/delhi-traffic-police-identifies-62-congestion-hotspots/2589671 |
| S1005 | Delhi Traffic Police, Traffic Congestion Areas page (undated) | https://traffic.delhipolice.gov.in/traffic-congestion-areas |
| S1006 | Millennium Post, Rain plays boss, Delhi obeys, 29 Jul 2026 | https://www.millenniumpost.in/delhi/rain-plays-boss-delhi-obeys-670122 |
| S1007 | ThePrint (PTI), Wedding revelry keeps Delhi traffic crawling, 22 Nov 2026 | https://theprint.in/india/wedding-revelry-roadside-crackers-keep-delhi-traffic-crawling-late-into-night/3105957/ |
| S1008 | Amar Ujala, two major Delhi congestion points (Mukarba Chowk ROB widening), 23 Sep 2026 | https://www.amarujala.com/delhi-ncr/two-major-traffic-congestion-points-in-delhi-to-be-eliminated-2026-09-23 |
| S1009 | Construction World, PWD plans elevated flyovers to ease Delhi congestion, Jul 2026 | https://www.constructionworld.in/transport-infrastructure/highways-and-roads-infrastructure/pwd-plans-elevated-flyovers-to-ease-delhi-congestion/95133 |
| S1010 | Newslaundry, Urban herds: stray cattle in Delhi, 30 Mar 2025 | https://www.newslaundry.com/2025/03/30/urban-herds-unravelling-the-crisis-of-stray-cattle-in-delhi |
| S1011 | Kumar, Arkatkar, Joshi, Examining traffic flow parameters at merging section on high-speed urban roads in India, Current Science 117(1), 2019 | https://www.currentscience.ac.in/Volumes/117/01/0094.pdf |
| S1012 | Anupriya, Graham, Horcher, Bansal, Revisiting the fundamental relationship of traffic flow, arXiv 2104.02399, 2021 | https://arxiv.org/pdf/2104.02399 |
| S1013 | Cassidy and Rudjanakanoknad, Increasing the capacity of an isolated merge by metering its on-ramp, Transp. Res. B 39(10), 2005 | https://econpapers.repec.org/RePEc:eee:transb:v:39:y:2005:i:10:p:896-913 |
| S1014 | The Patriot, Three-lane Barapullah Phase-III flyover merges into two-lane stretch, 7 Oct 2026 | https://thepatriot.in/delhi-ncr/three-lane-barapullah-phase-iii-flyover-merges-into-two-lane-stretch-traffic-police-seek-redesign-90709 |
| S1015 | Biswal et al., Spatially resolved hourly traffic emission over megacity Delhi, ESSD 15, 661, 2023 | https://essd.copernicus.org/articles/15/661/2023/ |
| S1016 | CSE, Gridlocked neighbourhoods (South Delhi), Roychowdhury and Usman, 2017 | https://www.cseindia.org/content/downloadreports/8322 |
| S1017 | Deccan Herald, Breakdowns biggest cause of congestion on Bengaluru roads: traffic police data (2024) | https://www.deccanherald.com/india/karnataka/bengaluru/breakdowns-biggest-cause-of-congestion-on-bengaluru-roads-traffic-police-data-3018853 |
| S1018 | Deccan Herald, Poor road conditions, waterlogging caused 106 km of congestion in 4 months (2024) | https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2Fpoor-road-conditions-waterlogging-caused-106-km-of-congestion-in-4-months-3068477 |
| S1020 | The Patriot, Over 200 waterlogging incidents recorded in Delhi till September, Sep 2025 | https://thepatriot.in/?p=75742 |
| S1021 | Delhi Traffic Police Newsletter, June 2025 | https://traffic.delhipolice.gov.in/sites/default/files/uploads/2025/NEWSLETTER-JUNE-25.pdf |
| S1022 | Business Standard (PTI), Over 2.3 lakh challans issued to e-rickshaw drivers in Delhi, Jun 2025 | https://www.business-standard.com/india-news/over-230000-traffic-challans-issued-to-e-rickshaw-drivers-in-delhi-125062001120_1.html |
| S1023 | Daily Pioneer, Bus commuters fear physical risk, undesignated bus shelters, 2019 | https://www.dailypioneer.com/2019/state-editions/bus-commuters-fear-physical-risk--courtesy-undesignated-bus-shelters.html |
| S1024 | Devdiscourse, Delhi Traffic Police issues over 1 lakh challans for wrong-side driving in 2026 so far | https://www.devdiscourse.com/article/business/3921368-delhi-traffic-police-issues-over-1-lakh-challans-for-wrong-side-driving-in-2026-so-far |
| S1025 | Daily Pioneer, Too many cooks keep Delhi traffic cauldron boiling, 2024 | https://dailypioneer.com/2024/pioneer-exclusive/too-many-cooks--keep-delhi---s-traffic-cauldron-boiling.html |
| S1200 | FHWA, Traffic Incident Management Performance Measurement fact sheet FHWA-HOP-10-010 (PDF text extracted) | https://ops.fhwa.dot.gov/publications/fhwahop10010/tim_pm_factsheet.pdf |
| S1201 | FHWA, TIM Outreach Toolkit master presentation (cites Oregon DOT 2012) | https://ops.fhwa.dot.gov/tim/timtoolbox/products/tim_presentation.htm |
| S1202 | National Academies, TRB guidelines on traffic incident management performance (chapter 8) (read via search summary, page not opened) | https://www.nap.edu/read/26486/chapter/8 |
| S1203 | FHWA ATDM appendix C, Table 40 (HCM 2010 Exhibit 10-17) and Table 41 (SHRP 2 L08) | https://ops.fhwa.dot.gov/publications/fhwahop13042/appc.htm |
| S1204 | ThePrint (PTI), Three buses break down in south Delhi, 18 Mar 2024 | https://theprint.in/india/three-buses-break-down-in-south-delhi-traffic-on-mb-road-affected/2005265/ |
| S1205 | Business Today (Mail Today), At least 6 low floor DTC buses break down every day, 21 Jun 2018 | https://www.businesstoday.in/latest/economy-politics/story/at-least-6-low-floor-dtc-buses-break-down-every-day-clogging-delhi-roads-148520-2018-06-21 |
| S1206 | CAG of India, Performance Audit on DTC, Report 4 of 2024, chapter 3 (PDF text extracted) | https://cag.gov.in/uploads/download_audit_report/2022/7-Chapter-3-067e10dd07993d1.36405268.pdf |
| S1207 | Deccan Herald (PTI), 5 buses broke down every hour every day in Delhi in 2 years (read via search summary, page not opened) | https://www.deccanherald.com/india/delhi/5-buses-broke-down-every-hour-every-day-in-delhi-in-2-years-official-data-3755725 |
| S1208 | Lokmat Times, Mumbai BEST buses lead in failures (read via search summary, page not opened) | https://www.lokmattimes.com/mumbai/mumbai-best-buses-lead-in-failures-67000-breakdowns-in-5-years-leave-citizens-struggling-a510/amp/ |
| S1210 | Delhi Traffic Police, Emergency services page | https://traffic.delhipolice.gov.in/emergency-services |
| S1211 | Delhi Traffic Police, Duties of Traffic Inspectors | https://traffic.delhipolice.gov.in/en/duties-traffic-inspectors |
| S1213 | The Hindu via PressReader, Bengaluru elevated corridor goods vehicle breakdowns, 8 Sep 2026 (read via search summary, page not opened) | https://www.pressreader.com/india/the-hindu-bangalore-9ww1/20260908/281556592706517 |
| S1214 | Coverage of Peenya elevated corridor, 4.2 km length (Deccan Herald) (read via search summary, page not opened) | https://www.deccanherald.com/india/karnataka/bengaluru/after-3-years-heavy-vehicles-can-use-peenya-flyover-from-july-29-3120883 |
| S1215 | Walia News Network, Delhi CP flags off 76 new traffic cranes, 8 Jul 2026 | https://walianewsnetwork.com/satish-golchha-flags-76-new-traffic-cranes/ |
| S1216 | ThePrint (PTI), Delhi LG directs curbing illegal parking, 8 Oct 2026 | https://theprint.in/india/delhi-lg-directs-curbing-illegal-parking-expanding-parking-spaces-tech-use/3065878/ |
| S1217 | The Daily Jagran, Delhi traffic police crane plan, 16 Jan 2025 | https://www.thedailyjagran.com/india/delhi-traffic-relief-this-new-police-initiative-set-to-curb-congestion-and-improve-road-management-details-10212810 |
| S1218 | AdvocateKhoj, Motor Vehicles Act 1988 section 127 | https://www.advocatekhoj.com/library/bareacts/motor/127.php |
| S1219 | IndianEmployees handbook, Motor Vehicles Act section 201 | https://www.indianemployees.com/handbook/article/2401-penalty-for-causing-obstruction-to-free-flow-of-traffic |
| S1220 | Delhi Traffic Police, towing and custody charges page | https://traffic.delhipolice.gov.in/en/node/393 |
| S1222 | IndiaMART, JCB backhoe loader rental listings (read via search summary, page not opened) | https://m.indiamart.com/impcat/jcb-backhoe-loader-rental.html |
| S1223 | Transrentals, crane on rent Delhi (vendor price list) (read via search summary, page not opened) | https://transrentals.in/crane-on-rent/delhi |
| S1224 | Delhi Transport Department, North West District Road Safety Report appendix (IIT Delhi TRIP Centre, Vital Strategies) (PDF read) | https://transport.delhi.gov.in/sites/default/files/inline-files/north_west_appendix.pdf |
| S1225 | NHAI press release, ATMS Standards 2023, 17 Oct 2023 (PDF text extracted) | https://nhai.gov.in/nhai/sites/default/files/2023-10/Press_Release-ATMS_Policy.pdf |
| S1226 | Autocar Professional, NHAI plans AI and location tracking upgrade for 1033, 15 Sep 2026 | https://www.autocarpro.in/news/nhai-plans-ai-and-location-tracking-upgrade-for-highway-helplines-134702 |
| S1227 | All India Radio News, NHAI to upgrade 1033 helpline, 15 Sep 2026 | https://newsonair.gov.in/nhai-to-upgrade-1033-national-highway-helpline-with-advanced-technology/ |
| S1228 | Odisha Bytes, NHAI sets 10 minute response time for highway ambulances, 13 Aug 2026 | https://odishabytes.com/nhai-sets-10-minute-response-time-for-highway-ambulances-rs-10000-penalty-for-delay/ |
| S1229 | AirNews, NHAI mandates ambulances, cranes and 1033 integration before opening NH stretches, 26 Nov 2026 | https://www.airnews.in/articles/a50271b6fe-nhai-mandates-ambulances-cranes-and-1033-helpline-integration-before-opening-national-highway-stretches |
| S1230 | Indian Infrastructure, Eastern Peripheral Expressway commissioned (read via search summary, page not opened) | https://indianinfrastructure.com/?p=12210 |
| S1231 | Mobility Outlook, Eastern Peripheral Expressway gets first ITS network (read via search summary, page not opened) | https://www.mobilityoutlook.com/news/eastern-peripheral-expressway-gets-indias-first-its-network/ |
| S1234 | Business Today, Noida Expressway declared breakdown challan zone, 13 Feb 2025 (read via search summary, page not opened) | https://www.businesstoday.in/india/story/noida-expressway-declared-breakdown-challan-zone-amid-traffic-concerns-offenders-to-face-fines-up-to-rs-20000-464475-2025-02-13 |
| S1235 | MoneySuperMarket, breakdown hotspots (FOI to National Highways, England) (read via search summary, page not opened) | https://www.moneysupermarket.com/news/breakdown-hotspots/ |
| S1237 | ReadOn, The Empty Seat Problem (commentary) (read via search summary, page not opened) | https://readon.substack.com/p/the-empty-seat-problem |
| S1238 | dpdpa.com, DPDP Act 2023 section 7 (unofficial copy of statute) | https://dpdpa.com/dpdpa2023/chapter-2/section7.html |
| S1239 | dpdpa.com, DPDP Act 2023 section 17 (unofficial copy of statute) | https://www.dpdpa.com/dpdpa2023/chapter-4/section17.html |
| S1240 | Internet Freedom Foundation, Who reads your vehicle record, Oct 2026 | https://internetfreedom.in/who-reads-your-vehicle-record-nic-gave-us-numbers-morth-gave-us-a-generic-webpage/ |
| S1241 | MoRTH office memorandum 21 Jul 2025, mobile numbers in VAHAN and SARATHI (read via search summary, page not opened) | https://morth.nic.in/sites/default/files/circulars_document/OM-Dt-21st-July-2025.pdf |
| S1243 | Maruti Suzuki, 24x7 roadside assistance page | https://marutisuzuki.com/service/roadside-assistance |
| S1400 | Cambridge Systematics for Mn/DOT, Twin Cities Ramp Meter Evaluation, Executive Summary, 2001 (PDF text read) | https://www.dot.mn.gov/rampmeter/pdf/finalreport/execsumm.pdf |
| S1401 | FHWA, Ramp Management and Control Handbook, ch. 11 case study (Minnesota) | https://ops.fhwa.dot.gov/publications/ramp_mgmt_handbook/manual/manual/11_1.htm |
| S1403 | Cassidy and Rudjanakanoknad, Increasing the capacity of an isolated merge by metering its on-ramp, TR Part B 39(10), 2005 (abstract read) | https://econpapers.repec.org/article/eeetransb/v_3a39_3ay_3a2005_3ai_3a10_3ap_3a896-913.htm |
| S1406 | FHWA, SHRP2 Traffic Incident Management responder training flyer (PDF text read) | https://www.fhwa.dot.gov/innovation/everydaycounts/edc-2/pdfs/edc_traffic.pdf |
| S1407 | FHWA, TIM Performance Measurement focus state initiative page | https://ops.fhwa.dot.gov/publications/fhwahop10009/tim_fsi.htm |
| S1408 | USDOT RITA, ITS Benefits, Costs, Deployment and Lessons Learned: 2008 Update, service patrol section (End of Term web archive copy) | https://webarchive.library.unt.edu/eot2008/20081105063409id_/http://www.itsdocs.fhwa.dot.gov/JPODOCS/REPTS_TE/14412_files/its_bcdll_2008_08.pdf |
| S1409 | FHWA, Freeway Service Patrol Handbook, FHWA-HOP-08-031, 2008 (PDF text read) | https://ops-dr.fhwa.dot.gov/publications/fhwahop08031/ffsp_handbook.pdf |
| S1410 | Zhang, Gu, Huang, Han (Univ. of Tennessee) for TDOT, Safety Service Patrol impact, RES2019-10, 2022 (PDF text read) | https://rosap.ntl.bts.gov/view/dot/66928/dot_66928_DS1.pdf |
| S1411 | STRIDE (FIU, Hadi et al.), project brief: predicting driver diversion rates during freeway incidents, 2021 (PDF text read) | https://stride.ce.ufl.edu/wp-content/uploads/sites/153/2021/08/Project-A-Brief-Part-2-Hadi-Final-Accessible.pdf |
| S1412 | Google India blog, Google Maps safety and disruption alerts, 6 Nov 2025 | https://blog.google/intl/en-in/products/explore-communicate/google-maps-in-india-keeping-you-informed-with-new-safety-disruption-alerts/ |
| S1413 | Google for Developers, Waze road closure feed documentation | https://developers.google.com/waze/data-feed/road-closure-information |
| S1414 | Waze Partners Help, About the Waze for Cities program | https://support.google.com/waze/partners/answer/10618477 |
| S1415 | Mappls blog, Bengaluru Traffic Police MoU signed 10 Apr 2024 | https://about.mappls.com/blog/?p=8042 |
| S1416 | Wu et al., Good Practices and A Strong Baseline for Traffic Anomaly Detection, arXiv 2105.03827, 2021 (PDF text read) | https://arxiv.org/abs/2105.03827 |
| S1417 | Naphade et al., The 5th AI City Challenge, arXiv 2104.12233, 2021 (PDF text read) | https://arxiv.org/abs/2104.12233 |
| S1418 | Vinitsky et al., Benchmarks for reinforcement learning in mixed-autonomy traffic, CoRL 2018 (PDF text read) | https://proceedings.mlr.press/v87/vinitsky18a.html |
| S1419 | Belletti et al., Expert level control of ramp metering based on multi-task deep RL, arXiv 1701.08832, 2017 | https://arxiv.org/abs/1701.08832 |
| S1420 | Magnetic Autocontrol, toll barriers product page (vendor) | https://www.magnetic-access.com/en/products/barriers/toll/toll.html |
| S1421 | Magnetic Autocontrol, Access Pro barrier page (vendor) | https://www.magnetic-access.com/en/products/barriers/access/access-pro.html |
| S1422 | IndiaMART, boom barrier listings (vendor asking prices, not tender prices) | https://dir.indiamart.com/impcat/boom-barrier.html |
| S1423 | IndiaMART, traffic signal listings (vendor asking prices) | https://dir.indiamart.com/impcat/traffic-signals.html |
| S1424 | AdvocateKhoj, Motor Vehicles Act 1988 section 115 | https://www.advocatekhoj.com/library/bareacts/motor/115.php |
| S1425 | AdvocateKhoj, Motor Vehicles Act 1988 section 116 | https://www.advocatekhoj.com/library/bareacts/motor/116.php |
| S1426 | The Tribune, New traffic plan trial triggers major snarl at Delhi-Gurugram border, 10 Oct 2025 | https://www.tribuneindia.com/news/delhi/new-traffic-plan-trial-triggers-major-snarl-at-delhi-gurugram-border/amp |
| S1600 | Maruti Suzuki Annual Integrated Report 2025-26, 2026 (printed pp. 17, 82, 163, 288-289) | https://www.marutisuzuki.com/content/dam/arena-eds/corporate/pdf/company-reports/2025-2026/MSIL_IR_2025-26_HR_updated.pdf |
| S1601 | Maruti Suzuki press release 9 Jul 2026, 6,000th service touchpoint | https://www.marutisuzuki.com/corporate/media/press-releases/2026/july/maruti-suzuki-strengthens-after-sales-footprint-with-6-000th-service-touchpoint |
| S1602 | Maruti Suzuki press release 3 Apr 2026, 502 service touchpoints added in FY26 | https://www.marutisuzuki.com/corporate/media/press-releases/2026/april/maruti-suzuki-activates-a-record-502-service-touchpoints-in-fy-2025-26 |
| S1603 | Maruti Suzuki, Roadside assistance page (Arena) | https://www.marutisuzuki.com/arena/service/roadside-assistance |
| S1604 | Maruti Suzuki, Suzuki Connect technology page | https://marutisuzuki.com/corporate/technology/suzuki-connect |
| S1605 | Videonetics Traffic Management System datasheet | https://www.videonetics.com/public/media/datasheet/new/ITMS.pdf |
| S1606 | Arcadis, ASTraM project page (re-read) | https://www.arcadis.com/en/projects/asia/india/transforming-bengaluru-traffic-with-the-astram-initiative/ |
| S1607 | Google India blog 6 Nov 2025, safety and disruption alerts in Maps | https://blog.google/intl/en-in/products/explore-communicate/google-maps-in-india-keeping-you-informed-with-new-safety-disruption-alerts/ |
| S1608 | 9to5Google, Google Maps India incident reporting on Android Auto, Jul 2024 (search summary) | https://9to5google.com/2024/07/25/google-maps-india-android-auto-incident-report/ |
| S1609 | NHAI press release 17 Oct 2023, ATMS Standards and Specifications 2023 | https://nhai.gov.in/nhai/sites/default/files/2023-10/Press_Release-ATMS_Policy.pdf |
| S1610 | ReadyAssist website | https://www.readyassist.in/ |
| S1611 | Millennium Post, Delhi blueprint to beat the jam, 25 Jun 2026 | https://www.millenniumpost.in/delhi/delhis-blueprint-to-beat-the-jam-665684 |
| S1612 | The Tribune, PWD seeks action on 89 traffic hotspots, 8 Aug 2025 | https://www.tribuneindia.com/news/delhi/pwd-seeks-action-on-89-traffic-hotspots |
| S1613 | Urban Acres, Bengaluru flyovers plan targets 25 choke points, 13 Sep 2026 (trade press) | https://urbanacres.in/bengaluru-flyovers-plan-targets-25-choke-points-as-traffic-worsens/ |
| S1614 | Swarajya, ATMS planned across 52,647 km, 23 Jul 2026 (Rajya Sabha reply) | https://swarajyamag.com/infrastructure/india-plans-advanced-traffic-management-systems-across-52647-km-of-highways-and-expressways |
| S1615 | NewKerala (IANS), highway network expansion, 10 Mar 2026 | https://www.newkerala.com/news/a/indias-highway-network-expands-over-60-per-cent-347.htm |
| S1617 | Whalesbook, NHAI ATMS across 1,205 km, 26 Jun 2026 (weak source) | https://www.whalesbook.com/news/English/transportation/NHAI-to-Deploy-Advanced-Traffic-Systems-Across-1205-km-of-Delhi-NCR-Highways/6a3e5d501ea2458e09600366 |
| S1618 | Deccan Herald, PUC fines story, Nov 2024 (search summary only; page returned 403) | https://www.deccanherald.com/amp/story/india%2Fdelhi%2Fover-27-lakh-vehicle-owners-fined-in-delhi-for-driving-sans-puc-certificate-since-january-1-3273102 |
| S1619 | KRDCL tender, Intelligent Traffic Management System for Bengaluru, 25 locations, 2024 (TCIL copy) | https://www.tcil.net.in/tender/pdf/24f2245_1.pdf |
| S1620 | Startup India, Public procurement page | https://www.startupindia.gov.in/content/sih/en/public_procurement.html |
| S1621 | ETV Bharat, Smart Cities Mission nears completion, 4 Aug 2026 | https://www.etvbharat.com/en/bharat/smart-cities-mission-nears-completion-with-97-percent-projects-executed-but-performance-varies-across-cities-enn26080404183 |
| S1622 | IHMCL RFP, Unified NHAI ATMS Software, 2026 (search summary) | https://ihmcl.co.in/wp-content/uploads/2026/08/Volume-2_Unified-NHAI-ATMS-SW-11-Aug-26.pdf |
| S1623 | TenderShark listing, NHAI ATMS on UER-II on OPEX mode (search summary) | https://www.tendershark.com/details/delhi-tender/national-highways-authority-of-india/d4099ee2-683c-4859-8b4d-217b97cbe76d |
| S1624 | VIZO361 and NextGen ERP AI video analytics price pages (vendor-reported, search summary) | https://vizo361.ai/pricing/roi-calculator |
| S1625 | MapmyIndia blog, MoU with MoRTH and IIT Madras, 17 Dec 2021 | https://about.mappls.com/blog/?p=5580 |
| S1800 | Asianet Newsable, Delhi traffic alert: truck breakdown on Ring Road (reproduces DTP post on X), 17 Oct 2026 | https://newsable.asianetnews.com/india/delhi-traffic-alert-truck-breakdown-on-ring-road-affects-commuters-articleshow-brigdxg |
| S1802 | Asianet Newsable, Barapullah Phase-III: Delhi Police blames structural bottleneck, Oct 2026 | https://newsable.asianetnews.com/india/barapullah-phase-iii-chaos-delhi-police-blames-structural-bottleneck-articleshow-p9mgccp |
| S1804 | ThePrint (PTI), Barapullah Phase-III sees massive jam, 5 Oct 2026 | https://theprint.in/india/barapullah-phase-iii-sees-massive-traffic-jam-google-maps-issue-and-lane-bottleneck-flagged/3062713/ |
| S1805 | The Policy Edge, Cabinet clears Rs 1,789.52 crore ITMS for 42 Delhi corridors, 30 Sep 2026 | https://www.policyedge.in/p/cabinet-clears-1789-crore-plan-for-traffic-responsive-signals-across-42-delhi-corridors |
| S1806 | ThePrint, AI grid with 2,500 cameras for Delhi traffic, 30 Sep 2026 | https://theprint.in/india/a-brain-to-manage-delhis-traffic-ai-grid-with-2500-cameras-to-flag-wanted-vehicles-track-crime/3058217/ |
| S1808 | AdvocateKhoj, Motor Vehicles Act 1988 section 127 | https://www.advocatekhoj.com/library/bareacts/motor/127.php |
| S1809 | AdvocateKhoj, Motor Vehicles Act 1988 section 116 | https://www.advocatekhoj.com/library/bareacts/motor/116.php |
| S1810 | Lawgist, Motor Vehicles Act 1988 section 122 | https://lawgist.in/motor-vehicles-act-1988/122 |
| S1811 | Khaitan and Co, Ergo: MoRTH Policy for Data Sharing from National Transport Repository (18 Aug 2025), 16 Sep 2025 | https://www.khaitanco.com/sites/default/files/2025-09/Ergo%20-%20Data%20Sharing%20policy%20-%20MoRTH%20-%2016%20Septemeber%202025.pdf |
| S1812 | dpdpa.com, DPDP Act 2023 section 7 | https://dpdpa.com/dpdpa2023/chapter-2/section7.html |
| S1813 | LiveLaw, How the DPDP Act lets the State switch itself off (section 17(2)(a)) (via search summary, page not fetched) | https://www.livelaw.in/lawschool/articles/one-notification-away-how-dpdp-act-lets-state-switch-itself-off-558643 |
| S1814 | Waze Partner Help, Share information with Waze | https://support.google.com/waze/partners/answer/15458258?hl=en |
| S1816 | Google India blog, Maps safety and disruption alerts, 6 Nov 2025 | https://blog.google/intl/en-in/products/explore-communicate/google-maps-in-india-keeping-you-informed-with-new-safety-disruption-alerts/ |
| S1821 | Maruti Suzuki, 24x7 Road Side Assistance | https://marutisuzuki.com/service/roadside-assistance |
| S1822 | Maruti Suzuki press release, ITMS expansion in Gurugram, 19 Oct 2026 | https://www.marutisuzuki.com/corporate/media/press-releases/2026/october/maruti-suzuki-expands-integrated-traffic-management-system-itms-initiative-in-gurugram |
| S1823 | The News Mill, DTC new SOP: faulty buses to be removed within 15 minutes, 23 May 2025 | https://thenewsmill.com/2025/05/dtc-issues-new-sop-faulty-buses-to-be-removed-within-15-minutes/ |
| S1824 | The Tribune, Youth dies as railway crossing pole falls on head, 19 Feb 2018 | https://www.tribuneindia.com/news/archive/punjab/youth-dies-as-rly-crossing-pole-falls-on-head-546091 |
| S1826 | BSI Knowledge, EN 12453 power operated doors, gates and barriers (via search summary, page not fetched) | https://knowledge.bsigroup.com/products/industrial-commercial-and-garage-doors-and-gates-and-pedestrian-doorsets-protective-devices-for-power-operated-doors-and-gates-requirements-and-test-methods |
| S1827 | ConstructionWorld, Delhi Traffic Police identifies Barapullah flyover bottleneck, 9 Oct 2026 | https://www.constructionworld.in/transport-infrastructure/highways-and-roads-infrastructure/delhi-traffic-police-identifies-barapullah-flyover-bottleneck/98537 |
| S1829 | Zee Business, G20 2023: Delhi Police partners with Mappls on closures and diversions (via search summary, page not fetched) | https://zeebiz.com/india/news-g20-summit-2023-delhi-police-partners-with-mappls-to-provide-real-time-route-closures-traffic-diversions-252541 |

## Appendix B: Model tables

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

## Appendix C: Dataset cards

Each card records what the item is, its size, its labels, its licence, how PRAVAH would use it and its known limits. Nothing here has been used in a PRAVAH run. Cards C.1 to C.6 are the 6 core datasets and tools; C.7 to C.10 are supporting items. A card marked unconfirmed on licence is read again before the first download.

### C.1 IISc UVH-26

UVH-26 is the main detector source, and it covers one city.

| Field | Detail |
|---|---|
| What it is | Annotated frames from Bengaluru Safe City cameras, released by AIM at IISc [S200] [S201] |
| Size | 26,646 images at 1080p from about 2,800 cameras over 4 weeks; about 90 GB listed [S200] [S201] |
| Labels | 14 vehicle classes; majority-vote and STAPLE consensus versions in COCO format [S200] [S201] |
| Licence | Data CC BY 4.0; released models Apache 2.0, except YOLO weights under AGPL 3.0 [S201] [S202] |
| PRAVAH use | Detector weights and validation |
| Known limits | One city; mini-bus accuracy is weak for every model; one passage of the paper prints 26,678 images [S201] |

### C.2 IDD, India Driving Dataset

IDD adds 10,004 road images from a vehicle viewpoint, with its licence unread.

| Field | Detail |
|---|---|
| What it is | Road scenes from drive sequences in Hyderabad and Bengaluru, IIIT Hyderabad [S204] |
| Size | 10,004 finely annotated images from 182 sequences [S204] |
| Labels | 34 classes in a 4-level hierarchy, with segmentation masks [S204] |
| Licence | Unconfirmed; shown before download and not retrieved [S205] |
| PRAVAH use | Scene and drivable-area checks outside Bengaluru junction cameras |
| Known limits | Vehicle-mounted viewpoint; no detection accuracy benchmark found [S204] |

### C.3 OpenStreetMap

OpenStreetMap supplies the twin geometry, which is unchecked for all 6 jam points.

| Field | Detail |
|---|---|
| What it is | Open map data for the Delhi twin and the routing graph |
| Size | Extract not yet pulled |
| Labels | Road ways, lanes where mapped, signal nodes, one-way and tunnel tags |
| Licence | Unconfirmed in this cycle; Open Database Licence from general knowledge |
| PRAVAH use | Twin geometry through netconvert and road-time ranking [S437] |
| Known limits | Lane counts and merge geometry may be missing or wrong; the six jam points have not been checked |

### C.4 SUMO

SUMO carries the merge twin and is not yet calibrated for India.

| Field | Detail |
|---|---|
| What it is | Open traffic simulator, used as a tool [S268] |
| Size | Not applicable; the planned network is one merge and its approaches |
| Labels | Surrogate safety outputs such as time to collision and post-encroachment time [S436] |
| Licence | EPL 2.0 [S268] |
| PRAVAH use | Delhi merge twin, controller training and comparison |
| Known limits | Default thresholds and signal programmes are not calibrated for India; two-wheeler filtering needs a lateral model not yet tested [S437] |

### C.5 OSRM

OSRM ranks help by road time, and its licence still has to be read.

| Field | Detail |
|---|---|
| What it is | Open road routing engine over OpenStreetMap data |
| Size | Not applicable |
| Labels | Not applicable |
| Licence | Unconfirmed; commonly listed as BSD 2-clause, with no entry in the source register |
| PRAVAH use | Road travel time from each help unit to an event |
| Known limits | Static speeds unless traffic is supplied; ignores the current jam in its first version |

### C.6 Public CCTV clips

No CCTV clip has been selected, so stall detection has no test set yet.

| Field | Detail |
|---|---|
| What it is | Recorded public video of stopped vehicles, queues and merges |
| Size | None selected yet |
| Labels | To be hand-labelled: stop start and end, queue tail, vehicle class |
| Licence | Differs by source; each clip needs a named source and licence or written permission |
| PRAVAH use | Stop timer, queue meter and demo replay |
| Known limits | Camera height, angle, night and rain coverage unknown; faces and plates must be blurred in anything shown |

### C.7 DriveIndia, cross-check only

DriveIndia adds 24 classes under terms that bar commercial use.

| Field | Detail |
|---|---|
| What it is | Indian traffic object detection set from TiHAN, IIT Hyderabad [S206] |
| Size | 66,986 images with about 4.71 lakh instances [S206] |
| Labels | 24 classes including temporary barriers, cones, animals and potholes [S206] |
| Licence | Academic and non-commercial research [S206] |
| PRAVAH use | Behaviour check on classes UVH-26 lacks; never part of a delivered model |
| Known limits | Public availability not confirmed; vehicle-mounted viewpoint |

### C.8 AI City 2021 anomaly track, reference only

The AI City track is the source of the 0.95 stall score and comes from US highways.

| Field | Detail |
|---|---|
| What it is | US highway camera video with stalled vehicles and crashes [S1417] |
| Size | Not recorded in our notes |
| Labels | Anomaly start times [S1417] |
| Licence | Unconfirmed; challenge terms not read |
| PRAVAH use | The published reference for stall detection [LIT S1416] |
| Known limits | US highways, not Indian mixed traffic; scores stalls and crashes together [LIT S1416] |

### C.9 RT-DETRv2-S weights

The released small detector is Apache 2.0 and unmeasured on Delhi video.

| Field | Detail |
|---|---|
| What it is | Detector weights trained on UVH-26 and released by its authors [S202] |
| Size | Small variant of the model family |
| Labels | The UVH-26 vehicle classes [S200] |
| Licence | Apache 2.0 [S201] [S202] |
| PRAVAH use | The prototype detector |
| Known limits | 0.5362 mAP50:95 over 14 classes on the authors' test set; unmeasured on Delhi, night or rain [LIT S201] |

### C.10 ByteTrack

ByteTrack is MIT licensed, with published scores on pedestrians only.

| Field | Detail |
|---|---|
| What it is | Multi-object tracking method that associates low-score boxes as well as high [S221] |
| Size | Not applicable |
| Labels | Not applicable |
| Licence | MIT [S269] |
| PRAVAH use | Track identities for the stop timer and queue meter |
| Known limits | Published scores are on pedestrian video; behaviour in dense two-wheeler traffic is unmeasured [LIT S221] |

## Appendix D: Glossary

Terms are grouped by subject. Each meaning is given as it is used in this document.

### D.1 Traffic and queue terms

| Term | Meaning here |
|---|---|
| Arterial | A main city road that carries through traffic |
| Blockage | A vehicle or obstruction that takes a lane out of use |
| Bottleneck | A point where road capacity falls below the traffic arriving |
| Capacity | The most vehicles a road section can pass in an hour |
| Capacity drop | The fall in outflow once a queue forms and merging turns disorderly |
| Choke point | A spot where jams recur, whatever the cause |
| Clearance time | Minutes from a vehicle stopping to the lane flowing again |
| Cumulative queue model | A count of arrivals against departures, minute by minute, giving queue and delay |
| Demand | Vehicles arriving at a section in an hour |
| Diversion share | The part of arriving traffic that takes another route after an alert |
| Merge | A place where two roads or streams join into one |
| PCU | Passenger car unit, a weight that converts mixed vehicles into car equivalents |
| Person-hour | One person delayed or saved for one hour |
| Queue spillback | A queue growing back far enough to block another junction |
| Ramp metering | Signals that release vehicles from an entry ramp one or a few at a time |
| Secondary crash | A crash caused by the queue or distraction from an earlier incident |
| Turn-taking | Letting two merging roads move one at a time |
| Value of travel time | The rupee value placed on one hour of a traveller's time |
| Vehicle-hour | One vehicle delayed for one hour |
| Zipper merge | Drivers from two lanes joining one lane alternately |

### D.2 Product and field terms

| Term | Meaning here |
|---|---|
| Approval queue | The list of proposed fixes waiting for a duty officer |
| Cause card | The screen item naming why a jam formed, with the frame that shows it |
| Clearance log | The record of cause, approver, action and minutes for each event |
| Command centre | The screen where an officer sees jams and approves fixes |
| Duty officer | The police officer on shift who approves or rejects each proposal |
| Fail-open | A fault leaves the barrier arms up |
| Jam atlas | A future map of every cause of every logged jam |
| Presence sensor | A road loop or radar that senses a vehicle under the barrier arm |
| Shadow mode | The system proposes fixes while no one acts on them |
| Stop timer | A count of how long one tracked vehicle has not moved |
| Twin | A computer simulation of one real merge or road |

### D.3 Public bodies, systems and law

| Term | Meaning here |
|---|---|
| ATMS | Advanced Traffic Management System, the NHAI highway camera and control set [S1225] |
| CSR | Corporate social responsibility spending |
| DPDP | Digital Personal Data Protection Act 2023 and Rules 2025 [S036] |
| DTC | Delhi Transport Corporation, the city bus operator |
| EN 12453 | European safety standard for powered doors, gates and barriers [S1826] |
| FHWA | Federal Highway Administration of the United States |
| GeM | Government e-Marketplace, the public procurement portal |
| ICCC | Integrated Command and Control Centre of a city |
| ITMS | Intelligent Traffic Management System, a tendered camera and signal programme |
| JCB | A backhoe loader, named in India after its best known maker |
| MCD | Municipal Corporation of Delhi |
| MoRTH | Ministry of Road Transport and Highways |
| NHAI | National Highways Authority of India |
| PWD | Public Works Department |
| Rule 167A | Central Motor Vehicles rule on electronic monitoring and enforcement [S019] |
| SPV | Special Purpose Vehicle, the company that ran a city's Smart Cities works |
| VAHAN | The national vehicle registration database |
| 1033 | The national highway helpline [S1227] |

### D.4 Technology and modelling

| Term | Meaning here |
|---|---|
| ANPR | Automatic number plate recognition |
| ByteTrack | A published method for following objects across video frames |
| CCTV | Fixed video cameras |
| F1 score | A single accuracy figure combining how many events are found and how many alerts are right |
| mAP50:95 | Mean average precision across overlap thresholds, the usual object detector score |
| OpenStreetMap | Open road map data used for the twin and routing |
| OSRM | Open Source Routing Machine, used to rank help by road time |
| PPO | Proximal Policy Optimisation, a method for learning a control policy |
| RLVD | Red light violation detection |
| RL | Reinforcement learning, learning a policy by reward |
| RT-DETR | A real-time object detection model family |
| SUMO | Simulation of Urban Mobility, an open traffic simulator |
| UVH-26 | An IISc set of 26,646 Bengaluru traffic camera images [S201] |
| Waze for Cities | A partner programme through which public bodies share closures with Waze [S1414] |

### D.5 Money, market and evidence tags

| Term | Meaning here |
|---|---|
| ACV | Annual contract value of one city contract |
| BCR | Benefit-cost ratio, benefit divided by cost; written on slides as rupees returned per rupee |
| CAC | Cost of winning one customer |
| Gross margin | Revenue less compute and support, as a share of revenue |
| LTV | Revenue margin earned over the life of a contract, here with no discounting or churn |
| SAM | Serviceable available market |
| SOM | Share of the serviceable market the plan expects to win by year 3 |
| TAM | Total addressable market |
| Tornado | A chart of how far the result moves when each input takes its low and high value |
| Bear, base, bull | The low, central and high scenarios with all inputs moved together |
| [S + source number] | A fact from the numbered source list |
| [LIT S + source number] | A published experiment or model result |
| [MODEL T4] | A figure computed by the team's model, in the table named |
| [ASSUMP A07] | A stated assumption from the register |
| DESIGN | A rule the team proposes and has not tested |
| TARGET | A threshold the team sets for itself, to be measured |
| PLANNED | Work that has not started |

## Appendix E: Conflicts, method limits and the validation plan

Where two sources disagree, the table states which figure is used and why. Method limits follow, then the facts that were searched for and not found, then the validation plan.

### E.1 Conflicts on jam causes and city operations

| ID | Topic | One reading | Other reading | Used here |
|---|---|---|---|---|
| C01 | Delhi jam points | 62 hotspots, April 2025 [S1004] | 233 locations, March 2025 [S1002]; 134 points in 2024 [S1025] | 233 for sizing, with its date; the counts are never added |
| C02 | Bus removal time in Delhi | About 40 minutes to attend [S1204] | Often two hours or more to remove, 2018 [S1205] | Model keeps 45 minutes [ASSUMP A12] |
| C03 | Removal target against our assumption | DTC target of 15 minutes [S1823] | 20 minutes with PRAVAH [ASSUMP A13] | Both shown; one is a bus target and one an assumption for mixed vehicles |
| C04 | DTC breakdowns a day | 79 for DTC and cluster buses [S1204] | Over 112 DTC buses [S1207] | 79, police data read in full |
| C05 | Highway stalled-vehicle detection | Planning text: highway help waits for a call | 2023 ATMS standard detects stalled vehicles [S1225] | The standard; no claim of a detection gap on ATMS stretches |
| C06 | Delhi incident detection | Planning text: cameras see and no one acts | Delhi traffic system includes incident detection [S1805] | Gap stated as dispatch and clearance only |
| C07 | Barapullah merge width | Eight or nine lanes into three [S1802] | Three lanes into two [S1014] | Police words used only as a quotation |
| C08 | Towing penalty under section 201 | ₹500 ceiling [S1219] | ₹50 an hour in an older consolidated text [S1219] | ₹500, to be checked against the Gazette |
| C09 | Stray cattle calls in Delhi | 25,593 from January 2023 to February 2025 [S1010] | A near equal count for seven weeks of 2025, from a report not in the source list | The longer period |
| C10 | Delhi waterlogging | 445 hotspots, 57 recurrent [S1021] | 225 logged instances [S1020] | Different measures, each named |
| C11 | Congestion sources | United States national shares [S1000] | A corridor can differ from the national figure, per the same agency | Shown as a pointer with a United States label |
| C12 | Bengaluru breakdown share year | Search summary reads 2025 | Item age points to 2024 [S1017] | Written as 2024, to be confirmed |

### E.2 Conflicts on Maruti, market and evidence

| ID | Topic | One reading | Other reading | Used here |
|---|---|---|---|---|
| C13 | Maruti response vehicles | 811 [S1600] | 806 on another page of the same report [S1600] | 9,600 or more breakdowns a month, which both support |
| C14 | Maruti service touchpoints | 5,926 at 31 March 2026 [S1602] | 6,000 or more in July 2026 [S1601] | The later figure |
| C15 | Maruti roadside calls | Planning value of 10 lakh a year | 9,600 a month from response teams, about 1.15 lakh a year [S1600] | The sourced figure, as a floor [ASSUMP A49] |
| C16 | Expressway length | 3,052 km access controlled [S1615] | 7,332 km in a search summary | 3,052 km |
| C17 | NCR highway system cost | ₹238.2 crore [S1617] | ₹645.59 crore in a search summary | Neither on slides |
| C18 | FHWA four-minute rule | 4 minutes of delay per peak lane-minute blocked [S1406] | Queues multiplied by four [S1407] | The delay wording, with a United States label |
| C19 | Service patrol benefit-cost | 2 to 36 per rupee across 26 studies [S1408] | 3 to 10 is the common band [S1409] | Slide shows 2 to 36; the studies are old |
| C20 | Minnesota throughput | 14% fall in vehicle miles with meters off [S1400] | Not a measure of merge capacity recovered | Not used to set turn-taking recovery |
| C21 | Metering side effects | Travel time and crashes better with meters [S1400] | Fuel use worse by 5.5 million gallons a year [S1400] | Both stated |
| C22 | Rerouting share | 4 to 22% from detectors [S1411] | Up to 40% in surveys [S1411] | Field data, with a 10% base [ASSUMP A14] |
| C23 | Detector headline score | 0.67 on car, bus and truck [S201] | 0.5652 across 14 classes for the same model [S201] | Slide quotes the small model across 14 classes, 0.54 |
| C24 | DPDP Rules date | 13 November 2025 in some law notes [S819] | 14 November 2025 [S036] | 14 November 2025 |

### E.3 Conflicts inside the team's own material

These open points are limits a reader should hold against the slides.

| ID | Where | Conflict | Reading taken here |
|---|---|---|---|

### E.4 Limits of the queue and value model

The model is a minute-by-minute count of arrivals and departures. Twelve limits could make its numbers wrong, and six of them push toward a higher return.

| ID | Limit | Direction of the error | What would fix it |
|---|---|---|---|
| M01 | Arriving traffic is constant for every blockage, so each event is treated as happening in busy hours [ASSUMP A08] | Overstates | Count events by hour |
| M02 | Every yearly event on every segment gets the full cut from 45 to 20 minutes [ASSUMP A12] [ASSUMP A13] | Overstates | Log which events a crew can reach in time |
| M03 | Extra cranes, crews or fuel needed to reach 20 minutes carry no cost line | Overstates | Add tow capacity cost from a city quotation |
| M04 | Rerouted vehicles bear no delay on the detour [ASSUMP A14] | Overstates | Simulate the detour road |
| M05 | Merge benefit depends on peak demand sitting between 95% and 100% of capacity [ASSUMP A02] | Either way | Measure demand at each point |
| M06 | The turn-taking recovery of 40% has no source as a number [ASSUMP A06] | Either way | Twin, then field observation |
| M07 | Barrier red phases add waiting that is not modelled as lane by lane | Overstates | Simulate in SUMO |
| M08 | Value of travel time is one figure for all users [ASSUMP A16] | Either way | Use a local study |
| M09 | The result counts time, fuel and carbon only | Understates | Add crash and health effects once data exist |
| M10 | No discounting, and barrier cost is spread evenly over its life [ASSUMP A30] | Slightly overstates | Discounted cash flow |
| M11 | Bear and bull move many inputs together, including the number of pilot sites [ASSUMP A32] [ASSUMP A33] | Widens the range | Report per-site returns alongside |
| M12 | Highway help is outside the pilot return, so its inputs show no swing in the tornado [MODEL T6] | Neither | Report highway hours separately [MODEL T5] |

The pilot return stays above ₹11 per rupee when any one input is set to its worst tested value, the lowest being ₹11.3 for corridor demand [MODEL T6]. This one-at-a-time test does not protect against several inputs being wrong together, which is what the bear case of ₹3.0 shows [MODEL T4]. M01 and M03 are outside both tests.

### E.5 Limits of the market, evidence and design work

| ID | Limit | Effect |
|---|---|---|
| L01 | Five of the seven serviceable cities have estimated site counts [ASSUMP A41] | City market could be far off |
| L02 | Highway total market uses a planned length of 52,647 km [S1614] | Total market includes roads with no equipment yet |
| L03 | Towing layer is scaled from one Delhi figure read in a search summary [S1618] | Weakest market layer |
| L04 | Lifetime value has no churn or discounting [MODEL T9] | Overstates |
| L05 | Cost to win a city is not sourced [ASSUMP A62] | Payback could be much longer |
| L06 | Several sources were read only as search summaries or press reproductions | Wording and figures need checking against the originals |
| L07 | The three police quotations were read from press copies of posts on X [S1800] [S1802] [S1804] | Check the original posts before submission |
| L08 | Evidence on turn-taking is lane-based United States ramp metering [S1400] [S1403] | Does not transfer to mixed traffic without a test |
| L09 | Stalled-vehicle accuracy is from United States video [S1416] | Indian junction accuracy unknown |
| L10 | The search for prior work on camera-triggered barriers was limited | Claim stays "new for this combination" |
| L11 | Regulation was read from unofficial copies of statutes in places [S1808] [S1812] | Legal review needed |
| L12 | No user research has been run | Demand and willingness to pay unknown |

### E.6 Searched for and not found

Eleven things were looked for and not found. For some of them the session's web search allowance ran out before the usual number of queries was reached.

| ID | Not found | Consequence |
|---|---|---|
| N01 | A published accuracy figure for queue length from Indian traffic cameras | The 15 m figure is a target only |
| N02 | An Indian count of expressway breakdowns | Highway volume is assumed [ASSUMP A20] |
| N03 | Indian wait time for highway help | Weakest input [ASSUMP A21] |
| N04 | A per-segment count of lane-blocking stops in Delhi | Model value is assumed [ASSUMP A11] |
| N05 | A provision naming an automatic barrier for merge control | Legal authority is open |
| N06 | A published trial of alternating barriers at an urban merge | No field evidence for the barrier |
| N07 | A standing Delhi agreement with Google Maps or Mappls for closures | Map route is unproven in Delhi |
| N08 | An automatic stopped-car feed from Suzuki Connect | Integration is a proposal |
| N09 | A quotation from MoRTH or Maruti leadership on jams from breakdowns, merges or towing | Only police quotations used |
| N10 | An Indian annual maintenance rate for barriers and signal controllers | Upkeep share is assumed [ASSUMP A31] |
| N11 | A study ranking Indian jam causes by delay hours | The next-cause ranking is the team's |

### E.7 Validation plan, planned and not yet run

Customer interviews are planned for 2 to 8 December, and no interview has taken place. The five groups and pass marks below are targets that the team sets for itself (TARGET).

| Group | Number | What is tested | Passes if (TARGET) |
|---|---|---|---|
| Traffic police | 5 | Would approve a ranked fix in one tap | 4 of 5 say yes |
| Control-room staff | 3 | The approval queue fits a shift | 3 of 3 would use it |
| Tow and JCB crews | 8 | Would take jobs from an app at ₹100 a job [ASSUMP A56] | 5 of 8 say yes |
| Commuters | 30 | Would trust a map alert from the city | 20 of 30 say yes |
| Car owners | 20 | Would accept a police call after a breakdown | 15 of 20 agree |

Five claims matter most to the case and are validated in three stages.

| Claim | Stage 1, before 12 December | Stage 2, pilot survey | Stage 3, live pilot |
|---|---|---|---|
| A camera can find a stop within 2 minutes | Recorded clips | Pilot camera video | Events checked by hand |
| A lane stays blocked about 45 minutes today | Police and crew interviews | Camera clock | Before and after comparison |
| Turn-taking reduces delay at a merge | SUMO twin | Observation of police regulating a merge | Light-only trial where permitted |
| An officer will approve in one tap | Interviews with a mock screen | Shadow mode | Logged approval times |
| A city will pay about ₹1.8 lakh a site [ASSUMP A27] | None | Written quotation request | Signed work order |
