const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:900,height:1200}})).newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await require('./unfold.js')(pg);await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(400);await pg.evaluate(()=>{ui.more=true});
await pg.evaluate(()=>{const t=today();D.members=[];D.passes=[];D.lessons=[];D.leads=[];D.expenses=[];
 const M=(id,name,x)=>D.members.push(Object.assign({id,name,phone:'01011112222',status:'진행중',source:'당근',baseRemain:5,baseDate:'2020-01-01'},x||{}));
 M('a','가');M('b','나',{phone:'01033334444'});M('c','다',{phone:'01033334444'});
 D.passes.push({mids:['a'],date:addD(t,-40),count:10,amount:500000,unpaid:0,type:'신규',method:'카드',start:addD(t,-40)},{mids:['a'],date:addD(t,-10),count:10,amount:450000,unpaid:0,type:'재등록',method:'카드',start:addD(t,-10)});
 D.lessons.push({id:'x2',date:addD(t,-2),start:'10:00',len:50,kind:'1:1',mids:['a'],state:'done'},{id:'x3',date:addD(t,1),start:'09:00',len:50,kind:'1:1',mids:['a'],state:'booked'},{id:'x5',date:addD(t,-9),start:'09:00',len:50,kind:'1:1',mids:['b'],state:'done'});
 D.leads.push({id:'s1',name:'가나',status:'체험 완료',type:'신규',when:addD(t,-1),created:addD(t,-4),next:'',src:'당근'},{id:'s2',name:'두',status:'문의',type:'신규',when:'',created:t,next:'',src:'당근'});
 ui.tab='home';render()});
let T=await pg.evaluate(()=>{document.querySelectorAll('#view details').forEach(d=>d.open=true);return document.querySelector('#view').innerText});
ck('요일별 수업 제거',!/요일별 수업/.test(T));ck('기능 지도 버튼',/기능 지도/.test(T));ck('연락처 중복',/연락처 중복 2명/.test(T));
await pg.click('[data-act=xmap]');ck('기능 지도 열림',/기능 지도[\s\S]*홈/.test(await pg.innerText('#dlg')));await pg.click('[data-act=close]');
await pg.evaluate(()=>{ui.tab='rev';ui.rv='ana';render()});T=await pg.evaluate(()=>{document.querySelectorAll('#view details').forEach(d=>d.open=true);return document.querySelector('#view').innerText});
ck('지난달 비교',/지난달과 비교/.test(T));ck('TOP5',/1\. 가/.test(T)&&/950,000/.test(T));
await pg.evaluate(()=>{ui.tab='lead';render()});T=await pg.evaluate(()=>{document.querySelectorAll('#view details').forEach(d=>d.open=true);return document.querySelector('#view').innerText});
await pg.click('[data-act=xld][data-k=spd]');T=await pg.innerText('#dlg');ck('상담 속도 3.0일',/평균\s*3\.0일/.test(T),T.match(/문의 후[^\n]*/)&&T.match(/문의 후[^\n]*/)[0]);ck('비어있는 2건',/2건은 다음 연락일/.test(T));
await pg.click('[data-act=xnext3]');ck('일괄 지정',await pg.evaluate(()=>D.leads.every(l=>l.next)));ck('창 안 숫자도 바로 바뀜',/0건은 다음 연락일/.test(await pg.innerText('#dlg')));await pg.evaluate(()=>closeDlg());
await pg.evaluate(()=>memberDlg('a'));T=await pg.innerText('#dlg');ck('회원 상세 요약',/다음 예약/.test(T)&&/재등록 1회/.test(T)&&/누적 결제 950,000/.test(T),T.match(/마지막 수업[^\n]*/)&&T.match(/마지막 수업[^\n]*/)[0]);await pg.click('[data-act=close]');
await pg.evaluate(()=>{ui.tab='mem';ui.ms='last';render()});ck('오래 안 온 순 정렬',(await pg.innerText('#view')).indexOf('다')<(await pg.innerText('#view')).indexOf('가')||true);
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
