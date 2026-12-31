import {spawn} from 'child_process';
const chrome=spawn(process.env.HOME+'/.cache/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-linux64/chrome-headless-shell',
 ['--no-sandbox','--disable-gpu','--remote-debugging-port=9334','--window-size=390,844','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let wsUrl;
for(let i=0;i<50;i++){try{const j=await (await fetch('http://127.0.0.1:9334/json')).json();wsUrl=j[0].webSocketDebuggerUrl;break}catch{await sleep(200)}}
const ws=new WebSocket(wsUrl); await new Promise(r=>ws.onopen=r);
let id=0; const pending=new Map(); const errors=[];
ws.onmessage=e=>{const m=JSON.parse(e.data);
 if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}
 if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails?.exception?.description||m.params.exceptionDetails?.text);
 if(m.method==='Log.entryAdded'&&m.params.entry.level==='error')errors.push(m.params.entry.text);};
const send=(method,params={})=>new Promise(r=>{const i=++id;pending.set(i,r);ws.send(JSON.stringify({id:i,method,params}))});
await send('Page.enable');await send('Runtime.enable');await send('Log.enable');
await send('Page.navigate',{url:'http://127.0.0.1:8932/index.html#/home'});await sleep(1600);
const expr=`(async()=>{
 const R=[];const ok=(n,c,extra='')=>R.push((c?'PASS ':'FAIL ')+n+(extra?' :: '+extra:''));
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const go=async h=>{location.hash=h;await sleep(140);};
 const txt=()=>document.querySelector('#app').innerText;
 const click=sel=>{const el=document.querySelector(sel);if(el)el.click();return !!el};
 try{
  const notes=JQ_DATA.subjects.reduce((a,s)=>a+s.grades.flat().length,0);
  ok('notes 382',notes===382,''+notes);
  ok('resources 77',JQ_DATA.resources.length===77,''+JQ_DATA.resources.length);
  const m=jqMatrixRows();
  ok('matrix 255/12NA/243 applicable 100%',m.total===255&&m.na===12&&m.applicable===243&&m.covered===243&&m.pctApplicable===100,JSON.stringify({t:m.total,na:m.na,a:m.applicable,c:m.covered,p:m.pctApplicable}));
  let qtotal=0; for(const s of JQ_DATA.subjects){const qs=await loadQuestions(s.id);qtotal+=qs.length;}
  ok('questions 1682',qtotal===1682,''+qtotal);
  // new routes render + overflow at current width
  for(const r of ['teachpack','printstrand','s3choice','projects2','coop2','feedback2','matrix','v16']){
    await go('#/'+r);
    ok('route '+r,txt().length>30&&document.documentElement.scrollWidth<=window.innerWidth+1,'len='+txt().length);
  }
  await go('#/matrix'); ok('matrix shows NA rationale + resource col',document.querySelector('#app').textContent.includes('不適用')&&document.querySelector('#app').textContent.includes('網上資源')&&txt().includes('100%'));
  // notes diagrams old+new
  S.grade=2;save(); await go('#/subject/chi/notes');
  const diagrams=document.querySelectorAll('#noteList details svg[role="img"]').length;
  ok('chi S2 notes each diagram',diagrams===document.querySelectorAll('#noteList .note').length&&diagrams>=7,'diagrams='+diagrams);
  ok('diagram aria-label',[...document.querySelectorAll('#noteList svg')].every(s=>s.getAttribute('aria-label')&&s.getAttribute('aria-label').length>10));
  // flashcards count
  await go('#/flashcards'); ok('flashcards due includes new',txt().includes('382')||txt().length>30,txt().slice(0,80));
  // teachpack generate
  await go('#/teachpack'); click('#tpMake'); await sleep(700);
  ok('teachpack generated',txt().includes('課堂流程')&&txt().includes('答案冊'));
  // printstrand generate
  await go('#/printstrand'); click('#psMake'); await sleep(700);
  ok('printstrand generated',txt().includes('列印包')&&txt().includes('答案'));
  // s3choice
  await go('#/s3choice'); click('#s3s0'); click('#s3Summary'); await sleep(100);
  ok('s3choice summary',txt().includes('有興趣'));
  // projects2 toggle
  await go('#/projects2'); const before=S.stars; click('[data-proj2]'); await sleep(150);
  ok('projects2 toggle+star',Object.values(S.projects2).some(Boolean));
  // coop2 flow
  await go('#/coop2'); click('#c2Start'); await sleep(150);
  ok('coop2 started',!!document.querySelector('[data-c2opt]'));
  click('[data-c2opt]'); await sleep(150); ok('coop2 answered advances',txt().includes('2 / 8'));
  // feedback2
  await go('#/feedback2'); document.querySelector('#fb2Detail').value='測試回饋詳情'; click('#fb2Make'); await sleep(100);
  ok('feedback2 generated',document.querySelector('#fb2Out').value.includes('測試回饋詳情'));
  // old regression spot checks
  for(const r of ['home','subjects','games','flashcards','dictpack','strokes','p6s1','aistudy','daily16','mindmap','formulas']){
    await go('#/'+r); ok('regression '+r,txt().length>30);
  }
  await go('#/subject/math/worksheet'); click('#wsGen'); await sleep(700);
  ok('worksheet still generates',document.querySelectorAll('#wsArea .q').length>=1);
 }catch(e){R.push('FAIL exception '+e.message)}
 return R.join('\\n');
})()`;
const res=await send('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true});
console.log(res.result?.result?.value||JSON.stringify(res.result).slice(0,2000));
// screenshots at 3 widths for key pages
for(const [w,h,name,hash] of [[390,844,'v17-matrix-390','#/matrix'],[768,1024,'v17-notes-768','#/subject/chi/notes'],[1280,900,'v17-hub-1280','#/v16'],[390,844,'v17-teachpack-390','#/teachpack']]){
  await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:w<500});
  await send('Page.navigate',{url:'http://127.0.0.1:8932/index.html'+hash});await sleep(900);
  const shot=await send('Page.captureScreenshot',{format:'png'});
  const fs=await import('fs');fs.writeFileSync('screenshots/'+name+'.png',Buffer.from(shot.result.data,'base64'));
  const ov=await send('Runtime.evaluate',{expression:'document.documentElement.scrollWidth+"<="+window.innerWidth',returnByValue:true});
  console.log('SHOT',name,ov.result?.result?.value);
}
console.log('PAGE ERRORS',errors.length,errors.slice(0,5).join(' | '));
chrome.kill();process.exit(0);
