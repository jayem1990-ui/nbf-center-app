const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];let fails=0,confirms=[],ans=true
{const d=new Date();d.setHours(14,0,0,0);await pg.clock.setFixedTime(d)}
pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('dialog',d=>{confirms.push(d.message());ans?d.accept():d.dismiss()});
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const t=today();D=defaults();D.cfg.open='00:00';D.cfg.close='23:59';
 D.members=[{id:'a',name:'가나다',phone:'010-1111-2222',status:'진행중'},{id:'b',name:'나둘',phone:'010-3333-4444',status:'진행중'}];
 D.passes=[{id:'p1',mids:['a'],date:addD(t,-30),count:10,unit:50000,amount:500000,unpaid:0,type:'신규',product:'PT',method:'카드',start:addD(t,-30)},{id:'p2',mids:['b'],date:addD(t,-30),count:30,unit:50000,amount:1500000,unpaid:0,type:'신규',product:'PT',method:'카드',start:addD(t,-30)}];
 D.lessons=[{id:'x1',date:addD(t,1),start:'10:00',len:50,kind:'1:1',mids:['a'],state:'booked'},{id:'x2',date:t,start:'00:00',len:50,kind:'1:1',mids:['b'],state:'booked'},{id:'x3',date:addD(t,2),start:'11:00',len:50,kind:'1:1',mids:['b'],state:'booked'}];
 for(let i=0;i<8;i++)D.lessons.push({id:'d'+i,date:addD(t,-20+i),start:'09:00',len:50,kind:'1:1',mids:['a'],state:'done'});
 D.leads=[{id:'l1',name:'문의자',phone:'010-7777-8888',status:'체험 예약',type:'신규',when:addD(t,1),created:t}];
 ui.tab='sched';ui.week=monday(addD(t,1));render()});
let T=await pg.innerText('#view');
ck('주 요약 줄',/이 주 수업 \d+건/.test(T));
ck('요일 헤더 건수',(await pg.$$('.dh .xc')).length>=2);
ck('잔여 적은 수업 주황 테두리',await pg.evaluate(()=>{const b=document.querySelector('.lb[data-id=x1]');return b&&/224, 160, 0/.test(b.style.outline)}));
ck('범례 안내',/주황 테두리/.test(T));
ck('빈 시간 칩',(await pg.$$('[data-act=xfree]')).length>=3);
await pg.click('[data-act=xfree]');ck('빈 시간 → 예약 창(날짜·시간 채움)',await pg.evaluate(()=>/수업 예약/.test($('#dlg').innerText)&&!!$('#f').elements.start.value));await pg.evaluate(()=>closeDlg());
ck('일정 탭 리마인드 버튼 없음',!/내일 리마인드/.test(T));
ck('끝난 수업 완료 처리 버튼',await pg.getAttribute('[data-act=xdoneall]','aria-label')==='끝난 수업 완료 1');
ans=false;await pg.click('[data-act=xdoneall]');ans=true;ck('완료 처리 취소하면 그대로',await pg.evaluate(()=>find(D.lessons,'x2').state==='booked'));
await pg.click('[data-act=xdoneall]');ck('끝난 수업 일괄 완료',await pg.evaluate(()=>find(D.lessons,'x2').state==='done'));
await pg.evaluate(()=>{const d=addD(today(),21);$('#xjump').value=d});await pg.click('[data-act=xjump]');ck('날짜로 이동',await pg.evaluate(()=>ui.week===monday(addD(today(),21))));
await pg.evaluate(()=>{ui.week=monday(today());render()});
// 겹침 경고
await pg.evaluate(()=>bookDlg(addD(today(),1),'10:00'));await pg.evaluate(()=>{$('#f').elements.m1.value='b'});confirms=[];ans=false;await pg.click('[data-act=saveBook]');ans=true;
ck('시간 겹침 경고(취소하면 저장 안 함)',confirms.some(m=>/같은 시간대에 이미/.test(m))&&await pg.evaluate(()=>D.lessons.filter(l=>l.date===addD(today(),1)).length===1));
await pg.evaluate(()=>closeDlg());
// 일정 이동
await pg.evaluate(()=>lessonDlg('x3'));ck('일정 이동 버튼',/일정 이동/.test(await pg.innerText('#dlg')));
await pg.click('[data-act=xlmove][data-v="7"]');ck('다음 주 같은 시간으로 이동',await pg.evaluate(()=>find(D.lessons,'x3').date===addD(addD(today(),2),7)&&find(D.lessons,'x3').start==='11:00'));
// 템플릿
await pg.evaluate(()=>{ui.tab='set';render()});ck('설정에 템플릿 버튼',!!(await pg.$('#view .xqb[data-act=xtpl]')));
await pg.click('[data-act=xtpl]');T=await pg.innerText('#dlg');ck('템플릿 창(분류·목록)',!/수업 전날 리마인드|수업 후 피드백/.test(T)&&/재등록 안내/.test(T)&&/문의 응대/.test(T));
await pg.click('[data-act=xtcat][data-c="결제"]');ck('분류 필터',/미수금 안내/.test(await pg.innerText('#dlg'))&&!/수업 전날 리마인드/.test(await pg.innerText('#dlg')));
await pg.click('[data-act=xtcat][data-c="전체"]');await pg.click('[data-act=xtk][data-k="renew"]');
const who=await pg.evaluate(()=>$('#xtwho').value);ck('미리보기에 이름 포함',/님, 안녕하세요/.test(await pg.innerText('#xtbox')),await pg.innerText('#xtbox'));
await pg.selectOption('#xtwho','l1');await pg.click('[data-act=xtk][data-k="trialrm"]');ck('상담 대상 템플릿',/체험 수업이 예정/.test(await pg.innerText('#xtbox'))&&/문의자/.test(await pg.innerText('#xtbox')));
await pg.selectOption('#xtwho','a');await pg.click('[data-act=xtk][data-k="renew"]');
await pg.click('[data-act=xtedit]');ck('편집 창 + 변수 칩',await pg.evaluate(()=>!!$('#xtxt'))&&/\{잔여\}/.test(await pg.innerText('#dlg')));
await pg.evaluate(()=>{$('#xtxt').value='{이름}님 남은 수업 {잔여}이에요. 완치까지 함께해요!'});await pg.dispatchEvent('#xtxt','input');ck('과장 표현 경고',/과장 광고/.test(await pg.innerText('#xtwarn')));
ans=false;confirms=[];await pg.click('[data-act=xtsave]');ans=true;ck('과장 표현 저장 시 확인',confirms.some(m=>/과장/.test(m))&&!(await pg.evaluate(()=>D.cfg.tplx&&D.cfg.tplx.renew)));
await pg.evaluate(()=>{$('#xtxt').value='{이름}님 남은 수업 {잔여}이에요. 만기는 {만기}까지예요.'});await pg.click('[data-act=xtsave]');
ck('내 문구 저장',await pg.evaluate(()=>/^\{이름\}님/.test(D.cfg.tplx.renew)));
ck('변수 치환 미리보기',/가나다님 남은 수업 \d+회이에요/.test(await pg.innerText('#xtbox')),await pg.innerText('#xtbox'));
ck('다른 화면에도 반영(tplText)',await pg.evaluate(()=>/^가나다님 남은 수업/.test(tplText('renew',memById('a')))));
ck('✎ 표시',/✎/.test(await pg.innerText('#dlg')));
await pg.click('[data-act=xtedit]');await pg.click('[data-act=xtreset]');ck('기본 문구로 되돌리기',await pg.evaluate(()=>!D.cfg.tplx.renew&&/안녕하세요 뉴트럴바디핏/.test(tplText('renew',memById('a')))));
await pg.click('[data-act=xtcopy]');ck('복사하면 사용 기록',await pg.evaluate(()=>D.cfg.tplUse.renew===1));
await pg.click('[data-act=xtcat][data-c="자주 쓰는"]');ck('자주 쓰는 분류',/재등록 안내/.test(await pg.innerText('#dlg')));
ck('글자 수 안내',/글자 수 \d+자/.test(await pg.innerText('#xtinfo')));
await pg.evaluate(()=>{closeDlg();ui.tab='mem';render()});ck('회원 탭에서도 열기',!!(await pg.$('#xmg .xqb[data-act=xtpl]')));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
