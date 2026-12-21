"use strict";
/* v1.4 深度學習模組：閱讀理解、數學步驟、虛擬實驗、地理地圖、歷史卡、編程沙盒、
   跟讀、徽章、雙人合作、列印包、備份 QR。全部原創內容，SEN 零負面。 */
const JQ_READING=[
{id:"r-chi1",lang:"chi",grade:1,title:"街市入面嘅早晨",paras:[
 "清晨六點，街市已經好熱鬧。賣菜嘅陳婆婆把青菜一束束排好，菜葉上仲有水珠，喺燈光下閃閃發亮。佢笑住同熟客打招呼：「今日嘅菜心好甜呀！」",
 "小明跟住媽媽買餸。媽媽教佢揀魚要睇魚眼清唔清、魚鰓紅唔紅；揀瓜要敲一敲，聲音實淨先至新鮮。小明第一次自己俾錢，仲記得講多謝。",
 "返到屋企，小明幫手洗菜。佢發現，原來一餐飯背後，有好多人天未光就開始工作。佢決定以後食飯唔好浪費，每一啖都要珍惜。"],
 vocab:[["熱鬧","人多、聲音多，好有生氣"],["熟客","經常嚟買嘢嘅客人"],["珍惜","唔浪費，好好愛惜"]],
 qs:[{q:"陳婆婆賣乜嘢？",opts:["青菜","生果","魚","麵包"],a:0,why:"第一段講佢把青菜一束束排好。"},
 {q:"媽媽教小明點揀魚？",opts:["睇價錢牌","睇魚眼同魚鰓","問隔籬檔","揀最大條"],a:1,why:"第二段：魚眼清、魚鰓紅先新鮮。"},
 {q:"小明最後學識乜嘢道理？",opts:["要早啲瞓","食飯唔好浪費","街市好嘈","要自己煮飯"],a:1,why:"佢明白一餐飯背後有好多人付出，決定珍惜食物。"}],
 explain:["第一段寫街市清晨嘅景象同人物，用水珠、燈光帶出新鮮感。","第二段寫媽媽教生活智慧，小明由跟住學到自己俾錢，見到成長。","第三段係感受同道理：珍惜食物，係全文中心。"]},
{id:"r-chi2",lang:"chi",grade:2,title:"一張舊車票",paras:[
 "搬屋嗰日，爸爸喺舊書入面跌出一張黃黃哋嘅車票。車票上印住「九龍塘」同一個三十年前嘅日期。爸爸望住車票，靜咗一陣，先慢慢講起佢細個嘅故事。",
 "嗰陣爸爸每日搭火車返學，車廂無冷氣，夏天熱到出汗，但佢同同學一路傾偈一路溫書，反而記得好多快樂。有一日佢唔見咗月票，一位陌生叔叔幫佢俾咗車費，仲話：「第日你幫返其他人就得啦。」",
 "爸爸把車票夾返入書入面，話：「物件會舊，但人哋嘅好意唔會舊。」我望住爸爸，忽然明白，傳承唔係留低貴重嘢，而係留低一份心意。"],
 vocab:[["月票","一個月內任搭嘅車票"],["陌生","唔識嘅、未見過嘅"],["傳承","一代一代傳落去"]],
 qs:[{q:"車票係點樣出現嘅？",opts:["爸爸買返嚟","搬屋時喺舊書跌出","同學送俾爸爸","喺街執到"],a:1,why:"第一段：搬屋嗰日喺舊書入面跌出嚟。"},
 {q:"陌生叔叔幫爸爸之後講咗乜？",opts:["記得還錢","第日幫返其他人","唔好再唔見月票","快啲返學"],a:1,why:"叔叔話第日幫返其他人就得，係善意嘅傳遞。"},
 {q:"「傳承」喺本文指乜嘢？",opts:["留低貴重物品","留低一份心意","留低舊車票","留低舊書"],a:1,why:"尾段明講：傳承係留低一份心意。"}],
 explain:["第一段用舊車票做引子，帶出回憶。","第二段係回憶內容：火車生活同陌生人嘅好意。","第三段升華主題：好意同心意先係最值得傳承。"]},
{id:"r-chi3",lang:"chi",grade:3,title:"城市需要留白",paras:[
 "有人話，城市嘅進步就係起更多樓、修更多路。但係，一座只有建築物嘅城市，真係適合人住嗎？公園、海濱長廊同街角嘅小花園，看似「無用」，其實係城市嘅呼吸位。",
 "研究指出，接近綠化空間嘅居民，壓力較低，兒童專注力亦較好。留白唔係浪費土地，而係投資健康。當發展同保育衝突嗰陣，我哋要問嘅唔係「邊樣賺得多啲」，而係「邊樣令生活更好」。",
 "當然，房屋同交通同樣重要。真正嘅智慧，係喺發展入面預留空間，令城市既有效率，又有人情味。留白，唔係空白，而係俾未來留一個可能。"],
 vocab:[["留白","特意留低空間，唔填滿"],["保育","保護同保存自然或文化"],["人情味","溫暖、有人與人之間嘅關懷"]],
 qs:[{q:"作者認為公園同花園係乜嘢？",opts:["浪費土地","城市嘅呼吸位","起樓嘅後備地","遊客景點"],a:1,why:"第一段明講係城市嘅呼吸位。"},
 {q:"第二段用研究支持邊個講法？",opts:["綠化令人健康啲","起樓最重要","交通要優先","土地好貴"],a:0,why:"研究指出接近綠化壓力較低、專注力較好。"},
 {q:"作者嘅結論係？",opts:["唔好再發展","發展時預留空間","只起公園","搬離城市"],a:1,why:"尾段：喺發展入面預留空間，兼顧效率同人情味。"}],
 explain:["第一段提出問題，挑戰「發展等於起樓」嘅想法。","第二段用研究證據支持綠化價值，並提出判斷標準。","第三段平衡各方需要，作出結論，係議論文常見結構。"]},
{id:"r-eng1",lang:"eng",grade:1,title:"The School Garden",paras:[
 "Our school has a small garden behind the library. Every Friday, Class 1A waters the plants and pulls out weeds. Tom likes the tomato plants best because they grow fast.",
 "One day, the class found a caterpillar on a leaf. Miss Lee said, \"Do not touch it. Just watch.\" Two weeks later, a beautiful butterfly flew out of the garden. Everyone clapped.",
 "Now the students keep a garden diary. They write down what they see each week. Tom wrote, \"Plants teach us to be patient. Good things take time.\""],
 vocab:[["weeds","wild plants we do not want"],["caterpillar","a small animal that becomes a butterfly"],["patient","able to wait calmly"]],
 qs:[{q:"Where is the school garden?",opts:["On the roof","Behind the library","Near the gate","In the hall"],a:1,why:"Paragraph 1: behind the library."},
 {q:"What did the caterpillar become?",opts:["A bee","A bird","A butterfly","A frog"],a:2,why:"Paragraph 2: a beautiful butterfly flew out."},
 {q:"What did Tom learn?",opts:["To run fast","To be patient","To draw well","To sing"],a:1,why:"Tom wrote: plants teach us to be patient."}],
 explain:["Paragraph 1 introduces the garden and the class routine.","Paragraph 2 tells a small event: caterpillar to butterfly.","Paragraph 3 gives the lesson: patience."]},
{id:"r-eng2",lang:"eng",grade:2,title:"A Letter to the Future",paras:[
 "Last term, our English teacher asked us to write a letter to ourselves in ten years. At first, I laughed. Ten years is a long time. What could I possibly say?",
 "Then I started thinking. I wrote about my family, my friends, and the small noodle shop near our school. I also wrote my worries: exams, choices, and growing up too fast.",
 "The teacher sealed our letters in a box. \"You will open them at the school reunion,\" she said. Now I understand: a letter to the future is also a gift to the present. It helps us see who we are today."],
 vocab:[["sealed","closed tightly"],["reunion","a meeting after a long time apart"],["worries","things that make you feel anxious"]],
 qs:[{q:"What did the teacher ask students to write?",opts:["A story","A letter to themselves in ten years","A poem","A report"],a:1,why:"Paragraph 1 states the task clearly."},
 {q:"What worries did the writer mention?",opts:["Weather and traffic","Exams, choices and growing up","Money only","Sports games"],a:1,why:"Paragraph 2 lists these three worries."},
 {q:"Why is the letter 'a gift to the present'?",opts:["It is expensive","It helps us see who we are today","It is very long","It makes us laugh"],a:1,why:"The last sentence explains the idea."}],
 explain:["Paragraph 1 sets up the task and the writer's first reaction.","Paragraph 2 shows the thinking process and honest feelings.","Paragraph 3 ends with reflection — a common ending for personal writing."]},
{id:"r-eng3",lang:"eng",grade:3,title:"Should Students Use AI for Homework?",paras:[
 "Artificial intelligence can now write essays, solve maths problems and summarise long articles in seconds. Some students see it as a helpful tutor; others use it to finish homework without thinking. The question is not whether AI is good or bad, but how we use it.",
 "Used well, AI can explain a difficult idea in simpler words, give extra practice questions, and check grammar. These uses support learning because the student still does the thinking. The danger begins when answers are copied without understanding — marks may rise, but knowledge does not.",
 "Schools therefore need clear rules: declare AI use, show your own drafts, and be ready to explain your work. Technology will keep changing, but honest learning remains the same: effort first, tools second."],
 vocab:[["summarise","to give the main points briefly"],["declare","to state openly and officially"],["drafts","early versions of writing"]],
 qs:[{q:"What is the writer's main question?",opts:["Is AI good or bad?","How should we use AI?","Who invented AI?","Is homework useful?"],a:1,why:"Paragraph 1: the question is how we use it."},
 {q:"Which use of AI supports learning?",opts:["Copying answers","Explaining ideas in simpler words","Finishing homework fast","Avoiding thinking"],a:1,why:"Paragraph 2 gives explaining and practice as good uses."},
 {q:"What rule does the writer suggest?",opts:["Ban all AI","Declare AI use and show drafts","Use AI secretly","No more homework"],a:1,why:"Paragraph 3 lists clear school rules."}],
 explain:["Paragraph 1 introduces the debate and the writer's angle.","Paragraph 2 balances benefits and dangers with examples.","Paragraph 3 proposes rules and ends with a memorable line."]}];
const JQ_MATHSTEPS=[
{id:"m1",grade:1,topic:"方程",q:"解方程：3x + 5 = 20",steps:[
 {ask:"第一步：兩邊同時減幾多，先消走 +5？",opts:["減 3","減 5","減 20"],a:1,hint:"要消走 +5，就做相反運算：減 5。"},
 {ask:"而家變成 3x = 15。下一步兩邊點做？",opts:["除以 3","乘 3","減 3"],a:0,hint:"3x 即係 3 乘 x，相反運算係除以 3。"},
 {ask:"x = ？",opts:["3","5","15"],a:1,hint:"15 ÷ 3 = 5。"}],
 check:"代入檢查：3×5+5=20 ✓"},
{id:"m2",grade:1,topic:"百分率",q:"一件衫原價 $200，八折後幾錢？",steps:[
 {ask:"八折即係原價嘅百分之幾？",opts:["8%","80%","18%"],a:1,hint:"一折係 10%，八折係 80%。"},
 {ask:"計式應該係？",opts:["200 × 80%","200 ÷ 80%","200 − 8"],a:0,hint:"折扣價 = 原價 × 折扣百分率。"},
 {ask:"答案係？",opts:["$160","$180","$120"],a:0,hint:"200 × 0.8 = 160。"}],
 check:"檢查：160 係 200 嘅八成 ✓"},
{id:"m3",grade:2,topic:"方程",q:"解方程：2(x − 3) = 14",steps:[
 {ask:"第一步點做最方便？",opts:["兩邊除以 2","展開括號先","兩邊加 3"],a:0,hint:"兩邊除以 2，左邊剩 x−3。"},
 {ask:"而家 x − 3 = 7，x = ？",opts:["4","10","21"],a:1,hint:"兩邊加 3：x = 7+3 = 10。"}],
 check:"代入檢查：2×(10−3)=14 ✓"},
{id:"m4",grade:2,topic:"百分率",q:"成本 $80，售價 $100，盈利百分率係幾多？",steps:[
 {ask:"盈利係幾多錢？",opts:["$20","$80","$180"],a:0,hint:"盈利 = 售價 − 成本 = 100−80。"},
 {ask:"盈利百分率以邊個做分母？",opts:["售價","成本","盈利"],a:1,hint:"盈利百分率 = 盈利 ÷ 成本 × 100%。"},
 {ask:"答案係？",opts:["20%","25%","80%"],a:1,hint:"20 ÷ 80 = 0.25 = 25%。"}],
 check:"檢查：80 × 1.25 = 100 ✓"},
{id:"m5",grade:3,topic:"幾何",q:"三角形內角：∠A=50°，∠B=60°，∠C=？",steps:[
 {ask:"三角形內角和係幾多？",opts:["90°","180°","360°"],a:1,hint:"任何三角形內角和都係 180°。"},
 {ask:"∠C = 180 − 50 − 60 = ？",opts:["70°","80°","60°"],a:0,hint:"180−110=70。"}],
 check:"檢查：50+60+70=180 ✓"},
{id:"m6",grade:3,topic:"幾何",q:"直角三角形兩直角邊 3 同 4，斜邊長幾多？（畢氏定理）",steps:[
 {ask:"畢氏定理公式係？",opts:["a+b=c","a²+b²=c²","a×b=c"],a:1,hint:"斜邊平方 = 兩直角邊平方和。"},
 {ask:"c² = 3²+4² = ？",opts:["7","12","25"],a:2,hint:"9+16=25。"},
 {ask:"c = ？",opts:["5","12.5","25"],a:0,hint:"√25 = 5。"}],
 check:"檢查：3²+4²=5² ✓ 經典 3-4-5 三角形。"}];
const JQ_LABS=[
{id:"lab1",title:"植物生長同光照",q:"光照時間點影響植物生長？",
 vars:{change:"光照時間（每日 4／8／12 小時）",keep:"水量、土壤、溫度、植物種類全部相同",measure:"兩星期後量度高度（cm）"},
 trials:[{label:"每日 4 小時光",result:"平均高 6 cm，葉色較淡"},{label:"每日 8 小時光",result:"平均高 11 cm，葉色翠綠"},{label:"每日 12 小時光",result:"平均高 12 cm，同 8 小時相近"}],
 conclusion:{q:"邊個結論最合理？",opts:["光越多越好，無上限","適當光照有助生長，太多增幅有限","光照同生長無關"],a:1,why:"8 同 12 小時差唔多，顯示增幅會放緩，唔可以話無上限。"}},
{id:"lab2",title:"溶解速度同溫度",q:"水溫點影響糖溶解速度？",
 vars:{change:"水溫（20°C／40°C／60°C）",keep:"水量、糖量、攪拌次數相同",measure:"糖完全溶解所需時間（秒）"},
 trials:[{label:"20°C 冷水",result:"約 90 秒溶解"},{label:"40°C 暖水",result:"約 45 秒溶解"},{label:"60°C 熱水",result:"約 25 秒溶解"}],
 conclusion:{q:"邊個結論最合理？",opts:["水溫越高，溶解越快","水溫越低，溶解越快","溫度無影響"],a:0,why:"溫度上升，溶解時間縮短，關係清楚。"}},
{id:"lab3",title:"斜面高度同小車速度",q:"斜面越高，小車滑下速度點變？",
 vars:{change:"斜面高度（10／20／30 cm）",keep:"小車、斜板長度、地面相同",measure:"小車滑行距離（cm）"},
 trials:[{label:"高度 10 cm",result:"滑行約 40 cm"},{label:"高度 20 cm",result:"滑行約 75 cm"},{label:"高度 30 cm",result:"滑行約 105 cm"}],
 conclusion:{q:"邊個結論最合理？",opts:["斜面越高，滑行越遠","斜面高度無影響","斜面越低越遠"],a:0,why:"高度增加，滑行距離增加，反映速度較大。"}}];
const JQ_GEOMAP={places:[
{id:"hk",name:"香港",x:72,y:50,desc:"位於中國南部沿海，屬亞熱帶氣候，夏天炎熱多雨。"},
{id:"bj",name:"北京",x:68,y:15,desc:"中國首都，位於華北平原，冬天寒冷乾燥。"},
{id:"sh",name:"上海",x:85,y:31,desc:"長江入海口附近，係重要港口同經濟中心。"},
{id:"xz",name:"青藏高原",x:38,y:34,desc:"世界最高高原，海拔高、氣溫低，有「世界屋脊」之稱。"},
{id:"xj",name:"新疆",x:22,y:20,desc:"位於中國西北，氣候乾燥，日夜溫差大。"},
{id:"hn",name:"海南島",x:62,y:64,desc:"中國最南省份之一，熱帶氣候，全年溫暖。"}],
 climate:[["香港","1月約16°C，7月約29°C，雨量集中夏季"],["北京","1月約-4°C，7月約27°C，雨量較少"],["新疆","日夜溫差大，全年乾燥少雨"]],
 qs:[{q:"青藏高原喺香港嘅邊個方向？",opts:["東北","西北","東南"],a:1,why:"地圖上青藏高原喺香港左上方，即西北方。"},
 {q:"邊個地方冬天最凍？",opts:["海南島","香港","北京"],a:2,why:"北京1月約-4°C，三地之中最凍。"},
 {q:"地圖比例尺有咩用？",opts:["計實際距離","睇顏色","知人口"],a:0,why:"比例尺將圖上距離換算成實際距離。"}]};
const JQ_HISTORY=[
{id:"h1",era:"中國歷史",year:"前221年",who:"秦始皇",what:"統一六國，建立中國第一個大一統王朝，推行郡縣制、統一文字貨幣。",cause:"統一令各地制度一致，方便管治，亦影響之後二千年嘅中央集權模式。"},
{id:"h2",era:"中國歷史",year:"前138年",who:"張騫",what:"出使西域，開通絲綢之路，促進中西貿易同文化交流。",cause:"絲路令中國絲綢傳到西方，西方物產同文化亦傳入中國。"},
{id:"h3",era:"中國歷史",year:"618年",who:"唐太宗李世民",what:"唐朝皇帝，重視納諫，開創貞觀之治，長安成為國際大都市。",cause:"開放政策吸引外來文化，唐朝成為當時世界強國之一。"},
{id:"h4",era:"中國歷史",year:"1842年",who:"《南京條約》",what:"鴉片戰爭後簽訂，香港島割讓予英國，中國開始面對列強壓力。",cause:"條約改變香港命運，亦推動中國人思考改革自強。"},
{id:"h5",era:"中國歷史",year:"1911年",who:"辛亥革命",what:"推翻清朝，結束二千多年帝制，建立中華民國。",cause:"共和思想傳播，中國政治制度出現根本轉變。"},
{id:"h6",era:"世界歷史",year:"1440年代",who:"古騰堡印刷術",what:"歐洲活字印刷發展，書本成本大降，知識傳播加快。",cause:"印刷推動宗教改革同科學革命，改變歐洲社會。"},
{id:"h7",era:"世界歷史",year:"1760年代起",who:"工業革命",what:"蒸汽機應用於工廠同交通，生產方式由手作變成機器。",cause:"城市化加快，生活水平上升，同時帶嚟污染同勞工問題。"},
{id:"h8",era:"世界歷史",year:"1945年",who:"聯合國成立",what:"第二次世界大戰後成立，目標維持國際和平同合作。",cause:"各國希望用談判代替戰爭，至今仍係重要國際組織。"}];
const JQ_CODE=[
{id:"c1",title:"行去寶藏",goal:"由起點 (0,0) 面向北，行到 (1,2) 攞寶藏。提示：先向前兩步，再轉右行一步。",
 blocks:["forward","left","right","say:攞到寶藏啦！"],target:{x:1,y:2}},
{id:"c2",title:"打招呼機械人",goal:"機械人要講兩句說話，再向前行一步。",
 blocks:["say:你好！","say:我係機械人","forward","left"],target:{x:0,y:1},needSay:2},
{id:"c3",title:"畫正方形路線",goal:"行一個正方形返到起點：向前、右轉，重複四次。概念：重複結構可以減少重複指令。",
 blocks:["forward","right","repeat:4","say:完成"],target:{x:0,y:0}},
{id:"c4",title:"文字程式概念",goal:"睇文字程式：x=3；x=x+2；print(x)。用積木講出答案，再向前行五步到終點 (0,5)。",
 blocks:["say:答案係 5","forward","right"],target:{x:0,y:5},needSayText:"答案係 5"}];
const JQ_SHADOW={
pth:{name:"普通話",voice:"zh-TW",lines:["你好，我是中一的學生。","我喜歡學習中文和英文。","請問圖書館在哪裡？","謝謝你的幫助，明天見。","我每天都會溫習功課。"]},
eng:{name:"English",voice:"en-US",lines:["Hello, I am a Form One student.","I enjoy learning new things every day.","Could you help me, please?","Practice makes progress, not perfection.","Thank you very much. See you tomorrow."]}};
const JQ_COOP_QS=[
{q:"12 + 8 = ?",opts:["18","20","22"],a:1},{q:"「比喻」係邊種修辭？",opts:["用一事物比另一事物","重複句子","倒轉次序"],a:0},
{q:"Water 嘅化學式係？",opts:["CO2","H2O","O2"],a:1},{q:"香港位於中國邊個方向？",opts:["北部","南部沿海","西部高原"],a:1},
{q:"9 × 7 = ?",opts:["56","63","72"],a:1},{q:"植物光合作用需要？",opts:["陽光同水","黑暗","鹽"],a:0},
{q:"「Thank you」點回應最有禮貌？",opts:["You're welcome","Go away","No"],a:0},{q:"三角形內角和係？",opts:["90°","180°","360°"],a:1}];
// ---- v1.4 視圖 ----
let deepState={};
function deepDone(label,stars){ addStars(stars||2); logActivity("deep",label); save(); }
function viewDeep(){
  const items=[["#/reading","📖",t("reading")],["#/mathsteps","🧮",t("mathSteps")],["#/lab","🔬",t("lab")],
  ["#/geomap","🗺️",t("geoMap")],["#/historycards","🏛️",t("historyCards")],["#/codelab","💻",t("codeLab")],
  ["#/shadow","🎤",t("shadow")],["#/badges","🏅",t("badges")],["#/coop","🤝",t("coop")],
  ["#/printpack","🖨️",t("printPack")],["#/backupqr","📱",t("backupQr")],["#/writing","✍️",t("writingStudio")],["#/projects","🧭",t("projects")],["#/wrongbook","📕",t("wrongBook")],["#/classroom","🖥️",t("classroom")],["#/parentcards","💌",t("parentCards")]];
  return `<h1>🚀 ${t("deep")}</h1><p class="muted">慢慢嚟，一次做一樣。答錯唔扣星，隨時休息。</p>
  <div class="grid">${items.map(([h,ic,n])=>`<button class="card menu-card" data-go="${h}">${ic}<b>${n}</b></button>`).join("")}</div>
  <div class="row"><button data-go="#/calm">🌿 ${t("rest")}</button><button data-go="#/home">← ${t("home")}</button></div>`;
}
function viewReading(){
  const list=JQ_READING;
  return `<h1>📖 ${t("reading")}</h1><p class="muted">中文＋英文原創短文，分 S1–S3。可以逐段讀、逐段朗讀，唔使一次過讀晒。</p>
  <div class="grid">${list.map(p=>`<button class="card menu-card" data-go="#/reading/${p.id}">${p.lang==="chi"?"🇨🇳":"🇬🇧"}<b>${esc(p.title)}</b><span class="small muted">${p.lang==="chi"?"中文":"English"} · S${p.grade}</span></button>`).join("")}</div>
  <div class="row"><button data-go="#/deep">← ${t("deep")}</button></div>`;
}
function viewReadingOne(p){
  const st=deepState.reading||(deepState.reading={});
  const cur=st[p.id]||(st[p.id]={para:0,ans:{},done:false});
  const voice=p.lang==="chi"?"zh-HK":"en-US";
  return `<h1>📖 ${esc(p.title)}</h1><p class="muted">${p.lang==="chi"?"中文":"English"} · S${p.grade} · 分段閱讀模式：第 ${cur.para+1} / ${p.paras.length} 段</p>
  <div class="card reading-para"><p style="font-size:1.15rem;line-height:1.9">${esc(p.paras[cur.para])}</p>
  <div class="row no-print"><button id="readSpeak">🔊 朗讀呢段</button><button id="readStop">⏹ 停</button>
  <button id="readPrev" ${cur.para===0?"disabled":""}>← 上一段</button>
  <button id="readNext" ${cur.para>=p.paras.length-1?"disabled":""}>下一段 →</button>
  <button id="readAll">睇全文</button></div>
  <div id="readFull" hidden>${p.paras.map(x=>`<p style="line-height:1.9">${esc(x)}</p>`).join("")}</div>
  <details><summary>逐段解釋（睇完先開）</summary><p>${esc(p.explain[cur.para])}</p></details></div>
  <div class="card"><h2>🔤 詞彙提示</h2><ul>${p.vocab.map(v=>`<li><b>${esc(v[0])}</b>：${esc(v[1])}</li>`).join("")}</ul></div>
  <div class="card"><h2>✏️ 理解問題（慢慢答，唔扣分）</h2>
  ${p.qs.map((q,i)=>`<div class="q"><p><b>${i+1}. ${esc(q.q)}</b></p><div class="row">
    ${q.opts.map((o,oi)=>`<button data-read-q="${i}" data-read-opt="${oi}" aria-pressed="${cur.ans[i]===oi}">${esc(o)}</button>`).join("")}</div>
    <p class="small" id="readFb-${i}">${cur.ans[i]!=null?(cur.ans[i]===q.a?"✅ 答啱！":"💡 唔緊要，再諗下。")+" "+esc(q.why):""}</p></div>`).join("")}
  <div class="row"><button class="primary" id="readDone">完成呢篇（+2 ⭐）</button><button data-go="#/reading">← 揀另一篇</button><button data-go="#/calm">🌿 ${t("rest")}</button></div>
  <p id="readMsg" class="feedback" ${cur.done?"":"hidden"}>做得好！星星只升不跌。</p></div>`;
}
function bindReadingOne(p){
  bindCommon();
  const cur=deepState.reading[p.id]; const voice=p.lang==="chi"?"zh-HK":"en-US";
  $("#readSpeak").onclick=()=>speak(p.paras[cur.para],voice);
  $("#readStop").onclick=stopSpeak;
  $("#readPrev").onclick=()=>{cur.para=Math.max(0,cur.para-1);render();};
  $("#readNext").onclick=()=>{cur.para=Math.min(p.paras.length-1,cur.para+1);render();};
  $("#readAll").onclick=()=>{$("#readFull").hidden=!$("#readFull").hidden;};
  $$("[data-read-q]").forEach(b=>b.onclick=()=>{cur.ans[+b.dataset.readQ]=+b.dataset.readOpt;render();});
  $("#readDone").onclick=()=>{if(!cur.done){cur.done=true;deepDone("閱讀："+p.title,2);}render();};
}
function viewMathSteps(){
  return `<h1>🧮 ${t("mathSteps")}</h1><p class="muted">一步一步砌，唔直接俾答案。每步有提示，答錯可以再試。</p>
  <div class="grid">${JQ_MATHSTEPS.map(m=>`<button class="card menu-card" data-go="#/mathsteps/${m.id}">🧮<b>${esc(m.topic)} S${m.grade}</b><span class="small muted">${esc(m.q)}</span></button>`).join("")}</div>
  <div class="row"><button data-go="#/deep">← ${t("deep")}</button></div>`;
}
function viewMathOne(m){
  const st=deepState.math||(deepState.math={});
  const cur=st[m.id]||(st[m.id]={step:0,done:false,msg:""});
  const finished=cur.step>=m.steps.length;
  const step=finished?null:m.steps[cur.step];
  return `<h1>🧮 ${esc(m.topic)}（S${m.grade}）</h1><div class="card"><p style="font-size:1.3rem"><b>${esc(m.q)}</b></p>
  <p class="muted">進度：第 ${Math.min(cur.step+1,m.steps.length)} / ${m.steps.length} 步</p>
  ${finished?`<p class="feedback">🎉 完成！${esc(m.check)} 星星只升不跌。</p>
    <div class="row"><button class="primary" id="mathAgain">再做一次</button><button data-go="#/mathsteps">揀另一題</button></div>`
  :`<p><b>${esc(step.ask)}</b></p><div class="row">${step.opts.map((o,i)=>`<button data-math-opt="${i}">${esc(o)}</button>`).join("")}</div>
    <div class="row"><button id="mathHint">💡 提示</button><button data-go="#/calm">🌿 ${t("rest")}</button></div>
    <p id="mathMsg" class="feedback">${esc(cur.msg||"")}</p>`}
  </div><div class="row"><button data-go="#/mathsteps">← ${t("mathSteps")}</button></div>`;
}
function bindMathOne(m){
  bindCommon();
  const cur=deepState.math[m.id];
  if(cur.step>=m.steps.length){const b=$("#mathAgain");if(b)b.onclick=()=>{cur.step=0;cur.done=false;cur.msg="";render();};return;}
  const step=m.steps[cur.step];
  $$("[data-math-opt]").forEach(b=>b.onclick=()=>{
    if(+b.dataset.mathOpt===step.a){cur.step++;cur.msg="✅ 啱！下一步。";
      if(cur.step>=m.steps.length&&!cur.done){cur.done=true;deepDone("數學步驟："+m.q,2);}}
    else cur.msg="💡 唔緊要，諗下提示再試，唔扣分。";
    render();});
  $("#mathHint").onclick=()=>{cur.msg="💡 "+step.hint;render();};
}
function viewLab(){
  return `<h1>🔬 ${t("lab")}</h1><p class="muted">原創模擬實驗，唔使真器材。先睇變量，再做試驗，最後揀結論。錯咗可重試唔扣分。</p>
  <div class="grid">${JQ_LABS.map(l=>`<button class="card menu-card" data-go="#/lab/${l.id}">🔬<b>${esc(l.title)}</b><span class="small muted">${esc(l.q)}</span></button>`).join("")}</div>
  <div class="row"><button data-go="#/deep">← ${t("deep")}</button></div>`;
}
function viewLabOne(l){
  const st=deepState.lab||(deepState.lab={});
  const cur=st[l.id]||(st[l.id]={tried:{},ans:null,done:false});
  const allTried=l.trials.every((_,i)=>cur.tried[i]);
  return `<h1>🔬 ${esc(l.title)}</h1><div class="card"><p><b>探究問題：</b>${esc(l.q)}</p>
  <table><tr><th>改變嘅變量</th><td>${esc(l.vars.change)}</td></tr>
  <tr><th>保持不變</th><td>${esc(l.vars.keep)}</td></tr>
  <tr><th>量度乜嘢</th><td>${esc(l.vars.measure)}</td></tr></table></div>
  <div class="card"><h2>🧪 做試驗（逐個撳）</h2>
  ${l.trials.map((tr,i)=>`<div class="switch-row"><span style="flex:1"><b>${esc(tr.label)}</b><br>
    <span class="small">${cur.tried[i]?"📊 觀察："+esc(tr.result):"未做，撳掣開始"}</span></span>
    <button data-lab-trial="${i}">${cur.tried[i]?"再做一次":"開始試驗"}</button></div>`).join("")}
  <label>📝 我嘅觀察記錄（只存裝置，可留空）<textarea id="labNote" rows="2" placeholder="例：光照耐啲，植物高啲">${esc(cur.note||"")}</textarea></label></div>
  <div class="card"><h2>🎯 結論鷹架</h2><p>${allTried?"試驗做齊啦，揀最合理結論：":"做齊上面試驗，先揀結論會易啲（都可以先試下）。"}</p>
  <p><b>${esc(l.conclusion.q)}</b></p><div class="row">${l.conclusion.opts.map((o,i)=>`<button data-lab-opt="${i}" aria-pressed="${cur.ans===i}">${esc(o)}</button>`).join("")}</div>
  <p id="labMsg" class="feedback">${cur.ans!=null?(cur.ans===l.conclusion.a?"✅ 結論合理！":"💡 再睇下觀察數據，唔緊要。")+" "+esc(l.conclusion.why):""}</p>
  <div class="row"><button class="primary" id="labDone">完成實驗（+2 ⭐）</button><button data-go="#/lab">← 揀另一個</button><button data-go="#/calm">🌿 ${t("rest")}</button></div></div>`;
}
function bindLabOne(l){
  bindCommon();
  const cur=deepState.lab[l.id];
  $$("[data-lab-trial]").forEach(b=>b.onclick=()=>{cur.tried[+b.dataset.labTrial]=true;cur.note=$("#labNote").value;render();});
  $$("[data-lab-opt]").forEach(b=>b.onclick=()=>{cur.ans=+b.dataset.labOpt;cur.note=$("#labNote").value;render();});
  $("#labDone").onclick=()=>{cur.note=$("#labNote").value;
    if(!cur.done){cur.done=true;deepDone("虛擬實驗："+l.title,2);}toast("實驗完成，星星只升不跌。");render();};
}
function viewGeoMap(){
  const st=deepState.geo||(deepState.geo={sel:"hk",ans:{},done:false});
  const sel=JQ_GEOMAP.places.find(p=>p.id===st.sel)||JQ_GEOMAP.places[0];
  const pins=JQ_GEOMAP.places.map(p=>`<button data-geo="${p.id}" aria-pressed="${st.sel===p.id}"
    style="position:absolute;left:${p.x}%;top:${p.y}%;transform:translate(-50%,-50%);min-height:44px;padding:.2rem .5rem;border-radius:999px;white-space:nowrap"
    aria-label="${esc(p.name)}">📍${esc(p.name)}</button>`).join("");
  return `<h1>🗺️ ${t("geoMap")}</h1><p class="muted">原創簡化地圖（唔係官方地圖，位置只作學習示意）。撳地點睇介紹，練方向、比例尺同氣候圖表判讀。</p>
  <div class="card"><div role="img" aria-label="中國簡化地圖，標示香港、北京、上海、青藏高原、新疆、海南島"
    style="position:relative;height:340px;background:linear-gradient(160deg,#e0f2fe,#fef9c3);border-radius:16px;overflow:hidden">
    <span style="position:absolute;right:10px;top:8px" aria-hidden="true">🧭 北 ↑</span>${pins}
    <span style="position:absolute;left:10px;bottom:8px" class="small">比例尺示意：圖上 1 cm ≈ 實際約 400 km</span></div>
  <p><b>📍 ${esc(sel.name)}</b>：${esc(sel.desc)}</p>
  <div class="row">${JQ_GEOMAP.places.map(p=>`<button data-geo="${p.id}" aria-pressed="${st.sel===p.id}">${esc(p.name)}</button>`).join("")}</div></div>
  <div class="card"><h2>🌦️ 氣候圖表判讀</h2><table><tr><th scope="col">地方</th><th scope="col">氣候重點</th></tr>
  ${JQ_GEOMAP.climate.map(c=>`<tr><td><b>${esc(c[0])}</b></td><td>${esc(c[1])}</td></tr>`).join("")}</table></div>
  <div class="card"><h2>✏️ 小練習（唔扣分）</h2>
  ${JQ_GEOMAP.qs.map((q,i)=>`<div class="q"><p><b>${i+1}. ${esc(q.q)}</b></p><div class="row">
    ${q.opts.map((o,oi)=>`<button data-geo-q="${i}" data-geo-opt="${oi}" aria-pressed="${st.ans[i]===oi}">${esc(o)}</button>`).join("")}</div>
    <p class="small">${st.ans[i]!=null?(st.ans[i]===q.a?"✅ 答啱！":"💡 再諗下。")+" "+esc(q.why):""}</p></div>`).join("")}
  <div class="row"><button class="primary" id="geoDone">完成地圖練習（+2 ⭐）</button><button data-go="#/deep">← ${t("deep")}</button></div></div>`;
}
function bindGeoMap(){
  bindCommon();
  const st=deepState.geo;
  $$("[data-geo]").forEach(b=>b.onclick=()=>{st.sel=b.dataset.geo;render();});
  $$("[data-geo-q]").forEach(b=>b.onclick=()=>{st.ans[+b.dataset.geoQ]=+b.dataset.geoOpt;render();});
  $("#geoDone").onclick=()=>{if(!st.done){st.done=true;deepDone("地理互動地圖",2);}toast("做得好，星星只升不跌。");};
}
function viewHistoryCards(){
  const st=deepState.hist||(deepState.hist={open:{},order:[],msg:"",done:false});
  const orderQ=["h1","h3","h5"]; // 秦統一 -> 唐 -> 辛亥
  return `<h1>🏛️ ${t("historyCards")}</h1><p class="muted">中史／歷史時間線人物事件卡，事實經核對。因果排序練習慢慢嚟，唔扣分。</p>
  <div class="grid">${JQ_HISTORY.map(h=>`<div class="card"><p class="small muted">${esc(h.era)} · ${esc(h.year)}</p>
    <h3>${esc(h.who)}</h3><p>${esc(h.what)}</p>
    <button data-hist-open="${h.id}" aria-expanded="${!!st.open[h.id]}">${st.open[h.id]?"收起影響":"睇影響／因果"}</button>
    ${st.open[h.id]?`<p class="feedback">🔗 ${esc(h.cause)}</p>`:""}</div>`).join("")}</div>
  <div class="card"><h2>🧩 因果／時間排序練習</h2><p>按發生先後，依次撳：秦始皇統一、唐太宗、辛亥革命。</p>
  <div class="row">${orderQ.map(id=>{const h=JQ_HISTORY.find(x=>x.id===id);
    return `<button data-hist-order="${id}" ${st.order.includes(id)?"disabled":""}>${esc(h.who)}（${esc(h.year)}）</button>`;}).join("")}
  <button id="histReset">重新嚟過</button></div>
  <p id="histMsg" class="feedback">${esc(st.msg||"")}</p>
  <div class="row"><button data-go="#/deep">← ${t("deep")}</button><button data-go="#/calm">🌿 ${t("rest")}</button></div></div>`;
}
function bindHistoryCards(){
  bindCommon();
  const st=deepState.hist;
  $$("[data-hist-open]").forEach(b=>b.onclick=()=>{st.open[b.dataset.histOpen]=!st.open[b.dataset.histOpen];render();});
  $$("[data-hist-order]").forEach(b=>b.onclick=()=>{
    const want=["h1","h3","h5"];const id=b.dataset.histOrder;
    if(id===want[st.order.length]){st.order.push(id);
      st.msg=st.order.length===3?"🎉 排序正確：前221年 → 618年 → 1911年。":"✅ 啱，繼續下一個。";
      if(st.order.length===3&&!st.done){st.done=true;deepDone("歷史排序練習",2);}}
    else st.msg="💡 唔緊要，睇下年份再試，唔扣分。";
    render();});
  $("#histReset").onclick=()=>{st.order=[];st.msg="";render();};
}
const BLOCK_LABEL={"forward":"⬆️ 向前行","left":"↩️ 向左轉","right":"↪️ 向右轉"};
function blockLabel(b){return BLOCK_LABEL[b]||(b.startsWith("say:")?"💬 講：「"+b.slice(4)+"」":b.startsWith("repeat:")?"🔁 重複 "+b.slice(7)+" 次（概念）":b);}
function viewCodeLab(){
  return `<h1>💻 ${t("codeLab")}</h1><p class="muted">由積木排序開始，慢慢理解文字程式概念。逐步執行預覽，出錯會溫和指出邊一步。</p>
  <div class="grid">${JQ_CODE.map(c=>`<button class="card menu-card" data-go="#/codelab/${c.id}">💻<b>${esc(c.title)}</b><span class="small muted">${esc(c.goal)}</span></button>`).join("")}</div>
  <div class="card"><h2>📝 文字程式概念</h2><pre style="white-space:pre-wrap">x = 3        # 設定變數
x = x + 2    # 更新變數
print(x)     # 輸出 5
for i in range(4):   # 重複結構
    forward(); right()</pre>
  <p class="small muted">積木同文字程式做緊同一件事：順序、重複、變數、輸出。</p></div>
  <div class="row"><button data-go="#/deep">← ${t("deep")}</button></div>`;
}
function viewCodeOne(c){
  const st=deepState.code||(deepState.code={});
  const cur=st[c.id]||(st[c.id]={seq:[],out:null,done:false});
  const r=cur.out;
  return `<h1>💻 ${esc(c.title)}</h1><div class="card"><p><b>目標：</b>${esc(c.goal)}</p>
  <h2>🧩 積木區（撳嚟加入程式）</h2><div class="row">${c.blocks.map((b,i)=>`<button data-code-add="${i}">${esc(blockLabel(b))}</button>`).join("")}</div>
  <h2>📜 我嘅程式（${cur.seq.length} 步）</h2>
  ${cur.seq.length?`<ol>${cur.seq.map((b,i)=>`<li>${esc(blockLabel(b))} <button data-code-del="${i}" aria-label="刪除第 ${i+1} 步">✕</button></li>`).join("")}</ol>`
    :`<p class="muted">未有積木，撳上面加入。</p>`}
  <div class="row"><button class="primary" id="codeRun">▶ 逐步執行</button><button id="codeClear">清空重嚟</button><button data-go="#/calm">🌿 ${t("rest")}</button></div>
  <div id="codeOut">${r?`<p class="feedback">${r.ok?"✅ 執行完成":"💡 "+esc(r.error||"")}<br>位置 (${r.x}, ${r.y})，面向${esc(r.dir)}${r.out.length?"<br>輸出："+r.out.map(esc).join(" / "):""}</p>
    <ol class="small">${r.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
    <p class="feedback" id="codeVerdict">${esc(cur.verdict||"")}</p>`:""}</div>
  </div><div class="row"><button data-go="#/codelab">← ${t("codeLab")}</button></div>`;
}
function bindCodeOne(c){
  bindCommon();
  const cur=deepState.code[c.id];
  $$("[data-code-add]").forEach(b=>b.onclick=()=>{cur.seq.push(c.blocks[+b.dataset.codeAdd]);cur.out=null;render();});
  $$("[data-code-del]").forEach(b=>b.onclick=()=>{cur.seq.splice(+b.dataset.codeDel,1);cur.out=null;render();});
  $("#codeClear").onclick=()=>{cur.seq=[];cur.out=null;cur.verdict="";render();};
  $("#codeRun").onclick=()=>{
    const r=jqCodeRun(cur.seq);cur.out=r;
    const atTarget=r.x===c.target.x&&r.y===c.target.y;
    const sayOk=!c.needSay||r.out.length>=c.needSay;
    const sayTextOk=!c.needSayText||r.out.includes(c.needSayText);
    if(r.ok&&atTarget&&sayOk&&sayTextOk){cur.verdict="🎉 達成目標！做得好，星星只升不跌。";
      if(!cur.done){cur.done=true;deepDone("編程沙盒："+c.title,2);}}
    else if(r.ok)cur.verdict="💡 未到目標（目標位置 ("+c.target.x+", "+c.target.y+")），調整積木再試，唔扣分。";
    else cur.verdict="";
    render();};
}
let shadowRec=null,shadowChunks=[],shadowUrl="";
function viewShadow(){
  const st=deepState.shadow||(deepState.shadow={lang:"pth",idx:0,done:false});
  const pack=JQ_SHADOW[st.lang];const line=pack.lines[st.idx%pack.lines.length];
  return `<h1>🎤 ${t("shadow")}</h1><p class="muted">普通話／英文逐句跟讀：先聽、慢速聽、錄自己把聲對比。錄音只存裝置記憶體，唔上傳，唔扮語音評分。</p>
  <div class="card"><div class="row" role="group" aria-label="語言">
  <button data-shadow-lang="pth" aria-pressed="${st.lang==="pth"}">普通話</button>
  <button data-shadow-lang="eng" aria-pressed="${st.lang==="eng"}">English</button></div>
  <p class="muted">第 ${st.idx%pack.lines.length+1} / ${pack.lines.length} 句</p>
  <p style="font-size:1.4rem;line-height:1.8"><b>${esc(line)}</b></p>
  <div class="row"><button class="primary" id="shadowPlay">🔊 聽示範</button><button id="shadowSlow">🐢 慢速聽</button><button id="shadowStop">⏹ 停</button>
  <button id="shadowNext">下一句 →</button></div>
  <div class="row"><button id="shadowRecBtn">🎙️ 開始錄音</button><button id="shadowRecStop" disabled>⏹ 停止錄音</button></div>
  <p id="shadowMsg" class="small muted">錄音需要裝置支援同你授權；唔支援都可以用聽同跟讀練習。</p>
  <div id="shadowAudio">${shadowUrl?`<audio controls src="${shadowUrl}" aria-label="我嘅錄音"></audio>`:""}</div>
  <div class="row"><button class="primary" id="shadowDone">完成跟讀練習（+2 ⭐）</button><button data-go="#/deep">← ${t("deep")}</button></div></div>`;
}
function bindShadow(){
  bindCommon();
  const st=deepState.shadow;const pack=JQ_SHADOW[st.lang];
  const line=pack.lines[st.idx%pack.lines.length];
  $$("[data-shadow-lang]").forEach(b=>b.onclick=()=>{st.lang=b.dataset.shadowLang;st.idx=0;render();});
  $("#shadowPlay").onclick=()=>speak(line,pack.voice);
  $("#shadowSlow").onclick=()=>{const old=S.settings.slowRead;S.settings.slowRead=true;speak(line,pack.voice);
    setTimeout(()=>{S.settings.slowRead=old;},600);};
  $("#shadowStop").onclick=stopSpeak;
  $("#shadowNext").onclick=()=>{st.idx=(st.idx+1)%pack.lines.length;render();};
  $("#shadowDone").onclick=()=>{if(!st.done){st.done=true;deepDone("跟讀練習",2);}toast("做得好，星星只升不跌。");};
  const recBtn=$("#shadowRecBtn"),stopBtn=$("#shadowRecStop"),msg=$("#shadowMsg");
  recBtn.onclick=async()=>{
    if(!navigator.mediaDevices||!window.MediaRecorder){msg.textContent="呢部裝置唔支援錄音，唔緊要，照樣可以聽示範跟讀。";return;}
    try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      shadowChunks=[];shadowRec=new MediaRecorder(stream);
      shadowRec.ondataavailable=e=>shadowChunks.push(e.data);
      shadowRec.onstop=()=>{stream.getTracks().forEach(tr=>tr.stop());
        if(shadowUrl)URL.revokeObjectURL(shadowUrl);
        shadowUrl=URL.createObjectURL(new Blob(shadowChunks,{type:shadowRec.mimeType||"audio/webm"}));
        render();};
      shadowRec.start();recBtn.disabled=true;stopBtn.disabled=false;msg.textContent="錄音中…讀完撳停止。錄音只存裝置，唔上傳。";
    }catch(e){msg.textContent="未授權麥克風，唔緊要，可以照樣聽示範跟讀。";}};
  stopBtn.onclick=()=>{if(shadowRec&&shadowRec.state!=="inactive")shadowRec.stop();};
}
function viewBadges(){
  const badges=jqBadges(S);const got=badges.filter(b=>b.got).length;
  return `<h1>🏅 ${t("badges")}</h1><p class="muted">徽章只升不跌，唔排名、唔同其他人比較。已得到 ${got} / ${badges.length} 個，慢慢嚟。</p>
  <div class="grid">${badges.map(b=>`<div class="card" style="${b.got?"":"opacity:.55"}">
    <p style="font-size:2rem" aria-hidden="true">${b.got?b.icon:"🔒"}</p><h3>${esc(b.name)}</h3>
    <p class="small muted">${esc(b.desc)}</p><p class="small"><b>${b.got?"✅ 已得到":"未得到，慢慢嚟"}</b></p></div>`).join("")}</div>
  <div class="row"><button data-go="#/deep">← ${t("deep")}</button><button data-go="#/me">☺ ${t("me")}</button></div>`;
}
function viewCoop(){
  const st=deepState.coop||(deepState.coop={idx:0,turn:0,score:0,done:false,msg:"",names:["同學 A","同學 B"]});
  const finished=st.idx>=JQ_COOP_QS.length;
  const q=finished?null:JQ_COOP_QS[st.idx];
  return `<h1>🤝 ${t("coop")}</h1><p class="muted">同裝置兩位同學輪流答，合作完成。唔對戰、唔淘汰、唔扣分，一齊儲星。</p>
  <div class="card"><div class="row">
  <label>同學 A 名<input id="coopNameA" value="${esc(st.names[0])}"></label>
  <label>同學 B 名<input id="coopNameB" value="${esc(st.names[1])}"></label></div>
  ${finished?`<p class="feedback">🎉 合作完成！一齊答啱 ${st.score} / ${JQ_COOP_QS.length} 題，星星只升不跌。</p>
    <div class="row"><button class="primary" id="coopAgain">再合作一次</button><button data-go="#/deep">← ${t("deep")}</button></div>`
  :`<p>第 ${st.idx+1} / ${JQ_COOP_QS.length} 題 · 而家輪到 <b>${esc(st.names[st.turn])}</b> 答（合作分：${st.score}）</p>
    <p style="font-size:1.25rem"><b>${esc(q.q)}</b></p>
    <div class="row">${q.opts.map((o,i)=>`<button data-coop-opt="${i}">${esc(o)}</button>`).join("")}</div>
    <p id="coopMsg" class="feedback">${esc(st.msg||"")}</p>
    <div class="row"><button id="coopSkip">跳過呢題</button><button data-go="#/calm">🌿 ${t("rest")}</button></div>`}
  </div>`;
}
function bindCoop(){
  bindCommon();
  const st=deepState.coop;
  const readNames=()=>{st.names=[$("#coopNameA").value||"同學 A",$("#coopNameB").value||"同學 B"];};
  if(st.idx>=JQ_COOP_QS.length){const b=$("#coopAgain");if(b)b.onclick=()=>{readNames();st.idx=0;st.turn=0;st.score=0;st.done=false;st.msg="";render();};return;}
  const q=JQ_COOP_QS[st.idx];
  $$("[data-coop-opt]").forEach(b=>b.onclick=()=>{readNames();
    if(+b.dataset.coopOpt===q.a){st.score++;st.msg="✅ 答啱！好合作。";}
    else st.msg="💡 唔緊要，下一題一齊諗。";
    st.idx++;st.turn=1-st.turn;
    if(st.idx>=JQ_COOP_QS.length&&!st.done){st.done=true;deepDone("雙人合作模式",3);}
    render();});
  $("#coopSkip").onclick=()=>{readNames();st.msg="跳過咗，唔扣分。";st.idx++;st.turn=1-st.turn;render();};
}
function viewPrintPack(){
  const st=deepState.print||(deepState.print={sub:"chi",grade:1,html:""});
  return `<h1>🖨️ ${t("printPack")}</h1><p class="muted">老師／家長揀科同年級，一次生成筆記重點＋工作紙，答案分開一頁列印。</p>
  <div class="card no-print"><div class="row">
  <label>${t("subjects")}<select id="ppSub">${JQ_DATA.subjects.map(s=>`<option value="${s.id}" ${st.sub===s.id?"selected":""}>${esc(subjName(s))}</option>`).join("")}</select></label>
  <label>${t("grade")}<select id="ppGrade">${[1,2,3].map(g=>`<option value="${g}" ${st.grade===g?"selected":""}>S${g}</option>`).join("")}</select></label>
  <button class="primary" id="ppMake">生成列印包</button>
  <button id="ppPrint" ${st.html?"":"disabled"}>🖨 ${t("print")}</button></div>
  <p class="small muted">${t("printHint")}</p></div>
  <div id="ppArea">${st.html||`<div class="card"><p>揀好科目年級，撳「生成列印包」。</p></div>`}</div>
  <div class="row no-print"><button data-go="#/deep">← ${t("deep")}</button></div>`;
}
function bindPrintPack(){
  bindCommon();
  const st=deepState.print;
  $("#ppMake").onclick=async()=>{
    st.sub=$("#ppSub").value;st.grade=+$("#ppGrade").value;
    const s=subj(st.sub);const notes=s.grades[st.grade-1];
    let qs=[];try{qs=await loadQuestions(s.id);}catch(e){}
    const sheet=jqMakeWorksheet(qs,s.id,st.grade,10,0);
    const notesHtml=notes.map(n=>`<div class="card"><h3>${esc(n.title)}</h3><ul>${n.points.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>
      <p class="small">例子：${esc(n.example)}</p><p class="small">常見錯誤：${esc(n.mistake)}</p></div>`).join("");
    const qsHtml=sheet.map((q,i)=>`<div class="q"><p><b>${i+1}. ${esc(q.q)}</b></p>
      ${q.options?`<ol type="A">${q.options.map(o=>`<li>${esc(o)}</li>`).join("")}</ol>`:`<p>答：＿＿＿＿＿＿＿＿＿＿</p>`}</div>`).join("");
    const ansHtml=sheet.map((q,i)=>`<li>${esc(jqAnswerText(q))} — ${esc(q.explain||"")}</li>`).join("");
    st.html=`<div class="card"><h2>📦 ${esc(subjName(s))} S${st.grade} 學期列印包</h2>
      <h3>一、筆記重點</h3>${notesHtml}<h3>二、工作紙（${sheet.length} 題）</h3>${qsHtml}</div>
      <div class="card" style="page-break-before:always"><h3>三、答案（分開列印，俾老師／家長）</h3><ol>${ansHtml}</ol></div>`;
    render();toast("列印包已生成，答案分開一頁。");};
  const pp=$("#ppPrint");if(pp)pp.onclick=()=>window.print();
}
function viewBackupQr(){
  const prev=jqBackupPreview(S);const qr=jqBackupQrText(S);
  return `<h1>📱 ${t("backupQr")}</h1><p class="muted">換手機／iPad 搬進度：QR 或檔案都可以。AI Key 一定剔除，傳送前先預覽。</p>
  <div class="card"><h2>👀 傳送前預覽</h2><table>
  <tr><td>成就星</td><td>${prev.stars}</td></tr><tr><td>學習重點已剔</td><td>${prev.done} 項</td></tr>
  <tr><td>玩過小遊戲</td><td>${prev.games} 科</td></tr><tr><td>收藏筆記</td><td>${prev.favs} 篇</td></tr>
  <tr><td>備份大小</td><td>約 ${Math.max(1,Math.round(prev.bytes/1024))} KB</td></tr>
  <tr><td>AI Key</td><td>${prev.keyStripped?"✅ 已剔除，唔會傳送":"⚠️ 檢查中"}</td></tr></table>
  <div class="row"><button class="primary" id="bqMake">生成遷移 QR</button>
  <button id="bqFile">下載備份檔案（剔除 Key）</button></div>
  <div id="bqOut"></div>
  <p class="small muted">QR 只帶進度核心（星星、重點、收藏、遊戲紀錄）；完整備份請用檔案。${qr.fitsQr?"":"而家進度較多，QR 可能太密，建議用檔案。"}</p></div>
  <div class="card"><h2>📥 匯入遷移碼</h2>
  <label>貼上遷移碼（JQBACKUP1: 開頭）<textarea id="bqImport" rows="3" placeholder="JQBACKUP1:..."></textarea></label>
  <div class="row"><button class="primary" id="bqImportBtn">預覽並匯入</button></div>
  <p id="bqMsg" class="feedback"></p></div>
  <div class="row"><button data-go="#/settings">⚙ ${t("settings")}</button><button data-go="#/deep">← ${t("deep")}</button></div>`;
}
function bindBackupQr(){
  bindCommon();
  $("#bqMake").onclick=()=>{
    const qr=jqBackupQrText(S);
    $("#bqOut").innerHTML=`<canvas id="qrCanvas" width="220" height="220" aria-label="備份遷移 QR"></canvas>
      <p class="small">遷移碼（可複製）：</p><textarea id="bqText" rows="3" readonly>${esc(qr.text)}</textarea>
      <div class="row"><button id="bqCopy">複製遷移碼</button></div>`;
    drawQR(qr.text);
    $("#bqCopy").onclick=()=>{const el=$("#bqText");el.select();
      if(navigator.clipboard)navigator.clipboard.writeText(el.value).then(()=>toast("已複製遷移碼。"));
      else toast("請長按選取複製。");};};
  $("#bqFile").onclick=()=>{
    const blob=new Blob([JSON.stringify(jqStripKeys(S),null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="juniorquest-backup.json";a.click();
    toast("備份檔案已下載（已剔除 Key）。");};
  $("#bqImportBtn").onclick=()=>{
    const core=jqParseBackupQr($("#bqImport").value);
    if(!core){$("#bqMsg").textContent="💡 遷移碼格式唔啱，檢查下再試，唔會改動現有進度。";return;}
    const keys=S.apiKeys;
    S.stars=Math.max(S.stars||0,core.stars||0);S.grade=core.grade||S.grade;
    S.done=Object.assign({},S.done,core.done);S.favs=[...new Set([...(S.favs||[]),...(core.favs||[])])];
    S.gameDone=Object.assign({},S.gameDone,core.gameDone);S.game2Done=Object.assign({},S.game2Done,core.game2Done);
    S.sheetDone=Math.max(S.sheetDone||0,core.sheetDone||0);S.mockDone=Math.max(S.mockDone||0,core.mockDone||0);
    S.apiKeys=keys;save();
    $("#bqMsg").textContent="✅ 匯入完成：星星 "+S.stars+"，學習重點 "+Object.values(S.done).filter(Boolean).length+" 項。AI Key 保留本機原有，唔會被覆蓋。";};
}
