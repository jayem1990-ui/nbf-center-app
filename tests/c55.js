// 수업노트 회원 정보(연락처·상태·라카·홀딩) 따라가기 — 가상 데이터, 가짜 서버
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();
const errs=[];pg.on('pageerror',e=>errs.push(e.message));let fails=0;const ck=(n,c,x)=>{if(!c){fails++;console.log('FAIL',n,x===undefined?'':JSON.stringify(x))}};pg.on('dialog',d=>d.accept());
let MEM=[],SES=[];await pg.route('https://script.google.com/**',r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:true,rev:1,data:{data:{fav:{},members:MEM,sessions:SES}}})}));
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const t=today();D=defaults();D.members=[{id:'a',name:'가상하나',phone:'010-0000-0001',status:'진행중',locker:'7'},{id:'b',name:'가상둘',phone:'010-0000-0002',status:'진행중',locker:'8'},{id:'c',name:'가상셋',phone:'010-0000-0003',status:'진행중'},{id:'d',name:'가상넷',phone:'',status:'진행중'}];
D.passes=['a','b','c','d'].map(k=>({id:'p'+k,mids:[k],date:addD(t,-10),start:addD(t,-10),end:addD(t,50),count:20,unit:50000,amount:1000000,unpaid:0,type:'신규',product:'PT',method:'카드'}));save();
localStorage.setItem('nbf_nb_conn',JSON.stringify({u:'https://script.google.com/macros/s/FAKE/exec',t:'TOK'}))});
const day=o=>pg.evaluate(o=>addD(today(),o),o);const end=k=>pg.evaluate(k=>expiry(memById(k)),k);const e0=await end('a');
const sync=async()=>{await pg.evaluate(()=>{closeDlg();ui.tab='set';render();(ui.sall=true,render(),document.querySelectorAll('details.xsec').forEach(d=>d.open=true))});await pg.click('[data-act=xnbsync]');await pg.waitForTimeout(250)};
MEM=[{id:'n1',name:'가상 하나',cid:'a',phone:'010-0000-9999',status:'휴면',locker:'12',holds:[{id:'h1',s:await day(1),e:await day(7),why:'여행·출장'}]},
 {id:'n2',name:'전혀다른이름',cid:'b',phone:'010-0000-8888',status:'종료',locker:'33',holds:[{id:'h2',s:await day(1),e:await day(7),why:''}]},
 {id:'n3',name:'가상셋',cid:'c'},{id:'n4',name:'가상넷',phone:'010-0000-7777'}];
await sync();
ck('연락처·상태·라카 따라감',await pg.evaluate(()=>{const m=memById('a');return m.phone==='010-0000-9999'&&m.status==='휴면'&&m.locker==='12'}));
ck('홀딩 7일 → 만기 7일 늘어남',await end('a')===await pg.evaluate(e=>addD(e,7),e0),[e0,await end('a')]);
ck('이름이 다르면 건너뜀',await pg.evaluate(()=>{const m=memById('b');return m.phone==='010-0000-0002'&&m.status==='진행중'&&m.locker==='8'&&!(m.holds||[]).length}));
ck('수업노트에 값이 없으면 안 지움',await pg.evaluate(()=>{const m=memById('c');return m.phone==='010-0000-0003'&&m.status==='진행중'}));
ck('안 이어진 회원은 그대로',await pg.evaluate(()=>memById('d').phone===''));
ck('결과 표시',/회원 정보 반영 1명\(홀딩 1건\)/.test(await pg.innerText('#view')));
await sync();ck('다시 가져와도 그대로(두 번 늘어나지 않음)',await end('a')===await pg.evaluate(e=>addD(e,7),e0)&&await pg.evaluate(()=>memById('a').holds.length===1));
MEM[0].holds=[{id:'h1',s:await day(1),e:await day(14),why:'여행·출장'}];await sync();ck('홀딩 날짜 바뀌면 만기 다시 계산',await end('a')===await pg.evaluate(e=>addD(e,14),e0),await end('a'));
MEM[0].holds=[];await sync();ck('홀딩 지우면 만기 원래대로',await end('a')===e0&&await pg.evaluate(()=>!memById('a').holds.length),await end('a'));
ck('센터앱에서 만든 옛 홀딩: 수업노트에 holds가 없으면 유지',await pg.evaluate(()=>{const m=memById('c'),k=m.nbid;delete m.nbid;ACT.xhold({dataset:{id:'c'}});m.nbid=k;return true}));
await pg.click('#dlg [data-act=xhsave]');await pg.waitForTimeout(100);await pg.evaluate(()=>closeDlg());const ec=await end('c');await sync();ck('옛 홀딩 유지',await end('c')===ec&&await pg.evaluate(()=>memById('c').holds.length===1));
ck('연결 정보는 백업 데이터에 없음',await pg.evaluate(()=>!/FAKE|TOK"/.test(JSON.stringify(D))));
// 새 회원 불러와서 결제만 넣기
MEM.push({id:'n5',name:'가상신규',phone:'010-0000-5555'},{id:'n6',name:'가상끝남',status:'종료'},{id:'n7',name:'가상둘이,가상짝'});await sync();
await pg.evaluate(()=>{ui.tab='home';ui.hf=true;render()});ck('홈 챙길 것에 새 회원 2명(종료·2인 제외)',/수업노트 새 회원 2명/.test(await pg.innerText('#view')),(await pg.innerText('#xhsum')).slice(0,300));
await pg.click('#view [data-act=xnbnew]');let T=await pg.innerText('#dlg');ck('불러오기 창',/가상신규/.test(T)&&/가상넷/.test(T)&&!/가상끝남|가상둘이/.test(T)&&/같은 이름이 있어요/.test(T));
await pg.click('#dlg [data-act=xnbadd][data-id=n5]');await pg.waitForTimeout(150);ck('새 회원이 만들어지고 결제 창이 열림',await pg.evaluate(()=>{const m=D.members.find(x=>x.nbid==='n5');return !!m&&m.name==='가상신규'&&m.phone==='010-0000-5555'&&m.status==='진행중'&&dlg.open})&&/결제/.test(await pg.innerText('#dlg h2')),await pg.innerText('#dlg h2'));
await pg.evaluate(()=>closeDlg());const n0=await pg.evaluate(()=>D.members.length);await pg.evaluate(()=>ACT.xnbnew());await pg.click('#dlg [data-act=xnbadd][data-id=n4]');await pg.waitForTimeout(150);
ck('같은 이름은 새로 안 만들고 이어 줌(연락처 채움)',await pg.evaluate(n=>D.members.length===n&&memById('d').nbid==='n4'&&memById('d').phone==='010-0000-7777',n0));
MEM.find(m=>m.id==='n5').phone='010-0000-5556';await sync();ck('불러온 회원도 수업노트 값을 따라감',await pg.evaluate(()=>D.members.find(x=>x.nbid==='n5').phone==='010-0000-5556'));
await pg.evaluate(()=>{ui.tab='home';ui.hf=true;render()});ck('다 불러오면 안내 사라짐',!/수업노트 새 회원/.test(await pg.innerText('#view')));
// 입력 칸 잠그기: 이어진 회원만
await pg.evaluate(()=>{closeDlg();memberDlg('a')});
ck('이어진 회원: 연락처·상태·라카 잠김과 안내',await pg.evaluate(()=>{const f=document.querySelector('#dlg #f');return f.elements.phone.readOnly&&f.elements.locker.readOnly&&f.elements.status.style.pointerEvents==='none'&&!!document.querySelector('#xnbl')&&memById('a').nbid==='n1'}));
{const b=await pg.evaluate(()=>JSON.stringify(memById('a')));await pg.evaluate(()=>{const f=document.querySelector('#dlg #f');const s=[...f.querySelectorAll('button')].find(x=>/저장/.test(x.textContent)&&x.dataset.act);if(s)s.click()});await pg.waitForTimeout(100);
ck('저장해도 상태 값이 그대로',await pg.evaluate(()=>memById('a').status==='휴면'&&memById('a').phone==='010-0000-9999'),await pg.evaluate(()=>JSON.stringify([memById('a').status,memById('a').phone])))}
await pg.evaluate(()=>{closeDlg();ACT.xhold({dataset:{id:'a'}})});ck('이어진 회원 홀딩은 안내만',await pg.evaluate(()=>!dlg.open&&/수업노트에서/.test(document.querySelector('#toast').textContent)));
await pg.evaluate(()=>{closeDlg();memberDlg('b')});ck('이름이 달라 안 이어진 회원은 그대로 고칠 수 있음',await pg.evaluate(()=>{const f=document.querySelector('#dlg #f');return !f.elements.phone.readOnly&&!document.querySelector('#xnbl')}));
await pg.evaluate(()=>closeDlg());MEM[0].locker='';await sync();ck('수업노트에서 라카를 비우면 센터앱도 비움',await pg.evaluate(()=>memById('a').locker===''));
ck('옮겨 오지 않은 회원(holds 없음)의 라카는 안 지움',await pg.evaluate(()=>memById('b').locker==='8'));
// 겹치는 회원 관리 칸 가리기 (연결된 기기에서만)
await pg.evaluate(()=>{closeDlg();ui.tab='mem';render()});
{const vis=()=>pg.evaluate(()=>[...document.querySelectorAll('#view button[data-act]')].filter(b=>!b.closest('#cards')&&b.offsetParent).map(b=>b.textContent.trim().replace(/\s+/g,' ')).join('|'));const T=await vis();
ck('연결되면 겹치는 칸이 안 보임',!/오늘 할 일|정보 확인|복귀 연락|복귀 대상|홀딩|라카/.test(T),T);ck('돈·정리용 칸은 남음',!/회원 등록/.test(T)&&/재등록/.test(T)&&/미수/.test(T)&&/정보 점검/.test(T)&&/구성·만기/.test(T)&&/문자 문구/.test(T),T);
ck('어디서 하는지 안내',/수업·회원에서 해요/.test(await pg.innerText('#view')));
const k=await pg.evaluate(()=>{const c=localStorage.getItem('nbf_nb_conn');localStorage.removeItem('nbf_nb_conn');render();return c});const T2=await vis();ck('연결 안 된 기기는 그대로 보임',/라카/.test(T2)&&/홀딩/.test(T2)&&/정보 확인/.test(T2),T2);await pg.evaluate(k=>{localStorage.setItem('nbf_nb_conn',k);render()},k)}
// 수업노트 회원 화면용 요약 값(이 기기에만)
await pg.evaluate(()=>{D.passes.find(p=>p.mids[0]==='a').unpaid=120000;save();render()});await pg.waitForTimeout(1000);
ck('남은 횟수·만기·미수 요약이 화면 계산과 같고 이름·연락처는 없음',await pg.evaluate(()=>{const o=JSON.parse(localStorage.getItem('nbf_ctr_sum')),x=o.m.a,m=memById('a');return o.v===1&&x.r===remain(m)&&x.e===expiry(m)&&x.u===120000&&x.nb==='n1'&&x.l&&x.l.c===20&&x.l.a===1000000&&/^\d{4}-\d\d-\d\d$/.test(x.l.d)&&!/가상|010-/.test(JSON.stringify(o))}),await pg.evaluate(()=>localStorage.getItem('nbf_ctr_sum').slice(0,200)));
ck('요약 값은 백업 데이터에 안 들어감',await pg.evaluate(()=>!('sum' in D)&&!/nbf_ctr_sum/.test(JSON.stringify(D))));
// 새 회원 등록 칸: 수업노트와 연결된 기기에서만 가림
ck('연결된 기기: 회원 등록 칸이 안 보이고 안내가 있음',await pg.evaluate(()=>{ui.tab='mem';render();const b=[...document.querySelectorAll('#view [data-act=member]')].filter(x=>!x.dataset.id&&!x.closest('#cards'));return b.length>0&&b.every(x=>!x.offsetParent)&&!!document.querySelector('#xnbr')}));
ck('다시 꺼내기 → 보임 → 다시 가리기',await pg.evaluate(()=>{const vis=()=>[...document.querySelectorAll('#view [data-act=member]')].some(x=>!x.dataset.id&&!x.closest('#cards')&&x.offsetParent);document.querySelector('#xnbr [data-act=xregt]').click();const a=vis();document.querySelector('#xnbr [data-act=xregt]').click();return a&&!vis()&&!D.cfg.regShow}));
ck('연결 안 된 기기: 회원 등록 칸 그대로',await pg.evaluate(()=>{const k=localStorage.getItem('nbf_nb_conn');localStorage.removeItem('nbf_nb_conn');ui.tab='mem';render();const ok=[...document.querySelectorAll('#view [data-act=member]')].some(x=>!x.dataset.id&&!x.closest('#cards')&&x.offsetParent)&&!document.querySelector('#xnbr');localStorage.setItem('nbf_nb_conn',k);render();return ok}));
// 체험 수업은 완료로 잡지 않음
await pg.evaluate(()=>{const t=today();D.lessons.push({id:'tr1',date:addD(t,-1),start:'10:00',len:50,kind:'1:1',mids:['a'],state:'booked'},{id:'tr2',date:addD(t,-1),start:'11:00',len:50,kind:'1:1',mids:['c'],state:'booked'});save()});
SES=[{mid:'n1',date:await day(-1),trial:1},{mid:'n3',date:await day(-1)}];await sync();
ck('체험 수업 기록은 완료로 안 바꿈, 일반 기록은 확인 필요로',await pg.evaluate(()=>find(D.lessons,'tr1').state==='booked'&&find(D.lessons,'tr2').state==='done'&&find(D.lessons,'tr2').chk===1));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})()
