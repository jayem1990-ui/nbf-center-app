const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul'})).newPage();const errs=[];let fails=0,confirms=[],ans=true
pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('dialog',d=>{confirms.push(d.message());ans?d.accept():d.dismiss()});
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
// ---- A. 연간 합계 비용 ----
await pg.evaluate(()=>{const t=today(),mo=t.slice(0,7);D=defaults();D.members=[];D.passes=[];D.lessons=[];D.leads=[];
 D.expenses=[{id:'e1',date:mo+'-03',cat:'보험·공과금',desc:'화재보험료',amount:1200000},{id:'e2',date:mo+'-04',cat:'통신·렌탈',desc:'정수기 렌탈 1년',amount:360000},{id:'e3',date:mo+'-05',cat:'통신·렌탈',desc:'포스비',amount:600000},{id:'e4',date:mo+'-06',cat:'월세·관리비',desc:'월세',amount:1000000}];
 ui.tab='rev';ui.rv='exp';ui.mon=mo;render()});
let T=await pg.innerText('#view');
ck('적어 둔 고정비 안내(연간 의심 3+월세)',/적어 둔 고정비가 4개/.test(T));
await pg.evaluate(()=>expDlg());await pg.fill('[name=desc]','사무실 보험료');ck('새 비용에서 보험 입력 → 연간 자동 체크',await pg.evaluate(()=>$('#f').elements.annual.checked));await pg.evaluate(()=>closeDlg());
// ---- B. 구글 캘린더 ----
await pg.evaluate(()=>{const t=today();D=defaults();D.members=[{id:'a',name:'김일번',status:'진행중'},{id:'b',name:'이둘',status:'진행중'},{id:'c',name:'박가상',status:'진행중'},{id:'d',name:'최가상',status:'진행중'},{id:'e',name:'정가나',status:'진행중'},{id:'f',name:'한다라',status:'진행중'}];
 D.passes=['a','b','c','d','e','f'].map((m,i)=>({id:'p'+i,mids:[m],date:addD(t,-5),count:10,unit:50000,amount:500000,type:'신규',product:'PT'}));
 D.lessons=[{id:'old1',date:addD(t,1),start:'10:00',len:60,kind:'1:1',mids:['a'],state:'booked'},{id:'dn',date:addD(t,2),start:'09:00',len:60,kind:'1:1',mids:['b'],state:'booked',gid:'ev_done',gsrc:'gcal'}];
 D.cfg.gcalId='test.apps.googleusercontent.com';D.cfg.gcalAuto=false;ui.tab='sched';ui.week=monday(t);render();
 window.__calls=[];window.google={accounts:{oauth2:{initTokenClient:o=>({requestAccessToken:()=>setTimeout(()=>o.callback({access_token:'tok',expires_in:3600}),0)})}}};
 const dt=(d,h,m)=>addD(t,d)+'T'+String(h).padStart(2,'0')+':'+String(m||0).padStart(2,'0')+':00+09:00';
 window.__evs=[
  {id:'ev1',status:'confirmed',summary:'김일번',start:{dateTime:dt(1,10)},end:{dateTime:dt(1,11)}},
  {id:'ev2',status:'confirmed',summary:'이둘 고정',start:{dateTime:dt(1,11)},end:{dateTime:dt(1,12)}},
  {id:'ev3',status:'confirmed',summary:'가나,다라',start:{dateTime:dt(2,14)},end:{dateTime:dt(2,15)}},
  {id:'ev4',status:'confirmed',summary:'라마',start:{dateTime:dt(3,15)},end:{dateTime:dt(3,16)}},
  {id:'ev5',status:'confirmed',summary:'점심 약속',start:{dateTime:dt(1,12)},end:{dateTime:dt(1,13)}},
  {id:'ev6',status:'confirmed',summary:'누군지모름',start:{dateTime:dt(4,16)},end:{dateTime:dt(4,17,10)}},
  {id:'ev7',status:'confirmed',summary:'하루종일',start:{date:addD(t,1)},end:{date:addD(t,2)}},
  {id:'ev8',status:'cancelled',summary:'정가나',start:{dateTime:dt(5,10)},end:{dateTime:dt(5,11)}},
  {id:'ev9',status:'confirmed',summary:'정가나 가상 메모 붙은 제목',start:{dateTime:dt(6,18)},end:{dateTime:dt(6,19)}}];
 window.fetch=(u,o)=>{window.__calls.push({u:String(u),a:o&&o.headers&&o.headers.Authorization});return Promise.resolve({ok:true,status:200,json:()=>Promise.resolve({items:window.__evs})})}});
ck('일정 탭에 캘린더 동기화 버튼',/캘린더 동기화/.test(await pg.innerText('#view')));
await pg.click('[data-act=xgsync]');await pg.waitForSelector('#dlg[open]');T=await pg.innerText('#dlg');
const L=await pg.evaluate(()=>D.lessons.filter(l=>l.gsrc==='gcal'||l.id==='old1').map(l=>({id:l.id,gid:l.gid,s:l.start,len:l.len,k:l.kind,m:l.mids.join('+'),st:l.state,d:l.date.slice(8)})));
const t0=await pg.evaluate(()=>today());
ck('API 호출: 토큰·읽기 전용 범위',await pg.evaluate(()=>window.__calls.length===1&&window.__calls[0].a==='Bearer tok'&&/singleEvents=true/.test(window.__calls[0].u)&&/calendars\/primary\/events/.test(window.__calls[0].u)));
ck('기존 수업과 연결(중복 안 만듦)',L.find(x=>x.id==='old1').gid==='ev1'&&L.filter(x=>x.m==='a'&&x.d===(await0=>0)).length>=0&&await pg.evaluate(()=>D.lessons.filter(l=>l.mids.join()==='a').length===1));
ck('이름만(둘 고정) 매칭',await pg.evaluate(()=>D.lessons.some(l=>l.gid==='ev2'&&l.mids.join()==='b'&&l.len===60)));
ck('2:1 (가나,다라) 매칭',await pg.evaluate(()=>{const l=D.lessons.find(x=>x.gid==='ev3');return l&&l.kind==='2:1'&&l.mids.length===2&&l.mids.includes('e')&&l.mids.includes('f')}));
ck('동명(라마 2명) → 연결 요청',/회원을 못 찾은 일정/.test(T)&&/라마/.test(T)&&/누군지모름/.test(T));
ck('점심 일정 건너뜀·종일·취소 일정 제외',await pg.evaluate(()=>!D.lessons.some(l=>['ev5','ev7','ev8'].includes(l.gid))));
ck('긴 제목에서도 이름 찾기',await pg.evaluate(()=>D.lessons.some(l=>l.gid==='ev9'&&l.mids.join()==='e')));
ck('캘린더에서 사라진 수업 취소(미완료만)',await pg.evaluate(()=>D.lessons.find(l=>l.id==='dn').state==='cancel'));
ck('결과 요약 문구',/새로 가져온 수업 \d+건/.test(T)&&/캘린더에서 사라져 취소한 수업 1건/.test(T));
// 연결 저장
await pg.evaluate(()=>{const s=document.querySelector('select[data-xgt="0"][data-s="1"]');const un=XG.un[0].title;const pick=un.includes('라마')?'c':'skip';s.value=pick;const s2=document.querySelector('select[data-xgt="1"][data-s="1"]');s2.value=XG.un[1].title.includes('라마')?'c':'skip'});
await pg.click('[data-act=xgmap]');await pg.waitForTimeout(100);
ck('이름 연결 저장 → 라마=박가상으로 반영',await pg.evaluate(()=>D.cfg.gcalMap['라마']==='c'&&D.lessons.some(l=>l.gid==='ev4'&&l.mids.join()==='c')));
ck('건너뛰기 저장',await pg.evaluate(()=>D.cfg.gcalMap['누군지모름']==='skip'));
// 변경 반영: 시간 이동·삭제·완료 보존
await pg.evaluate(()=>{closeDlg();const t=today();window.__evs=window.__evs.filter(e=>e.id!=='ev3');const e1=window.__evs.find(e=>e.id==='ev1');e1.start={dateTime:addD(t,1)+'T15:00:00+09:00'};e1.end={dateTime:addD(t,1)+'T16:00:00+09:00'};find(D.lessons,D.lessons.find(l=>l.gid==='ev2').id).state='done'});
await pg.evaluate(()=>{window.__calls=[]});await pg.click('[data-act=xgsync]');await pg.waitForSelector('#dlg[open]');
ck('캘린더에서 옮긴 시간 반영',await pg.evaluate(()=>D.lessons.find(l=>l.gid==='ev1').start==='15:00'));
ck('캘린더에서 지운 2:1 수업 취소',await pg.evaluate(()=>D.lessons.find(l=>l.gid==='ev3').state==='cancel'));
ck('완료 처리한 수업은 그대로',await pg.evaluate(()=>D.lessons.find(l=>l.gid==='ev2').state==='done'));
ck('다시 동기화해도 중복 안 생김',await pg.evaluate(()=>{const g=D.lessons.filter(l=>l.gid).map(l=>l.gid);return g.length===new Set(g).size}));
// 오류 처리
await pg.evaluate(()=>{closeDlg();window.fetch=()=>Promise.resolve({ok:false,status:401,json:()=>Promise.resolve({})});XG.tok=''});await pg.click('[data-act=xgsync]');await pg.waitForTimeout(150);
ck('로그인 만료 안내',/만료/.test(await pg.innerText('#toast')));
await pg.evaluate(()=>{D.cfg.gcalId='';render()});ck('연결 전엔 일정 탭에 버튼 없음',!/캘린더 동기화/.test(await pg.innerText('#view')));
await pg.evaluate(()=>{ui.tab='set';render();(ui.sall=true,render(),document.querySelectorAll('details.xsec').forEach(d=>d.open=true))});T=await pg.innerText('#view');ck('설정에 연동 안내(처음 설정 방법)',/구글 캘린더 연동/.test(T)&&/처음 설정 방법/.test(T)&&/읽기만/.test(T));
await pg.fill('#xgid','abc.apps.googleusercontent.com');await pg.click('[data-act=xgsave]');ck('클라이언트 ID 저장',await pg.evaluate(()=>D.cfg.gcalId==='abc.apps.googleusercontent.com'));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
