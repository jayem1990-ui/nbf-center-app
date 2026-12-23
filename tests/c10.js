const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];let fails=0,confirms=[]
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>{confirms.push(d.message());d.accept()});
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const t=today();D=defaults();
 const M=(id,name,ph,x)=>D.members.push(Object.assign({id,name,phone:ph,status:'진행중',baseRemain:2,baseDate:'2020-01-01'},x||{}));
 M('a','김일번','01011112222');M('b','김둘','01033334444');M('c','박셋','');for(let i=0;i<30;i++)M('z'+i,'회원'+i,'');
 D.lessons.push({id:'p1',date:addD(t,-1),start:'10:00',len:50,kind:'1:1',mids:['a'],state:'done'},{id:'p2',date:addD(t,-2),start:'11:00',len:50,kind:'1:1',mids:['b'],state:'done'},{id:'cur',date:t,start:'06:00',len:50,kind:'1:1',mids:['a'],state:'booked'});
 D.cfg.open='06:00';D.cfg.close='23:00';ui.tab='sched';render()});
ck('현재 시각선',await pg.evaluate(()=>{const h=new Date().getHours()*60+new Date().getMinutes(),o=toM(D.cfg.open||'07:00'),c=toM(D.cfg.close||'22:00');return h<o||h>c||!!document.querySelector('.nowline')}));
ck('오늘 목록 빠른 완료 버튼',await pg.evaluate(()=>!!document.querySelector('aside [data-act=xls][data-s=done]')));
await pg.click('aside [data-act=xls][data-s=done]');ck('빠른 완료 처리',await pg.evaluate(()=>D.lessons.find(l=>l.id==='cur').state==='done'));
// 예약창
await pg.click('#view .xqb[data-act=book]');let T=await pg.innerText('#dlg');ck('최근 회원 칩',/최근/.test(T)&&/김둘/.test(T));
await pg.click('[data-act=xpickm][data-id=b]');ck('칩으로 회원 선택',await pg.evaluate(()=>document.querySelector('select[name=m1]').value==='b'));
await pg.fill('#msearch','박셋');ck('검색하면 1명으로 좁혀지고 자동 선택',await pg.evaluate(()=>document.querySelector('select[name=m1]').value==='c'&&document.querySelector('select[name=m1]').options.length===2));
await pg.fill('#msearch','회원2');ck('다중 결과 개수 표시',/명\)/.test(await pg.evaluate(()=>document.querySelector('select[name=m1]').options[0].text)));
// 잔여 초과 경고 (김둘 잔여: 2-1=1, 반복 4주 → 초과)
confirms=[];await pg.evaluate(()=>{ACT.book()});await pg.selectOption('select[name=m1]','b');await pg.selectOption('select[name=rep]','3');await pg.click('[data-act=saveBook]');
ck('잔여 초과 경고',confirms.some(m=>/횟수가 모자라요/.test(m)),confirms);
// 같은 날 중복
confirms=[];await pg.evaluate(()=>{const t=today();bookDlg(t,'15:00')});await pg.selectOption('select[name=m1]','a');await pg.click('[data-act=saveBook]');
ck('같은 날 중복 경고',confirms.some(m=>/이미 수업이 있어요/.test(m)),confirms);
// 수업창
await pg.evaluate(()=>{D.lessons.push({id:'bk',date:addD(today(),2),start:'09:00',len:50,kind:'1:1',mids:['a'],state:'booked'});lessonDlg('bk')});T=await pg.innerText('#dlg');
ck('수업창 연락·다음주·메모',/리마인드/.test(T)&&/다음 주 같은 시간 예약/.test(T)&&/수업 메모/.test(T));
await pg.fill('#lnote','어깨 컨디션 좋음');await pg.click('[data-act=xlnote]');ck('메모 저장',await pg.evaluate(()=>D.lessons.find(l=>l.id==='bk').note==='어깨 컨디션 좋음'));
await pg.click('[data-act=xrebook]');ck('다음 주 예약 생성',await pg.evaluate(()=>D.lessons.some(l=>l.date===addD(today(),9)&&l.start==='09:00'&&l.mids[0]==='a')));
// 완료 후 창 닫힘
await pg.evaluate(()=>lessonDlg('bk'));await pg.click('[data-act=lstate][data-s=done]');ck('완료 누르면 창이 닫힘',await pg.evaluate(()=>!document.querySelector('#dlg').open));
await pg.evaluate(()=>lessonDlg('bk'));ck('완료된 수업은 완료 취소 가능',/완료 취소/.test(await pg.innerText('#dlg')));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
