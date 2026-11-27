// Live validator in Figma. build.py replaces IDS. Read-only except nothing; returns issues like the mock.
await Promise.all([["Poppins","Bold"],["Poppins","ExtraBold"],["Inter","Semi Bold"],["Inter","Bold"]].map(f=>figma.loadFontAsync({family:f[0],style:f[1]})));
const ids=IDS; const issues=[]; const KEY=/^(EXH:|CARD:|CONCL|LANE:|KPI:|MAP:)/;
for(const id of ids){ const s=await figma.getNodeByIdAsync(id); const sb=s.absoluteBoundingBox; const rel=b=>({x:b.x-sb.x,y:b.y-sb.y,w:b.width,h:b.height});
  for(const c of s.children){ const a=rel(c.absoluteBoundingBox); if(a.x<-1||a.y<-1||a.x+a.w>1921||a.y+a.h>1081) issues.push({s:s.name,t:"offSlide",n:c.name}); }
  const top=s.children.filter(c=>KEY.test(c.name));
  for(let i=0;i<top.length;i++) for(let j=i+1;j<top.length;j++){ const a=rel(top[i].absoluteBoundingBox), b=rel(top[j].absoluteBoundingBox);
    if(Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)>2 && Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y)>2) issues.push({s:s.name,t:"overlap",a:top[i].name,b:top[j].name}); }
  for(const n of s.findAll(()=>true)){ const p=n.parent; if(!p||p.type==="SLIDE"||(n.relativeTransform&&Math.abs(n.relativeTransform[0][0])<1e-6)) continue;
    if(n.type==="ELLIPSE"&&n.arcData&&(Math.abs(n.arcData.endingAngle-n.arcData.startingAngle)<6.28||n.arcData.innerRadius>0)) continue;
    const a=rel(n.absoluteBoundingBox), b=rel(p.absoluteBoundingBox);
    if(a.x<b.x-1||a.y<b.y-1||a.x+a.w>b.x+b.w+1||a.y+a.h>b.y+b.h+1) issues.push({s:s.name,t:"childOut",n:(n.name||"").slice(0,30),chars:n.type==="TEXT"?n.characters.slice(0,30):"",in:(p.name||"").slice(0,30)});
    if(n.type==="TEXT"&&n.textAutoResize==="NONE"){ const k=n.clone(); p.appendChild(k); k.textAutoResize="HEIGHT"; if(k.height>n.height+1) issues.push({s:s.name,t:"cellWrap",chars:n.characters.slice(0,40)}); k.remove(); } }
  const hl=s.children.find(c=>c.name==="HEADLINE"); if(hl&&hl.height>36*1.12*2+2) issues.push({s:s.name,t:"headline3lines"}); }
return {clean:issues.length===0,count:issues.length,issues:issues.slice(0,100)};
