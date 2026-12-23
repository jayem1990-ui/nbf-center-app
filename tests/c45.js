const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();
const errs=[];pg.on('pageerror',e=>errs.push(e.stack.slice(0,300)));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));pg.setDefaultTimeout(5000);
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);let fails=0;const ck=(n,c,x)=>{if(!c){fails++;console.log('FAIL',n,x??'')}else console.log('OK  ',n)};
await pg.evaluate(()=>{const t=today();D=defaults();for(let i=0;i<9;i++){D.members.push({id:'m'+i,name:'가상'+i,phone:'010-1234-000'+i,status:i<8?'진행중':'종료'});D.passes.push({id:'p'+i,mids:['m'+i],date:addD(t,-39),count:10,amount:500000,unpaid:i==1?100000:0,type:'신규',product:'PT',method:'카드'})}save();ui.tab='home';render()});
const T=()=>pg.innerText('#dlg'),home=()=>pg.evaluate(()=>{closeDlg();ui.tab='home';render()});
ck('홈 칸은 돈 6개',await pg.$$eval('#xquick .xqb',a=>a.map(x=>x.dataset.act).join())==='payAny,expAdd,xrc,xqown,xqset,xev'&&!(await pg.$('#view #xhq')));ck('첫 화면 안에 칸',await pg.evaluate(()=>document.querySelector('.xqg').getBoundingClientRect().bottom<700));
ck('배지',+(await pg.innerText('#xquick [data-act=xrc] em'))>0&&!(await pg.$('#xquick [data-act=xqgo]')));
for(const [a,re] of [['payAny',/결제 등록/],['xrc',/재등록 센터/],['expAdd',/비용 등록/],['xqown',/보고서/],['xqset',/정산/],['xev',/매달/]]){await pg.click(`#xquick [data-act=${a}]`);ck('칸 '+a,re.test(await T()),(await T()).slice(0,40));await home()}
await pg.evaluate(()=>{D.cfg.quick=['lead','mem','lk'];D.cfg.todayMode=true;ui.tab='home';render()});ck('옛 버튼 설정이 있어도 돈 6개',(await pg.$$('#xquick .xqb')).length===6&&!(await pg.$('#xquick [data-act=lead]')));
await pg.evaluate(()=>{ui.tab='mem';render()});await pg.click('#view [data-act=xqhold]');await pg.fill('#dlg #xhq','가상2');await pg.click('#xhqr [data-act=xhold]');ck('회원 탭 홀딩',/홀딩/.test(await T())&&/가상2/.test(await T()));await home();
await pg.evaluate(()=>{ui.tab='mem';render()});await pg.click('#xmg [data-act=xpd][data-k=todo]');ck('오늘 할 일 창 3건씩',await pg.evaluate(()=>[...document.querySelectorAll('#xpdp .tg')].every(g=>g.querySelectorAll('.it .b').length<=3)&&document.querySelectorAll('#xpdp .tg').length>0));
await pg.click('#xpdp [data-act=xtdm]');ck('더 보기(창 유지)',await pg.evaluate(()=>dlg.open&&[...document.querySelectorAll('#xpdp .tg')].some(g=>g.querySelectorAll('.it .b').length>3)));
const n0=await pg.getAttribute('#xmg [data-k=todo]','aria-label');await pg.click('#xpdp [data-act=snz]');ck('확인하면 창이 그대로, 숫자 줄어듦',await pg.evaluate(()=>dlg.open&&!!document.querySelector('#xpdp #xtodo'))&&await pg.getAttribute('#xmg [data-k=todo]','aria-label')!==n0,n0);await home();
await pg.setViewportSize({width:320,height:700});ck('320 넘침없음',await pg.evaluate(()=>document.documentElement.scrollWidth<=320));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})().catch(e=>{console.log('CRASH',e.message.slice(0,300));process.exit(1)});
