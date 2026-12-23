const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:900,height:1200}})).newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(400);await pg.evaluate(()=>{ui.more=true});
await pg.evaluate(()=>{const t=today();D.members=[];D.passes=[];D.lessons=[];D.leads=[];D.expenses=[];
 const M=(id,name,x)=>D.members.push(Object.assign({id,name,phone:'01011112222',status:'진행중',source:'당근',baseRemain:5,baseDate:'2020-01-01'},x||{}));
 M('a','가');M('b','나',{locker:'12'});M('c','다',{locker:'12'});M('d','라',{baseRemain:0});
 D.passes.push({mids:['a'],date:addD(t,-40),count:10,amount:500000,unpaid:100000,type:'신규',method:'카드',start:addD(t,-40)});
 D.lessons.push({id:'x1',date:addD(t,-70),start:'10:00',len:50,kind:'1:1',mids:['d'],state:'done'},{id:'x2',date:addD(t,-2),start:'10:00',len:50,kind:'1:1',mids:['a'],state:'done'},{id:'x3',date:addD(t,1),start:'09:00',len:50,kind:'1:1',mids:['b'],state:'booked'},{id:'x4',date:addD(t,-1),start:'19:00',len:50,kind:'1:1',mids:['a'],state:'noshow'});
 D.leads.push({id:'s1',name:'멈춤',status:'상담 중',type:'신규',when:addD(t,-20),created:addD(t,-20),next:'',src:'당근',phone:'01099998888'});
 ui.tab='home';render()});
let T=await pg.innerText('#view');
ck('리마인드·예약없음 목록은 운동앱으로 이관',!/내일 수업 1건|리마인드|다음 수업 예약이 없는 회원/.test(T));ck('멈춘 상담은 흐름 점검 하나로',/멈춘 상담 1건/.test(T)&&!/멈춰 있는 상담/.test(T));
ck('라카 중복·정리 후보',/라카 번호 중복/.test(T)&&/정리 후보/.test(T));
let D2;
await pg.evaluate(()=>{ui.tab='rev';ui.rv='ana';render()});T=await pg.evaluate(()=>{document.querySelectorAll('#view details').forEach(d=>d.open=true);return document.querySelector('#view').innerText});
ck('미수 경과',/미수금 경과 기간/.test(T)&&/31~60일[\s\S]{0,10}100,000/.test(T));ck('목표 시나리오',/목표까지 필요한 건수/.test(T)&&/신규만으로/.test(T));
ck('미소진 잔여',/아직 안 쓴 잔여 횟수/.test(T)&&/3명이 24회/.test(T),T.match(/진행중 회원[^\n]*/)&&T.match(/진행중 회원[^\n]*/)[0]);
ck('수업 운영 카드는 수업노트로',!/요일·시간대 수업 분포|노쇼율/.test(T));ck('회원 유지',/평균 .*개월/.test(T));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
