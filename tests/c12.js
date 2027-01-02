const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];let fails=0,confirms=[],answer=true
pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('dialog',d=>{confirms.push(d.message());answer?d.accept():d.dismiss()});
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await require('./unfold.js')(pg);await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const t=today();D=defaults();D.members=[{id:'a',name:'김일번',phone:'010-1111-2222',status:'진행중',baseRemain:0,baseDate:'2020-01-01'}];D.passes=[];D.lessons=[];D.leads=[];ui.tab='mem';render();memberDlg()});
let T=await pg.innerText('#dlg');ck('유입경로·목적·주의 칩',/네이버플레이스/.test(T)&&/체형교정/.test(T)&&/수술 이력/.test(T));
await pg.click('[data-act=xchip][data-f=source][data-v="당근"]');await pg.click('[data-act=xchip][data-f=goal][data-v="다이어트"]');await pg.click('[data-act=xchip][data-f=goal][data-v="체형교정"]');await pg.click('[data-act=xchip][data-f=caution][data-v="허리"]');
const v=await pg.evaluate(()=>({s:$('#f').elements.source.value,g:$('#f').elements.goal.value,c:$('#f').elements.caution.value}));ck('칩 적용',v.s==='당근'&&v.g==='다이어트, 체형교정'&&v.c==='허리',v);
await pg.click('[data-act=xchip][data-f=goal][data-v="다이어트"]');ck('같은 칩 중복 안 됨',(await pg.evaluate(()=>$('#f').elements.goal.value))==='다이어트, 체형교정');
await pg.fill('[name=name]','박신규');await pg.fill('[name=phone]','123');await pg.click('[data-act=saveMem]');ck('잘못된 연락처 차단',/자리수/.test(await pg.innerText('#err')));
await pg.fill('[name=phone]','01011112222');confirms=[];answer=false;await pg.click('[data-act=saveMem]');ck('중복 연락처 경고(취소하면 저장 안 됨)',confirms.some(m=>/같은 연락처의 회원 김일번/.test(m))&&await pg.evaluate(()=>D.members.length===1),confirms);
await pg.fill('[name=phone]','01099998888');answer=true;await pg.click('[data-act=saveMem]');
ck('연락처 형식 자동 정리',await pg.evaluate(()=>D.members.find(m=>m.name==='박신규').phone==='010-9999-8888'));
ck('저장 후 결제 등록 안내',/결제 등록하기/.test(await pg.innerText('#dlg')));await pg.click('[data-act=pay]');ck('결제창으로 이동',/결제 등록 · 박신규/.test(await pg.innerText('#dlg')));
ck('체험 40,000원 칩',/체험 1회 40,000원/.test(await pg.innerText('#dlg')));await pg.click('[data-act=close]');
// 상담
await pg.evaluate(()=>{ui.lo=true;ui.tab='lead';render();leadDlg()});T=await pg.innerText('#dlg');ck('상담 칩(내일·3일 뒤·오늘)',/3일 뒤/.test(T)&&/모레/.test(T));
await pg.fill('[name=name]','상담자');await pg.click('[data-act=xdate][data-f=next][data-d="3"]');ck('다음 연락일 칩',await pg.evaluate(()=>$('#f').elements.next.value===addD(today(),3)));
await pg.fill('[name=phone]','01011112222');confirms=[];answer=false;await pg.click('[data-act=saveLead]');ck('이미 회원인 번호 경고',confirms.some(m=>/이미 회원 김일번/.test(m)));
answer=true;await pg.fill('[name=phone]','01077776666');await pg.click('[data-act=saveLead]');const lid=await pg.evaluate(()=>D.leads[0].id);
await pg.evaluate(id=>leadDlg(id),lid);ck('상담창에 등록·결제로 넘기기',/등록·결제로 넘기기/.test(await pg.innerText('#dlg')));await pg.click('[data-act=close]');
// 동명이인 처리
await pg.evaluate(()=>{D.leads.push({id:'k',name:'김일번',phone:'01055554444',status:'상담 중',type:'신규',src:'내 지인',created:today()});save()});
confirms=[];answer=false;await pg.evaluate(()=>ACT.leadMem({dataset:{id:'k'}}));
ck('동명이인 확인 → 새 회원(4444)',await pg.evaluate(()=>D.members.some(m=>m.name==='김일번(4444)'&&m.source==='지인소개')),await pg.evaluate(()=>D.members.map(m=>m.name)));
await pg.evaluate(()=>closeDlg());
// 등록 완료인데 결제 없음
await pg.evaluate(()=>{D.leads.push({id:'z',name:'유령',status:'등록 완료',type:'신규',created:today()});ui.lo=true;ui.tab='lead';ui.more=true;render()});
ck('결제 없는 등록 완료 경고',/결제 기록이 없는 상담이\s*1건/.test(await pg.textContent('#view')));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
