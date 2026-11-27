{ const s = await figma.getNodeByIdAsync("S6");
skeleton(s,5,4,"TECHNICAL FEASIBILITY AND SCALABILITY","S06 · THE ENGINE",V.h["6"],V.src["6"]);
lane(s,48,238,272,"WHAT WE BUILD",C.navy); lane(s,48,522,250,"MODELS",C.blue); lane(s,48,784,170,"PROOF",C.green);
const e1=exh(s,96,238,1776,272,"6.1","THE PRAVAH STACK: FROM A CAMERA FRAME TO A CLEARED ROAD",{layer:true});
const COLS=[["INPUTS",C.slate,["City CCTV","Highway cameras","Map and tow feeds"]],["PERCEPTION",C.blue,["Vehicle detector","Tracker, stop timer","Queue length meter"]],
 ["DECISION",C.navy,["Cause finder","Merge timing agent","Help ranker"]],["ACTION",C.green,["Barrier controller","Tow and JCB dispatch","Map alert feed"]],
 ["COMMAND CENTRE",C.amberD,["Live jam map","One-tap approvals","Clearance log"]]];
const CW=316, GP=42;
COLS.forEach((c,i)=>{ const x=14+i*(CW+GP); const hd=frame(e1,x,52,CW,38,{fill:c[1],stroke:C.ink,sw:2,name:"HEAD "+c[0]}); txt(hd,0,0,c[0],{f:"cap",size:21,color:C.paper,cx:CW/2,cy:19});
  c[2].forEach((b,j)=>{ const bx=frame(e1,x,100+j*56,CW,48,{fill:(i===2&&j<2)?C.amberT:C.paper,stroke:C.ink,sw:2,name:"BOX "+b}); txt(bx,0,0,b,{f:"tabB",size:21,cx:CW/2,cy:24}); });
  if(i<4) arrow(e1,x+CW+6,180,x+CW+GP-6,180,C.ink,2.5,10); });
const e2=exh(s,96,522,1100,250,"6.2","EVERY MODULE: PUBLIC DATA, PUBLISHED RESULT, ROUND 2 TARGET",{reserve:170}); pill(e2,0,10,"LIT",{right:1004}); pill(e2,0,10,"TARGET",{right:1086});
table(e2,14,46,[160,206,186,330,190],["Module","Model","Public data","Published (LIT)","Round 2 target"],[
 ["Detection","RT-DETRv2-S","IISc UVH-26",V.lit_det,"15+ FPS, laptop"],
 ["Stalled vehicle","Tracker + timer","CCTV clips",V.lit_stall,"found in 2 min"],
 ["Queue length","Track geometry","UVH-26, SUMO",V.lit_queue,"within 15 m"],
 ["Merge timing","PPO agent, SUMO","Delhi merge twin",V.lit_ramp,"beats fixed turns"],
 ["Help ranking","Road-time ranking","OpenStreetMap","OSRM, open source","nearest in 95%"]],{hh:34,rh:34,size:20,name:"stack"});
const e3=exh(s,1208,522,664,250,"6.3","FRAME TO ALERT UNDER 200 MS (TARGET)",{accent:C.amber});
wfall(e3,14,46,636,198,[["Decode",20],["Detect",60],["Track",15],["Cause",30],["Rank",15],["Publish",20]].map(r=>({label:r[0],value:r[1],text:"+"+r[1],color:C.blue})).concat([{label:"Total",value:160,kind:"total",text:"160",color:C.navy}]),{max:180,bw:54});
const e4=exh(s,96,784,860,170,"6.4","DELHI MERGE TWIN (SUMO): INDIAN VEHICLE MIX",{accent:C.green});
rect(e4,14,54,330,22,C.asphalt,{name:"R1"}); rect(e4,14,92,330,22,C.asphalt,{name:"R2"}); poly(e4,[[344,54],[470,73],[470,95],[344,114]],C.asphalt,{name:"MERGE"}); rect(e4,470,73,376,22,C.asphalt,{name:"OUT"});
for(let x=482;x<830;x+=30) rect(e4,x,83,16,2,C.paper,{name:"DASH"});
stackH(e4,14,124,500,36,V.mix.map((m,i)=>({value:m[1],text:m[0]+" "+m[1]+"%",color:[C.navy,C.blue,C.amber,C.green,C.mute][i],tc:i===2?C.ink:C.paper})),{minIn:150});
txt(e4,528,128,V.mix.slice(2).map(m=>m[0]+" "+m[1]+"%").join(", "),{f:"tabB",size:20,maxW:318,min:20});
const e5=exh(s,968,784,904,170,"6.5","THE COMMAND CENTRE THE JURY SEES ON 12 DECEMBER",{reserve:110}); pill(e5,0,10,"PLANNED",{right:890});
const ui=frame(e5,14,50,876,112,{fill:C.mist,stroke:C.ink,sw:2,name:"UI"}); rect(ui,0,0,876,24,C.navy,{name:"UIBAR"}); [0,1,2].forEach(k=>oval(ui,10+k*16,7,10,10,[C.red,C.amber,C.green][k]));
txt(ui,70,0,"PRAVAH  ·  North-West Delhi  ·  runs on one laptop",{f:"tabB",size:18,color:C.paper,cy:12,name:"MICRO ui"});
const mp=frame(ui,10,30,280,76,{fill:C.paper,stroke:C.ink,sw:1.5,name:"MAP"}); const HV=[0,1,1,2,0,3,1,0,2,4,1,0,1,2,5,1];
for(let r=0;r<4;r++) for(let c=0;c<16;c++) rect(mp,4+c*17,4+r*17,15,15,HOT[HV[(c+r*3)%16]],{name:"TILE"});
[["Bus stalled, Madhuban","approve crane",C.red],["Merge choke, Mukarba","turns on",C.blue]].forEach((r,k)=>{ const y=34+k*36;
  oval(ui,304,y+6,14,14,r[2]); txt(ui,326,y,r[0],{f:"tabB",size:18,name:"MICRO ui"}); const b=frame(ui,560,y-2,150,30,{fill:k?C.sky:C.amber,stroke:C.ink,sw:1.5,name:"UIBTN"}); txt(b,0,0,r[1],{f:"tabB",size:18,cx:75,cy:15,name:"MICRO ui"}); });
txt(ui,724,30,"Queue by hour",{f:"tabB",size:18,name:"MICRO ui"}); [22,36,52,34,26,44,24].forEach((v,k)=>rect(ui,724+k*20,106-v,14,v,k===2?C.red:C.blue,{name:"UIBAR2"}));
concl(s,"CONCLUSIVELY",[["Planned for 2 to 12 December: ","Y"],["public data, open tools, and every gain tested in the twin before a street.",""]]);
results.push({slide:s.id,total:s.findAll(()=>true).length}); }
