{ const s = await figma.getNodeByIdAsync("S11"); s.children.slice().forEach(c=>c.remove()); s.fills=[{type:"SOLID",color:C.paper}]; tri(s,0);
rect(s,1476,41,396,64,C.amber,{stroke:C.ink,sw:2,name:"BACK: link"}); const btn=frame(s,1469,34,396,64,{fill:C.blue,stroke:C.ink,sw:2,name:"CARD: research link"});
const lk=txt(btn,22,0,"READ THE FULL RESEARCH",{f:"cap",size:22,color:C.paper,cy:32,name:"LINK"});
arrow(btn,lk.x+lk.width+18,44,lk.x+lk.width+40,20,C.paper,3,10);
if(V.url) lk.hyperlink={type:"URL",value:V.url};
txt(s,0,170,"THANK YOU",{f:"dispX",size:132,color:C.navy,cx:960});
txt(s,0,330,"PRAVAH  ·  JUNCTION INTELLIGENCE FOR INDIAN ROADS",{f:"cap",size:30,color:C.blue,cx:960});
txt(s,260,392,"Find the spot that jams, clear it in minutes, and keep a record of why, on cameras India already owns.",{f:"semi",size:26,color:C.slate,w:1400,align:"CENTER"});
const rb=frame(s,260,486,1400,14,{fill:C.asphalt,name:"ROADBAR"}); for(let x=12;x<1382;x+=34) rect(rb,x,6,18,2,C.amber,{name:"DASH"});
txt(s,0,530,"TEAM PRAVAH",{f:"cap",size:26,color:C.navy,cx:960});
table(s,494,574,[300,460,172],["Team member","Institution","Role"],V.team,{hh:40,rh:46,name:"team"});
logo(s,700,712,170,56,"Maruti Suzuki"); logo(s,885,712,190,56,"IIT Bombay E-Summit"); logo(s,1090,712,130,56,"I Hack");
rect(s,48,1034,1824,1,C.line,{name:"FOOTRULE"}); txt(s,48,1044,V.src["11"],{f:"semi",size:14,color:C.slate,w:1540,name:"SOURCE"});
txt(s,0,1046,"PRAVAH  |  S11  |  ROUND 1",{f:"mono",size:14,color:C.navy,right:1872,name:"META foot"});
results.push({slide:s.id,total:s.findAll(()=>true).length}); }
