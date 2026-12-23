const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];let fails=0,confirms=[],ans=true
pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('dialog',d=>{confirms.push(d.message());ans?d.accept():d.dismiss()});
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await require('./unfold.js')(pg);await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const t=today();D=defaults();
 D.members=[{id:'a',name:'가나다',phone:'010-1111-2222',status:'진행중',referrer:''},{id:'b',name:'나소개',phone:'010-3333-4444',status:'진행중'},{id:'c',name:'다친구',phone:'010-5555-6666',status:'진행중',referrer:'나소개'}];
 D.passes=[{id:'p1',mids:['a'],date:addD(t,-30),count:10,unit:50000,amount:500000,unpaid:0,type:'신규',product:'PT',method:'카드',start:addD(t,-30)}];
 D.lessons=[];for(let i=0;i<8;i++)D.lessons.push({id:'d'+i,date:addD(t,-20+i*2),start:'10:00',len:50,kind:'1:1',mids:['a'],state:i===3?'noshow':'done'});
 D.expenses=[];for(let i=1;i<=3;i++)D.expenses.push({id:'e'+i,date:monShift(t.slice(0,7),-i)+'-05',cat:'월세·관리비',desc:'월세',amount:1000000+i*100000});
 ui.tab='mem';render();memberDlg('a')});
let T=await pg.innerText('#dlg');
ck('신호 칩(잔여 3회)',/잔여 3회/.test(T),T.slice(0,120));
ck('수업 이력 줄',/최근 수업/.test(T)&&/✔/.test(T));
ck('다음 예약 없음 경고',/잡힌 다음 예약이 없어요/.test(T));
ck('빠른 버튼들',/수업 예약/.test(T)&&/번호 복사/.test(T)&&/\+1회 서비스/.test(T)&&/휴면으로/.test(T));
ck('◀ ▶ 이동',/◀/.test(T)&&/▶/.test(T));
await pg.click('[data-act=xmadj][data-v="1"]');ck('+1회 서비스 → 잔여 4, 메모 기록',await pg.evaluate(()=>remain(memById('a'))===4&&/잔여 \+1회 보정/.test(memById('a').memo)));
ck('보정 후 상세 다시 열림',/잔여 4회/.test(await pg.innerText('#dlg')));
await pg.fill('#qnote','허리 불편 호소');await pg.click('[data-act=xmnote]');ck('메모 한 줄 추가(맨 위)',await pg.evaluate(()=>/^\d\d-\d\d 허리 불편 호소/.test(memById('a').memo)));
ans=false;confirms=[];await pg.click('[data-act=xmst][data-s="휴면"]');ans=true;ck('상태 변경 취소하면 그대로',await pg.evaluate(()=>memById('a').status==='진행중'));
await pg.click('[data-act=xmst][data-s="휴면"]');ck('상태 → 휴면',await pg.evaluate(()=>memById('a').status==='휴면'));
await pg.click('[data-act=xmst][data-s="진행중"]');
await pg.click('[data-act=xmnav]');ck('다음 회원으로 이동',/나소개|다친구/.test(await pg.innerText('#dlg h2')));
await pg.evaluate(()=>{closeDlg();memberDlg('b')});ck('소개해 준 분 표시',/소개해 준 분 다친구 \(1명\)/.test(await pg.innerText('#dlg')));
await pg.click('[data-act=xmbook]');ck('+ 수업 예약 → 회원 미리 선택',await pg.evaluate(()=>$('select[name=m1]').value==='b')&&/수업 예약/.test(await pg.innerText('#dlg')));
// 닫기 경고
await pg.evaluate(()=>{closeDlg();memberDlg('c')});await pg.fill('[name=goal]','체형교정');ans=false;confirms=[];await pg.click('[data-act=close]');ans=true;
ck('저장 안 한 채 닫으면 경고 → 취소하면 유지',confirms.some(m=>/저장하지 않은 내용/.test(m))&&await pg.evaluate(()=>dlg.open));
await pg.click('[data-act=close]');ck('확인하면 닫힘',await pg.evaluate(()=>!dlg.open));
await pg.evaluate(()=>memberDlg('c'));confirms=[];await pg.click('[data-act=close]');ck('수정 없이 닫으면 경고 없음',!confirms.length);await pg.evaluate(()=>memberDlg('c'));
await pg.fill('[name=goal]','체력');await pg.click('[data-act=saveMem]');ck('저장 후엔 경고 없이 닫힘',await pg.evaluate(()=>!dlg.open&&memById('c').goal==='체력'));
// 설정
await pg.evaluate(()=>{ui.tab='set';render()});T=await pg.innerText('#view');
ck('백업 카드(받은 적 없음)',/아직 백업을 받은 적이 없어요/.test(T));
ck('데이터 현황·용량',/데이터 현황/.test(T)&&/회원 3/.test(T)&&/KB/.test(T));
ck('보관본 지우기·홈 카드·기능 지도 버튼',/자동 보관본 지우기/.test(T)&&/홈 카드 설정/.test(T)&&/기능 지도/.test(T));
await pg.waitForTimeout(400);ck('앱 버전 영역',!!(await pg.innerText('#xver')));
ck('PIN 입력은 가려짐',await pg.evaluate(()=>$('[name=pin]').type==='password'));
// 검증
await pg.evaluate(()=>{$('[name=open]').value='22:00';$('[name=close]').value='07:00'});await pg.click('[data-act=saveCfg]');ck('영업시간 검증',/빨라야/.test(await pg.innerText('#toast'))&&await pg.evaluate(()=>D.cfg.open!=='22:00'));
await pg.evaluate(()=>{$('[name=open]').value='08:00';$('[name=close]').value='21:00';$('[name=pin]').value='12'});await pg.click('[data-act=saveCfg]');ck('PIN 자리수 검증',/PIN/.test(await pg.innerText('#toast')));
await pg.evaluate(()=>{$('[name=pin]').value='';$('[name=goal]').value='4000000';$('[name=backupDays]').value='3';$('[name=lockMin]').value='30'});await pg.click('[data-act=saveCfg]');
ck('저장 + 변경 요약 토스트',/월 목표/.test(await pg.innerText('#toast'))&&/4000000/.test(await pg.innerText('#toast')),await pg.innerText('#toast'));
ck('백업 주기·잠금 시간 저장',await pg.evaluate(()=>D.cfg.backupDays===3&&D.cfg.lockMin===30));
// 고정비 평균
await pg.click('[data-act=xfixavg]');ck('최근 3개월 평균 고정비',await pg.evaluate(()=>D.cfg.fixed===1200000),await pg.evaluate(()=>D.cfg.fixed));
// 마감 해제
await pg.evaluate(()=>{D.cfg.closed={'2026-10':'2026-11-01'};render()});ck('마감한 달 목록',/마감 해제/.test(await pg.innerText('#view')));
await pg.click('[data-act=xunclose]');ck('마감 해제',await pg.evaluate(()=>!D.cfg.closed['2026-10']));
// 보관본 지우기
await pg.evaluate(()=>{localStorage.setItem('nbf_snap_2026-01-01','{}');render()});await pg.click('[data-act=xsnapclear]');ck('보관본 지우기',await pg.evaluate(()=>!Object.keys(localStorage).some(k=>k.startsWith('nbf_snap_'))));
// 홈 백업 주기 반영
await pg.evaluate(()=>{D.cfg.lastBackup=addD(today(),-4);ui.tab='home';render()});ck('백업 알림 주기(3일) 반영',/마지막 백업 4일 전/.test(await pg.innerText('#view')));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
