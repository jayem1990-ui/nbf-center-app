const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844},acceptDownloads:true})).newPage();const errs=[];let fails=0,confirms=[],ans=true
pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('dialog',d=>{confirms.push(d.message());ans?d.accept():d.dismiss()});
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);await pg.evaluate(()=>{ui.more=true});
await pg.evaluate(()=>{const t=today(),mo=t.slice(0,7);D=defaults();D.cfg.feeCard=0.5;
 D.members=[{id:'a',name:'김일번',phone:'010',status:'진행중',baseRemain:0,baseDate:'2020-01-01'},{id:'b',name:'이둘',phone:'010',status:'진행중'}];
 D.passes=[{id:'p1',mids:['a'],date:mo+'-02',count:30,unit:50000,amount:1500000,unpaid:200000,type:'신규',product:'PT',method:'카드'},{id:'p2',mids:['b'],date:mo+'-03',count:10,unit:50000,amount:500000,unpaid:0,type:'신규',product:'PT',method:'현금'},{id:'p3',mids:['a'],date:mo+'-04',count:1,unit:40000,amount:40000,unpaid:0,type:'신규',product:'체험',method:'이체'}];
 D.expenses=[{id:'e1',date:mo+'-01',cat:'월세·관리비',desc:'12월 월세',amount:1000000},{id:'e2',date:mo+'-05',cat:'소모품',desc:'수건',amount:80000},{id:'e3',date:mo+'-01',cat:'보험·공과금',desc:'연 보험',amount:1200000,annual:true}];
 D.lessons=[];ui.tab='rev';ui.mon=mo;render()});
await pg.click('[data-act=xsettle]');let T=await pg.innerText('#dlg');
ck('정산 창',/월 정산/.test(T)&&/매출 \(결제일 기준\)/.test(T));
ck('매출 합계 2,040,000',/2,040,000원/.test(T));ck('실입금(미수 제외) 1,840,000',/1,840,000원/.test(T));
const fee=Math.round(1500000*0.005);ck('카드 수수료 7,500 반영',/카드 수수료 7,500원/.test(T),T.match(/카드 수수료[^\n]*/)&&T.match(/카드 수수료[^\n]*/)[0]);
// 비용 = 월세1,000,000 + 수건 80,000 + 연보험 월할 100,000 + 수수료 7,500 = 1,187,500
ck('비용 1,187,500 (월할·수수료 포함)',/1,187,500원/.test(T));ck('순수익 852,500',/852,500원/.test(T));
ck('결제수단별 표',/카드[\s\S]*현금[\s\S]*이체/.test(T));ck('월세 입력됨 체크',/월세·관리비 입력됨/.test(T));
ck('영수증 미확인 경고',/영수증 발행 확인 필요/.test(T)&&/현금 · 500,000원/.test(T));
await pg.check('[data-act=xrcpt][data-id=p2]');await pg.check('[data-act=xrcpt][data-id=p3]');ck('영수증 체크 저장',await pg.evaluate(()=>D.passes.filter(p=>p.rcpt).length===2));
ck('증빙 확인 목록(연간 제외)',/비용 증빙 확인/.test(T)&&/수건/.test(T)&&!/연 보험 · 1,200,000/.test(T));
await pg.click('[data-act=xproof][data-id=e2]');ck('증빙 체크',await pg.evaluate(()=>D.expenses.find(e=>e.id==='e2').proof===true));
ck('미수금 장부',/미수금 장부/.test(await pg.innerText('#dlg'))&&/200,000원/.test(await pg.innerText('#dlg')));
// CSV
const [d1]=await Promise.all([pg.waitForEvent('download'),pg.click('[data-act=xcsvpay]')]);ck('결제 CSV 파일명',/센터_결제_\d{4}-\d{2}\.csv/.test(d1.suggestedFilename()),d1.suggestedFilename());
const rows=await pg.evaluate(()=>{ui.mon=today().slice(0,7);return xCsvRows([['a','b"c']])});ck('CSV 따옴표 이스케이프',rows==='"a","b""c"');
const csv=await pg.evaluate(()=>{const mk=true,S=xSetData(ui.mon);return S.ps.map(p=>names(p.mids).split('·').map(maskN).join('·')).join(',')});ck('이름 가리기',/김○○/.test(csv)&&!/김일번/.test(csv),csv);
const [d2]=await Promise.all([pg.waitForEvent('download'),pg.click('[data-act=xcsvexp]')]);ck('지출 CSV',/센터_지출/.test(d2.suggestedFilename()));
await pg.click('[data-act=xsumtxt]');T=await pg.inputValue('#xmt');ck('요약 텍스트',/정산 요약/.test(T)&&/순수익\(추정\)/.test(T)&&/신고 금액이 아니에요/.test(T));await pg.click('#dlg [data-act=xsettle]');
// 연간
await pg.click('[data-act=xyear]');T=await pg.innerText('#dlg');ck('연간 표',/월별 정산/.test(T)&&/합계/.test(T));
const [d3]=await Promise.all([pg.waitForEvent('download'),pg.click('[data-act=xcsvyear]')]);ck('연간 CSV',/월별정산/.test(d3.suggestedFilename()));await pg.click('#dlg [data-act=xsettle]');
// 마감
confirms=[];await pg.click('[data-act=xclose]');ck('마감 처리',await pg.evaluate(()=>!!D.cfg.closed[ui.mon])&&/마감/.test(await pg.innerText('#dlg')));
confirms=[];ans=false;await pg.evaluate(()=>{closeDlg();payDlg('b')});await pg.click('[data-act=savePay]');ck('마감한 달 결제 저장 시 확인',confirms.some(m=>/마감한 달/.test(m)));
ans=true;confirms=[];await pg.evaluate(()=>{closeDlg();expDlg('e2')});await pg.fill('[name=desc]','수정');ans=false;await pg.click('[data-act=saveExp]');ck('마감한 달 비용 수정 시 확인',confirms.some(m=>/마감한 달/.test(m)));
ans=true;await pg.evaluate(()=>{closeDlg();expDlg()});ck('비용창 증빙 체크칸',await pg.evaluate(()=>!!$('#f').elements.proof));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
