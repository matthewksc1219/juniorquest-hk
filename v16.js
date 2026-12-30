// v1.6 課程完整覆蓋批：矩陣／概念圖／公式卡／範文／聆聽／圖表地圖／考試技巧／專題範本／錯題路徑／逐句朗讀高亮
const JQ_STRANDS={
chi:[["閱讀",["閱讀","主旨","推論","記敘","說明","議論","抒情","古詩","文學","修辭"]],["寫作",["寫作","記敘","說明","議論","抒情","實用文","描寫","通告","綜合"]],["聆聽",["聆聽","綜合"]],["說話",["口語","表達","說話","匯報"]],["文學文化",["古詩","文學","文言","人物形象"]],["語文知識",["詞性","修辭","標點","文言虛詞","句子"]]],
eng:[["Reading",["Reading","Main Idea","Inference"]],["Writing",["Writing","Argumentative","Storytelling"]],["Listening",["Listening"]],["Speaking",["Speaking","Opinions"]],["Grammar",["Tense","Comparatives","Perfect","Passive","Conditionals","Reported","Question","Prepositions","Future","Modals","Relative","Phrasal"]],["Vocabulary",["Vocabulary","Adjectives","Word Families"]]],
math:[["數與代數",["有向數","代數","方程","百分","比","指數","函數","二次"]],["度量、圖形與空間",["畢氏","三角","角","平行","圓","坐標","幾何"]],["數據處理",["概率","統計","集中趨勢","圖表"]],["探究與建模",["函數","概率","統計"]]],
sci:[["科學探究",["探究","實驗"]],["生命科學",["細胞","食物鏈","生態","遺傳","人體","光合","呼吸","生物"]],["物質與化學",["物質","粒子","酸鹼","化學反應","岩石"]],["物理與能量",["光","聲音","電路","力","運動","能量","電磁"]],["地球與太空",["地球","太空","資源"]],["環境保育",["生態","污染","保育","多樣性"]]],
chist:[["古代中國",["秦漢","絲綢","魏晉","周代","春秋","漢代","隋唐","唐代","宋代","明清"]],["近代中國",["晚清","革命","辛亥","五四","民國"]],["現代中國",["新中國","改革開放","抗戰"]],["香港與國家",["香港回歸","改革開放"]],["文化交流",["絲綢","文化交流","對外"]]],
hist:[["古代文明",["文明","希臘","羅馬","中世紀","埃及","伊斯蘭"]],["近代變革",["文藝復興","大航海","工業革命","啟蒙","獨立","明治"]],["現代世界",["世界大戰","冷戰","全球化","蕭條","聯合國"]],["香港歷史",["香港歷史"]]],
geo:[["地圖技能",["地圖","經緯度","時區"]],["自然環境",["天氣","氣候","河流","海岸","板塊","水循環","災害"]],["人文與經濟",["城市化","農業","工業","貿易","交通","旅遊"]],["環境與可持續",["資源","可持續","氣候變化","能源","智慧城市"]],["全球議題",["全球","糧食","水資源"]]],
ces:[["個人與群性發展",["自我","人際","生涯"]],["資源與經濟活動",["理財","市場","價格","經濟","消費者","公共財政","全球化","創業"]],["社會體系與公民精神",["基本法","政府","公共服務","傳媒","國家安全","公民參與"]],["國家與國情",["基本法","憲法","國家","世界"]]],
pth:[["聆聽",["聆聽"]],["說話",["會話","演講","匯報","敘事","辯論"]],["拼音聲調",["聲母","韻母","四聲","拼音","輕聲","兒化","鼻音","變調"]],["詞彙",["詞彙","同音字"]],["文化",["文化","節日"]]],
ict:[["電腦系統與數據",["系統","二進制","數據庫","檔案"]],["網絡與保安",["網絡安全","保安","互聯網","雲端"]],["編程與運算思維",["編程","運算思維","Python"]],["多媒體與數據處理",["試算表","多媒體","可視化","網頁"]],["人工智能與倫理",["人工智能","機械學習","資訊素養","倫理","版權","數字公民"]]],
dt:[["設計流程",["設計流程","設計思維","專題"]],["材料與結構",["材料","結構","工具安全","繪圖","回收"]],["電子與控制",["電子","控制","感應器","機械傳動"]],["產品分析與評估",["產品分析","評估","生產","品質"]],["可持續與人體工學",["可持續","人體工學","智能產品"]]],
tl:[["食物與營養",["飲食","食物","營養","烹調"]],["家居與安全",["家居","安全","綠色家居"]],["衣物與消費",["衣物","消費","預算"]],["健康生活",["健康","衛生","監測"]],["社區與可持續",["可持續","社區","照顧","家庭資源"]]],
mus:[["聆聽與欣賞",["聆聽","音樂形式","配樂","世界音樂"]],["演奏與歌唱",["表演","歌唱","合奏"]],["創作",["創作","編曲","旋律"]],["音樂知識",["節奏","拍子","音高","音階","旋律","和聲","五線譜","調式","音程"]],["音樂文化",["中西音樂","中國樂器","世界音樂","情緒媒體"]]],
va:[["創作與媒材",["素描","媒材","版畫","明暗","創作專題"]],["設計元素",["色彩","線條","形狀","透視","空間","構圖","設計"]],["欣賞與批評",["欣賞","批評","公共藝術"]],["文化與藝術",["文化"]],["數碼與攝影",["數碼","攝影","展覽"]]],
pe:[["體適能",["體適能","訓練原則","熱身","測試"]],["運動技能",["球類","田徑","跑步","戰術"]],["健康生活",["健康生活","營養","水分"]],["運動安全",["安全","傷患"]],["體育精神與共融",["奧林匹克","終身運動","共融","公平","團隊"]]],
bus:[["商業基礎",["商業活動","消費者","企業家","銀行"]],["市場與營銷",["市場推廣","營銷","價格","成本"]],["財務與會計",["收支","會計","財務報表","電子支付"]],["企業組織與管理",["企業組織","人力資源","計劃書"]],["商業道德與貿易",["道德","社會責任","電子商貿","創業","國際貿易"]]],
life:[["自我與情緒",["自我","情緒","壓力","價值觀"]],["人際關係",["尊重","同理心","友誼","寬恕","關係"]],["品格與價值",["品格","道德","倫理"]],["生命意義",["生命意義","逆境","人生目標","哀傷"]],["社區與服務",["服務","關懷","感恩","媒體"]]]};
function jqMatrixRows(){
  const rows=[];let total=0,covered=0;
  JQ_DATA.subjects.forEach(s=>{ (JQ_STRANDS[s.id]||[]).forEach(([strand,kws])=>{
    for(let gi=0;gi<3;gi++){ total++;
      const notes=s.grades[gi].filter(n=>kws.some(k=>n.title.includes(k)));
      const qs=(window.JQ_QUESTIONS&&JQ_QUESTIONS[s.id])||[];
      const hasQ=qs.some(q=>q.grade===gi+1&&kws.some(k=>q.topic.includes(k)));
      const ok=notes.length>0; if(ok)covered++;
      rows.push({sub:s,strand,grade:gi+1,notes:notes.map(n=>n.title),card:ok,game:hasQ,sheet:hasQ,ok});
    }});});
  return {rows,total,covered,pct:total?Math.round(covered/total*1000)/10:0};
}
function v16Hub(){
  const groups=[
   ["⭐ 常用入口（首屏）",[["daily16","📅","每日一題／詞彙"],["flashcards","🃏","溫習卡"],["games","🎲","小遊戲"],["dictpack","✍️","默書資源庫"],["strokes","🖌️","練筆順"],["p6s1","🎒","小六升中一"]]],
   ["🧭 課程覆蓋",[["matrix","🧭","課程覆蓋矩陣"],["mindmap","🗺️","概念圖"],["formulas","🧮","公式定理卡"],["strandbadges","🏅","範疇徽章牆"]]],
   ["📖 語文加強",[["models","📜","文言文＋英文範文"],["listening16","🎧","聆聽練習"],["readhl","🔆","逐句朗讀高亮"],["chartmap","📊","圖表地圖練習"]]],
   ["🌿 學習支援",[["examtips","🌿","考試技巧"],["projecttpl","🧩","專題研習範本"],["wrongpath","🛤️","錯題溫習路徑"],["parentgrade","💌","家長陪溫指南"],["offlinestatus","📦","離線包狀態"],["aistudy","🤖","AI・相機・觸控筆"]]]];
  const recent=(S.recent16||[]).slice(0,4);
  return `<div class="hero"><h1>🌅 課程完整學習區</h1><p>常用入口喺首屏，分組摺疊收起，唔使拉到最低。一次做一樣就得。</p>
  <div class="row"><button class="primary" data-go="#/search">🔎 搜尋筆記／詞彙／遊戲</button><button data-go="#/subjects">📚 科目</button></div></div>
  ${recent.length?`<div class="card"><h2>🕐 最近使用</h2><div class="row">${recent.map(r=>`<button data-go="#/${r}">${r}</button>`).join("")}</div></div>`:""}
  ${groups.map(([g,items],gi)=>`<details class="group card" ${gi===0?"open":""}><summary><b>${g}</b></summary>
  <div class="grid">${items.map(([r,ic,name])=>`<button class="card menu-card" data-go="#/${r}"><span aria-hidden="true">${ic}</span><b>${name}</b></button>`).join("")}</div></details>`).join("")}`;
}
function viewMatrix(){
  const m=jqMatrixRows();
  const bySub={}; m.rows.forEach(r=>{(bySub[r.sub.id]=bySub[r.sub.id]||[]).push(r);});
  return `<h1>🧭 課程覆蓋矩陣</h1>
  <p class="feedback">範疇總格數（17科×課程範疇×S1–S3）：<b>${m.total}</b> 格；已有筆記覆蓋：<b>${m.covered}</b> 格（<b>${m.pct}%</b>）。逐格標示筆記／溫習卡／遊戲／工作紙狀態，仍欠嘅格會誠實顯示「仍欠」，唔扮齊全。各校進度以學校課程為準。</p>
  ${JQ_DATA.subjects.map(s=>`<details class="group card"><summary><b>${esc(s.icon)} ${esc(subjName(s))}</b>（${bySub[s.id].filter(r=>r.ok).length}/${bySub[s.id].length} 格有筆記）</summary>
  <div style="overflow-x:auto"><table><tr><th>範疇</th><th>年級</th><th>筆記</th><th>溫習卡</th><th>遊戲</th><th>工作紙</th></tr>
  ${bySub[s.id].map(r=>`<tr><td>${esc(r.strand)}</td><td>S${r.grade}</td><td>${r.ok?"✓ "+esc(r.notes.join("、")):"仍欠"}</td><td>${r.card?"✓":"—"}</td><td>${r.game?"✓":"仍欠"}</td><td>${r.sheet?"✓":"仍欠"}</td></tr>`).join("")}
  </table></div></details>`).join("")}
  <div class="row"><button data-go="#/v16">← 課程完整學習區</button></div>`;
}
let mmSub="math",mmGrade=1;
function viewMindmap(){
  const s=subj(mmSub)||JQ_DATA.subjects[0]; const notes=s.grades[mmGrade-1];
  const cx=300,cy=190,R=140;
  const nodes=notes.map((n,i)=>{const a=(i/notes.length)*Math.PI*2-Math.PI/2;const x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;
    return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${s.color}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="34" fill="#fff7e0" stroke="${s.color}" stroke-width="3"/><text x="${x}" y="${y}" text-anchor="middle" font-size="11" fill="#1f2937">${esc(n.title.slice(0,8))}</text>`;}).join("");
  return `<h1>🗺️ 概念圖／思維導圖</h1><p class="muted">每科每級一張原創概念圖：中心係科目年級，周圍係課題。文字版喺圖下面，可朗讀，唔靠圖片先明。</p>
  <div class="row"><label>科目<select id="mmSub">${JQ_DATA.subjects.map(x=>`<option value="${x.id}" ${x.id===mmSub?"selected":""}>${esc(subjName(x))}</option>`).join("")}</select></label>
  <label>年級<select id="mmGrade">${[1,2,3].map(g=>`<option value="${g}" ${g===mmGrade?"selected":""}>S${g}</option>`).join("")}</select></label></div>
  <div class="card"><svg viewBox="0 0 600 380" role="img" aria-label="${esc(subjName(s))} S${mmGrade} 概念圖：${esc(notes.map(n=>n.title).join("、"))}" style="width:100%;height:auto">
  ${nodes}<circle cx="${cx}" cy="${cy}" r="52" fill="${s.color}"/><text x="${cx}" y="${cy}" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold">${esc(subjName(s))} S${mmGrade}</text></svg></div>
  <div class="card"><h2>文字版（可朗讀）</h2><ul>${notes.map(n=>`<li><b>${esc(n.title)}</b>：${esc(n.points[0])}</li>`).join("")}</ul>
  <div class="row"><button class="primary" id="mmRead">🔊 朗讀概念圖</button><button data-go="#/subject/${s.id}/notes">睇筆記</button><button data-go="#/v16">← 返回</button></div>
  <p class="speak-status" role="status" aria-live="polite"></p></div>`;
}
function bindMindmap(){ bindCommon();
  $("#mmSub").onchange=e=>{mmSub=e.target.value;render();};
  $("#mmGrade").onchange=e=>{mmGrade=+e.target.value;render();};
  $("#mmRead").onclick=()=>{const s=subj(mmSub);speak(subjName(s)+" S"+mmGrade+" 概念圖。"+s.grades[mmGrade-1].map(n=>n.title+"："+n.points[0]).join("。"),"zh-HK");};
}
const JQ_FORMULAS=[
["數學","畢氏定理","a² + b² = c²（直角三角形，c 為斜邊）","3-4-5 三角形：9+16=25"],
["數學","二次方程求根公式","x = (-b ± √(b²-4ac)) / 2a","先計判別式 b²-4ac"],
["數學","百分率變化","變化率 = 變化量 ÷ 原數 × 100%","由 80 增至 100：20÷80=25%"],
["數學","斜率","斜率 = 垂直變化 ÷ 水平變化","升 6 跑 3，斜率 2"],
["數學","圓面積與周界","面積 = πr²；周界 = 2πr","半徑 7，面積約 154"],
["數學","概率","概率 = 有利結果數 ÷ 全部結果數","擲骰出 6 的概率 1/6"],
["科學","速度","速度 = 距離 ÷ 時間","100 米用 20 秒，速度 5 m/s"],
["科學","密度","密度 = 質量 ÷ 體積","質量 200g、體積 100cm³，密度 2 g/cm³"],
["科學","歐姆定律","電壓 V = 電流 I × 電阻 R","I=2A、R=3Ω，V=6V"],
["科學","光合作用","二氧化碳 + 水 —光→ 葡萄糖 + 氧氣","葉綠素吸收光能"],
["科學","酸鹼 pH","pH < 7 酸性；= 7 中性；> 7 鹼性","檸檬汁 pH 約 2"],
["科學","力與加速度","F = m × a","質量 2kg、加速度 3，力 6N"]];
function viewFormulas(){
  return `<h1>🧮 公式定理卡</h1><p class="muted">數學＋科學常用公式，一卡一公式，可列印、可朗讀。記公式要連例子一齊記。</p>
  <div class="grid">${JQ_FORMULAS.map(([cat,name,f,ex],i)=>`<div class="card"><p class="small muted">${cat}</p><h2>${name}</h2>
  <p><b>${esc(f)}</b></p><p class="small">例子：${esc(ex)}</p>
  <button data-formula="${i}">🔊 朗讀</button></div>`).join("")}</div>
  <div class="row no-print"><button class="primary" onclick="window.print()">🖨️ 列印公式卡</button><button data-go="#/v16">← 返回</button></div>
  <p class="speak-status" role="status" aria-live="polite"></p>`;
}
function bindFormulas(){ bindCommon();
  $$("[data-formula]").forEach(b=>b.onclick=()=>{const f=JQ_FORMULAS[+b.dataset.formula];speak(f[1]+"。"+f[2]+"。例子："+f[3],"zh-HK");});
}
const JQ_MODELS=[
{type:"文言文（原創仿作，唔係古文原文）",title:"《勤學小記》",lines:[
["少而好學，如日出之光。","年少時喜歡學習，好像日出的光芒，越來越亮。"],
["壯而好學，如日中之光。","壯年時喜歡學習，好像正午的陽光，最為明亮。"],
["老而好學，如秉燭之光。","年老時喜歡學習，好像拿著蠟燭的光。"],
["秉燭之光，孰與昧行乎？","拿著蠟燭走路，怎會比摸黑走路差呢？（孰與：怎比得上）"]]},
{type:"English model essay (original)",title:"A Small Act of Kindness",lines:[
["Last Monday, I noticed a new student standing alone in the corridor.","Opening: time, place and a problem to solve."],
["I walked over, smiled, and asked if she needed help finding her classroom.","Action verbs show kindness instead of just telling."],
["Her face relaxed at once, and we chatted happily on the way.","Result: show the change in feelings."],
["I learnt that a small act of kindness can make a big difference.","Closing: state the lesson clearly."]]}];
function viewModels(){
  return `<h1>📜 文言文＋英文範文庫</h1><p class="muted">原創範文逐句解釋，學結構同表達，唔抄教科書、唔好背嚟當自己作品交。</p>
  ${JQ_MODELS.map((m,mi)=>`<div class="card"><p class="small muted">${esc(m.type)}</p><h2>${esc(m.title)}</h2>
  ${m.lines.map(([a,b],i)=>`<div class="switch-row"><span style="flex:1"><b>${esc(a)}</b><br><span class="small muted">${esc(b)}</span></span>
  <button data-model="${mi}-${i}">🔊</button></div>`).join("")}</div>`).join("")}
  <div class="row"><button data-go="#/writing">✍️ 去寫作小工坊</button><button data-go="#/v16">← 返回</button></div>
  <p class="speak-status" role="status" aria-live="polite"></p>`;
}
function bindModels(){ bindCommon();
  $$("[data-model]").forEach(b=>b.onclick=()=>{const [mi,i]=b.dataset.model.split("-").map(Number);
    speak(JQ_MODELS[mi].lines[i][0],mi===1?"en-US":"zh-HK");});
}
const JQ_LISTEN=[
{lang:"zh-HK",name:"廣東話聆聽",lines:["各位同學，聽日嘅戶外學習活動會改喺禮堂舉行。","請帶備水樽同筆記簿，朝早九點集合。","如果有問題，可以問班主任。"],
 q:"活動改喺邊度舉行？",opts:["禮堂","操場","圖書館"],ans:0},
{lang:"zh-TW",name:"普通話聆聽",lines:["同学们，明天的户外学习活动改在礼堂举行。","请带水瓶和笔记本，早上九点集合。","如果有问题，可以问班主任。"],
 q:"集合時間是幾點？",opts:["八點","九點","十點"],ans:1},
{lang:"en-US",name:"English Listening",lines:["Good morning, everyone. Tomorrow's outdoor activity will be held in the school hall.","Please bring a water bottle and a notebook. We will meet at nine o'clock.","If you have any questions, please ask your class teacher."],
 q:"Where will the activity be held?",opts:["In the playground","In the school hall","In the library"],ans:1}];
let listenIdx=0,showScript=false;
function viewListening(){
  const L=JQ_LISTEN[listenIdx];
  return `<h1>🎧 聆聽練習</h1><p class="muted">慢速逐句聽，可逐句重播；文字稿可以開關，先聽後睇。答錯唔扣分。</p>
  <div class="row">${JQ_LISTEN.map((x,i)=>`<button data-listen="${i}" aria-pressed="${i===listenIdx}">${x.name}</button>`).join("")}</div>
  <div class="card"><h2>${L.name}</h2>
  ${L.lines.map((line,i)=>`<div class="switch-row"><span style="flex:1">${showScript?esc(line):"第 "+(i+1)+" 句（文字稿已隱藏）"}</span>
  <button data-line="${i}">🔊 逐句重播</button></div>`).join("")}
  <div class="row"><button class="primary" id="listenAll">🔊 慢速全段</button>
  <button id="toggleScript">${showScript?"隱藏文字稿":"顯示文字稿"}</button></div>
  <p class="speak-status" role="status" aria-live="polite"></p>
  <h3>${esc(L.q)}</h3>${L.opts.map((o,i)=>`<button class="opt" data-lopt="${i}">${"ABC"[i]}. ${esc(o)}</button>`).join("")}
  <p id="listenFb" aria-live="polite"></p></div>
  <div class="row"><button data-go="#/v16">← 返回</button></div>`;
}
function bindListening(){ bindCommon(); const L=JQ_LISTEN[listenIdx];
  $$("[data-listen]").forEach(b=>b.onclick=()=>{listenIdx=+b.dataset.listen;render();});
  $$("[data-line]").forEach(b=>b.onclick=()=>speak(L.lines[+b.dataset.line],L.lang));
  $("#listenAll").onclick=()=>{const old=S.settings.slowRead;S.settings.slowRead=true;speak(L.lines.join(" "),L.lang);setTimeout(()=>{S.settings.slowRead=old;},500);};
  $("#toggleScript").onclick=()=>{showScript=!showScript;render();};
  $$("[data-lopt]").forEach(b=>b.onclick=()=>{const ok=+b.dataset.lopt===L.ans;
    $("#listenFb").textContent=ok?"✓ 答啱，做得好！":"💡 好接近，開文字稿再聽一次，慢慢嚟。"; if(ok)addStars(1),save();});
}
const JQ_CHART_QS=[
{q:"棒形圖顯示四班人數：1A 30、1B 28、1C 32、1D 26。邊班最多人？",opts:["1A","1B","1C","1D"],ans:2,why:"32 最大，係 1C。先睇數字，唔好淨睇圖形高低。"},
{q:"折線圖顯示氣溫由朝早 22°C 升到中午 29°C，趨勢係？",opts:["上升","下降","不變","先升後跌"],ans:0,why:"折線圖向上，代表隨時間上升。"},
{q:"地圖比例尺 1:10000，圖上 2 厘米代表實際幾多？",opts:["20 米","200 米","2 公里","20 公里"],ans:1,why:"2×10000=20000 厘米=200 米。"},
{q:"地圖上北方箭咀指向右，咁東方係邊邊？",opts:["上","下","左","右"],ans:1,why:"北向右，順時針轉，東向下。先定北，再定其他方向。"},
{q:"圓形圖顯示交通方式：步行 50%、巴士 30%、港鐵 20%。最多人用邊種？",opts:["巴士","港鐵","步行","一樣多"],ans:2,why:"50% 最大，係步行。"}];
function viewChartMap(){
  return `<h1>📊 圖表地圖練習</h1><p class="muted">圖表判讀＋地圖技能，逐題慢慢做，答錯有解釋唔扣分。</p>
  ${JQ_CHART_QS.map((x,i)=>`<div class="card"><p><b>${i+1}. ${esc(x.q)}</b></p>
  ${x.opts.map((o,oi)=>`<button class="opt" data-chart="${i}-${oi}">${"ABCD"[oi]}. ${esc(o)}</button>`).join("")}
  <p id="chartFb-${i}" aria-live="polite"></p></div>`).join("")}
  <div class="row"><button data-go="#/geomap">🗺️ 地理互動地圖</button><button data-go="#/v16">← 返回</button></div>`;
}
function bindChartMap(){ bindCommon();
  $$("[data-chart]").forEach(b=>b.onclick=()=>{const [i,oi]=b.dataset.chart.split("-").map(Number);const x=JQ_CHART_QS[i];
    $("#chartFb-"+i).textContent=(oi===x.ans?"✓ 答啱！":"💡 好接近。")+x.why; if(oi===x.ans){addStars(1);save();}});
}
function viewExamTips(){
  const tips=[["先睇全卷，揀識做嘅先做","唔識嘅題做個記號，跳過先，返轉頭再諗，唔好卡死一題。"],
  ["圈出題目關鍵詞","問「邊項正確」定「邊項錯誤」，睇清楚先答。"],
  ["分配時間，留檢查時間","預留最後幾分鐘檢查有冇漏答、單位同正負號。"],
  ["休息同睡眠都係溫習一部分","攰就休息，瞓得好記性先好。唔使同人比較進度。"],
  ["緊張時深呼吸","慢慢吸氣呼氣幾次，話自己：一步一步嚟就得。"],
  ["答錯唔等於失敗","錯題係提示你下一步溫邊度，入錯題本慢慢跟。"]];
  return `<h1>🌿 考試技巧專區</h1><p class="muted">唔催迫、唔排名。技巧係幫你發揮到識嘅嘢，休息同睡眠一樣重要。</p>
  <div class="grid">${tips.map(([a,b])=>`<div class="card"><h2>${a}</h2><p>${b}</p></div>`).join("")}</div>
  <div class="row"><button data-go="#/planner">🗓 溫習計劃器</button><button data-go="#/calm">🌿 冷靜小站</button><button data-go="#/v16">← 返回</button></div>`;
}
function viewProjectTpl(){
  return `<h1>🧩 專題研習範本</h1><p class="muted">照範本一步一步做，家長可以陪傾，唔使代做。</p>
  <div class="card"><h2>範本（可列印）</h2><ol>
  <li><b>題目：</b>我想探究＿＿＿＿＿＿（一句講清）</li>
  <li><b>為甚麼揀呢個題目：</b>＿＿＿＿＿＿</li>
  <li><b>我嘅猜想：</b>我估計＿＿＿＿＿＿，因為＿＿＿＿＿＿</li>
  <li><b>方法：</b>觀察／訪問／實驗／查資料（揀合適嘅，寫步驟）</li>
  <li><b>記錄：</b>用表格或圖表記低發現</li>
  <li><b>結論：</b>發現支持定唔支持我嘅猜想？證據係＿＿＿＿＿＿</li>
  <li><b>反思：</b>下次可以點改進？＿＿＿＿＿＿</li></ol>
  <div class="row no-print"><button class="primary" onclick="window.print()">🖨️ 列印範本</button></div></div>
  <div class="card"><h2>💌 家長引導卡</h2><p>陪傾三句就夠：「你想知啲乜？」「點樣可以查到？」「發現咗啲乜？」讚努力同好奇，唔代做、唔比較。</p>
  <div class="row"><button data-go="#/parentcards">💌 家長引導卡</button><button data-go="#/projects">🧭 跨科專題</button><button data-go="#/v16">← 返回</button></div></div>`;
}
function viewWrongPath(){
  const attempts=S.attempts||{}; const weak=Object.entries(attempts).filter(([,a])=>a.wrong>0)
    .sort((a,b)=>b[1].wrong-a[1].wrong).slice(0,6);
  const review=(S.review||[]).slice(0,6);
  return `<h1>🛤️ 錯題智能溫習路徑</h1><p class="muted">按你嘅錯題同重溫清單排下一步：先睇筆記，再閃卡，然後遊戲，最後工作紙。慢慢嚟，唔扣分。</p>
  ${weak.length?`<div class="card"><h2>優先跟進課題</h2>${weak.map(([k,a])=>{const [sid,topic]=k.split("|");const s=subj(sid);
    return `<div class="switch-row"><span style="flex:1"><b>${esc(s?subjName(s):sid)}・${esc(topic||k)}</b><br><span class="small muted">答啱 ${a.right||0} 次・未啱 ${a.wrong} 次（只作溫習提示，唔排名）</span></span>
    <button data-go="#/subject/${sid}/notes">1 睇筆記</button><button data-go="#/flashcards">2 閃卡</button>
    <button data-go="#/play2/${sid}">3 遊戲</button><button data-go="#/subject/${sid}/worksheet">4 工作紙</button></div>`;}).join("")}</div>`
  :`<div class="card"><p>暫時未有錯題紀錄，做得好！可以先做一份工作紙或玩遊戲，系統會按結果排溫習路徑。</p>
    <div class="row"><button class="primary" data-go="#/subjects">揀科目做工作紙</button><button data-go="#/games">🎲 玩遊戲</button></div></div>`}
  ${review.length?`<div class="card"><h2>重溫清單（1／3／7 日）</h2><ul>${review.map(r=>`<li>${esc(r.label||r.text||"重溫項目")}（${esc(r.date||"")}）</li>`).join("")}</ul>
  <button data-go="#/review">去重溫清單</button></div>`:""}
  <div class="row"><button data-go="#/wrongbook">📕 錯題本</button><button data-go="#/v16">← 返回</button></div>`;
}
const JQ_READHL={title:"小樹苗的成長（原創短文）",lang:"zh-HK",lines:[
"春天來了，小樹苗從泥土裡探出頭來。","它每天曬太陽，喝雨水，慢慢長高。",
"風來的時候，它搖搖晃晃，卻沒有倒下。","小鳥在它的枝頭唱歌，陪它一起成長。",
"到了秋天，小樹苗已經長成一棵小樹了。","它明白了：只要堅持每天長一點點，就會變得強壯。"]};
let hlIdx=-1;
function viewReadHl(){
  return `<h1>🔆 逐句朗讀高亮</h1><p class="muted">撳「開始逐句朗讀」，讀到邊句亮邊句；隨時停，唔使一次讀晒。</p>
  <div class="card"><h2>${JQ_READHL.title}</h2>
  ${JQ_READHL.lines.map((l,i)=>`<p id="hl-${i}" style="padding:.4rem;border-radius:8px;${i===hlIdx?"background:#fef08a;color:#111;font-weight:700":""}">${esc(l)}
  <button data-hl="${i}">🔊 讀呢句</button></p>`).join("")}
  <div class="row"><button class="primary" id="hlAll">▶ 開始逐句朗讀</button><button id="hlStop">⏹ 停止</button>
  <button data-go="#/v16">← 返回</button></div>
  <p class="speak-status" role="status" aria-live="polite"></p></div>`;
}
function bindReadHl(){ bindCommon();
  const highlight=i=>{hlIdx=i;JQ_READHL.lines.forEach((_,k)=>{const el=$("#hl-"+k);if(el){el.style.background=k===i?"#fef08a":"";el.style.color=k===i?"#111":"";el.style.fontWeight=k===i?"700":"";}});};
  $$("[data-hl]").forEach(b=>b.onclick=()=>{highlight(+b.dataset.hl);speak(JQ_READHL.lines[+b.dataset.hl],JQ_READHL.lang);});
  $("#hlStop").onclick=()=>{stopSpeak();highlight(-1);};
  $("#hlAll").onclick=async()=>{ for(let i=0;i<JQ_READHL.lines.length;i++){ highlight(i);
      await new Promise(res=>{ speak(JQ_READHL.lines[i],JQ_READHL.lang);
        const chk=setInterval(()=>{ if(!speaking&&!speakQueue.length){clearInterval(chk);res();} },300);
        setTimeout(()=>{clearInterval(chk);res();},20000); });
      if(hlIdx===-1)break; } highlight(-1); };
}
// ---- 配套批（今批先做 1/2/3/6，其餘排 v1.7，見 docs/queue-v1.7.md）----
function jqDaySeed(){const d=new Date();return d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate();}
function viewDaily16(){
  const notes=JQ_DATA.subjects.flatMap(s=>s.grades.flatMap((g,gi)=>g.map(n=>({s,gi:gi+1,n}))));
  const pick=notes[jqDaySeed()%notes.length];
  const vocab=pick.n.vocab[jqDaySeed()%pick.n.vocab.length];
  return `<h1>📅 每日一題／每日詞彙</h1><p class="muted">每日自動換一題同一個詞彙，慢慢嚟，答錯唔扣分。</p>
  <div class="card"><p class="small muted">${esc(subjName(pick.s))} S${pick.gi}・${esc(pick.n.title)}</p>
  <h2>今日詞彙：${esc(vocab)}</h2><p>${esc(pick.n.points[0])}</p>
  <div class="row"><button class="primary" id="dailyRead">🔊 朗讀</button>
  <button data-go="#/subject/${pick.s.id}/notes">睇筆記</button>
  <button data-go="#/play2/${pick.s.id}">🎲 今日小遊戲</button>
  <button data-go="#/flashcards">🃏 溫習卡</button></div>
  <p class="speak-status" role="status" aria-live="polite"></p></div>
  <div class="row"><button data-go="#/v16">← 返回</button></div>`;
}
function bindDaily16(){ bindCommon();
  const notes=JQ_DATA.subjects.flatMap(s=>s.grades.flatMap((g,gi)=>g.map(n=>({s,gi:gi+1,n}))));
  const pick=notes[jqDaySeed()%notes.length];
  $("#dailyRead").onclick=()=>speak(pick.n.title+"。"+pick.n.points.join("。"),"zh-HK");
}
function viewStrandBadges(){
  const m=jqMatrixRows();
  const doneTopics=new Set(Object.keys(S.attempts||{}).map(k=>k.split("|")[1]));
  return `<h1>🏅 範疇徽章牆</h1><p class="muted">每個課程範疇一個徽章：做過該範疇課題練習就點亮，只升唔跌、唔排名。</p>
  ${JQ_DATA.subjects.map(s=>`<div class="card"><h2>${esc(s.icon)} ${esc(subjName(s))}</h2><div class="row">
  ${(JQ_STRANDS[s.id]||[]).map(([strand,kws])=>{
    const lit=s.grades.flat().some(n=>kws.some(k=>n.title.includes(k))&&doneTopics.has(n.title));
    return `<span class="chip" style="border:2px solid ${s.color};border-radius:99px;padding:.4rem .8rem;${lit?"background:#fef08a;color:#111;font-weight:700":"opacity:.75"}">${lit?"🏅":"○"} ${esc(strand)}</span>`;}).join("")}
  </div></div>`).join("")}
  <div class="row"><button data-go="#/badges">🏅 成就徽章</button><button data-go="#/v16">← 返回</button></div>`;
}
function viewOfflineStatus(){
  const notes=JQ_DATA.subjects.reduce((a,s)=>a+s.grades.flat().length,0);
  return `<h1>📦 離線包狀態</h1><div class="card">
  <p>首次開啟需要網絡；之後核心功能（${notes} 篇筆記、溫習卡、小遊戲、工作紙）可離線使用。逐科題庫會喺用過之後自動快取。</p>
  <p>目前網絡狀態：<b>${navigator.onLine?"在線":"離線（核心功能照用）"}</b></p>
  <p class="small muted">版本 v1.6.0・資料只存呢部裝置・AI Key 匯出會剔除。</p>
  <div class="row"><button data-go="#/settings">逐科離線包下載</button><button data-go="#/v16">← 返回</button></div></div>`;
}
function viewParentGrade(){
  return `<h1>💌 家長陪溫指南（每科每級）</h1><p class="muted">每科每級一分鐘講法：陪傾、陪讀、陪玩，唔代做、唔比較。</p>
  ${JQ_DATA.subjects.map(s=>`<details class="group card"><summary><b>${esc(s.icon)} ${esc(subjName(s))}</b></summary>
  ${s.grades.map((g,gi)=>`<p><b>S${gi+1}：</b>一齊揀一篇筆記（例：「${esc(g[0].title)}」），問「邊個重點最有趣？」再玩一局小遊戲或做三張溫習卡就休息。</p>`).join("")}
  <div class="row"><button data-go="#/subject/${s.id}/notes">睇筆記</button><button data-go="#/parentcards">家長引導卡</button></div></details>`).join("")}
  <div class="row"><button data-go="#/v16">← 返回</button></div>`;
}
// ---- 小六升中一配套專區 ----
function viewP6S1(){
  const core=["chi","eng","math","sci"].map(id=>subj(id));
  const checks=["認識新校舍：課室、圖書館、洗手間位置","學識睇中學時間表，唔同科目唔同老師","功課記錄：每日抄齊，唔明就問","測驗唔使驚：平時小步溫習，唔臨急抱佛腳","揀一至兩項課外活動，唔好排太滿","識新朋友：主動打招呼，慢慢嚟","書包前一晚執好，校服鞋襪預備好"];
  const saved=S.p6checks||{};
  return `<div class="hero"><h1>🎒 小六升中一配套專區</h1><p>由小學升上中學，慢慢適應就得。銜接筆記、溫習卡、小遊戲、工作紙一次過，唔催迫、唔排名。</p></div>
  <h2>📚 中英數科學銜接（S1 基礎筆記）</h2>
  <div class="grid">${core.map(s=>`<div class="card" style="border-top:8px solid ${s.color}"><h3>${esc(s.icon)} ${esc(subjName(s))}</h3>
  <ul>${s.grades[0].slice(0,3).map(n=>`<li>${esc(n.title)}</li>`).join("")}</ul>
  <div class="row"><button data-go="#/subject/${s.id}/notes">筆記</button><button data-go="#/flashcards">溫習卡</button>
  <button data-go="#/play/${s.id}">🎲 小遊戲</button><button data-go="#/subject/${s.id}/worksheet">工作紙</button></div></div>`).join("")}</div>
  <div class="card"><h2>✅ 開學適應清單（剔咗會保存）</h2>
  ${checks.map((c,i)=>`<div class="switch-row"><label><input type="checkbox" data-p6="${i}" ${saved[i]?"checked":""}> ${c}</label></div>`).join("")}</div>
  <div class="card"><h2>🏫 中學科目介紹</h2><p>中學有 15 科核心科加校本選修：中英數、科學、人文（中史／歷史／地理／公民經濟與社會）、科技、藝術、體育等。唔使一次識晒，逐科慢慢嚟。</p>
  <div class="row"><button data-go="#/subjects">睇全部科目</button><button data-go="#/matrix">課程覆蓋矩陣</button></div></div>
  <div class="card"><h2>🕐 SEN 過渡支援：視覺時間表</h2>
  <p>預告下一步，減少不安。示例一日流程：</p>
  <div class="row">${["🌅 起床食早餐","🎒 返學","📚 上堂","🍱 午膳休息","🎨 課外活動","🏠 返屋企休息","✏️ 做功課（分段）","🌙 瞓覺"].map(x=>`<span class="chip" style="border:2px solid var(--border);border-radius:12px;padding:.5rem .8rem">${x}</span>`).join(" → ")}</div>
  <p>情緒支援：攰或緊張時去冷靜小站深呼吸，或者同可信嘅大人講。休息唔係偷懶。</p>
  <div class="row"><button data-go="#/calm">🌿 冷靜小站</button><button data-go="#/support">♥ 我需要…（學習支援）</button></div></div>
  <div class="card"><h2>☀️ 暑期溫習計劃（唔催迫）</h2>
  <p>每星期揀 3 日，每日 3 小步就夠：一篇銜接筆記、一局小遊戲、三張溫習卡。其餘時間玩、休息、陪家人。</p>
  <div class="row"><button data-go="#/planner">🗓 溫習計劃器</button><button data-go="#/daily16">📅 每日一題</button></div></div>
  <div class="card"><h2>💌 家長卡</h2><p>升中適應需時，頭幾星期攰係正常。陪傾學校新鮮事、讚努力、唔同其他小朋友比較；功課唔明一齊查，唔代做。</p>
  <div class="row"><button data-go="#/parentgrade">家長陪溫指南</button><button data-go="#/transition">升中銜接＋選科探索</button><button data-go="#/v16">← 返回</button></div></div>`;
}
function bindP6S1(){ bindCommon();
  $$("[data-p6]").forEach(cb=>cb.onchange=()=>{S.p6checks=S.p6checks||{};S.p6checks[cb.dataset.p6]=cb.checked;save();toast("已保存，慢慢嚟。");});
}
// ---- AI／相機／Apple Pencil 學習（私隱優先，本機優先）----
function viewAiStudy(){
  return `<div class="hero"><h1>🤖 AI・相機・觸控筆學習</h1><p>私隱優先：Key 只存裝置、影相唔自動上傳、傳送前預覽確認。Web 版限制會誠實標示，真機未驗。</p></div>
  <div class="grid">
  <div class="card"><h2>🤖 AI 講解錯題／生成練習／作文回饋</h2>
  <p>用現有 BYOK AI 改卷基礎：貼錯題或作文，傳送前預覽、個人資料偵測提醒；無 Key 時本機檢查降級，唔彈付費升級。</p>
  <div class="row"><button class="primary" data-go="#/ai">去 AI 改卷助手</button><button data-go="#/wrongpath">錯題溫習路徑</button></div></div>
  <div class="card"><h2>📷 相機學習</h2>
  <p>影功課／生字／實驗相片，即時喺裝置顯示做筆記／閃卡素材；OCR 本機優先（如瀏覽器支援 TextDetector），唔支援會誠實提示改用打字。相片唔上傳、唔儲存喺伺服器；問 AI 前必須預覽確認。</p>
  <label>影相或揀相<input type="file" id="camInput" accept="image/*" capture="environment"></label>
  <div id="camPreview"></div><p id="camMsg" class="small muted" role="status"></p>
  <label>相片文字（OCR 結果或自己打）<textarea id="camText" rows="3" placeholder="例：生字：勤奮、堅持"></textarea></label>
  <div class="row"><button id="camToCard">加入重溫清單做閃卡素材</button><button data-go="#/ai">預覽後問 AI（去 AI 頁）</button></div></div>
  <div class="card"><h2>✏️ Apple Pencil／觸控筆／手指手寫</h2>
  <p>描寫生字、英文、數學步驟，或者畫圖解題。支援壓感（如瀏覽器提供），手指都得。畫布只喺裝置顯示，唔上傳。</p>
  <div class="row">${["勤","學","A","a","3+4=7","△"].map(c=>`<button data-trace="${c}">描寫「${c}」</button>`).join("")}</div>
  <div style="position:relative"><div id="traceChar" aria-hidden="true" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:9rem;opacity:.18;pointer-events:none">勤</div>
  <canvas id="pencilCanvas" width="640" height="420" style="width:100%;height:auto;border:2px solid var(--border);border-radius:12px;background:var(--surface);touch-action:none" aria-label="手寫畫布"></canvas></div>
  <div class="row"><button id="pencilClear">清除</button><button id="pencilSave">下載我嘅手寫圖（存裝置）</button></div>
  <p class="small muted">真機 Apple Pencil 壓感同延遲未驗；Safari／瀏覽器支援程度以裝置為準。</p></div>
  </div><div class="row"><button data-go="#/v16">← 返回</button></div>`;
}
function bindAiStudy(){ bindCommon();
  const inp=$("#camInput");
  inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;
    const url=URL.createObjectURL(f);
    $("#camPreview").innerHTML=`<img src="${url}" alt="你影嘅相片預覽" style="max-width:100%;border-radius:12px">`;
    $("#camMsg").textContent="相片只喺呢部裝置預覽，冇上傳。";
    if("TextDetector" in window){ try{const bmp=await createImageBitmap(f);const det=new TextDetector();
      const res=await det.detect(bmp);const txt=res.map(r=>r.rawValue).join("\n");
      if(txt){$("#camText").value=txt;$("#camMsg").textContent="本機 OCR 完成，請檢查文字啱唔啱。";}
      else $("#camMsg").textContent="本機 OCR 搵唔到文字，可以自己打字。";
    }catch(e){$("#camMsg").textContent="本機 OCR 用唔到，請自己打字（誠實標示，唔扮做到）。";} }
    else $("#camMsg").textContent="呢部裝置瀏覽器唔支援本機 OCR，請自己打字；相片冇上傳。";
  };
  $("#camToCard").onclick=()=>{const txt=$("#camText").value.trim();if(!txt){toast("先打或 OCR 出文字");return;}
    addReview("相機閃卡素材："+txt.slice(0,60));save();toast("已加入重溫清單，慢慢溫。");};
  const cv=$("#pencilCanvas"),ctx=cv.getContext("2d");let drawing=false,last=null;
  ctx.lineCap="round";ctx.strokeStyle="#0f766e";
  const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*cv.width/r.width,y:(e.clientY-r.top)*cv.height/r.height,p:e.pressure||0.5};};
  cv.addEventListener("pointerdown",e=>{drawing=true;last=pos(e);cv.setPointerCapture(e.pointerId);});
  cv.addEventListener("pointermove",e=>{if(!drawing)return;const p=pos(e);
    ctx.lineWidth=2+p.p*6;ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p;});
  ["pointerup","pointercancel"].forEach(ev=>cv.addEventListener(ev,()=>drawing=false));
  $$("[data-trace]").forEach(b=>b.onclick=()=>{$("#traceChar").textContent=b.dataset.trace;});
  $("#pencilClear").onclick=()=>ctx.clearRect(0,0,cv.width,cv.height);
  $("#pencilSave").onclick=()=>{const a=document.createElement("a");a.download="juniorquest-handwriting.png";a.href=cv.toDataURL("image/png");a.click();};
}
// ---- 默書資源庫 ----
let dpSub="chi",dpGrade=1,dpMask=false;
function viewDictPack(){
  const s=subj(dpSub);const notes=s.grades[dpGrade-1];
  const words=notes.flatMap(n=>n.vocab);
  const lang=dpSub==="eng"?"en-US":dpSub==="pth"?"zh-TW":"zh-HK";
  const done=(S.dictDone||[]).length;
  return `<h1>✍️ 默書資源庫</h1><p class="muted">17科×S1–S3按課程課題默書包：中英普詞語句子、其他科關鍵詞彙。慢速逐句朗讀、遮字、手寫、逐字對照，錯字入重溫，唔扣分。已完成默書包 ${done} 個 ${done>=5?"🏅 默書徽章點亮（只升唔跌）":""}</p>
  <div class="row"><label>科目<select id="dpSub">${JQ_DATA.subjects.map(x=>`<option value="${x.id}" ${x.id===dpSub?"selected":""}>${esc(subjName(x))}</option>`).join("")}</select></label>
  <label>年級<select id="dpGrade">${[1,2,3].map(g=>`<option value="${g}" ${g===dpGrade?"selected":""}>S${g}</option>`).join("")}</select></label>
  <button id="dpMaskBtn">${dpMask?"顯示詞彙":"遮字練習"}</button></div>
  ${notes.map(n=>`<div class="card"><h2>${esc(n.title)}</h2>
  <p>${dpMask?n.vocab.map(v=>"＿＿".repeat(Math.max(1,Math.min(4,v.length)))).join("　"):esc(n.vocab.join("　"))}</p>
  <p class="small muted">句子：${esc(n.example)}</p>
  <div class="row"><button data-dpread="${esc(n.vocab.join("、"))}">🔊 慢速讀詞彙</button>
  <button data-dpread="${esc(n.example)}">🔊 讀句子</button>
  <button data-go="#/aistudy">✏️ 手寫默書（Pencil／手指）</button></div></div>`).join("")}
  <div class="card"><h2>逐字對照改默書</h2>
  <label>默寫範圍（詞彙，逗號分隔）<textarea id="dpScope" rows="3">${esc(words.join(","))}</textarea></label>
  <label>你默寫嘅答案<textarea id="dpAns" rows="3" placeholder="喺度打你默寫嘅詞彙"></textarea></label>
  <div class="row"><button class="primary" id="dpCheck">逐字對照</button>
  <button onclick="window.print()">🖨️ 列印默書清單（家長／教師）</button>
  <button data-go="#/subject/${dpSub}/dictation">原有默書工具</button></div>
  <p id="dpFb" aria-live="polite"></p><p class="speak-status" role="status" aria-live="polite"></p></div>
  <div class="row"><button data-go="#/v16">← 返回</button></div>`;
}
function bindDictPack(){ bindCommon();
  const lang=dpSub==="eng"?"en-US":dpSub==="pth"?"zh-TW":"zh-HK";
  $("#dpSub").onchange=e=>{dpSub=e.target.value;render();};
  $("#dpGrade").onchange=e=>{dpGrade=+e.target.value;render();};
  $("#dpMaskBtn").onclick=()=>{dpMask=!dpMask;render();};
  $$("[data-dpread]").forEach(b=>b.onclick=()=>{const old=S.settings.slowRead;S.settings.slowRead=true;
    speak(b.dataset.dpread,lang);setTimeout(()=>{S.settings.slowRead=old;},500);});
  $("#dpCheck").onclick=()=>{
    const scope=$("#dpScope").value.split(/[,，、\s]+/).filter(Boolean);
    const ans=$("#dpAns").value.split(/[,，、\s]+/).filter(Boolean);
    let right=0;const wrong=[];
    scope.forEach((w,i)=>{ if(ans[i]===w)right++; else wrong.push(w); });
    wrong.forEach(w=>addReview("默書錯字："+w));
    S.dictDone=S.dictDone||[];const key=dpSub+"-S"+dpGrade;
    if(!S.dictDone.includes(key))S.dictDone.push(key);
    addStars(right);save();
    $("#dpFb").textContent=`啱 ${right}/${scope.length}，加 ${right} 粒星（只升唔跌）。`+(wrong.length?`未啱嘅詞已入重溫清單慢慢溫：${wrong.join("、")}`:"全部啱晒，好叻！");
  };
}
// ---- 練筆順（原創筆順示範，唔照搬教育局動畫；繁體香港字形）----
// 筆順資料：按常用字筆順規則原創編寫座標示範，教學參考，字形以香港常用字為準
const JQ_STROKES=[
{ch:"人",jyut:"jan4",word:"人生",strokes:[[[50,10],[20,90]],[[50,45],[82,90]]]},
{ch:"大",jyut:"daai6",word:"大學",strokes:[[[15,45],[85,45]],[[50,10],[20,90]],[[50,45],[82,90]]]},
{ch:"天",jyut:"tin1",word:"天空",strokes:[[[20,25],[80,25]],[[15,50],[85,50]],[[50,25],[22,92]],[[50,50],[80,92]]]},
{ch:"山",jyut:"saan1",word:"山水",strokes:[[[50,15],[50,80]],[[20,45],[20,80],[80,80],[80,45]]]},
{ch:"水",jyut:"seoi2",word:"飲水",strokes:[[[50,10],[50,90]],[[48,35],[25,55]],[[25,55],[15,75]],[[52,35],[78,55]],[[78,55],[88,78]]]},
{ch:"日",jyut:"jat6",word:"日出",strokes:[[[30,15],[30,85]],[[30,15],[72,15],[72,85]],[[30,50],[72,50]],[[30,85],[72,85]]]},
{ch:"月",jyut:"jyut6",word:"月亮",strokes:[[[55,12],[35,40],[35,88]],[[35,15],[75,15],[75,88]],[[35,50],[75,50]],[[35,88],[75,88]]]},
{ch:"木",jyut:"muk6",word:"樹木",strokes:[[[15,40],[85,40]],[[50,12],[50,92]],[[50,55],[22,88]],[[50,55],[80,88]]]},
{ch:"心",jyut:"sam1",word:"心情",strokes:[[[25,35],[20,75],[50,88],[82,70]],[[45,30],[42,48]],[[68,28],[72,45]],[[85,45],[88,62]]]},
{ch:"學",jyut:"hok6",word:"學習",strokes:[[[30,12],[22,30]],[[50,10],[50,28]],[[72,12],[80,30]],[[25,38],[75,38]],[[35,48],[35,62],[65,62],[65,48]],[[20,72],[80,72]],[[50,62],[50,92]],[[50,78],[28,92]],[[50,78],[74,92]]]},
{ch:"勤",jyut:"kan4",word:"勤奮",strokes:[[[15,25],[55,25]],[[35,10],[35,45]],[[18,45],[55,45]],[[35,45],[20,70]],[[35,55],[55,72]],[[68,15],[68,88]],[[68,40],[88,25]],[[68,65],[90,88]]]},
{ch:"A",jyut:"ei1",word:"Apple",strokes:[[[25,90],[50,12],[75,90]],[[35,62],[65,62]]]}];
let strokeIdx=0;
function viewStrokes(){
  const c=JQ_STROKES[strokeIdx];
  return `<h1>🖌️ 練筆順</h1><p class="muted">中文生字逐筆動畫示範＋Apple Pencil／手指描寫，筆順對錯溫和提示唔扣分。筆順資料按常用字規則原創編寫，唔照搬教育局動畫；繁體香港字形。</p>
  <div class="row">${JQ_STROKES.map((x,i)=>`<button data-stroke="${i}" aria-pressed="${i===strokeIdx}" style="font-size:1.4rem">${x.ch}</button>`).join("")}</div>
  <div class="card"><h2>「${c.ch}」${c.jyut}・詞語：${c.word}（共 ${c.strokes.length} 筆）</h2>
  <div style="position:relative;max-width:420px;margin:auto">
  <div aria-hidden="true" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:11rem;opacity:.15;pointer-events:none">${c.ch}</div>
  <canvas id="strokeCanvas" width="420" height="420" style="width:100%;height:auto;border:2px solid var(--border);border-radius:12px;background:var(--surface);touch-action:none" aria-label="筆順描寫畫布"></canvas></div>
  <div class="row"><button class="primary" id="strokeDemo">▶ 逐筆動畫示範</button>
  <button id="strokeRead">🔊 朗讀讀音詞語</button><button id="strokeClear">清除描寫</button>
  <button data-go="#/dictpack">✍️ 默書前練筆順→默書資源庫</button></div>
  <p id="strokeMsg" aria-live="polite">跟住示範一筆一筆描，慢慢嚟。</p>
  <p class="speak-status" role="status" aria-live="polite"></p></div>
  <div class="row"><button data-go="#/v16">← 返回</button></div>`;
}
function bindStrokes(){ bindCommon();
  const c=JQ_STROKES[strokeIdx];const cv=$("#strokeCanvas"),ctx=cv.getContext("2d");
  ctx.lineCap="round";ctx.lineJoin="round";
  $$("[data-stroke]").forEach(b=>b.onclick=()=>{strokeIdx=+b.dataset.stroke;render();});
  $("#strokeRead").onclick=()=>speak(c.ch+"，"+c.word,"zh-HK");
  $("#strokeClear").onclick=()=>{ctx.clearRect(0,0,420,420);$("#strokeMsg").textContent="已清除，再描一次，慢慢嚟。";};
  $("#strokeDemo").onclick=async()=>{
    ctx.clearRect(0,0,420,420);
    for(let i=0;i<c.strokes.length;i++){
      $("#strokeMsg").textContent=`第 ${i+1} / ${c.strokes.length} 筆`;
      ctx.strokeStyle="#b91c1c";ctx.lineWidth=10;ctx.beginPath();
      const pts=c.strokes[i].map(([x,y])=>[x*4.2,y*4.2]);
      ctx.moveTo(pts[0][0],pts[0][1]);
      for(let k=1;k<pts.length;k++){ctx.lineTo(pts[k][0],pts[k][1]);ctx.stroke();
        await new Promise(r=>setTimeout(r,350));}
      await new Promise(r=>setTimeout(r,300));
    }
    $("#strokeMsg").textContent="示範完成！而家到你描寫，唔使急。";
  };
  let drawing=false,last=null,userStrokes=0;
  const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*420/r.width,y:(e.clientY-r.top)*420/r.height,p:e.pressure||0.5};};
  cv.addEventListener("pointerdown",e=>{drawing=true;last=pos(e);userStrokes++;cv.setPointerCapture(e.pointerId);});
  cv.addEventListener("pointermove",e=>{if(!drawing)return;const p=pos(e);
    ctx.strokeStyle="#0f766e";ctx.lineWidth=3+p.p*7;ctx.beginPath();
    ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.stroke();last=p;});
  ["pointerup","pointercancel"].forEach(ev=>cv.addEventListener(ev,()=>{drawing=false;
    $("#strokeMsg").textContent=userStrokes<c.strokes.length
      ?`你寫咗 ${userStrokes} 筆，呢個字共 ${c.strokes.length} 筆，繼續慢慢寫。`
      :`你寫咗 ${userStrokes} 筆，同示範筆數一樣，做得好！可以去默書資源庫默寫。`;}));
}
