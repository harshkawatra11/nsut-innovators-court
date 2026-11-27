// Final sweeps across all slides. build.py replaces IDS, MUST, URL. Fixes nothing except cornerRadius; reports everything else.
const ids=IDS, MUST=MUST_LIST, URL=URL_VALUE;
const BAN=["here's","let's","bottom line","delve","game-changer","game changer","unlock","it's not just","make no mistake","landscape","robust","seamless","holistic","tapestry","paradigm","navigate","revolutioni","cutting-edge","leverage","empower","transformative","journey","synergy","world-class","best-in-class","next-gen","reimagine","supercharge","harness","crucial","pivotal","furthermore","moreover","in today's","ever-evolving","imagine","testament","elevate","what if","picture this","dive into","groundbreaking","state-of-the-art","plethora","myriad","underscore","showcase","foster","bolster","spearhead","nuanced","intricate","meticulous","realm","fast-paced","in conclusion","it is important to note","smart solution","ai-powered","powered by ai","unleash","cutting edge","seamlessly"];
const CODEY=/\.(py|js|json|md)\b|\bT\d{1,2}\b|\bA\d{2}\b|\bS\d{3,4}\b|model hash|research §|lane R\d|values\.|facts\./;
let radius=0, money=0, linkOK=false; const low=[], copy=[], dens=[]; let all="";
for(const id of ids){ const s=await figma.getNodeByIdAsync(id); const nodes=s.findAll(()=>true); dens.push({slide:s.name,nodes:nodes.length});
  for(const n of nodes){ if(n.name==="MONEYSHOT") money++; if("cornerRadius" in n && typeof n.cornerRadius==="number" && n.cornerRadius!==0 && n.type!=="ELLIPSE"){ n.cornerRadius=0; radius++; }
    if(n.type!=="TEXT") continue; const c=n.characters, nmx=n.name||""; all+=" "+c;
    const floor=nmx==="SOURCE"?14:nmx.startsWith("META")?13:nmx.startsWith("MICRO")?18:20; let inLogo=false, a=n.parent; while(a&&a.type!=="SLIDE"){ if((a.name||"").startsWith("LOGO:")) inLogo=true; a=a.parent; }
    if(!inLogo&&typeof n.fontSize==="number"&&n.fontSize<floor) low.push({slide:s.name,size:n.fontSize,chars:c.slice(0,40)});
    if(/[—–]/.test(c)) copy.push({slide:s.name,issue:"dash",chars:c.slice(0,60)});
    if(/[?!]/.test(c)) copy.push({slide:s.name,issue:"? or !",chars:c.slice(0,60)});
    if(CODEY.test(c)) copy.push({slide:s.name,issue:"code-like text",chars:c.slice(0,60)});
    const lc=c.toLowerCase(); BAN.forEach(b=>{ if(lc.includes(b)) copy.push({slide:s.name,issue:"banned "+b,chars:c.slice(0,60)}); });
    if(n.hyperlink && n.hyperlink.value===URL && URL.startsWith("http")) linkOK=true; } }
return {radiusFixed:radius, moneyshot:money, researchLink:linkOK, fontLow:low, copy, missing:MUST.filter(m=>!all.includes(m)), density:dens};
