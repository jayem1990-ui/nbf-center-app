// 구글 캘린더의 2시간 넘는 일정은 물어보고 넣기 (가짜 자료만)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:360,height:780},timezoneId:'Asia/Seoul'})).newPage();const errs=[];let fails=0;pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());pg.setDefaultTimeout(4000);
const ck=(n,ok,x)=>{if(!ok){fails++;console.log('FAIL',n,x===undefined?'':JSON.stringify(x).slice(0,400))}},ev=(f,a)=>pg.evaluate(f,a);
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(200);
await ev(()=>{const t=today();D=defaults();D.members=[{id:'a',name:'김일번',status:'진행중'},{id:'b',name:'이둘번',status:'진행중'}];D.passes=['a','b'].map(m=>({id:'p'+m,mids:[m],date:addD(t,-5),count:10,unit:1,amount:10,type:'신규',product:'PT'}));
 D.lessons=[{id:'L0',date:addD(t,1),start:'10:00',len:840,kind:'1:1',mids:['a'],state:'booked',gid:'g1',gsrc:'gcal'},{id:'L1',date:addD(t,-6),start:'10:00',len:840,kind:'1:1',mids:['a'],state:'done',gid:'g0',gsrc:'gcal'}];
 const dt=(d,h)=>addD(t,d)+'T'+String(h).padStart(2,'0')+':00:00+09:00',E=(id,s,d,h,n)=>({id,status:'confirmed',summary:s,start:{dateTime:dt(d,h)},end:{dateTime:new Date(Date.parse(dt(d,h))+n*6e4).toISOString()}});
 window.EV=[E('g1','김일번 <b>행사',1,10,840),E('g2','김일번 <b>행사',8,10,840),E('g3','이둘번 특강',2,21,180),E('g4','김일번',3,10,60),E('g5','이둘번',3,12,120)];XG.evs=EV;save();const r=xgApply(EV);render();xgShow(r)});
const L=()=>ev(()=>D.lessons.map(l=>l.gid+':'+l.state+':'+l.len).sort().join());
ck('답하기 전: 긴 일정은 안 넣고 있던 것은 그대로',await L()==='g0:done:840,g1:booked:840,g4:booked:60,g5:booked:120',await L());
let t=await pg.innerText('#dlg');ck('두 가지를 물어봄',/2시간 넘는 일정 2종/.test(t)&&/14시간 · 2건/.test(t)&&/3시간 · 1건/.test(t)&&/김일번 <b>행사/.test(t)&&/예정 1건/.test(t),t);ck('안 넘침',await ev(()=>dlg.scrollWidth<=dlg.clientWidth+1));
await pg.click('#dlg [data-act=xglong][data-i="0"][data-v=skip]');ck('수업 아님: 예정은 취소, 지난 완료 기록은 그대로',await L()==='g0:done:840,g1:cancel:840,g4:booked:60,g5:booked:120',await L());ck('횟수는 그대로(지난 완료 1회만)',await ev(()=>remain(memById('a')))===9);
await pg.click('#dlg [data-act=xglong][data-i="0"][data-v=ok]');ck('수업 맞음: 들어옴',/g3:booked:180/.test(await L()),await L());ck('더 안 물어봄',!/2시간 넘는/.test(await pg.innerText('#dlg')));
await ev(()=>{closeDlg();save()});await pg.waitForTimeout(500);await pg.reload();await pg.waitForTimeout(200);ck('새로 열어도 기억',await ev(()=>JSON.stringify(Object.values(D.cfg.gcalLong)))==='["skip","ok"]');
/* 취소한 수업을 구글에서 옮김 */
await ev(()=>{const t=today(),e=(id,d,h)=>({id,status:'confirmed',summary:'김일번',start:{dateTime:addD(t,d)+'T'+h+':00:00+09:00'},end:{dateTime:addD(t,d)+'T'+h+':50:00+09:00'}});D.lessons=[['m1',0,'cancel'],['m2',2,'cancel'],['m3',1,'done']].map(([g,d,state])=>({id:g,gid:g,gsrc:'gcal',date:addD(t,d),start:'10:00',len:50,kind:'1:1',mids:['a'],state,nbs:1}));window.R=xgApply([e('m1',1,'10'),e('m2',2,'10'),e('m3',4,'10')])});
ck('옮긴 것만 새 날짜 예정, 같은 자리 취소와 완료는 그대로',await ev(()=>{const t=today(),g=i=>D.lessons.find(l=>l.id===i);return D.lessons.length===3&&g('m1').state==='booked'&&g('m1').date===addD(t,1)&&!g('m1').nbs&&g('m2').state==='cancel'&&g('m3').state==='done'&&g('m3').date===addD(t,1)&&R.upd===1}),await ev(()=>D.lessons));
for(const [n,w] of [[1,false],[5,true]]){await ev(n=>{D.cfg.gcalId='x';D.cfg.gcalLast=new Date(Date.now()-n*864e5-1e3).toISOString();ui.tab='sched';render()},n);ck('오래되면 알림 '+n,/일 동안 안 했어요/.test(await pg.innerText('#view'))===w)}
console.log('errors',errs.length?errs:'[]','fails',fails);await b.close();process.exit(fails||errs.length?1:0)})().catch(e=>{console.log('CRASH',e.message);process.exit(1)});
