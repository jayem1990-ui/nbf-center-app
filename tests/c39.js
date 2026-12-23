const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();
const errs=[];pg.on('pageerror',e=>errs.push(e.stack.slice(0,300)));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await pg.clock.setFixedTime(new Date('2026-12-23T12:00:00+09:00'));
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.evaluate(()=>{ui.hf=true});await pg.waitForTimeout(300);
let fails=0;const ck=(n,c)=>{if(!c){fails++;console.log('FAIL',n)}else console.log('OK  ',n)};
await pg.evaluate(()=>{const t=today();D=defaults();D.leads=[
{id:'a1',name:'가상A',phone:'010-0000-0001',status:'체험 예약',type:'신규',when:addD(t,-2),created:addD(t,-9)},
{id:'b1',name:'가상B',phone:'010-0000-0002',status:'체험 완료',type:'신규',when:addD(t,-5),created:addD(t,-9),src:'당근'},
{id:'c1',name:'가상C',phone:'',status:'문의',type:'신규',created:addD(t,-4)},
{id:'d1',name:'가상D',phone:'',status:'문의',type:'신규',created:t},
{id:'e1',name:'가상E',phone:'',status:'체험 완료',type:'신규',when:addD(t,-5),created:addD(t,-9),next:addD(t,2)},
{id:'g1',name:'가상G',phone:'010-0000-0009',status:'상담 중',type:'재등록',created:addD(t,-6)},
{id:'f1',name:'가상F',phone:'',status:'등록 완료',type:'신규',created:addD(t,-20)}];save();ui.tab='home';render()});
ck('홈 배너 3건',await pg.evaluate(()=>/멈춘 상담 4건/.test(document.querySelector('#view').innerText)));
await pg.click('#view [data-act=xfun]');await pg.waitForTimeout(100);
const T=await pg.evaluate(()=>document.querySelector('#dlg .dl').innerText);
ck('그룹 3개·대상',/체험일이 지났는데/.test(T)&&/체험 후 결정/.test(T)&&/문의 후 연락/.test(T)&&/가상A/.test(T)&&/가상B/.test(T)&&/가상C/.test(T)&&!/가상D|가상E|가상F/.test(T));
ck('문자 버튼은 번호 있는 사람만',await pg.evaluate(()=>document.querySelectorAll('#dlg a[data-act=xfunsms]').length===3));ck('재등록 문구',await pg.evaluate(()=>{const u=decodeURIComponent(document.querySelector('#dlg a[data-act=xfunsms][data-id=g1]').href);return /다음 수업 계획/.test(u)&&!/체험/.test(u)}));
await pg.click('#dlg [data-act=xfun3][data-id=b1]');await pg.waitForTimeout(100);
ck('3일 뒤로 미루면 목록에서 빠짐',await pg.evaluate(()=>!/가상B/.test(document.querySelector('#dlg .dl').innerText)&&find(D.leads,'b1').next===addD(today(),3)));
await pg.click('#dlg [data-act=xfun3][data-id=a1]');await pg.waitForTimeout(100);
ck('체험 결과 미입력도 미루면 빠짐',await pg.evaluate(()=>!/가상A/.test(document.querySelector('#dlg .dl').innerText)));
await pg.evaluate(()=>{ACT.close&&ACT.close();closeDlg();ui.lo=true;ui.tab='lead';render()});
ck('상담 탭 버튼',await pg.evaluate(()=>document.querySelector('#view .xqb[data-act=xfun]').getAttribute('aria-label')==='멈춘 상담 2'));
await pg.evaluate(()=>{D.leads.forEach(l=>l.status='등록 완료');save();ui.tab='home';render()});
ck('없으면 배너 없음',await pg.evaluate(()=>!/멈춘 상담/.test(document.querySelector('#view').innerText)));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
