{ const s = await figma.getNodeByIdAsync("S1"); s.children.slice().forEach(c=>c.remove()); s.fills=[{type:"SOLID",color:C.paper}];
tri(s,0);
logo(s,48,26,170,56,"Maruti Suzuki"); logo(s,230,26,190,56,"IIT Bombay E-Summit"); logo(s,432,26,120,56,"I Hack");
txt(s,48,98,"MARUTI SUZUKI INNOVATION  ×  IIT BOMBAY E-SUMMIT  ×  I HACK  |  IDEATHON 2026",{f:"monoB",size:15,color:C.slate,name:"META event"});
txt(s,40,122,"PRAVAH",{f:"dispX",size:150,color:C.navy,name:"TITLE"});
const sg=frame(s,724,142,46,118,{fill:C.asphalt,name:"SIGNAL big"}); oval(sg,9,9,28,28,C.lampR); oval(sg,9,45,28,28,C.lampA); oval(sg,9,81,28,28,C.green);
txt(s,48,292,"JUNCTION INTELLIGENCE FOR INDIAN ROADS",{f:"cap",size:34,color:C.blue,maxW:930,min:26});
const rb=frame(s,48,342,932,14,{fill:C.asphalt,name:"ROADBAR"}); for(let x=10;x<918;x+=34) rect(rb,x,6,18,2,C.amber,{name:"DASH"});
rect(s,55,381,932,262,C.amber,{stroke:C.ink,sw:2,name:"BACK: verdict"}); const v=frame(s,48,374,932,262,{fill:C.navy,stroke:C.ink,sw:2,name:"CARD: verdict"}); rect(v,0,0,8,262,C.amber,{name:"BAR"});
txt(v,32,18,"OUR ANSWER",{f:"cap",size:20,color:C.amber,name:"MICRO label"});
txt(v,32,50,"A city jam often starts at one spot: a merge that chokes or a vehicle that blocks a lane. PRAVAH reads the cameras a city already has, aims to find that spot in minutes and get it cleared.",{f:"semi",size:24,color:C.paper,w:870});
txt(v,32,160,"The fix: roads take turns at barriers, a tow is sent, or maps reroute drivers. An officer approves each one. The camera sees a 2010 car and a 2026 car alike.",{f:"semi",size:21,color:C.sky2,w:870});
txt(s,48,656,"TEAM PRAVAH",{f:"cap",size:26,color:C.navy});
table(s,48,696,[300,460,172],["Team member","Institution","Role"],V.team,{hh:40,rh:44,name:"team"});
txt(s,48,796,"WHAT PRAVAH CLEARS",{f:"cap",size:20,color:C.slate,name:"MICRO areas"});
["MERGES","BREAKDOWNS","PARKING","CLOSURES","HIGHWAYS"].forEach((a,i)=>{ rect(s,53+i*188,833,176,52,C.amber,{stroke:C.ink,sw:2,name:"BACK: area"}); const f=frame(s,48+i*188,828,176,52,{fill:i%2?C.sky:C.paper,stroke:C.ink,sw:2,name:"CARD: area "+a});
  txt(f,0,0,a,{f:"cap",size:21,color:C.navy,cx:88,cy:26}); });
[["SEE","jam on camera",C.blue,"city camera"],["FIND","why it jams",C.navy,"PRAVAH itself"],["CLEAR","barrier or tow",C.green,"officer approves"],["CONFIRM","traffic moving",C.amberD,"same camera"]].forEach((r,i)=>{ const x=48+i*235;
  const f=frame(s,x,904,220,112,{fill:C.paper,stroke:C.ink,sw:2,name:"CARD: step "+r[0]}); rect(f,0,0,8,112,r[2],{name:"BAR"});
  txt(f,20,8,(i+1)+"  "+r[0],{f:"cap",size:24,color:r[2]}); txt(f,20,46,r[1],{f:"bold",size:21,maxW:192}); txt(f,20,76,r[3],{f:"tab",size:20,color:C.slate,maxW:192});
  if(i<3) arrow(s,x+222,960,x+233,960,C.ink,2.5,9); });
const PW=860, PH=990, m=frame(s,1012,30,PW,PH,{fill:C.mist,name:"MAP: junction"}); const cx=430, cy=470;
rect(m,cx-56,0,112,PH,C.asphalt,{name:"ROADV"}); rect(m,0,cy-56,PW,112,C.asphalt,{name:"ROADH"});
for(let y=8;y<PH-20;y+=34) if(Math.abs(y+9-cy)>130) rect(m,cx-1,y,2,18,C.paper,{name:"DASH"});
for(let x=8;x<PW-20;x+=34) if(Math.abs(x+9-cx)>130) rect(m,x,cy-1,18,2,C.paper,{name:"DASH"});
for(let k=0;k<7;k++){ rect(m,cx-52+k*15,cy-122,9,26,C.paper,{name:"ZEBRA"}); rect(m,cx-52+k*15,cy+96,9,26,C.paper,{name:"ZEBRA"});
  rect(m,cx-122,cy-52+k*15,26,9,C.paper,{name:"ZEBRA"}); rect(m,cx+96,cy-52+k*15,26,9,C.paper,{name:"ZEBRA"}); }
oval(m,cx-80,cy-80,160,160,C.navy,{stroke:C.amber,sw:4,name:"HUB"});
txt(m,0,0,"PRAVAH",{f:"dispX",size:30,color:C.paper,cx:cx,cy:cy-14}); txt(m,0,0,"clears jams",{f:"tabB",size:20,color:C.amber,cx:cx,cy:cy+22});
const CL=[{x:12,y:12,c:C.blue,t:"THE CITY",r:[["Delhi Traffic Police","Police","Traffic police","approve each fix"],["Smart City ICCC","ICCC","Command centre","runs the cameras"],["PWD and MCD","PWD","PWD, MCD","post roadwork"]]},
 {x:498,y:12,c:C.amber,t:"MARUTI SUZUKI",r:[["Maruti on-road service","Service","On-road service","help for stuck cars"],["Suzuki Connect","Connect","Suzuki Connect","proposed car alert"],["Maruti dealers","Dealers","Dealer network","tow tie-up, planned"],["Maruti Logistics","Logistics","Logistics fleet","trucks on corridors"]]},
 {x:12,y:548,c:C.green,t:"THE STATE",r:[["MoRTH","MoRTH","MoRTH","towing, camera rules"],["NHAI","NHAI","NHAI 1033","highway help line"],["NIC VAHAN","VAHAN","VAHAN","owner, via police"]]},
 {x:498,y:548,c:C.red,t:"PEOPLE ON THE ROAD",r:[["Commuters","Commuter","Commuters","fewer stuck hours"],["Bus and truck operators","Bus","Bus, truck owners","faster recovery"],["Tow and JCB operators","Tow","Tow, JCB crews","paid jobs nearby"],["Google Maps and Mappls","Maps","Map apps","reroute drivers"]]}];
CL.forEach(k=>{ rect(m,k.x+7,k.y+7,336,56+72*k.r.length,C.amber,{stroke:C.ink,sw:2,name:"BACK: cluster"}); const f=frame(m,k.x,k.y,336,56+72*k.r.length,{fill:C.paper,stroke:C.ink,sw:2,name:"CARD: "+k.t}); rect(f,0,0,336,6,k.c,{name:"RULE"});
  txt(f,14,12,k.t,{f:"cap",size:21,color:k.c===C.amber?C.amberD:k.c});
  k.r.forEach((r,i)=>{ const y=52+72*i; logo(f,14,y+6,84,48,r[0],r[1]); txt(f,110,y+2,r[2],{f:"tabB",size:21,maxW:214}); txt(f,110,y+30,r[3],{f:"tab",size:20,color:C.slate,maxW:214}); }); });
rect(s,48,1034,1824,1,C.line,{name:"FOOTRULE"}); txt(s,48,1044,V.src["1"],{f:"semi",size:14,color:C.slate,w:1540,name:"SOURCE"});
txt(s,0,1046,"PRAVAH  |  ROUND 1",{f:"mono",size:14,color:C.navy,right:1872,name:"META foot"});
results.push({slide:s.id,total:s.findAll(()=>true).length}); }
