{ const s = await figma.getNodeByIdAsync("S4");
skeleton(s,3,2,"DESIRABILITY AND USER VALUE","S04 · THE PRODUCT",V.h["4"],V.src["4"]);
lane(s,48,238,250,"THE LOOP",C.navy); lane(s,48,498,230,"HOW IT DECIDES",C.blue); lane(s,48,738,216,"WHY IT IS NEW",C.red);
const d1=exh(s,96,238,1110,250,"4.1","ONE BREAKDOWN, STAGE BY STAGE (MINUTES)",{layer:true,reserve:110}); pill(d1,0,10,"MODEL",{right:1096});
const ST=[["Notice",C.red],["Confirm",C.amber],["Send help",C.blue],["Travel",C.navy2],["Clear",C.green],["Queue drains",C.mute]];
ST.forEach((t,i)=>{ const x=150+i*156; rect(d1,x,54,18,18,t[1],{stroke:C.ink,sw:1,name:"SW"}); txt(d1,x+24,49,t[0],{f:"tabS",size:20}); });
const SC=7.5, X0=150; const TODAY=[12,5,8,12,8], PRV=[2,1,2,8,7];
const drain=[parseInt(V.drain[0])-parseInt(V.min_today), parseInt(V.drain[1])-parseInt(V.min_pravah)];
[["Today",TODAY,drain[0],V.min_today,V.drain[0]],["PRAVAH",PRV,drain[1],V.min_pravah,V.drain[1]]].forEach((r,k)=>{ const y=88+k*60;
  txt(d1,14,y+10,r[0],{f:"cap",size:22,color:k?C.greenD:C.red});
  let x=X0; r[1].concat([r[2]]).forEach((m,i)=>{ const w=m*SC; rect(d1,x,y,w,46,ST[i][1],{stroke:C.ink,sw:1.5,name:"VS"}); if(w>=40) txt(d1,0,0,String(m),{f:"tabB",size:21,color:(i===1||i===5)?C.ink:C.paper,cx:x+w/2,cy:y+23}); x+=w; });
  txt(d1,x+10,y+10,"lane clear "+r[3]+", queue gone "+r[4],{f:"tabB",size:21,color:k?C.greenD:C.red}); });
rect(d1,X0,214,90*SC,2,C.ink,{name:"AXIS"}); [0,15,30,45,60,75,90].forEach(m=>{ rect(d1,X0+m*SC-1,210,2,10,C.ink,{name:"TICK"}); txt(d1,0,220,String(m),{f:"tab",size:18,color:C.slate,cx:X0+m*SC,name:"MICRO tick"}); });
const d2=exh(s,1218,238,654,250,"4.2","THE RULES, IN AN OFFICER'S WORDS",{reserve:110}); pill(d2,0,10,"TARGET",{right:640});
table(d2,14,48,[190,436],["Rule","Value"],[["Jam","queue over 150 m for 3 minutes"],["Stalled vehicle","still 2 minutes in a moving lane"],["Barrier turns","30 to 60 s a side, only in a jam"],["Barrier lowers","only when the camera sees a clear gap"],["Tow sent","nearest free crew within 5 km"],["Map alert","posted on approval, lifted on flow"]],{hh:30,rh:28,name:"rules"});
const e1=exh(s,96,498,700,230,"4.3","FOUR CAUSES, FOUR FIXES, FOUR OWNERS");
[["MERGE CHOKES","barriers take turns","traffic police",C.blue],["BREAKDOWN","nearest crane or tow","tow operator",C.red],["PARKED IN LANE","tow sent, owner told","police, via VAHAN",C.amberD],["ROADWORK, CLOSURE","maps reroute drivers","PWD and map apps",C.greenD]].forEach((c,i)=>{
  const f=frame(e1,14+(i%2)*342,50+Math.floor(i/2)*90,330,84,{fill:C.paper,stroke:C.ink,sw:2,name:"CAUSE "+i}); rect(f,0,0,6,84,c[3],{name:"BAR"});
  txt(f,16,4,c[0],{f:"cap",size:20,color:c[3],maxW:306}); txt(f,16,30,c[1],{f:"bold",size:21,maxW:306}); txt(f,16,56,c[2],{f:"tab",size:20,color:C.slate,maxW:306}); });
const e2=exh(s,808,498,1064,230,"4.4","BEFORE AND AFTER, FOR EACH PERSON");
table(e2,14,48,[250,380,406],["Person","Today","With PRAVAH"],[["Control-room officer","phone calls and radio","one ranked fix to approve"],["Commuter","stuck, no idea why","rerouted before the jam"],["Stranded driver","calls, then waits","help sent, arrival time shown"],["Tow or JCB crew","idle, or far away","nearest paid job, by app"]],{hh:34,rh:36,name:"before",cell:(i,j)=>j===1?{tc:C.red}:(j===2?{tc:C.greenD,b:true}:null)});
const f1=exh(s,96,738,860,216,"4.5","WHO DOES WHAT TODAY: NONE CLOSES THE LOOP",{accent:C.red});
const YN={Yes:{t:"Yes",f:C.green,tc:C.paper},Part:{t:"Part",f:C.amberT,tc:C.amberD},No:{t:"No",f:C.redT,tc:C.red}};
heat(f1,14,46,["Junction cameras","E-challan","Google Maps, Mappls","NHAI highway cameras","PRAVAH"],["Sees","Cause","Help","Drivers","Checks"],[["Yes","No","No","No","No"],["Part","No","No","No","No"],["Part","No","No","Yes","No"],["Yes","Part","Part","Part","No"],["Yes","Yes","Yes","Yes","Yes"]].map(r=>r.map(v=>YN[v])),{lw:262,cw:110,rh:28,hh:28,corner:"System",name:"loopgap"});
const f2=exh(s,968,738,904,216,"4.6","ERRC: WHAT CHANGES FOR THE CITY");
[["ELIMINATE","phone calls to find a crane",C.red],["REDUCE","minutes a lane stays blocked",C.amberD],["RAISE","order at merges, every peak",C.blue],["CREATE","a record of why each jam began",C.greenD]].forEach((r,i)=>{
  const f=frame(f2,14+(i%2)*442,50+Math.floor(i/2)*80,430,74,{fill:i===3?C.greenT:C.paper,stroke:C.ink,sw:2,name:"ERRC "+r[0]}); rect(f,0,0,6,74,r[2],{name:"BAR"});
  txt(f,16,4,r[0],{f:"cap",size:20,color:r[2]}); txt(f,16,36,r[1],{f:"semi",size:21,maxW:404}); });
concl(s,"CONCLUSIVELY",[["One loop a duty officer can run: ","Y"],["see the stop, know the cause, approve the fix, and watch the queue drain.",""]]);
results.push({slide:s.id,total:s.findAll(()=>true).length}); }
