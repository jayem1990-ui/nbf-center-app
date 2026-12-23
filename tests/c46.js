const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];let f=0;const ck=(n,o,x)=>{if(!o){f++;console.log('FAIL',n,x===undefined?'':JSON.stringify(x))}};
const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();pg.setDefaultTimeout(4000);pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const t=today();D=defaults();for(let i=0;i<4;i++){D.members.push({id:'m'+i,name:'가상'+i,phone:i==3?'':'0100000000'+i,status:'진행중'});D.passes.push({id:'p'+i,mids:['m'+i],date:t,count:10,unit:50000,amount:2000000,unpaid:i==1?100000:0,type:'신규',product:'PT',method:'현금'})}
D.leads=[{id:'x',name:'가상상담',status:'문의',type:'신규',created:addD(t,-9)}];D.cfg.lastBackup=t;D.cfg.goal=5000000;save();ui.tab='home';render()});
ck('목표 초과율 160%',/160%/.test(await pg.innerText('#view')));
const go=async(t,rv)=>{await pg.evaluate(([t,rv])=>{closeDlg();ui.tab=t;if(rv)ui.rv=rv;render();scrollTo(0,0)},[t,rv]);await pg.waitForTimeout(60)};
for(const [t,rv] of [['home'],['sched'],['mem'],['rev','sum'],['rev','pay'],['rev','exp'],['lead'],['set']]){await go(t,rv);
 const L=await pg.$$eval('.xtab .xqb',a=>a.map(x=>x.dataset.act+'|'+x.getAttribute('aria-label')));ck(t+(rv||'')+' 카드 버튼',L.length>=3,L);ck(t+(rv||'')+' 이름 중복 없음',new Set(L).size===L.length,L);
 ck(t+' 두 번 그려도 1개',await pg.evaluate(()=>{render();return document.querySelectorAll('#view .xtab').length===1}));
 for(let i=0;i<L.length;i++){if(/xrefresh|shareBackup|xcsv/.test(L[i]))continue;await go(t,rv);
  const r=await pg.evaluate(async i=>{const b=document.querySelectorAll('.xtab .xqb')[i];if(!b)return 'none';const s=()=>JSON.stringify([scrollY,document.body.innerText,document.querySelector('#dlg').open,document.activeElement.id]);const a=s();b.click();await new Promise(r=>setTimeout(r,90));return s()!==a},i);
  ck('눌림 '+t+(rv||'')+' '+L[i],r===true,r);await pg.evaluate(()=>{ui.memF='active';D.cfg.memList=false})}}
await go('mem');await pg.evaluate(()=>memberDlg('m1'));ck('회원창 카드 7개(수업 예약 뺌)',(await pg.$$('#dlg .xtab .xqb')).length===7);
ck('전화 링크 유지',await pg.evaluate(()=>/^tel:/.test(document.querySelector('#dlg .xtab a').getAttribute('href'))));
await pg.click('#dlg .xqb[data-act=pay]');ck('재등록 결제 회원 자동 선택',await pg.evaluate(()=>document.querySelector('#dlg [name=mid]').value==='m1'));
await pg.evaluate(()=>memberDlg('m3'));ck('번호 없으면 전화·문자 없음',(await pg.$$('#dlg .xtab a')).length===0);
await pg.evaluate(()=>{closeDlg();memberDlg()});ck('새 회원 창 정상',(await pg.$$('#dlg .xtab')).length===0);
await go('home');await go('sched');await pg.waitForTimeout(200);ck('일정 첫 화면에 버튼 보임',await pg.evaluate(()=>scrollY===0));
await b.close();console.log('errors',JSON.stringify(errs),'fails',f)})().catch(e=>{console.log('CRASH',e.message);process.exit(1)});
