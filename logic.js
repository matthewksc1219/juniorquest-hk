// JuniorQuest HK 純邏輯（Node 測試同瀏覽器共用）
function jqShuffle(a, rnd) { const r = rnd || Math.random; const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; }
function jqSplitDictation(text) {
  if (!text) return [];
  const parts = text.split(/[\n\r,，、;；。！？!?\/|]+/).map(s => s.trim()).filter(Boolean);
  const out = [];
  parts.forEach(p => { const w = p.split(/\s+/).filter(Boolean); if (w.length > 1 && /^[\x00-\x7F ]+$/.test(p)) out.push(...w); else out.push(p); });
  return out;
}
function jqCompareDictation(target, answer) {
  const t = [...(target || "")], a = [...(answer || "")];
  const rows = t.map((ch, i) => ({ ch, got: a[i] || "", ok: a[i] === ch }));
  const correct = rows.filter(r => r.ok).length;
  return { rows, correct, total: t.length, extra: a.slice(t.length).join("") };
}
function jqMakeWorksheet(questions, subject, grade, count, difficulty, rnd) {
  let pool = questions.filter(q => q.subject === subject && (grade === 0 || q.grade === grade) && (difficulty === 0 || q.difficulty <= difficulty));
  pool = jqShuffle(pool, rnd);
  return pool.slice(0, Math.min(count, pool.length));
}
function jqGradeWorksheet(sheet, answers) {
  let correct = 0; const detail = sheet.map((q, i) => { const r = (typeof jqGradeQuestion==="function") ? jqGradeQuestion(q, answers[i]) : {ok: answers[i] === q.answer}; const ok = r.ok; if (ok) correct++; return { id: q.id, ok, answer: q.answer, explain: q.explain, partial: r.partial, total: r.total }; });
  return { correct, total: sheet.length, detail };
}
function jqReviewDates(fromISO) { const d = new Date(fromISO); return [1, 3, 7].map(n => { const x = new Date(d); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); }); }
function jqProgress(done, total) { return total ? Math.round(done / total * 100) : 0; }
function jqCheckMatch(pairs, picks) { // picks: {leftIndex: rightText}
  return pairs.map((p, i) => ({ left: p[0], ok: picks[i] === p[1] }));
}
function jqCheckOrder(items, order) { return order.map((idx, pos) => ({ item: items[idx], ok: idx === pos })); }
function jqCheckClassify(items, picks) { return items.map((it, i) => ({ item: it[0], ok: picks[i] === it[1] })); }
function jqCheckSim(game, values) {
  const total = values.reduce((a, b) => a + b, 0);
  const msgs = []; let ok = true;
  if (total > game.budget) { ok = false; msgs.push("over"); }
  (game.sliders || []).forEach((s, i) => {
    if (game.goal && game.goal[s[0]] != null && values[i] < game.goal[s[0]]) { ok = false; msgs.push("goal:" + s[0]); }
    if (game.maxgoal && game.maxgoal[s[0]] != null && values[i] > game.maxgoal[s[0]]) { ok = false; msgs.push("max:" + s[0]); }
  });
  return { ok, total, msgs };
}
function jqLocalWritingCheck(text, keywords) {
  const t = (text || "").trim();
  const chars = [...t.replace(/\s/g, "")].length;
  const paras = t ? t.split(/\n\s*\n|\n/).filter(Boolean).length : 0;
  const sentences = (t.match(/[。！？.!?]/g) || []).length;
  const kw = (keywords || []).filter(k => k && t.includes(k));
  return { chars, paras, sentences, keywordHits: kw, keywordTotal: (keywords || []).length };
}
function jqDetectPersonal(text) {
  const pats = [/\b\d{8}\b/, /[\w.+-]+@[\w-]+\.[\w.]+/, /(我叫|姓名|name is)\s*\S+/i, /(學校|school)\s*[:：]?\s*\S+/i];
  return pats.some(p => p.test(text || ""));
}
function jqStripKeys(obj) { const c = JSON.parse(JSON.stringify(obj || {})); delete c.apiKeys; delete c.keys; return c; }
const JQ_I18N = {
"zh-Hant":{app:"初中全科學習站",tagline:"S1–S3 全科溫習・工作紙・默書・小遊戲",home:"首頁",subjects:"科目",games:"小遊戲大廳",review:"重溫清單",settings:"設定",support:"我需要…（學習支援）",parent:"家長／教師一頁紙",ai:"AI 改卷助手",notes:"溫習筆記",checklist:"學習重點",worksheet:"隨機工作紙",resources:"網上學習資源",dictation:"默書工具",interactive:"互動學習",grade:"年級",all:"全部",search:"搜尋筆記…",fav:"收藏",read:"朗讀",stop:"停止",example:"例子",mistake:"常見錯誤",memory:"記憶法",vocab:"重要詞彙",progress:"完成進度",start:"開始",check:"檢查答案",hint:"提示",rest:"休息一下",skip:"跳過",replay:"再玩一次",next:"下一步",back:"返回",mood:"今日心情點呀？",moodGood:"精神好",moodOk:"一般",moodTired:"有啲攰",general:"一般模式",advanced:"進階模式",dark:"深色模式",fontSize:"字體大小",calm:"冷靜小站",breathe:"深呼吸",print:"列印",export:"匯出備份",import:"匯入備份",verified:"核實日期",free:"免費",external:"外部連結，會離開本站並開新頁",contentNote:"介面三語齊全；科目筆記內容以繁體中文為主，簡體／英文版內容逐步補上，唔會扮齊全。",elective:"校本選修（各校不同，唔係必修）",core:"核心科目",wellDone:"做得好！",tryAgain:"好接近啦，睇下提示再試。",stars:"成就星（只升不跌）",todaySteps:"今日只做 3 小步",soundCheck:"聲音檢查",testSound:"試聽聲音",offline:"首次開啟需要網絡；之後核心功能可離線使用。",noAds:"冇廣告・免費・任何人可用",worksheetPrint:"列印工作紙",answerPrint:"列印答案紙",questionCount:"題數",difficulty:"難度",easy:"基礎",challenge:"挑戰",mixed:"混合",submit:"交卷檢查",scoreNote:"呢個係練習回饋，唔係學校分數。",dictPaste:"貼上默書範圍（用逗號、換行或空格分隔）",dictStart:"開始默書",dictCheck:"逐字對照",mask:"遮字練習",scaffold:"句子鷹架",wordBank:"詞彙銀行",voiceInput:"語音輸入",voiceUnsupported:"呢部裝置唔支援語音輸入，可以打字代替。",focusMode:"專注模式（一屏一件事）",reduceMotion:"減少動畫",softColor:"柔和配色",highContrast:"高對比",readingRuler:"閱讀尺／逐行高亮",bigText:"特大字",lineSpacing:"行距字距加大",boldKeywords:"重點詞加粗底線",slowRead:"朗讀慢速",soundOff:"關閉音效",restReminder:"溫和休息提醒",previewNext:"預告下一步",byok:"自帶 AI Key（最多 5 槽）",localCheck:"本機檢查（唔係 AI 評分）",previewSend:"傳送前預覽確認",personalWarn:"偵測到可能有個人資料，請刪走姓名／學校等資料先傳送。",filterSubject:"按科目",filterType:"按玩法",match:"配對",order:"排序",classify:"分類",scenario:"情境抉擇",sim:"模擬器",play:"開始玩",howTo:"玩法",hint1:"提示一",hint2:"提示二（例子）",hint3:"逐步引導",timerOff:"無限時（預設）",parentNote:"唔排名、唔同其他學生比較；資料只存呢部裝置。",usedSupport:"用緊嘅支援設定",needPractice:"可以多啲練習嘅地方",completed:"已完成",version:"版本",updateLater:"稍後",updateNow:"更新",close:"關閉",save:"儲存",keyNote:"Key 只存呢部裝置，絕不上傳我哋後端；匯出備份會剔除 Key；費用自付。本地 Ollama／LM Studio 私隱優先推薦；免費唔綁卡優先。",aiFail:"AI 連唔到，已降級用本機檢查，唔會彈付費升級。",writing:"作文／開放題本機檢查",keywords:"關鍵詞（逗號分隔）",chars:"字數",paras:"段落",sentences:"句子"},
"zh-Hans":{app:"初中全科学习站",tagline:"S1–S3 全科温习・工作纸・默书・小游戏",home:"首页",subjects:"科目",games:"小游戏大厅",review:"重温清单",settings:"设置",support:"我需要…（学习支援）",parent:"家长／教师一页纸",ai:"AI 改卷助手",notes:"温习笔记",checklist:"学习重点",worksheet:"随机工作纸",resources:"网上学习资源",dictation:"默书工具",interactive:"互动学习",grade:"年级",all:"全部",search:"搜寻笔记…",fav:"收藏",read:"朗读",stop:"停止",example:"例子",mistake:"常见错误",memory:"记忆法",vocab:"重要词汇",progress:"完成进度",start:"开始",check:"检查答案",hint:"提示",rest:"休息一下",skip:"跳过",replay:"再玩一次",next:"下一步",back:"返回",mood:"今天心情怎样？",moodGood:"精神好",moodOk:"一般",moodTired:"有点累",general:"一般模式",advanced:"进阶模式",dark:"深色模式",fontSize:"字体大小",calm:"冷静小站",breathe:"深呼吸",print:"打印",export:"汇出备份",import:"汇入备份",verified:"核实日期",free:"免费",external:"外部链接，会离开本站并开新页",contentNote:"界面三语齐全；科目笔记内容以繁体中文为主，简体／英文版内容逐步补上，不会假装齐全。",elective:"校本选修（各校不同，不是必修）",core:"核心科目",wellDone:"做得好！",tryAgain:"很接近了，看提示再试。",stars:"成就星（只升不跌）",todaySteps:"今天只做 3 小步",soundCheck:"声音检查",testSound:"试听声音",offline:"首次开启需要网络；之后核心功能可离线使用。",noAds:"无广告・免费・任何人可用",worksheetPrint:"打印工作纸",answerPrint:"打印答案纸",questionCount:"题数",difficulty:"难度",easy:"基础",challenge:"挑战",mixed:"混合",submit:"交卷检查",scoreNote:"这是练习反馈，不是学校分数。",dictPaste:"贴上默书范围（用逗号、换行或空格分隔）",dictStart:"开始默书",dictCheck:"逐字对照",mask:"遮字练习",scaffold:"句子鹰架",wordBank:"词汇银行",voiceInput:"语音输入",voiceUnsupported:"这部装置不支持语音输入，可以打字代替。",focusMode:"专注模式（一屏一件事）",reduceMotion:"减少动画",softColor:"柔和配色",highContrast:"高对比",readingRuler:"阅读尺／逐行高亮",bigText:"特大字",lineSpacing:"行距字距加大",boldKeywords:"重点词加粗底线",slowRead:"朗读慢速",soundOff:"关闭音效",restReminder:"温和休息提醒",previewNext:"预告下一步",byok:"自带 AI Key（最多 5 槽）",localCheck:"本机检查（不是 AI 评分）",previewSend:"传送前预览确认",personalWarn:"侦测到可能有个人资料，请删走姓名／学校等资料先传送。",filterSubject:"按科目",filterType:"按玩法",match:"配对",order:"排序",classify:"分类",scenario:"情境抉择",sim:"模拟器",play:"开始玩",howTo:"玩法",hint1:"提示一",hint2:"提示二（例子）",hint3:"逐步引导",timerOff:"无时限（预设）",parentNote:"不排名、不与其他学生比较；资料只存这部装置。",usedSupport:"正在使用的支援设置",needPractice:"可以多练习的地方",completed:"已完成",version:"版本",updateLater:"稍后",updateNow:"更新",close:"关闭",save:"储存",keyNote:"Key 只存这部装置，绝不上载我们的后端；汇出备份会剔除 Key；费用自付。本地 Ollama／LM Studio 私隐优先推荐；免费不绑卡优先。",aiFail:"AI 连不到，已降级用本机检查，不会弹付费升级。",writing:"作文／开放题本机检查",keywords:"关键词（逗号分隔）",chars:"字数",paras:"段落",sentences:"句子"},
"en":{app:"JuniorQuest HK",tagline:"S1–S3 all subjects: notes, worksheets, dictation & mini-games",home:"Home",subjects:"Subjects",games:"Game Hall",review:"Review List",settings:"Settings",support:"I need… (learning support)",parent:"Parent / Teacher One-Pager",ai:"AI Marking Helper",notes:"Revision Notes",checklist:"Key Points",worksheet:"Random Worksheet",resources:"Online Resources",dictation:"Dictation Tool",interactive:"Interactive Learning",grade:"Grade",all:"All",search:"Search notes…",fav:"Favourite",read:"Read aloud",stop:"Stop",example:"Example",mistake:"Common mistake",memory:"Memory tip",vocab:"Key vocabulary",progress:"Progress",start:"Start",check:"Check answers",hint:"Hint",rest:"Take a rest",skip:"Skip",replay:"Play again",next:"Next step",back:"Back",mood:"How do you feel today?",moodGood:"Energetic",moodOk:"Okay",moodTired:"A bit tired",general:"Standard mode",advanced:"Advanced mode",dark:"Dark mode",fontSize:"Font size",calm:"Calm Corner",breathe:"Deep breathing",print:"Print",export:"Export backup",import:"Import backup",verified:"Verified on",free:"Free",external:"External link — opens a new tab and leaves this site",contentNote:"The interface is fully trilingual. Subject notes are mainly in Traditional Chinese for now; Simplified Chinese / English content will be added gradually — we will not pretend it is complete.",elective:"School-based electives (vary by school, not compulsory)",core:"Core subjects",wellDone:"Well done!",tryAgain:"Very close — check the hint and try again.",stars:"Achievement stars (only go up)",todaySteps:"Just 3 small steps today",soundCheck:"Sound check",testSound:"Test sound",offline:"First visit needs internet; core features then work offline.",noAds:"No ads · Free · For everyone",worksheetPrint:"Print worksheet",answerPrint:"Print answer sheet",questionCount:"Questions",difficulty:"Difficulty",easy:"Basic",challenge:"Challenge",mixed:"Mixed",submit:"Check my answers",scoreNote:"This is practice feedback, not a school grade.",dictPaste:"Paste dictation scope (separate with commas, lines or spaces)",dictStart:"Start dictation",dictCheck:"Check character by character",mask:"Cover-and-recall practice",scaffold:"Sentence scaffolds",wordBank:"Word bank",voiceInput:"Voice input",voiceUnsupported:"Voice input is not supported on this device — typing works instead.",focusMode:"Focus mode (one thing per screen)",reduceMotion:"Reduce motion",softColor:"Soft colours",highContrast:"High contrast",readingRuler:"Reading ruler / line highlight",bigText:"Extra-large text",lineSpacing:"Wider line & letter spacing",boldKeywords:"Bold + underline key words",slowRead:"Slower read-aloud",soundOff:"Turn sound effects off",restReminder:"Gentle rest reminders",previewNext:"Preview what happens next",byok:"Bring your own AI key (up to 5 slots)",localCheck:"On-device check (not AI grading)",previewSend:"Preview before sending",personalWarn:"Possible personal data detected. Please remove names / school details before sending.",filterSubject:"By subject",filterType:"By game type",match:"Matching",order:"Ordering",classify:"Classifying",scenario:"Scenario choices",sim:"Simulator",play:"Play",howTo:"How to play",hint1:"Hint 1",hint2:"Hint 2 (example)",hint3:"Step-by-step guide",timerOff:"No time limit (default)",parentNote:"No ranking and no comparison with other students. Data stays on this device.",usedSupport:"Support settings in use",needPractice:"Areas for a bit more practice",completed:"Completed",version:"Version",updateLater:"Later",updateNow:"Update",close:"Close",save:"Save",keyNote:"Keys stay on this device only and are never uploaded to our backend. Backups exclude keys. You pay your own usage. Local Ollama / LM Studio recommended first for privacy; free no-card options first.",aiFail:"AI could not connect, so we fell back to the on-device check. No paid upgrade prompts.",writing:"Writing / open-question on-device check",keywords:"Keywords (comma separated)",chars:"Characters",paras:"Paragraphs",sentences:"Sentences"}
};

// ---- v1.1 純邏輯 ----
function jqSeededRandom(seed){ let a=(seed>>>0)||1; return function(){ a|=0; a=(a+0x6D2B79F5)|0; let t=Math.imul(a^(a>>>15),1|a); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296;};}
function jqTeacherCode(subIdx,grade,count,seed){
const body=[subIdx,grade,count,seed%100000].map(n=>n.toString(36).toUpperCase().padStart(2,"0")).join("");
let sum=0; for(const c of body)sum+=c.charCodeAt(0);
return "JQ-"+body+"-"+(sum%36).toString(36).toUpperCase();
}
function jqParseTeacherCode(code){
const m=String(code||"").trim().toUpperCase().match(/^JQ-([0-9A-Z]{8})-([0-9A-Z])$/); if(!m)return null;
let sum=0; for(const c of m[1])sum+=c.charCodeAt(0);
if((sum%36).toString(36).toUpperCase()!==m[2])return null;
const p=i=>parseInt(m[1].slice(i,i+2),36);
const r={subIdx:p(0),grade:p(2),count:p(4),seed:parseInt(m[1].slice(6,8),36)};
if(r.subIdx>16||r.grade<0||r.grade>3||r.count<1||r.count>30)return null;
return r;
}
function jqPlanDays(examISO,todayISO,subjectIds,mood){
if(!examISO||!subjectIds||!subjectIds.length)return [];
const today=new Date(todayISO+"T00:00:00"), exam=new Date(examISO+"T00:00:00");
let days=Math.round((exam-today)/86400000); if(days<0)days=0;
const total=Math.min(days+1,14), count=mood==="tired"?5:mood==="good"?15:10;
const kinds=["notes","worksheet","game"];
const out=[];
for(let d=0;d<total;d++){
const date=new Date(today); date.setDate(date.getDate()+d);
const steps=[0,1,2].map(i=>({subject:subjectIds[(d*3+i)%subjectIds.length],kind:kinds[i],count:i===1?count:1}));
out.push({date:date.toISOString().slice(0,10),steps});
}
return out;
}
function jqNextCard(card,known,todayISO){
const stage=known?Math.min((card&&card.stage||0)+1,3):0;
const days=[1,3,7,7][stage];
const d=new Date(todayISO+"T00:00:00"); d.setDate(d.getDate()+days);
return {stage,due:d.toISOString().slice(0,10)};
}
function jqSearchAll(data,query){
const q=String(query||"").trim().toLowerCase(); if(q.length<1)return [];
const out=[];
data.subjects.forEach(s=>{
s.grades.forEach((notes,gi)=>notes.forEach(n=>{
const hay=(n.title+" "+n.points.join(" ")+" "+n.vocab.join(" ")+" "+n.example).toLowerCase();
if(hay.includes(q))out.push({type:"note",subject:s.id,grade:gi+1,title:n.title,snippet:n.points[0],hash:"#\/subject\/"+s.id+"\/notes"});
n.vocab.forEach(v=>{ if(v.toLowerCase().includes(q))out.push({type:"vocab",subject:s.id,grade:gi+1,title:v,snippet:n.title,hash:"#\/subject\/"+s.id+"\/dictation"});});
}));
if((s.game.name+" "+s.game.how).toLowerCase().includes(q))out.push({type:"game",subject:s.id,grade:0,title:s.game.name,snippet:s.game.how,hash:"#\/play\/"+s.id});
if(s.game2&&(s.game2.name+" "+s.game2.how).toLowerCase().includes(q))out.push({type:"game",subject:s.id,grade:0,title:s.game2.name,snippet:s.game2.how,hash:"#\/play2\/"+s.id});
});
(data.resources||[]).forEach(r=>{ if((r.title+" "+r.src).toLowerCase().includes(q))out.push({type:"resource",subject:(r.subs==="all"?"chi":r.subs[0]),grade:0,title:r.title,snippet:r.src,hash:"#\/subject\/"+(r.subs==="all"?"chi":r.subs[0])+"\/resources"});});
return out.slice(0,60);
}
function jqWeeklyReport(activity,todayISO,needLabels){
const since=new Date(todayISO+"T00:00:00"); since.setDate(since.getDate()-6);
const week=(activity||[]).filter(a=>new Date(a.d+"T00:00:00")>=since);
const by={}; week.forEach(a=>{by[a.type]=(by[a.type]||0)+1;});
const names={worksheet:"工作紙",game:"小遊戲",dictation:"默書",flashcard:"閃卡重溫",notes:"睇筆記"};
const lines=["過去 7 日"];
const parts=Object.keys(by).map(k=>(names[k]||k)+" "+by[k]+" 次");
lines.push(parts.length?"完成："+parts.join("、")+"。":"今週暫時未有紀錄，可以由一篇短筆記開始。");
lines.push(needLabels&&needLabels.length?"下一步建議多練習："+needLabels.slice(0,3).join("、")+"（已排入 1/3/7 日重溫）。":"下一步：揀一科做 3 小步，慢慢嚟。");
lines.push("唔排名、唔同其他學生比較；資料只存裝置。");
return lines.join("\n");
}
const JQ_RUBRICS={
chi:{name:"中文作文準則",criteria:["內容切題、有中心思想","結構分段、開頭結尾呼應","詞彙準確、善用修辭","句子通順、標點正確"]},
eng:{name:"English writing rubric",criteria:["Ideas relevant to the task","Clear paragraphs and linking words","Accurate vocabulary range","Grammar and punctuation control"]},
sci:{name:"科學短答準則",criteria:["概念正確、用詞準確","有證據或例子支持","因果關係交代清楚","結論扣連問題"]},
general:{name:"通用開放題準則",criteria:["回應問題重點","理由同例子齊全","組織條理分明","表達清楚易明"]}
};
function jqRubricPrompt(rubricKey,text){
const r=JQ_RUBRICS[rubricKey]||JQ_RUBRICS.general;
return "請按以下準則俾溫和、具體嘅改進建議，唔好俾分數或等級，唔好扮學校評分：\n"+r.criteria.map((c,i)=>(i+1)+". "+c).join("\n")+"\n\n學生答案：\n"+text;
}
function jqGame2Questions(questions,subject,grade,count,seed){
const pool=questions.filter(q=>q.subject===subject&&(grade===0||q.grade===grade)&&q.options);
return jqShuffle(pool,jqSeededRandom(seed||42)).slice(0,Math.min(count||6,pool.length));
}
const JQ_I18N_V11={
"zh-Hant":{planner:"溫習計劃器",flashcards:"閃卡重溫",searchAll:"全站搜尋",teacher:"教師派卷碼",weekly:"家長一分鐘週報",summary:"摘要（唔係全譯）",game2:"第二款遊戲",copy:"複製",examDate:"考試日期",makePlan:"排計劃",enterCode:"入派卷碼",makeCode:"生成派卷碼",rubric:"評分準則範本",know:"記得",notYet:"未記得，再嚟",flip:"反轉睇答案",dueToday:"今日要重溫",contentNote:"介面三語齊全；筆記有繁體全文加簡體／英文摘要（摘要唔係全譯），唔會扮齊全。"},
"zh-Hans":{planner:"温习计划器",flashcards:"闪卡重温",searchAll:"全站搜寻",teacher:"教师派卷码",weekly:"家长一分钟周报",summary:"摘要（不是全译）",game2:"第二款游戏",copy:"复制",examDate:"考试日期",makePlan:"排计划",enterCode:"输入派卷码",makeCode:"生成派卷码",rubric:"评分准则范本",know:"记得",notYet:"未记得，再来",flip:"翻转看答案",dueToday:"今日要重温",contentNote:"界面三语齐全；笔记有繁体全文加简体／英文摘要（摘要不是全译），不会假装齐全。"},
"en":{planner:"Revision planner",flashcards:"Flashcard review",searchAll:"Search everything",teacher:"Teacher worksheet code",weekly:"One-minute parent weekly report",summary:"Summary (not a full translation)",game2:"Second game",copy:"Copy",examDate:"Exam date",makePlan:"Make plan",enterCode:"Enter worksheet code",makeCode:"Create worksheet code",rubric:"Marking rubric template",know:"I remember",notYet:"Not yet, again",flip:"Flip for answer",dueToday:"Due today",contentNote:"Interface in three languages; notes have full Traditional Chinese plus Simplified/English summaries (summaries, not full translations)."}
};
Object.keys(JQ_I18N_V11).forEach(l=>Object.assign(JQ_I18N[l],JQ_I18N_V11[l]));


// ---- v1.2 純邏輯 ----
function jqNormAns(s){ return String(s||"").trim().toLowerCase().replace(/[\s，。、；：！？,.!?;:'"「」『』（）()]/g,""); }
function jqGradeQuestion(q,ans){
  if(!q)return {ok:false,partial:0,total:1};
  if(q.kind==="fill"){
    const a=jqNormAns(ans); const ok=(q.accept||[q.answerText]).some(x=>jqNormAns(x)===a);
    return {ok,partial:ok?1:0,total:1};
  }
  if(q.kind==="match"){
    const picks=ans||{}; const correct=q.pairs.filter((p,i)=>picks[i]===p[1]).length;
    return {ok:correct===q.pairs.length,partial:correct,total:q.pairs.length};
  }
  if(q.kind==="order"){
    const picks=ans||{}; const correct=q.items.filter((_,i)=>+picks[i]===i+1).length;
    return {ok:correct===q.items.length,partial:correct,total:q.items.length};
  }
  if(q.kind==="short"){
    const text=String(ans||""); const hits=(q.keywords||[]).filter(k=>text.toLowerCase().includes(String(k).toLowerCase()));
    const need=Math.max(1,Math.ceil((q.keywords||[]).length/2));
    return {ok:hits.length>=need,partial:hits.length,total:(q.keywords||[]).length,hits,need,note:"本機關鍵詞檢查，唔係 AI 評分"};
  }
  const ok=ans===q.answer; return {ok,partial:ok?1:0,total:1};
}
function jqAnswerText(q){
  if(q.kind==="fill")return q.answerText;
  if(q.kind==="match")return q.pairs.map(p=>p[0]+" → "+p[1]).join("；");
  if(q.kind==="order")return q.items.map((x,i)=>(i+1)+". "+x).join("；");
  if(q.kind==="short")return "參考重點（提到關鍵詞："+(q.keywords||[]).join("、")+"）："+q.explain;
  return "ABCD"[q.answer]+". "+q.options[q.answer];
}
const JQ_WRONG_CAUSE={mc:"概念未清",fill:"詞彙未記熟",match:"概念關係未清",order:"步驟次序未清",short:"表達組織要練習",scenario:"應用情境要練習"};
function jqWrongCause(kind){ return JQ_WRONG_CAUSE[kind]||"概念未清"; }
function jqRecordAttempt(attempts,q,ok){
  const a=attempts||{}; const k=q.subject+"|"+q.topic;
  const cur=a[k]||{subject:q.subject,topic:q.topic,ok:0,total:0,causes:{}};
  cur.total++; if(ok)cur.ok++; else {const c=jqWrongCause(q.kind); cur.causes[c]=(cur.causes[c]||0)+1;}
  a[k]=cur; return a;
}
function jqMastery(attempts,subjects,done){
  return (subjects||[]).map(s=>{
    const rows=Object.values(attempts||{}).filter(r=>r.subject===s.id);
    const ok=rows.reduce((x,r)=>x+r.ok,0), total=rows.reduce((x,r)=>x+r.total,0);
    const weak=rows.filter(r=>r.total>r.ok).sort((a,b)=>(b.total-b.ok)-(a.total-a.ok)).slice(0,3)
      .map(r=>({topic:r.topic,cause:Object.entries(r.causes||{}).sort((a,b)=>b[1]-a[1])[0]?.[0]||"概念未清",ok:r.ok,total:r.total}));
    const status=total===0?"未開始":(total>=6&&ok/total>=0.75)?"漸穩":"練習中";
    const next=weak.length?("溫返「"+weak[0].topic+"」筆記，再玩小遊戲鞏固")
      :total===0?"由一篇短筆記開始":"做一份工作紙或閃卡重溫保持手感";
    return {subject:s.id,status,ok,total,weak,next};
  });
}
function jqMigrateProfiles(oldState){
  const base=oldState&&typeof oldState==="object"?oldState:{};
  return {active:"p1",profiles:{p1:{name:"學生 1",state:base}}};
}
function jqOfflinePack(subject,questions){
  const lines=[subject.name["zh-Hant"]+" 離線溫習包（JuniorQuest HK）","首次開啟需要網絡；呢個檔案下載後可離線睇。",""];
  subject.grades.forEach((notes,gi)=>{ lines.push("== S"+(gi+1)+" ==");
    notes.forEach(n=>{ lines.push("【"+n.title+"】"); n.points.forEach(p=>lines.push("• "+p));
      lines.push("例子："+n.example,"常見錯誤："+n.mistake,"記憶法："+n.memory,"詞彙："+n.vocab.join("、"),""); }); });
  lines.push("== 練習題（答案喺最後）==");
  (questions||[]).forEach((q,i)=>{ lines.push((i+1)+". [S"+q.grade+" "+q.topic+"] "+q.q);
    if(q.options)q.options.forEach((o,oi)=>lines.push("   "+"ABCD"[oi]+". "+o));
    if(q.pairs)q.pairs.forEach(p=>lines.push("   "+p[0]+" → ？（"+q.pairs.map(x=>x[1]).join("／")+"）"));
    if(q.items)q.items.forEach(x=>lines.push("   □ "+x)); });
  lines.push("","== 答案 ==");
  (questions||[]).forEach((q,i)=>lines.push((i+1)+". "+jqAnswerText(q)+"｜"+q.explain));
  const text=lines.join("\n");
  return {text,bytes:new TextEncoder().encode(text).length};
}
function jqDictationSets(subject){
  const sets=[];
  subject.grades.forEach((notes,gi)=>notes.forEach(n=>sets.push({grade:gi+1,title:n.title,words:n.vocab.slice()})));
  return sets;
}
const JQ_TRANSITION={
  checklist:["認識新學校環境同課室位置","試行一次返學路線，預留充足時間","準備書包、文具同水樽清單","練習自己記錄功課同交功課日期","認識求助方法：班主任、社工、家長","保持睡眠同早餐習慣，慢慢適應新節奏","參加一項課外活動，認識新朋友"],
  interests:[["喜歡閱讀寫作","中國語文、英文、中國歷史、歷史"],["喜歡數字邏輯","數學、物理、經濟、資訊及通訊科技"],["喜歡實驗探究","物理、化學、生物、綜合科學"],["喜歡社會議題","地理、經濟、公民與社會發展、歷史"],["喜歡創作設計","視覺藝術、設計與應用科技、音樂"],["喜歡運動健康","體育、生物、健康管理與社會關懷"],["喜歡商業科技","企業會計與財務概論、資訊及通訊科技、經濟"]]
};
function jqFeedbackText(subjectName,noteTitle,type,desc){
  return ["【JuniorQuest HK 內容校對回饋】","科目："+subjectName,"筆記："+noteTitle,"類型："+type,"說明："+desc,
  "（呢段文字由裝置本機生成，唔會自動傳送；請自行複製俾老師／家長／開發者。）"].join("\n");
}
const JQ_I18N_V12={
"zh-Hant":{mastery:"掌握度地圖",mock:"模擬卷模式",transition:"升中銜接・選科探索",guide:"教師／家長指南",feedback:"內容校對回饋",profiles:"學生檔案",offlinePack:"逐科離線包",diagram:"課題圖解（文字版在下）",wordSets:"默書詞庫（按科年級）",a11y:"無障礙審核摘要",fillQ:"填充題",matchQ:"配對題",orderQ:"排序題",shortQ:"短答題",scenarioQ:"情境題",mcQ:"選擇題"},
"zh-Hans":{mastery:"掌握度地图",mock:"模拟卷模式",transition:"升中衔接・选科探索",guide:"教师／家长指南",feedback:"内容校对回馈",profiles:"学生档案",offlinePack:"逐科离线包",diagram:"课题图解（文字版在下）",wordSets:"默书词库（按科年级）",a11y:"无障碍审核摘要",fillQ:"填充题",matchQ:"配对题",orderQ:"排序题",shortQ:"短答题",scenarioQ:"情境题",mcQ:"选择题"},
"en":{mastery:"Mastery Map",mock:"Mock Paper Mode",transition:"Transition & Subject Exploration",guide:"Teacher / Parent Guide",feedback:"Content Feedback",profiles:"Student Profiles",offlinePack:"Offline Subject Packs",diagram:"Topic diagram (text version below)",wordSets:"Dictation word sets by subject & grade",a11y:"Accessibility audit summary",fillQ:"Fill in the blank",matchQ:"Matching",orderQ:"Ordering",shortQ:"Short answer",scenarioQ:"Scenario",mcQ:"Multiple choice"}
};
Object.keys(JQ_I18N_V12).forEach(l=>Object.assign(JQ_I18N[l],JQ_I18N_V12[l]));

const JQ_I18N_V13={
"zh-Hant":{subjects:"科目",me:"我",oneByOne:"一題一屏（專注）",printLarge:"列印大字版",welcome:"歡迎嚟到 JuniorQuest",welcomeSteps:"三步開始：①揀年級 ②揀一科 ③睇筆記、做工作紙或玩遊戲。隨時可以休息，唔會扣星。",startNow:"開始啦",tools:"學習工具",coreSubjects:"核心科目",electiveSubjects:"校本選修科目",emptyReview:"重溫清單暫時係空嘅，好好休息，或者玩一個小遊戲。",prevQ:"上一題",nextQ:"下一題",questionProgress:"第 {a} / {b} 題",howToPlay:"玩法",gradeLabel:"年級",progressRing:"學習進度",keyPoints:"重點",printHint:"列印時會自動隱藏導航同按鈕；大字版適合閱讀需要。"},
"zh-Hans":{subjects:"科目",me:"我",oneByOne:"一题一屏（专注）",printLarge:"打印大字版",welcome:"欢迎来到 JuniorQuest",welcomeSteps:"三步开始：①选年级 ②选一科 ③看笔记、做工作纸或玩游戏。随时可以休息，不会扣星。",startNow:"开始啦",tools:"学习工具",coreSubjects:"核心科目",electiveSubjects:"校本选修科目",emptyReview:"温习清单暂时是空的，好好休息，或者玩一个小游戏。",prevQ:"上一题",nextQ:"下一题",questionProgress:"第 {a} / {b} 题",howToPlay:"玩法",gradeLabel:"年级",progressRing:"学习进度",keyPoints:"重点",printHint:"打印时会自动隐藏导航和按钮；大字版适合阅读需要。"},
"en":{subjects:"Subjects",me:"Me",oneByOne:"One question per screen (focus)",printLarge:"Large-print version",welcome:"Welcome to JuniorQuest",welcomeSteps:"Start in 3 steps: 1) pick your grade 2) pick a subject 3) read notes, do a worksheet or play a game. Rest anytime — stars never go down.",startNow:"Start",tools:"Learning tools",coreSubjects:"Core subjects",electiveSubjects:"School-based electives",emptyReview:"Your review list is empty for now. Rest well, or play a mini-game.",prevQ:"Previous",nextQ:"Next",questionProgress:"Question {a} of {b}",howToPlay:"How to play",gradeLabel:"Grade",progressRing:"Learning progress",keyPoints:"Key points",printHint:"Navigation and buttons hide automatically when printing; large print suits reading needs."}
};
Object.keys(JQ_I18N_V13).forEach(l=>Object.assign(JQ_I18N[l],JQ_I18N_V13[l]));

// ---- v1.4 深度學習 ----
const JQ_I18N_V14={
"zh-Hant":{deep:"深度學習",reading:"閱讀理解專區",mathSteps:"數學步驟解題台",lab:"科學虛擬實驗室",geoMap:"地理互動地圖",historyCards:"歷史人物事件卡",codeLab:"編程沙盒",shadow:"跟讀練習",badges:"成就徽章",coop:"雙人合作模式",printPack:"學期列印包",backupQr:"備份遷移 QR",searchHint:"可打中文、英文、粵拼或拼音，例：比喻、beiyu、bi yu、equation"},
"zh-Hans":{deep:"深度学习",reading:"阅读理解专区",mathSteps:"数学步骤解题台",lab:"科学虚拟实验室",geoMap:"地理互动地图",historyCards:"历史人物事件卡",codeLab:"编程沙盒",shadow:"跟读练习",badges:"成就徽章",coop:"双人合作模式",printPack:"学期打印包",backupQr:"备份迁移 QR",searchHint:"可打中文、英文、粤拼或拼音，例：比喻、beiyu、bi yu、equation"},
"en":{deep:"Deep Learning",reading:"Reading Comprehension",mathSteps:"Maths Step Solver",lab:"Virtual Science Lab",geoMap:"Interactive Geography Map",historyCards:"History People & Events",codeLab:"Coding Sandbox",shadow:"Shadowing Practice",badges:"Achievement Badges",coop:"Two-Player Co-op",printPack:"Term Print Pack",backupQr:"Backup Transfer QR",searchHint:"Search in Chinese, English, Jyutping or Pinyin, e.g. 比喻, beiyu, bi yu, equation"}};
Object.keys(JQ_I18N_V14).forEach(l=>Object.assign(JQ_I18N[l],JQ_I18N_V14[l]));
// 粵拼/拼音對照（常用學習詞；搜尋時把羅馬字查詢映射返中文詞再搵）
const JQ_ROMAN={"beiyu":"比喻","bei6jyu6":"比喻","biyu":"比喻","fangcheng":"方程","fong4cing4":"方程","equation":"方程","shidi":"濕地","sap1dei6":"濕地","wetland":"濕地","yusuan":"預算","jyu6syun3":"預算","budget":"預算","guanghe":"光合作用","gwong1hap6":"光合作用","photosynthesis":"光合作用","lishi":"歷史","lik6si2":"歷史","history":"歷史","dili":"地理","dei6lei5":"地理","geography":"地理","yingyu":"英文","jing1man4":"英文","english":"英文","shuxue":"數學","sou3hok6":"數學","maths":"數學","math":"數學","kexue":"科學","fo1hok6":"科學","science":"科學","yinyue":"音樂","jam1ngok6":"音樂","music":"音樂","tiyu":"體育","tai2juk6":"體育","putonghua":"普通話","pou2tung1waa2":"普通話","mandarin":"普通話","biancheng":"編程","pin1cing4":"編程","coding":"編程","yuedu":"閱讀","jyut6duk6":"閱讀","reading":"閱讀","cihui":"詞彙","ci4wui6":"詞彙","vocabulary":"詞彙","huanbao":"環保","waan4bou2":"環保","qihou":"氣候","hei3hau6":"氣候","climate":"氣候","ditu":"地圖","dei6tou4":"地圖","map":"地圖","baifenlv":"百分率","baak3fan6leot6":"百分率","percentage":"百分率","jihe":"幾何","gei2ho4":"幾何","geometry":"幾何","shiyan":"實驗","sat6jim6":"實驗","experiment":"實驗","renwu":"人物","jan4mat6":"人物","shijian":"事件","si6gin6":"事件","zongjiao":"宗教","zung1gaau3":"宗教","shangye":"商業","soeng1jip6":"商業","business":"商業","sheji":"設計","cit3gai3":"設計","design":"設計","shiyi":"視藝","si6ngai6":"視藝","jiankang":"健康","gin6hong1":"健康","health":"健康","gongmin":"公民","gung1man4":"公民","jingji":"經濟","ging1zai3":"經濟","economy":"經濟","shehui":"社會","se5wui2":"社會","society":"社會","zhongguo":"中國","zung1gwok3":"中國","china":"中國","xianggang":"香港","hoeng1gong2":"香港","hongkong":"香港"};
function jqRomanToChinese(q){const k=String(q||"").toLowerCase().replace(/[\s\-']/g,"");return JQ_ROMAN[k]||null;}
function jqSearchSmart(data,query){
  const q=String(query||"").trim(); if(!q)return[];
  let out=jqSearchAll(data,q);
  const zh=jqRomanToChinese(q);
  if(zh&&zh!==q){const seen=new Set(out.map(x=>x.type+x.subject+x.title));
    jqSearchAll(data,zh).forEach(x=>{const k=x.type+x.subject+x.title;if(!seen.has(k)){seen.add(k);out.push(x);}});}
  // 英文：搜筆記英文摘要同科目英文名
  const ql=q.toLowerCase();
  if(/^[a-z0-9 ]+$/.test(ql)&&ql.length>=3){
    data.subjects.forEach(s=>{const en=(s.name.en||"").toLowerCase();
      if(en.includes(ql))out.push({type:"note",subject:s.id,grade:0,title:s.name.en,snippet:s.name["zh-Hant"],hash:"#/subject/"+s.id+"/notes"});
      s.grades.forEach((notes,gi)=>notes.forEach(n=>{const sum=(n.summary&&n.summary.en||"").toLowerCase();
        if(sum.includes(ql))out.push({type:"note",subject:s.id,grade:gi+1,title:n.title,snippet:n.summary.en,hash:"#/subject/"+s.id+"/notes"});}));});
  }
  const seen2=new Set();return out.filter(x=>{const k=x.type+x.subject+x.title+x.grade;if(seen2.has(k))return false;seen2.add(k);return true;}).slice(0,60);
}
// 成就徽章（只升不跌：由累積紀錄推導，唔排名唔比較）
function jqBadges(S){
  const done=Object.values(S.done||{}).filter(Boolean).length;
  const games=Object.keys(S.gameDone||{}).length+Object.keys(S.game2Done||{}).length;
  const favs=(S.favs||[]).length, sheets=S.sheetDone||0, mocks=S.mockDone||0;
  const acts=(S.activity||[]);const byType=t=>acts.filter(a=>a.type===t).length;
  const defs=[
    ["first-note","📒","第一步","剔好第一個學習重點",done>=1],["notes-10","📚","溫習達人","剔好 10 個學習重點",done>=10],
    ["notes-30","🎓","全科探索者","剔好 30 個學習重點",done>=30],["fav-5","⭐","收藏家","收藏 5 篇筆記",favs>=5],
    ["sheet-1","📝","工作紙新手","完成 1 份工作紙",sheets>=1],["sheet-10","✏️","勤力練習","完成 10 份工作紙",sheets>=10],
    ["mock-1","🧭","模擬卷挑戰","完成 1 份模擬卷",mocks>=1],["game-5","🎲","遊戲探索","玩過 5 款小遊戲",games>=5],
    ["game-17","🏆","全科遊戲王","玩過 17 款小遊戲",games>=17],["card-5","🃏","閃卡朋友","重溫閃卡 5 次",byType("flashcard")>=5],
    ["dict-3","🎧","默書勇士","練習默書 3 次",byType("dictation")>=3],["deep-1","🔬","深度學習者","完成 1 個深度學習活動",byType("deep")>=1],
    ["deep-10","🚀","深度探索家","完成 10 個深度學習活動",byType("deep")>=10],["stars-50","🌟","星星收集家","累積 50 粒成就星",(S.stars||0)>=50],
    ["stars-200","💫","閃耀之星","累積 200 粒成就星",(S.stars||0)>=200]];
  return defs.map(([id,icon,name,desc,got])=>({id,icon,name,desc,got:!!got}));
}
// 編程沙盒解譯器：積木陣列 -> 逐步輸出；錯誤溫和指出邊一步
function jqCodeRun(blocks){
  const out=[],steps=[];let x=0,y=0,dir=0;const dirs=["北","東","南","西"];
  const list=Array.isArray(blocks)?blocks:[];
  for(let i=0;i<list.length;i++){const b=list[i];
    if(b==="forward"){if(dir===0)y++;else if(dir===1)x++;else if(dir===2)y--;else x--;steps.push("第 "+(i+1)+" 步：向前行，位置 ("+x+", "+y+")");}
    else if(b==="left"){dir=(dir+3)%4;steps.push("第 "+(i+1)+" 步：向左轉，而家面向"+dirs[dir]);}
    else if(b==="right"){dir=(dir+1)%4;steps.push("第 "+(i+1)+" 步：向右轉，而家面向"+dirs[dir]);}
    else if(typeof b==="string"&&b.startsWith("say:")){const m=b.slice(4);out.push(m);steps.push("第 "+(i+1)+" 步：講「"+m+"」");}
    else if(typeof b==="string"&&b.startsWith("repeat:")){const n=parseInt(b.slice(7),10);
      if(!(n>=1&&n<=10))return{ok:false,error:"第 "+(i+1)+" 步「重複」次數要係 1–10，檢查下再試，唔緊要。",steps,out,x,y,dir:dirs[dir]};
      steps.push("第 "+(i+1)+" 步：重複 "+n+" 次（概念示範）");}
    else return{ok:false,error:"第 "+(i+1)+" 步唔識呢塊積木，試下換另一塊，慢慢嚟。",steps,out,x,y,dir:dirs[dir]};
  }
  return{ok:true,steps,out,x,y,dir:dirs[dir]};
}
// 備份遷移：剔 Key、預覽摘要、QR 用精簡版（只帶進度核心，太長就提示用檔案）
function jqBackupPreview(S){
  const clean=jqStripKeys(S);const json=JSON.stringify(clean);
  return{json,bytes:new Blob([json]).size,stars:S.stars||0,
    done:Object.values(S.done||{}).filter(Boolean).length,
    games:Object.keys(S.gameDone||{}).length,favs:(S.favs||[]).length,
    hasKey:JSON.stringify(S.apiKeys||[]).length>2&&!json.includes('"key":"')||false,
    keyStripped:!/"key"\s*:\s*"[^"]+"/.test(json)};
}
function jqBackupQrText(S){
  const core={v:1,stars:S.stars||0,grade:S.grade||1,done:S.done||{},favs:S.favs||[],
    gameDone:S.gameDone||{},game2Done:S.game2Done||{},sheetDone:S.sheetDone||0,mockDone:S.mockDone||0};
  const text="JQBACKUP1:"+btoa(unescape(encodeURIComponent(JSON.stringify(core))));
  return{text,bytes:text.length,fitsQr:text.length<=1800};
}
function jqParseBackupQr(text){
  const t=String(text||"").trim();if(!t.startsWith("JQBACKUP1:"))return null;
  try{const core=JSON.parse(decodeURIComponent(escape(atob(t.slice(10)))));
    if(core.v!==1)return null;return core;}catch(e){return null;}
}

// ---- v1.5 實用深化 ----
// 朗讀分句：先按句號，再按逗號/長度切，避免 iOS 長文單句截斷
function jqSplitSentences(text,maxLen){
  const max=maxLen||60;
  const raw=String(text||"").replace(/\s+/g," ").trim();
  if(!raw)return [];
  const parts=raw.split(/(?<=[。！？.!?；;])\s*/).filter(Boolean);
  const out=[];
  parts.forEach(p=>{
    let rest=p.trim();
    while([...rest].length>max){
      const chars=[...rest];
      let cut=-1;
      for(let i=Math.min(max,chars.length-1);i>Math.floor(max*0.4);i--){
        if("，、：,:".includes(chars[i])){cut=i+1;break;}
      }
      if(cut<0)cut=max;
      out.push(chars.slice(0,cut).join("").trim());
      rest=chars.slice(cut).join("").trim();
    }
    if(rest)out.push(rest);
  });
  return out.filter(Boolean);
}
function jqPickVoice(voices,lang){
  const list=voices||[];
  const pref={"zh-HK":["zh-hk","yue","zh-tw","zh"],"zh-TW":["zh-tw","zh-hk","zh"],"en-US":["en-us","en-gb","en"]}[lang]||[String(lang||"").toLowerCase()];
  for(const p of pref){
    const v=list.find(v=>v&&v.lang&&String(v.lang).toLowerCase().replace("_","-").startsWith(p));
    if(v)return v;
  }
  return null;
}
const JQ_S2T={"學習":"学习","詞彙":"词汇","重點":"重点","溫習":"温习","數學":"数学","科學":"科学","歷史":"历史","地理":"地理","經濟":"经济","社會":"社会","設計":"设计","視覺":"视觉","藝術":"艺术","體育":"体育","音樂":"音乐","普通話":"普通话","中國":"中国","語文":"语文","英文":"英文","商業":"商业","宗教":"宗教","生命":"生命","公民":"公民","資訊":"资讯","科技":"科技","生活":"生活","方程":"方程","比喻":"比喻","閱讀":"阅读","寫作":"写作","環境":"环境","氣候":"气候","實驗":"实验","觀察":"观察","結論":"结论","變量":"变量","預算":"预算","消費":"消费","儲蓄":"储蓄","健康":"健康","運動":"运动","節奏":"节奏","旋律":"旋律","構圖":"构图","色彩":"色彩","安全":"安全","網絡":"网络","編程":"编程","數據":"数据","圖表":"图表","地圖":"地图","方向":"方向","比例尺":"比例尺","人物":"人物","事件":"事件","因果":"因果","影響":"影响","政府":"政府","市場":"市场","價格":"价格","成本":"成本","盈利":"盈利","營養":"营养","均衡":"均衡","材料":"材料","結構":"结构","功能":"功能","創意":"创意","表達":"表达","組織":"组织","段落":"段落","連接詞":"连接词","開頭":"开头","結尾":"结尾","例子":"例子","錯誤":"错误","記憶":"记忆","詞性":"词性","修辭":"修辞","記敘":"记叙","說明":"说明","議論":"议论","抒情":"抒情"};
const JQ_CHAR_S={"學":"学","習":"习","詞":"词","彙":"汇","點":"点","溫":"温","數":"数","歷":"历","經":"经","濟":"济","會":"会","設":"设","計":"计","視":"视","覺":"觉","藝":"艺","體":"体","樂":"乐","話":"话","國":"国","語":"语","業":"业","資":"资","訊":"讯","環":"环","氣":"气","實":"实","驗":"验","觀":"观","結":"结","論":"论","變":"变","預":"预","費":"费","儲":"储","運":"运","動":"动","節":"节","構":"构","圖":"图","網":"网","絡":"络","編":"编","據":"据","圖":"图","場":"场","價":"价","營":"营","養":"养","結":"结","創":"创","達":"达","組":"组","織":"织","連":"连","開":"开","頭":"头","錯":"错","誤":"误","憶":"忆","辭":"辞","敘":"叙","說":"说","議":"议","個":"个","們":"们","這":"这","裡":"里","麼":"么","為":"为","與":"与","對":"对","時":"时","間":"间","題":"题","寫":"写","讀":"读","聽":"听","講":"讲","認":"认","識":"识","讓":"让","還":"还","進":"进","遠":"远","邊":"边","選":"选","適":"适","應":"应","當":"当","從":"从","來":"来","後":"后","發":"发","現":"现","長":"长","門":"门","問":"问","關":"关","係":"系","統":"统","萬":"万","億":"亿","錢":"钱","買":"买","賣":"卖","貨":"货","質":"质","產":"产","農":"农","醫":"医","藥":"药","衛":"卫","護":"护","環":"环","境":"境","灣":"湾","島":"岛","區":"区","縣":"县","鎮":"镇","鄉":"乡","廣":"广","東":"东","漢":"汉","灣":"湾","臺":"台","灣":"湾","書":"书","畫":"画","詩":"诗","詞":"词","歌":"歌","劇":"剧","戲":"戏","場":"场","館":"馆","員":"员","師":"师","導":"导","領":"领","隊":"队","員":"员","將":"将","軍":"军","戰":"战","爭":"争","勝":"胜","敗":"败","強":"强","弱":"弱","輕":"轻","重":"重","難":"难","易":"易","簡":"简","單":"单","複":"复","雜":"杂","細":"细","粗":"粗","寬":"宽","窄":"窄","高":"高","低":"低","深":"深","淺":"浅","濃":"浓","淡":"淡","熱":"热","冷":"冷","暖":"暖","涼":"凉","乾":"干","濕":"湿","淨":"净","髒":"脏","亂":"乱","齊":"齐","整":"整"};
function jqToSimplified(text){
  let s=String(text||"");
  Object.keys(JQ_S2T).sort((a,b)=>b.length-a.length).forEach(k=>{s=s.split(k).join(JQ_S2T[k]);});
  return [...s].map(c=>JQ_CHAR_S[c]||c).join("");
}
function jqWritingCheck(text,lang,keywords){
  const base=jqLocalWritingCheck(text,keywords||[]);
  const t=String(text||"");
  const connectors=lang==="eng"
    ?["first","then","next","however","because","for example","also","finally","in conclusion","on the other hand"]
    :["首先","其次","然後","接著","不過","但是","因為","所以","例如","另外","最後","總括而言","由此可見"];
  const used=connectors.filter(c=>lang==="eng"?new RegExp("\\b"+c.replace(/ /g,"\\s+")+"\\b","i").test(t):t.includes(c));
  const hasOpening=lang==="eng"?/^(in my opinion|nowadays|recently|one day|last|when|many people)/i.test(t.trim()):/(我認為|近年|最近|有一天|記得|隨著|每個人|大家)/.test(t.slice(0,60));
  const hasEnding=lang==="eng"?/(in conclusion|finally|all in all|i hope|i learned)/i.test(t):/(總括而言|最後|由此可見|我希望|我學會|值得我們)/.test(t);
  const suggestions=[];
  if(base.paras<3)suggestions.push(lang==="eng"?"Try 3 paragraphs: opening, body, ending.":"試下分開頭、中間、結尾三段。");
  if(used.length<2)suggestions.push(lang==="eng"?"Add connectors such as 'first', 'however' and 'finally'.":"加連接詞，例如「首先」「不過」「最後」，令文章更順。");
  if(!hasOpening)suggestions.push(lang==="eng"?"Start with a clear opening sentence.":"開頭加一句清楚交代主題。");
  if(!hasEnding)suggestions.push(lang==="eng"?"End with your feeling or conclusion.":"結尾加感受或總結，唔好突然停。");
  if(base.keywordTotal&&base.keywordHits.length<base.keywordTotal)suggestions.push(lang==="eng"?"Some keywords are not used yet.":"有關鍵詞未用到，睇下可唔可以自然加入。");
  if(!suggestions.length)suggestions.push(lang==="eng"?"Structure looks complete. Read it aloud once to check flow.":"結構幾完整，朗讀一次檢查暢唔暢順。");
  return {...base,connectorsUsed:used,connectorTotal:connectors.length,hasOpening,hasEnding,suggestions};
}
function jqUpdateWrongBook(book,q,ok){
  const b=book&&typeof book==="object"?book:{};
  const key=q.subject+"|"+q.topic;
  const cur=b[key]||{subject:q.subject,topic:q.topic,streak:0,graduated:false,wrong:0,right:0};
  if(ok){cur.right++;cur.streak++;if(cur.streak>=2)cur.graduated=true;}
  else{cur.wrong++;cur.streak=0;cur.graduated=false;}
  b[key]=cur;return b;
}
function jqWrongBookRows(book,attempts){
  const map={};
  Object.values(book||{}).forEach(r=>{map[r.subject+"|"+r.topic]={...r};});
  Object.values(attempts||{}).forEach(r=>{
    const k=r.subject+"|"+r.topic;
    if(!map[k]&&r.total>r.ok)map[k]={subject:r.subject,topic:r.topic,streak:0,graduated:false,wrong:r.total-r.ok,right:r.ok};
  });
  return Object.values(map).sort((a,b)=>(a.graduated-b.graduated)||a.subject.localeCompare(b.subject)||a.topic.localeCompare(b.topic));
}
const JQ_I18N_V15={
"zh-Hant":{writingStudio:"寫作小工坊",projects:"跨科專題探險",wrongBook:"錯題本",classroom:"課堂投屏模式",parentCards:"家長引導卡",glossary:"重點詞彙三語對照",speakStatus:"朗讀狀態",testRead:"測試朗讀",deepExample:"生活應用例子",curriculumMap:"課程範疇對照",selfCheck:"自檢一問"},
"zh-Hans":{writingStudio:"写作小工坊",projects:"跨科专题探险",wrongBook:"错题本",classroom:"课堂投屏模式",parentCards:"家长引导卡",glossary:"重点词汇三语对照",speakStatus:"朗读状态",testRead:"测试朗读",deepExample:"生活应用例子",curriculumMap:"课程范畴对照",selfCheck:"自检一问"},
"en":{writingStudio:"Writing Studio",projects:"Cross-Subject Projects",wrongBook:"Mistake Notebook",classroom:"Classroom Projection",parentCards:"Parent Guide Cards",glossary:"Key Vocabulary in 3 Languages",speakStatus:"Read-aloud status",testRead:"Test read-aloud",deepExample:"Real-life example",curriculumMap:"Curriculum area",selfCheck:"Self-check question"}};
Object.keys(JQ_I18N_V15).forEach(l=>Object.assign(JQ_I18N[l],JQ_I18N_V15[l]));
if (typeof module !== "undefined") module.exports = { jqShuffle, jqSplitDictation, jqCompareDictation, jqMakeWorksheet, jqGradeWorksheet, jqReviewDates, jqProgress, jqCheckMatch, jqCheckOrder, jqCheckClassify, jqCheckSim, jqLocalWritingCheck, jqDetectPersonal, jqStripKeys, JQ_I18N, jqSeededRandom, jqTeacherCode, jqParseTeacherCode, jqPlanDays, jqNextCard, jqSearchAll, jqWeeklyReport, JQ_RUBRICS, jqRubricPrompt, jqGame2Questions, jqGradeQuestion, jqAnswerText, jqWrongCause, jqRecordAttempt, jqMastery, jqMigrateProfiles, jqOfflinePack, jqDictationSets, JQ_TRANSITION, jqFeedbackText, jqRomanToChinese, jqSearchSmart, jqBadges, jqCodeRun, jqBackupPreview, jqBackupQrText, jqParseBackupQr, JQ_ROMAN, jqSplitSentences, jqPickVoice, jqToSimplified, jqWritingCheck, jqUpdateWrongBook, jqWrongBookRows };
