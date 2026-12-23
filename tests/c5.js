const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:900,height:1200}})).newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(400);await pg.evaluate(()=>{ui.more=true});
await pg.evaluate(()=>{const t=today();D.members=[];D.passes=[];D.lessons=[];D.leads=[];D.expenses=[];
 const M=(id,name,x)=>D.members.push(Object.assign({id,name,phone:'01011112222',status:'진행중',source:'당근',baseRemain:5,baseDate:'2020-01-01'},x||{}));
 M('a','가');M('b','나');M('c','휴',{status:'휴면'});
 D.passes.push({mids:['a'],date:addD(t,-5),count:10,amount:500000,unpaid:50000,type:'신규',method:'카드',start:addD(t,-5)});
 for(const d of [0,-7,-14])D.lessons.push({id:'w'+d,date:addD(t,d),start:'10:00',len:50,kind:'1:1',mids:['a'],state:'done'});
 D.lessons.push({id:'n1',date:t,start:'12:00',len:50,kind:'1:1',mids:['b'],state:'noshow'});
 D.expenses.push({id:'e1',date:t,cat:'광고·마케팅',amount:200000,name:'블로그'});
 D.leads.push({id:'s1',name:'높음이',status:'체험 완료',type:'신규',prob:'높음',created:t,next:''},{id:'s2',name:'낮음이',status:'문의',type:'신규',prob:'낮음',created:t,next:''});
 ui.tab='home';render()});
let T=await pg.evaluate(()=>{document.querySelectorAll('#view details').forEach(d=>d.open=true);return document.querySelector('#view').innerText});
ck('회원 구성',/진행중 2명 · 휴면 1명/.test(T));ck('만기 캘린더',/1주차/.test(T));ck('연락 우선순위',/오늘 연락 우선순위/.test(T)&&T.indexOf('높음이')<T.indexOf('낮음이'));
ck("후속 문자 버튼",!/수업 후 피드백 문자/.test(T)&&/노쇼 안내 문자 \(1건\)/.test(T)&&await pg.getAttribute('#view .xqb[data-act=xq][data-k=unpaid]','aria-label')==='미수 문자 1');
for(const k of ['noshow','unpaid']){await pg.click(`[data-act=xq][data-k=${k}]`);const d=await pg.innerText('#dlg');ck('큐 '+k,/문자 1\/1/.test(d));await pg.click('[data-act=close]')}
await pg.evaluate(()=>memberDlg('a'));ck('연속 출석',/3주 연속 출석/.test(await pg.innerText('#dlg')));await pg.click('[data-act=close]');
await pg.evaluate(()=>{ui.tab='rev';ui.rv='ana';render()});T=await pg.evaluate(()=>{document.querySelectorAll('#view details').forEach(d=>d.open=true);return document.querySelector('#view').innerText});
ck('마케팅비 효율',/신규 1명당 200,000원/.test(T),T.match(/광고·마케팅 비용[^\n]*/)&&T.match(/광고·마케팅 비용[^\n]*/)[0]);
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
