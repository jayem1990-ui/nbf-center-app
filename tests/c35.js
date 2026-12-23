const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
let fails=0;const ck=(n,c)=>{if(!c){fails++;console.log('FAIL',n)}else console.log('OK  ',n)};
const T=()=>pg.evaluate(()=>document.querySelector('#dlg .dl').innerText);
await pg.evaluate(()=>{const t=today();D=defaults();D.members=[{id:'a',name:'가나다',phone:'010-1111-2222',status:'진행중'},{id:'b',name:'나둘셋',phone:'',status:'진행중'}];
D.passes=[{id:'p1',mids:['a'],date:addD(t,-60),count:30,unit:50000,amount:1500000,unpaid:0,type:'신규',product:'PT',method:'카드'}];
D.lessons=[...Array(11)].map((_,i)=>({id:'l'+i,date:addD(t,-30+i*2),start:'10:00',len:50,kind:'1:1',mids:['a'],state:'done'}));
save();ui.tab='lead';render()});
ck('상담 탭 도구 버튼',await pg.evaluate(()=>!!document.querySelector('#view [data-act=xthub]')));
await pg.click('#view [data-act=xthub]');await pg.waitForTimeout(100);
ck('허브 11개',await pg.evaluate(()=>document.querySelectorAll('#dlg [data-act=xtool]').length===11));
// 견적
await pg.click('#dlg [data-k=calc]');await pg.fill('#xc_p','66000');await pg.fill('#xc_d','10');await pg.click('[data-act=xtcalc]');await pg.waitForTimeout(100);
let t=await pg.evaluate(()=>document.querySelector('#xmt').value);
ck('견적 계산',/24회/.test(t)&&/12주/.test(t)&&/10% 할인 1,426,000원/.test(t)&&/회당 59,417원/.test(t));
await pg.click('#dlg [data-act=xthub]');
// 망설임
await pg.click('#dlg [data-k=rej]');ck('망설임 6개',await pg.evaluate(()=>document.querySelectorAll('#dlg details').length===6));await pg.click('#dlg [data-act=xthub]');
// 가격 답장
await pg.click('#dlg [data-k=price]');await pg.fill('#xpt','PT 10회 600,000원');await pg.click('[data-act=xtpsave]');await pg.waitForTimeout(100);
ck('가격 답장',await pg.evaluate(()=>/PT 10회 600,000원/.test(document.querySelector('#xmt').value)&&D.cfg.priceText==='PT 10회 600,000원'));await pg.click('#dlg [data-act=xthub]');
// 문구 점검
await pg.click('#dlg [data-k=bad]');await pg.fill('#xbadt','허리 통증 완치! 100% 보장');await pg.waitForTimeout(100);
ck('과장 표현 검출',await pg.evaluate(()=>/완치/.test(document.querySelector('#xbadr').innerText)&&/보장/.test(document.querySelector('#xbadr').innerText)));
await pg.click('[data-act=xbadfix]');ck('고치기',await pg.evaluate(()=>!/완치|보장/.test(document.querySelector('#xbadt').value)));await pg.click('#dlg [data-act=xthub]');
// 올린 글 기록
await pg.click('#dlg [data-k=post]');await pg.click('[data-act=xtpost][data-c="블로그"]');await pg.click('[data-act=xtpost][data-c="당근"]');await pg.waitForTimeout(100);
ck('글 기록 2건',await pg.evaluate(()=>D.cfg.posts.length===2&&/이번 달 2건/.test(document.querySelector('#dlg .dl').innerText)));
await pg.click('[data-act=xtpostundo]');ck('기록 취소',await pg.evaluate(()=>D.cfg.posts.length===1));await pg.click('#dlg [data-act=xthub]');
// 리뷰 답글
await pg.click('#dlg [data-k=rvr]');await pg.fill('#xrvt','허리가 좋아졌어요');await pg.selectOption('#xrvs','5');await pg.click('[data-act=xtrv]');await pg.waitForTimeout(100);
ck('리뷰 답글',await pg.evaluate(()=>/몸 상태에 맞춰/.test(document.querySelector('#xmt').value)));await pg.click('#dlg [data-act=xthub]');
// 후기 요청
await pg.click('#dlg [data-k=rvq]');t=await T();ck('후기 대상 1명',/가나다/.test(t)&&!/나둘셋/.test(t));
await pg.click('[data-act=xtrvask][data-only="1"]');await pg.waitForTimeout(100);ck('요청 처리 후 목록에서 빠짐',await pg.evaluate(()=>D.members[0].rvAsk&&/대상이 없어요/.test(document.querySelector('#dlg .dl').innerText)));
// 성과 카드가 센터앱 기록을 합산
await pg.evaluate(()=>{D.leads=[];ui.tab='rev';ui.rv='ana';ui.mon=today().slice(0,7);render()});
ck('성과표에 글 반영',await pg.evaluate(()=>{const r=[...document.querySelectorAll('#xmkc tr')].find(x=>x.innerText.startsWith('블로그'));return r&&/1/.test(r.innerText.split('\t')[1])}));
// 홍보 알림(8일 이상)
await pg.evaluate(()=>{D.cfg.posts=[{d:addD(today(),-9),c:'블로그'}];ui.tab='home';render()});
ck('홍보 지연 배너',await pg.evaluate(()=>/마지막 홍보 글이 9일 전/.test(document.querySelector('#view').innerText)));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
