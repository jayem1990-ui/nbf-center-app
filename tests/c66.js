// v123: 홈 맨 위 칸 · 매출 흐름 그래프 · 지난달은 같은 날까지 비교 (가짜 자료만)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let fails=0;const errs=[],ck=(n,ok,x)=>{if(!ok){fails++;console.log('FAIL',n,x===undefined?'':JSON.stringify(x).slice(0,400))}};
const c=await b.newContext({viewport:{width:360,height:780},hasTouch:true,isMobile:true,timezoneId:'Asia/Seoul'}),p=await c.newPage();await p.clock.setFixedTime(new Date('2027-03-10T10:00:00+09:00'));p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('file:///home/user/nbf-center-app/index.html');await p.waitForTimeout(200);const ev=(f,a)=>p.evaluate(f,a),tx=async s=>(await p.innerText(s)).replace(/\s+/g,' ');
await ev(()=>{D.cfg.gd=0;D.cfg.goal=4000000;D.cfg.feeCard=0;D.cfg.fixed=0;D.cfg.lastBackup=today();D.members.push({id:'a',name:'가상하나',phone:'',status:'진행중',adj:0});
const P=(d,a,x)=>D.passes.push({id:uid(),mids:['a'],date:d,start:d,end:'',type:'재등록',product:'PT',count:20,unit:0,amount:a,unpaid:0,method:'이체',src:'',...x});
P('2027-01-31',500000);P('2027-02-05',1000000);P('2027-02-20',2000000);P('2027-03-03',800000,{unpaid:100000});P('2027-03-08',400000);D.expenses.push({id:'e',date:'2027-03-01',cat:'월세·관리비',desc:'가상',amount:900000});ui.tab='home';save();render()});
const before=await ev(()=>JSON.stringify(D));let T=await tx('#xhsum');
ck('홈 맨 위 칸',/이번 달 매출자세히 › 1,200,000원|이번 달 매출 자세히 › 1,200,000원/.test(T)&&/목표의 30%/.test(T)&&/비용 900,000원/.test(T)&&/순이익\(추정\) 300,000원/.test(T)&&/지난달 이맘때보다 200,000원 많아요/.test(T),T);
ck('월말 예상·하루',/월말 약 372만원 \(목표의 93%\)/.test(T)&&/하루 14만원씩/.test(T),T);
const all=await tx('#view');ck('같은 숫자 되풀이 없음',(all.match(/1,200,000원/g)||[]).length===1&&!/비용 900,000원/.test(await tx('#xcash'))&&/실입금 1,100,000원/.test(await tx('#xcash')),all.slice(0,500));
ck('빈자리 없음',await ev(()=>document.querySelectorAll('.kpis .kpi').length===2));ck('홈 안 넘침',await ev(()=>document.documentElement.scrollWidth<=innerWidth));
await p.click('#xhsum .m');ck('누르면 매출 요약',await ev(()=>ui.tab==='rev'&&ui.rv==='sum'));
const tp=()=>tx('#xflow .tp');ck('흐름: 오늘까지',/^10일까지 1,200,000원 지난달 이맘때보다 200,000원 많아요/.test(await tp()),await tp());
ck('지난달 대비는 같은 날까지',/지난달 대비 \(10일까지\) \+20% 지난달 10일까지 1,000,000원 · 한 달 전체 3,000,000원/.test(await tx('#view')),(await tx('#view')).match(/지난달 대비.{0,90}/));
ck('손익분기·객단가는 더 보기 안',await ev(()=>{const d=$('#xrvm');return !d.open&&/손익분기/.test(d.textContent)&&/객단가/.test(d.textContent)}));
// 손가락으로 쓸기
await p.locator('#xflow').scrollIntoViewIfNeeded();const B=await p.locator('#xflow .ht').boundingBox(),X=d=>B.x+(6+328*(d-1)/30)/340*B.width,y=B.y+60,h0=await ev(()=>document.documentElement.scrollHeight);
const cdp=await c.newCDPSession(p),t=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});await t('touchStart',X(10));for(let d=9.5;d>=5;d-=.5)await t('touchMove',X(d));await t('touchEnd');
ck('쓸면 날짜가 바뀜',/^5일까지 800,000원 지난달 이맘때보다 200,000원 적어요/.test(await tp()),await tp());ck('출렁이지 않음',await ev(()=>document.documentElement.scrollHeight)===h0);
await p.touchscreen.tap(X(28),y);ck('아직 안 온 날은 오늘로',/^10일까지/.test(await tp()),await tp());
// 달 고르기
await p.fill('#xmoj','2027-02');ck('제목에서 달 고르기',await ev(()=>ui.mon==='2027-02'&&!!$('.xml #xmoj')));ck('지난달은 한 달 전체·앞달 이름',/^28일까지 3,000,000원 1월 이맘때보다 3,000,000원 많아요/.test(await tp()),await tp());ck('지난달은 전체 비교',/지난달 대비 \+500%/.test(await tx('#view')));
await p.fill('#xmoj','2027-01');ck('31일까지',/^31일까지 500,000원/.test(await tp()),await tp());
for(const k of ['pay','exp','ana']){await ev(k=>{ui.rv=k;render()},k);ck(k+' 에도 달 고르기 하나',await ev(()=>document.querySelectorAll('#xmoj').length===1&&!!$('.xml #xmoj')&&!$('#xflow')))}
await ev(()=>{ui.mon='2027-05';ui.rv='sum';render()});ck('앞으로 올 달은 그래프 없음',!await p.$('#xflow'));
await p.clock.setFixedTime(new Date('2027-03-01T10:00:00+09:00'));await ev(()=>{D.passes=D.passes.filter(x=>x.date<'2027-03');D.cfg.goal=0;ui.mon='';ui.tab='home';render()});T=await tx('#xhsum');ck('1일·목표 없음',!/NaN|Infinity|undefined|이 속도면|목표/.test(T)&&/매출/.test(T),T);
await ev(()=>{D.passes=[];D.expenses=[];render();ui.tab='rev';ui.rv='sum';render()});ck('빈 자료',!/NaN|Infinity|undefined/.test(await tx('#view'))&&!await p.$('#xflow'));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})().catch(e=>{console.log('CRASH',e.message);process.exit(1)});
