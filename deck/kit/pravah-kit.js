// ===== PRAVAH KIT v1: tokens, primitives, furniture, exhibits, charts, maps. Written new for the PRAVAH deck, Nov 2026. =====
function hx(h){ return {r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255}; }
const C={navy:hx("#0B1F4B"),navy2:hx("#173A80"),blue:hx("#1D4ED8"),sky:hx("#E8EFFE"),sky2:hx("#C9D6F7"),amber:hx("#F2A900"),amberD:hx("#8A5A00"),amberT:hx("#FFF1CC"),
  red:hx("#D7263D"),redT:hx("#FDE4E7"),green:hx("#0E9F6E"),greenD:hx("#05603A"),greenT:hx("#DDF5EC"),saffron:hx("#FF9933"),igreen:hx("#138808"),
  ink:hx("#0A0A0A"),slate:hx("#475467"),mute:hx("#98A2B3"),line:hx("#D0D5DD"),mist:hx("#F2F4F7"),paper:hx("#FFFFFF"),asphalt:hx("#1F2937"),lampR:hx("#5A1A1A"),lampA:hx("#5A4300")};
const SEQ=[hx("#F3F6FD"),hx("#D3DEFA"),hx("#9DB5F0"),hx("#5B82E3"),hx("#1D4ED8"),hx("#0B1F4B")];
const HOT=[hx("#FDF1E7"),hx("#FBD3B0"),hx("#F6A76F"),hx("#E8703F"),hx("#C8381F"),hx("#7A1B12")];
// Type: the user's house system (Poppins for display, numerals, labels; Inter for body and tables). Role names stay fixed so slide code never changes.
const F={disp:["Poppins","Bold"],dispX:["Poppins","ExtraBold"],num:["Poppins","ExtraBold"],
  body:["Inter","Semi Bold"],semi:["Inter","Semi Bold"],bold:["Inter","Bold"],tab:["Inter","Semi Bold"],tabS:["Inter","Semi Bold"],
  tabB:["Inter","Bold"],cap:["Poppins","Bold"],mono:["Inter","Bold"],monoB:["Inter","Bold"]};
const LH={disp:122,dispX:112,num:108,body:126,semi:126,bold:126,tab:122,tabS:122,tabB:122,cap:130,mono:122,monoB:122};
const BOLD_OF={body:"bold",semi:"bold",bold:"bold",tab:"tabB",tabS:"tabB",tabB:"tabB",cap:"cap",disp:"disp",dispX:"dispX",num:"num",mono:"monoB",monoB:"monoB"};
await Promise.all(Object.values(F).map(f=>figma.loadFontAsync({family:f[0],style:f[1]})));
const warnings=[];
// ---------- primitives (append first, then size, fill, position: never position before appendChild) ----------
function nm(n,s){ n.name=s; return n; }
function frame(p,x,y,w,h,o){ o=o||{}; const f=figma.createFrame(); p.appendChild(f); f.resize(Math.max(1,w),Math.max(1,h));
  f.fills=o.fill?[{type:"SOLID",color:o.fill}]:[]; if(o.stroke){ f.strokes=[{type:"SOLID",color:o.stroke}]; f.strokeWeight=o.sw||1.5; f.strokeAlign="INSIDE"; if(o.dash) f.dashPattern=o.dash; }
  f.cornerRadius=0; f.clipsContent=!!o.clip; f.x=x; f.y=y; f.name=o.name||"FRAME"; return f; }
function rect(p,x,y,w,h,fill,o){ o=o||{}; const r=figma.createRectangle(); p.appendChild(r); r.resize(Math.max(0.5,w),Math.max(0.5,h));
  r.fills=fill?[{type:"SOLID",color:fill}]:[]; if(o.stroke){ r.strokes=[{type:"SOLID",color:o.stroke}]; r.strokeWeight=o.sw||1; r.strokeAlign="INSIDE"; if(o.dash) r.dashPattern=o.dash; }
  r.cornerRadius=0; r.x=x; r.y=y; r.name=o.name||"RECT"; return r; }
function oval(p,x,y,w,h,fill,o){ o=o||{}; const e=figma.createEllipse(); p.appendChild(e); e.resize(Math.max(0.5,w),Math.max(0.5,h));
  e.fills=fill?[{type:"SOLID",color:fill}]:[]; if(o.stroke){ e.strokes=[{type:"SOLID",color:o.stroke}]; e.strokeWeight=o.sw||1.5; }
  if(o.arc) e.arcData=o.arc; e.x=x; e.y=y; e.name=o.name||"OVAL"; return e; }
function seg(p,x1,y1,x2,y2,color,w,dash){ const v=figma.createVector(); p.appendChild(v); const mx=Math.min(x1,x2), my=Math.min(y1,y2);
  v.vectorPaths=[{windingRule:"NONE",data:"M "+(x1-mx)+" "+(y1-my)+" L "+(x2-mx)+" "+(y2-my)}];
  v.fills=[]; v.strokes=[{type:"SOLID",color:color||C.ink}]; v.strokeWeight=w||2; v.strokeCap="NONE"; if(dash) v.dashPattern=dash; v.x=mx; v.y=my; v.name="SEG"; return v; }
function poly(p,pts,fill,o){ o=o||{}; const v=figma.createVector(); p.appendChild(v); const mx=Math.min(...pts.map(q=>q[0])), my=Math.min(...pts.map(q=>q[1]));
  v.vectorPaths=[{windingRule:"NONZERO",data:pts.map((q,i)=>(i?"L ":"M ")+(q[0]-mx)+" "+(q[1]-my)).join(" ")+" Z"}];
  v.fills=fill?[{type:"SOLID",color:fill}]:[]; if(o.stroke){ v.strokes=[{type:"SOLID",color:o.stroke}]; v.strokeWeight=o.sw||1.5; } else v.strokes=[];
  v.x=mx; v.y=my; v.name=o.name||"POLY"; return v; }
function arrow(p,x1,y1,x2,y2,color,w,head){ head=head||12; color=color||C.ink; const a=Math.atan2(y2-y1,x2-x1), bx=x2-head*Math.cos(a), by=y2-head*Math.sin(a), hw=head*0.5;
  seg(p,x1,y1,bx,by,color,w||2.5); return poly(p,[[x2,y2],[bx+hw*Math.sin(a),by-hw*Math.cos(a)],[bx-hw*Math.sin(a),by+hw*Math.cos(a)]],color,{name:"ARROWHEAD"}); }
// ---------- text ----------
function txt(p,x,y,s,o){ o=o||{}; const k=o.f||"body", f=F[k]; const t=figma.createText(); p.appendChild(t);
  t.fontName={family:f[0],style:f[1]}; t.fontSize=o.size||22; t.lineHeight={unit:"PERCENT",value:o.lh||LH[k]};
  if(o.ls&&f[0]!=="Poppins") t.letterSpacing={unit:"PERCENT",value:o.ls};
  t.characters=String(s); t.fills=[{type:"SOLID",color:o.color||C.ink}];
  if(o.w!==undefined){ t.resize(Math.max(1,o.w),o.h||10); t.textAutoResize=o.h?"NONE":"HEIGHT"; }
  if(o.align) t.textAlignHorizontal=o.align; if(o.h) t.textAlignVertical=o.valign||"CENTER";
  if(o.maxW&&o.w===undefined) fitW(t,o.maxW,o.min||Math.min(t.fontSize,20));
  t.x=x; t.y=y; if(o.right!==undefined) t.x=o.right-t.width; if(o.cx!==undefined) t.x=o.cx-t.width/2; if(o.cy!==undefined) t.y=o.cy-t.height/2;
  t.name=o.name||"TEXT"; return t; }
function fitW(t,maxW,min){ while(t.width>maxW&&t.fontSize>min) t.fontSize=t.fontSize-1; if(t.width>maxW+1) warnings.push("overflow: "+t.characters.slice(0,48)); return t; }
// rich text: parts [[text, code]]; code "" plain, b bold ink, N navy, B blue, R red, G green, A amber-dark, W white, Y amber
function rich(p,x,y,w,parts,o){ o=o||{}; const s=parts.map(q=>q[0]).join(""); const t=txt(p,x,y,s,Object.assign({},o,{w:w}));
  const bf=F[BOLD_OF[o.f||"body"]]; const col={N:C.navy,B:C.blue,R:C.red,G:C.greenD,A:C.amberD,W:C.paper,Y:C.amber,b:o.color||C.ink}; let i=0;
  parts.forEach(q=>{ const n=q[0].length; if(n&&q[1]){ t.setRangeFontName(i,i+n,{family:bf[0],style:bf[1]}); if(col[q[1]]) t.setRangeFills(i,i+n,[{type:"SOLID",color:col[q[1]]}]); } i+=n; });
  return t; }
// ---------- slide furniture ----------
const NAV=["ANSWER","PROBLEM","PRODUCT","FIXES","ENGINE","VALUE","BUSINESS","ROADMAP"];
function tri(p,y,w){ w=w||1920; rect(p,0,y,w/3,6,C.saffron,{name:"TRI"}); rect(p,w/3,y,w/3,6,C.paper,{name:"TRI"}); rect(p,2*w/3,y,w/3,6,C.igreen,{name:"TRI"}); }
function header(s,active,counter,crit,code){ s.fills=[{type:"SOLID",color:C.paper}]; tri(s,0);
  const b=frame(s,0,6,1920,74,{fill:C.navy,name:"HEADER"});
  txt(b,48,8,"PRAVAH",{f:"dispX",size:30,color:C.paper,name:"META brand"});
  txt(b,48,46,"JUNCTION INTELLIGENCE FOR INDIAN ROADS",{f:"cap",size:14,color:C.sky2,ls:6,name:"META tagline"});
  const x0=440,x1=1620,ry=24; rect(b,x0,ry,x1-x0,10,C.asphalt,{name:"ROAD"}); for(let x=x0+8;x<x1-16;x+=26) rect(b,x,ry+4,14,2,C.paper,{name:"DASH"});
  const st=(x1-x0)/NAV.length;
  NAV.forEach((l,i)=>{ const cx=x0+st*(i+0.5), on=(i===active);
    if(on){ const g=frame(b,cx-11,2,22,46,{fill:C.asphalt,stroke:C.paper,sw:1,name:"SIGNAL"}); oval(g,5,4,12,12,C.lampR); oval(g,5,17,12,12,C.lampA); oval(g,5,30,12,12,C.green); }
    else oval(b,cx-7,ry-2,14,14,C.navy2,{stroke:C.sky2,sw:1.5});
    txt(b,0,53,l,{f:"cap",size:14,color:on?C.amber:C.sky2,ls:5,cx:cx,name:"META nav"}); });
  txt(b,0,16,counter,{f:"num",size:40,color:C.paper,right:1872,name:"META counter"});
  const ct0=txt(s,0,0,crit,{f:"cap",size:20,name:"META tmp"}); const cw0=Math.ceil(ct0.width)+40; ct0.remove();
  rect(s,53,99,cw0,44,C.amber,{stroke:C.ink,sw:2,name:"BACK: crit"}); const chip=frame(s,48,94,cw0,44,{fill:C.blue,stroke:C.ink,sw:2,name:"CRIT"});
  txt(chip,20,0,crit,{f:"cap",size:20,color:C.paper,cy:22,name:"META crit"}); }
function headline(s,t){ const h=txt(s,48,146,t,{f:"disp",size:36,color:C.ink,w:1824,name:"HEADLINE"}); if(h.height>36*1.22*2+2) warnings.push("headline over 2 lines"); return h; }
function footer(s,src,page){ rect(s,48,1034,1824,1,C.line,{name:"FOOTRULE"});
  const t=txt(s,48,1044,src,{f:"semi",size:14,color:C.slate,w:1540,name:"SOURCE"}); if(t.height>14*1.28+2) warnings.push("source over 1 line");
  txt(s,0,1046,"PRAVAH  |  "+page+"  |  ROUND 1",{f:"mono",size:14,color:C.navy,right:1872,name:"META foot"}); }
function skeleton(s,n,active,crit,code,title,src){ s.children.slice().forEach(c=>c.remove()); header(s,active,(n<10?"0":"")+n+" / 08",crit,code); headline(s,title); footer(s,src,code.split(" ")[0]); }
// ---------- exhibits, lanes, pills, notes ----------
// Exhibit = the house panel: white card, 2 px ink outline, Poppins Bold title in the accent colour over a 2 px ink rule; key panels get the amber back-card.
function exh(s,x,y,w,h,code,title,o){ o=o||{}; if(o.layer) rect(s,x+7,y+7,w,h,o.back||C.amber,{stroke:C.ink,sw:2,name:"BACK: "+code});
  const f=frame(s,x,y,w,h,{fill:o.fill||C.paper,stroke:C.ink,sw:2,name:"EXH: "+code});
  txt(f,14,8,title,{f:"cap",size:22,color:o.tc||o.accent||C.blue,maxW:w-32-(o.reserve||0),min:18,name:"MICRO title"});
  rect(f,14,42,w-28,2,C.ink,{name:"HAIR"}); return f; }
// Rail (house schema): solid colour bar, 2 px ink outline, white Poppins label rotated to read bottom-to-top.
function lane(s,x,y,h,label,color){ const f=frame(s,x,y,40,h,{fill:color||C.navy,stroke:C.ink,sw:2,name:"LANE: "+label});
  const t=txt(s,0,0,label,{f:"cap",size:21,color:C.paper,name:"META lane"}); const tw=t.width, th=t.height;
  if(tw>h-16) warnings.push("lane label too long: "+label);
  t.relativeTransform=[[0,1,x+(40-th)/2],[-1,0,y+h/2+tw/2]]; return f; }
const PILL={LIT:[C.sky,C.navy],TARGET:[C.amberT,C.amberD],MODEL:[C.greenT,C.greenD],PLANNED:[C.redT,C.red],SOURCED:[C.mist,C.slate]};
function pill(p,x,y,k,o){ o=o||{}; const c=PILL[k]; const f=frame(p,x,y,40,24,{fill:c[0],name:"PILL "+k}); const t=txt(f,7,3,k,{f:"monoB",size:14,color:c[1],name:"META pill"});
  f.resize(Math.ceil(t.width)+14,24); if(o.right!==undefined) f.x=o.right-f.width; return f; }
function kpi(p,x,y,w,num,label,o){ o=o||{}; const a=txt(p,x,y,num,{f:"num",size:o.size||48,color:o.color||C.navy,maxW:w,min:28,name:"KPI num"});
  const b=txt(p,x,y+a.height+2,label,{f:o.lf||"semi",size:o.ls||21,color:o.lc||C.ink,w:w,name:"KPI label"}); return y+a.height+2+b.height; }
function note(p,x,y,w,lead,text,o){ o=o||{}; const f=frame(p,x,y,w,40,{fill:o.fill||C.amberT,stroke:C.ink,sw:1.5,name:"NOTE"}); rect(f,0,0,5,40,o.bar||C.blue,{name:"NOTEBAR"});
  const t=rich(f,14,7,w-24,[[lead,o.lc||"N"],[text,""]],{f:o.f||"semi",size:o.size||21}); const hh=Math.ceil(t.height)+14; f.resize(w,hh); f.children[0].resize(4,hh); return f; }
function concl(s,lead,text,y){ y=y||964; rect(s,55,y+7,1810,52,C.amber,{stroke:C.ink,sw:2,name:"BACK: concl"});
  const f=frame(s,48,y,1810,52,{fill:C.navy,stroke:C.ink,sw:2,name:"CONCL"});
  const l0=txt(s,0,0,lead,{f:"cap",size:20,name:"META tmp"}); const lw=Math.ceil(l0.width)+32; l0.remove();
  const ch=frame(f,12,8,lw,36,{fill:C.amber,stroke:C.ink,sw:1.5,name:"CHIP"}); txt(ch,0,0,lead,{f:"cap",size:20,color:C.ink,cx:lw/2,cy:18,name:"META concl"});
  const t=rich(f,lw+32,0,1810-lw-52,text,{f:"semi",size:22,color:C.paper}); t.y=Math.max(2,(52-t.height)/2); if(t.height>50) warnings.push("concl over 2 lines"); return f; }
function logo(p,x,y,w,h,brand,label){ const f=frame(p,x,y,w,h,{fill:C.paper,stroke:C.mute,sw:1,dash:[4,3],name:"LOGO: "+brand});
  txt(f,4,0,label||brand,{f:"mono",size:14,color:C.slate,w:w-8,h:h,align:"CENTER",name:"META logo"}); return f; }
function callout(p,xy,bx,by,label,o){ o=o||{}; const t0=txt(p,0,0,label,{f:"tabB",size:18,name:"MICRO tmp"}); const w=Math.ceil(t0.width)+18; t0.remove();
  seg(p,xy[0],xy[1],bx<xy[0]?bx+w:bx,by+14,o.line||C.ink,1.5); const f=frame(p,bx,by,w,28,{fill:C.paper,stroke:o.line||C.ink,sw:1,name:"CALLOUT"});
  txt(f,9,3,label,{f:"tabB",size:18,color:o.color||C.ink,name:"MICRO callout"}); oval(p,xy[0]-6,xy[1]-6,12,12,o.fill||C.amber,{stroke:C.ink,sw:1.5,name:"PIN"}); return f; }
function badge(p,cx,cy,d,label,fill,fg){ oval(p,cx-d/2,cy-d/2,d,d,fill||C.navy); return txt(p,0,0,String(label),{f:"tabB",size:21,color:fg||C.paper,cx:cx,cy:cy,name:"BADGE"}); }
// ---------- tables and grids ----------
function table(p,x,y,cw,head,rows,o){ o=o||{}; const sz=o.size||21, hh=o.hh||38, rh=o.rh||38, tw=cw.reduce((a,b)=>a+b,0), al=o.align||[];
  const t=frame(p,x,y,tw,hh+rh*rows.length,{fill:C.paper,stroke:C.ink,sw:2,name:"TABLE: "+(o.name||"t")});
  const h=frame(t,0,0,tw,hh,{fill:o.hf||C.sky2,name:"HEAD"}); let cx=0;
  head.forEach((l,i)=>{ txt(h,cx+8,0,l,{f:"tabB",size:sz,color:o.hc||C.ink,w:cw[i]-14,h:hh,align:al[i]||"LEFT",name:"TH"}); cx+=cw[i]; });
  rect(t,0,hh-1,tw,2,C.ink,{name:"HEADRULE"});
  rows.forEach((r,i)=>{ const fill=(o.fills&&o.fills[i])||(i%2?C.mist:C.paper); const rf=frame(t,0,hh+rh*i,tw,rh,{fill:fill,name:"ROW"}); let x2=0;
    r.forEach((v,j)=>{ const cell=o.cell&&o.cell(i,j,v); if(cell&&cell.f) rect(rf,x2,0,cw[j],rh,cell.f,{name:"CELLFILL"});
      txt(rf,x2+8,0,String(cell&&cell.t!==undefined?cell.t:v),{f:(j===0||(o.bold&&o.bold.includes(j))||(cell&&cell.b))?"tabB":"tab",size:sz,color:(cell&&cell.tc)||(o.rc&&o.rc[i])||C.ink,w:cw[j]-14,h:rh,align:al[j]||"LEFT",name:"TD"}); x2+=cw[j]; });
    if(i>0) rect(t,0,hh+rh*i,tw,1,C.line,{name:"RULE"}); });
  let vx=0; cw.slice(0,-1).forEach(w=>{ vx+=w; rect(t,vx,0,1,hh+rh*rows.length,C.line,{name:"VRULE"}); }); return t; }
function harvey(p,cx,cy,d,q){ oval(p,cx-d/2,cy-d/2,d,d,C.paper,{stroke:C.navy,sw:1.5,name:"HARVEY"});
  if(q>=4) oval(p,cx-d/2,cy-d/2,d,d,C.navy,{name:"HARVEY"}); else if(q>0) oval(p,cx-d/2,cy-d/2,d,d,C.navy,{arc:{startingAngle:-Math.PI/2,endingAngle:-Math.PI/2+q*Math.PI/2,innerRadius:0},name:"HARVEY"}); }
// ---------- charts (coordinates are inside parent p) ----------
function hbars(p,x,y,w,items,o){ o=o||{}; const lw=o.lw||200, rh=o.rh||38, bh=o.bh||22, vw=o.vw||96, max=o.max||Math.max(...items.map(i=>i.value)), span=w-lw-vw-8;
  items.forEach((it,i)=>{ const yy=y+i*rh; txt(p,x,yy+(rh-27)/2,it.label,{f:it.lf||"tabS",size:21,color:it.lc||C.ink,maxW:lw-10,name:"BARLABEL"});
    const bw=Math.max(2,span*it.value/max); rect(p,x+lw,yy+(rh-bh)/2,bw,bh,it.color||C.blue,{name:"BAR"});
    txt(p,x+lw+bw+8,yy+(rh-27)/2,it.text||String(it.value),{f:"tabB",size:21,color:it.tc||C.ink,name:"BARVAL"}); }); }
function vbars(p,x,y,w,h,items,o){ o=o||{}; const n=items.length, pitch=w/n, bw=o.bw||Math.min(72,pitch*0.56), top=y+30, base=y+h-(o.lh||30);
  const max=o.max||Math.max(...items.map(i=>i.value)); rect(p,x,base,w,2,C.ink,{name:"AXIS"});
  items.forEach((it,i)=>{ const cx=x+pitch*(i+0.5), hh=Math.max(2,(base-top)*it.value/max);
    rect(p,cx-bw/2,base-hh,bw,hh,it.color||C.blue,{name:"BAR"});
    txt(p,0,base-hh-26,it.text||String(it.value),{f:"tabB",size:21,color:it.tc||C.ink,cx:cx,name:"BARVAL"});
    txt(p,cx-pitch/2+2,base+4,it.label,{f:"tabS",size:21,w:pitch-4,align:"CENTER",name:"BARLABEL"}); });
  if(o.ref){ const ry=base-(base-top)*o.ref.value/max; seg(p,x,ry,x+w,ry,o.ref.color||C.red,1.5,[6,4]); txt(p,0,ry-24,o.ref.label,{f:"tabB",size:21,color:o.ref.color||C.red,right:x+w,name:"REFLABEL"}); } }
function stackH(p,x,y,w,h,segs,o){ o=o||{}; const tot=segs.reduce((a,s)=>a+s.value,0); let cx=x;
  segs.forEach((s,i)=>{ let sw=Math.round(w*s.value/tot); if(i===segs.length-1) sw=x+w-cx; rect(p,cx,y,sw,h,s.color,{name:"SEG"});
    if(s.text&&sw>=(o.minIn||76)) txt(p,0,0,s.text,{f:"tabB",size:21,color:s.tc||C.paper,cx:cx+sw/2,cy:y+h/2,name:"SEGLABEL"}); cx+=sw; }); }
function cols(p,x,y,w,h,cats,series,o){ o=o||{}; const n=cats.length, pitch=w/n, bw=o.bw||Math.min(70,pitch*0.55), top=y+30, base=y+h-28;
  const max=o.max||Math.max(...cats.map((c,i)=>series.reduce((a,s)=>a+s.values[i],0))); rect(p,x,base,w,2,C.ink,{name:"AXIS"});
  cats.forEach((c,i)=>{ const cx=x+pitch*(i+0.5); let acc=0;
    series.forEach(s=>{ const v=s.values[i]; if(!(v>0)) return; const hh=(base-top)*v/max; rect(p,cx-bw/2,base-(base-top)*(acc+v)/max,bw,Math.max(1,hh),s.color,{name:"SEG"}); acc+=v; });
    if(o.totals) txt(p,0,base-(base-top)*acc/max-26,o.totals[i],{f:"tabB",size:21,cx:cx,name:"COLTOT"});
    txt(p,0,base+3,c,{f:"tabS",size:21,cx:cx,name:"COLLABEL"}); }); }
function wfall(p,x,y,w,h,steps,o){ o=o||{}; const n=steps.length, pitch=w/n, bw=o.bw||Math.min(84,pitch*0.58), top=y+30, base=y+h-50, max=o.max, min=o.min||0;
  const Y=v=>base-(base-top)*(v-min)/(max-min); rect(p,x,Y(0),w,2,C.ink,{name:"AXIS"}); let run=0;
  steps.forEach((s,i)=>{ const cx=x+pitch*(i+0.5); let a,b; if(s.kind==="total"){ a=0; b=s.value; } else { a=run; b=run+s.value; }
    const y1=Math.min(Y(a),Y(b)), hh=Math.max(2,Math.abs(Y(a)-Y(b)));
    rect(p,cx-bw/2,y1,bw,hh,s.color||(s.kind==="total"?C.navy:(s.value>=0?C.green:C.red)),{name:"WF"});
    run=(s.kind==="total")?s.value:b; if(i<n-1) rect(p,cx+bw/2,Y(run)-0.5,pitch-bw,1,C.mute,{name:"WFLINK"});
    txt(p,0,y1-25,s.text,{f:"tabB",size:21,color:s.tc||C.ink,cx:cx,name:"WFVAL"});
    txt(p,cx-pitch/2+2,base+4,s.label,{f:"tabS",size:21,w:pitch-4,align:"CENTER",name:"WFLABEL"}); }); return Y; }
function lineC(p,x,y,w,h,series,xl,o){ o=o||{}; const L=x+(o.padL||52), R=x+w-(o.padR||110), T=y+10, B=y+h-28;
  const X=i=>L+(R-L)*i/(xl.length-1), Y=v=>B-(B-T)*(v-o.min)/(o.max-o.min);
  (o.ticks||[]).forEach(v=>{ rect(p,L,Y(v),R-L,1,C.mist,{name:"GRID"}); txt(p,0,Y(v)-11,String(v),{f:"tab",size:18,color:C.slate,right:L-6,name:"MICRO tick"}); });
  rect(p,L,B,R-L,2,C.ink,{name:"AXIS"}); xl.forEach((l,i)=>txt(p,0,B+3,l,{f:"tabS",size:18,cx:X(i),name:"MICRO x"}));
  series.forEach(se=>{ const pts=se.values.map((v,i)=>[X(i),Y(v)]); for(let i=0;i<pts.length-1;i++) seg(p,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],se.color,3,se.dash);
    pts.forEach(q=>oval(p,q[0]-4,q[1]-4,8,8,se.color,{name:"DOT"})); if(se.label){ const l=pts[pts.length-1]; txt(p,l[0]+10,l[1]-11+(se.dy||0),se.label,{f:"tabB",size:21,color:se.color,name:"SERIES"}); } });
  return {X,Y,L,R,T,B}; }
function donut(p,cx,cy,r,segs,inner){ const tot=segs.reduce((a,s)=>a+s.value,0); let a=-Math.PI/2;
  segs.forEach(s=>{ const b=a+2*Math.PI*s.value/tot; oval(p,cx-r,cy-r,2*r,2*r,s.color,{arc:{startingAngle:a,endingAngle:b,innerRadius:inner===undefined?0.58:inner},name:"ARC"}); a=b; }); }
function tornado(p,x,y,w,items,o){ o=o||{}; const lw=o.lw||250, rh=o.rh||38, bh=o.bh||22, lo=Math.min(...items.map(i=>i.lo)), hi=Math.max(...items.map(i=>i.hi));
  const L=x+lw+60, R=x+w-60, X=v=>L+(R-L)*(v-lo)/(hi-lo), bx=X(o.base);
  items.forEach((it,i)=>{ const yy=y+i*rh; txt(p,x,yy+(rh-27)/2,it.label,{f:"tabS",size:21,maxW:lw-8,name:"TLABEL"});
    rect(p,X(it.lo),yy+(rh-bh)/2,bx-X(it.lo),bh,C.red,{name:"TBAR"}); rect(p,bx,yy+(rh-bh)/2,X(it.hi)-bx,bh,C.green,{name:"TBAR"});
    txt(p,0,yy+(rh-27)/2,it.loT,{f:"tabB",size:21,color:C.red,right:X(it.lo)-6,name:"TVAL"}); txt(p,X(it.hi)+6,yy+(rh-27)/2,it.hiT,{f:"tabB",size:21,color:C.greenD,name:"TVAL"}); });
  seg(p,bx,y-6,bx,y+rh*items.length+4,C.navy,2.5); txt(p,0,y+rh*items.length+6,o.baseLabel||("Base "+o.base),{f:"tabB",size:21,color:C.navy,cx:bx,name:"TBASE"}); }
function heat(p,x,y,rl,cl,cells,o){ o=o||{}; const lw=o.lw||200, cw=o.cw||90, rh=o.rh||38, hh=o.hh||38, W=lw+cw*cl.length, H=hh+rh*rl.length;
  const g=frame(p,x,y,W,H,{fill:C.paper,stroke:C.ink,sw:2,name:"TABLE: "+(o.name||"heat")}); frame(g,0,0,W,hh,{fill:C.sky2,name:"HEAD"}); rect(g,0,hh-1,W,2,C.ink,{name:"HEADRULE"});
  if(o.corner) txt(g,8,0,o.corner,{f:"tabB",size:21,color:C.ink,w:lw-14,h:hh,name:"TH"});
  cl.forEach((c,j)=>txt(g,lw+cw*j+3,0,c,{f:"tabB",size:o.hs||21,color:C.ink,w:cw-6,h:hh,align:"CENTER",name:"TH"}));
  rl.forEach((r,i)=>{ const ry=hh+rh*i; txt(g,8,ry,r,{f:"tabB",size:21,w:lw-14,h:rh,name:"TD"});
    cells[i].forEach((c,j)=>{ rect(g,lw+cw*j,ry,cw,rh,c.f||C.paper,{stroke:C.paper,sw:1,name:"CELL"}); txt(g,lw+cw*j+3,ry,c.t,{f:"tabB",size:21,color:c.tc||C.ink,w:cw-6,h:rh,align:"CENTER",name:"TD"}); });
    if(i>0) rect(g,0,ry,W,1,C.line,{name:"RULE"}); }); return g; }
function lvl(v,cuts){ let k=0; cuts.forEach(c=>{ if(v>=c) k++; }); return k; }
function gantt(p,x,y,lw,cw,rh,cl,rows,o){ o=o||{}; cl.forEach((c,j)=>{ txt(p,0,y,c,{f:"tabS",size:18,color:C.slate,cx:x+lw+cw*(j+0.5),name:"MICRO col"}); rect(p,x+lw+cw*j,y+24,1,rh*rows.length+4,C.mist,{name:"GRID"}); });
  const y0=y+28; rows.forEach((r,i)=>{ const ry=y0+rh*i; txt(p,x,ry+(rh-27)/2,r.label,{f:"tabS",size:21,maxW:lw-10,name:"GLABEL"});
    rect(p,x+lw+cw*r.s+2,ry+5,cw*(r.e-r.s+1)-4,rh-10,r.color||C.blue,{name:"GBAR"});
    (r.marks||[]).forEach(m=>{ const mx=x+lw+cw*m, my=ry+rh/2; poly(p,[[mx,my-10],[mx+10,my],[mx,my+10],[mx-10,my]],C.amber,{stroke:C.ink,sw:1,name:"MILESTONE"}); }); }); return y0+rh*rows.length; }
function matrix(p,x,y,w,h,o){ const L=x+28, R=x+w, T=y, B=y+h-28, mx=(L+R)/2, my=(T+B)/2;
  (o.tint||[]).forEach(q=>rect(p,q%2?mx:L,q<2?T:my,(R-L)/2,(B-T)/2,o.tintColor||C.sky,{name:"QUAD"}));
  rect(p,L,T,R-L,B-T,null,{stroke:C.ink,sw:2,name:"BOX"}); rect(p,L,my,R-L,1,C.line,{name:"MID"}); rect(p,mx,T,1,B-T,C.line,{name:"MID"});
  (o.q||[]).forEach((lb,q)=>{ if(lb) txt(p,(q%2?mx:L)+8,(q<2?T:my)+6,lb,{f:"cap",size:18,color:C.slate,ls:3,maxW:(R-L)/2-16,min:16,name:"MICRO quad"}); });
  txt(p,L,B+4,o.xl,{f:"tabS",size:18,color:C.slate,w:R-L,align:"CENTER",name:"MICRO xl"});
  const yl=txt(p,0,0,o.yl,{f:"tabS",size:18,color:C.slate,name:"MICRO yl"}); yl.relativeTransform=[[0,1,x+2],[-1,0,(T+B)/2+yl.width/2]];
  const X=v=>L+(R-L)*v, Y=v=>B-(B-T)*v;
  (o.pts||[]).forEach(q=>{ const r=q.r||9; oval(p,X(q.x)-r,Y(q.y)-r,2*r,2*r,q.color||C.blue,{stroke:C.paper,sw:1.5,name:"PT"});
    const t=txt(p,0,0,q.label,{f:"tabB",size:21,color:q.lc||C.ink,name:"PTLABEL"}); t.x=q.left?X(q.x)-r-6-t.width:X(q.x)+r+6; t.y=Y(q.y)-t.height/2; }); return {X,Y}; }
function funnel(p,x,y,w,stages,o){ o=o||{}; const th=o.th||40, gap=o.gap||6, minW=o.minW||w*0.38, n=stages.length;
  stages.forEach((s,i)=>{ const sw=w-(w-minW)*i/Math.max(1,n-1), sx=x+(w-sw)/2, sy=y+i*(th+gap);
    rect(p,sx,sy,sw,th,s.color||SEQ[5-Math.min(4,i)],{name:"TIER"}); txt(p,sx+6,sy,s.t,{f:"tabB",size:21,color:s.tc||C.paper,w:sw-12,h:th,align:"CENTER",name:"TIERTXT"}); }); }
function waffle(p,x,y,cols,cell,gap,groups){ let i=0; groups.forEach(g=>{ for(let k=0;k<g.n;k++,i++){ const r=Math.floor(i/cols), c=i%cols; rect(p,x+c*(cell+gap),y+r*(cell+gap),cell,cell,g.color,{name:"WAFFLE"}); } }); }
function nest(p,cx,by,items){ items.forEach(it=>{ oval(p,cx-it.d/2,by-it.d,it.d,it.d,it.fill,{stroke:C.paper,sw:2,name:"RING"}); });
  items.forEach((it,i)=>{ const top=by-it.d, nxt=items[i+1]; const cy=nxt?top+(it.d-nxt.d)/2:by-it.d/2;
    txt(p,0,0,it.label,{f:"tabB",size:21,color:it.tc||C.paper,cx:cx,cy:cy,name:"RINGLABEL"}); }); }
function gauge(p,cx,cy,r,o){ const A=v=>Math.PI+Math.PI*Math.log10(1+Math.min(v,o.max))/Math.log10(1+o.max);
  o.zones.forEach(z=>oval(p,cx-r,cy-r,2*r,2*r,z.c,{arc:{startingAngle:A(z.a),endingAngle:A(z.b),innerRadius:0.70},name:"ZONE"}));
  (o.ticks||[]).forEach(t=>{ const a=A(t.v), x1=cx+Math.cos(a)*(r+4), y1=cy+Math.sin(a)*(r+4), x2=cx+Math.cos(a)*(r+18), y2=cy+Math.sin(a)*(r+18);
    seg(p,x1,y1,x2,y2,C.ink,2.5); const lt=txt(p,0,0,t.label,{f:"tabB",size:21,color:t.c||C.ink,name:"GTICK"}); const lx=cx+Math.cos(a)*(r+28), ly=cy+Math.sin(a)*(r+28);
    lt.x=Math.cos(a)<-0.2?lx-lt.width:(Math.cos(a)>0.2?lx:lx-lt.width/2); lt.y=ly-lt.height/2-(Math.sin(a)<-0.7?8:0); });
  const a=A(o.value); seg(p,cx,cy,cx+Math.cos(a)*r*0.92,cy+Math.sin(a)*r*0.92,C.navy,6); oval(p,cx-14,cy-14,28,28,C.navy,{name:"HUB"}); return A; }
// ---------- India dot map ----------
function india(p,x,y,w,MAP,colorOf,o){ o=o||{}; const cs=w/MAP.nc, d=cs*(o.fill||0.8), pad=(cs-d)/2;
  MAP.rows.forEach(rw=>{ const r=rw[0]; rw[1].forEach(run=>{ const col=colorOf(MAP.states[run[2]]); for(let c=run[0];c<run[0]+run[1];c++) rect(p,x+c*cs+pad,y+r*cs+pad,d,d,col,{name:"MAPDOT"}); }); });
  return (lat,lon)=>[x+(lon-MAP.lon0)/MAP.step*cs, y+(MAP.lat1-lat)/MAP.step*cs]; }
function pin(p,xy,label,o){ o=o||{}; oval(p,xy[0]-7,xy[1]-7,14,14,o.fill||C.amber,{stroke:C.ink,sw:1.5,name:"PIN"});
  if(label){ const t=txt(p,0,0,label,{f:"tabB",size:18,color:o.color||C.ink,name:"MICRO pin"}); t.x=o.left?xy[0]-10-t.width:xy[0]+10; t.y=xy[1]-t.height/2; return t; } }
// ===== END PRAVAH KIT =====

// ===== PRAVAH KIT v3 ADDENDUM (27 Nov 2026) =====
function ind0(n){ const s=String(Math.round(n)); if(s.length<=3) return s; let h=s.slice(0,-3), t=s.slice(-3), g=[]; while(h.length>2){ g.unshift(h.slice(-2)); h=h.slice(0,-2); } if(h) g.unshift(h); return g.join(",")+","+t; }
// stepCard: a numbered loop step with a coloured head, a role line and a body (SwasthyaGrid-style loop panels)
function stepCard(p,x,y,w,h,num,head,role,body,o){ o=o||{}; const hi=!!o.hi; const f=frame(p,x,y,w,h,{fill:hi?C.amberT:C.paper,stroke:C.ink,sw:2,name:"STEP "+head});
  const hd=frame(f,0,0,w,34,{fill:hi?C.amber:(o.hc||C.navy),name:"HEAD"}); txt(hd,10,0,num+"  "+head,{f:"cap",size:21,color:hi?C.ink:C.paper,cy:17,maxW:w-20,min:18});
  txt(f,10,38,role,{f:"bold",size:21,color:hi?C.amberD:C.blue,maxW:w-20}); txt(f,10,64,body,{f:"tab",size:o.bs||20,w:w-18}); return f; }
