{ const s = await figma.getNodeByIdAsync("S7");
skeleton(s,6,5,"UNIQUE BUSINESS IMPACT AND USER VALUE","S07 · THE VALUE",V.h["7"],V.src["7"]);
lane(s,48,238,374,"THE RETURN",C.navy); lane(s,48,624,330,"THE RISK",C.navy);
const e1=exh(s,96,238,640,374,"7.1","PILOT RETURN PER ₹1 A YEAR (LOG SCALE)",{accent:C.green,reserve:96}); pill(e1,0,10,"MODEL",{right:626});
const gx=320, gy=246, gr=160;
gauge(e1,gx,gy,gr,{max:120,value:parseFloat(V.bcr.base),zones:[{a:0,b:1,c:C.red},{a:1,b:10,c:C.amber},{a:10,b:120,c:C.green}],
  ticks:[{v:1,label:"1:1"},{v:parseFloat(V.bcr.bear),label:"Bear "+V.bcr.bear,c:C.red},{v:parseFloat(V.bcr.bull),label:"Bull "+V.bcr.bull,c:C.greenD}]});
txt(e1,0,270,"₹1 → ₹"+V.bcr.base,{f:"num",size:64,color:C.navy,cx:gx,name:"MONEYSHOT"});
txt(e1,0,338,"road-user value per rupee, base case",{f:"semi",size:21,color:C.slate,cx:gx});
const e2=exh(s,748,238,1124,374,"7.2","WHERE ₹"+V.ben_cr+" CR A YEAR COMES FROM, PILOT (₹ CR, BASE)",{accent:C.green});
const nW=V.wf.length;
wfall(e2,14,48,1096,262,V.wf.map((w,i)=>({label:w[0],value:w[1],text:(i===nW-1?"":(w[1]<0?"−":"+"))+Math.abs(w[1]).toFixed(1),kind:i===nW-1?"total":undefined,color:i===nW-1?C.navy:(w[1]<0?C.red:C.green)})),{max:Math.ceil(V.wf[nW-1][1]/5)*5+5,bw:110});
note(e2,14,318,1096,"Reads high: ","assumes every blockage hits a busy hour; the pilot measures how many do.",{bar:C.red,lc:"R"});
const e3=exh(s,96,624,720,330,"7.3","WHAT MOVES THE ANSWER: PILOT RETURN AT LOW AND HIGH");
tornado(e3,14,58,692,V.torn.map(t=>({label:t[0],lo:t[1],hi:t[2],loT:t[1].toFixed(1),hiT:t[2].toFixed(1)})),{base:parseFloat(V.bcr.base),baseLabel:"Base "+V.bcr.base,lw:240,rh:38});
const e4=exh(s,828,624,560,330,"7.4","BEAR, BASE AND BULL, PILOT A YEAR");
table(e4,14,48,[236,96,96,104],["Measure","Bear","Base","Bull"],V.scen,{hh:32,rh:32,name:"scen",align:["LEFT","RIGHT","RIGHT","RIGHT"],cell:(i,j)=>j===2?{f:C.amberT,b:true}:null});
note(e4,14,282,532,"Bear ","stacks low traffic and slow help at once.",{bar:C.red,lc:"R"});
const e5=exh(s,1400,624,472,330,"7.5","WHAT THE PILOT GIVES BACK",{accent:C.green,reserve:96}); pill(e5,0,10,"MODEL",{right:458});
const b5=kpi(e5,14,52,444,V.lakh_ph.base+" lakh","person-hours a year, out of queues",{size:56,color:C.greenD});
const b6=kpi(e5,14,b5+14,444,V.fuel_kl+" kL","of fuel a year not burnt while idling",{size:42,color:C.navy});
kpi(e5,14,b6+12,444,"₹"+V.net_cr+" Cr","net value; extra crews not costed",{size:40,color:C.navy});
concl(s,"CONCLUSIVELY",V.concl7);
results.push({slide:s.id,total:s.findAll(()=>true).length}); }
