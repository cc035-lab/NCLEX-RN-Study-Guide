const fs=require("fs");const E=require("./extra.js");
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const bank=[],cnt={};const id=a=>a+"-"+String(cnt[a]=(cnt[a]||0)+1).padStart(3,"0");
function mk(q,opts){const st=opts.filter(o=>o[0]==="*").length;if(!st)throw Error("no key: "+q);const multi=st>1||/select all/i.test(q);const o=shuf(opts.map(x=>[x.replace(/^\*/,""),x[0]==="*"]));const keys=o.map((x,i)=>x[1]?i:-1).filter(i=>i>=0);
 if(st>1&&!/select (all|two)/i.test(q))throw Error("multi not flagged: "+q);return {type:multi?"multi":"one",pick:/select two/i.test(q)||undefined,q,choices:o.map(x=>x[0]),answer:multi?keys:keys[0]}}
const Q=(a,t,q,o,exp,ref)=>bank.push({id:id(a),area:a,topic:t,...mk(q,o),exp,ref});
const N=(a,t,q,ans,tol,unit,exp,ref)=>bank.push({id:id(a),area:a,topic:t,type:"num",q,answer:ans,tol,unit,exp,ref});
const O=(a,t,q,steps,exp,ref)=>{let idx;do{idx=shuf(steps.map((_,i)=>i))}while(idx.every((x,i)=>x===i));bank.push({id:id(a),area:a,topic:t,type:"order",q,choices:idx.map(i=>steps[i]),answer:steps.map((_,i)=>idx.indexOf(i)),exp,ref})};
require("./bank1.js")(Q,N,O);require("./bank2.js")(Q,N,O);
const cases=E.cases.map(c=>({id:c.id,title:c.title,base:c.base,qs:c.q.map(([step,q,o,exp],i)=>({id:c.id+"-"+(i+1),cs:c.id,step:(i+1)+". "+step,area:"NCJ",...mk(q,o),exp}))}));
const areas={MOC:"Management of Care",SIC:"Safety and Infection Prevention",HPM:"Health Promotion",PSY:"Psychosocial Integrity",BCC:"Basic Care and Comfort",PPT:"Pharmacology and IV Therapy",RRP:"Reduction of Risk",PA:"Physiological Adaptation",NCJ:"Clinical Judgment cases"};
const weights={MOC:["15–21%",18,"M1"],SIC:["10–16%",13,"M2"],HPM:["6–12%",9,"M3"],PSY:["6–12%",9,"M4"],BCC:["6–12%",9,"M5"],PPT:["13–19%",16,"M6"],RRP:["9–15%",12,"M7"],PA:["11–17%",14,"M8"]};
const pickN={MOC:4,SIC:3,HPM:2,PSY:2,BCC:2,PPT:3,RRP:2,PA:2};let diag=[];for(const a in pickN)diag=diag.concat(shuf(bank.filter(q=>q.area===a)).slice(0,pickN[a]).map(q=>q.id));
const DATA={areas,weights,bank,cases,sets:{diagnostic:shuf(diag)},mix67:{MOC:12,SIC:9,HPM:6,PSY:6,BCC:6,PPT:11,RRP:8,PA:9},mix40:{MOC:7,SIC:5,HPM:4,PSY:4,BCC:4,PPT:6,RRP:5,PA:5},modules:[...require("./modules1.js").modules,...require("./modules2.js")],flashcards:E.flashcards,keyNumbers:E.keyNumbers,test:E.test,plan:E.plan,tips:E.tips,resources:E.resources,schedule:E.schedule,teaching:E.teaching};
const ref=fs.readFileSync("/home/claude/ref/Part107-Study-Guide/index.html","utf8");
const css=ref.slice(ref.indexOf("<style>")+7,ref.indexOf("</style>"));
const core=ref.slice(ref.indexOf("const $=s=>"),ref.indexOf("const AREAS=DATA.areas")).replace('const K="p107"','const K="nclexrn"').replace("P107-INSTRUCTOR","NCLEX-INSTRUCTOR");
const add=`.lesson{scroll-margin-top:155px}.scroll{overflow-x:auto;margin:8px 0}.lesson .tbl td{min-width:90px}.wbar{display:grid;grid-template-columns:minmax(120px,38%) 1fr 62px;gap:10px;align-items:center;width:100%;background:none;border:0;color:var(--ink);font:inherit;text-align:left;padding:7px 0;cursor:pointer}.wbar b{text-align:right;font-size:.88rem}.wt{height:12px;background:var(--line);border-radius:6px;overflow:hidden}.wt i{display:block;height:100%;background:var(--acc2)}.btn:disabled{opacity:.45;cursor:default}.opt:disabled{cursor:default;color:inherit}.opt.ok:disabled{color:var(--pass)}.opt.bad:disabled{color:var(--fail)}.ord{display:inline-block;min-width:1.2em}.chart{border-left:4px solid var(--acc2)}.out{font-size:1.05rem;margin:12px 0 0}button:focus-visible,a:focus-visible,input:focus-visible,.flash:focus-visible{outline:3px solid var(--acc2);outline-offset:2px}main a{color:var(--acc)}`;
fs.writeFileSync("/home/claude/nclex/index.html",`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>NCLEX-RN 2026 Study Guide</title>
<style>${css}
${add}
</style>
</head>
<body>
<header class="noprint"><div class="hrow"><div><h1>NCLEX-RN 2026 Study Guide</h1><div class="sub">2026 test plan · lessons, practice and case studies</div></div><button class="theme" onclick="toggleTheme()">◐ Theme</button></div><nav id="nav"></nav></header>
<main id="main"></main>
<script>
const DATA=${JSON.stringify(DATA).replace(/<\//g,"<\\/")};
${core}
${fs.readFileSync("app.js","utf8")}
</script>
</body>
</html>
`);
console.log("bank",bank.length,cnt,"cases",cases.length,"cards",E.flashcards.length,"lessons",DATA.modules.reduce((a,m)=>a+m.lessons.length,0));
const ty={};bank.forEach(q=>ty[q.type]=(ty[q.type]||0)+1);console.log(ty);
const pos=[0,0,0,0];bank.filter(q=>q.type==="one").forEach(q=>pos[q.answer]++);console.log("key positions",pos);
bank.concat(...cases.map(c=>c.qs)).forEach(q=>{if(q.choices&&new Set(q.choices).size!==q.choices.length)console.log("dup",q.id);if(!q.exp)console.log("noexp",q.id)});
