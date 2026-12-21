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
 // calm timer
 await go('#/calm'); click('#calmTimer'); await sleep(120);
 ok('calm timer starts', txt().includes('休息中'));
 // review list complete
 await go('#/review');
 if(document.querySelector('[data-review-done]')){const n=S.review.length;click('[data-review-done]');await sleep(80);
   ok('review complete removes', S.review.length===n-1);}
 else ok('review empty state', txt().includes('空'));
 // overflow final
 ok('no horizontal overflow', document.documentElement.scrollWidth<=innerWidth+1, document.documentElement.scrollWidth+'/'+innerWidth);
 }catch(e){R.push('FAIL exception :: '+(e.stack||e));}
 return R.join('\\n');
})()`;
const res=await send('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true,timeout:120000});
console.log(res.result?.result?.value||JSON.stringify(res,null,2).slice(0,4000))
console.log('PAGE ERRORS:',errors.length?errors.join(' | '):'none');
ws.close();chrome.kill();
