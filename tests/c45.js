const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();
const errs=[];pg.on('pageerror',e=>errs.push(e.stack.slice(0,300)));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));pg.setDefaultTimeout(5000);
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);let fails=0;const ck=(n,c,x)=>{if(!c){fails++;console.log('FAIL',n,x??'')}else console.log('OK  ',n)};
await pg.evaluate(()=>{const t=today();D=defaults();for(let i=0;i<9;i++){D.members.push({id:'m'+i,name:'가상'+i,phone:'010-1234-000'+i,status:i<8?'진행중':'종료'});D.passes.push({id:'p'+i,mids:['m'+i],date:addD(t,-39),count:10,amount:500000,unpaid:i==1?100000:0,type:'신규',product:'PT',method:'카드'})}save();ui.tab='home';render()});
const T=()=>pg.innerText('#dlg'),home=()=>pg.evaluate(()=>{closeDlg();ui.tab='home';render()});
ck('기본 8개',await pg.locator('#xquick .xqb').count()===8);ck('첫 화면 안에 버튼',await pg.evaluate(()=>document.querySelector('.xqg').getBoundingClientRect().bottom<500));
ck('배지',await pg.innerText('[data-act=xqgo] em')==='1'&&+(await pg.innerText('#xquick [data-act=xrc] em'))>0);
for(const [a,re] of [['payAny',/결제 등록/],['lead',/상담/],['member',/회원/],['xtpl',/문자 템플릿/],['xrc',/재등록 센터/],['expAdd',/비용 등록/]]){await pg.click(`#xquick [data-act=${a}]`);ck('버튼 '+a,re.test(await T()));await home()}
await pg.click('#xquick [data-act=xqgo]');ck('미수금 이동',await pg.evaluate(()=>ui.tab==='rev'&&ui.rv==='pay'));await home();
await pg.click('#xquick [data-act=xqlk]');ck('라카 펼침',await pg.evaluate(()=>document.querySelector('#xlk').open));await home();
await pg.fill('#xhq','가상8');ck('종료 회원도 찾기',/가상8[\s\S]*종료/.test(await pg.innerText('#xhqr')));await pg.fill('#xhq','0003');ck('번호로 찾기',await pg.locator('#xhqr .it').count()===1);await pg.fill('#xhq','없는');ck('없음 안내',/없어요/.test(await pg.innerText('#xhqr')));
await pg.fill('#xhq','가상');ck('6명까지+외 3명',/외 3명/.test(await pg.innerText('#xhqr')));await pg.fill('#xhq','가상3');await pg.click('#xhqr [data-act=pay]');ck('찾아서 바로 결제',await pg.evaluate(()=>document.querySelector('#dlg [name=mid]').value==='m3'));await home();
await pg.fill('#xhq','가상3');await pg.press('#xhq','Enter');ck('엔터로 회원 열기',await pg.evaluate(()=>document.querySelector('#dlg').open&&/가상3/.test(document.querySelector('#dlg').innerText)));await home();
ck('할 일 3건씩',await pg.evaluate(()=>[...document.querySelectorAll('#xtodo .tg')].every(g=>g.querySelectorAll('.it .b').length<=3)));
await pg.click('[data-act=xtdm]');ck('더 보기',await pg.evaluate(()=>[...document.querySelectorAll('#xtodo .tg')].some(g=>g.querySelectorAll('.it .b').length>3)));
await pg.click('[data-act=xqed]');await pg.click('[data-act=xqpk][data-k=hold]');ck('8개 제한',/8개까지/.test(await pg.innerText('#err')));await pg.click('[data-act=xqpk][data-k=sms]');await pg.click('[data-act=xqpk][data-k=hold]');await pg.click('[data-act=xqpk][data-k=exp]');await pg.click('[data-act=xqpk][data-k=own]');await pg.click('[data-act=xqsv]');
ck('바꾼 버튼 저장',await pg.evaluate(()=>D.cfg.quick.join()==='pay,lead,mem,rn,un,lk,hold,own'&&document.querySelectorAll('#xquick .xqb').length===8));
await pg.click('#xquick [data-act=xqown]');ck('보고서',/보고서/.test(await T()));await home();
await pg.click('#xquick [data-act=xqhold]');await pg.fill('#xhq','가상2');await pg.click('#xhqr [data-act=xhold]');ck('홀딩',/홀딩/.test(await T()));await home();
for(const k of ['fun','mkt','set','rev','ev']){await pg.evaluate(k=>{D.cfg.quick=[k];render()},k);await pg.click('#xquick .xqb');ck('나머지 '+k,await pg.evaluate(()=>document.querySelector('#dlg').open||ui.tab==='rev'));await home()}
await pg.evaluate(()=>{D.cfg.quick=[];D.cfg.todayMode=true;render()});ck('오늘 모드에도 버튼',await pg.isVisible('#xquick'));
await pg.setViewportSize({width:320,height:700});ck('320 넘침없음',await pg.evaluate(()=>document.documentElement.scrollWidth<=320));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})().catch(e=>{console.log('CRASH',e.message.slice(0,300));process.exit(1)});
