const assert=require("assert");
const data=require("../data-core.js");
data.questions=data.subjects.flatMap(s=>require("../data/q-"+s.id+".js"));
const L=require("../logic.js");
let pass=0,fail=0;
function ok(name,fn){try{fn();pass++;}catch(e){fail++;console.log("FAIL",name,e.message);}}
ok("17 subjects",()=>assert.equal(data.subjects.length,17));
ok("15 core + 2 elective",()=>{assert.equal(data.subjects.filter(s=>!s.elective).length,15);assert.equal(data.subjects.filter(s=>s.elective).length,2);});
ok("each subject 3 grades x 6 notes",()=>data.subjects.forEach(s=>{assert.equal(s.grades.length,3);s.grades.forEach(g=>assert.equal(g.length,6));}));
ok("306 notes total",()=>assert.equal(data.subjects.reduce((a,s)=>a+s.grades.flat().length,0),306));
ok("notes have points/example/mistake/memory/vocab",()=>data.subjects.forEach(s=>s.grades.flat().forEach(n=>{
  assert.ok(n.points.length>=2&&n.example&&n.mistake&&n.memory&&n.vocab.length>=3,n.title);})));
ok("1682 questions",()=>assert.equal(data.questions.length,1682));
ok("question answers valid",()=>data.questions.forEach(q=>{
  if(q.options){assert.equal(q.options.length,4,q.id);assert.ok(q.answer>=0&&q.answer<4);assert.equal(new Set(q.options).size,4,q.q);}
  else if(q.kind==="fill")assert.ok(q.answerText,q.id);
  else if(q.kind==="match")assert.equal(q.pairs.length,3,q.id);
  else if(q.kind==="order")assert.ok(q.items.length>=2,q.id);
  else if(q.kind==="short")assert.ok(q.keywords.length>=2,q.id);
  else assert.fail("unknown kind "+q.kind);}));
ok("each subject has questions each grade",()=>{data.subjects.forEach(s=>{[1,2,3].forEach(g=>{
  assert.ok(data.questions.filter(q=>q.subject===s.id&&q.grade===g).length>=24,s.id+g);});});});
ok("17 games, 5 engine types used",()=>{assert.equal(data.subjects.filter(s=>s.game).length,17);
  assert.deepEqual([...new Set(data.subjects.map(s=>s.game.type))].sort(),["classify","match","order","scenario","sim"]);});
ok("game data valid",()=>data.subjects.forEach(s=>{const g=s.game;assert.ok(g.name&&g.how);
  if(g.type==="match")assert.ok(g.pairs.length>=4);
  if(g.type==="order")assert.ok(g.items.length>=4);
  if(g.type==="classify")g.items.forEach(it=>assert.ok(it[1]<g.cats.length));
  if(g.type==="scenario")g.scenes.forEach(sc=>assert.ok(sc[1].some(o=>o[1]===1)));
  if(g.type==="sim")assert.ok(g.budget>0&&g.sliders.length>=3);}));
ok("resources verified fields",()=>{assert.ok(data.resources.length>=30,data.resources.length);
  data.resources.forEach(r=>{assert.ok(r.url.startsWith("https://"));assert.ok(r.src&&r.grades&&r.free);});});
ok("dictation split zh",()=>assert.deepEqual(L.jqSplitDictation("蘋果，香蕉、橙\n葡萄"),["蘋果","香蕉","橙","葡萄"]));
ok("dictation split en",()=>assert.deepEqual(L.jqSplitDictation("apple banana orange"),["apple","banana","orange"]));
ok("dictation compare",()=>{const r=L.jqCompareDictation("學習","學 習".replace(" ",""));assert.equal(r.correct,2);
  const r2=L.jqCompareDictation("學習","學x");assert.equal(r2.correct,1);});
ok("worksheet generation",()=>{const ws=L.jqMakeWorksheet(data.questions,"math",1,10,0,()=>0.5);
  assert.equal(ws.length,10);assert.ok(ws.every(q=>q.subject==="math"&&q.grade===1));});
ok("worksheet grading",()=>{const ws=L.jqMakeWorksheet(data.questions,"chi",0,5,0,()=>0.3);
  const r=L.jqGradeWorksheet(ws,ws.map(q=>q.kind==="fill"?q.answerText:q.kind==="match"?Object.fromEntries(q.pairs.map((p,i)=>[i,p[1]])):q.kind==="order"?Object.fromEntries(q.items.map((_,i)=>[i,i+1])):q.kind==="short"?q.keywords.join(" "):q.answer));assert.equal(r.correct,5);});
ok("review dates 1/3/7",()=>assert.deepEqual(L.jqReviewDates("2026-12-21T00:00:00Z"),["2026-12-22","2026-12-24","2026-12-28"]));
ok("progress",()=>{assert.equal(L.jqProgress(1,4),25);assert.equal(L.jqProgress(0,0),0);});
ok("match check",()=>assert.deepEqual(L.jqCheckMatch([["a","1"],["b","2"]],{0:"1",1:"x"}).map(r=>r.ok),[true,false]));
ok("order check",()=>assert.deepEqual(L.jqCheckOrder(["a","b","c"],[0,2,1]).map(r=>r.ok),[true,false,false]));
ok("classify check",()=>assert.deepEqual(L.jqCheckClassify([["x",0],["y",1]],{0:0,1:0}).map(r=>r.ok),[true,false]));
ok("sim check goal+budget",()=>{const g=data.subjects.find(s=>s.id==="ces").game;
  assert.equal(L.jqCheckSim(g,[200,100,150,150]).ok,true);
  assert.equal(L.jqCheckSim(g,[400,300,400,50]).ok,false);});
ok("sim maxgoal",()=>{const g=data.subjects.find(s=>s.id==="tl").game;
  assert.equal(L.jqCheckSim(g,[2,2,1,1]).ok,true);assert.equal(L.jqCheckSim(g,[2,2,1,3]).ok,false);});
ok("writing local check",()=>{const r=L.jqLocalWritingCheck("環保好重要。\n我們要回收。",["環保","回收","責任"]);
  assert.equal(r.keywordHits.length,2);assert.ok(r.chars>5);});
ok("personal data detect",()=>{assert.equal(L.jqDetectPersonal("我叫小明，電話12345678"),true);
  assert.equal(L.jqDetectPersonal("環保很重要"),false);});
ok("strip keys on export",()=>{const c=L.jqStripKeys({stars:5,apiKeys:[{key:"secret"}]});
  assert.equal(c.stars,5);assert.ok(!("apiKeys" in c));});
ok("i18n keys aligned x3",()=>{const a=Object.keys(L.JQ_I18N["zh-Hant"]).sort();
  ["zh-Hans","en"].forEach(l=>assert.deepEqual(Object.keys(L.JQ_I18N[l]).sort(),a,l));
  console.log("i18n keys:",a.length,"x3");});
ok("subject names trilingual",()=>data.subjects.forEach(s=>["zh-Hant","zh-Hans","en"].forEach(l=>assert.ok(s.name[l]))));
ok("subject colors distinct",()=>assert.equal(new Set(data.subjects.map(s=>s.color)).size,17));

ok("v1.7 version",()=>assert.equal(data.version,"1.7.0"));
ok("17 second games",()=>data.subjects.forEach(s=>assert.ok(s.game2&&s.game2.name&&s.game2.how,s.id)));
ok("note summaries hans+en 306",()=>{let n=0;data.subjects.forEach(s=>s.grades.flat().forEach(x=>{assert.ok(x.summary&&x.summary["zh-Hans"]&&x.summary.en,x.id);n++;}));assert.equal(n,306);});
ok("resources per subject per grade >=3",()=>{data.subjects.forEach(s=>{[1,2,3].forEach(g=>{
  const c=data.resources.filter(r=>{const m=r.grades.match(/S(\d)-S(\d)/);return (r.subs==="all"||r.subs.includes(s.id))&&m&&g>=+m[1]&&g<=+m[2];}).length;
  assert.ok(c>=3,s.id+" S"+g+"="+c);});});});
ok("resources kinds valid",()=>data.resources.forEach(r=>assert.ok(["website","video","image","interactive"].includes(r.kind),r.title)));
ok("teacher code roundtrip",()=>{const c=L.jqTeacherCode(2,1,10,123);assert.deepEqual(L.jqParseTeacherCode(c),{subIdx:2,grade:1,count:10,seed:123%1296});assert.equal(L.jqParseTeacherCode("JQ-XXXXXXXX-X"),null);});
ok("teacher same sheet deterministic",()=>{const a=L.jqShuffle(data.questions.filter(q=>q.subject==="math"),L.jqSeededRandom(7)).slice(0,10).map(q=>q.id);
  const b=L.jqShuffle(data.questions.filter(q=>q.subject==="math"),L.jqSeededRandom(7)).slice(0,10).map(q=>q.id);assert.deepEqual(a,b);});
ok("planner 3 steps mood count",()=>{const d=L.jqPlanDays("2026-12-28","2026-12-21",["math","eng"],"tired");
  assert.equal(d.length,8);assert.equal(d[0].steps.length,3);assert.equal(d[0].steps[1].count,5);
  assert.equal(L.jqPlanDays("2026-12-28","2026-12-21",["math"],"good")[0].steps[1].count,15);});
ok("flashcard intervals 1/3/7",()=>{assert.deepEqual(L.jqNextCard(null,false,"2026-12-21"),{stage:0,due:"2026-12-22"});
  assert.equal(L.jqNextCard({stage:0},true,"2026-12-21").due,"2026-12-24");
  assert.equal(L.jqNextCard({stage:1},true,"2026-12-21").due,"2026-12-28");});
ok("global search",()=>{assert.ok(L.jqSearchAll(data,"比喻").length>=1);assert.ok(L.jqSearchAll(data,"挑戰站").length>=10);assert.equal(L.jqSearchAll(data,"").length,0);});
ok("weekly report",()=>{const r=L.jqWeeklyReport([{d:"2026-12-21",type:"worksheet"},{d:"2026-12-20",type:"game"}],"2026-12-21",["數學・方程"]);
  assert.ok(r.includes("工作紙 1 次")&&r.includes("唔排名"));});
ok("rubrics + prompt no score",()=>{["chi","eng","sci","general"].forEach(k=>assert.ok(L.JQ_RUBRICS[k].criteria.length>=4));
  assert.ok(L.jqRubricPrompt("chi","測試").includes("唔好俾分數"));});
ok("game2 questions by grade",()=>{[1,2,3].forEach(g=>{const qs=L.jqGame2Questions(data.questions,"sci",g,6,42);
  assert.equal(qs.length,6);assert.ok(qs.every(q=>q.subject==="sci"&&q.grade===g));});});

ok("v1.2 kinds per subject-grade",()=>{data.subjects.forEach(s=>{[1,2,3].forEach(g=>{
  const qs=data.questions.filter(q=>q.subject===s.id&&q.grade===g);
  ["mc","fill","match","order","short","scenario"].forEach(k=>assert.ok(qs.some(q=>q.kind===k),s.id+g+k));});});});
ok("grade fill/match/order/short/scenario",()=>{
  assert.ok(L.jqGradeQuestion({kind:"fill",answerText:"比喻",accept:["比喻"]}," 比喻 ").ok);
  assert.ok(!L.jqGradeQuestion({kind:"fill",answerText:"比喻",accept:["比喻"]},"擬人").ok);
  const m={kind:"match",pairs:[["a","1"],["b","2"]]};assert.equal(L.jqGradeQuestion(m,{0:"1",1:"x"}).partial,1);
  assert.ok(L.jqGradeQuestion(m,{0:"1",1:"2"}).ok);
  const o={kind:"order",items:["a","b","c"]};assert.ok(L.jqGradeQuestion(o,{0:1,1:2,2:3}).ok);
  assert.ok(!L.jqGradeQuestion(o,{0:2,1:1,2:3}).ok);
  const sh={kind:"short",keywords:["環保","回收","責任","源頭"]};
  assert.ok(L.jqGradeQuestion(sh,"環保要回收").ok);assert.ok(!L.jqGradeQuestion(sh,"環保").ok);
  assert.ok(L.jqGradeQuestion(sh,"環保回收").note.includes("唔係 AI"));});
ok("answer text all kinds",()=>data.questions.forEach(q=>assert.ok(L.jqAnswerText(q).length>0,q.id)));
ok("mastery + wrong cause",()=>{let a={};
  a=L.jqRecordAttempt(a,{subject:"math",topic:"方程",kind:"order"},false);
  a=L.jqRecordAttempt(a,{subject:"math",topic:"方程",kind:"mc"},true);
  const rows=L.jqMastery(a,data.subjects,{});
  const math=rows.find(r=>r.subject==="math");assert.equal(math.status,"練習中");
  assert.equal(math.weak[0].cause,"步驟次序未清");assert.ok(math.next.includes("方程"));
  assert.equal(rows.find(r=>r.subject==="chi").status,"未開始");});
ok("profile migration",()=>{const p=L.jqMigrateProfiles({stars:9,lang:"en"});
  assert.equal(p.active,"p1");assert.equal(p.profiles.p1.state.stars,9);
  assert.equal(L.jqMigrateProfiles(null).profiles.p1.name,"學生 1");});
ok("offline pack per subject",()=>data.subjects.forEach(s=>{
  const pack=L.jqOfflinePack(s,data.questions.filter(q=>q.subject===s.id));
  assert.ok(pack.bytes>5000&&pack.bytes<80000,s.id+" "+pack.bytes);
  assert.ok(pack.text.includes("首次開啟需要網絡")&&pack.text.includes("答案")); }));
ok("dictation sets 18 per subject",()=>data.subjects.forEach(s=>{
  const sets=L.jqDictationSets(s);assert.equal(sets.length,18);
  assert.deepEqual([...new Set(sets.map(x=>x.grade))],[1,2,3]);
  sets.forEach(x=>assert.ok(x.words.length>=3));}));
ok("transition no guarantee",()=>{assert.ok(L.JQ_TRANSITION.checklist.length>=6);
  assert.ok(L.JQ_TRANSITION.interests.length>=6);});
ok("feedback local text",()=>{const t=L.jqFeedbackText("數學","方程","內容錯誤","第2點");
  assert.ok(t.includes("唔會自動傳送")&&t.includes("方程"));});
ok("lazy split files",()=>{const fs=require("fs");
  assert.ok(!fs.existsSync(__dirname+"/../data.js"));
  assert.ok(fs.existsSync(__dirname+"/../data-core.js"));
  data.subjects.forEach(s=>assert.ok(fs.existsSync(__dirname+"/../data/q-"+s.id+".js"),s.id));
  const core=fs.readFileSync(__dirname+"/../data-core.js","utf8");
  assert.ok(core.length<260000,"core lazy size "+core.length);
  // 回歸：題庫檔寫 globalThis.JQ_QUESTIONS，core 唔可以用 const 另建物件（瀏覽器載入唔到）
  assert.ok(!core.includes("const JQ_QUESTIONS"),"JQ_QUESTIONS must be globalThis");
  assert.ok(core.includes("globalThis.JQ_QUESTIONS"),"JQ_QUESTIONS globalThis init");});

// ---- v1.4 深度學習 ----
const fs2=require("fs");const deepSrc=fs2.readFileSync(__dirname+"/../deep.js","utf8");
ok("deep.js exists + wired",()=>{assert.ok(deepSrc.length>10000);
  assert.ok(fs2.readFileSync(__dirname+"/../index.html","utf8").includes("deep.js"));
  assert.ok(fs2.readFileSync(__dirname+"/../sw.js","utf8").includes("deep.js"));});
ok("roman search mapping",()=>{assert.equal(L.jqRomanToChinese("beiyu"),"比喻");
  assert.equal(L.jqRomanToChinese("bi yu"),"比喻");assert.equal(L.jqRomanToChinese("equation"),"方程");
  assert.equal(L.jqRomanToChinese("zzzz"),null);});
ok("smart search jyutping/pinyin/english",()=>{
  assert.ok(L.jqSearchSmart(data,"beiyu").length>=1);
  assert.ok(L.jqSearchSmart(data,"fangcheng").length>=1);
  assert.ok(L.jqSearchSmart(data,"equation").length>=1);
  assert.ok(L.jqSearchSmart(data,"比喻").length>=1);
  assert.equal(L.jqSearchSmart(data,"").length,0);});
ok("badges only-up derivation",()=>{const b0=L.jqBadges({});assert.equal(b0.length,15);
  assert.equal(b0.filter(b=>b.got).length,0);
  const b1=L.jqBadges({stars:250,done:{a:1,b:1},sheetDone:10,mockDone:1,favs:[1,2,3,4,5],
    gameDone:{chi:1},game2Done:{},activity:[{type:"deep"},{type:"deep"}]});
  assert.ok(b1.find(b=>b.id==="stars-200").got);assert.ok(b1.find(b=>b.id==="sheet-10").got);
  assert.ok(!b1.find(b=>b.id==="game-17").got);});
ok("code interpreter steps+error",()=>{const r=L.jqCodeRun(["forward","forward","right","forward","say:hi"]);
  assert.ok(r.ok&&r.x===1&&r.y===2&&r.out[0]==="hi"&&r.steps.length===5);
  const bad=L.jqCodeRun(["forward","jump"]);assert.ok(!bad.ok&&bad.error.includes("第 2 步"));
  const rep=L.jqCodeRun(["repeat:99"]);assert.ok(!rep.ok);});
ok("backup preview strips keys",()=>{const S={stars:9,done:{a:true},favs:[1],gameDone:{chi:1},
  apiKeys:[{provider:"openai",key:"SECRET-TEST"}]};
  const p=L.jqBackupPreview(S);assert.ok(p.keyStripped);assert.ok(!p.json.includes("SECRET-TEST"));
  assert.equal(p.stars,9);});
ok("backup QR roundtrip no keys",()=>{const S={stars:7,grade:2,done:{a:true},favs:["x"],
  gameDone:{chi:1},apiKeys:[{key:"SECRET-TEST"}]};
  const qr=L.jqBackupQrText(S);assert.ok(qr.text.startsWith("JQBACKUP1:"));
  assert.ok(!qr.text.includes("SECRET"));
  const core=L.jqParseBackupQr(qr.text);assert.equal(core.stars,7);assert.equal(core.grade,2);
  assert.equal(L.jqParseBackupQr("garbage"),null);assert.equal(L.jqParseBackupQr("JQBACKUP1:@@@"),null);});
ok("i18n v1.4 keys x3",()=>{["deep","reading","mathSteps","lab","geoMap","historyCards","codeLab","shadow","badges","coop","printPack","backupQr","searchHint"]
  .forEach(k=>["zh-Hant","zh-Hans","en"].forEach(l=>assert.ok(L.JQ_I18N[l][k],l+"/"+k)));});

// ---- v1.5 實用深化 ----
ok("speech split sentences long text",()=>{
  const long="第一句講學習。第二句講溫習！"+("字".repeat(150))+"。最後一句？";
  const parts=L.jqSplitSentences(long);
  assert.ok(parts.length>=4,parts.length);
  assert.ok(parts.every(x=>[...x].length<=62),parts.map(x=>[...x].length).join(","));
  assert.deepEqual(L.jqSplitSentences(""),[]);
  assert.deepEqual(L.jqSplitSentences("你好。"),["你好。"]);});
ok("voice pick zh-HK first",()=>{
  const vs=[{name:"Mei-Jia",lang:"zh-TW"},{name:"Sin-ji",lang:"zh-HK"},{name:"Samantha",lang:"en-US"}];
  assert.equal(L.jqPickVoice(vs,"zh-HK").name,"Sin-ji");
  assert.equal(L.jqPickVoice(vs,"zh-TW").name,"Mei-Jia");
  assert.equal(L.jqPickVoice([{name:"Yue",lang:"yue-HK"}],"zh-HK").name,"Yue");
  assert.equal(L.jqPickVoice([],"zh-HK"),null);});
ok("simplified conversion",()=>{
  assert.equal(L.jqToSimplified("學習詞彙"),"学习词汇");
  assert.ok(L.jqToSimplified("數學重點").includes("数学"));});
ok("writing check chi+eng",()=>{
  const r=L.jqWritingCheck("我認為環保重要。\n首先回收，其次節約。\n總括而言要行動。","chi",["環保","責任"]);
  assert.ok(r.connectorsUsed.length>=3);assert.ok(r.hasOpening&&r.hasEnding);
  assert.equal(r.keywordHits.length,1);assert.ok(r.suggestions.length>=1);
  const e=L.jqWritingCheck("In my opinion, reading is fun. First, it helps. However, time is short. In conclusion, read daily.","eng",["reading"]);
  assert.ok(e.connectorsUsed.includes("however"));assert.ok(e.hasEnding);});
ok("wrong book graduation",()=>{
  let b={};const q={subject:"math",topic:"方程"};
  b=L.jqUpdateWrongBook(b,q,false);assert.equal(b["math|方程"].graduated,false);
  b=L.jqUpdateWrongBook(b,q,true);assert.equal(b["math|方程"].streak,1);
  b=L.jqUpdateWrongBook(b,q,true);assert.equal(b["math|方程"].graduated,true);
  b=L.jqUpdateWrongBook(b,q,false);assert.equal(b["math|方程"].graduated,false);
  const rows=L.jqWrongBookRows(b,{"chi|比喻":{subject:"chi",topic:"比喻",ok:1,total:3}});
  assert.equal(rows.length,2);});
ok("notes deepened 306",()=>{let n=0;data.subjects.forEach(s=>s.grades.flat().forEach(x=>{
  assert.ok(x.deepExample&&x.curriculum&&x.selfCheck,x.id);n++;}));assert.equal(n,306);});
ok("resources expanded verified",()=>{
  assert.ok(data.resources.length>=56,data.resources.length);
  data.resources.forEach(r=>{assert.ok(r.verified,r.title);assert.ok(r.subsNote,r.title);});
  const kinds=new Set(data.resources.map(r=>r.kind));
  assert.ok(kinds.has("video")&&kinds.has("interactive"));
  data.subjects.forEach(s=>{[1,2,3].forEach(g=>{
    const c=data.resources.filter(r=>{const m=r.grades.match(/S(\d)-S(\d)/);
      return (r.subs==="all"||r.subs.includes(s.id))&&m&&g>=+m[1]&&g<=+m[2];}).length;
    assert.ok(c>=5,s.id+" S"+g+"="+c);});});});
ok("v15.js wired + glossary",()=>{
  const v15=fs2.readFileSync(__dirname+"/../v15.js","utf8");
  assert.ok(v15.includes("JQ_GLOSSARY")&&v15.includes("viewWriting")&&v15.includes("viewWrongBook"));
  assert.ok(fs2.readFileSync(__dirname+"/../index.html","utf8").includes("v15.js"));
  assert.ok(fs2.readFileSync(__dirname+"/../sw.js","utf8").includes("v15.js"));
  assert.ok(fs2.readFileSync(__dirname+"/../app.js","utf8").includes("jqSplitSentences"));});
ok("i18n v1.5 keys x3",()=>{["writingStudio","projects","wrongBook","classroom","parentCards","glossary","speakStatus","deepExample","curriculumMap","selfCheck"]
  .forEach(k=>["zh-Hant","zh-Hans","en"].forEach(l=>assert.ok(L.JQ_I18N[l][k],l+"/"+k)));});
ok("v1.6 new topics have questions+cards source",()=>{
  const newNotes=data.subjects.flatMap(s=>s.grades.flat()).filter(n=>["4","5","6"].includes(n.id.split("-").pop()));
  assert.equal(newNotes.length,153);
  newNotes.forEach(n=>assert.ok(data.questions.filter(q=>q.topic===n.title).length>=2,n.title));});
ok("v16.js wired 10 items",()=>{
  const v16=fs2.readFileSync(__dirname+"/../v16.js","utf8");
  ["viewMatrix","viewMindmap","viewFormulas","viewModels","viewListening","viewChartMap","viewExamTips","viewProjectTpl","viewWrongPath","viewReadHl","jqMatrixRows"]
    .forEach(k=>assert.ok(v16.includes(k),k));
  assert.ok(fs2.readFileSync(__dirname+"/../index.html","utf8").includes("v16.js"));
  assert.ok(fs2.readFileSync(__dirname+"/../app.js","utf8").includes('"matrix"'));});

ok("v17 notes 76 complete fields",()=>{
  const notes=[..."abc"].flatMap(x=>JSON.parse(fs2.readFileSync(__dirname+"/../docs/v17-notes-"+x+".json","utf8")));
  assert.equal(notes.length,76);
  notes.forEach(n=>{assert.ok(n.points.length>=3&&n.vocab.length>=5&&n.example&&n.mistake&&n.memory&&n.hans&&n.en,n.title);});
  assert.equal(new Set(notes.map(n=>n.title)).size,76);});
ok("v17 wired routes+diagram+resources",()=>{
  const v17=fs2.readFileSync(__dirname+"/../v17.js","utf8");
  ["viewTeachPack","viewPrintStrand","viewS3Choice","viewProjects2","viewCoop2","viewFeedback2","jqNoteDiagram","jqStrandResource","JQ_NA"]
    .forEach(k=>assert.ok(v17.includes(k),k));
  assert.ok(fs2.readFileSync(__dirname+"/../index.html","utf8").includes("v17.js"));
  const app=fs2.readFileSync(__dirname+"/../app.js","utf8");
  ["teachpack","printstrand","s3choice","projects2","coop2","feedback2"].forEach(k=>assert.ok(app.includes(k),k));});
console.log(`Node tests: ${pass} passed, ${fail} failed`);
process.exit(fail?1:0);
