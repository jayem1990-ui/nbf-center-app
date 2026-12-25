// 한 앱 껍데기(one.html): 두 앱을 한 화면에서 오가기. 수업노트는 다른 저장소라 여기서는 센터 쪽과 전환만 확인
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));let fails=0;const ck=(n,c)=>{if(!c){fails++;console.log('FAIL',n)}};
await pg.route('**/nbf-class/**',r=>r.fulfill({status:200,contentType:'text/html',body:'<p>수업노트 자리</p><script>window.got=[];addEventListener("message",e=>got.push(e.data))</script>'}));await pg.goto('file:///home/user/nbf-center-app/one.html#ctr');await pg.waitForTimeout(700);const f=pg.frameLocator('#f_ctr');
ck('매출 쪽이 열림',await pg.getAttribute('#sw [data-k=ctr]','aria-pressed')==='true'&&await f.locator('#nav [data-t=rev]').count()===1);
ck('수업 쪽은 누르기 전에는 안 불러옴',!(await pg.getAttribute('#f_cls','src')));
await f.locator('#nav [data-t=rev]').click();await pg.click('#sw [data-k=cls]');ck('수업 쪽으로 전환',await pg.getAttribute('#f_cls','src')==='../nbf-class/'&&await pg.evaluate(()=>document.querySelector('#f_ctr').hidden));
await pg.click('#sw [data-k=ctr]');ck('돌아와도 보던 화면 그대로',await f.locator('#nav [data-t=rev][aria-selected=true]').count()===1);
ck('껍데기는 마지막 본 쪽만 기억',await pg.evaluate(()=>localStorage.getItem('nbf_one_tab')==='ctr'));
// 서로 넘어가기 (file:// 에서는 origin 이 'null' 이라 실제 주소처럼 http 로 확인)
{const http=require('http'),fs=require('fs');const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0].split('#')[0];if(u.startsWith('/nbf-class/')){r.setHeader('content-type','text/html');return r.end('<p>수업노트 자리</p><script>window.got=[];addEventListener("message",e=>got.push(e.data));window.say=m=>parent.postMessage(m,location.origin)</script>')}
 const f='/home/user/nbf-center-app'+u.replace('/nbf-center-app','');fs.readFile(f,(e,b)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',/\.html$/.test(f)?'text/html; charset=utf-8':/\.js$/.test(f)?'text/javascript':'application/octet-stream');r.end(b)})}).listen(0);
const P=srv.address().port,p2=await pg.context().newPage();p2.on('pageerror',e=>errs.push(e.message));await p2.route('https://script.google.com/**',r=>r.fulfill({status:200,contentType:'application/json',body:'{"ok":false}'}));await p2.goto(`http://localhost:${P}/nbf-center-app/one.html#cls`);await p2.waitForTimeout(700);
const C=()=>p2.frames().find(f=>/index\.html/.test(f.url())),N=()=>p2.frames().find(f=>/nbf-class/.test(f.url()));
await N().evaluate(()=>say({nbf:1,go:'ctr',act:'pay',nbid:'n1',name:'실리면안됨'}));await p2.waitForTimeout(1800);
ck('수업 쪽에서 보내면 매출 쪽으로 전환',await p2.getAttribute('#sw [data-k=ctr]','aria-pressed')==='true'&&!!C());
await C().evaluate(()=>{D=defaults();D.members=[{id:'a',name:'가상하나',phone:'',status:'진행중',nbid:'n1'}];save();localStorage.setItem('nbf_nb_conn',JSON.stringify({u:'https://script.google.com/macros/s/FAKE/exec',t:'TOK'}));render()});
await p2.click('#sw [data-k=cls]');await N().evaluate(()=>say({nbf:1,go:'ctr',act:'pay',nbid:'n1'}));await p2.waitForTimeout(300);
ck('그 회원의 결제 창이 열림',await C().evaluate(()=>dlg.open&&/가상하나/.test(dlg.textContent)&&/결제/.test(dlg.querySelector('h2').textContent)));
await C().evaluate(()=>{closeDlg();ui.tab='mem';render();memberDlg('a')});ck('잠금 안내에 수업노트로 가는 버튼',await C().evaluate(()=>!!document.querySelector('#xnbl [data-act=xgocls]')));
await C().evaluate(()=>document.querySelector('#xnbl [data-act=xgocls]').click());await p2.waitForTimeout(300);
ck('수업 쪽으로 넘어가고 id만 전달',await p2.getAttribute('#sw [data-k=cls]','aria-pressed')==='true'&&await N().evaluate(()=>{const m=got[got.length-1];return !!m&&m.act==='member'&&m.cid==='a'&&m.nbid==='n1'&&Object.keys(m).sort().join()==='act,cid,go,nbf,nbid'}));
await p2.evaluate(()=>window.postMessage({nbf:1,go:'ctr',act:'pay'},location.origin));await p2.waitForTimeout(150);ck('두 앱이 아닌 곳에서 온 메시지는 무시',await p2.getAttribute('#sw [data-k=cls]','aria-pressed')==='true');
srv.close()}
// 설정: 그림 칸을 누르면 그 내용만
{const p3=await pg.context().newPage();p3.on('pageerror',e=>errs.push(e.message));await p3.goto('file:///home/user/nbf-center-app/index.html');await p3.waitForTimeout(300);await p3.evaluate(()=>{D=defaults();save();ui.tab='set';render()});
const vis=()=>p3.evaluate(()=>[...document.querySelectorAll('#view details.xsec')].filter(d=>d.offsetParent).map(d=>d.dataset.t));
ck('설정 칸 12개, 처음엔 백업·복원만 보임',await p3.$$eval('#xsg .xqb',a=>a.length)===12&&(await vis()).join()==='백업·복원',await vis());
await p3.click('#xsg [data-act=xsk][aria-label="목표·운영"]');ck('칸을 누르면 그 내용만',(await vis()).join()==='운영 설정'&&await p3.evaluate(()=>!!document.querySelector('#view details.cur [data-act=saveCfg]')&&document.querySelector('#xsg .on').textContent.includes('목표·운영')),await vis());
await p3.evaluate(()=>render());ck('다시 그려도 고른 칸 유지',(await vis()).join()==='운영 설정');
await p3.click('[data-act=xsallt]');ck('전체 펼쳐 보기',(await vis()).length===10&&await p3.evaluate(()=>[...document.querySelectorAll('#view details.xsec')].every(d=>d.open)));
await p3.click('[data-act=xsallt]');ck('다시 칸으로',(await vis()).length===1);
await p3.setViewportSize({width:320,height:640});ck('작은 폰에서 가로로 안 넘침',await p3.evaluate(()=>document.documentElement.scrollWidth<=320));await p3.close()}
const src=require('fs').readFileSync('/home/user/nbf-center-app/one.html','utf8');ck('바깥으로 보내는 코드 없음',!/fetch\(|XMLHttpRequest|https?:\/\//.test(src));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})()
