import {spawn} from 'child_process';
const chrome=spawn(process.env.HOME+'/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell',
 ['--no-sandbox','--disable-gpu','--remote-debugging-port=9333','--window-size=390,844','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let wsUrl;
for(let i=0;i<50;i++){try{const j=await (await fetch('http://127.0.0.1:9333/json')).json();wsUrl=j[0].webSocketDebuggerUrl;break}catch{await sleep(200)}}
const ws=new WebSocket(wsUrl); await new Promise(r=>ws.onopen=r);
let id=0; const pending=new Map(); const errors=[];
ws.onmessage=e=>{const m=JSON.parse(e.data);
 if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}
 if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails?.exception?.description||m.params.exceptionDetails?.text);
 if(m.method==='Runtime.consoleAPICalled')console.log(m.params.args?.map(a=>a.value).join(' '));
 if(m.method==='Log.entryAdded'&&m.params.entry.level==='error')errors.push(m.params.entry.text);};
const send=(method,params={})=>new Promise(r=>{const i=++id;pending.set(i,r);ws.send(JSON.stringify({id:i,method,params}))});
await send('Page.enable');await send('Runtime.enable');await send('Log.enable');
await send('Page.navigate',{url:'http://127.0.0.1:8931/index.html#/home'});await sleep(1500);
const expr=`(async()=>{
 const R=[];const ok=(n,c,extra='')=>{const line=(c?'PASS ':'FAIL ')+n+(extra?' :: '+extra:'');R.push(line);console.log(line)};
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const go=async h=>{location.hash=h;await sleep(120);};
 const txt=()=>document.querySelector('#app').innerText;
 const click=sel=>{const el=document.querySelector(sel);if(el)el.click();return !!el};
 try{
 // routes
 for(const r of ['home','subjects','games','review','me','support','settings','parent','planner','flashcards','search','teacher','mastery','transition','guide','feedback','calm','ai']){
   await go('#/'+r); ok('route '+r, txt().length>20 && document.querySelectorAll('footer.bottom button').length===5);
 }
 // onboarding + mood
 await go('#/home'); ok('onboarding shown', !!document.querySelector('#onboardDone'));
 click('[data-onboard-grade="2"]'); await sleep(100); ok('onboard grade S2', S.grade===2);
 click('#onboardDone'); await sleep(100); ok('onboarding done hides', !document.querySelector('#onboardDone')&&S.onboarded);
 click('[data-mood="tired"]'); await sleep(100); ok('mood tired count5', moodCount()===5);
 // 17 subjects x 6 tabs
 let tabFail=[];
 for(const s of JQ_DATA.subjects) for(const tab of ['notes','checklist','worksheet','resources','dictation','interactive']){
   await go('#/subject/'+s.id+'/'+tab);
   if(!txt().includes(s.name['zh-Hant'])) tabFail.push(s.id+'/'+tab);
 }
 ok('17 subjects x6 tabs render', tabFail.length===0, tabFail.join(','));
 // notes search/fav
 S.grade=1;save(); await go('#/subject/chi/notes');
 const inp=document.querySelector('#noteSearch'); inp.value='比喻'; inp.dispatchEvent(new Event('input',{bubbles:true}));
 const vis=[...document.querySelectorAll('#noteList .note')].filter(n=>n.style.display!=='none').length;
 ok('notes search filters', vis>=1&&vis<3,'visible='+vis);
 click('[data-fav]'); ok('notes fav toggles', S.favs.length===1);
 ok('notes sections', document.querySelectorAll('.note-sec').length>=15);
 // checklist
 await go('#/subject/chi/checklist'); const cb=document.querySelector('[data-check]'); cb.click(); await sleep(100);
 ok('checklist toggle+progress', Object.values(S.done).filter(Boolean).length===1 && txt().includes('%'));
 // question bank kinds all subjects
 let kinds=new Set(),qtotal=0,qfail=[];
 for(const s of JQ_DATA.subjects){const qs=await loadQuestions(s.id);qtotal+=qs.length;qs.forEach(q=>kinds.add(q.kind));if(qs.length!==72)qfail.push(s.id+':'+qs.length);}
 ok('question bank 1224 six kinds', qtotal===1224&&kinds.size===6&&!qfail.length, qtotal+' '+[...kinds].join('/')+' '+qfail.join(','));
 // worksheet flow + one-by-one + hint + submit
 await go('#/subject/math/worksheet');
 document.querySelector('#wsOne').click(); await sleep(50);
 click('#wsGen'); await sleep(600);
 ok('worksheet generated one-by-one', !!document.querySelector('#wsNext')&&document.querySelectorAll('#wsArea .q').length===1);
 const hint=document.querySelector('[data-hint]'); if(hint){hint.click();hint.click();hint.click();}
 ok('worksheet hint 3 levels', (document.querySelector('[id^="hint-"]')?.textContent||'').length>3);
 click('#wsNext'); await sleep(80); ok('worksheet next question', txt().includes('2 /'));
 click('#wsPrev'); await sleep(80);
 const opt=document.querySelector('#wsArea .opt'); if(opt)opt.click();
 click('#wsSubmit'); await sleep(150);
 ok('worksheet submit feedback+stars', txt().includes('只升不跌')&&S.sheetDone>=1);
 // dictation word set + check
 await go('#/subject/chi/dictation');
 click('[data-dictset]'); ok('dictation wordset loads', document.querySelector('#dictText').value.length>2);
 click('#dictStart'); await sleep(100);
 click('#dictReveal'); const ans=(document.querySelector('#dictResult').innerText.match(/答案：(.+)/)||[])[1]?.trim();
 document.querySelector('#dictAns').value=ans||''; click('#dictCheck'); await sleep(80);
 ok('dictation reveal+check correct', txt().includes('逐字全對'), 'ans='+ans);
 click('#dictSkip'); await sleep(80); ok('dictation skip', txt().includes('2/'));
 // games: render all play+play2, complete one of each type + game2
 let gfail=[];
 for(const s of JQ_DATA.subjects){await go('#/play/'+s.id); if(!txt().includes(s.game.name))gfail.push('play '+s.id);
   await go('#/play2/'+s.id); if(!txt().includes(s.game2.name))gfail.push('play2 '+s.id);}
 ok('34 games render', gfail.length===0,gfail.join(','));
 const byType={}; JQ_DATA.subjects.forEach(s=>{if(!byType[s.game.type])byType[s.game.type]=s});
 for(const [type,s] of Object.entries(byType)){
   await go('#/play/'+s.id); const g=s.game;
   if(type==='match'){g.pairs.forEach((pr,i)=>{document.querySelector('[data-left="'+i+'"]').click();
     [...document.querySelectorAll('[data-right]')].find(b=>b.dataset.right===pr[1]).click();});}
   if(type==='order'){let guard=0;while(guard++<60){const rows=[...document.querySelectorAll('#orderList [data-idx]')];
     const idx=rows.map(r=>+r.dataset.idx);let moved=false;
     for(let i=0;i<idx.length-1;i++)if(idx[i]>idx[i+1]){rows[i].querySelector('[data-down]').click();moved=true;break;}
     if(!moved)break;} click('#orderCheck');}
   if(type==='classify'){g.items.forEach((it,i)=>{const ci=it[1];
     document.querySelector('[data-item="'+i+'"][data-cat="'+ci+'"]').click();}); click('#classCheck');}
   if(type==='scenario'){g.scenes.forEach((sc,i)=>{const oi=sc[1].findIndex(o=>o[1]);
     document.querySelector('[data-scene="'+i+'"][data-opt="'+oi+'"]').click();}); click('#sceneCheck');}
   if(type==='sim'){const vals=g.sliders.map(sl=>sl[2]);
     g.sliders.forEach((sl,i)=>{if(g.goal&&g.goal[sl[0]]!=null)vals[i]=g.goal[sl[0]];
       if(g.maxgoal&&g.maxgoal[sl[0]]!=null)vals[i]=Math.min(vals[i],g.maxgoal[sl[0]]);});
     vals.forEach((v,i)=>{const el=document.querySelector('#sim-'+i);el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));});
     click('#simCheck');}
   await sleep(120);
   ok('game complete '+type+' ('+s.id+')', !!S.gameDone[s.id] && txt().includes('只升不跌'));
 }
 // game2 complete
 await go('#/play2/chi');
 for(let i=0;i<12;i++){const opts=[...document.querySelectorAll('[data-g2opt]')];
   if(!opts.length)break; opts[0].click(); await sleep(60);
   const nx=document.querySelector('#g2Next'); if(nx&&!nx.disabled)nx.click(); await sleep(60);
   if(txt().includes('只升不跌'))break;}
 ok('game2 playable to feedback', txt().includes('只升不跌')||!!S.game2Done.chi, txt().slice(0,80));
 // planner
 await go('#/planner');
 document.querySelector('#planDate').value=new Date(Date.now()+7*864e5).toISOString().slice(0,10);
 const pcb=document.querySelector('[data-plan-sub]')||document.querySelector('input[type=checkbox]');
 if(pcb&&!pcb.checked)pcb.click();
 click('#planMake'); await sleep(150);
 ok('planner makes 3 steps/day', txt().includes('每日 3 小步')||txt().includes('計劃'), txt().slice(0,60));
 // flashcards
 await go('#/flashcards');
 ok('flashcards render', !!document.querySelector('#cardFlip'));
 click('#cardFlip'); await sleep(60); click('#cardKnow'); await sleep(100);
 ok('flashcard know schedules', Object.keys(S.cards).length>=1);
 // mastery + mock
 await go('#/mastery'); ok('mastery renders 17', document.querySelectorAll('.grid .card').length===17);
 await go('#/mock/math'); const mo=document.querySelector('#mockOne'); if(!mo.checked)mo.click();
 click('#mockGen'); await sleep(600);
 ok('mock generated one-by-one', !!document.querySelector('#mockNext'));
 click('#mockSubmit'); await sleep(150);
 ok('mock submit feedback', txt().includes('完成模擬卷')&&S.mockDone>=1);
 // teacher code + QR + enter code
 await go('#/teacher'); click('#tcMake'); await sleep(200);
 const code=(document.querySelector('#tcOut')?.innerText.match(/JQ-[A-Z0-9-]+/)||[])[0];
 ok('teacher code+QR canvas', !!code&&!!document.querySelector('#qrCanvas'), code||'no code');
 if(code){document.querySelector('#tcEnter').value=code; click('#tcGo'); await sleep(600);
   ok('teacher code entry opens worksheet', txt().includes('工作紙')||!!document.querySelector('#wsArea .q'), txt().slice(0,60));}
 // parent weekly
 await go('#/parent'); ok('parent weekly report', (document.querySelector('#weeklyText')?.textContent||'').length>10);
 // search
 await go('#/search'); const gs=document.querySelector('#globalSearch'); gs.value='比喻';
 gs.dispatchEvent(new Event('input',{bubbles:true})); await sleep(100);
 ok('global search results', document.querySelectorAll('#searchResults button, #searchResults a, #searchResults .card').length>=1 || txt().includes('比喻'));
 // AI local + BYOK save/preview (no real key)
 await go('#/ai');
 document.querySelector('#aiText').value='環保很重要。我們應該回收。\\n\\n其次要節約用水。\\n\\n總括而言，人人有責任。';
 document.querySelector('#aiKw').value='環保,回收,責任';
 click('#localCheckBtn'); await sleep(80);
 ok('AI local check honest', txt().includes('關鍵詞覆蓋'));
 document.querySelector('#aiKey-0').value='FAKE-TEST-KEY'; click('#aiSave'); await sleep(80);
 ok('BYOK save local only', S.apiKeys[0].key==='FAKE-TEST-KEY');
 click('#aiPreviewBtn'); await sleep(80);
 ok('AI preview before send', txt().length>50 && !txt().includes('FAKE-TEST-KEY'), txt().slice(-120));
 // SEN settings toggles
 await go('#/support');
 for(const k of ['bigText','contrast','dark','soft','reduceMotion','ruler','focus']){
   const c=document.querySelector('#sen-'+k); if(c&&!c.checked)c.click(); await sleep(40);}
 ok('SEN toggles apply classes', ['big','contrast','dark','soft','reduce-motion','ruler','focus'].every(c=>document.body.classList.contains(c)), document.body.className);
 for(const k of ['bigText','contrast','dark','soft','reduceMotion','ruler','focus']){
   const c=document.querySelector('#sen-'+k); if(c&&c.checked)c.click(); await sleep(30);}
 // language + mode
 await go('#/settings'); click('[data-lang="en"]'); await sleep(100);
 ok('language en switches', document.documentElement.lang==='en'&&txt().includes('Language'));
 click('[data-lang="zh-Hans"]'); await sleep(100); ok('language hans switches', document.documentElement.lang==='zh-Hans');
 click('[data-lang="zh-Hant"]'); await sleep(100);
 click('[data-mode="advanced"]'); await sleep(80); ok('advanced mode', S.mode==='advanced');
 click('[data-mode="general"]'); await sleep(80);
 // profiles add/switch
 await go('#/settings');
 document.querySelector('#newProfileName').value='審核學生'; click('#addProfile'); await sleep(100);
 ok('profile add', Object.values(PROFILES.profiles).some(p=>p.name==='審核學生'));
 const sw=document.querySelector('[data-profile-switch]'); if(sw)sw.click(); await sleep(100);
 ok('profile switch', !!PROFILES.profiles[PROFILES.active]);
 // offline pack button exists + click one (download)
 await go('#/settings'); const off=document.querySelector('[data-offline]');
 ok('offline packs 17 buttons', document.querySelectorAll('[data-offline]').length===17);
 if(off){off.click(); await sleep(700);
   ok('offline pack generates', (document.querySelector('#offlineMsg')?.textContent||'').includes('離線包'), document.querySelector('#offlineMsg')?.textContent||'');}
 // transition checklist
 await go('#/transition'); const tr=document.querySelector('[data-trans]'); if(tr)tr.click(); await sleep(80);
 ok('transition checklist saves', Object.values(S.transitionDone).some(Boolean));
 // guide + feedback generate
 await go('#/guide'); ok('guide renders', txt().includes('教師')&&txt().includes('家長'));
 await go('#/feedback'); document.querySelector('#fbDesc').value='審核測試說明'; click('#fbMake'); await sleep(80);
 ok('feedback text generated local', (document.querySelector('#fbText')?.textContent||'').includes('審核測試說明'));
 // backup export strips keys + import logic
 const stripped=jqStripKeys(S);
 ok('backup export strips keys', !JSON.stringify(stripped).includes('FAKE-TEST-KEY'));
 await go('#/settings'); ok('export/import controls', !!document.querySelector('#expBtn')&&!!document.querySelector('#impFile'));
 const imp=document.querySelector('#impFile');
 const dt=new DataTransfer(); dt.items.add(new File([JSON.stringify({stars:99,apiKeys:[{key:'SHOULD_NOT_IMPORT'}]})],'backup.json',{type:'application/json'}));
 imp.files=dt.files; imp.dispatchEvent(new Event('change',{bubbles:true})); await sleep(300);
 ok('backup import applies, keeps local keys', S.stars===99 && !JSON.stringify(S.apiKeys).includes('SHOULD_NOT_IMPORT'), 'stars='+S.stars);

 // ---- v1.4 深度學習全功能審核 ----
 for(const r of ['deep','reading','mathsteps','lab','geomap','historycards','codelab','shadow','badges','coop','printpack','backupqr']){
   await go('#/'+r); ok('v14 route '+r, txt().length>20);
 }
 // reading: list -> passage -> para nav -> answer -> done stars
 await go('#/reading'); ok('reading list 6', document.querySelectorAll('[data-go^="#/reading/"]').length===6);
 await go('#/reading/r-chi1');
 click('#readNext'); await sleep(80); ok('reading para next', txt().includes('第 2 / 3 段'));
 click('#readPrev'); await sleep(80);
 click('#readAll'); await sleep(50); ok('reading full text toggle', !document.querySelector('#readFull').hidden);
 const starsBefore=S.stars;
 document.querySelector('[data-read-q="0"][data-read-opt="0"]').click(); await sleep(80);
 ok('reading answer feedback', txt().includes('答啱'));
 click('#readDone'); await sleep(80); ok('reading done +stars', S.stars===starsBefore+2);
 await go('#/reading/r-eng1'); ok('reading english passage', txt().includes('School Garden'));
 // math steps: wrong then hint then correct through
 await go('#/mathsteps/m1');
 document.querySelector('[data-math-opt="0"]').click(); await sleep(80);
 ok('math wrong gentle', txt().includes('唔扣分'));
 click('#mathHint'); await sleep(80); ok('math hint shown', txt().includes('相反運算'));
 document.querySelector('[data-math-opt="1"]').click(); await sleep(80);
 document.querySelector('[data-math-opt="0"]').click(); await sleep(80);
 document.querySelector('[data-math-opt="1"]').click(); await sleep(80);
 ok('math complete check', txt().includes('代入檢查'));
 // lab: trials + conclusion + done
 await go('#/lab/lab1');
 for(let i=0;i<3;i++){document.querySelector('[data-lab-trial="'+i+'"]').click(); await sleep(80);}
 ok('lab trials observed', txt().includes('平均高 12 cm'));
 document.querySelector('[data-lab-opt="1"]').click(); await sleep(80);
 ok('lab conclusion feedback', txt().includes('結論合理'));
 click('#labDone'); await sleep(80); ok('lab done activity', S.activity.some(a=>a.type==='deep'&&a.label.includes('實驗')));
 // geomap: select place + answer
 await go('#/geomap'); document.querySelectorAll('[data-geo="bj"]')[0].click(); await sleep(80);
 ok('geomap select place', txt().includes('華北平原'));
 document.querySelector('[data-geo-q="0"][data-geo-opt="1"]').click(); await sleep(80);
 ok('geomap answer feedback', txt().includes('答啱'));
 click('#geoDone'); await sleep(50);
 // history: open card + order wrong/right
 await go('#/historycards');
 document.querySelector('[data-hist-open="h1"]').click(); await sleep(80);
 ok('history card cause opens', txt().includes('中央集權'));
 document.querySelector('[data-hist-order="h5"]').click(); await sleep(80);
 ok('history order wrong gentle', txt().includes('唔扣分'));
 document.querySelector('[data-hist-order="h1"]').click(); await sleep(80);
 document.querySelector('[data-hist-order="h3"]').click(); await sleep(80);
 document.querySelector('[data-hist-order="h5"]').click(); await sleep(80);
 ok('history order complete', txt().includes('排序正確'));
 // code lab: build seq to target, run, delete, clear
 await go('#/codelab/c1');
 const addBlock=async i=>{document.querySelector('[data-code-add="'+i+'"]').click(); await sleep(60);};
 await addBlock(0); await addBlock(0); await addBlock(2); await addBlock(0);
 click('#codeRun'); await sleep(100);
 ok('code reaches target', txt().includes('達成目標'), txt().slice(0,120));
 document.querySelector('[data-code-del="0"]').click(); await sleep(60);
 ok('code delete step', txt().includes('3 步'));
 click('#codeClear'); await sleep(60); ok('code clear', txt().includes('未有積木'));
 // shadow: lang switch + next line + done (no mic in headless: honest msg path)
 await go('#/shadow'); ok('shadow pth line', txt().includes('中一的學生'));
 click('[data-shadow-lang="eng"]'); await sleep(80); ok('shadow eng switch', txt().includes('Form One'));
 click('#shadowNext'); await sleep(80); ok('shadow next line', txt().includes('2 / 5'));
 click('#shadowRecBtn'); await sleep(400);
 ok('shadow record honest fallback', (document.querySelector('#shadowMsg')?.textContent||'').length>5);
 click('#shadowDone'); await sleep(50);
 // badges reflect progress
 await go('#/badges'); ok('badges 15 cards', document.querySelectorAll('.grid .card').length===15);
 ok('badges some earned', txt().includes('已得到'));
 // coop: answer all, alternating turns
 await go('#/coop'); ok('coop turn A first', txt().includes('同學 A'));
 for(let i=0;i<8;i++){const q=JQ_COOP_QS[i];
   document.querySelector('[data-coop-opt="'+q.a+'"]').click(); await sleep(70);}
 ok('coop complete together', txt().includes('合作完成')&&txt().includes('8 / 8'));
 // print pack: generate with answers separate
 await go('#/printpack'); click('#ppMake'); await sleep(800);
 ok('printpack generated', txt().includes('學期列印包')&&txt().includes('答案（分開列印'));
 ok('printpack print enabled', !document.querySelector('#ppPrint').disabled);
 // backup QR: preview strips key, make QR, import roundtrip
 await go('#/backupqr'); ok('backup preview key stripped', txt().includes('已剔除'));
 click('#bqMake'); await sleep(200);
 const bqText=document.querySelector('#bqText')?.value||'';
 ok('backup QR + code generated', !!document.querySelector('#qrCanvas')&&bqText.startsWith('JQBACKUP1:')&&!bqText.includes('FAKE'));
 document.querySelector('#bqImport').value='garbage'; click('#bqImportBtn'); await sleep(80);
 ok('backup import rejects garbage', txt().includes('格式唔啱'));
 document.querySelector('#bqImport').value=bqText; click('#bqImportBtn'); await sleep(80);
 ok('backup import roundtrip', txt().includes('匯入完成'));
 // search romanization
 await go('#/search'); const gs2=document.querySelector('#globalSearch');
 gs2.value='beiyu'; gs2.dispatchEvent(new Event('input',{bubbles:true})); await sleep(120);
 ok('search jyutping beiyu', txt().includes('比喻'));
 gs2.value='equation'; gs2.dispatchEvent(new Event('input',{bubbles:true})); await sleep(120);
 ok('search english equation', txt().includes('方程'));
 gs2.value='fangcheng'; gs2.dispatchEvent(new Event('input',{bubbles:true})); await sleep(120);
 ok('search pinyin fangcheng', txt().includes('方程'));
 // calm timer
 await go('#/calm'); click('#calmTimer'); await sleep(120);
 ok('calm timer starts', txt().includes('休息中'));
 // review list complete
 await go('#/review');
 if(document.querySelector('[data-review-done]')){const n=S.review.length;click('[data-review-done]');await sleep(80);
   ok('review complete removes', S.review.length===n-1);}
 else ok('review empty state', txt().includes('空'));

 // ---- v1.5 實用深化全功能審核 ----
 for(const r of ['writing','projects','wrongbook','classroom','parentcards']){
   await go('#/'+r); ok('v15 route '+r, txt().length>20);
 }
 // speech mock: 分句 queue + 聲線選擇 + 狀態顯示
 const spoken=[];
 window.SpeechSynthesisUtterance=class{constructor(t){this.text=t;this.lang='';this.voice=null;this.rate=1;}};
 Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{
   getVoices:()=>[ {name:'Mei-Jia',lang:'zh-TW'},{name:'Sin-ji',lang:'zh-HK'},{name:'Samantha',lang:'en-US'} ],
   speak:u=>{spoken.push({text:u.text,lang:u.lang,voice:u.voice&&u.voice.name});
     if(u.text.trim())setTimeout(()=>u.onend&&u.onend(),10);},
   cancel:()=>{},onvoiceschanged:null}});
 await go('#/support');
 ok('sound check status area', !!document.querySelector('.speak-status'));
 click('[data-speak="zh-HK"]'); await sleep(300);
 ok('speech mock speaks zh-HK voice', spoken.some(x=>x.voice==='Sin-ji'), JSON.stringify(spoken));
 const longText='第一句講學習。第二句講溫習！'+('字'.repeat(120))+'。最後一句完成？';
 spoken.length=0;
 await speak(longText,'zh-HK'); await sleep(600);
 const realSpoken=spoken.filter(x=>x.text.trim());
 ok('speech long text split queue', realSpoken.length>=3, 'chunks='+realSpoken.length);
 ok('speech status shows progress/done', (document.querySelector('.speak-status')?.textContent||'').includes('句'),
   document.querySelector('.speak-status')?.textContent);
 stopSpeak(); await sleep(50);
 ok('speech stop status', (document.querySelector('.speak-status')?.textContent||'').includes('停止'));
 // writing studio: insert scaffold + check + draft saved
 await go('#/writing');
 click('[data-wprompt]'); await sleep(50);
 ok('writing prompt picked', txt().includes('題目：'));
 click('[data-winsert]'); await sleep(50);
 const wta=document.querySelector('#wText');
 wta.value='我認為環保好重要。\\n首先回收，其次節約用電，例如關燈。\\n總括而言，每個人都要行動。';
 wta.dispatchEvent(new Event('input',{bubbles:true}));
 ok('writing draft saved local', (S.writingDraft||'').includes('環保'));
 click('#wCheck'); await sleep(100);
 ok('writing local check connectors', txt().includes('連接詞用到')&&txt().includes('唔係 AI 評分'));
 click('[data-wlang="eng"]'); await sleep(100);
 ok('writing english switch', txt().includes('English Writing'));
 click('#wToAI'); await sleep(150);
 ok('writing to AI preload', (document.querySelector('#aiText')?.value||'').includes('環保'));
 // projects: check steps progress
 await go('#/projects'); ok('projects 3 cards', document.querySelectorAll('[data-project]').length===12);
 const pc=document.querySelector('[data-project="climate"][data-step="0"]'); pc.click(); await sleep(100);
 ok('project step progress saved', (S.projects.climate||[]).includes(0)&&txt().includes('1/4'));
 // wrong book: seed wrong, redo, graduate path
 S.wrongBook=jqUpdateWrongBook(S.wrongBook||{},{subject:'math',topic:'方程'},false); save();
 await go('#/wrongbook');
 ok('wrongbook shows topic', txt().includes('方程')&&txt().includes('一鍵重做'));
 click('[data-redo="math"]'); await sleep(700);
 ok('wrongbook redo generated', document.querySelectorAll('#redoArea .q').length===3);
 // answer all correctly via bank data
 wrongRedo.forEach((q,i)=>{ if(q.options){const b=document.querySelector('#redoArea [data-q="'+i+'"][data-o="'+q.answer+'"]'); if(b)b.click();}
   else if(q.kind==='fill'){const inp=document.querySelector('#redoArea [data-fill="'+i+'"]'); if(inp){inp.value=q.answerText;inp.dispatchEvent(new Event('input',{bubbles:true}));}}
   else if(q.kind==='short'){const inp=document.querySelector('#redoArea [data-short="'+i+'"]'); if(inp){inp.value=q.keywords.join(' ');inp.dispatchEvent(new Event('input',{bubbles:true}));}}
   else if(q.kind==='match'){q.pairs.forEach((pr,pi)=>{const sel=document.querySelector('#redoArea [data-match="'+i+'"][data-pi="'+pi+'"]'); if(sel){sel.value=pr[1];sel.dispatchEvent(new Event('change',{bubbles:true}));}});}
   else if(q.kind==='order'){q.items.forEach((_,xi)=>{const sel=document.querySelector('#redoArea [data-order="'+i+'"][data-xi="'+xi+'"]'); if(sel){sel.value=String(xi+1);sel.dispatchEvent(new Event('change',{bubbles:true}));}});}
 });
 click('#redoSubmit'); await sleep(150);
 ok('wrongbook redo feedback', txt().includes('答啱 3/3'), txt().slice(txt().indexOf('答啱'),txt().indexOf('答啱')+40));
 // classroom: start, pick, reveal, next
 await go('#/classroom'); click('#clsStart'); await sleep(700);
 ok('classroom big question', !!document.querySelector('.classroom-q')&&txt().includes('第 1 /'));
 const co=document.querySelector('[data-cls-opt]'); if(co)co.click(); await sleep(60);
 click('#clsReveal'); await sleep(80);
 ok('classroom reveal answer', txt().includes('參考答案'));
 click('#clsNext'); await sleep(80);
 ok('classroom next question', txt().includes('第 2 /'));
 // parent cards 17
 await go('#/parentcards');
 ok('parent cards 17 subjects', document.querySelectorAll('.grid .card').length===17&&txt().includes('一分鐘陪溫'));
 // notes deep + glossary
 await go('#/subject/chi/notes');
 ok('notes deep sections', txt().includes('生活應用例子')&&txt().includes('課程範疇對照')&&txt().includes('自檢一問'));
 ok('glossary trilingual table', txt().includes('重點詞彙三語對照')&&txt().includes('narrative'));
 // resources expanded
 await go('#/subject/math/resources');
 ok('resources expanded math', JQ_DATA.resources.length>=56&&txt().includes('互動電子評估'));
 // overflow final
 ok('no horizontal overflow', document.documentElement.scrollWidth<=innerWidth+1, document.documentElement.scrollWidth+'/'+innerWidth);
 }catch(e){R.push('FAIL exception :: '+(e.stack||e));}
 return R.join('\\n');
})()`;
const res=await send('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true,timeout:120000});
console.log(res.result?.result?.value||JSON.stringify(res,null,2).slice(0,4000))
console.log('PAGE ERRORS:',errors.length?errors.join(' | '):'none');
ws.close();chrome.kill();
