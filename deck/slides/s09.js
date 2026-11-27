{ const s = await figma.getNodeByIdAsync("S9");
skeleton(s,8,7,"FEASIBILITY AND SCALABILITY","S09 · THE ROADMAP",V.h["9"],V.src["9"]);
lane(s,48,238,342,"SCALE",C.navy); lane(s,48,592,362,"DELIVERY",C.navy);
const e1=exh(s,96,238,860,342,"9.1","THREE HORIZONS, EACH WITH A GATE TO PASS");
const HZ=[["H1  PILOT","DEC 2026 TO JUN 2027",[V.n_sites+" sites in Delhi","Shadow mode, then live","Tow crews on the app"],"Gate: jam minutes down 30%"],
 ["H2  CITY","2027 TO 2028",["Delhi plus two metros","Barrier kits at merges","Maruti assist routing"],"Gate: 2 paying cities"],
 ["H3  NATIONAL","2029 TO 2031",["The "+V.cities167+" camera cities","Highway corridors","A national jam atlas"],"Gate: every jam has a cause"]];
HZ.forEach((h,i)=>{ const x=14+i*282, f=frame(e1,x,52,272,282,{fill:i===0?C.sky:C.paper,stroke:C.ink,sw:2,name:"HZ "+i}); rect(f,0,0,272,5,[C.blue,C.navy,C.green][i],{name:"RULE"});
  txt(f,12,10,h[0],{f:"cap",size:21,color:C.navy}); txt(f,12,42,h[1],{f:"mono",size:14,color:C.slate,name:"META date"});
  h[2].forEach((b2,k)=>{ rect(f,12,78+k*42+10,8,8,C.blue,{name:"DOT"}); txt(f,28,78+k*42,b2,{f:"tab",size:20,maxW:236}); });
  const g=frame(f,10,212,252,60,{fill:C.amberT,stroke:C.ink,sw:1.5,name:"GATE"}); txt(g,10,0,h[3],{f:"tabB",size:20,color:C.amberD,w:232,h:60}); });
const e1b=exh(s,968,238,420,342,"9.2","NEXT JAM CAUSES, THEN AN ATLAS",{accent:C.green});
table(e1b,14,48,[170,222],["Cause","Where"],V.next,{hh:34,rh:52,size:20,name:"next"});
const e2=exh(s,1400,238,472,716,"9.3","ROLLOUT WAVES BY STATE",{accent:C.green});
const g2=india(e2,14,52,444,MAP,st=>[C.mist,C.green,C.blue,C.navy2][V.waves[st]||0]);
callout(e2,g2(28.70,77.10),236,70,"Wave 1: Delhi pilot");
table(e2,14,528,[150,294],["Wave","States"],V.wave_rows,{hh:34,rh:50,size:20,name:"waves",cell:(i,j)=>j===0?{f:[C.green,C.blue,C.navy2][i],tc:C.paper,b:true}:null});
const e3=exh(s,96,592,640,362,"9.4","ROUND 2 BUILD, 2 TO 12 DECEMBER",{accent:C.amber});
gantt(e3,14,50,214,35,30,["2","3","4","5","6","7","8","9","10","11","12"],[{label:"Setup, data",s:0,e:1},{label:"Detection, tracks",s:1,e:3},{label:"Stop timer, queue",s:2,e:4},{label:"Merge twin",s:0,e:2},{label:"Merge timing agent",s:2,e:6,color:C.navy},{label:"Help ranking, app",s:4,e:7},{label:"Midpoint review",s:5,e:6,color:C.amber},{label:"Command centre",s:5,e:8},{label:"Tests and film",s:7,e:10,color:C.green}]);
const e4=exh(s,748,592,640,362,"9.5","RISKS SCORED P × I, EACH WITH A CONTROL",{accent:C.red});
const RK=[["Barrier hits a rider",2,5,"lowers on a clear gap only"],["Wrong alert",3,3,"officer approves each fix"],["Owner privacy",2,4,"plate lookup by police only"],["No barrier law",3,4,"police trial permit first"],["Camera access",3,4,"public clips first"],["Sim to street",3,4,"shadow mode first"]];
table(e4,14,48,[214,44,44,310],["Risk","P","I","Control"],RK.map(r=>[r[0],String(r[1]),String(r[2]),r[3]]),{hh:34,rh:36,name:"risk",align:["LEFT","CENTER","CENTER","LEFT"],cell:(i,j,v)=>(j===1||j===2)?{f:HOT[Math.min(5,parseInt(v)+(parseInt(v)>=4?1:0))],tc:parseInt(v)>=4?C.paper:C.ink,b:true}:null});
note(e4,14,300,612,"All six controls ","are built or mocked in Round 2.",{bar:C.red,lc:"R"});
concl(s,"THEREFORE",[["Fund a 90-day "+V.pilot_area+" pilot in shadow mode: ","Y"],[V.n_sites+" sites, one duty officer, and every fix tested in the twin first.",""]]);
results.push({slide:s.id,total:s.findAll(()=>true).length}); }
