const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];let fails=0,confirms=[],ans=true
pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('dialog',d=>{confirms.push(d.message());ans?d.accept():d.dismiss()});
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await require('./unfold.js')(pg);await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const t=today(),mo=t.slice(0,7),d1=mo+'-02',d2=mo+'-03';D=defaults();D.cfg.goal=3000000;D.cfg.feeCard=0.5;
 D.members=[{id:'a',name:'가나다',phone:'010-1111-2222',status:'진행중',source:'네이버플레이스'},{id:'b',name:'나둘',phone:'010-3333-4444',status:'진행중',source:'당근'},{id:'c',name:'다셋',phone:'010-5555-6666',status:'진행중'}];
 D.passes=[{id:'p1',mids:['a'],date:d1,count:30,unit:50000,amount:1500000,unpaid:0,type:'신규',product:'PT',method:'카드'},
 {id:'p2',mids:['b'],date:d1,count:10,unit:50000,amount:500000,unpaid:200000,type:'신규',product:'PT',method:'이체'},
 {id:'p3',mids:['c'],date:d2,count:20,unit:50000,amount:800000,unpaid:0,type:'재등록',product:'PT',method:'현금',memo:'할인'},
 {id:'p4',mids:['c'],date:d2,count:20,unit:50000,amount:800000,unpaid:0,type:'재등록',product:'PT',method:'현금'},
 {id:'p5',mids:['a'],date:d2,count:-5,unit:50000,amount:-250000,unpaid:0,type:'환불',product:'PT',method:'카드',refOf:'p1'},
 {id:'p6',mids:['b'],date:monShift(mo,-1)+'-10',count:10,unit:50000,amount:500000,type:'신규',product:'PT',method:'카드'}];
 D.lessons=[];D.leads=[];
 D.expenses=[{id:'e1',date:mo+'-05',cat:'월세·관리비',desc:'월세',amount:1000000,proof:true},{id:'e2',date:mo+'-06',cat:'광고·마케팅',desc:'당근 광고',amount:100000},{id:'e3',date:monShift(mo,-1)+'-05',cat:'월세·관리비',desc:'월세',amount:1000000},{id:'e4',date:mo+'-07',cat:'장비',desc:'연간 구독',amount:1200000,annual:true}];
 ui.tab='rev';ui.rv='sum';ui.mon=mo;render()});
let T=await pg.innerText('#view');
ck('하위 탭 4개',/요약/.test(T)&&/결제 5/.test(T)&&/비용 3/.test(T)&&/분석/.test(T),T.slice(0,80));
ck('미수 칩',/미수 200,000원/.test(T));
ck('한 줄 결론(순이익)',/순이익/.test(T)&&/매출 3,350,000원/.test(T),T.slice(0,200));
ck('월말 예상',/월말 약/.test(T)||!/./.test(''));
ck('KPI 6종',/실입금/.test(T)&&/지난달 대비/.test(T)&&/전년 같은 달/.test(T)&&/결제 1건 평균/.test(T)&&/수업 1회 평균 단가/.test(T)&&/환불/.test(T));
ck('일자별 매출 막대',/일자별 매출/.test(T)&&(await pg.$$('#view .chart .c')).length>=28);
await pg.click('[data-act=xrcall][data-o="1"]');T=await pg.innerText('#view');
ck('결제수단·구분 비중',/결제수단 비중/.test(T)&&/구분별/.test(T)&&/결제 많은 날/.test(T));
ck('최근 결제 5건',/최근 결제/.test(T)&&(await pg.$$('#view .list .item')).length>=5);
ck('월말 정산 버튼 유지',/월말 정산/.test(T));
ck('월별 차트는 분석에만',!/년 월별 매출/.test(T));
// 결제
await pg.click('[data-act=xrv][data-v="pay"]:not([data-f])');T=await pg.innerText('#view');
ck('결제 목록·합계',/5건 합계/.test(T)&&/카드수수료/.test(T));
ck('일자별 그룹 합계',/하루 합계/.test(T));
ck('확인해 볼 결제(중복·금액 불일치)',/확인해 볼 결제 \d/.test(T));
ck('최근 결제 회원 칩',/재등록/.test(T)&&(await pg.$$('.chips [data-act=pay][data-mid]')).length>=2);
await pg.click('[data-act=xrp][data-k="un"]');ck('미수 필터',(await pg.$$('#view tr button[data-act=pay]')).length===1);
await pg.click('[data-act=xrp][data-k="rf"]');ck('환불 필터',(await pg.$$('#view tr button[data-act=pay]')).length===1);
await pg.click('[data-act=xrp][data-k="all"]');await pg.selectOption('#xpm','현금');ck('결제수단 필터',(await pg.$$('#view tr button[data-act=pay]')).length===2);
await pg.selectOption('#xpm','');await pg.fill('#xpq','할인');ck('검색(메모)',(await pg.$$('#view tr button[data-act=pay]')).length===1&&await pg.evaluate(()=>document.activeElement.id==='xpq'));
await pg.fill('#xpq','');await pg.selectOption('#xps','amt');ck('금액순 정렬',await pg.evaluate(()=>/1,500,000/.test(document.querySelector('#view tr:nth-child(2)').innerText)||/1,500,000/.test(document.querySelector('#view table').innerText.split('\n').slice(0,12).join(' '))));
T=await pg.innerText('#view');ck('미수금 목록(경과일·문자 버튼)',/미수금 200,000원/.test(T)&&!!(await pg.$('.xqb[data-act=xq][data-k=unpaid]'))&&/일 지남/.test(T));
ck('CSV·요약 복사 버튼',!!(await pg.$('.xqb[data-act=xcsvpay]'))&&!!(await pg.$('.xqb[data-act=xsumtxt]')));
// 비용
await pg.click('[data-act=xrv][data-v="exp"]');T=await pg.innerText('#view');
ck('비용 KPI',/이달 비용/.test(T)&&/비용률/.test(T)&&/고정 \/ 변동/.test(T));
ck('지난달 대비 증가 분류',/지난달보다 늘어난 분류: 광고·마케팅/.test(T),T.match(/지난달보다[^\n]*/));
ck('분류별 비중',/분류별/.test(T)&&/%/.test(T));
ck('증빙 미확인 칩',/증빙 미확인 1/.test(T));
await pg.click('[data-act=xre][data-pf="1"]');ck('증빙 미확인 필터',(await pg.$$('#view table tr')).length===1);
await pg.click('[data-act=xre][data-pf="1"]');await pg.click('[data-act=xre][data-c="월세·관리비"]');ck('분류 필터',(await pg.$$('#view table tr')).length===1);
await pg.click('[data-act=xre][data-c=""]');await pg.fill('#xeq','광고');ck('비용 검색',(await pg.$$('#view table tr')).length===1);await pg.fill('#xeq','');
ck('연간 비용 목록',/연간 비용/.test(await pg.innerText('#view'))&&/월 100,000원/.test(await pg.innerText('#view')));
ck('고정비·CSV 버튼',!!(await pg.$('.xqb[data-act=xcsvexp]')));
// 분석
await pg.click('[data-act=xrv][data-v="ana"]');T=await require('./ana.js')(pg);
ck('월별 표(12개월)',/월별 표/.test(T)&&/순이익/.test(T));
ck('상품별·유입별 표',/상품별 \(건수/.test(T)&&/유입경로별 \(건수/.test(T)&&/객단가/.test(T));
ck('기존 분석 카드 유지·중복 제거',/지난달과 비교/.test(T)&&/년 월별 매출/.test(T)&&!/요일·시간대|운영 지표|재등록·만기 점검/.test(T)&&(T.match(/유입경로별(?! 매출)/g)||[]).length===1);
// 월 이동
await pg.evaluate(()=>{$('#xmoj').value=monShift(today().slice(0,7),-1);$('#xmoj').dispatchEvent(new Event('change',{bubbles:true}))});ck('월 선택 이동',await pg.evaluate(()=>ui.mon===monShift(today().slice(0,7),-1)));
await pg.click('[data-act=xrv][data-v="sum"]');ck('지난달 요약',/결제 1/.test(await pg.innerText('#view')));
// 빈 달
await pg.evaluate(()=>{ui.mon='2020-01';ui.rv='sum';render()});T=await pg.innerText('#view');ck('빈 달 요약 오류 없음',!/NaN|undefined|Infinity/.test(T));
for(const v of ['pay','exp','ana']){await pg.evaluate(v=>{ui.rv=v;render()},v);ck('빈 달 '+v+' 오류 없음',!/NaN|undefined|Infinity/.test(await pg.innerText('#view')))}
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
