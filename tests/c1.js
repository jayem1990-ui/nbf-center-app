const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:900,height:900}});const pg=await ctx.newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(400);
const td=new Date().toISOString().slice(0,10);
await pg.evaluate(td=>{D.leads=[];const mk=(name,status,src,type)=>D.leads.push({id:name,name,status,src,type:type||'신규',when:td,created:td,next:'',prob:'보통',amount:0,count:0,memo:''});
 mk('가','문의','인스타');mk('나','체험 예약','인스타');mk('다','체험 완료','네이버');mk('라','상담 중','네이버');mk('마','등록 완료','네이버');mk('바','등록 완료','당근');mk('사','거절','인스타');mk('아','보류','');mk('자','등록 완료','네이버','재등록');
 D.leads.push({id:'old',name:'옛날',status:'등록 완료',src:'지인',type:'신규',when:'',next:'',prob:'보통',amount:0,count:0,memo:''});ui.lo=true;ui.tab='lead';render()},td);
await pg.click('[data-act=xld][data-k=conv]');let T=await pg.innerText('#dlg');await pg.evaluate(()=>closeDlg());T+=await pg.innerText('#view');
ck('전환 현황 카드',/상담 전환 현황/.test(T)&&/신규 상담 8건/.test(T),T.match(/상담 전환 현황[\s\S]{0,120}/)[0].replace(/\n/g,' '));
ck('체험 이상 비율 5/8=63%',/문의\s+8건/.test(T)&&/체험 예약까지\s+5건\s+앞 단계의 63%/.test(T));
ck('체험 완료→등록 2/4=50%',/체험 완료까지\s+4건/.test(T)&&/등록\s+2건\s+앞 단계의 50%/.test(T));
ck('전체 등록 25% (2/8)',/전체 등록 전환율\s+25%\s+· 거절·보류 2건/.test(T));
ck('체험 후 미등록 2건 알림',/체험을 마치고 아직 등록 전인 상담이\s*2건/.test(T),T.match(/🔔[^\n]*/)&&T.match(/🔔[^\n]*/)[0]);
ck('유입경로별: 네이버 2/3',/네이버[\s\S]{0,40}3건 중 1건 등록\s+33%/.test(T));
ck('재등록 상담은 제외',!/9건/.test(T));
await pg.evaluate(()=>ACT.xld({dataset:{k:'conv'}}));await pg.click('[data-act=leadP][data-p="all"]');T=await pg.innerText('#dlg');ck('전체에는 날짜 없는 예전 기록도 포함(9건)',/신규 상담 9건/.test(T)&&/지인[\s\S]{0,30}1건 중 1건/.test(T));
await pg.evaluate(()=>ACT.xld({dataset:{k:'conv'}}));await pg.click('[data-act=leadP][data-p="1m"]');ck('이번 달 8건',/신규 상담 8건/.test(await pg.innerText('#dlg')));
// 새 상담 저장 시 등록일 기록
await pg.evaluate(()=>{leadDlg()});await pg.fill('input[name=name]','신규문의');await pg.click('[data-act=saveLead]');
ck('새 상담에 created 기록',await pg.evaluate(()=>{const l=D.leads.find(x=>x.name==='신규문의');return !!(l&&l.created)}));
console.log('errors',errs,'fails',fails);await b.close()})()
