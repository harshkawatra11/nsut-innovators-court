// Creates (or finds) exactly eleven slides in a new Figma Slides file, names them, checks fonts. Safe to rerun.
let grid=figma.currentPage.children.find(c=>c.type==="SLIDE_GRID"); if(grid===undefined){ figma.createSlide(); grid=figma.currentPage.children.find(c=>c.type==="SLIDE_GRID"); }
const all=()=>grid.children.flatMap(r=>r.children); let guard=0; while(all().length<11&&guard++<14) figma.createSlide();
const names=["01 Cover","02 The Answer","03 The Problem","04 The People","05 The Choice","06 The Engine","07 The Value","08 The Business","09 The Roadmap","10 Appendix","11 Thank You"];
const slides=all(); slides.slice(0,11).forEach((s,i)=>{ s.name=names[i]; });
const fonts=await figma.listAvailableFontsAsync();
const need=[["Poppins","Bold"],["Poppins","ExtraBold"],["Inter","Semi Bold"],["Inter","Bold"]];
return {count:slides.length, ids:slides.slice(0,11).map(s=>s.id), extra:slides.slice(11).map(s=>({id:s.id,children:s.children.length})), fontsOk:need.map(n=>n.join(" ")+": "+fonts.some(f=>f.fontName.family===n[0]&&f.fontName.style===n[1]))};
