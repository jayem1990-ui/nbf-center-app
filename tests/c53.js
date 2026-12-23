const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];let f=0;const ck=(n,o,x)=>{if(!o){f++;console.log('FAIL',n,x===undefined?'':JSON.stringify(x))}};
const pg=await (await b.newContext({viewport:{width:360,height:780}})).newPage();pg.setDefaultTimeout(4000);pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const t=today();D=defaults();for(let i=0;i<30;i++){D.members.push({id:'m'+i,name:'가상'+i,phone:'',status:i<20?'진행중':i<23?'휴면':'종료'});D.passes.push({id:'p'+i,mids:['m'+i],date:addD(t,-i*9),count:30,unit:1,amount:3e5,unpaid:i===3?1e5:0,type:i%2?'신규':'재등록',product:'PT',method:'카드',src:'블로그'})}
 D.lessons=[{id:'a',date:addD(t,-2),start:'10:00',len:50,kind:'1:1',mids:['m0'],state:'booked'},{id:'b',date:addD(t,-1),start:'11:00',len:50,kind:'1:1',mids:['m1'],state:'booked'},{id:'n',date:addD(t,2),start:'11:00',len:50,kind:'1:1',mids:['m1'],state:'booked'}];D.cfg.lastBackup=t;ui.tab='home';render()});
ck('아래 메뉴 5개, 일정 없음',await pg.$$eval('#nav button',a=>a.map(x=>x.dataset.t).join())==='home,mem,rev,lead,set');
await pg.click('#nav [data-t=mem]');const names=()=>pg.$$eval('#cards [data-act=member]',a=>a.length);
ck('회원 탭 처음엔 칸만',await names()===0&&await pg.evaluate(()=>document.querySelector('#view').offsetHeight<600));
ck('위쪽 도구 8칸 유지',await pg.$$eval('#view .xtab .xqb',a=>a.length)===8&&!!(await pg.$('#view .xtab [data-act=xrc]')));
for(const [k,n] of [['active',23],['end',7],['all',30]]){await pg.click(`[data-act=xmo][data-f=${k}]`);ck('칸 '+k,await names()===n,await names())}
ck('이름 칸 3개씩, 예약 글 없음',await pg.$$eval('.xmc',a=>new Set(a.slice(0,3).map(x=>Math.round(x.getBoundingClientRect().top))).size===1)&&!/예약|다음/.test(await pg.innerText('#cards')));
ck('미수는 빨간 글',/미수 100,000원/.test(await pg.innerText('.xmc[data-id=m3]')));await pg.screenshot({path:'/tmp/nbf-shots/c53.png'});
await pg.selectOption('#msort','remain');ck('정렬해도 유지',await names()===30);await pg.click('[data-act=xmcl]');ck('접기',await names()===0);
await pg.fill('#mq','가상29');ck('찾으면 종료 회원도 나옴',await names()===1);await pg.fill('#mq','');ck('지우면 다시 칸만',await names()===0);
await pg.click('[data-act=xmf][data-f=unpaid]');ck('미수금 칸',await names()===1);await pg.click('#cards .xmc');ck('이름 칸 → 회원 창',/가상3/.test(await pg.innerText('#dlg h2'))&&!/수업 예약|다음 예약/.test(await pg.innerText('#dlg')));await pg.evaluate(()=>closeDlg());
await pg.click('#nav [data-t=home]');await pg.click('#nav [data-t=mem]');ck('탭 다시 오면 접힌 상태',await names()===0);
ck('회원 넘침 없음',await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
await pg.click('#nav [data-t=rev]');await pg.click('[data-act=xrv][data-v=ana]');const K=await pg.$$eval('[data-act=xan]',a=>a.map(x=>x.dataset.k));ck('분석 칸 11개 + 차트',K.length===11&&!!(await pg.$('#view .chart')),K);
ck('분석 한 화면',await pg.evaluate(()=>document.querySelector('#view').offsetHeight<750),await pg.evaluate(()=>document.querySelector('#view').offsetHeight));
for(const k of K){await pg.click(`[data-act=xan][data-k=${k}]`);const o=await pg.$eval('#xanp',e=>({h:e.offsetHeight,t:e.innerText.length,w:e.closest('.dl').scrollWidth<=e.closest('.dl').clientWidth+1}));ck('창 '+k,o.h>50&&o.t>25&&o.w,o);if(k==='mon')ck('월별 표 한 줄씩',await pg.$$eval('#xanp tr',a=>a.every(r=>r.offsetHeight<45)));if(k==='mon')await pg.screenshot({path:'/tmp/nbf-shots/c53b.png'});await pg.click('#dlg [data-act=close]')}
await pg.click('[data-act=xan][data-k=mon]');ck('다시 열어도 나옴',/순이익/.test(await pg.innerText('#dlg')));await pg.click('#dlg [data-act=close]');
await pg.evaluate(()=>render());ck('다시 그려도 11개',await pg.$$eval('[data-act=xan]',a=>a.length)===11);await pg.click('[data-act=xan][data-k=post]');await pg.evaluate(()=>render());ck('창 연 채 다시 그려도 11개',await pg.$$eval('[data-act=xan]',a=>a.length)===11);await pg.evaluate(()=>closeDlg());await pg.evaluate(()=>xLesDlg());ck('지난 수업만 2건',/정리 2건/.test(await pg.innerText('#dlg h2')));const r0=await pg.evaluate(()=>remain(memById('m0')));await pg.click('[data-act=xles][data-id=a][data-s=done]');
ck('완료 → 횟수 차감, 목록 줄어듦',await pg.evaluate(()=>remain(memById('m0')))===r0-1&&/정리 1건/.test(await pg.innerText('#dlg h2')));
await b.close();console.log('errors',JSON.stringify(errs),'fails',f)})().catch(e=>{console.log('CRASH',e.message);process.exit(1)});
