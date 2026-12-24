const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:900,height:1200}});const pg=await ctx.newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await require('./unfold.js')(pg);await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(400);await pg.evaluate(()=>{ui.more=true});
await pg.evaluate(()=>{const t=today();D.members=[];D.passes=[];D.lessons=[];D.leads=[];D.expenses=[];
 const M=(id,name,source,extra)=>{D.members.push(Object.assign({id,name,phone:'01011112222',status:'진행중',source,baseRemain:10,baseDate:'2020-01-01'},extra||{}))};
 M('a','김일번','네이버·블로그');M('b','이둘','내 지인');M('c','박셋','기존회원 가족',{referrer:'김일번'});M('d','최넷','인스타그램',{memo:'기존 메모'});M('e','정다섯','');
 D.passes.push({mids:['a'],date:t,count:10,amount:500000,unpaid:0,type:'신규',src:'네이버·블로그',method:'카드',start:t});
 D.passes.push({mids:['b'],date:t,count:10,amount:400000,unpaid:0,type:'신규',src:'내 지인',method:'카드',start:t});
 // 25번 완료 + 어제 오전 미처리 수업
 for(let i=0;i<10;i++)D.lessons.push({id:'L'+i,date:addD(t,-i*2-1),start:'10:00',len:50,kind:'1:1',mids:['a'],state:'done'});
 D.lessons.push({id:'U1',date:addD(t,-1),start:'15:00',len:50,kind:'1:1',mids:['b'],state:'booked'});
 D.lessons.push({id:'N1',date:addD(t,-3),start:'11:00',len:50,kind:'1:1',mids:['d'],state:'noshow'},{id:'N2',date:addD(t,-5),start:'11:00',len:50,kind:'1:1',mids:['d'],state:'noshow'});
 D.leads.push({id:'l1',name:'가격',status:'거절',reason:'가격',src:'당근',type:'신규',when:t,created:t,memo:''},{id:'l2',name:'체험후',status:'체험 완료',src:'내 지인',type:'신규',when:t,created:t,memo:''});
 ui.tab='home';render()});
let T=await require('./all.js')(pg);
ck('주간 브리핑',/앞으로 7일: 만기/.test(T)&&!/이번 주 수업|비어 있는 시간/.test(T));ck('홈 등록 버튼 한 줄',await pg.evaluate(()=>['payAny','expAdd','xrc'].every(k=>document.querySelectorAll('#xquick [data-act='+k+']').length===1)&&!document.querySelector('#xquick [data-act=lead],#xquick [data-act=member]')&&!document.querySelector('#xquick [data-act=book]')));ck('신규 페이스',/신규 등록이 목표/.test(T)||/신규 목표/.test(T),T.match(/(⏱|👍|🎯)[^\n]*/)&&T.match(/(⏱|👍|🎯)[^\n]*/)[0]);
ck('미처리 수업',/안 정한 지난 수업\s*1건/.test(T));
ck('데이터 점검(유입경로 미기재)',/유입경로 미기재/.test(T));
ck('유입경로 정리 배너',/유입경로 이름 정리가 필요한 기록이\s*5건/.test(T)||/정리가 필요한 기록이\s*\d+건/.test(T),T.match(/정리가 필요한[^\n]*/)&&T.match(/정리가 필요한[^\n]*/)[0]);
ck('마일스톤(10회)',/횟수 달성 축하/.test(T)&&/10회 달성/.test(T));
await pg.evaluate(()=>{closeDlg();xLesDlg()});await pg.click('#dlg [data-act=xles][data-id=U1][data-s=done]');await pg.evaluate(()=>closeDlg());
ck('미처리 수업 완료 처리',await pg.evaluate(()=>D.lessons.find(l=>l.id==='U1').state==='done'));
// 유입 정리
await pg.evaluate(()=>{ACT.xsrc()});
const r=await pg.evaluate(()=>({m:D.members.map(m=>m.source),memo:D.members[0].memo,l:D.leads[1].src,p:D.passes[0].src,again:srcPending()}));
ck('회원 유입경로 합침',JSON.stringify(r.m)===JSON.stringify(['네이버플레이스','지인소개','기존회원','인스타그램','']),r.m);
ck('원래 값이 메모에 남음',/원래 값: 네이버·블로그/.test(r.memo),r.memo);
ck('상담·결제도 합침',r.l==='지인소개'&&r.p==='네이버플레이스');ck('한 번 더 해도 중복 없음',r.again===0);
await pg.evaluate(()=>{ACT.xsrc()});ck('중복 메모 없음',await pg.evaluate(()=>(D.members[0].memo.match(/원래 값/g)||[]).length===1));
// 유입 분석
await pg.evaluate(()=>{ui.tab='rev';render()});T=await pg.innerText('#view');
ck('손익분기·객단가·다음 달',/손익분기/.test(T)&&/객단가/.test(T)&&(await pg.$$('#view [data-act=mo][aria-label^="다음 달"]')).length===1);
await pg.click('[data-act=xsrcview]');T=await pg.innerText('#dlg');
ck('유입 분석 표',/유입 분석/.test(T)&&/네이버플레이스/.test(T)&&/지인소개/.test(T),T.slice(0,200).replace(/\n/g,' '));
ck('미기재 안내',/유입경로가 비어 있는 진행중 회원이\s*1명/.test(T));
await pg.click('[data-act=close]');
await pg.click('[data-act=xown]');T=await pg.innerText('#dlg');ck('월간 보고서',/보고서/.test(T)&&/할 일 3가지/.test(T));
await pg.click('[data-act=close]');
// 상담 탭
await pg.evaluate(()=>{ui.lo=true;ui.tab='lead';ui.lp='all';render()});await pg.click('[data-act=xld][data-k=conv]');T=await pg.innerText('#dlg');await pg.evaluate(()=>closeDlg());ck('거절 사유 분포',/거절·보류 사유/.test(T)&&/가격/.test(T));
// 회원 상세
await pg.evaluate(()=>memberDlg('a'));T=await pg.innerText('#dlg');ck('회원 통계',/최근 12주 출석/.test(T)&&/누적 10회/.test(T),T.match(/최근 12주[^\n]*/)&&T.match(/최근 12주[^\n]*/)[0]);
await pg.evaluate(()=>memberDlg('c'));T=await pg.innerText('#dlg');ck('소개해 준 분',/소개해 준 분: 김일번/.test(T));
await pg.click('[data-act=close]');
await pg.evaluate(()=>memberDlg('a'));T=await pg.innerText('#dlg');ck('소개한 회원',/소개한 분: 박셋/.test(T)||/이 회원이 소개한 분: 박셋/.test(T));
await pg.click('[data-act=close]');
// 새 입력 시 자동 정리
await pg.evaluate(()=>{memberDlg()});await pg.fill('input[name=name]','신입');await pg.fill('input[name=source]','내 지인');await pg.click('[data-act=saveMem]');
ck('저장 시 정리+메모',await pg.evaluate(()=>{const m=D.members.find(x=>x.name==='신입');return m.source==='지인소개'&&/원래 값: 내 지인/.test(m.memo)}));
// 노쇼 알림, 복귀, 이탈
ck('노쇼 알림 칩',await pg.evaluate(()=>alertsOf(memById('d')).some(a=>/노쇼 2회/.test(a.t))));
await pg.evaluate(()=>{ui.tab='mem';ui.memF='back';render()});ck('복귀 대상 필터 동작',!(await pg.innerText('#view')).includes('오류'));
await pg.evaluate(()=>{ui.memF='active';ui.tab='home';render()});
await pg.evaluate(()=>{xqList; XQ.L=[{m:memById('a'),k:'back'}];XQ.i=0;xqShow()});T=await pg.innerText('#dlg');ck('문자 큐',/문자 1\/1/.test(T)&&/한동안 뵙지/.test(T));
ck('템플릿 4종',await pg.evaluate(()=>['milestone','thanks','back','trial','lostlead'].every(k=>tplText(k,memById('a')).includes('김일번'))));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
