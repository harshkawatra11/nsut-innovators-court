{ const s = await figma.getNodeByIdAsync("S10"); s.children.slice().forEach(c=>c.remove());
header(s,-1,"A / 01","DEFENSIVE DEPTH","S10 · APPENDIX"); headline(s,V.h["10"]); footer(s,V.src["10"],"S10");
const e1=exh(s,48,238,900,430,"A.1","THE MODEL INPUTS THAT MATTER: BASE, LOW, HIGH");
table(e1,14,48,[520,116,116,120],["Input","Base","Low","High"],V.inputs,{hh:34,rh:34,name:"inputs",align:["LEFT","RIGHT","RIGHT","RIGHT"]});
const e2=exh(s,960,238,912,430,"A.2","PUBLIC DATASETS AND TOOLS PRAVAH STARTS FROM");
table(e2,14,48,[230,220,180,254],["Name","Size","Licence","Used for"],V.datasets,{hh:36,rh:52,name:"data"});
const e3=exh(s,48,680,1100,274,"A.3","CUSTOMER VALIDATION PLAN, 2 TO 8 DECEMBER",{accent:C.red,reserve:110}); pill(e3,0,10,"PLANNED",{right:1086});
table(e3,14,48,[230,60,520,262],["Who","n","What we test","Pass if"],[["Traffic police","5","Would approve a ranked fix in one tap","4 of 5 say yes"],["Control-room staff","3","Approval queue fits a shift","3 of 3 use it"],["Tow, JCB crews","8","Take jobs from an app at ₹100 a job","5 of 8 say yes"],["Commuters","30","Trust a map alert from the city","20 of 30 say yes"],["Car owners","20","Accept a police call after a breakdown","15 of 20 agree"]],{hh:34,rh:34,name:"validation",align:["LEFT","CENTER","LEFT","LEFT"]});
const e4=exh(s,1160,680,712,274,"A.4","SHORT FORMS USED IN THIS DECK");
table(e4,14,48,[110,236,110,228],["Term","Meaning","Term","Meaning"],[["ATMS","NHAI road system","ICCC","City command centre"],["BCR","Benefit-cost ratio","SUMO","Traffic simulator"],["LIT","Published result","TAM","Total market"],["PPO","Learning method","VAHAN","Vehicle registry"],["RL","Learning by reward","SOM","Market we can win"]],{hh:34,rh:34,size:20,name:"glossary",bold:[2]});
concl(s,"CONCLUSIVELY",[["Every number traces to a named public source or a stated assumption; ","Y"],["the full research document carries each source, table and test.",""]]);
results.push({slide:s.id,total:s.findAll(()=>true).length}); }
