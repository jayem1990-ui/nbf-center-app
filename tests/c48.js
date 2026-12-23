const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];let f=0;const ck=(n,o,x)=>{if(!o){f++;console.log('FAIL',n,x===undefined?'':JSON.stringify(x))}};
const pg=await (await b.newContext({viewport:{width:360,height:780}})).newPage();pg.setDefaultTimeout(4000);pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
let ans='accept',msg='';pg.on('dialog',d=>{msg=d.message();d[ans]()});const W=ms=>pg.waitForTimeout(ms||150);
await pg.goto('about:blank');await pg.goto('file:///home/user/nbf-center-app/index.html');await W(300);
await pg.evaluate(()=>{const t=today();D=defaults();for(let i=0;i<4;i++){D.members.push({id:'m'+i,name:'가상'+i,phone:'0100000000'+i,status:'진행중',caution:i?'':'가상 특이사항',memo:'가상 메모'});D.passes.push({id:'p'+i,mids:['m'+i],date:addD(t,-60),count:3,unit:50000,amount:150000,type:'신규',product:'PT',method:'현금',end:addD(t,3)})}
D.leads=[{id:'x',name:'가상상담',status:'문의',type:'신규',created:addD(t,-9)}];D.cfg.lastBackup=t;save();ui.tab='home';render()});
const st=()=>pg.evaluate(()=>[ui.tab,dlg.open,history.state&&history.state.x||0].join());const back=async()=>{await pg.evaluate(()=>history.back());await W()};
// 뒤로 버튼
await pg.click('nav [data-t=mem], [data-act=tab][data-t=mem]');await W();ck('탭 이동 1단계',await st()==='mem,false,1',await st());
await pg.click('[data-act=xmo][data-f=active]');await pg.click('#cards [data-id=m0]');await W();ck('창 2단계',await st()==='mem,true,2',await st());
await back();ck('뒤로 → 창만 닫힘',await st()==='mem,false,1',await st());await back();ck('뒤로 → 홈',await st()==='home,false,0',await st());
await pg.evaluate(()=>memberDlg('m0'));await W();await pg.click('#dlg .xcl');await W();ck('닫기 누르면 기록도 정리',await st()==='home,false,0',await st());
for(let i=0;i<6;i++){await pg.evaluate(i=>{ui.tab=['mem','rev','lead','home'][i%4];render();if(i%2)memberDlg('m1');else closeDlg()},i);await W(i%3*15+1)}await pg.evaluate(()=>{closeDlg();ui.tab='mem';render()});await W(400);ck('빠르게 눌러도 안 어긋남',await st()==='mem,false,1',await st());await back();ck('그 뒤 뒤로 → 홈',await st()==='home,false,0',await st());
// 적던 내용 보호
await pg.evaluate(()=>ACT.lead({dataset:{id:''}}));await W();await pg.fill('#dlg [name=name]','가상쓰던중');ans='dismiss';await back();ck('적던 중 뒤로 → 물어보고 유지',(await st())==='home,true,1'&&/저장되지/.test(msg)&&await pg.inputValue('#dlg [name=name]')==='가상쓰던중',await st());
ans='accept';await back();ck('닫기 선택하면 닫힘',await st()==='home,false,0',await st());
msg='';await pg.evaluate(()=>ACT.lead({dataset:{id:''}}));await W();await back();ck('안 적었으면 안 물어봄',msg===''&&await st()==='home,false,0');
// 접힌 기본 모습
const vis=s=>pg.$eval(s,e=>e.checkVisibility()).catch(()=>null);
await pg.evaluate(()=>memberDlg('m0'));ck('회원 창 접힘·결제 바로 보임',await vis('#dlg [name=goal]')===false&&await vis('#dlg .xpt')===true);ck('특이사항·메모는 바로 보임',/가상 특이사항/.test(await pg.innerText('#xmm'))&&/가상 메모/.test(await pg.innerText('#xmm')));
await pg.click('#xmed summary');await pg.fill('#dlg #f [name=goal]','체력');await pg.click('#dlg [data-act=saveMem]');ck('펼쳐서 저장',await pg.evaluate(()=>{const m=memById('m0');return m.goal==='체력'&&m.memo==='가상 메모'&&m.caution==='가상 특이사항'&&m.status==='진행중'}));
await pg.evaluate(()=>payDlg('m0'));ck('결제창 접힘',await vis('#dlg [name=memo]')===false&&await vis('#dlg [name=amount]')===true);await pg.fill('#dlg [name=count]','20');await pg.click('#dlg [data-act=savePay]');ck('접힌 채 결제 저장',await pg.evaluate(()=>D.passes.filter(p=>p.mids[0]==='m0').length===2));
await pg.evaluate(()=>{closeDlg();payDlg('m1')});await pg.selectOption('#dlg [name=product]','2인PT');ck('2인PT 고르면 펼쳐짐',await vis('#dlg [name=m2]')===true);
await pg.evaluate(()=>{closeDlg();leadDlg('x')});ck('상담창 접힘',await vis('#dlg [name=reason]')===false);await pg.selectOption('#dlg [name=status]','거절');ck('거절 고르면 사유 펼쳐짐',await vis('#dlg [name=reason]')===true);
await pg.evaluate(()=>{closeDlg();memberDlg()});ck('새 회원 상태 기본값',await pg.evaluate(()=>new FormData($('#dlg #f')).get('status')==='진행중'));
await pg.evaluate(()=>{closeDlg();ui.tab='mem';render();ACT.xpd({dataset:{k:'todo'}})});const it='#xtodo .it .b[data-act=member]';if(await pg.$(it)){await pg.click(it);ck('할 일 이름 누르면 회원 창',await pg.evaluate(()=>dlg.open))}else ck('할 일 이름 버튼 있음',false);
for(const w of [320,360]){await pg.setViewportSize({width:w,height:780});for(const c of ["memberDlg('m0')","payDlg('m0')","leadDlg('x')","memberDlg()"]){await pg.evaluate(c=>{closeDlg();eval(c);document.querySelectorAll('.xmore').forEach(d=>d.open=true)},c);ck('넘침 '+w+c,await pg.evaluate(()=>dlg.scrollWidth<=dlg.clientWidth+1))}}
await b.close();console.log('errors',JSON.stringify(errs),'fails',f)})().catch(e=>{console.log('CRASH',e.message);process.exit(1)});
