const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'})).newPage();
const errs=[];let msg='',yes=true;pg.on('pageerror',e=>errs.push(e.stack.slice(0,300)));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));pg.on('dialog',d=>{msg=d.message();yes?d.accept():d.dismiss()});pg.setDefaultTimeout(5000);
await pg.clock.setFixedTime(new Date('2026-12-23T12:00:00+09:00'));await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.evaluate(()=>{ui.hf=true});await pg.waitForTimeout(300);let fails=0;const ck=(n,c,x)=>{if(!c){fails++;console.log('FAIL',n,x??'')}else console.log('OK  ',n)};
const X=m=>pg.evaluate(m=>xrvD(m).exs,m),shot=f=>pg.screenshot({path:'/tmp/nbf-shots/'+f+'.png'});
await pg.evaluate(()=>{D=defaults();D.members=[{id:'a',name:'가상A',status:'진행중',source:'당근'}];D.passes=[{id:'p',mids:['a'],date:'2026-11-05',count:10,amount:2000000,unpaid:0,type:'신규',product:'PT',method:'이체'},{id:'q',mids:['a'],date:'2026-12-05',count:10,amount:3000000,unpaid:200000,type:'재등록',product:'PT',method:'이체'}];
D.leads=[{id:'l',name:'가상L',status:'거절',reason:'가격',type:'신규',created:'2026-12-02'}];
D.expenses=[{id:'1',date:'2026-12-01',cat:'월세·관리비',desc:'가상월세',amount:6000000,annual:true},{id:'2',date:'2026-12-04',cat:'월세·관리비',desc:'포스비',amount:240000},{id:'3',date:'2026-12-10',cat:'기타',desc:'보험료',amount:1200000},{id:'4',date:'2026-11-12',cat:'통신·렌탈',desc:'인터넷',amount:30000},{id:'5',date:'2026-12-11',cat:'소모품',desc:'수건',amount:50000}];save();ui.tab='home';render()});
ck('변환 전 12월 비용(몰림)',await X('2026-12')===500000+240000+1200000+50000,await X('2026-12'));
ck('홈 안내',/고정비가 3개/.test(await pg.innerText('#xcash')),await pg.innerText('#xcash'));
await pg.click('#xcash [data-act=xev]');let T=await pg.innerText('#dlg');ck('후보 4건·수건 제외',await pg.locator('.xevc').count()===4&&!/수건/.test(T));
ck('1년 총액 ÷12 미리보기',/매달 500,000원/.test(T)&&/매달 100,000원/.test(T)&&/매달 20,000원/.test(T),T);await shot('ev1');
const net=pg.locator('.xevc',{hasText:'인터넷'});ck('한 번 적은 통신비는 체크 안 됨·다음 달 시작',!(await net.locator('.xevk').isChecked())&&await net.locator('.xevs').inputValue()==='2026-12');
await net.locator('.xevk').check();await pg.click('[data-act=xevget]');ck('한 달 합계 650,000',/한 달 합계 650,000원/.test(await pg.innerText('#dlg')));await shot('ev2');
ck('12월=고정 650,000+수건',await X('2026-12')===700000,await X('2026-12'));ck('시트처럼 1월부터 매달',await X('2026-01')===620000&&await X('2025-12')===0);ck('인터넷 11월 중복 없음',await X('2026-11')===650000,await X('2026-11'));ck('앞으로의 달은 미리 안 잡음',await X('2027-01')===0);
await pg.clock.setFixedTime(new Date('2027-12-10T12:00:00+09:00'));ck('1년 넘어도 계속 반영',await X('2027-12')===650000);await pg.clock.setFixedTime(new Date('2026-12-23T12:00:00+09:00'));
await pg.evaluate(()=>{closeDlg();ui.tab='rev';ui.rv='exp';ui.mon='2026-12';render()});T=await pg.innerText('#view');ck('비용 화면 매달 표시·중복 안내 없음',/🔁 자동/.test(T)&&!/연간 비용 \(12/.test(T)&&!/고정비가/.test(T)&&!/지난달 고정비/.test(T));
await pg.click('[data-act=expAdd][data-id="1"]');await pg.fill('#xva','550000');await pg.click('[data-act=xevsave]');ck('인상: 11월 그대로 12월부터 새 금액',await X('2026-11')===650000&&await X('2026-12')===750000);
await pg.click('[data-act=xeved][data-id="3"]');await pg.click('[data-act=xevstop]');ck('이번 달까지만',await pg.evaluate(()=>find(D.expenses,'3').until==='2026-12'));
await pg.click('[data-act=xeved][data-id="2"]');await pg.click('[data-act=xevdel]');ck('원래 기록 복구',await pg.evaluate(()=>{const e=find(D.expenses,'2');return e.amount===240000&&e.date==='2026-12-04'&&!e.every&&!e.annual&&!e.orig}));
await pg.click('[data-act=xevnew]');await pg.click('[data-act=xevsave]');ck('빈 이름 거부',/내용/.test(await pg.innerText('#err')));await pg.fill('#xvn','정수기2');await pg.fill('#xva','10000');await pg.click('[data-act=xevsave]');ck('직접 추가',await pg.evaluate(()=>D.expenses.some(e=>e.desc==='정수기2'&&e.every)));
await pg.evaluate(()=>{D.cfg.closed={'2026-11':'2026-12-01'}});yes=false;await pg.click('.xevc [class="xevk"]').catch(()=>{});await pg.evaluate(()=>{document.querySelectorAll('.xevk').forEach(x=>x.checked=true)});await pg.click('[data-act=xevget]');ck('마감한 달 확인창',/마감한 달/.test(msg)&&await pg.evaluate(()=>!find(D.expenses,'2').every),msg);yes=true;
// 시트 가져오기: 귀속 칸
await pg.evaluate(()=>{D=defaults();ui.tab='set';render()});
const S='날짜\t분류\t내용\t금액\t결제수단\t메모\t출금 계좌\t증빙\t귀속\n2026-12-10\t기타\t보험료\t1,200,000\t카드\t\t개인\t카드전표\t연간\n2026-12-11\t소모품\t수건\t6,000,000\t카드\t\t개인\t\t해당 월';
await pg.evaluate(S=>doImport('expenses',S,'add'),S);ck('시트 귀속·증빙 칸 읽기',await pg.evaluate(()=>D.expenses.length===2&&D.expenses[0].annual&&D.expenses[0].proof&&!D.expenses[1].annual),await pg.evaluate(()=>D.expenses));
await pg.evaluate(()=>ACT.xev());await pg.locator('.xevc',{hasText:'수건'}).locator('.xevk').uncheck();await pg.click('[data-act=xevget]');await pg.evaluate(S=>doImport('expenses',S,'add'),S);ck('변환 뒤 다시 가져와도 중복 없음',await pg.evaluate(()=>D.expenses.length===2));await pg.evaluate(()=>closeDlg());
// 보고서
await pg.evaluate(()=>{D=defaults();D.members=[{id:'a',name:'가상A',status:'진행중',source:'당근'}];D.passes=[{id:'p',mids:['a'],date:'2026-11-05',count:10,amount:2000000,unpaid:0,type:'신규',product:'PT',method:'이체'},{id:'q',mids:['a'],date:'2026-12-05',count:10,amount:3000000,unpaid:200000,type:'재등록',product:'PT',method:'이체'}];D.leads=[{id:'l',name:'가상L',status:'거절',reason:'가격',type:'신규',created:'2026-12-02'}];D.expenses=[{id:'1',date:'2026-01-01',cat:'월세·관리비',desc:'월세',amount:500000,annual:true,every:1}];save();ui.tab='home';render()});
ck('12/23엔 배너 없음',await pg.evaluate(()=>!document.querySelector('#xownb')));
await pg.clock.setFixedTime(new Date('2027-01-01T09:00:00+09:00'));await pg.evaluate(()=>render());await pg.click('#xownb [data-act=xown]');T=await pg.innerText('#dlg');await pg.evaluate(()=>document.querySelector('.xowni').scrollIntoView());await shot('own');
ck('보고서 숫자',/2026년 12월 보고서/.test(T)&&/3,000,000원\s+▲ 1,000,000원/.test(T)&&/2,500,000원/.test(T)&&/목표의 60%/.test(T),T);
ck('이유 모아 보기',/가격\s+신규 1 · 재등록 0/.test(T));ck('할 일 3가지',await pg.locator('#dlg .it').count()===3&&/미수금 200,000원 받기/.test(T));ck('이름 없음',!/가상/.test(T));
for(const w of [320]){await pg.setViewportSize({width:w,height:800});ck('320 넘침없음',await pg.evaluate(()=>dlg.scrollWidth<=dlg.clientWidth+1))}
await pg.click('#dlg [data-act=xowngo][data-v=pay]');ck('미수 화면 이동',await pg.evaluate(()=>ui.tab==='rev'&&ui.rv==='pay'));await pg.evaluate(()=>{ui.tab='home';render()});ck('본 뒤 배너 사라짐',await pg.evaluate(()=>!document.querySelector('#xownb')));
await pg.evaluate(()=>ACT.xev());ck('320 비용창 넘침없음',await pg.evaluate(()=>dlg.scrollWidth<=dlg.clientWidth+1));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})().catch(e=>{console.log('CRASH',e.message.slice(0,300));process.exit(1)});
