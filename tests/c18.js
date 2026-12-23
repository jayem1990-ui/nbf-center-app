const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];let fails=0,confirms=[],ans=true
pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('dialog',d=>{confirms.push(d.message());ans?d.accept():d.dismiss()});
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const t=today();D=defaults();D.members=[{id:'m1',name:'기존회원',phone:'010-9999-0000',status:'진행중'}];D.passes=[];D.lessons=[{id:'u1',date:addD(t,-2),start:'10:00',len:50,kind:'1:1',mids:['m1'],state:'booked'}];
 D.cfg.newGoal=5;
 D.leads=[
 {id:'l1',name:'오늘연락',phone:'010-1111-0001',status:'문의',type:'신규',prob:'높음',src:'네이버플레이스',amount:500000,next:addD(t,0),created:addD(t,-5)},
 {id:'l2',name:'지난연락',phone:'010-1111-0002',status:'상담 중',type:'신규',prob:'낮음',src:'인스타그램',amount:300000,next:addD(t,-4),created:addD(t,-10),log:[{d:addD(t,-6),t:'통화',n:'고민 중'}]},
 {id:'l3',name:'내일체험',phone:'010-1111-0003',status:'체험 예약',type:'신규',prob:'보통',src:'지인소개',next:addD(t,1),when:addD(t,1),created:addD(t,-3)},
 {id:'l4',name:'어제체험',phone:'010-1111-0004',status:'체험 예약',type:'신규',prob:'보통',src:'당근',next:addD(t,2),when:addD(t,-1),created:addD(t,-4)},
 {id:'l5',name:'오래멈춤',phone:'010-1111-0005',status:'문의',type:'신규',prob:'보통',src:'당근',next:addD(t,9),created:addD(t,-60)},
 {id:'l6',name:'보류한분',phone:'010-1111-0006',status:'보류',type:'신규',prob:'보통',src:'당근',reason:'가격',created:addD(t,-30)},
 {id:'l7',name:'등록된분',phone:'010-1111-0007',status:'문의',type:'신규',prob:'높음',src:'지인소개',created:addD(t,-8)}];
 ui.tab='lead';ui.ls='open';render()});
let T=await pg.innerText('#view');
ck('오늘 연락 카드',/지금 챙길 상담 3건/.test(T)&&/오늘 연락할 날/.test(T)&&/지난연락/.test(T));
ck('내일 체험 안내',/내일 체험 1건/.test(T)&&/내일 체험이에요/.test(T));
ck('연락 지남 표시',/연락하기로 한 날이 4일 지났어요/.test(T));
ck('마지막 연락·기록 없음 표시',/마지막 연락 6일 전 · 1회/.test(T));
ck('30일 넘게 무연락 경고',/30일 넘게 연락 기록이 없는/.test(T));
await pg.click('[data-act=xld][data-k=goal]');ck('목표 역산',/이번 달 신규 목표 역산[\s\S]*신규 등록/.test(await pg.innerText('#dlg')));await pg.evaluate(()=>closeDlg());
await pg.fill('#lq','지난');ck('검색(이름)',(await pg.$$('.lrow')).length===1&&/지난연락/.test(await pg.innerText('.lrow')),(await pg.$$('.lrow')).length);
ck('검색 후 입력창 포커스 유지',await pg.evaluate(()=>document.activeElement&&document.activeElement.id==='lq'));
await pg.fill('#lq','0005');ck('검색(전화 끝자리)',(await pg.$$('.lrow')).length===1&&/오래멈춤/.test(await pg.innerText('.lrow')));
await pg.fill('#lq','');
await pg.selectOption('#lsort','prob');ck('정렬: 가능성 높은 순',await pg.evaluate(()=>/오늘연락|등록된분/.test(document.querySelector('.lrow').innerText)));
await pg.selectOption('#lsort','stale');ck('정렬: 오래 연락 안 한 순',await pg.evaluate(()=>/오래멈춤/.test(document.querySelector('.lrow').innerText)));
await pg.selectOption('#lsort','next');
await pg.click('[data-act=xlsrc][data-s="당근"]');ck('유입 필터',(await pg.$$('.lrow')).length===2,(await pg.$$('.lrow')).length);
await pg.click('[data-act=xlsrc][data-s=""]');
await pg.evaluate(()=>xLogDlg('l1'));T=await pg.innerText('#dlg');ck('기록 창(방법·다음 연락일·문자)',/어떻게 연락/.test(T)&&/체험 전날/.test(T)&&/다음 연락일/.test(T));
await pg.click('[data-act=xlm][data-v="문자"]');await pg.fill('[name=note]','체험 원함');await pg.click('[data-act=xln][data-v="7"]');await pg.click('[data-act=xlogsave]');
const l1=await pg.evaluate(()=>find(D.leads,'l1'));ck('기록 저장(문자·메모·다음 연락 +7)',l1.log.length===1&&l1.log[0].t==='문자'&&l1.log[0].n==='체험 원함'&&l1.next===await pg.evaluate(()=>addD(today(),7)),l1);
confirms=[];ans=false;await pg.evaluate(()=>xLogDlg('l1'));await pg.click('[data-act=xln][data-v="0"]');await pg.click('[data-act=xlogsave]');ans=true;
ck('다음 연락일 없음 확인',confirms.some(m=>/비어 있어요/.test(m))&&await pg.evaluate(()=>find(D.leads,'l1').log.length===1));
await pg.evaluate(()=>closeDlg());
await pg.evaluate(()=>{ui.ls='open';render()});ck('체험 불참 버튼(어제 체험)',/체험 불참/.test(await pg.innerText('#view')));
await pg.click('[data-act=xlns][data-id=l4]');const l4=await pg.evaluate(()=>find(D.leads,'l4'));ck('체험 불참 처리',l4.ns===1&&l4.next===await pg.evaluate(()=>addD(today(),1))&&!l4.when&&l4.log[0].t==='불참',l4);
await pg.click('[data-act=leadF][data-s="보류"]');await pg.click('[data-act=xlre][data-id=l6]');const l6=await pg.evaluate(()=>find(D.leads,'l6'));ck('다시 연락',l6.status==='상담 중'&&/이전 보류\(가격\)/.test(l6.memo)&&l6.reason==='',l6);
await pg.click('[data-act=leadF][data-s="open"]');ans=false;confirms=[];await pg.click('[data-act=xlstale]');ans=true;ck('정리 취소하면 그대로',await pg.evaluate(()=>find(D.leads,'l5').status==='문의'));
await pg.click('[data-act=xlstale]');ck('보류 일괄 정리 + 되돌리기 스냅샷',await pg.evaluate(()=>find(D.leads,'l5').status==='보류'&&!!localStorage.getItem('nbf_snap_~clean')));
await pg.evaluate(()=>{leadDlg('l7')});await pg.evaluate(()=>{$('#f').elements.status.value='등록 완료'});await pg.click('[data-act=saveLead]');
ck('등록 완료 날짜 기록(wonAt)',await pg.evaluate(()=>find(D.leads,'l7').wonAt===today()));
confirms=[];ans=false;await pg.evaluate(()=>{leadDlg('l2')});await pg.evaluate(()=>{$('#f').elements.status.value='거절';$('#f').elements.reason.value=''});await pg.click('[data-act=saveLead]');ans=true;
ck('사유 없이 거절 시 확인',confirms.some(m=>/사유를 고르지 않았어요/.test(m))&&await pg.evaluate(()=>find(D.leads,'l2').status==='상담 중'));
await pg.evaluate(()=>closeDlg());
await pg.evaluate(()=>leadDlg());await pg.fill('[name=name]','기존회원');ck('같은 이름 힌트',/이미 회원으로 등록된/.test(await pg.innerText('#xnmh')));await pg.evaluate(()=>closeDlg());
ck('템플릿 3종',await pg.evaluate(()=>['trialbk','trialrm','close'].every(k=>tplText(k,find(D.leads,'l3')).length>20)&&!/치료|완치/.test(tplText('close',find(D.leads,'l3')))));
await pg.evaluate(()=>{ui.tab='home';ui.more=true;render()});T=await pg.innerText('#view');
ck('오늘 먼저 할 일',/오늘 먼저 할 일/.test(T)&&!/처리 안 된 지난 수업/.test(T)&&/처리되지 않은 지난 수업/.test(T)&&/오늘 연락할 상담/.test(T));
ck('상담 탭 열기 버튼',/상담 탭 열기/.test(T));await pg.click('[data-act=xgolead]');ck('바로가기 → 상담 탭',await pg.evaluate(()=>ui.tab==='lead'));
await pg.evaluate(()=>{ui.tab='home';ui.more=true;render()});
ck('더 살펴볼 것 요약에 항목별 건수',!/챙길 회원 · 복귀 · 데이터 점검/.test(await pg.innerText('#xmore')));
await pg.evaluate(()=>{const d=document.getElementById('xmore');d.open=false});await pg.waitForTimeout(100);ck('접힘 상태 저장',await pg.evaluate(()=>D.cfg.moreOpen===false));
await pg.evaluate(()=>{ui.more=true;render();xHcDlg()});T=await pg.innerText('#dlg');ck('카드 설정: 프리셋·7일 쉬기',/간단히 보기/.test(T)&&/7일 쉬기/.test(T));
await pg.click('[data-act=xhcp][data-p="simple"]');ck('간단히 보기 프리셋',await pg.evaluate(()=>D.cfg.hide['🎉']===true&&!D.cfg.hide['🧭']));
await pg.click('[data-act=xhcp][data-p="none"]');ck('전부 끄기',await pg.evaluate(()=>HC.every(([k])=>D.cfg.hide[k])));
await pg.click('[data-act=xhcp][data-p="all"]');ck('전부 보기',await pg.evaluate(()=>!Object.values(D.cfg.hide).some(Boolean)));
await pg.click('[data-act=xhcrest][data-k="🎉"]');ck('7일 쉬기',await pg.evaluate(()=>D.cfg.hideUntil['🎉']===addD(today(),7))&&/까지 쉼/.test(await pg.innerText('#dlg')));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
