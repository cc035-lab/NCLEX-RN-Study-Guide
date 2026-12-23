const AREAS=DATA.areas;const BYID={};DATA.bank.forEach(q=>BYID[q.id]=q);
const CASES={};DATA.cases.forEach(c=>{CASES[c.id]=c;c.qs.forEach(q=>BYID[q.id]=q)});
let VIEW="home",unlocked=false,mod=null,quiz=null,fc=null,instSub="plan",timerH=null;
const TABS=[["home","Overview"],["study","Study"],["check","Checklist"],["exam","Practice"],["cases","Case Studies"],["cards","Flashcards"],["tools","Tools"],["plan","Study Plan"],["lib","Library"],["inst","🔒 Instructor"]];
function nav(){$("#nav").innerHTML=TABS.map(([k,l])=>`<button class="${(VIEW===k||(VIEW==="exam"&&quiz&&quiz.set.startsWith("CS")&&k==="cases"))&&!(VIEW==="exam"&&quiz&&quiz.set.startsWith("CS")&&k==="exam")?'on':''}" onclick="go('${k}')">${k==="inst"&&unlocked?"🔓 Instructor":l}</button>`).join("")}
function go(v){if(quiz&&quiz.timed&&!quiz.done&&v!=="exam"&&!confirm("Leave the timed exam? Your progress will be lost."))return;stopTimer();quiz=null;VIEW=v;mod=null;render();window.scrollTo(0,0)}
function render(){nav();const f={home,study,check,exam,cases,cards,tools,plan,lib,inst}[VIEW];$("#main").innerHTML=f();if(VIEW==="tools")calcAll()}
const kv=a=>`<div class="kv">${a.map(([x,y])=>`<b>${esc(x)}</b><span>${esc(y)}</span>`).join("")}</div>`;
const li=a=>`<ul class="tight">${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;

/* ---------- Overview ---------- */
function home(){const h=store("history")||[],best={};h.forEach(r=>{if(!(best[r.set]>=r.pct))best[r.set]=r.pct});
 const nl=DATA.modules.reduce((a,m)=>a+m.lessons.length,0);
 return `<div class="card"><h2>Welcome</h2><p>This guide helps you prepare for the <b>NCLEX-RN</b> under the 2026 test plan. It works offline once loaded, and your scores stay on this device.</p>${kv(DATA.test)}</div>
 <div class="card"><h2>Where the points are</h2>${Object.keys(DATA.weights).map(a=>{const w=DATA.weights[a];return `<button class="wbar" onclick="mod='${w[2]}';VIEW='study';render();scrollTo(0,0)"><span>${esc(AREAS[a])}</span><span class="wt"><i style="width:${w[1]/18*100}%"></i></span><b>${w[0]}</b></button>`}).join("")}<p class="small mute">Share of content questions. Tap a category to study it.</p></div>
 <div class="card"><h2>How to use it</h2><ol class="tight"><li>Take the <a href="#" onclick="startSet('diagnostic');return false">20-question Diagnostic</a>.</li><li>Read <b>Module 0</b>, then follow the <b>Study Plan</b>.</li><li>After each module, do its drill and read every explanation.</li><li>Work one <b>Case Study</b> a week.</li><li>Take the timed 85-question exam in the last two weeks.</li></ol></div>
 <div class="card"><h2>Your progress</h2>${[["diagnostic","Diagnostic"],["mock85","85-question exam"],["short40","40-question mixed set"],...DATA.cases.map(c=>[c.id,c.title])].map(([k,t])=>`<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:6px 0"><span>${esc(t)}</span>${best[k]!==undefined?`<span class="badge ${best[k]>=75?'pass':'pend'}">Best ${best[k]}%</span>`:`<span class="badge pend">Not taken</span>`}</div>`).join("")}<p class="small mute">These scores show where to study. They don’t predict a pass, because the real exam adapts to you.</p></div>
 <div class="card note"><b>Before you rely on this guide:</b> it was drafted with AI from the sources in the Library and has not been reviewed by a nurse educator. It is for exam study, not patient care. Every question here is original. Sharing real exam questions is against the law and can cost a candidate their license. Not affiliated with or endorsed by NCSBN.</div>`}

/* ---------- Study ---------- */
function study(){if(mod==="__ALL__")return allModules();if(mod)return studyMod(mod);
 return `<div class="card"><h2>Study modules</h2><p class="mute small">${DATA.modules.length} modules, ${DATA.modules.reduce((a,m)=>a+m.lessons.length,0)} short lessons.</p><div class="tasklist">${DATA.modules.map(m=>`<button onclick="mod='${m.id}';render();scrollTo(0,0)"><span class="tag">${m.id}</span><b>${esc(m.title)}</b><br><span class="small mute">${m.lessons.length} lessons · ${esc(m.weight)}</span></button>`).join("")}</div></div>
 <div class="card"><h2>Key numbers</h2>${kv(DATA.keyNumbers)}</div>
 <div class="card"><button class="btn" onclick="printAll()">Print or save the full guide as PDF</button></div>`}
function modBody(m,full){const mi=DATA.modules.indexOf(m);return `<div class="card ${full?'pagebreak':''}"><span class="tag">${m.id}</span><span class="tag sec">${esc(m.weight)}</span><h2 style="margin-top:8px">${esc(m.title)}</h2><h3>You will be able to</h3>${li(m.objectives)}${full?"":`<h3>Lessons</h3><div class="toc">${m.lessons.map((L,i)=>`<a href="#" onclick="document.getElementById('L${mi}_${i}').scrollIntoView({behavior:'smooth'});return false">${esc(L.t)}</a>`).join("")}</div>`}</div>
 ${m.lessons.map((L,i)=>`<div class="card lesson" id="L${mi}_${i}"><h3>${esc(L.t)}</h3>${L.html}</div>`).join("")}
 <div class="card"><h3 style="margin-top:0">Quick review</h3>${li(m.review)}</div><div class="card note"><b>Test traps</b>${li(m.traps)}</div>`}
function studyMod(id){const i=DATA.modules.findIndex(x=>x.id===id),m=DATA.modules[i],n=DATA.modules[i+1],p=DATA.modules[i-1];const to=x=>`mod='${x.id}';render();scrollTo(0,0)`;
 return `<div class="row noprint" style="margin-bottom:10px"><button class="btn sec sm" onclick="mod=null;render()">← All modules</button>${p?`<button class="btn sec sm" onclick="${to(p)}">‹ Prev</button>`:""}${n?`<button class="btn sec sm" onclick="${to(n)}">Next ›</button>`:""}<button class="btn sec sm" onclick="window.print()">Print</button></div>${modBody(m)}
 <div class="row noprint">${m.area==="NCJ"?`<button class="btn" onclick="go('cases')">Try a case study</button>`:`<button class="btn" onclick="startArea('${m.area}',10,'${m.id} drill')">Start 10-question drill</button>`}${n?`<button class="btn sec" onclick="${to(n)}">Next module ›</button>`:""}</div>`}
function printAll(){VIEW="study";mod="__ALL__";render();setTimeout(()=>window.print(),300)}
function allModules(){return `<div class="card noprint"><div class="row"><button class="btn sec sm" onclick="mod=null;render()">← Back</button><button class="btn sm" onclick="window.print()">Print / save as PDF</button></div></div><div class="card"><h2>NCLEX-RN 2026 Study Guide</h2>${kv(DATA.test)}</div>${DATA.modules.map(m=>modBody(m,true)).join("")}<div class="card pagebreak"><h2>Key numbers</h2>${kv(DATA.keyNumbers)}</div>`}

/* ---------- Checklist ---------- */
function check(){const d=store("done")||{};let tot=0,n=0;const body=DATA.modules.map((m,mi)=>`<div class="card"><h3 style="margin-top:0">${esc(m.title)}</h3>${m.lessons.map((L,i)=>{const c=m.id+"."+(i+1);tot++;if(d[c])n++;return `<label class="acsrow"><input type="checkbox" ${d[c]?"checked":""} onchange="tick('${c}',this.checked)"><span>${esc(L.t)}<span class="small mute"> · ${esc(L.k.join(", "))}</span><a href="#" onclick="openLesson('${m.id}',${mi},${i});return false">Open</a></span></label>`}).join("")}</div>`).join("");
 return `<div class="card"><h2>Skills checklist</h2><p class="small">Tick a topic when you can explain it without notes.</p><div class="row"><b>${n} of ${tot}</b><div class="prog" style="flex:1;min-width:140px"><div style="width:${n/tot*100}%"></div></div><button class="btn sec sm" onclick="if(confirm('Clear all ticks?')){store('done',{});render()}">Reset</button></div></div>${body}`}
function tick(c,v){const d=store("done")||{};if(v)d[c]=1;else delete d[c];store("done",d);const y=scrollY;render();scrollTo(0,y)}
function openLesson(id,mi,i){VIEW="study";mod=id;render();setTimeout(()=>{const e=document.getElementById(`L${mi}_${i}`);if(e)e.scrollIntoView()},50)}

/* ---------- Practice engine ---------- */
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const TITLES={diagnostic:"Diagnostic"};
function startSet(k){if(CASES[k])return newQuiz(k,CASES[k].title,CASES[k].qs,0);newQuiz(k,TITLES[k],DATA.sets[k].map(i=>BYID[i]),0)}
function mixed(w){let o=[];for(const a in w)o=o.concat(shuffle(DATA.bank.filter(q=>q.area===a)).slice(0,w[a]));return shuffle(o)}
function startMock(){const base=mixed(DATA.mix67),cs=shuffle(DATA.cases).slice(0,3);let o=[];[0,1,2].forEach(i=>{o=o.concat(base.slice(i*17,(i+1)*17),cs[i].qs)});o=o.concat(base.slice(51));newQuiz("mock85","85-question timed exam",o,170)}
function start40(){newQuiz("short40","40-question mixed set",mixed(DATA.mix40),0)}
function startArea(a,n,t){newQuiz("drill",t||AREAS[a]+" drill",shuffle(DATA.bank.filter(q=>q.area===a)).slice(0,n),0)}
function startType(ts,t){newQuiz("drill",t,shuffle(DATA.bank.filter(q=>ts.includes(q.type))).slice(0,20),0)}
function startMisses(){const ids=Object.keys(store("missed")||{}).filter(i=>BYID[i]);if(!ids.length){alert("No missed questions saved yet.");return}newQuiz("drill","Drill my misses",shuffle(ids).map(i=>BYID[i]).slice(0,30),0)}
function newQuiz(set,title,qs,mins){stopTimer();quiz={set,title,qs,ans:qs.map(()=>null),chk:qs.map(()=>false),i:0,done:false,timed:mins>0,end:Date.now()+mins*60000};VIEW="exam";render();if(mins)startTimer();window.scrollTo(0,0)}
function startTimer(){const f=()=>{const el=$("#tmr");if(!quiz||quiz.done){stopTimer();return}const left=quiz.end-Date.now();if(left<=0){finish(true);return}if(el){const m=Math.floor(left/60000),s=Math.floor(left%60000/1000);el.textContent=`${m}:${String(s).padStart(2,"0")}`;el.classList.toggle("out",left<600000)}};timerH=setInterval(f,500);f()}
function stopTimer(){if(timerH){clearInterval(timerH);timerH=null}}
const has=a=>a!==null&&a!==""&&!(Array.isArray(a)&&!a.length);
function complete(q,a){return has(a)&&(q.type!=="order"||a.length===q.choices.length)}
function score(q,a){if(!has(a))return 0;if(q.type==="one")return a===q.answer?1:0;if(q.type==="num")return Math.abs(parseFloat(String(a).replace(/,/g,""))-q.answer)<=q.tol+1e-9?1:0;if(q.type==="order")return a.length===q.answer.length&&a.every((x,i)=>x===q.answer[i])?1:0;
 const r=a.filter(x=>q.answer.includes(x)).length,w=a.length-r;return Math.max(0,q.pick?r:r-w)/q.answer.length}
function exam(){if(quiz)return quiz.done?results():qview();const nm=Object.keys(store("missed")||{}).filter(i=>BYID[i]).length;
 return `<div class="card"><h2>Practice sets</h2><div class="tasklist">
 <button onclick="startSet('diagnostic')"><b>Diagnostic</b> <span class="tag sec">20 Q</span><br><span class="small mute">Start here. Untimed, with explanations.</span></button>
 <button onclick="start40()"><b>Mixed set</b> <span class="tag sec">40 Q</span><br><span class="small mute">Weighted like the test plan. Untimed, with explanations.</span></button>
 <button onclick="startMock()"><b>85-question timed exam</b> <span class="tag sec">85 Q</span><br><span class="small mute">67 content questions and 3 case studies in 170 minutes. No going back, like the real exam. It does not adapt to you, so it won’t predict a pass.</span></button></div></div>
 <div class="card"><h2>Drill by category</h2><div class="row">${Object.keys(DATA.weights).map(a=>`<button class="btn sec sm" onclick="startArea('${a}',15)">${esc(AREAS[a])} (${DATA.bank.filter(q=>q.area===a).length})</button>`).join("")}</div></div>
 <div class="card"><h2>Drill by question type</h2><div class="row"><button class="btn sec sm" onclick="startType(['multi'],'Select all that apply')">Select all that apply</button><button class="btn sec sm" onclick="startType(['order'],'Put in order')">Put in order</button><button class="btn sec sm" onclick="startType(['num'],'Calculations')">Calculations</button><button class="btn sm" onclick="startMisses()">My misses (${nm})</button></div></div>`}
function qbody(q,a,rev){const L="ABCDEFGH";
 if(q.type==="num")return `<div class="row"><input type="text" inputmode="decimal" id="num" aria-label="Your answer" style="max-width:180px" value="${esc(a??"")}" ${rev?"disabled":""} oninput="quiz.ans[quiz.i]=this.value;tog()"><b>${esc(q.unit)}</b></div>${rev?`<p>Correct answer: <b>${q.answer.toLocaleString()} ${esc(q.unit)}</b></p>`:""}`;
 if(q.type==="order"){const s=a||[];return `<p class="small mute">Tap the steps in order. Tap again to remove.</p>`+q.choices.map((c,j)=>{const p=s.indexOf(j);let k="opt";if(rev)k+=s[q.answer.indexOf(j)]===j?" ok":" bad";else if(p>=0)k+=" sel";return `<button class="${k}" ${rev?"disabled":""} onclick="pickO(${j})"><b class="ord">${p>=0?p+1:"·"}</b> ${esc(c)}${rev?` <span class="small">(correct: ${q.answer.indexOf(j)+1})</span>`:""}</button>`}).join("")}
 const multi=q.type==="multi";return (multi?`<p class="small mute">${q.pick?"Select "+q.answer.length+".":"A wrong pick cancels a right one."}</p>`:"")+q.choices.map((c,j)=>{const s=multi?(a||[]).includes(j):a===j,ok=multi?q.answer.includes(j):j===q.answer;let k="opt";if(rev){if(ok)k+=" ok";else if(s)k+=" bad"}else if(s)k+=" sel";return `<button class="${k}" aria-pressed="${s}" ${rev?"disabled":""} onclick="${multi?'pickM':'pick'}(${j})"><b>${multi?(s?"☑":"☐"):L[j]+"."}</b> ${esc(c)}${rev&&multi&&ok&&!s?' <span class="small">(missed)</span>':""}</button>`}).join("")}
function qview(){const i=quiz.i,q=quiz.qs[i],a=quiz.ans[i],n=quiz.qs.length,rev=!quiz.timed&&quiz.chk[i],c=q.cs&&CASES[q.cs],s=rev?score(q,a):0,last=i===n-1;
 return `<div class="card"><div class="row" style="justify-content:space-between"><div><b>${esc(quiz.title)}</b><div class="small mute">Question ${i+1} of ${n}</div></div>${quiz.timed?`<span class="timer" id="tmr">--:--</span>`:""}</div><div class="prog" style="margin-top:8px"><div style="width:${(i+(rev?1:0))/n*100}%"></div></div></div>
 ${c?`<div class="card chart"><b>${esc(c.title)}</b><div style="margin-top:6px">${c.base}</div></div>`:""}
 <div class="card"><div class="small mute"><span class="tag sec">${esc(q.step||AREAS[q.area])}</span>${q.step?"":esc(q.topic)}</div><p style="font-size:1.08rem;font-weight:600">${esc(q.q)}</p>${qbody(q,a,rev)}
 ${rev?`<div class="say" style="margin-top:8px"><b>${s===1?"Correct.":s>0?"Partly right: "+Math.round(s*q.answer.length)+" of "+q.answer.length+" points.":"Not quite."}</b> ${esc(q.exp)}${q.ref?` <span class="small mute">(${esc(q.ref)})</span>`:""}</div>`:""}
 <div class="row" style="margin-top:12px;justify-content:space-between"><div class="row">${quiz.timed?"":`<button class="btn sec sm" ${i===0?"disabled":""} onclick="move(-1)">‹ Prev</button>`}<button class="btn sec sm" onclick="if(confirm('Quit this set?')){stopTimer();quiz=null;render()}">Quit</button></div>
 ${quiz.timed||rev?`<button class="btn" id="nx" ${quiz.timed&&!complete(q,a)?"disabled":""} onclick="${last?'finish(false)':'move(1)'}">${last?"Finish":"Next ›"}</button>`:`<button class="btn" id="nx" ${complete(q,a)?"":"disabled"} onclick="chk()">Check answer</button>`}</div></div>`}
function tog(){const b=$("#nx");if(b)b.disabled=!complete(quiz.qs[quiz.i],quiz.ans[quiz.i])}
function re(){const y=scrollY;render();scrollTo(0,y)}
function pick(j){quiz.ans[quiz.i]=j;re()}
function pickM(j){let a=(quiz.ans[quiz.i]||[]).slice();const q=quiz.qs[quiz.i];a=a.includes(j)?a.filter(x=>x!==j):q.pick&&a.length>=q.answer.length?a:a.concat(j);quiz.ans[quiz.i]=a;re()}
function pickO(j){let a=(quiz.ans[quiz.i]||[]).slice();quiz.ans[quiz.i]=a.includes(j)?a.filter(x=>x!==j):a.concat(j);re()}
function chk(){quiz.chk[quiz.i]=true;re()}
function move(d){quiz.i=Math.max(0,Math.min(quiz.qs.length-1,quiz.i+d));render();window.scrollTo(0,0)}
function finish(t){stopTimer();quiz.done=true;quiz.timeout=t;const S=quiz.sc=quiz.qs.map((q,i)=>score(q,quiz.ans[i]));quiz.pct=Math.round(S.reduce((x,y)=>x+y,0)/S.length*100);
 const m=store("missed")||{};quiz.qs.forEach((q,i)=>{if(q.cs)return;if(S[i]===1)delete m[q.id];else m[q.id]=1});store("missed",m);
 const h=store("history")||[];h.push({set:quiz.set,pct:quiz.pct,n:S.length,date:new Date().toISOString().slice(0,10)});store("history",h.slice(-80));render();window.scrollTo(0,0)}
function ansText(q,a){if(!has(a))return "—";if(q.type==="num")return a+" "+q.unit;if(q.type==="one")return q.choices[a];return a.map(x=>q.choices[x]).join(q.type==="order"?" → ":"; ")}
function results(){const by={};quiz.qs.forEach((q,i)=>{const k=q.cs?"NCJ":q.area;by[k]=by[k]||[0,0];by[k][1]++;by[k][0]+=quiz.sc[i]});const weak=Object.entries(by).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1])[0];
 return `<div class="card"><h2>${esc(quiz.title)}: results</h2>${quiz.timeout?'<p class="note">Time ran out. Unanswered questions scored zero.</p>':""}<div class="row"><span class="big">${quiz.pct}%</span><span>with partial credit, ${quiz.qs.length} questions</span></div>
 <table class="tbl">${Object.entries(by).map(([a,[r,t]])=>`<tr><th>${esc(AREAS[a])}</th><td>${Math.round(r*10)/10} / ${t}</td><td>${Math.round(r/t*100)}%</td></tr>`).join("")}</table>${Object.keys(by).length>1&&weak[1][0]<weak[1][1]?`<p class="small">Study next: <b>${esc(AREAS[weak[0]])}</b>.</p>`:""}
 <div class="row" style="margin-top:12px"><button class="btn" onclick="go('${CASES[quiz.set]?'cases':'exam'}')">Done</button><button class="btn sec" onclick="startMisses()">Drill my misses</button></div></div>
 <div class="card"><h2>Review</h2>${quiz.qs.map((q,i)=>{const ok=quiz.sc[i]===1;return `<details ${ok?"":"open"}><summary>${ok?"✔":quiz.sc[i]>0?"◐":"✘"} ${i+1}. ${esc(q.q)}</summary><p class="small">Your answer: <b>${esc(ansText(q,quiz.ans[i]))}</b><br>Correct: <b>${esc(ansText(q,q.answer))}</b></p><div class="say small">${esc(q.exp)}</div></details>`}).join("")}</div>`}

/* ---------- Cases, cards, plan, library ---------- */
function cases(){return `<div class="card"><h2>Case studies</h2><p>Each case has six questions, one for each clinical judgment step, like the real exam.</p><div class="tasklist">${DATA.cases.map(c=>`<button onclick="startSet('${c.id}')"><b>${esc(c.title)}</b><br><span class="small mute">6 questions with explanations</span></button>`).join("")}</div></div>`}
function cards(){if(!fc)fc={deck:shuffle(DATA.flashcards.map((c,i)=>i)),i:0,flip:false};const c=DATA.flashcards[fc.deck[fc.i]],N=fc.deck.length;
 return `<div class="card"><div class="row" style="justify-content:space-between"><b>Flashcards</b><span class="small mute">${fc.i+1} / ${N}</span></div></div><div class="card flash" role="button" tabindex="0" onclick="fc.flip=!fc.flip;render()" onkeydown="if(event.key==='Enter')this.click()"><div>${esc(c[0])}</div>${fc.flip?`<div class="back">${esc(c[1])}</div>`:`<div class="small mute" style="margin-top:10px">Tap to see the answer</div>`}</div>
 <div class="row"><button class="btn sec" onclick="fc.i=(fc.i-1+${N})%${N};fc.flip=false;render()">‹ Prev</button><button class="btn" onclick="fc.i=(fc.i+1)%${N};fc.flip=false;render()">Next ›</button><button class="btn sec" onclick="fc=null;render()">Shuffle</button></div>`}
function plan(){return `<div class="card"><h2>8-week plan</h2><p>About 2 hours a day, 5 or 6 days a week.</p><table class="tbl"><tr><th>Week</th><th>Do</th><th>Questions</th></tr>${DATA.plan.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</table><p class="small"><b>Only 4 weeks?</b> Do two rows a week and keep the daily question count from the second row. This guide has ${DATA.bank.length+DATA.cases.length*6} questions, so add a large question bank to reach these daily numbers.</p></div>
 <div class="card"><h2>What test-takers say</h2><p class="small mute">From public forum posts. These are personal stories, not proof.</p>${kv(DATA.tips)}</div>
 <div class="card"><h2>Test day</h2>${li(["Arrive at least 30 minutes early.","Bring one valid, unexpired government photo ID. The name must match your registration exactly.","Expect a palm scan and a photo.","Breaks are offered after about 2 hours and 3½ hours. The clock keeps running.","An on-screen calculator is provided.","If you run out of time before 85 questions, the result is a fail. Aim for about 2 minutes a question."])}</div>`}
function lib(){return `<div class="card"><h2>Sources and free references</h2><p class="small mute">★ = start here.</p><table class="tbl">${DATA.resources.map(r=>`<tr><td>${r[3]?"★":""}</td><td><a href="${esc(r[1])}" target="_blank" rel="noopener">${esc(r[0])}</a><div class="small mute">${esc(r[2])}</div></td></tr>`).join("")}</table><p class="small mute">Category names and percentages come from the 2026 NCLEX-RN Test Plan. Portions copyrighted by the National Council of State Boards of Nursing, Inc. All rights reserved. NCLEX-RN® is a registered trademark of NCSBN.</p></div>`}

/* ---------- Tools ---------- */
const F=(id,l,v)=>`<label>${l}<input type="number" inputmode="decimal" id="${id}" value="${v}" oninput="calcAll()"></label>`;
function tools(){return `<div class="note" style="margin-bottom:14px">For practice only. Don’t use these for patient care.</div><div class="grid2">
 <div class="card"><h2>Dose</h2>${F("d1","Ordered dose",500)}${F("d2","Dose on hand (same unit)",250)}${F("d3","In this quantity (mL or tablets)",5)}<p class="out" id="od"></p></div>
 <div class="card"><h2>IV rate</h2>${F("i1","Volume (mL)",1000)}${F("i2","Time (hours)",8)}${F("i3","Drop factor (gtt/mL)",15)}<p class="out" id="oi"></p></div>
 <div class="card"><h2>Weight-based drip</h2>${F("w1","Dose (mcg/kg/min)",5)}${F("w2","Weight (kg)",80)}${F("w3","Drug in bag (mg)",400)}${F("w4","Bag volume (mL)",250)}<p class="out" id="ow"></p></div>
 <div class="card"><h2>Blood gas</h2>${F("g1","pH",7.3)}${F("g2","PaCO₂ (mm Hg)",52)}${F("g3","HCO₃ (mEq/L)",25)}<p class="out" id="og"></p></div>
 <div class="card"><h2>Due date</h2><label>First day of last period<input type="date" id="e1" value="2026-06-10" oninput="calcAll()"></label><p class="out" id="oe"></p></div>
 <div class="card"><h2>Burn fluids</h2>${F("b1","Weight (kg)",70)}${F("b2","% burned (partial and full thickness)",30)}${F("b3","mL per kg per %",4)}<p class="out" id="ob"></p></div>
 <div class="card"><h2>Pounds to kilograms</h2>${F("p1","Pounds",176)}<p class="out" id="op"></p></div></div>`}
function abg(p,c,h){if(!(p>6.5&&p<8&&c>0&&h>0))return "Enter all three values.";const ac=c>45,al=c<35,ha=h<22,hl=h>26;
 if(p>=7.35&&p<=7.45){if(!ac&&!al&&!ha&&!hl)return "Normal";if((ac&&hl)||(al&&ha)){const acid=p<7.4;return (acid?(ac?"Respiratory":"Metabolic")+" acidosis":(ac?"Metabolic":"Respiratory")+" alkalosis")+", fully compensated"}return "Normal pH with a value out of range. Look for a mixed problem."}
 const acid=p<7.35,r=acid?ac:al,m=acid?ha:hl,n=acid?"acidosis":"alkalosis";if(r&&m)return "Mixed respiratory and metabolic "+n;if(!r&&!m)return "Values don’t match. Recheck the numbers.";const comp=r?(acid?hl:ha):(acid?al:ac);return (r?"Respiratory ":"Metabolic ")+n+(comp?", partly compensated":", uncompensated")}
function calcAll(){const v=i=>parseFloat(($("#"+i)||{}).value),o=(i,t)=>{const e=$("#"+i);if(e)e.innerHTML=t},r=(x,d=1)=>isFinite(x)?(+x.toFixed(d)).toLocaleString(undefined,{maximumFractionDigits:d}):"—";
 o("od",`Give <b>${r(v("d1")/v("d2")*v("d3"),2)}</b>`);o("oi",`<b>${r(v("i1")/v("i2"))} mL/hr</b><br><b>${r(v("i1")*v("i3")/(v("i2")*60),0)} gtt/min</b>`);o("ow",`<b>${r(v("w1")*v("w2")*60/(v("w3")*1000/v("w4")))} mL/hr</b>`);o("og",`<b>${abg(v("g1"),v("g2"),v("g3"))}</b>`);
 const b=v("b1")*v("b2")*v("b3");o("ob",`24 hours: <b>${r(b,0)} mL</b><br>First 8 hours from the burn: <b>${r(b/2,0)} mL</b>`);o("op",`<b>${r(v("p1")/2.2)} kg</b>`);
 const m=/^(\d+)-(\d+)-(\d+)$/.exec(($("#e1")||{}).value||"");o("oe",m?`<b>${new Date(+m[1],+m[2]-1+9,+m[3]+7).toLocaleDateString(undefined,{year:"numeric",month:"long",day:"numeric"})}</b>`:"Pick a date.")}

/* ---------- Instructor ---------- */
function inst(){if(!unlocked)return `<div class="card lock"><h2>🔒 Instructor mode</h2><p class="small mute">Lesson plan, teaching tips and answer keys.</p><input type="password" id="pw" aria-label="Password" placeholder="Password" onkeydown="if(event.key==='Enter')tryUnlock()"><div class="row" style="justify-content:center;margin-top:10px"><button class="btn" onclick="tryUnlock()">Unlock</button></div></div>`;
 const key=qs=>`<ol class="tight small">${qs.map(q=>`<li>${esc(q.q)} <b>${esc(ansText(q,q.answer))}</b></li>`).join("")}</ol>`;let b="";
 if(instSub==="plan")b=`<div class="card"><h2>Six-session course</h2><table class="tbl"><tr><th>Session</th><th>Content</th><th>Activity</th></tr>${DATA.schedule.map(r=>`<tr>${r.map(x=>`<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</table></div>`;
 if(instSub==="teach")b=`<div class="card"><h2>Teaching tips</h2>${kv(DATA.teaching)}</div>`;
 if(instSub==="keys")b=Object.keys(DATA.weights).map(a=>`<div class="card"><details><summary>${esc(AREAS[a])}</summary>${key(DATA.bank.filter(q=>q.area===a))}</details></div>`).join("")+DATA.cases.map(c=>`<div class="card"><details><summary>${esc(c.title)}</summary>${key(c.qs)}</details></div>`).join("");
 if(instSub==="set")b=`<div class="card"><h2>Change instructor password</h2><input type="password" id="np" aria-label="New password" placeholder="New password"><div class="row" style="margin-top:8px"><button class="btn" onclick="setPw()">Save</button><button class="btn sec" onclick="store('pw',null);alert('Reset to default.')">Reset to default</button></div><h3>Clear scores on this device</h3><button class="btn sec" onclick="if(confirm('Clear scores and missed questions?')){store('history',[]);store('missed',{});alert('Cleared.')}">Clear scores</button></div>`;
 return `<div class="row noprint" style="margin-bottom:10px">${[["plan","Lesson plan"],["teach","Teaching tips"],["keys","Answer keys"],["set","Settings"]].map(([k,l])=>`<button class="btn ${instSub===k?'':'sec'} sm" onclick="instSub='${k}';render()">${l}</button>`).join("")}<button class="btn sec sm" onclick="unlocked=false;render()">Lock</button></div>${b}`}
function tryUnlock(){const v=($("#pw")||{}).value||"";if(sha256(K+":"+v)===pwHash()){unlocked=true;render()}else alert("Incorrect password.")}
function setPw(){const v=($("#np")||{}).value||"";if(v.length<4){alert("Use at least 4 characters.");return}store("pw",sha256(K+":"+v));alert("Password saved on this device.")}
render();
