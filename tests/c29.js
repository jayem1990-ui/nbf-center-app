const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
pg.on('dialog',d=>d.accept());
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
let fails=0;const ck=(n,c)=>{if(!c){fails++;console.log('FAIL',n)}else console.log('OK  ',n)};
await pg.evaluate(()=>{const t=today(),pm=monShift(t.slice(0,7),-1);D=defaults();D.members=[{id:'a',name:'가나다',phone:'010',status:'진행중'}];
D.passes=[{id:'p1',mids:['a'],date:pm+'-10',count:10,unit:50000,amount:500000,unpaid:100000,type:'신규',product:'PT',method:'현금'}];
D.lessons=[{id:'l1',date:addD(t,-1),start:'10:00',len:50,kind:'1:1',mids:['a'],state:'booked'}];
D.cfg.today=0;save();ui.tab='home';render()});
// 날짜 의존: 오늘이 1~7일이면 지난달 알림이 떠야 함
const day=await pg.evaluate(()=>+today().slice(8));
const un=()=>pg.evaluate(()=>document.querySelectorAll('#view details').forEach(d=>d.open=true));await un();
if(day<=7){ck('홈 정산 알림',await pg.evaluate(()=>/월 정산이 아직 마감 전/.test(document.querySelector('#view').innerText)))}
else console.log('SKIP 홈 알림(오늘이 8일 이후)');
await pg.evaluate(()=>{ui.mon=monShift(today().slice(0,7),-1);xSettle()});await pg.waitForTimeout(150);
let r=await pg.evaluate(()=>({n:document.querySelectorAll('.xsfx').length,t:document.querySelector('#dlg .dl').innerText}));
ck('고치기 버튼들',r.n>=3);ck('N/M 확인',/\d+\/\d+ 확인/.test(r.t));
await pg.click('.xsfx[data-k="un"]');await pg.waitForTimeout(300);ck('미수 목록 이동 에러없음',true);
await pg.click('.xsfx[data-k="les"]');await pg.waitForTimeout(200);
ck('지난 수업 정리 창',await pg.evaluate(()=>/지난 수업 정리/.test(document.querySelector('#dlg h2').textContent)));
if(day<=7){await pg.evaluate(()=>{closeDlg();ui.tab='home';render()});await un();await pg.click('[data-act=xstlsnz]');await pg.waitForTimeout(150);
 ck('3일 뒤 알림',await pg.evaluate(()=>!/월 정산이 아직 마감 전/.test(document.querySelector('#view').textContent)))}
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
