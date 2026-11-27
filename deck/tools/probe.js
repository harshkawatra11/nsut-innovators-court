// Run once in Figma (use_figma) after setup: measures exact advance widths for every font the kit uses. Save the returned JSON as deck/data/metrics.json.
const FONTS=[["Poppins","Bold"],["Poppins","ExtraBold"],["Inter","Semi Bold"],["Inter","Bold"]];
await Promise.all(FONTS.map(f=>figma.loadFontAsync({family:f[0],style:f[1]})));
const CH=[]; for(let c=32;c<127;c++) CH.push(String.fromCharCode(c)); "₹−×→←↑↓↗·°≥≤–—’“”".split("").forEach(c=>CH.push(c));
const host=await figma.getNodeByIdAsync("__HOST__"); const tmp=figma.createFrame(); host.appendChild(tmp); const out={};
for(const f of FONTS){ const k=f[0]+"|"+f[1]; out[k]={}; for(const ch of CH){ const t=figma.createText(); tmp.appendChild(t); t.fontName={family:f[0],style:f[1]}; t.fontSize=100;
  t.characters="H"+ch+"H"; const w3=t.width; t.characters="HH"; out[k][ch]=Math.round((w3-t.width)*10)/1000; t.remove(); } }
tmp.remove(); return out;
