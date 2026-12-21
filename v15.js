"use strict";
/* v1.5 實用深化：寫作小工坊、跨科專題、錯題本、課堂投屏、家長引導卡、三語詞彙表。
   全部原創內容，SEN 零負面，資料只存裝置。 */
// ---- 重點詞彙三語對照（每科 6 詞：繁體 / 簡體 / 英文）----
const JQ_GLOSSARY={
chi:[["記敘","记叙","narrative"],["修辭","修辞","rhetoric"],["比喻","比喻","metaphor / simile"],["段落","段落","paragraph"],["主旨","主旨","main idea"],["詞性","词性","part of speech"]],
eng:[["詞彙","词汇","vocabulary"],["文法","文法","grammar"],["段落","段落","paragraph"],["連接詞","连接词","connective"],["理解","理解","comprehension"],["寫作","写作","writing"]],
math:[["方程","方程","equation"],["百分率","百分率","percentage"],["幾何","几何","geometry"],["分數","分数","fraction"],["比例","比例","ratio"],["數據","数据","data"]],
sci:[["實驗","实验","experiment"],["變量","变量","variable"],["觀察","观察","observation"],["結論","结论","conclusion"],["光合作用","光合作用","photosynthesis"],["能量","能量","energy"]],
chist:[["朝代","朝代","dynasty"],["統一","统一","unification"],["制度","制度","system"],["改革","改革","reform"],["絲綢之路","丝绸之路","Silk Road"],["史料","史料","historical source"]],
hist:[["革命","革命","revolution"],["工業","工业","industry"],["戰爭","战争","war"],["和平","和平","peace"],["因果","因果","cause and effect"],["影響","影响","impact"]],
geo:[["地圖","地图","map"],["氣候","气候","climate"],["方向","方向","direction"],["比例尺","比例尺","scale"],["環境","环境","environment"],["資源","资源","resources"]],
ces:[["公民","公民","citizen"],["政府","政府","government"],["經濟","经济","economy"],["市場","市场","market"],["預算","预算","budget"],["責任","责任","responsibility"]],
pth:[["聲調","声调","tone"],["拼音","拼音","pinyin"],["發音","发音","pronunciation"],["朗讀","朗读","reading aloud"],["對話","对话","dialogue"],["詞彙","词汇","vocabulary"]],
ict:[["編程","编程","programming"],["數據","数据","data"],["網絡","网络","network"],["安全","安全","security"],["密碼","密码","password"],["人工智能","人工智能","artificial intelligence"]],
dt:[["設計","设计","design"],["材料","材料","material"],["結構","结构","structure"],["功能","功能","function"],["創意","创意","creativity"],["原型","原型","prototype"]],
tl:[["營養","营养","nutrition"],["均衡","均衡","balanced"],["健康","健康","health"],["安全","安全","safety"],["家居","家居","home living"],["消費","消费","consumption"]],
mus:[["節奏","节奏","rhythm"],["旋律","旋律","melody"],["音高","音高","pitch"],["樂器","乐器","instrument"],["合唱","合唱","chorus"],["欣賞","欣赏","appreciation"]],
va:[["構圖","构图","composition"],["色彩","色彩","colour"],["線條","线条","line"],["質感","质感","texture"],["創作","创作","creation"],["欣賞","欣赏","appreciation"]],
pe:[["運動","运动","exercise"],["體適能","体适能","physical fitness"],["熱身","热身","warm-up"],["規則","规则","rules"],["團隊","团队","teamwork"],["健康","健康","health"]],
bus:[["成本","成本","cost"],["盈利","盈利","profit"],["價格","价格","price"],["市場","市场","market"],["消費","消费","consumption"],["儲蓄","储蓄","saving"]],
life:[["生命","生命","life"],["價值","价值","values"],["關愛","关爱","care"],["尊重","尊重","respect"],["責任","责任","responsibility"],["成長","成长","growth"]]};
function glossaryHTML(s){
  const rows=(JQ_GLOSSARY[s.id]||[]).map(([a,b,c])=>`<tr><td>${esc(a)}</td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join("");
  const noteVocab=[...new Set(s.grades[S.grade-1].flatMap(n=>n.vocab))].slice(0,15)
    .map(v=>`<span class="vocab-chip" title="${esc(jqToSimplified(v))}">${esc(v)} · ${esc(jqToSimplified(v))}</span>`).join(" ");
  return `<div class="card"><h2>🔤 ${t("glossary")} — ${esc(subjName(s))}</h2>
  <p class="small muted">介面三語齊全；筆記內文以繁體為主，簡體／英文係摘要加重點詞彙對照，唔扮全譯。</p>
  <div class="table-wrap"><table><tr><th scope="col">繁體中文</th><th scope="col">简体中文</th><th scope="col">English</th></tr>${rows}</table></div>
  <h3>S${S.grade} 筆記詞彙（繁 · 簡）</h3><p>${noteVocab}</p></div>`;
}
// ---- 寫作小工坊 ----
const JQ_WRITING={
chi:{name:"中文寫作",prompts:["寫一次令你學識珍惜嘅經歷","議論：學生應唔應該用 AI 做功課？","描寫你最喜歡嘅香港角落"],
openings:["我認為……","記得有一天，……","近年，……愈來愈受關注。","每個人都有難忘嘅經歷，我也不例外。"],
connectors:["首先","其次","然後","不過","因為","所以","例如","另外","最後","總括而言"],
endings:["總括而言，……","這次經歷令我學會……","我希望將來……","由此可見，……值得我們反思。"],
keywords:["感受","例子","原因","總結"]},
eng:{name:"English Writing",prompts:["Write about a day you will never forget","Should students use AI for homework? Give your opinion","Describe your favourite place in Hong Kong"],
openings:["In my opinion, ...","One day, ...","Nowadays, many people ...","Recently, I ..."],
connectors:["first","then","next","however","because","for example","also","finally","in conclusion"],
endings:["In conclusion, ...","I learned that ...","I hope that ...","All in all, ..."],
keywords:["because","example","feeling","conclusion"]}};
let writingLang="chi";
function viewWriting(){
  const w=JQ_WRITING[writingLang];
  const chip=(txt,attr)=>`<button class="chip" ${attr}="${esc(txt)}">${esc(txt)}</button>`;
  return `<h1>✍️ ${t("writingStudio")}</h1>
  <p class="muted">一小步一小步砌文章：揀題目 → 開頭句 → 連接詞 → 結尾句。本機檢查唔係 AI 評分，唔俾分數。</p>
  <div class="row" role="group" aria-label="寫作語言">
  <button data-wlang="chi" aria-pressed="${writingLang==="chi"}">中文寫作</button>
  <button data-wlang="eng" aria-pressed="${writingLang==="eng"}">English Writing</button></div>
  <div class="card"><h2>1. 揀題目</h2><div class="row">${w.prompts.map(p=>chip(p,"data-wprompt")).join("")}</div>
  <p id="wPrompt" class="feedback" aria-live="polite">未揀題目，揀一個，或者自己諗一個。</p>
  <h2>2. 開頭句庫</h2><div class="row">${w.openings.map(p=>chip(p,"data-winsert")).join("")}</div>
  <h2>3. 連接詞</h2><div class="row">${w.connectors.map(p=>chip(p,"data-winsert")).join("")}</div>
  <h2>4. 結尾句庫</h2><div class="row">${w.endings.map(p=>chip(p,"data-winsert")).join("")}</div>
  <label>你嘅文章（自動存裝置，唔好寫姓名學校）<textarea id="wText" rows="9" placeholder="撳上面句庫加入，或者直接打字…">${esc(S.writingDraft||"")}</textarea></label>
  <label>${t("keywords")}<input id="wKw" value="${esc(w.keywords.join(","))}"></label>
  <div class="row"><button class="primary" id="wCheck">${t("localCheck")}</button>
  <button id="wRead">🔊 ${t("read")}</button><button id="wStop">${t("stop")}</button>
  <button id="wToAI">✦ 帶去 AI 改卷（連準則）</button>
  <button data-go="#/calm">🌿 ${t("rest")}</button></div>
  <p class="speak-status" role="status" aria-live="polite"></p>
  <div id="wResult"></div></div>`;
}
function bindWriting(){
  bindCommon();
  $$("[data-wlang]").forEach(b=>b.onclick=()=>{writingLang=b.dataset.wlang;render();});
  const ta=$("#wText");
  ta.oninput=()=>{S.writingDraft=ta.value;save();};
  $$("[data-wprompt]").forEach(b=>b.onclick=()=>{$("#wPrompt").textContent="題目："+b.dataset.wprompt;});
  $$("[data-winsert]").forEach(b=>b.onclick=()=>{
    const ins=b.dataset.winsert;
    ta.value=(ta.value&&!ta.value.endsWith("\n")?ta.value+"\n":"")+ins+" ";
    S.writingDraft=ta.value;save();ta.focus();toast("已加入，繼續寫落去，慢慢嚟。");});
  $("#wCheck").onclick=()=>{
    const kw=$("#wKw").value.split(/[,，]/).map(x=>x.trim()).filter(Boolean);
    const r=jqWritingCheck(ta.value,writingLang,kw);
    logActivity("writing",JQ_WRITING[writingLang].name);
    $("#wResult").innerHTML=`<div class="feedback"><b>${t("localCheck")}（唔係 AI 評分，唔係學校分數）</b><br>
    ${t("chars")} ${r.chars} · ${t("paras")} ${r.paras} · ${t("sentences")} ${r.sentences} ·
    連接詞用到 ${r.connectorsUsed.length} 個${r.connectorsUsed.length?"（"+r.connectorsUsed.map(esc).join("、")+"）":""} ·
    關鍵詞 ${r.keywordHits.length}/${r.keywordTotal}<br>
    開頭：${r.hasOpening?"✓ 有":"未見"} · 結尾：${r.hasEnding?"✓ 有":"未見"}<br>
    <b>下一步建議：</b><ul>${r.suggestions.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`;};
  $("#wRead").onclick=()=>speak(ta.value||"未有文字，先寫一句啦。",writingLang==="eng"?"en-US":"zh-HK");
  $("#wStop").onclick=stopSpeak;
  $("#wToAI").onclick=()=>{
    sessionStorage.setItem("jq_ai_text",ta.value);
    sessionStorage.setItem("jq_ai_rubric",writingLang==="eng"?"eng":"chi");
    nav("#/ai");};
}
// ---- 跨科專題探險 ----
const JQ_PROJECTS=[
{id:"climate",icon:"🌦️",title:"氣候與我哋嘅城市",desc:"由天氣數據出發，諗下城市點樣適應氣候變化。",
steps:[["睇地理筆記：氣候圖表點讀","#/subject/geo/notes"],["玩科學虛擬實驗：變量控制","#/lab"],["做地理工作紙 5 題","#/subject/geo/worksheet"],["寫一段：我屋企可以點節能","#/writing"]]},
{id:"community",icon:"🏘️",title:"香港社區探索",desc:"認識社區設施、歷史同公民責任，設計一個小改善建議。",
steps:[["睇公民經濟與社會筆記","#/subject/ces/notes"],["玩歷史人物事件卡","#/historycards"],["做中國歷史工作紙 5 題","#/subject/chist/worksheet"],["家長引導卡：傾下社區需要","#/parentcards"]]},
{id:"techlife",icon:"📱",title:"科技生活大檢閱",desc:"檢視手機、網絡安全同健康習慣，做個精明數碼公民。",
steps:[["睇電腦與資訊科技筆記","#/subject/ict/notes"],["玩編程沙盒","#/codelab"],["做科技與生活工作紙 5 題","#/subject/tl/worksheet"],["跟讀練習：講出你嘅數碼約章","#/shadow"]]}];
function viewProjects(){
  S.projects=S.projects||{};
  return `<h1>🧭 ${t("projects")}</h1><p class="muted">一個專題串連多科：筆記 → 互動 → 工作紙 → 表達。做完一步剔一步，唔限時唔排名。</p>
  ${JQ_PROJECTS.map(p=>{
    const done=S.projects[p.id]||[];
    return `<div class="card"><h2>${p.icon} ${esc(p.title)}</h2><p>${esc(p.desc)}</p>
    <p class="small muted">進度 ${done.length}/${p.steps.length} 步${done.length===p.steps.length?" · 🎉 專題完成，星星只升不跌":""}</p>
    <ol class="steps">${p.steps.map(([label,hash],i)=>`<li>
      <label class="switch-row"><input type="checkbox" data-project="${p.id}" data-step="${i}" ${done.includes(i)?"checked":""}>
      <span>${esc(label)}</span></label>
      <button data-go="${hash}">去做 →</button></li>`).join("")}</ol></div>`;}).join("")}
  <div class="row"><button data-go="#/calm">🌿 ${t("rest")}</button><button data-go="#/home">← ${t("home")}</button></div>`;
}
function bindProjects(){
  bindCommon();
  $$("[data-project]").forEach(c=>c.onchange=()=>{
    S.projects=S.projects||{};
    const id=c.dataset.project,step=+c.dataset.step;
    const cur=new Set(S.projects[id]||[]);
    if(c.checked)cur.add(step);else cur.delete(step);
    const wasDone=(S.projects[id]||[]).length===4;
    S.projects[id]=[...cur].sort();
    if(S.projects[id].length===4&&!wasDone){addStars(3);logActivity("project",id);toast("專題完成，加 3 粒星（只升不跌）🎉");}
    save();render();});
}
// ---- 錯題本 ----
let wrongRedo=null,wrongRedoAns={};
function viewWrongBook(){
  const rows=jqWrongBookRows(S.wrongBook||{},S.attempts||{});
  const active=rows.filter(r=>!r.graduated),grad=rows.filter(r=>r.graduated);
  const bySub={};
  active.forEach(r=>{(bySub[r.subject]=bySub[r.subject]||[]).push(r);});
  return `<h1>📕 ${t("wrongBook")}</h1>
  <p class="muted">答錯唔係標籤，係幫你記得邊度要再練。同一課題連續答啱 2 次就「畢業」移出錯題本，星星唔會跌。</p>
  ${active.length?Object.entries(bySub).map(([sid,list])=>{const s=subj(sid);if(!s)return "";
    return `<div class="card" style="border-top:8px solid ${s.color}"><h2>${esc(s.icon)} ${esc(subjName(s))}（${list.length} 個課題）</h2>
    ${list.map(r=>`<div class="switch-row"><span style="flex:1"><b>${esc(r.topic)}</b>
      <span class="small muted">錯 ${r.wrong||0} 次 · 連續答啱 ${r.streak||0}/2 次畢業</span></span>
      <button class="primary" data-redo="${esc(sid)}" data-topic="${esc(r.topic)}">↻ 一鍵重做</button>
      <button data-go="#/subject/${sid}/notes">睇筆記</button></div>`).join("")}</div>`;}).join("")
  :`<div class="card empty"><p>🌿 錯題本暫時係空嘅。做工作紙答錯嘅課題會自動入嚟，方便重溫。</p>
    <div class="row"><button class="primary" data-go="#/subjects">▦ ${t("subjects")}</button>
    <button data-go="#/games">🎲 ${t("games")}</button></div></div>`}
  <div id="redoArea"></div>
  ${grad.length?`<div class="card"><h2>🎓 已畢業課題（${grad.length}）</h2>
    <p>${grad.map(r=>`<span class="vocab-chip">${esc(subjName(subj(r.subject)||{name:{"zh-Hant":r.subject}}))}・${esc(r.topic)}</span>`).join(" ")}</p></div>`:""}
  <div class="row"><button data-go="#/mastery">🗺 ${t("mastery")}</button><button data-go="#/review">↻ ${t("review")}</button></div>`;
}
function bindWrongBook(){
  bindCommon();
  $$("[data-redo]").forEach(b=>b.onclick=async()=>{
    const sid=b.dataset.redo,topic=b.dataset.topic;
    toast("載入題目中…");
    try{
      const qs=await loadQuestions(sid);
      let pool=qs.filter(q=>q.topic===topic);
      if(pool.length<3)pool=pool.concat(qs.filter(q=>q.topic!==topic));
      wrongRedo=jqShuffle(pool).slice(0,3);wrongRedoAns={};
      const area=$("#redoArea");
      area.innerHTML=`<div class="card focus-sheet"><h2>↻ 重做：${esc(topic)}（${wrongRedo.length} 題）</h2>
      <p class="small muted">慢慢做，有三級提示；連續答啱 2 次課題就畢業。</p>
      ${wrongRedo.map((q,i)=>questionHTML(q,i,undefined,false)).join("")}
      <div class="row"><button class="primary" id="redoSubmit">${t("submit")}</button>
      <button data-go="#/calm">🌿 ${t("rest")}</button></div><div id="redoResult"></div></div>`;
      bindQuestions("#redoArea",wrongRedo,wrongRedoAns);bindHome();
      area.scrollIntoView({behavior:"smooth"});
      $("#redoSubmit").onclick=()=>{
        const r=jqGradeWorksheet(wrongRedo,wrongRedo.map((_,i)=>wrongRedoAns[i]));
        recordSheetAttempts(wrongRedo,wrongRedoAns);
        addStars(r.correct);save();logActivity("wrongbook",topic);
        const row=(S.wrongBook||{})[sid+"|"+topic];
        $("#redoResult").innerHTML=`<p class="feedback">⭐ 答啱 ${r.correct}/${r.total}，加 ${r.correct} 粒星（只升不跌）。
        ${row&&row.graduated?"🎓 呢個課題連續答啱，已經畢業移出錯題本！":"連續答啱進度 "+(row?row.streak:0)+"/2，再練一次就畢業。"}</p>
        <div class="row"><button class="primary" onclick="render()">睇返錯題本</button></div>`;
        area.querySelectorAll(".q").forEach((el,i)=>{
          const q=wrongRedo[i];
          el.insertAdjacentHTML("beforeend",`<p class="feedback">${r.detail[i].ok?"✓ 答啱":"💡 參考答案："+esc(jqAnswerText(q))}<br>${esc(q.explain)}</p>`);});
      };
    }catch(e){toast("題庫載入唔到，請檢查網絡再試。");}
  });
}
// ---- 課堂投屏 ----
let classState=null;
function viewClassroom(){
  return `<h1>🖥️ ${t("classroom")}</h1>
  <p class="muted">老師投屏用：大字一題一屏，逐題揭示，全班跟讀。唔計時、唔排名、唔點名。</p>
  <div class="card no-print"><div class="row">
  <label>${t("subjects")}<select id="clsSub">${JQ_DATA.subjects.map(s=>`<option value="${s.id}">${esc(s.icon)} ${esc(subjName(s))}</option>`).join("")}</select></label>
  <label>${t("grade")}<select id="clsGrade">${[1,2,3].map(g=>`<option value="${g}" ${S.grade===g?"selected":""}>S${g}</option>`).join("")}</select></label>
  <label>${t("questionCount")}<select id="clsCount">${[5,8,10].map(n=>`<option>${n}</option>`).join("")}</select></label>
  <button class="primary" id="clsStart">▶ 開始投屏</button></div></div>
  <div id="clsArea"><div class="card empty"><p>揀科目年級，撳開始。建議配合全屏同大字模式。</p></div></div>`;
}
function renderClassroom(){
  const area=$("#clsArea");if(!area||!classState)return;
  const {list,idx,revealed,picked}=classState;
  if(idx>=list.length){
    area.innerHTML=`<div class="card classroom"><h2>🎉 全班完成 ${list.length} 題</h2>
    <p class="classroom-q">多謝大家一齊思考。答錯唔緊要，肯試就係進步。</p>
    <div class="row"><button class="primary" id="clsAgain">再來一組</button>
    <button data-go="#/teacher">🧑‍🏫 ${t("teacher")}</button></div></div>`;
    $("#clsAgain").onclick=()=>{classState=null;render();};bindHome();return;
  }
  const q=list[idx];
  area.innerHTML=`<div class="card classroom">
  <p class="small muted">第 ${idx+1} / ${list.length} 題 · S${q.grade}・${esc(q.topic)}</p>
  <div class="progress" role="progressbar" aria-valuenow="${idx+1}" aria-valuemin="1" aria-valuemax="${list.length}"><i style="width:${Math.round((idx+1)/list.length*100)}%"></i></div>
  <p class="classroom-q">${esc(q.q)}</p>
  ${q.options?`<div class="classroom-opts">${q.options.map((o,oi)=>`<button class="opt classroom-opt ${revealed&&oi===q.answer?"correct":""} ${revealed&&picked===oi&&oi!==q.answer?"wrong":""}" data-cls-opt="${oi}" aria-pressed="${picked===oi}">${"ABCD"[oi]}. ${esc(o)}</button>`).join("")}</div>`
  :`<p class="classroom-q">（開放題：全班一齊講下想法）</p>`}
  ${revealed?`<p class="feedback classroom-feedback">參考答案：${esc(jqAnswerText(q))}<br>${esc(q.explain)}</p>`:""}
  <div class="row no-print">
  <button id="clsRead">🔊 全班跟讀題目</button>
  ${revealed?"":`<button class="primary" id="clsReveal">揭示答案</button>`}
  <button id="clsNext" ${idx>=list.length-1?"":""}>${idx>=list.length-1?"完成":"下一題 →"}</button>
  <button data-go="#/calm">🌿 ${t("rest")}</button></div>
  <p class="speak-status" role="status" aria-live="polite"></p></div>`;
  $$("[data-cls-opt]").forEach(b=>b.onclick=()=>{classState.picked=+b.dataset.clsOpt;renderClassroom();});
  const rv=$("#clsReveal");if(rv)rv.onclick=()=>{classState.revealed=true;renderClassroom();};
  $("#clsNext").onclick=()=>{classState.idx++;classState.revealed=false;classState.picked=null;renderClassroom();};
  $("#clsRead").onclick=()=>speak(q.q+(q.options?"。選項："+q.options.join("，"):""),"zh-HK");
  bindHome();
}
function bindClassroom(){
  bindCommon();
  $("#clsStart").onclick=async()=>{
    const sid=$("#clsSub").value,grade=+$("#clsGrade").value,count=+$("#clsCount").value;
    toast("載入題庫中…");
    try{
      const qs=await loadQuestions(sid);
      const pool=qs.filter(q=>q.grade===grade&&q.options);
      classState={list:jqShuffle(pool).slice(0,count),idx:0,revealed:false,picked:null};
      logActivity("classroom",sid);renderClassroom();
    }catch(e){toast("題庫載入唔到，請檢查網絡再試。");}
  };
}
// ---- 家長引導卡 ----
const JQ_PARENT_TIPS={
chi:["陪讀一篇短文，問「邊句最打動你？」","唔使逐字解釋，先傾感受再睇修辭"],
eng:["一齊朗讀一句英文，唔使全篇","用生活物件講英文名，玩下就記得"],
math:["用買餸找續練百分率同四則","講步驟出聲，唔好只追答案"],
sci:["廚房小實驗：邊樣溶得快啲？","問「點解會咁？」培養探究"],
chist:["用時間線講一個朝代故事","問「如果係你會點揀？」"],
hist:["睇舊相傾下以前嘅香港","分清事實同意見一齊傾"],
geo:["散步時認方向同地圖符號","睇天氣報告傾氣候同生活"],
ces:["傾下零用錢點分配最合理","新聞一則，問同香港有咩關係"],
pth:["每日一句普通話打招呼","聽歌跟讀，唔怕口音唔準"],
ict:["一齊檢查密碼夠唔夠強","傾下咩資料唔應該分享"],
dt:["用紙皮砌一個小原型","讚設計想法，唔只讚成品"],
tl:["一齊計劃一餐均衡晚餐","睇食物標籤傾營養"],
mus:["聽一首歌，拍下節奏","問邊段旋律最入腦"],
va:["睇一幅畫，講三樣見到嘅嘢","讚用色同想法，唔比較"],
pe:["一齊散步或拉筋十分鐘","重參與同安全，唔重輸贏"],
bus:["用小店例子傾成本同價格","儲蓄目標一齊定，慢慢嚟"],
life:["傾下今日一件感恩嘅事","聆聽先，唔急俾答案"]};
function viewParentCards(){
  return `<h1>💌 ${t("parentCards")}</h1>
  <p class="muted">每科一分鐘講法：唔識都陪到。重點係陪伴同好奇，唔係做老師、唔比較、唔排名。</p>
  <div class="grid">${JQ_DATA.subjects.map(s=>{
    const tip=JQ_PARENT_TIPS[s.id]||["一齊睇一篇筆記","慢慢嚟"];
    return `<div class="card" style="border-top:8px solid ${s.color}">
    <h2>${esc(s.icon)} ${esc(subjName(s))}</h2>
    <p><b>一分鐘陪溫：</b>${esc(tip[0])}</p>
    <p><b>溫和講法：</b>「${esc(tip[1])}」</p>
    <p class="small muted">鼓勵句：「肯試已經好叻，錯咗我哋一齊睇提示。」<br>
    避免講：「咁簡單都唔識？」同其他小朋友比較。</p>
    <div class="row"><button data-go="#/subject/${s.id}/notes">睇筆記</button>
    <button data-go="#/play/${s.id}">🎲 玩遊戲</button></div></div>`;}).join("")}</div>
  <div class="row"><button data-go="#/parent">▤ ${t("parent")}</button>
  <button data-go="#/guide">📖 ${t("guide")}</button></div>`;
}
