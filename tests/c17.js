const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];let fails=0,confirms=[],ans=true
pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('dialog',d=>{confirms.push(d.message());ans?d.accept():d.dismiss()});
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const t=today(),mo=t.slice(0,7),pm=xAddM(mo+'-01',-1);D=defaults();D.members=[];D.passes=[];D.lessons=[];
 D.expenses=[{id:'e1',date:pm+'-05',cat:'월세·관리비',desc:'월세',amount:1000000},{id:'e2',date:pm+'-10',cat:'통신·렌탈',desc:'인터넷',amount:33000},{id:'e3',date:pm+'-12',cat:'광고·마케팅',desc:'당근 광고',amount:30000},{id:'e4',date:pm+'-20',cat:'소모품',desc:'휴지',amount:20000},{id:'e5',date:pm+'-22',cat:'소모품',desc:'휴지',amount:22000},{id:'e6',date:pm+'-23',cat:'소모품',desc:'휴지',amount:21000}];
 ui.tab='rev';ui.rv='exp';ui.mon=mo;render()});
let T=await pg.innerText('#view');ck('지난달 고정비 버튼(2건)',await pg.getAttribute('#view [data-act=xexload]','aria-label')==='지난달 고정비 2',T.match(/지난달 고정비 \(\d\)/));
ans=false;await pg.click('[data-act=xexload]');ans=true;ck('취소하면 불러오지 않음',await pg.evaluate(()=>D.expenses.length)===6);
await pg.click('[data-act=xexload]');ck('불러오기 → 8건',await pg.evaluate(()=>D.expenses.length)===8);
ck('불러온 뒤 버튼 사라짐',!/지난달 고정비/.test(await pg.innerText('#view')));
ck('목록 합계 줄',/합계 1,033,000원/.test(await pg.innerText('#view')));
await pg.click('[data-act=expAdd]');T=await pg.innerText('#dlg');ck('자주 쓰는 비용 칩',/휴지/.test(T)&&/월세/.test(T));
await pg.click('[data-act=xexf][data-i="0"]');const v0=await pg.evaluate(()=>({d:$('#f').elements.desc.value,a:$('#f').elements.amount.value,c:$('#f').elements.cat.value}));ck('칩이 분류·내용·금액 채움',v0.d&&+v0.a>0&&v0.c,v0);
await pg.evaluate(()=>{$('#f').elements.amount.value='';$('#f').elements.desc.value=''});await pg.click('[data-act=xexa][data-v="100000"]');await pg.click('[data-act=xexa][data-v="50000"]');
ck('금액 칩 합산 + 미리보기',await pg.evaluate(()=>$('#f').elements.amount.value==='150000')&&/150,000원/.test(await pg.innerText('#xamtpv')));
await pg.click('[data-act=xexd][data-v="-1"]');ck('어제 칩',await pg.evaluate(()=>$('#f').elements.date.value===addD(today(),-1)));
await pg.evaluate(()=>{const f=$('#f');f.elements.cat.value='기타';f.elements.desc.value='블로그 체험단 광고';f.elements.desc.dispatchEvent(new Event('input'))});ck('분류 자동 추천(광고·마케팅)',await pg.evaluate(()=>$('#f').elements.cat.value==='광고·마케팅'));
const n0=await pg.evaluate(()=>D.expenses.length);await pg.click('[data-act=xexcont]');
ck('저장 후 계속: 저장되고 새 창 열림(날짜 유지)',await pg.evaluate(n=>D.expenses.length===n+1&&!!$('#f')&&$('#f').elements.desc.value==='',n0));
ck('토스트 합계',/저장했어요/.test(await pg.evaluate(()=>document.body.innerText)));
// 중복 경고
confirms=[];ans=false;await pg.evaluate(()=>{const f=$('#f');f.elements.cat.value='광고·마케팅';f.elements.desc.value='블로그 체험단 광고';f.elements.amount.value=150000;f.elements.date.value=addD(today(),-1)});await pg.click('[data-act=saveExp]');ans=true;
ck('중복 경고 → 취소하면 저장 안 함',confirms.some(m=>/이미 있어요/.test(m))&&await pg.evaluate(n=>D.expenses.length===n+1,n0));
// 큰 금액 경고
confirms=[];ans=false;await pg.evaluate(()=>{const f=$('#f');f.elements.cat.value='소모품';f.elements.desc.value='휴지';f.elements.amount.value=2100000;f.elements.date.value=today()});await pg.click('[data-act=saveExp]');ans=true;
ck('큰 금액 경고(0 하나 더)',confirms.some(m=>/0이 하나 더/.test(m))&&await pg.evaluate(n=>D.expenses.length===n+1,n0),confirms);
await pg.evaluate(()=>closeDlg());
// 다음 달 복사
await pg.evaluate(()=>expDlg('e1'));ck('수정 창에 다음 달 복사',/다음 달 복사/.test(await pg.innerText('#dlg')));
const n1=await pg.evaluate(()=>D.expenses.length);await pg.click('[data-act=xexcopy]');
ck('다음 달 같은 날로 복사',await pg.evaluate(n=>D.expenses.length===n+1&&D.expenses.some(e=>e.desc==='월세'&&e.date.slice(0,7)===xAddM(today().slice(0,7)+'-01',0).slice(0,7)&&e.id!=='e1'&&e.date.slice(5,7)===today().slice(5,7)),n1));
ck('월 말일 보정',await pg.evaluate(()=>xAddM('2026-01-31',1)==='2026-02-28'&&xAddM('2026-12-15',1)==='2027-01-15'&&xAddM('2026-03-01',-1)==='2026-02-01'));
// 기존 흐름: 일반 저장·수정·삭제
await pg.evaluate(()=>expDlg());await pg.evaluate(()=>{const f=$('#f');f.elements.desc.value='테스트 수건';f.elements.desc.dispatchEvent(new Event('input'));f.elements.amount.value=15000});await pg.click('[data-act=saveExp]');
ck('일반 저장',await pg.evaluate(()=>D.expenses.some(e=>e.desc==='테스트 수건'&&e.cat==='소모품')));
await pg.evaluate(()=>{expDlg(D.expenses.find(e=>e.desc==='테스트 수건').id)});await pg.click('[data-act=delExp]');ck('삭제',!(await pg.evaluate(()=>D.expenses.some(e=>e.desc==='테스트 수건'))));
// 마감 월 보호 유지
await pg.evaluate(()=>{D.cfg.closed={[today().slice(0,7)]:today()};closeDlg();expDlg()});confirms=[];ans=false;await pg.evaluate(()=>{const f=$('#f');f.elements.desc.value='마감후';f.elements.amount.value=1000});await pg.click('[data-act=saveExp]');ans=true;
ck('마감 월 확인 유지',confirms.some(m=>/마감/.test(m)));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
