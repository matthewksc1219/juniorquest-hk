"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// ---- v1.2 多學生本機檔案（舊 jq_state 自動遷移）----
let PROFILES; try{PROFILES=JSON.parse(localStorage.getItem("jq_profiles")||"null")}catch(e){PROFILES=null}
if(!PROFILES||!PROFILES.profiles){
  let old={}; try{old=JSON.parse(localStorage.getItem("jq_state")||"{}")}catch(e){}
  PROFILES=(typeof jqMigrateProfiles==="function")?jqMigrateProfiles(old):{active:"p1",profiles:{p1:{name:"學生 1",state:old}}};
}
if(!PROFILES.profiles[PROFILES.active])PROFILES.active=Object.keys(PROFILES.profiles)[0];
let S=PROFILES.profiles[PROFILES.active].state||{};
S=Object.assign({lang:"zh-Hant",mode:"general",grade:1,mood:"",stars:0,favs:[],done:{},review:[],settings:{},apiKeys:[],gameDone:{},sheetDone:0,planner:{date:"",subjects:[]},cards:{},activity:[],game2Done:{},attempts:{},transitionDone:{},mockDone:0,onboarded:false,oneByOne:false,printLarge:false,wrongBook:{},projects:{},writingDraft:""},S);
PROFILES.profiles[PROFILES.active].state=S;
const save=()=>{PROFILES.profiles[PROFILES.active].state=S;localStorage.setItem("jq_profiles",JSON.stringify(PROFILES));localStorage.setItem("jq_state",JSON.stringify(S));};
save();
// ---- v1.2 題庫懶載入（逐科）----
const qLoaded={};
function loadQuestions(subId){
  if(window.JQ_QUESTIONS&&JQ_QUESTIONS[subId])return Promise.resolve(JQ_QUESTIONS[subId]);
  if(qLoaded[subId])return qLoaded[subId];
  qLoaded[subId]=new Promise((res,rej)=>{const sc=document.createElement("script");sc.src="data/q-"+subId+".js";
    sc.onload=()=>res(JQ_QUESTIONS[subId]||[]);sc.onerror=()=>{delete qLoaded[subId];rej(new Error("load"))};document.head.appendChild(sc);});
  return qLoaded[subId];
}
const t=k=>(JQ_I18N[S.lang]&&JQ_I18N[S.lang][k])||JQ_I18N["zh-Hant"][k]||k;
const subj=id=>JQ_DATA.subjects.find(s=>s.id===id);
const subjName=s=>s.name[S.lang]||s.name["zh-Hant"];
let toastTimer,lastToast="";
let cardIdx=0,cardFlipped=false,game2State=null;
function toast(msg){ if(msg===lastToast&&!$("#toast").hidden)return; lastToast=msg; const el=$("#toast"); el.textContent=msg; el.hidden=false; clearTimeout(toastTimer); toastTimer=setTimeout(()=>{el.hidden=true;lastToast=""},4200); }
function addStars(n){ S.stars+=n; save(); }
function addReview(label){ const dates=jqReviewDates(new Date().toISOString()); dates.forEach((d,i)=>{ if(!S.review.some(r=>r.label===label&&r.date===d)) S.review.push({label,date:d,stage:[1,3,7][i]}); }); save(); }
const SEN=[
 ["bigText","big"],["spacing","spacing"],["easyFont","easyfont"],["ruler","ruler"],["boldKw","boldkw"],
 ["focus","focus"],["reduceMotion","reduce-motion"],["soft","soft"],["contrast","contrast"],["dark","dark"]];
const SEN_LABEL={bigText:"bigText",spacing:"lineSpacing",easyFont:"easyfont",ruler:"readingRuler",boldKw:"boldKeywords",focus:"focusMode",reduceMotion:"reduceMotion",soft:"softColor",contrast:"highContrast",dark:"dark"};
function applySettings(){
  document.documentElement.lang=S.lang;
  SEN.forEach(([k,cls])=>document.body.classList.toggle(cls,!!S.settings[k]));
  if(S.mode==="advanced")document.body.classList.remove("big"); else if(S.settings.bigText!==false && S.settings.bigText)document.body.classList.add("big");
  $("#appName").textContent=t("app"); $("#tagline").textContent=t("tagline");
  $("#navHome").textContent=t("home");$("#navGames").textContent=t("games");$("#navReview").textContent=t("review");$("#navCalm").textContent=t("calm");$("#navSettings").textContent=t("settings");
  $$("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  document.body.classList.toggle("print-large",!!S.printLarge);
}
// ---- 語音（v1.5 iOS 修復：分句 queue、手勢解鎖、cancel 後延遲、狀態顯示、出錯大字）----
let voices=[]; function loadVoices(){ try{voices=speechSynthesis.getVoices()||[]}catch(e){voices=[]} return voices; }
if("speechSynthesis" in window){ loadVoices(); speechSynthesis.onvoiceschanged=loadVoices; }
function pickVoice(lang){ return jqPickVoice(loadVoices(),lang); }
let speakQueue=[],speaking=false,speakTotal=0,speakDoneCount=0,speakGen=0,speakUnlocked=false;
function speakStatus(msg,isError){
  $$(".speak-status").forEach(el=>{el.textContent=msg;el.classList.toggle("speak-error",!!isError);});
  if(isError)toast(msg);
}
function unlockSpeech(){
  if(speakUnlocked||!("speechSynthesis" in window))return;
  speakUnlocked=true;loadVoices();
  try{const u=new SpeechSynthesisUtterance(" ");u.volume=0;u.rate=1;speechSynthesis.speak(u);}catch(e){}
}
document.addEventListener("pointerdown",unlockSpeech,{once:true});
document.addEventListener("keydown",unlockSpeech,{once:true});
function waitVoices(){
  if(loadVoices().length)return Promise.resolve();
  return new Promise(res=>{
    let done=false;const fin=()=>{if(!done){done=true;res();}};
    try{speechSynthesis.onvoiceschanged=()=>{loadVoices();fin();};}catch(e){}
    setTimeout(fin,350);
  });
}
async function speak(text,lang){
  if(!("speechSynthesis" in window)){ speakStatus("⚠ 呢部裝置唔支援朗讀，請檢查瀏覽器或改用文字閱讀。",true); return; }
  unlockSpeech();
  const sentences=jqSplitSentences(text);
  if(!sentences.length){speakStatus("⚠ 未有文字可以朗讀。",true);return;}
  const wasSpeaking=speaking||speakQueue.length>0;
  const gen=++speakGen;
  speakQueue=sentences.map(x=>({s:x,lang}));speakTotal=sentences.length;speakDoneCount=0;
  if(wasSpeaking){try{speechSynthesis.cancel();}catch(e){}}
  speakStatus("🔊 準備朗讀，共 "+speakTotal+" 句…");
  await waitVoices();
  if(wasSpeaking)await new Promise(r=>setTimeout(r,150)); // cancel→即 speak 會被 iOS 食句，延遲先開始
  if(gen!==speakGen)return;
  speaking=false;nextSpeak(gen);
}
function nextSpeak(gen){
  if(gen!==undefined&&gen!==speakGen)return;
  const item=speakQueue.shift();
  if(!item){speaking=false;speakStatus("✓ 朗讀完成（共 "+speakTotal+" 句）。");return;}
  speaking=true;speakDoneCount++;
  const v=pickVoice(item.lang);
  const u=new SpeechSynthesisUtterance(item.s);
  u.lang=item.lang;if(v)u.voice=v;
  u.rate=S.settings.slowRead?0.72:0.92;
  speakStatus("🔊 朗讀第 "+speakDoneCount+" / "+speakTotal+" 句"+(v?"・聲線："+v.name+" ("+v.lang+")":"・未偵測到專屬聲線，用系統預設聲"));
  let done=false;
  const fin=()=>{if(!done){done=true;nextSpeak(gen);}};
  u.onend=fin;
  u.onerror=e=>{
    const err=(e&&e.error)||"unknown";
    if(err!=="interrupted"&&err!=="canceled"){
      speakStatus("⚠ 朗讀出錯（"+err+"）：請檢查靜音掣、音量，再撳測試朗讀。",true);
    }
    fin();
  };
  setTimeout(fin,Math.max(5000,[...item.s].length*600));
  try{speechSynthesis.speak(u);}catch(e){speakStatus("⚠ 朗讀啟動失敗，請再撳一次測試朗讀。",true);fin();}
}
function stopSpeak(){ speakGen++;speakQueue=[];speaking=false;try{speechSynthesis.cancel();}catch(e){} speakStatus("⏹ 已停止朗讀。"); }
function soundCheckHTML(){
  const rows=[["廣東話 zh-HK","zh-HK"],["普通話 zh-TW","zh-TW"],["English en-US","en-US"]].map(([n,l])=>{
    const v=pickVoice(l); return `<tr><td>${n}</td><td>${v?esc(v.name)+" ("+esc(v.lang)+")":"未偵測到（可能要等載入，或裝置無呢把聲）"}</td>
    <td><button data-speak="${l}" data-text="${l==="en-US"?"Hello, let us learn together.":l==="zh-TW"?"你好，我們一起學習。":"你好，我哋一齊學習。"}">🔊 ${t("testSound")}</button></td></tr>`;}).join("");
  return `<div class="card"><h3>🔊 ${t("soundCheck")}</h3><p class="small muted">如果聽唔到：檢查裝置靜音掣、音量，同埋程式內音效開關。首次撳掣先會解鎖聲音。</p>
  <table><tr><th>語言</th><th>偵測到嘅聲音</th><th></th></tr>${rows}</table>
  <label><input type="checkbox" id="slowRead" ${S.settings.slowRead?"checked":""}> ${t("slowRead")}</label>
  <p class="speak-status" role="status" aria-live="polite">撳「${t("testSound")}」試聽；狀態會顯示第幾句同聲線名，聽唔到會大字提示，唔會靜默冇聲。</p>
  <p class="small muted">iPhone／iPad：請先撳一次畫面解鎖聲音，檢查側邊靜音掣同音量；長文會自動分句逐句讀。</p>
  <label><input type="checkbox" id="soundOff" ${S.settings.soundOff?"checked":""}> ${t("soundOff")}</label></div>`;
}
function bindSound(root){ (root||document).querySelectorAll("[data-speak]").forEach(b=>b.onclick=()=>speak(b.dataset.text,b.dataset.speak));
  const sr=$("#slowRead"); if(sr)sr.onchange=()=>{S.settings.slowRead=sr.checked;save();};
  const so=$("#soundOff"); if(so)so.onchange=()=>{S.settings.soundOff=so.checked;save();toast(so.checked?"音效已關閉":"音效已開啟");}; }
// ---- 路由 ----
function nav(hash){ location.hash=hash; }
document.addEventListener("click",e=>{ const b=e.target.closest("[data-nav]"); if(b)nav("#/"+b.dataset.nav); });
window.addEventListener("hashchange",render);
window.addEventListener("scroll",()=>{const b=document.querySelector("#backTop");if(b)b.hidden=window.scrollY<600;},{passive:true});
document.addEventListener("click",e=>{if(e.target.closest("#backTop"))window.scrollTo({top:0,behavior:"smooth"});});
function moodCount(){ return S.mood==="tired"?5:S.mood==="good"?15:10; }
function subjProgress(s){ const items=s.grades.flatMap(notes=>notes.flatMap(tp=>tp.points.map(pt=>tp.id+"|"+pt)));
  const done=items.filter(id=>S.done[id]).length; return jqProgress(done,items.length); }
function subjCard(s){ const pct=subjProgress(s);
  return `<button class="card subj" style="--c:${s.color}" data-go="#/subject/${s.id}/notes" aria-label="${esc(subjName(s))}，${t("progressRing")} ${pct}%">
  <span class="subj-top"><span class="ic" aria-hidden="true">${esc(s.icon)}</span>
  <span class="ring" style="--pct:${pct}" role="img" aria-label="${t("progressRing")} ${pct}%"><span>${pct}%</span></span></span>
  <b>${esc(subjName(s))}</b>
  <span class="grade-tag">${s.elective?t("elective"):"S1–S3"}</span>
  <span class="small muted">🎲 ${esc(s.game.name)}</span></button>`; }
function subjectGroups(openCore){
  const core=JQ_DATA.subjects.filter(s=>!s.elective), elec=JQ_DATA.subjects.filter(s=>s.elective);
  return `<details class="group" ${openCore?"open":""}><summary>${t("coreSubjects")}（15）</summary>
  <div class="grid">${core.map(subjCard).join("")}</div></details>
  <details class="group"><summary>${t("electiveSubjects")}（2）</summary>
  <p class="small muted">${t("elective")}</p><div class="grid">${elec.map(subjCard).join("")}</div></details>`;
}
function viewSubjects(){ return `<h1>▦ ${t("subjects")}</h1><p class="muted">${t("previewNext")}：揀一科 → 筆記／工作紙／遊戲／默書，隨時返回休息。</p>${subjectGroups(true)}`; }
function viewMe(){
  return `<h1>☺ ${t("me")}</h1>
  <div class="card"><p><b>${esc(PROFILES.profiles[PROFILES.active].name)}</b> · ⭐ ${t("stars")}：<b>${S.stars}</b>（只升不跌）</p>
  <p class="small muted">${t("gradeLabel")}：S${S.grade} · ${t("noAds")} · 資料只存裝置</p></div>
  <div class="grid">
  <button class="card menu-card" data-go="#/support">♥<b>${t("support")}</b></button>
  <button class="card menu-card" data-go="#/settings">⚙<b>${t("settings")}</b></button>
  <button class="card menu-card" data-go="#/parent">▤<b>${t("parent")}</b></button>
  <button class="card menu-card" data-go="#/calm">🌿<b>${t("calm")}</b></button>
  <button class="card menu-card" data-go="#/mastery">🗺<b>${t("mastery")}</b></button>
  <button class="card menu-card" data-go="#/guide">📖<b>${t("guide")}</b></button>
  <button class="card menu-card" data-go="#/deep">🚀<b>${t("deep")}</b></button>
  <button class="card menu-card" data-go="#/badges">🏅<b>${t("badges")}</b></button>
  <button class="card menu-card" data-go="#/writing">✍️<b>${t("writingStudio")}</b></button>
  <button class="card menu-card" data-go="#/wrongbook">📕<b>${t("wrongBook")}</b></button>
  <button class="card menu-card" data-go="#/parentcards">💌<b>${t("parentCards")}</b></button></div>`;
}
function viewHome(){
  const tired=S.mood==="tired";
  const steps=tired?[["睇一篇短筆記","#/subject/chi/notes"],["玩一個小遊戲","#/games"],["去冷靜小站休息","#/calm"]]
    :[["溫習一篇筆記","#/subject/chi/notes"],["做一份工作紙","#/subject/math/worksheet"],["玩一個小遊戲","#/games"]];
  const onboard=S.onboarded?"":`<div class="card onboard"><h2>👋 ${t("welcome")}</h2><p>${t("welcomeSteps")}</p>
  <div class="row" role="group" aria-label="${t("gradeLabel")}">${[1,2,3].map(g=>`<button data-onboard-grade="${g}" aria-pressed="${S.grade===g}">S${g}</button>`).join("")}
  <button data-go="#/support">♥ ${t("support")}</button>
  <button class="primary" id="onboardDone">${t("startNow")}</button></div></div>`;
  return `<section class="hero slim"><h1>${t("app")} <span class="hero-en">JuniorQuest HK</span></h1>
  <p class="hero-meta">⭐ ${S.stars} · S${S.grade} · ${t("noAds")}</p></section>
  ${onboard}
  <div class="card today"><h2>✓ ${t("todaySteps")}</h2>
  <ol class="steps">${steps.map(([label,hash],i)=>`<li><button class="step-btn" data-go="${hash}"><span class="step-n" aria-hidden="true">${i+1}</span>${label}</button></li>`).join("")}</ol>
  <div class="row mood-row" role="group" aria-label="${t("mood")}"><span class="small muted">${t("mood")}：</span>
  ${[["good","moodGood"],["ok","moodOk"],["tired","moodTired"]].map(([v,k])=>`<button data-mood="${v}" aria-pressed="${S.mood===v}">${t(k)}</button>`).join("")}</div>
  <p class="small muted">建議一次做 ${moodCount()} 題，隨時休息，唔會扣星。${t("previewNext")}：揀科目 → 筆記／工作紙／遊戲。</p></div>
  ${subjectGroups(false)}
  <details class="group"><summary>${t("tools")}</summary><div class="grid tools-grid">
  ${[["#/planner","🗓",t("planner")],["#/flashcards","🃏",t("flashcards")],["#/search","🔎",t("searchAll")],["#/teacher","🧑‍🏫",t("teacher")],["#/mastery","🗺",t("mastery")],["#/transition","🎒",t("transition")],["#/ai","✦",t("ai")],["#/guide","📖",t("guide")],["#/feedback","✏️",t("feedback")],["#/deep","🚀",t("deep")],["#/badges","🏅",t("badges")],["#/coop","🤝",t("coop")],["#/writing","✍️",t("writingStudio")],["#/projects","🧭",t("projects")],["#/wrongbook","📕",t("wrongBook")],["#/classroom","🖥️",t("classroom")],["#/parentcards","💌",t("parentCards")],["#/v16","🌅","課程完整學習區"],["#/support","♥",t("support")]].map(([h,ic,label])=>`<button class="card menu-card" data-go="${h}">${ic}<b>${label}</b></button>`).join("")}
  </div></details>
  <p class="small muted">${t("contentNote")} ${t("offline")}</p>`;
}
function bindHome(){ $$("[data-go]").forEach(b=>b.onclick=()=>nav(b.dataset.go));
  $$("[data-onboard-grade]").forEach(b=>b.onclick=()=>{S.grade=+b.dataset.onboardGrade;save();render();});
  const od=$("#onboardDone"); if(od)od.onclick=()=>{S.onboarded=true;save();render();toast("好，慢慢嚟，一步一步。");};
  $$("[data-mood]").forEach(b=>b.onclick=()=>{S.mood=b.dataset.mood;save();render();toast("收到，題量建議已調節。");}); }
function subjectHeader(s,tab){
  const tabs=[["notes","notes"],["checklist","checklist"],["worksheet","worksheet"],["resources","resources"],["dictation","dictation"],["interactive","interactive"]];
  return `<div class="card" style="border-top:10px solid ${s.color}"><h1><span aria-hidden="true">${esc(s.icon)}</span> ${esc(subjName(s))}</h1>
  ${s.elective?`<p class="muted">${t("elective")}</p>`:""}
  <div class="row" role="group" aria-label="${t("grade")}">${[1,2,3].map(g=>`<button data-grade="${g}" aria-pressed="${S.grade===g}">S${g}</button>`).join("")}
  <button data-go="#/games">🎲 ${esc(s.game.name)}</button><button data-go="#/mock/${s.id}">📝 ${t("mock")}</button><button data-go="#/home">← ${t("home")}</button></div>
  <div class="tabs" role="tablist">${tabs.map(([id,k])=>`<button class="chip" role="tab" aria-selected="${tab===id}" aria-pressed="${tab===id}" data-go="#/subject/${s.id}/${id}">${t(k)}</button>`).join("")}</div></div>`;
}
function kwBold(text,vocab){ let out=esc(text); (vocab||[]).forEach(v=>{ out=out.split(esc(v)).join(`<span class="kw">${esc(v)}</span>`); }); return out; }
function viewNotes(s){
  const topics=s.grades[S.grade-1];
  return subjectHeader(s,"notes")+diagramHTML(s)+`<label>${t("search")}<input id="noteSearch" type="search" placeholder="${t("search")}"></label>
  <div id="noteList">${topics.map(tp=>`<article class="card note" data-search="${esc(tp.title+tp.points.join()+tp.vocab.join())}">
    <h2>${esc(tp.title)} <span class="small muted">S${S.grade}</span></h2>
    ${typeof jqNoteDiagram==="function"?jqNoteDiagram(s,tp):""}
    <section class="note-sec sec-points"><h3>${t("keyPoints")}</h3>${tp.points.map(p=>`<p tabindex="0">• ${kwBold(p,tp.vocab)}</p>`).join("")}</section>
    <section class="note-sec sec-example"><h3>${t("example")}</h3><p>${esc(tp.example)}</p></section>
    <section class="note-sec sec-mistake"><h3>${t("mistake")}</h3><p>${esc(tp.mistake)}</p></section>
    <section class="note-sec sec-memory"><h3>${t("memory")}</h3><p>${esc(tp.memory)}</p></section>
    <section class="note-sec sec-vocab"><h3>${t("vocab")}</h3><p>${tp.vocab.map(v=>`<span class="vocab-chip">${esc(v)} · ${esc(jqToSimplified(v))}</span>`).join(" ")}</p></section>
    ${tp.deepExample?`<section class="note-sec sec-deep"><h3>${t("deepExample")}</h3><p>${esc(tp.deepExample)}</p></section>`:""}
    ${tp.curriculum?`<section class="note-sec sec-curr"><h3>${t("curriculumMap")}</h3><p>${esc(tp.curriculum)}</p></section>`:""}
    ${tp.selfCheck?`<section class="note-sec sec-check"><h3>${t("selfCheck")}</h3><p>${esc(tp.selfCheck)}</p></section>`:""}
    ${S.lang!=="zh-Hant"&&tp.summary?`<p class="feedback"><b>${t("summary")}：</b>${esc(tp.summary[S.lang]||"")}</p>`:""}
    <div class="row note-tools"><button data-read="${esc(tp.title+"。"+tp.points.join("。"))}">🔊 ${t("read")}</button>
    <button data-stop="1">${t("stop")}</button>
    <button data-fav="${tp.id}" aria-pressed="${S.favs.includes(tp.id)}">♥ ${t("fav")}</button>
    <button data-feedback="${esc(tp.title)}">✏️ ${t("feedback")}</button></div></article>`).join("")}</div>`+glossaryHTML(s);
}
function viewChecklist(s){
  const items=s.grades[S.grade-1].flatMap(tp=>tp.points.map(p=>({id:tp.id+"|"+p,label:tp.title+"："+p})));
  const done=items.filter(i=>S.done[i.id]).length, pct=jqProgress(done,items.length);
  return subjectHeader(s,"checklist")+`<div class="card"><h2>${t("checklist")} S${S.grade}</h2>
  <p>${t("progress")}：${done}/${items.length}（${pct}%）唔排名、唔扣分，慢慢嚟。</p>
  <div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
  ${items.map(i=>`<div class="switch-row"><input type="checkbox" data-check="${esc(i.id)}" ${S.done[i.id]?"checked":""} id="c-${esc(i.id)}"><label for="c-${esc(i.id)}">${esc(i.label)}</label></div>`).join("")}</div>`;
}
let sheet=null,sheetAns={},sheetIdx=0;
function viewWorksheet(s){
  return subjectHeader(s,"worksheet")+`<div class="card no-print"><h2>${t("worksheet")}</h2>
  <p class="small muted">${t("timerOff")} · 答錯唔扣星，有三級提示 · ${t("scoreNote")}</p>
  <div class="row"><label>${t("grade")}<select id="wsGrade"><option value="0">${t("all")}</option>${[1,2,3].map(g=>`<option value="${g}" ${S.grade===g?"selected":""}>S${g}</option>`).join("")}</select></label>
  <label>${t("questionCount")}<select id="wsCount">${[5,10,15,20].map(n=>`<option ${n===moodCount()?"selected":""}>${n}</option>`).join("")}</select></label>
  <label>${t("difficulty")}<select id="wsDiff"><option value="1">${t("easy")}</option><option value="0" selected>${t("mixed")}</option><option value="2">${t("challenge")}</option></select></label></div>
  <div class="switch-row"><input type="checkbox" id="wsOne" ${S.oneByOne?"checked":""}><label for="wsOne">${t("oneByOne")}</label></div>
  <div class="switch-row"><input type="checkbox" id="wsPrintLarge" ${S.printLarge?"checked":""}><label for="wsPrintLarge">${t("printLarge")} <span class="small muted">${t("printHint")}</span></label></div>
  <div class="row"><button class="primary" id="wsGen">${t("start")}</button>
  <button id="wsPrint">${t("worksheetPrint")}</button><button id="wsAnsPrint">${t("answerPrint")}</button></div></div>
  <div id="wsArea"></div>`;
}
const KIND_LABEL={mc:"mcQ",fill:"fillQ",match:"matchQ",order:"orderQ",short:"shortQ",scenario:"scenarioQ"};
function questionHTML(q,i,ans,showAns){
  const graded=showAns?jqGradeQuestion(q,ans):null;
  let body="";
  if(q.options){
    body=q.options.map((o,oi)=>`<button class="opt ${showAns&&oi===q.answer?"correct":""} ${ans===oi&&oi!==q.answer&&showAns?"wrong":""}" data-q="${i}" data-o="${oi}" aria-pressed="${ans===oi}">${"ABCD"[oi]}. ${esc(o)}</button>`).join("");
  }else if(q.kind==="fill"){
    body=`<label>答案<input data-fill="${i}" value="${esc(ans||"")}" autocomplete="off" placeholder="填一個詞"></label>`;
  }else if(q.kind==="match"){
    const rights=jqShuffle(q.pairs.map(x=>x[1]),jqSeededRandom(i+11));
    body=q.pairs.map((pr,pi)=>`<label>${esc(pr[0])} → <select data-match="${i}" data-pi="${pi}"><option value="">揀配對…</option>${rights.map(r=>`<option ${ans&&ans[pi]===r?"selected":""}>${esc(r)}</option>`).join("")}</select></label>`).join("");
  }else if(q.kind==="order"){
    const shuffled=jqShuffle(q.items.map((x,xi)=>({x,xi})),jqSeededRandom(i+23));
    body=shuffled.map(({x,xi})=>`<label>${esc(x)}<select data-order="${i}" data-xi="${xi}" aria-label="呢項係第幾"><option value="">第幾？</option>${q.items.map((_,n)=>`<option value="${n+1}" ${ans&&+ans[xi]===n+1?"selected":""}>第 ${n+1}</option>`).join("")}</select></label>`).join("");
  }else if(q.kind==="short"){
    body=`<label>你嘅答案（本機關鍵詞檢查，唔係 AI 評分）<textarea data-short="${i}" rows="3" placeholder="用自己說話寫，提到重點詞彙">${esc(ans||"")}</textarea></label>`;
  }
  return `<div class="q"><p><b>${i+1}. [S${q.grade}・${esc(q.topic)}・${t(KIND_LABEL[q.kind]||"mcQ")}]</b> ${esc(q.q)}</p>${body}
  ${showAns?`<p class="feedback">${graded.ok?"✓ "+t("wellDone"):"💡 "+t("tryAgain")}${graded.total>1?`（啱 ${graded.partial}/${graded.total} 部分）`:""}<br>參考答案：${esc(jqAnswerText(q))}<br>${esc(q.explain)}</p>`
  :`<div class="row no-print"><button data-hint="${i}">💡 ${t("hint")}</button><span id="hint-${i}" class="small muted"></span></div>`}</div>`;
}
function bindQuestions(areaId,list,ansObj){
  const root=document.querySelector(areaId); if(!root)return;
  root.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{ansObj[b.dataset.q]=+b.dataset.o;
    root.querySelectorAll(`[data-q="${b.dataset.q}"]`).forEach(x=>x.setAttribute("aria-pressed",x===b));});
  root.querySelectorAll("[data-fill]").forEach(inp=>inp.oninput=()=>{ansObj[inp.dataset.fill]=inp.value;});
  root.querySelectorAll("[data-short]").forEach(inp=>inp.oninput=()=>{ansObj[inp.dataset.short]=inp.value;});
  root.querySelectorAll("[data-match]").forEach(sel=>sel.onchange=()=>{const i=sel.dataset.match;ansObj[i]=ansObj[i]||{};ansObj[i][sel.dataset.pi]=sel.value;});
  root.querySelectorAll("[data-order]").forEach(sel=>sel.onchange=()=>{const i=sel.dataset.order;ansObj[i]=ansObj[i]||{};ansObj[i][sel.dataset.xi]=+sel.value;});
  root.querySelectorAll("[data-hint]").forEach(b=>b.onclick=()=>{const q=list[+b.dataset.hint];const el=root.querySelector("#hint-"+b.dataset.hint);
    const lvl=+(el.dataset.lvl||0)+1; el.dataset.lvl=lvl;
    el.textContent=lvl===1?`${t("hint1")}：諗下「${q.topic}」嘅重點。`:lvl===2?`${t("hint2")}：${q.explain}`:`${t("hint3")}：參考答案係 ${jqAnswerText(q)}`;});
}
function recordSheetAttempts(list,ansObj){
  list.forEach((q,i)=>{const ok=jqGradeQuestion(q,ansObj[i]).ok;S.attempts=jqRecordAttempt(S.attempts||{},q,ok);
    S.wrongBook=jqUpdateWrongBook(S.wrongBook||{},q,ok);});
}
function renderSheet(s,showAns){
  const area=$("#wsArea"); if(!sheet||!area){if(area)area.innerHTML="";return;}
  const one=S.oneByOne&&!showAns; sheetIdx=Math.min(Math.max(sheetIdx,0),sheet.length-1);
  const list=one?[sheet[sheetIdx]]:sheet;
  area.innerHTML=`<div class="card focus-sheet"><h2>${esc(subjName(s))} ${t("worksheet")}${showAns?"（答案紙）":""}</h2>
  ${one?`<p class="small muted" aria-live="polite">${t("questionProgress").replace("{a}",sheetIdx+1).replace("{b}",sheet.length)}</p>
  <div class="progress" role="progressbar" aria-valuenow="${sheetIdx+1}" aria-valuemin="1" aria-valuemax="${sheet.length}"><i style="width:${Math.round((sheetIdx+1)/sheet.length*100)}%"></i></div>`:""}
  ${list.map(q=>questionHTML(q,sheet.indexOf(q),sheetAns[sheet.indexOf(q)],showAns)).join("")}
  ${one?`<div class="row no-print focus-nav"><button id="wsPrev" ${sheetIdx===0?"disabled":""}>← ${t("prevQ")}</button>
  <button id="wsNext" ${sheetIdx>=sheet.length-1?"disabled":""}>${t("nextQ")} →</button><button data-go="#/calm">${t("rest")}</button></div>`:""}
  ${showAns?"":`<div class="row no-print"><button class="primary" id="wsSubmit">${t("submit")}</button><button data-go="#/calm">${t("rest")}</button></div>`}
  <div id="wsResult"></div></div>`;
  const pv=$("#wsPrev"),nx=$("#wsNext");
  if(pv)pv.onclick=()=>{sheetIdx--;renderSheet(s,false);};
  if(nx)nx.onclick=()=>{sheetIdx++;renderSheet(s,false);};
  bindQuestions("#wsArea",sheet,sheetAns);
  const sub=$("#wsSubmit"); if(sub)sub.onclick=()=>{
    const ans=sheet.map((_,i)=>sheetAns[i]); const r=jqGradeWorksheet(sheet,ans);
    recordSheetAttempts(sheet,sheetAns);
    sheet.forEach((q,i)=>{ if(!r.detail[i].ok)addReview(`${subjName(s)}・${q.topic}`); });
    S.sheetDone++; addStars(r.correct); save(); logActivity("worksheet",subjName(s));
    renderSheet(s,true);
    $("#wsResult").innerHTML=`<p class="feedback">⭐ ${t("wellDone")} 答啱 ${r.correct}/${r.total}，加 ${r.correct} 粒星（只升不跌）。答錯嘅已加入 1/3/7 日重溫清單同掌握度地圖，唔係標籤，係幫你記得。${t("scoreNote")}</p>
    <div class="row no-print"><button data-go="#/mastery">🗺 ${t("mastery")}</button></div>`; bindHome();
  };
  bindHome();
}
function viewResources(s){
  const list=JQ_DATA.resources.filter(r=>r.subs==="all"||r.subs.includes(s.id));
  const kindName={website:"🌐 網站",video:"🎬 影片",image:"🖼 圖片／展覽",interactive:"🕹 互動學習"};
  return subjectHeader(s,"resources")+`<p class="muted small">只列已核實官方／非牟利來源；${t("external")}。影片字幕情況以原網站為準，入去前留意標示。</p>
  <div class="grid">${list.map(r=>`<div class="card"><p><b>${kindName[r.kind]}</b></p><h3>${esc(r.title)}</h3>
  <p class="small">${t("subjects")}：${esc(subjName(s))} · ${t("grade")}：${r.grades}<br>來源：${esc(r.src)}<br>${esc(r.free)} · ${t("verified")}：${esc(r.verified||JQ_DATA.verifiedDate)}<br>字幕：${esc(r.subsNote||"以原網站標示為準")}</p>
  <a class="btn primary" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${t("external")} ↗</a></div>`).join("")}</div>`;
}
let dictWords=[],dictIdx=0;
function viewDictation(s){
  const vocab=s.grades[S.grade-1].flatMap(tp=>tp.vocab);
  return subjectHeader(s,"dictation")+`<div class="card"><h2>📚 ${t("wordSets")} — ${esc(subjName(s))}</h2>
  <p class="small muted">揀一組即刻載入下面默書範圍，唔使自己貼。S1–S3 每課一組。</p>
  ${[1,2,3].map(g=>`<h3>S${g}</h3><div class="row">${jqDictationSets(s).filter(x=>x.grade===g).map(x=>`<button data-dictset="${esc(x.words.join("，"))}">${esc(x.title)}（${x.words.length} 詞）</button>`).join("")}</div>`).join("")}</div>
  <div class="card"><h2>${t("dictation")} — ${esc(subjName(s))} S${S.grade}</h2>
  <p class="small muted">${t("wordBank")}：${vocab.map(esc).join("、")}</p>
  <label>${t("dictPaste")}<textarea id="dictText" rows="4" placeholder="例如：${esc(vocab.slice(0,4).join("，"))}"></textarea></label>
  <div class="row"><button id="dictUseVocab">用本課詞彙</button>
  <label>朗讀語言<select id="dictLang"><option value="zh-HK">廣東話</option><option value="zh-TW">普通話</option><option value="en-US">English</option></select></label>
  <button class="primary" id="dictStart">${t("dictStart")}</button></div>
  <div id="dictArea"></div></div>
  <div class="card"><h3>${t("scaffold")}</h3><p>開頭：我認為……因為……<br>中間：首先……其次……例如……<br>結尾：總括而言……所以……</p>
  <p class="small muted">${t("wordBank")}可以撳嚟加入下面作文框（AI 改卷頁都有）。</p>
  <div class="row">${vocab.slice(0,10).map(v=>`<button data-bank="${esc(v)}">${esc(v)}</button>`).join("")}</div>
  <label>練習寫一句<textarea id="scaffoldText" rows="3"></textarea></label>
  <div class="row"><button id="voiceBtn">🎤 ${t("voiceInput")}</button><span id="voiceMsg" class="small muted"></span></div></div>
  ${soundCheckHTML()}`;
}
function renderDict(s){
  const area=$("#dictArea"); if(!dictWords.length){area.innerHTML="";return;}
  const w=dictWords[dictIdx];
  area.innerHTML=`<div class="card game-area"><p>${t("previewNext")}：聽讀音 → 寫低 → 逐字對照。第 ${dictIdx+1}/${dictWords.length} 個</p>
  <p class="small muted">${t("mask")}：${[...w].map((c,i)=>i===0?esc(c):"＿").join(" ")}</p>
  <div class="row"><button class="primary" id="dictSpeak">🔊 聽讀音</button><button id="dictSpeakSlow">🐢 慢速</button>
  <button id="dictReveal">睇答案</button><button data-go="#/calm">${t("rest")}</button></div>
  <label>你寫嘅答案<input id="dictAns" autocomplete="off"></label>
  <div class="row"><button class="primary" id="dictCheck">${t("dictCheck")}</button>
  <button id="dictNext" ${dictIdx>=dictWords.length-1?"disabled":""}>${t("next")}</button><button id="dictSkip">${t("skip")}</button></div>
  <div id="dictResult"></div></div>`;
  const lang=$("#dictLang").value;
  $("#dictSpeak").onclick=()=>speak(w,lang);
  $("#dictSpeakSlow").onclick=()=>{const old=S.settings.slowRead;S.settings.slowRead=true;speak(w,lang);S.settings.slowRead=old;};
  $("#dictReveal").onclick=()=>{$("#dictResult").innerHTML=`<p class="feedback">答案：<b>${esc(w)}</b></p>`;};
  $("#dictCheck").onclick=()=>{ const ans=$("#dictAns").value.trim(); const r=jqCompareDictation(w,ans);
    logActivity("dictation",w); if(r.correct===r.total&&!r.extra){addStars(1);$("#dictResult").innerHTML=`<p class="feedback">✓ ${t("wellDone")} 逐字全對，加 1 粒星。</p>`;}
    else{addReview(`默書・${w}`);$("#dictResult").innerHTML=`<p class="feedback">💡 ${t("tryAgain")} 對啱 ${r.correct}/${r.total} 字：${r.rows.map(x=>x.ok?`<b>${esc(x.ch)}</b>`:`<u>${esc(x.ch)}</u>（你寫：${esc(x.got||"＿")}）`).join(" ")}。已加入 1/3/7 日重溫。</p>`;} };
  const nx=$("#dictNext"); if(nx)nx.onclick=()=>{dictIdx++;renderDict(s);};
  $("#dictSkip").onclick=()=>{if(dictIdx<dictWords.length-1){dictIdx++;renderDict(s);}else toast("已經係最後一個，可以休息下。");};
  bindHome();
}
// ---- 小遊戲大廳 + 五類引擎 ----
let gameFilter={type:"all",grade:"all"};
function viewGames(){
  const types=["all","match","order","classify","scenario","sim"];
  const list=JQ_DATA.subjects.filter(s=>gameFilter.type==="all"||s.game.type===gameFilter.type);
  const card=(s,g,route,done)=>`<div class="card game-card" style="--c:${s.color}">
    <span class="ic big-ic" aria-hidden="true">${esc(s.icon)}</span>
    <p class="small muted">${esc(subjName(s))} · ${g.grade||"S1–S3"} · ${done?"✓ 玩過（可以再玩）":"未玩過"}</p>
    <h3>${esc(g.name)}</h3><p class="how"><b>${t("howToPlay")}：</b>${esc(g.how)}</p>
    <button class="primary" data-go="#/${route}/${s.id}">▶ ${t("play")}</button></div>`;
  return `<h1>🎲 ${t("games")}</h1><p class="muted">${t("timerOff")} · 唔扣分唔排名 · 三級提示 · 隨時休息跳過重玩 · 鍵盤同觸控都玩到，唔使拖拉。</p>
  <div class="row" role="group" aria-label="${t("filterType")}">${types.map(x=>`<button data-gtype="${x}" aria-pressed="${gameFilter.type===x}">${x==="all"?t("all"):t(x)}</button>`).join("")}</div>
  ${list.length?JQ_DATA.subjects.filter(s=>list.includes(s)).map(s=>`<section class="game-group" aria-label="${esc(subjName(s))}">
    <h2><span aria-hidden="true">${esc(s.icon)}</span> ${esc(subjName(s))}</h2>
    <div class="grid">${card(s,s.game,"play",S.gameDone[s.id])}${s.game2?card(s,s.game2,"play2",(S.game2Done||{})[s.id]):""}</div></section>`).join("")
  :`<div class="card empty"><p>呢個分類暫時冇遊戲，揀「${t("all")}」睇全部。</p></div>`}`;
}
function gameShell(s,inner){
  return `<div class="card game-area" style="border-top:10px solid ${s.color}"><h1>🎲 ${esc(s.game.name)}</h1>
  <p><b>${esc(subjName(s))}</b> · ${s.game.grade} · ${t(s.game.type)} · ${t("timerOff")}</p>
  <p>${esc(s.game.how)}</p><p class="small muted">${t("previewNext")}：完成後會有溫和回饋同星星，答錯唔扣分，可以睇提示再試。</p>
  <div class="row"><button data-go="#/games">← ${t("games")}</button><button data-go="#/calm">${t("rest")}</button>
  <button id="gHint">💡 ${t("hint")}</button><span id="gHintText" class="small muted"></span></div>
  <div id="gArea">${inner}</div><div id="gResult" aria-live="polite"></div></div>`;
}
function gameFinish(s,correct,total,reviewLabel){
  S.gameDone[s.id]=true; addStars(correct); logActivity("game",s.game.name); if(correct<total)addReview(reviewLabel); save();
  $("#gResult").innerHTML=`<p class="feedback">⭐ ${t("wellDone")} 完成 ${correct}/${total}，加 ${correct} 粒星（只升不跌）。${correct<total?"未完成嘅部分已加入 1/3/7 日重溫，慢慢嚟。":"全部完成，好叻！"}
  <br><button class="primary" onclick="render()">${t("replay")}</button> <button data-go="#/games">${t("games")}</button></p>`; bindHome();
}
function viewPlay(s){
  const g=s.game;
  if(g.type==="match"){
    const rights=jqShuffle(g.pairs.map(p=>p[1]));
    return gameShell(s,`<div class="match-grid"><div>${g.pairs.map((p,i)=>`<button class="pick" data-left="${i}" aria-pressed="false">${esc(p[0])}</button>`).join("")}</div>
    <div>${rights.map(r=>`<button class="pick" data-right="${esc(r)}" aria-pressed="false">${esc(r)}</button>`).join("")}</div></div>
    <p id="matchMsg" class="feedback">先點左邊，再點右邊配對。</p>`);
  }
  if(g.type==="order"){
    const shuffled=jqShuffle(g.items.map((_,i)=>i));
    return gameShell(s,`<p class="small muted">用 ↑ ↓ 掣調整次序（唔使拖拉），排好撳檢查。</p>
    <div id="orderList">${shuffled.map(idx=>`<div class="switch-row" data-idx="${idx}"><span style="flex:1">${esc(g.items[idx])}</span>
    <button data-up aria-label="上移">↑</button><button data-down aria-label="下移">↓</button></div>`).join("")}</div>
    <button class="primary" id="orderCheck">${t("check")}</button>`);
  }
  if(g.type==="classify"){
    return gameShell(s,`${g.items.map((it,i)=>`<div class="switch-row"><span style="flex:1">${esc(it[0])}</span>
    ${g.cats.map((c,ci)=>`<button class="pick" data-item="${i}" data-cat="${ci}" aria-pressed="false">${esc(c)}</button>`).join("")}</div>`).join("")}
    <button class="primary" id="classCheck">${t("check")}</button>`);
  }
  if(g.type==="scenario"){
    return gameShell(s,g.scenes.map((sc,i)=>`<div class="q"><p><b>${i+1}. ${esc(sc[0])}</b></p>
    ${sc[1].map((o,oi)=>`<button class="opt" data-scene="${i}" data-opt="${oi}" aria-pressed="false">${esc(o[0])}</button>`).join("")}
    <p id="sceneFb-${i}" class="small muted"></p></div>`).join("")+`<button class="primary" id="sceneCheck">${t("check")}</button>`);
  }
  // sim
  return gameShell(s,`${g.sliders.map((sl,i)=>`<label>${esc(sl[0])}：<output id="simOut-${i}">${sl[1]}</output>
    <input type="range" id="sim-${i}" min="${sl[2]}" max="${sl[3]}" step="${g.budget>50?10:1}" value="${sl[1]}" aria-label="${esc(sl[0])}"></label>`).join("")}
    <p>總數：<b id="simTotal"></b> / ${g.budget}</p><div class="progress"><i id="simBar"></i></div>
    <p id="simMsg" class="feedback"></p><button class="primary" id="simCheck">${t("check")}</button>`);
}
function bindPlay(s){
  const g=s.game; bindHome();
  let hintLvl=0; const hb=$("#gHint"); if(hb)hb.onclick=()=>{hintLvl++;
    $("#gHintText").textContent=hintLvl===1?`${t("hint1")}：${g.how}`:hintLvl===2?`${t("hint2")}：慢慢嚟，逐個諗，唔使急。`:`${t("hint3")}：可以先做你最有信心嗰個，其餘逐個排除。`;};
  if(g.type==="match"){
    let selLeft=null,matched=0; const picks={};
    $$("[data-left]").forEach(b=>b.onclick=()=>{selLeft=+b.dataset.left;$$("[data-left]").forEach(x=>x.setAttribute("aria-pressed",x===b));});
    $$("[data-right]").forEach(b=>b.onclick=()=>{
      if(selLeft===null){$("#matchMsg").textContent="先點左邊一個詞語。";return;}
      picks[selLeft]=b.dataset.right;
      const ok=g.pairs[selLeft][1]===b.dataset.right;
      if(ok){matched++;b.classList.add("done");b.disabled=true;const lb=$(`[data-left="${selLeft}"]`);lb.classList.add("done");lb.disabled=true;
        $("#matchMsg").textContent=`✓ 配對成功！已配 ${matched}/${g.pairs.length}`;selLeft=null;
        if(matched===g.pairs.length)gameFinish(s,matched,g.pairs.length,`${subjName(s)}遊戲・${g.name}`);}
      else{$("#matchMsg").textContent="💡 好接近，呢兩個唔係一對，再諗下意思。唔扣分。";addReview(`${subjName(s)}遊戲・${g.name}`);}
    });
  }
  if(g.type==="order"){
    $$("#orderList [data-up]").forEach(b=>b.onclick=()=>{const r=b.closest("[data-idx]");if(r.previousElementSibling)r.parentNode.insertBefore(r,r.previousElementSibling);});
    $$("#orderList [data-down]").forEach(b=>b.onclick=()=>{const r=b.closest("[data-idx]");if(r.nextElementSibling)r.parentNode.insertBefore(r.nextElementSibling,r);});
    $("#orderCheck").onclick=()=>{const order=$$("#orderList [data-idx]").map(r=>+r.dataset.idx);
      const res=jqCheckOrder(g.items,order);const correct=res.filter(r=>r.ok).length;
      $$("#orderList [data-idx]").forEach((r,i)=>r.classList.toggle("done",res[i].ok));
      if(correct===g.items.length)gameFinish(s,correct,g.items.length,`${subjName(s)}遊戲・${g.name}`);
      else $("#gResult").innerHTML=`<p class="feedback">💡 有 ${correct}/${g.items.length} 個位置啱。綠色框係啱嘅，調整其他再檢查，唔扣分。</p>`;};
  }
  if(g.type==="classify"){
    const picks={};
    $$("[data-item]").forEach(b=>b.onclick=()=>{picks[b.dataset.item]=+b.dataset.cat;
      $$(`[data-item="${b.dataset.item}"]`).forEach(x=>x.setAttribute("aria-pressed",x===b));});
    $("#classCheck").onclick=()=>{const res=jqCheckClassify(g.items,picks);const correct=res.filter(r=>r.ok).length;
      if(correct===g.items.length)gameFinish(s,correct,g.items.length,`${subjName(s)}遊戲・${g.name}`);
      else{$("#gResult").innerHTML=`<p class="feedback">💡 分啱 ${correct}/${g.items.length}。諗下每項嘅特性再試，唔扣分。</p>`;addReview(`${subjName(s)}遊戲・${g.name}`);}};
  }
  if(g.type==="scenario"){
    const picks={};
    $$("[data-scene]").forEach(b=>b.onclick=()=>{const i=+b.dataset.scene,oi=+b.dataset.opt;picks[i]=oi;
      $$(`[data-scene="${i}"]`).forEach(x=>x.setAttribute("aria-pressed",x===b));
      $("#sceneFb-"+i).textContent=g.scenes[i][1][oi][2];});
    $("#sceneCheck").onclick=()=>{let correct=0;g.scenes.forEach((sc,i)=>{if(picks[i]!=null&&sc[1][picks[i]][1])correct++;});
      gameFinish(s,correct,g.scenes.length,`${subjName(s)}遊戲・${g.name}`);};
  }
  if(g.type==="sim"){
    const upd=()=>{const vals=g.sliders.map((_,i)=>+$("#sim-"+i).value);
      vals.forEach((v,i)=>$("#simOut-"+i).textContent=v);
      const total=vals.reduce((a,b)=>a+b,0);$("#simTotal").textContent=total;
      $("#simBar").style.width=Math.min(100,total/g.budget*100)+"%";
      const r=jqCheckSim(g,vals);
      $("#simMsg").textContent=r.ok?"✓ 達到目標！撳檢查完成。":r.msgs.includes("over")?"總數超過預算，試下減少一啲。":"仲未達到目標，調整下各項份量。";
      return r;};
    g.sliders.forEach((_,i)=>$("#sim-"+i).addEventListener("input",upd)); upd();
    $("#simCheck").onclick=()=>{const r=upd(); if(r.ok)gameFinish(s,3,3,`${subjName(s)}遊戲・${g.name}`);
      else{$("#gResult").innerHTML=`<p class="feedback">💡 ${t("tryAgain")} 睇下上面提示再調整。</p>`;addReview(`${subjName(s)}遊戲・${g.name}`);}};
  }
}
// ---- 其他頁面 ----
function viewReview(){
  const today=new Date().toISOString().slice(0,10);
  const list=S.review.slice().sort((a,b)=>a.date.localeCompare(b.date));
  return `<h1>↻ ${t("review")}</h1><p class="muted">錯題同默書錯字會喺 1／3／7 日後提醒重溫。呢個唔係「弱項」標籤，係幫記憶嘅節奏。</p>
  ${list.length?`<div class="card"><table><tr><th>內容</th><th>重溫日期</th><th>階段</th><th></th></tr>
  ${list.map((r,i)=>`<tr><td>${esc(r.label)}</td><td>${r.date}${r.date<=today?"（今日或之前）":""}</td><td>${r.stage} 日</td>
  <td><button data-review-done="${i}">✓ 完成</button></td></tr>`).join("")}</table></div>`:`<div class="card empty"><p>🌿 ${t("emptyReview")}</p><div class="row"><button class="primary" data-go="#/games">🎲 ${t("games")}</button><button data-go="#/subjects">▦ ${t("subjects")}</button><button data-go="#/calm">🌿 ${t("calm")}</button></div></div>`}`;
}
function viewCalm(){
  return `<div class="card calm"><h1>🌿 ${t("calm")}</h1><p>${t("previewNext")}：跟住圓圈慢慢呼吸，幾時停都可以，之後返去學習或者休息。</p>
  <div class="breath" aria-hidden="true"></div><p><b>${t("breathe")}</b>：吸氣 4 秒…停 2 秒…呼氣 6 秒，重複幾次。</p>
  <div class="row" style="justify-content:center"><button id="calmTimer">⏱ 休息 1 分鐘</button><span id="calmMsg"></span>
  <button class="primary" data-go="#/home">返${t("home")}</button></div></div>`;
}
function senToggles(){
  const extra=[["slowRead","slowRead"],["soundOff","soundOff"],["restReminder","restReminder"],["previewNext","previewNext"],["easyFont","easyfont"]];
  const rows=SEN.map(([k])=>`<div class="switch-row"><input type="checkbox" id="sen-${k}" data-sen="${k}" ${S.settings[k]?"checked":""}>
    <label for="sen-${k}">我需要：${t(SEN_LABEL[k])}</label></div>`).join("");
  const rows2=extra.map(([k,lk])=>`<div class="switch-row"><input type="checkbox" id="sen-${k}" data-sen="${k}" ${S.settings[k]?"checked":""}>
    <label for="sen-${k}">我需要：${lk==="easyfont"?"易讀字體":t(lk)}</label></div>`).join("");
  return rows+rows2;
}
function viewSupport(){
  return `<h1>♥ ${t("support")}</h1><p class="muted">按你需要揀，可以多選，唔使解釋原因。選擇只存呢部裝置，隨時改。開關即時生效。</p>
  <div class="card"><h2>讀寫支援</h2>${senToggles()}</div>
  <div class="card"><h2>專注與低刺激</h2><p>專注模式會收起首頁干擾、一屏一件事；減少動畫、柔和配色、預告下一步、固定導航唔亂跳；音效預設細聲，可全關；休息提醒可關、唔懲罰。</p>
  <div class="row"><button data-go="#/calm">🌿 ${t("calm")}</button><button data-go="#/home">${t("todaySteps")}</button></div></div>
  ${soundCheckHTML()}`;
}
function viewSettings(){
  return `<h1>⚙ ${t("settings")}</h1>
  <div class="card"><h2>語言 Language</h2><div class="row">${[["zh-Hant","繁體中文"],["zh-Hans","简体中文"],["en","English"]].map(([v,n])=>`<button data-lang="${v}" aria-pressed="${S.lang===v}">${n}</button>`).join("")}</div>
  <p class="small muted">${t("contentNote")}</p>
  <h2>模式</h2><div class="row"><button data-mode="general" aria-pressed="${S.mode==="general"}">${t("general")}（大字大掣少步驟）</button>
  <button data-mode="advanced" aria-pressed="${S.mode==="advanced"}">${t("advanced")}（功能齊全）</button></div>
  <h2>${t("fontSize")}</h2><div class="row"><button data-font="normal">標準</button><button data-font="big">${t("bigText")}</button></div></div>
  <div class="card"><h2>♥ ${t("support")}</h2>${senToggles()}</div>
  ${soundCheckHTML()}
  ${profilesHTML()}
  ${offlineHTML()}
  <div class="card"><h2>♿ ${t("a11y")}</h2><p>WCAG 2.2 AA 審核摘要：科目色對比全部 ≥4.5:1、主要按鈕 ≥56px、焦點可見、鍵盤可達、跳至內容連結、減少動畫、四闊度實測唔溢出。詳見倉庫 docs/accessibility-audit-v1.2.md。真機螢幕閱讀器未驗，唔聲稱完美。</p></div>
  <div class="card"><h2>備份</h2><p class="small muted">資料只存裝置。匯出剔除 AI Key。</p>
  <div class="row"><button data-go="#/backupqr">📱 ${t("backupQr")}</button><button id="expBtn">${t("export")}</button><label class="btn">${t("import")}<input type="file" id="impFile" accept=".json" hidden></label></div>
  <p class="small muted">${t("version")} 1.7.0 · ${t("noAds")} · ${t("offline")}</p></div>`;
}
function viewParent(){
  const doneCount=Object.values(S.done).filter(Boolean).length;
  const gamesPlayed=Object.keys(S.gameDone).length;
  const supportOn=Object.entries(S.settings).filter(([,v])=>v).map(([k])=>k);
  const need=[...new Set(S.review.map(r=>r.label))].slice(0,8);
  return `<h1>▤ ${t("parent")}</h1><p class="muted">${t("parentNote")}</p>
  <div class="card"><h2>${t("completed")}</h2><table>
  <tr><td>成就星（只升不跌）</td><td>${S.stars}</td></tr>
  <tr><td>學習重點已剔</td><td>${doneCount} 項</td></tr>
  <tr><td>完成工作紙</td><td>${S.sheetDone} 份</td></tr>
  <tr><td>玩過小遊戲</td><td>${gamesPlayed} / 17 科</td></tr>
  <tr><td>收藏筆記</td><td>${S.favs.length} 篇</td></tr></table>
  <h2>${t("needPractice")}</h2>${need.length?`<ul>${need.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>`:"<p>暫時未有，繼續保持。</p>"}
  <h2>${t("usedSupport")}</h2><p>${supportOn.length?supportOn.map(esc).join("、"):"未開啟特別設定"}</p>
  <h2>${t("weekly")}</h2><pre id="weeklyText" style="white-space:pre-wrap">${esc(jqWeeklyReport(S.activity||[],todayISO(),need))}</pre><div class="row no-print"><button id="weeklyCopy">${t("copy")}${t("weekly")}</button></div>
  <div class="row no-print"><button class="primary" onclick="window.print()">🖨 ${t("print")}</button>
  <button id="expBtn2">${t("export")}（剔除 Key）</button></div></div>`;
}
function viewAI(){
  const slots=[0,1,2,3,4].map(i=>{const k=S.apiKeys[i]||{};
    return `<div class="card"><h3>槽 ${i+1}</h3>
    <label>供應商<select id="aiProv-${i}">
    ${[["ollama","Ollama（本地，私隱優先）"],["lmstudio","LM Studio（本地，私隱優先）"],["openai","OpenAI 相容 API"],["gemini","Google Gemini"],["custom","自訂 OpenAI 相容端點"]].map(([v,n])=>`<option value="${v}" ${k.provider===v?"selected":""}>${n}</option>`).join("")}</select></label>
    <label>端點 URL<input id="aiUrl-${i}" value="${esc(k.url||"")}" placeholder="本地例：http://localhost:11434"></label>
    <label>模型<input id="aiModel-${i}" value="${esc(k.model||"")}" placeholder="例：llama3.1"></label>
    <label>API Key（本地可留空）<input id="aiKey-${i}" type="password" value="${esc(k.key||"")}" autocomplete="off"></label></div>`;}).join("");
  return `<h1>✦ ${t("ai")}</h1><p class="muted">${t("keyNote")}</p>
  <div class="card"><h2>${t("writing")}</h2>
  <label>作文／開放題答案<textarea id="aiText" rows="7" placeholder="貼上答案（唔好寫姓名學校）"></textarea></label>
  <label>${t("keywords")}<input id="aiKw" placeholder="例：環保,回收,責任"></label>
  <label>${t("rubric")}<select id="aiRubric">${Object.entries(JQ_RUBRICS).map(([k,r])=>`<option value="${k}">${esc(r.name)}：${esc(r.criteria.join("；"))}</option>`).join("")}</select></label>
  <p class="small muted">準則只幫俾具體建議，唔俾分數、唔扮學校評分。真 Key 連線未驗證，失敗會降級本機檢查。</p>
  <div class="row"><button class="primary" id="localCheckBtn">${t("localCheck")}</button>
  <button id="aiPreviewBtn">${t("previewSend")}</button></div>
  <div id="aiResult"></div></div>
  <h2>${t("byok")}</h2><p class="small muted">申請先揀免費唔綁卡；本地 Ollama／LM Studio 完全本機唔上傳（要自己電腦運行模型，硬件同模型大小按官方說明）。真 Key 未驗證前唔會扮成功。</p>
  ${slots}<div class="row"><button class="primary" id="aiSave">${t("save")} Key 設定（只存裝置）</button></div>`;
}
function bindCommon(){
  bindHome(); bindSound(document);
  $$("[data-grade]").forEach(b=>b.onclick=()=>{S.grade=+b.dataset.grade;save();render();});
  $$("[data-sen]").forEach(c=>c.onchange=()=>{S.settings[c.dataset.sen]=c.checked;save();applySettings();toast("設定已生效："+c.dataset.sen);});
  $$("[data-lang]").forEach(b=>b.onclick=()=>{S.lang=b.dataset.lang;save();applySettings();render();});
  $$("[data-mode]").forEach(b=>b.onclick=()=>{S.mode=b.dataset.mode;save();applySettings();render();});
  $$("[data-font]").forEach(b=>b.onclick=()=>{S.settings.bigText=b.dataset.font==="big";save();applySettings();render();});
  const exp=()=>{const blob=new Blob([JSON.stringify(jqStripKeys(S),null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="juniorquest-backup.json";a.click();};
  const wc=$("#weeklyCopy"); if(wc)wc.onclick=()=>{const txt=$("#weeklyText").textContent; if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast("已複製週報。")); else toast("請長按選取週報文字複製。");};
  const e1=$("#expBtn"); if(e1)e1.onclick=exp; const e2=$("#expBtn2"); if(e2)e2.onclick=exp;
  bindProfilesOffline();
  const imp=$("#impFile"); if(imp)imp.onchange=()=>{const f=imp.files[0];if(!f)return;f.text().then(txt=>{
    try{const data=jqStripKeys(JSON.parse(txt));const keys=S.apiKeys;S=Object.assign(S,data);S.apiKeys=keys;save();applySettings();render();toast("匯入完成（Key 保留本機原有）。");}
    catch(e){toast("匯入失敗：檔案格式唔啱。");}});};
}
function bindSubject(s,tab){
  bindCommon();
  if(tab==="notes"){
    const inp=$("#noteSearch"); inp.oninput=()=>{const q=inp.value.trim();
      $$("#noteList .note").forEach(n=>n.style.display=!q||n.dataset.search.includes(q)?"":"none");};
    $$("[data-read]").forEach(b=>b.onclick=()=>speak(b.dataset.read,s.id==="eng"?"en-US":s.id==="pth"?"zh-TW":"zh-HK"));
    $$("[data-stop]").forEach(b=>b.onclick=stopSpeak);
    $$("[data-feedback]").forEach(b=>b.onclick=()=>{sessionStorage.setItem("jq_fb",JSON.stringify({subject:s.id,note:b.dataset.feedback}));nav("#/feedback");});
    $$("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;
      S.favs=S.favs.includes(id)?S.favs.filter(x=>x!==id):[...S.favs,id];save();b.setAttribute("aria-pressed",S.favs.includes(id));});
  }
  if(tab==="checklist")$$("[data-check]").forEach(c=>c.onchange=()=>{S.done[c.dataset.check]=c.checked;save();render();});
  if(tab==="worksheet"){
    const one=$("#wsOne"); if(one)one.onchange=()=>{S.oneByOne=one.checked;save();sheetIdx=0;if(sheet)renderSheet(s,false);};
    const pl=$("#wsPrintLarge"); if(pl)pl.onchange=()=>{S.printLarge=pl.checked;save();applySettings();};
    $("#wsGen").onclick=async()=>{toast("載入題庫中…");try{const qs=await loadQuestions(s.id);
      sheet=jqMakeWorksheet(qs,s.id,+$("#wsGrade").value,+$("#wsCount").value,+$("#wsDiff").value);
      sheetAns={};sheetIdx=0;renderSheet(s,false);toast(`已生成 ${sheet.length} 題（混合題型），慢慢做。`);}catch(e){toast("題庫載入唔到，請檢查網絡再試。");}};
    $("#wsPrint").onclick=()=>{if(!sheet){toast("先生成工作紙。");return;}const keep=S.oneByOne;S.oneByOne=false;renderSheet(s,false);window.print();S.oneByOne=keep;renderSheet(s,false);};
    $("#wsAnsPrint").onclick=()=>{if(!sheet){toast("先生成工作紙。");return;}renderSheet(s,true);window.print();};
  }
  if(tab==="dictation"){
    $$("[data-dictset]").forEach(b=>b.onclick=()=>{$("#dictText").value=b.dataset.dictset;toast("已載入詞庫，撳開始默書。");$("#dictText").focus();});
    $("#dictUseVocab").onclick=()=>{$("#dictText").value=s.grades[S.grade-1].flatMap(tp=>tp.vocab).join("，");};
    $("#dictStart").onclick=()=>{dictWords=jqSplitDictation($("#dictText").value);
      if(!dictWords.length){toast("先貼上默書範圍，或用本課詞彙。");return;} dictIdx=0;renderDict(s);};
    $$("[data-bank]").forEach(b=>b.onclick=()=>{$("#scaffoldText").value+=b.dataset.bank;});
    $("#voiceBtn").onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
      if(!SR){$("#voiceMsg").textContent=t("voiceUnsupported");return;}
      const r=new SR();r.lang="zh-HK";r.onresult=e=>{$("#scaffoldText").value+=e.results[0][0].transcript;};
      r.onerror=()=>{$("#voiceMsg").textContent=t("voiceUnsupported");};r.start();$("#voiceMsg").textContent="聆聽中…";};
  }
  if(tab==="interactive"){ /* 遊戲入口喺 header 同下面 */ }
}
function bindAI(){
  bindCommon();
  try{const pre=sessionStorage.getItem("jq_ai_text");const rub=sessionStorage.getItem("jq_ai_rubric");
    if(pre){$("#aiText").value=pre;sessionStorage.removeItem("jq_ai_text");}
    if(rub&&$("#aiRubric")){$("#aiRubric").value=rub;sessionStorage.removeItem("jq_ai_rubric");}
  }catch(e){}
  $("#localCheckBtn").onclick=()=>{const kw=$("#aiKw").value.split(/[,，]/).map(x=>x.trim()).filter(Boolean);
    const r=jqLocalWritingCheck($("#aiText").value,kw);
    $("#aiResult").innerHTML=`<p class="feedback">${t("localCheck")}：${t("chars")} ${r.chars} · ${t("paras")} ${r.paras} · ${t("sentences")} ${r.sentences} · 關鍵詞覆蓋 ${r.keywordHits.length}/${r.keywordTotal}${r.keywordHits.length?"（"+r.keywordHits.map(esc).join("、")+"）":""}。<br>結構提示：${r.paras>=3?"有分段，幾好。":"試下分開頭、中間、結尾三段。"} ${t("scoreNote")}</p>`;};
  $("#aiSave").onclick=()=>{S.apiKeys=[0,1,2,3,4].map(i=>({provider:$("#aiProv-"+i).value,url:$("#aiUrl-"+i).value.trim(),model:$("#aiModel-"+i).value.trim(),key:$("#aiKey-"+i).value.trim()}));
    save();toast("已儲存（只存裝置）。");};
  $("#aiPreviewBtn").onclick=()=>{
    const text=$("#aiText").value;
    if(jqDetectPersonal(text)){$("#aiResult").innerHTML=`<p class="feedback">⚠ ${t("personalWarn")}</p>`;return;}
    const slot=S.apiKeys.find(k=>k&&(k.url||k.key));
    $("#aiResult").innerHTML=`<div class="card"><h3>${t("previewSend")}</h3>
    <p class="small">將傳送以下內容去：${slot?esc(slot.provider)+" "+esc(slot.url||"(預設端點)"):"（未設定 Key，將用本機檢查）"}</p>
    <pre style="white-space:pre-wrap">${esc(text.slice(0,2000))}</pre>
    <div class="row"><button class="primary" id="aiSendBtn">確認傳送</button><button onclick="document.querySelector('#aiResult').innerHTML=''">取消</button></div></div>`;
    $("#aiSendBtn").onclick=async()=>{
      if(!slot){$("#localCheckBtn").click();$("#aiResult").innerHTML+=`<p class="feedback">${t("aiFail")}</p>`;return;}
      try{
        const base=(slot.url||"").replace(/\/$/,"");
        const url=slot.provider==="ollama"?base+"/api/generate":base+"/v1/chat/completions";
        const ctrl=new AbortController();setTimeout(()=>ctrl.abort(),15000);
        const res=await fetch(url,{method:"POST",signal:ctrl.signal,headers:{"Content-Type":"application/json",...(slot.key?{Authorization:"Bearer "+slot.key}:{})},
          body:JSON.stringify(slot.provider==="ollama"?{model:slot.model||"llama3.1",prompt:jqRubricPrompt(($("#aiRubric")||{}).value,text),stream:false}
            :{model:slot.model||"gpt-4o-mini",messages:[{role:"user",content:"請用繁體中文俾溫和改進建議，唔好俾分數：\n"+text}]})});
        if(!res.ok)throw new Error(res.status);
        const data=await res.json();
        const out=data.response||data.choices?.[0]?.message?.content||JSON.stringify(data).slice(0,1000);
        $("#aiResult").innerHTML=`<p class="feedback">AI 回覆（只作參考，唔係學校分數）：<br>${esc(out)}</p>`;
      }catch(e){$("#localCheckBtn").click();$("#aiResult").innerHTML+=`<p class="feedback">${t("aiFail")}</p>`;}
    };
  };
}
function render(){
  applySettings();
  const hash=location.hash||"#/home"; const parts=hash.replace("#/","").split("/");
  try{if(parts[0]&&parts[0]!=="v16"&&parts[0]!=="home"){S.recent16=[parts[0],...((S.recent16||[]).filter(x=>x!==parts[0]))].slice(0,6);}}catch(e){}
  const app=$("#app"); let html="";
  if(parts[0]==="subject"&&subj(parts[1])){
    const s=subj(parts[1]),tab=parts[2]||"notes";
    if(tab==="notes")html=viewNotes(s);
    else if(tab==="checklist")html=viewChecklist(s);
    else if(tab==="worksheet")html=viewWorksheet(s);
    else if(tab==="resources")html=viewResources(s);
    else if(tab==="dictation")html=viewDictation(s);
    else if(tab==="interactive")html=subjectHeader(s,"interactive")+`<div class="card"><h2>🎲 ${esc(s.game.name)}</h2><p>${esc(s.game.how)}</p><button class="primary" data-go="#/play/${s.id}">▶ ${t("play")}</button></div><div class="card"><h2>🎲 ${esc(s.game2?s.game2.name:"")}（${t("game2")}）</h2><p>${esc(s.game2?s.game2.how:"")}</p><p class="small muted">難度 S1–S3 分層 · ${t("timerOff")}</p><button class="primary" data-go="#/play2/${s.id}">▶ ${t("play")}</button></div>`;
    app.innerHTML=html; bindSubject(s,tab);
  } else if(parts[0]==="games"){ app.innerHTML=viewGames(); bindCommon();
    $$("[data-gtype]").forEach(b=>b.onclick=()=>{gameFilter.type=b.dataset.gtype;render();});
  } else if(parts[0]==="play"&&subj(parts[1])){ const s=subj(parts[1]); app.innerHTML=viewPlay(s); bindPlay(s); }
  else if(parts[0]==="review"){ app.innerHTML=viewReview(); bindCommon();
    $$("[data-review-done]").forEach(b=>b.onclick=()=>{S.review.splice(+b.dataset.reviewDone,1);addStars(1);save();render();}); }
  else if(parts[0]==="calm"){ app.innerHTML=viewCalm(); bindCommon();
    const cb=$("#calmTimer"); if(cb)cb.onclick=()=>{let n=60;const cm=$("#calmMsg");if(cm)cm.textContent="休息中…"+n+" 秒";
      const iv=setInterval(()=>{const m=$("#calmMsg");if(!m){clearInterval(iv);return;}n--;
        if(n<=0){clearInterval(iv);m.textContent="休息完，慢慢返嚟。";}else m.textContent="休息中…"+n+" 秒";},1000);}; }
  else if(parts[0]==="subjects"){ app.innerHTML=viewSubjects(); bindCommon(); }
  else if(parts[0]==="me"){ app.innerHTML=viewMe(); bindCommon(); }
  else if(parts[0]==="support"){ app.innerHTML=viewSupport(); bindCommon(); }
  else if(parts[0]==="settings"){ app.innerHTML=viewSettings(); bindCommon(); }
  else if(parts[0]==="parent"){ app.innerHTML=viewParent(); bindCommon(); }
  else if(parts[0]==="ai"){ app.innerHTML=viewAI(); bindAI(); }
  else if(parts[0]==="planner"){ app.innerHTML=viewPlanner(); bindPlanner(); }
  else if(parts[0]==="flashcards"){ app.innerHTML=viewFlashcards(); bindFlashcards(); }
  else if(parts[0]==="search"){ app.innerHTML=viewSearch(); bindSearch(); }
  else if(parts[0]==="teacher"){ app.innerHTML=viewTeacher(); bindTeacher(); }
  else if(parts[0]==="play2"&&subj(parts[1])){ const s=subj(parts[1]); app.innerHTML=viewPlay2(s); bindPlay2(s); }
  else if(parts[0]==="mastery"){ app.innerHTML=viewMastery(); bindCommon(); }
  else if(parts[0]==="mock"&&subj(parts[1])){ const s=subj(parts[1]); app.innerHTML=viewMock(s); bindMock(s); }
  else if(parts[0]==="transition"){ app.innerHTML=viewTransition(); bindTransition(); }
  else if(parts[0]==="guide"){ app.innerHTML=viewGuide(); bindCommon(); }
  else if(parts[0]==="feedback"){ app.innerHTML=viewFeedback(); bindFeedback(); }
  else if(parts[0]==="deep"){ app.innerHTML=viewDeep(); bindCommon(); }
  else if(parts[0]==="reading"&&parts[1]){ const p=JQ_READING.find(x=>x.id===parts[1]); if(p){app.innerHTML=viewReadingOne(p);bindReadingOne(p);} else {app.innerHTML=viewReading();bindCommon();} }
  else if(parts[0]==="reading"){ app.innerHTML=viewReading(); bindCommon(); }
  else if(parts[0]==="mathsteps"&&parts[1]){ const m=JQ_MATHSTEPS.find(x=>x.id===parts[1]); if(m){app.innerHTML=viewMathOne(m);bindMathOne(m);} else {app.innerHTML=viewMathSteps();bindCommon();} }
  else if(parts[0]==="mathsteps"){ app.innerHTML=viewMathSteps(); bindCommon(); }
  else if(parts[0]==="lab"&&parts[1]){ const l=JQ_LABS.find(x=>x.id===parts[1]); if(l){app.innerHTML=viewLabOne(l);bindLabOne(l);} else {app.innerHTML=viewLab();bindCommon();} }
  else if(parts[0]==="lab"){ app.innerHTML=viewLab(); bindCommon(); }
  else if(parts[0]==="geomap"){ app.innerHTML=viewGeoMap(); bindGeoMap(); }
  else if(parts[0]==="historycards"){ app.innerHTML=viewHistoryCards(); bindHistoryCards(); }
  else if(parts[0]==="codelab"&&parts[1]){ const c=JQ_CODE.find(x=>x.id===parts[1]); if(c){app.innerHTML=viewCodeOne(c);bindCodeOne(c);} else {app.innerHTML=viewCodeLab();bindCommon();} }
  else if(parts[0]==="codelab"){ app.innerHTML=viewCodeLab(); bindCommon(); }
  else if(parts[0]==="shadow"){ app.innerHTML=viewShadow(); bindShadow(); }
  else if(parts[0]==="badges"){ app.innerHTML=viewBadges(); bindCommon(); }
  else if(parts[0]==="coop"){ app.innerHTML=viewCoop(); bindCoop(); }
  else if(parts[0]==="printpack"){ app.innerHTML=viewPrintPack(); bindPrintPack(); }
  else if(parts[0]==="backupqr"){ app.innerHTML=viewBackupQr(); bindBackupQr(); }
  else if(parts[0]==="writing"){ app.innerHTML=viewWriting(); bindWriting(); }
  else if(parts[0]==="projects"){ app.innerHTML=viewProjects(); bindProjects(); }
  else if(parts[0]==="wrongbook"){ app.innerHTML=viewWrongBook(); bindWrongBook(); }
  else if(parts[0]==="classroom"){ app.innerHTML=viewClassroom(); bindClassroom(); }
  else if(parts[0]==="parentcards"){ app.innerHTML=viewParentCards(); bindCommon(); }
  else if(parts[0]==="v16"){ app.innerHTML=v16Hub(); bindCommon(); }
  else if(parts[0]==="matrix"){ app.innerHTML=viewMatrix(); bindCommon(); }
  else if(parts[0]==="mindmap"){ app.innerHTML=viewMindmap(); bindMindmap(); }
  else if(parts[0]==="formulas"){ app.innerHTML=viewFormulas(); bindFormulas(); }
  else if(parts[0]==="models"){ app.innerHTML=viewModels(); bindModels(); }
  else if(parts[0]==="listening16"){ app.innerHTML=viewListening(); bindListening(); }
  else if(parts[0]==="chartmap"){ app.innerHTML=viewChartMap(); bindChartMap(); }
  else if(parts[0]==="examtips"){ app.innerHTML=viewExamTips(); bindCommon(); }
  else if(parts[0]==="projecttpl"){ app.innerHTML=viewProjectTpl(); bindCommon(); }
  else if(parts[0]==="wrongpath"){ app.innerHTML=viewWrongPath(); bindCommon(); }
  else if(parts[0]==="readhl"){ app.innerHTML=viewReadHl(); bindReadHl(); }
  else if(parts[0]==="daily16"){ app.innerHTML=viewDaily16(); bindDaily16(); }
  else if(parts[0]==="strandbadges"){ app.innerHTML=viewStrandBadges(); bindCommon(); }
  else if(parts[0]==="offlinestatus"){ app.innerHTML=viewOfflineStatus(); bindCommon(); }
  else if(parts[0]==="parentgrade"){ app.innerHTML=viewParentGrade(); bindCommon(); }
  else if(parts[0]==="p6s1"){ app.innerHTML=viewP6S1(); bindP6S1(); }
  else if(parts[0]==="aistudy"){ app.innerHTML=viewAiStudy(); bindAiStudy(); }
  else if(parts[0]==="dictpack"){ app.innerHTML=viewDictPack(); bindDictPack(); }
  else if(parts[0]==="strokes"){ app.innerHTML=viewStrokes(); bindStrokes(); }
  else if(parts[0]==="teachpack"){ app.innerHTML=viewTeachPack(); bindTeachPack(); }
  else if(parts[0]==="printstrand"){ app.innerHTML=viewPrintStrand(); bindPrintStrand(); }
  else if(parts[0]==="s3choice"){ app.innerHTML=viewS3Choice(); bindS3Choice(); }
  else if(parts[0]==="projects2"){ app.innerHTML=viewProjects2(); bindProjects2(); }
  else if(parts[0]==="coop2"){ app.innerHTML=viewCoop2(); bindCoop2(); }
  else if(parts[0]==="feedback2"){ app.innerHTML=viewFeedback2(); bindFeedback2(); }
  else { app.innerHTML=viewHome(); bindCommon(); }
  document.title=t("app")+" JuniorQuest HK";
  $$("footer.bottom button").forEach(b=>{const on=b.dataset.nav===parts[0]||(b.dataset.nav==="subjects"&&parts[0]==="subject")||(b.dataset.nav==="me"&&["settings","support","parent"].includes(parts[0]));
    b.classList.toggle("active",on); if(on)b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current");});
  if(S.settings.restReminder&&!sessionStorage.getItem("jq_rest_shown")){sessionStorage.setItem("jq_rest_shown","1");
    setTimeout(()=>toast("溫和提醒：學一陣記得休息飲水，唔會扣分。"),60000);}
}
if("serviceWorker" in navigator&&location.protocol.startsWith("http")){navigator.serviceWorker.register("sw.js").catch(()=>{});}
// 測試/分享參數：?sen=bigText,contrast,reduceMotion&lang=en
try{const qp=new URLSearchParams(location.search);
 if(qp.get("sen"))qp.get("sen").split(",").forEach(k=>S.settings[k]=true);
 if(qp.get("lang"))S.lang=qp.get("lang");}catch(e){}
render();
// E2E 自檢（?selftest=1）：結果寫入 DOM 俾無頭瀏覽器讀
if(location.search.includes("selftest")){
  const out=[];const ok=(n,c)=>out.push((c?"PASS ":"FAIL ")+n);
  ok("subjects17",JQ_DATA.subjects.length===17);
  ok("notes153",JQ_DATA.subjects.every(s=>s.grades.length===3&&s.grades.every(g=>g.length===3)));
  ok("lazyQuestions",!JQ_DATA.questions||JQ_DATA.questions.length===0);
  ok("games17",JQ_DATA.subjects.every(s=>s.game&&s.game.name));
  ok("overflow",document.documentElement.scrollWidth<=window.innerWidth+1);
  ok("i18nKeys",Object.keys(JQ_I18N["zh-Hant"]).length===Object.keys(JQ_I18N.en).length);
  ok("resources44",JQ_DATA.resources.length>=40);
  ok("summaries153",JQ_DATA.subjects.every(s=>s.grades.flat().every(n=>n.summary&&n.summary["zh-Hans"]&&n.summary.en)));
  ok("games34",JQ_DATA.subjects.every(s=>s.game2&&s.game2.name));
  ok("teacherCode",!!jqParseTeacherCode(jqTeacherCode(2,1,10,5)));
  ok("qrLocal",!!(window.JQQRCode&&window.JQQRCode.makeQr("JQ-TEST").getModuleCount()>=21));
  ok("search",jqSearchAll(JQ_DATA,"比喻").length>=1);
  ok("planner",jqPlanDays("2026-12-28","2026-12-21",["math"],"ok")[0].steps.length===3);
  ok("bottomNav5",document.querySelectorAll("footer.bottom button").length===5);
  ok("i18nV13",!!(JQ_I18N["zh-Hant"].subjects&&JQ_I18N.en.me&&JQ_I18N["zh-Hans"].oneByOne));
  ok("reading6",JQ_READING.length===6&&JQ_READING.every(p=>p.paras.length===3&&p.qs.length===3));
  ok("mathSteps6",JQ_MATHSTEPS.length===6);
  ok("labs3",JQ_LABS.length===3);
  ok("badges15",jqBadges(S).length===15);
  ok("codeRun",jqCodeRun(["forward","right","forward"]).x===1);
  ok("romanSearch",jqSearchSmart(JQ_DATA,"beiyu").length>=1&&jqSearchSmart(JQ_DATA,"equation").length>=1);
  ok("backupQr",!!jqParseBackupQr(jqBackupQrText(S).text));
  ok("resourcesV15",JQ_DATA.resources.length>=56);
  ok("notesDeep153",JQ_DATA.subjects.every(s=>s.grades.flat().every(n=>n.deepExample&&n.curriculum&&n.selfCheck)));
  ok("glossary17",Object.keys(JQ_GLOSSARY).length===17&&Object.values(JQ_GLOSSARY).every(v=>v.length===6));
  ok("splitSentences",jqSplitSentences("第一句。第二句！"+("字".repeat(90))+"。").length>=3);
  ok("writingCheck",jqWritingCheck("我認為好。首先。其次。總括而言。","chi",[]).connectorsUsed.length>=3);
  ok("projects3",JQ_PROJECTS.length===3&&JQ_PROJECTS.every(p=>p.steps.length===4));
  const d=document.createElement("div");d.id="selftest";d.textContent=out.join(" | ")+" | width="+window.innerWidth+" scrollW="+document.documentElement.scrollWidth;
  document.body.appendChild(d);
}


// ---- v1.1 功能 ----
function todayISO(){ return new Date().toISOString().slice(0,10); }
function logActivity(type,label){ S.activity=S.activity||[]; S.activity.push({d:todayISO(),type,label:label||""}); if(S.activity.length>300)S.activity=S.activity.slice(-300); save(); }
function viewPlanner(){
  const p=S.planner||{date:"",subjects:[]};
  const days=p.date?jqPlanDays(p.date,todayISO(),p.subjects,S.mood):[];
  return `<h1>🗓 ${t("planner")}</h1><p class="muted">揀考試日期同科目，自動排每日 3 小步。唔用倒數催迫，日子只幫你分工；跟心情調題量（而家建議 ${moodCount()} 題）。只存裝置。</p>
  <div class="card"><label>${t("examDate")}<input type="date" id="planDate" value="${esc(p.date||"")}"></label>
  <h2>${t("subjects")}</h2><div class="grid">${JQ_DATA.subjects.map(s=>`<label class="switch-row"><input type="checkbox" data-plan-sub="${s.id}" ${p.subjects.includes(s.id)?"checked":""}> <span style="border-left:8px solid ${s.color};padding-left:.4rem">${esc(s.icon)} ${esc(subjName(s))}</span></label>`).join("")}</div>
  <div class="row"><button class="primary" id="planMake">${t("makePlan")}</button><button data-go="#/calm">${t("rest")}</button></div></div>
  ${days.length?`<div class="card"><h2>每日 3 小步（顯示頭 ${days.length} 日）</h2>${days.map(d=>`<h3>${d.date}</h3><ol>${d.steps.map(st=>{const s=subj(st.subject);const hash=st.kind==="notes"?`#/subject/${s.id}/notes`:st.kind==="worksheet"?`#/subject/${s.id}/worksheet`:`#/play/${s.id}`;const label=st.kind==="notes"?"睇一篇筆記":st.kind==="worksheet"?`做工作紙 ${st.count} 題`:"玩一個小遊戲";return `<li><button data-go="${hash}">${esc(s.icon)} ${esc(subjName(s))}：${label}</button></li>`;}).join("")}</ol>`).join("")}</div>`:`<div class="card"><p>未排計劃。揀日期同至少一科，再撳「${t("makePlan")}」。</p></div>`}`;
}
function bindPlanner(){ bindCommon();
  $("#planMake").onclick=()=>{ const subs=$$("[data-plan-sub]").filter(c=>c.checked).map(c=>c.dataset.planSub);
    if(!$("#planDate").value||!subs.length){toast("請揀考試日期同至少一科。");return;}
    S.planner={date:$("#planDate").value,subjects:subs}; save(); render(); toast("計劃排好，慢慢嚟。"); };
}
function allCards(){
  const cards=[];
  JQ_DATA.subjects.forEach(s=>s.grades.forEach((notes,gi)=>notes.forEach(n=>{
    cards.push({id:n.id,subject:s.id,grade:gi+1,front:`${subjName(s)} S${gi+1}・${n.title}：重點係乜？`,back:n.points.join("；"),hash:`#/subject/${s.id}/notes`});
  })));
  return cards;
}
function viewFlashcards(){
  const today=todayISO(); S.cards=S.cards||{};
  const due=allCards().filter(c=>{const st=S.cards[c.id];return !st||st.due<=today;});
  const reviewDue=(S.review||[]).filter(r=>r.date<=today);
  if(!due.length)return `<h1>🃏 ${t("flashcards")}</h1><div class="card"><p>今日閃卡做完啦，做得好！錯題重溫箱今日有 ${reviewDue.length} 項。</p><div class="row"><button class="primary" data-go="#/review">${t("review")}</button><button data-go="#/calm">${t("rest")}</button></div></div>`;
  const c=due[cardIdx%due.length];
  return `<h1>🃏 ${t("flashcards")}</h1><p class="muted">${t("dueToday")}：${due.length} 張閃卡 · 錯題／默書重溫箱今日 ${reviewDue.length} 項（統一喺重溫清單）。1／3／7 日間隔，唔扣星唔排名。</p>
  <div class="card game-area"><p class="small muted">${cardIdx%due.length+1} / ${due.length}</p><h2>${esc(c.front)}</h2>
  ${cardFlipped?`<p class="feedback">${esc(c.back)}</p><div class="row"><button class="primary" id="cardKnow">✓ ${t("know")}</button><button id="cardAgain">↻ ${t("notYet")}</button><button data-go="${c.hash}">睇返筆記</button></div>`
  :`<div class="row"><button class="primary" id="cardFlip">${t("flip")}</button><button id="cardSkip">${t("skip")}</button><button data-go="#/calm">${t("rest")}</button></div>`}
  <p class="small muted">${t("previewNext")}：反轉 → 揀記得／未記得 → 下一張，隨時休息。</p></div>`;
}
function bindFlashcards(){ bindCommon();
  const due=allCards().filter(c=>{const st=(S.cards||{})[c.id];return !st||st.due<=todayISO();});
  if(!due.length)return; const c=due[cardIdx%due.length];
  const flip=$("#cardFlip"); if(flip)flip.onclick=()=>{cardFlipped=true;render();};
  const skip=$("#cardSkip"); if(skip)skip.onclick=()=>{cardIdx++;cardFlipped=false;render();};
  const know=$("#cardKnow"); if(know)know.onclick=()=>{S.cards[c.id]=jqNextCard(S.cards[c.id],true,todayISO());addStars(1);logActivity("flashcard",c.front);cardIdx++;cardFlipped=false;save();render();};
  const again=$("#cardAgain"); if(again)again.onclick=()=>{S.cards[c.id]=jqNextCard(S.cards[c.id],false,todayISO());addReview(c.front);logActivity("flashcard",c.front);cardIdx++;cardFlipped=false;save();render();};
}
function viewSearch(){
  return `<h1>🔎 ${t("searchAll")}</h1><p class="muted">一個搜尋框搵筆記、學習重點、詞彙、小遊戲同網上資源。${t("searchHint")}</p>
  <div class="card"><label>${t("searchAll")}<input id="globalSearch" type="search" placeholder="例：比喻、beiyu、bi yu、equation、方程"></label><div id="searchResults"><p class="small muted">打關鍵字即刻顯示結果。</p></div></div>`;
}
function bindSearch(){ bindCommon(); const inp=$("#globalSearch");
  const typeName={note:"📒 筆記／重點",vocab:"🔤 詞彙",game:"🎲 小遊戲",resource:"🌐 資源"};
  inp.oninput=()=>{ const r=jqSearchSmart(JQ_DATA,inp.value);
    $("#searchResults").innerHTML=!inp.value.trim()?`<p class="small muted">打關鍵字即刻顯示結果。</p>`
    :r.length?r.map(x=>`<div class="switch-row"><span style="flex:1"><b>${typeName[x.type]}</b> ${esc(subjName(subj(x.subject)))}${x.grade?" S"+x.grade:""}<br><b>${esc(x.title)}</b><br><span class="small muted">${esc(x.snippet)}</span></span><button data-go="${x.hash}">去睇</button></div>`).join("")
    :`<p>搵唔到「${esc(inp.value)}」，試下其他關鍵字，唔緊要。</p>`;
    bindHome(); };
}
function drawQR(text){
  const cv=$("#qrCanvas"); if(!cv||!window.JQQRCode)return;
  try{ const qr=window.JQQRCode.makeQr(text); const n=qr.getModuleCount(),cell=Math.floor(220/n);
    cv.width=cv.height=cell*n; const ctx=cv.getContext("2d"); ctx.fillStyle="#fff";ctx.fillRect(0,0,cv.width,cv.height);ctx.fillStyle="#000";
    for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.isDark(r,c))ctx.fillRect(c*cell,r*cell,cell,cell);
  }catch(e){ cv.outerHTML="<p class='small muted'>QR 生成唔到，請用派卷碼文字。</p>"; }
}
function viewTeacher(){
  return `<h1>🧑‍🏫 ${t("teacher")}</h1><p class="muted">老師揀科、年級、題數生成派卷碼同 QR（本機生成，唔經外部服務）；學生入碼做同一份工作紙。唔使開帳戶、唔收集個人資料。</p>
  <div class="card"><h2>${t("makeCode")}</h2><div class="row">
  <label>${t("subjects")}<select id="tcSub">${JQ_DATA.subjects.map((s,i)=>`<option value="${i}">${esc(subjName(s))}</option>`).join("")}</select></label>
  <label>${t("grade")}<select id="tcGrade"><option value="0">${t("all")}</option><option value="1">S1</option><option value="2">S2</option><option value="3">S3</option></select></label>
  <label>${t("questionCount")}<select id="tcCount"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label></div>
  <div class="row"><button class="primary" id="tcMake">${t("makeCode")}</button></div>
  <div id="tcOut"></div></div>
  <div class="card"><h2>${t("enterCode")}</h2><label>派卷碼<input id="tcEnter" placeholder="JQ-XXXXXXXX-X" autocomplete="off"></label>
  <div class="row"><button class="primary" id="tcGo">開始做呢份工作紙</button></div><div id="tcArea"></div></div>`;
}
function bindTeacher(){ bindCommon();
  $("#tcMake").onclick=()=>{ const seed=Math.floor(Math.random()*1296);
    const code=jqTeacherCode(+$("#tcSub").value,+$("#tcGrade").value,+$("#tcCount").value,seed);
    const link=location.origin+location.pathname+"?code="+encodeURIComponent(code)+"#/teacher";
    $("#tcOut").innerHTML=`<p class="feedback">派卷碼：<b style="font-size:1.4rem">${code}</b></p>
    <canvas id="qrCanvas" width="220" height="220" role="img" aria-label="派卷碼 QR：${code}"></canvas>
    <p class="small muted">學生掃 QR 或入碼，做的係同一份題目（同種子）。連結：${esc(link)}</p>
    <div class="row"><button id="tcCopy">${t("copy")}派卷碼</button><button onclick="window.print()">${t("print")}</button></div>`;
    drawQR(link);
    $("#tcCopy").onclick=()=>{ if(navigator.clipboard)navigator.clipboard.writeText(code).then(()=>toast("已複製派卷碼。")); else toast(code); };
  };
  const go=async()=>{ const p=jqParseTeacherCode($("#tcEnter").value);
    if(!p){$("#tcArea").innerHTML=`<p class="feedback">派卷碼唔正確，請核對再入，唔緊要。</p>`;return;}
    const s=JQ_DATA.subjects[p.subIdx];
    const qs=await loadQuestions(s.id);
    sheet=jqShuffle(qs.filter(q=>q.subject===s.id&&(p.grade===0||q.grade===p.grade)),jqSeededRandom(p.seed+7)).slice(0,p.count);
    sheetAns={}; $("#tcArea").innerHTML=`<div id="wsArea"></div>`; renderSheet(s,false);
    toast("已載入 "+subjName(s)+" 工作紙 "+sheet.length+" 題。"); };
  $("#tcGo").onclick=go;
  const qc=new URLSearchParams(location.search).get("code");
  if(qc){ $("#tcEnter").value=qc; }
}
function viewPlay2(s){
  const grade=S.grade||1;
  if(!window.JQ_QUESTIONS||!JQ_QUESTIONS[s.id])
    return `<div class="card game-area"><h1>🎲 ${esc(s.game2?s.game2.name:"")}</h1><p>載入題庫中…（逐科懶載入，慳流量）</p></div>`;
  if(!game2State||game2State.sub!==s.id||game2State.grade!==grade)
    game2State={sub:s.id,grade,qs:jqGame2Questions(JQ_QUESTIONS[s.id],s.id,grade,grade===1?5:grade===2?6:8,1000+grade),idx:0,correct:0,answered:false};
  const g=game2State, q=g.qs[g.idx];
  const head=`<div class="card game-area" style="border-top:10px solid ${s.color}"><h1>🎲 ${esc(s.game2?s.game2.name:subjName(s)+"挑戰站")}</h1>
  <p><b>${esc(subjName(s))}</b> · 難度 S${grade} · ${t("timerOff")} · 唔扣分唔排名</p>
  <p>${esc(s.game2?s.game2.how:"逐題挑戰，答錯有提示同筆記連結，慢慢嚟。")}</p>
  <div class="row" role="group" aria-label="難度">${[1,2,3].map(n=>`<button data-g2grade="${n}" aria-pressed="${grade===n}">S${n}</button>`).join("")}
  <button data-go="#/games">← ${t("games")}</button><button data-go="#/calm">${t("rest")}</button></div>`;
  if(!q)return head+`<p class="feedback">⭐ ${t("wellDone")} 完成 ${g.correct}/${g.qs.length}，加 ${g.correct} 粒星（只升不跌）。</p>
  <div class="row"><button class="primary" id="g2Replay">${t("replay")}</button><button data-go="#/subject/${s.id}/notes">睇筆記</button></div></div>`;
  return head+`<p class="small muted">第 ${g.idx+1}/${g.qs.length} 題 · [${esc(q.topic)}]</p><h2>${esc(q.q)}</h2>
  ${q.options.map((o,oi)=>`<button class="opt" data-g2opt="${oi}" ${g.answered?"disabled":""}>${"ABCD"[oi]}. ${esc(o)}</button>`).join("")}
  <div class="row"><button id="g2Hint">💡 ${t("hint")}</button><span id="g2HintText" class="small muted"></span>
  <button id="g2Skip">${t("skip")}</button></div><div id="g2Fb" aria-live="polite"></div></div>`;
}
function bindPlay2(s){ bindCommon();
  if(!window.JQ_QUESTIONS||!JQ_QUESTIONS[s.id]){loadQuestions(s.id).then(()=>render()).catch(()=>toast("題庫載入唔到，請檢查網絡。"));return;}
  const g=game2State; if(!g)return;
  $$("[data-g2grade]").forEach(b=>b.onclick=()=>{S.grade=+b.dataset.g2grade;game2State=null;save();render();});
  const rep=$("#g2Replay"); if(rep)rep.onclick=()=>{game2State=null;render();return;};
  const q=g.qs[g.idx]; if(!q)return;
  const hint=$("#g2Hint"); if(hint)hint.onclick=()=>{const el=$("#g2HintText");const lvl=+(el.dataset.lvl||0)+1;el.dataset.lvl=lvl;
    el.textContent=lvl===1?`${t("hint1")}：諗下「${q.topic}」重點。`:lvl===2?`${t("hint2")}：${q.explain}`:`${t("hint3")}：答案係 ${"ABCD"[q.answer]}，${q.explain}`;};
  const skip=$("#g2Skip"); if(skip)skip.onclick=()=>{addReview(`${subjName(s)}・${q.topic}`);g.idx++;render();};
  $$("[data-g2opt]").forEach(b=>b.onclick=()=>{ const ok=+b.dataset.g2opt===q.answer; g.answered=true;
    S.attempts=jqRecordAttempt(S.attempts||{},q,ok); save();
    if(ok){g.correct++;addStars(1);} else addReview(`${subjName(s)}・${q.topic}`);
    $("#g2Fb").innerHTML=`<p class="feedback">${ok?"✓ "+t("wellDone"):"💡 "+t("tryAgain")} ${esc(q.explain)}</p>
    <div class="row"><button class="primary" id="g2Next">${t("next")}</button><button data-go="#/subject/${s.id}/notes">睇返筆記：${esc(q.topic)}</button></div>`;
    $$("[data-g2opt]").forEach(x=>x.disabled=true); bindHome();
    $("#g2Next").onclick=()=>{ g.idx++; g.answered=false;
      if(g.idx>=g.qs.length){ S.game2Done=S.game2Done||{}; S.game2Done[s.id]=true; logActivity("game",s.game2?s.game2.name:s.id); save(); }
      render(); };
  });
}

// ---- v1.2 功能 ----
function diagramHTML(s){
  const cols=s.grades.map((notes,gi)=>({g:gi+1,titles:notes.map(n=>n.title)}));
  const W=720,H=300,cw=220;
  const boxes=cols.map((c,ci)=>c.titles.map((title,ri)=>{
    const x=20+ci*(cw+20),y=70+ri*72;
    const label=title.length>13?title.slice(0,13)+"…":title;
    return `<rect x="${x}" y="${y}" width="${cw}" height="56" rx="12" fill="${s.color}" opacity="${0.92-ri*0.18}"></rect><text x="${x+cw/2}" y="${y+34}" text-anchor="middle" fill="#ffffff" font-size="17" font-weight="700">${esc(label)}</text>`;
  }).join("")).join("");
  const heads=cols.map((c,ci)=>`<text x="${20+ci*(cw+20)+cw/2}" y="42" text-anchor="middle" font-size="20" font-weight="800" fill="currentColor">S${c.g}</text>`).join("");
  const arrows=[0,1].map(ci=>`<text x="${20+ci*(cw+20)+cw+10}" y="160" text-anchor="middle" font-size="24" fill="currentColor">→</text>`).join("");
  const textVer=cols.map(c=>`S${c.g}：${c.titles.join("、")}`).join("；");
  return `<figure class="card diagram"><figcaption><b>🖼 ${t("diagram")} — ${esc(subjName(s))}</b></figcaption>
  <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(subjName(s))}課題圖解：${esc(textVer)}" style="max-width:720px;height:auto;display:block;margin:0 auto">${heads}${boxes}${arrows}</svg>
  <p class="small muted">文字版：${esc(textVer)}。由 S1 基礎逐步去到 S3 深化，唔使一次過學晒。</p>
  <div class="row"><button data-diagram-read="${esc(textVer)}">🔊 ${t("read")}</button></div></figure>`;
}
function viewMastery(){
  const rows=jqMastery(S.attempts||{},JQ_DATA.subjects,S.done);
  return `<h1>🗺 ${t("mastery")}</h1><p class="muted">唔排名、唔同其他學生比較、唔扣星。狀態只分「未開始／練習中／漸穩」，錯因幫你知下一步溫乜。資料只存裝置（目前檔案：${esc(PROFILES.profiles[PROFILES.active].name)}）。</p>
  <div class="grid">${rows.map(r=>{const s=subj(r.subject);return `<div class="card" style="border-top:10px solid ${s.color}">
    <p><span aria-hidden="true">${esc(s.icon)}</span> <b>${esc(subjName(s))}</b> <span class="chip">${r.status}</span></p>
    <p class="small muted">已練習 ${r.total} 題${r.total?`（答啱 ${r.ok}）`:""}</p>
    ${r.weak.length?`<p><b>可以多練習：</b></p><ul>${r.weak.map(w=>`<li>${esc(w.topic)} — 錯因：${esc(w.cause)}</li>`).join("")}</ul>`:""}
    <p><b>下一步：</b>${esc(r.next)}</p>
    <div class="row"><button data-go="#/subject/${s.id}/notes">${t("notes")}</button><button data-go="#/subject/${s.id}/worksheet">${t("worksheet")}</button><button data-go="#/play/${s.id}">🎲 ${t("play")}</button></div></div>`;}).join("")}</div>`;
}
let mockState=null,mockTimer=null;
function viewMock(s){
  return subjectHeader(s,"worksheet")+`<div class="card no-print"><h2>📝 ${t("mock")} — ${esc(subjName(s))}</h2>
  <p class="small muted">預設唔限時；想練考試節奏先揀計時。SEN 可開延時（1.5 倍）同分段休息（暫停計時），時間到唔扣分、唔出失敗畫面。混合題型，交卷先睇解釋。${t("scoreNote")}</p>
  <div class="row"><label>${t("grade")}<select id="mockGrade"><option value="0">${t("all")}</option>${[1,2,3].map(g=>`<option value="${g}" ${S.grade===g?"selected":""}>S${g}</option>`).join("")}</select></label>
  <label>${t("questionCount")}<select id="mockCount"><option>10</option><option selected>15</option><option>20</option><option>24</option></select></label>
  <label>計時<select id="mockMins"><option value="0" selected>唔限時（預設）</option><option value="15">15 分鐘</option><option value="30">30 分鐘</option><option value="45">45 分鐘</option></select></label></div>
  <div class="switch-row"><input type="checkbox" id="mockExtra"><label for="mockExtra">SEN 延時（計時 ×1.5）</label></div>
  <div class="switch-row"><input type="checkbox" id="mockOne" ${S.oneByOne?"checked":""}><label for="mockOne">${t("oneByOne")}</label></div>
  <div class="switch-row"><input type="checkbox" id="mockRest" checked><label for="mockRest">分段休息（可暫停計時去冷靜小站）</label></div>
  <div class="row"><button class="primary" id="mockGen">${t("start")}</button><span id="mockClock" role="timer" aria-label="剩餘時間"></span>
  <button id="mockPause" hidden>⏸ 休息暫停</button></div></div><div id="mockArea"></div>`;
}
function bindMock(s){
  bindCommon(); clearInterval(mockTimer);
  const renderMock=(showAns)=>{
    const area=$("#mockArea"); if(!mockState||!area)return;
    const one=S.oneByOne&&!showAns; mockState.idx=Math.min(Math.max(mockState.idx||0,0),mockState.list.length-1);
    const mlist=one?[mockState.list[mockState.idx]]:mockState.list;
    area.innerHTML=`<div class="card focus-sheet"><h2>${esc(subjName(s))} ${t("mock")}${showAns?"（答案同解釋）":""}</h2>
    ${one?`<p class="small muted" aria-live="polite">${t("questionProgress").replace("{a}",mockState.idx+1).replace("{b}",mockState.list.length)}</p>
    <div class="progress" role="progressbar" aria-valuenow="${mockState.idx+1}" aria-valuemin="1" aria-valuemax="${mockState.list.length}"><i style="width:${Math.round((mockState.idx+1)/mockState.list.length*100)}%"></i></div>`:""}
    ${mlist.map(q=>questionHTML(q,mockState.list.indexOf(q),mockState.ans[mockState.list.indexOf(q)],showAns)).join("")}
    ${one?`<div class="row no-print focus-nav"><button id="mockPrev" ${mockState.idx===0?"disabled":""}>← ${t("prevQ")}</button>
    <button id="mockNext" ${mockState.idx>=mockState.list.length-1?"disabled":""}>${t("nextQ")} →</button><button data-go="#/calm">${t("rest")}</button></div>`:""}
    ${showAns?"":`<div class="row no-print"><button class="primary" id="mockSubmit">${t("submit")}</button><button data-go="#/calm">${t("rest")}</button></div>`}
    <div id="mockResult"></div></div>`;
    const mp=$("#mockPrev"),mn=$("#mockNext");
    if(mp)mp.onclick=()=>{mockState.idx--;renderMock(false);};
    if(mn)mn.onclick=()=>{mockState.idx++;renderMock(false);};
    bindQuestions("#mockArea",mockState.list,mockState.ans);
    const sub=$("#mockSubmit"); if(sub)sub.onclick=()=>finishMock(s,renderMock);
    bindHome();
  };
  const finishMock=(s2,rm)=>{
    if(!mockState||mockState.done)return; mockState.done=true; clearInterval(mockTimer);
    const ans=mockState.list.map((_,i)=>mockState.ans[i]); const r=jqGradeWorksheet(mockState.list,ans);
    recordSheetAttempts(mockState.list,mockState.ans);
    mockState.list.forEach((q,i)=>{if(!r.detail[i].ok)addReview(`${subjName(s2)}・${q.topic}`);});
    S.mockDone=(S.mockDone||0)+1; addStars(r.correct); save(); logActivity("worksheet","模擬卷 "+subjName(s2));
    rm(true);
    const el=$("#mockResult"); if(el)el.innerHTML=`<p class="feedback">⭐ 完成模擬卷：答啱 ${r.correct}/${r.total}，加 ${r.correct} 粒星（只升不跌）。答錯已入 1/3/7 日重溫同掌握度地圖。${t("scoreNote")}</p>
    <div class="row no-print"><button data-go="#/mastery">🗺 ${t("mastery")}</button><button data-go="#/calm">🌿 ${t("calm")}</button></div>`;
    bindHome();
  };
  $("#mockGen").onclick=async()=>{
    toast("載入題庫中…");
    try{const qs=await loadQuestions(s.id);
      S.oneByOne=$("#mockOne").checked; save();
      mockState={list:jqMakeWorksheet(qs,s.id,+$("#mockGrade").value,+$("#mockCount").value,0),ans:{},done:false,paused:false,idx:0};
      renderMock(false);
      let mins=+$("#mockMins").value; if(mins&&$("#mockExtra").checked)mins=Math.round(mins*1.5);
      const clock=$("#mockClock"),pauseBtn=$("#mockPause");
      clearInterval(mockTimer);
      if(mins){let left=mins*60; const show=()=>{clock.textContent="⏱ 剩餘 "+Math.floor(left/60)+":"+String(left%60).padStart(2,"0");}; show();
        if($("#mockRest").checked)pauseBtn.hidden=false;
        pauseBtn.onclick=()=>{mockState.paused=!mockState.paused;pauseBtn.textContent=mockState.paused?"▶ 繼續":"⏸ 休息暫停";
          toast(mockState.paused?"已暫停，休息下飲啖水。":"繼續，慢慢嚟。");};
        mockTimer=setInterval(()=>{if(mockState.paused||mockState.done)return;left--;show();
          if(left<=0){clearInterval(mockTimer);toast("時間到，唔扣分，而家交卷睇解釋。");finishMock(s,renderMock);}},1000);
      }else{clock.textContent="⏱ 唔限時";pauseBtn.hidden=true;}
      toast("模擬卷準備好，慢慢做。");
    }catch(e){toast("題庫載入唔到，請檢查網絡再試。");}
  };
}
function profilesHTML(){
  const list=Object.entries(PROFILES.profiles);
  return `<div class="card"><h2>👥 ${t("profiles")}</h2>
  <p class="small muted">兄弟姊妹／課室共用裝置可分開檔案，進度、星星、支援設定各自保存，只存裝置唔開帳戶。舊進度已自動遷移做第一個檔案。</p>
  ${list.map(([id,p])=>`<div class="switch-row"><span style="flex:1"><b>${esc(p.name)}</b>${id===PROFILES.active?"（使用中）":""}<br><span class="small muted">⭐ ${(p.state&&p.state.stars)||0}</span></span>
    ${id===PROFILES.active?"":`<button data-profile-switch="${id}">切換</button>`}
    <button data-profile-rename="${id}">改名</button>
    ${list.length>1?`<button data-profile-del="${id}">刪除</button>`:""}</div>`).join("")}
  <div class="row"><label>新檔案名稱<input id="newProfileName" placeholder="例：學生 2"></label>
  <button class="primary" id="addProfile">＋ 新增檔案</button></div></div>`;
}
function offlineHTML(){
  return `<div class="card"><h2>📦 ${t("offlinePack")}</h2>
  <p class="small muted">首次開啟需要網絡。逐科下載離線包（筆記＋題目＋答案文字檔）後，冇網絡都睇到。大小約 25–45 KB 一科，撳掣先載入嗰科題庫（懶載入慳流量）。</p>
  <div class="grid">${JQ_DATA.subjects.map(s=>`<button data-offline="${s.id}" style="border-top:8px solid ${s.color}">${esc(s.icon)} ${esc(subjName(s))} 下載</button>`).join("")}</div>
  <p id="offlineMsg" class="small muted" aria-live="polite"></p></div>`;
}
function bindProfilesOffline(){
  $$("[data-profile-switch]").forEach(b=>b.onclick=()=>{save();PROFILES.active=b.dataset.profileSwitch;
    S=Object.assign({lang:"zh-Hant",mode:"general",grade:1,mood:"",stars:0,favs:[],done:{},review:[],settings:{},apiKeys:[],gameDone:{},sheetDone:0,planner:{date:"",subjects:[]},cards:{},activity:[],game2Done:{},attempts:{},transitionDone:{},mockDone:0,onboarded:false,oneByOne:false,printLarge:false},PROFILES.profiles[PROFILES.active].state||{});
    save();applySettings();render();toast("已切換檔案："+PROFILES.profiles[PROFILES.active].name);});
  $$("[data-profile-rename]").forEach(b=>b.onclick=()=>{const name=prompt("檔案名稱",PROFILES.profiles[b.dataset.profileRename].name);
    if(name&&name.trim()){PROFILES.profiles[b.dataset.profileRename].name=name.trim().slice(0,20);save();render();}});
  $$("[data-profile-del]").forEach(b=>b.onclick=()=>{if(Object.keys(PROFILES.profiles).length<=1)return;
    if(!confirm("刪除呢個檔案同佢嘅進度？呢個動作唔可以復原。"))return;
    const id=b.dataset.profileDel; delete PROFILES.profiles[id];
    if(PROFILES.active===id){PROFILES.active=Object.keys(PROFILES.profiles)[0];S=PROFILES.profiles[PROFILES.active].state;}
    save();applySettings();render();toast("檔案已刪除。");});
  const add=$("#addProfile"); if(add)add.onclick=()=>{const name=($("#newProfileName").value||"").trim()||("學生 "+(Object.keys(PROFILES.profiles).length+1));
    const id="p"+Date.now().toString(36);
    PROFILES.profiles[id]={name:name.slice(0,20),state:{lang:S.lang,mode:S.mode,grade:S.grade,mood:"",stars:0,favs:[],done:{},review:[],settings:{},apiKeys:[],gameDone:{},sheetDone:0,planner:{date:"",subjects:[]},cards:{},activity:[],game2Done:{},attempts:{},transitionDone:{},mockDone:0,onboarded:false,oneByOne:false,printLarge:false}};
    save();render();toast("已新增檔案："+name);};
  $$("[data-offline]").forEach(b=>b.onclick=async()=>{const s=subj(b.dataset.offline);
    try{const qs=await loadQuestions(s.id);const pack=jqOfflinePack(s,qs);
      const blob=new Blob([pack.text],{type:"text/plain;charset=utf-8"});
      const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="juniorquest-"+s.id+"-offline.txt";a.click();
      const msg=$("#offlineMsg"); if(msg)msg.textContent=subjName(s)+" 離線包已下載（"+Math.round(pack.bytes/1024)+" KB，含 "+qs.length+" 題）。";
    }catch(e){toast("離線包生成唔到，請檢查網絡再試。");}});
  $$("[data-diagram-read]").forEach(b=>b.onclick=()=>speak(b.dataset.diagramRead,"zh-HK"));
}
function viewTransition(){
  S.transitionDone=S.transitionDone||{};
  return `<h1>🎒 ${t("transition")}</h1>
  <div class="card"><h2>P6 → S1 升中銜接清單</h2><p class="small muted">慢慢逐項準備，唔使一次過做晒；剔咗會存喺裝置。</p>
  ${JQ_TRANSITION.checklist.map((c,i)=>`<div class="switch-row"><input type="checkbox" data-trans="${i}" id="tr-${i}" ${S.transitionDone[i]?"checked":""}><label for="tr-${i}">${esc(c)}</label></div>`).join("")}</div>
  <div class="card"><h2>S3 選科探索（興趣認識）</h2>
  <p class="small muted">以下只幫認識興趣方向，唔係升學保證或建議；高中科目同組合各校不同，請以學校公布為準，同家長老師傾。</p>
  <table><tr><th scope="col">我有興趣…</th><th scope="col">可以認識嘅高中科目</th></tr>
  ${JQ_TRANSITION.interests.map(([a,b])=>`<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join("")}</table>
  <div class="row"><button data-go="#/planner">🗓 ${t("planner")}</button><button data-go="#/mastery">🗺 ${t("mastery")}</button></div></div>`;
}
function bindTransition(){ bindCommon();
  $$("[data-trans]").forEach(c=>c.onchange=()=>{S.transitionDone=S.transitionDone||{};S.transitionDone[c.dataset.trans]=c.checked;save();toast(c.checked?"好，準備多一步。":"已取消剔選。");});
}
function viewGuide(){
  return `<h1>📖 ${t("guide")}</h1>
  <div class="card"><h2>🧑‍🏫 教師點用</h2><ol>
  <li>派卷：首頁「教師派卷碼」揀科年級題數，生成代碼／QR，學生入碼做同一份，唔使帳戶。</li>
  <li>課堂節奏：先睇課題圖解同筆記，再做工作紙或小遊戲，最後閃卡重溫。</li>
  <li>模擬卷：預設唔限時；需要先開計時，SEN 開延時同分段休息。</li>
  <li>列印：工作紙同答案紙分開列印；家長一頁紙可列印。</li></ol>
  <div class="row"><button data-go="#/teacher">🧑‍🏫 ${t("teacher")}</button></div></div>
  <div class="card"><h2>👨‍👩‍👧 家長點用</h2><ol>
  <li>每星期睇「家長一分鐘週報」：完成乜、下一步建議，唔排名唔比較。</li>
  <li>掌握度地圖睇錯因同下一步，陪小朋友溫返嗰課筆記就夠，唔使加操。</li>
  <li>心情攰就減少題量、去冷靜小站；星只升不跌，唔好用嚟獎懲。</li>
  <li>共用裝置喺設定分學生檔案，進度分開。</li></ol>
  <div class="row"><button data-go="#/parent">▤ ${t("parent")}</button><button data-go="#/mastery">🗺 ${t("mastery")}</button></div></div>
  <div class="card"><h2>♥ SEN 設定點揀</h2><p>去「我需要…」按功能需要多選：讀寫（特大字、閱讀尺、易讀字體、重點詞加粗）、專注（專注模式、預告下一步）、低刺激（柔和配色、減少動畫、音效全關）、聽覺（慢速朗讀、聲音檢查）。唔使講原因，隨時改，即時生效。</p>
  <div class="row"><button data-go="#/support">♥ ${t("support")}</button></div></div>`;
}
function viewFeedback(){
  let pre={}; try{pre=JSON.parse(sessionStorage.getItem("jq_fb")||"{}")}catch(e){}
  const s=subj(pre.subject)||JQ_DATA.subjects[0];
  return `<h1>✏️ ${t("feedback")}</h1><p class="muted">發現筆記有錯？填好會喺裝置本機生成一段文字俾你複製，唔會自動收集或傳送任何資料。</p>
  <div class="card"><label>${t("subjects")}<select id="fbSub">${JQ_DATA.subjects.map(x=>`<option value="${x.id}" ${x.id===s.id?"selected":""}>${esc(subjName(x))}</option>`).join("")}</select></label>
  <label>筆記標題<input id="fbNote" value="${esc(pre.note||"")}" placeholder="例：記敘文六要素"></label>
  <label>類型<select id="fbType"><option>內容錯誤</option><option>錯字／用詞</option><option>例子唔清楚</option><option>連結失效</option><option>其他建議</option></select></label>
  <label>說明<textarea id="fbDesc" rows="4" placeholder="邊度有問題？你認為應該係點？（唔好寫姓名學校）"></textarea></label>
  <div class="row"><button class="primary" id="fbMake">生成回饋文字</button></div>
  <div id="fbOut"></div></div>`;
}
function bindFeedback(){ bindCommon();
  $("#fbMake").onclick=()=>{const s=subj($("#fbSub").value);
    const txt=jqFeedbackText(subjName(s),$("#fbNote").value.trim()||"（未填）",$("#fbType").value,$("#fbDesc").value.trim()||"（未填）");
    $("#fbOut").innerHTML=`<pre id="fbText" style="white-space:pre-wrap">${esc(txt)}</pre>
    <div class="row"><button class="primary" id="fbCopy">${t("copy")}</button></div>`;
    $("#fbCopy").onclick=()=>{if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast("已複製，請自行傳俾老師／家長／開發者。"));else toast("請長按選取文字複製。");};
  };
}
