const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];let fails=0,confirms=[],dismiss=false
pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('dialog',d=>{confirms.push(d.message());dismiss?d.dismiss():d.accept()});
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const t=today();D=defaults();
 D.members=[{id:'a',name:'김일번',phone:'01011112222',status:'진행중',baseRemain:0,baseDate:'2020-01-01'},{id:'b',name:'새회원',phone:'',status:'진행중'}];
 D.passes=[{id:'p1',mids:['a'],date:addD(t,-20),count:30,unit:50000,amount:1500000,unpaid:200000,type:'신규',product:'PT',method:'카드',start:addD(t,-20)},{id:'p0',mids:['a'],date:addD(t,-100),count:10,unit:50000,amount:500000,unpaid:0,type:'신규',product:'PT',method:'카드',start:addD(t,-100),hist:true}];
 D.lessons=[];ui.tab='mem';render();payDlg('a')});
let T=await pg.innerText('#dlg');
ck('현재 상태 요약',/현재 잔여/.test(T)&&/미수 200,000원/.test(T));
ck('자주 쓰는 결제 칩',/PT 30회 1,500,000원/.test(T));
ck('미리보기',/결제 후 잔여 60회 \(지금 30회 \+ 30회\)/.test(T),T.match(/결제 후 잔여[^\n]*/)&&T.match(/결제 후 잔여[^\n]*/)[0]);
// 수업수 칩: 단가 유지하며 금액 재계산
await pg.click('[data-act=xcnt][data-n="20"]');let v=await pg.evaluate(()=>({c:$('#f').elements.count.value,u:$('#f').elements.unit.value,a:$('#f').elements.amount.value}));
ck('수업수 20 → 금액 1,000,000',v.c==='20'&&v.u==='50000'&&v.a==='1000000',v);
await pg.click('[data-act=xpreset]');v=await pg.evaluate(()=>$('#f').elements.amount.value);ck('자주 쓰는 결제 칩 적용',v==='1500000',v);
ck('현재 만기 다음 날 시작 제안',/다음 날부터 시작으로 설정/.test(await pg.innerText('#dlg')));
await pg.click('[data-act=xstartafter]');ck('시작일 설정',!!(await pg.evaluate(()=>$('#f').elements.start.value)));
// 검증
await pg.evaluate(()=>{$('#f').elements.unpaid.value=2000000});await pg.click('[data-act=savePay]');ck('미수 > 결제금액 차단',/미수금이 결제금액보다/.test(await pg.innerText('#err')));
await pg.click('[data-act=xunp][data-v="0"]');
dismiss=true;confirms=[];await pg.evaluate(()=>{$('#f').elements.date.value=addD(today(),-20)});await pg.click('[data-act=savePay]');ck('중복 결제 경고',confirms.some(m=>/이미 있어요/.test(m)),confirms);
// 정상 저장 + 후속 문자 창
dismiss=false;confirms=[];await pg.evaluate(()=>{$('#f').elements.date.value=today();$('#f').elements.type.value='재등록'});await pg.click('[data-act=savePay]');
ck('저장됨',await pg.evaluate(()=>D.passes.length===3&&D.passes[2].unit>0),await pg.evaluate(()=>D.passes[2]));
T=await pg.innerText('#dlg');ck('결제 확인 문자 안내',/결제 확인 문자/.test(T));
ck('문자 내용',await pg.evaluate(()=>tplText('paid',Object.assign({},memById('a'),{_p:D.passes[2]})).includes('김일번님')));
await pg.click('[data-act=close]');
// 0원 / 수업수 0
await pg.evaluate(()=>payDlg('b'));await pg.evaluate(()=>{const E=$('#f').elements;E.count.value=0});await pg.click('[data-act=savePay]');ck('수업수 0 차단',/수업수를 입력/.test(await pg.innerText('#err')));
confirms=[];await pg.evaluate(()=>{const E=$('#f').elements;E.count.value=1;E.amount.value=0});await pg.click('[data-act=savePay]');ck('0원 확인',confirms.some(m=>/0원/.test(m)));
// 입금 처리 창
await pg.evaluate(()=>{ACT.settle({dataset:{mid:'a'}})});T=await pg.innerText('#dlg');ck('입금 창',/입금 처리/.test(T)&&/200,000원/.test(T));
await pg.fill('#setamt','50000');await pg.click('[data-act=xsetok]');ck('부분 입금',await pg.evaluate(()=>D.passes.find(p=>p.id==='p1').unpaid===150000&&D.passes.find(p=>p.id==='p1').paid[0].a===50000));
await pg.evaluate(()=>{ACT.settle({dataset:{mid:'a'}})});await pg.fill('#setamt','999999999');await pg.click('[data-act=xsetok]');ck('미수 초과 차단',/보다 큰 금액/.test(await pg.innerText('#err')));
await pg.click('[data-act=xsetfill]');await pg.click('[data-act=xsetok]');ck('전액 입금',await pg.evaluate(()=>unpaid(memById('a'))===0));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
