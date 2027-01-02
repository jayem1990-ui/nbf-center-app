// v122: 결제·비용 목록 휴대폰 폭 · 그래프 조작 (가짜 자료만)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let fails=0;const errs=[],ck=(n,ok,x)=>{if(!ok){fails++;console.log('FAIL',n,x===undefined?'':JSON.stringify(x).slice(0,400))}};
const c=await b.newContext({viewport:{width:360,height:780},hasTouch:true,isMobile:true,timezoneId:'Asia/Seoul'}),p=await c.newPage();await p.clock.setFixedTime(new Date('2027-01-03T10:00:00+09:00'));p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('file:///home/user/nbf-center-app/index.html');await p.waitForTimeout(200);const ev=(f,a)=>p.evaluate(f,a);
await ev(()=>{D.cfg.gd=0;D.cfg.goal=5000000;D.members.push({id:'a',name:'가상하나',phone:'',status:'진행중',adj:0},{id:'b',name:'가상둘',phone:'',status:'진행중',adj:0});
const P=(d,a,x)=>D.passes.push({id:uid(),mids:['a'],date:d,start:d,end:'',type:'재등록',product:'PT',count:20,unit:0,amount:a,unpaid:0,method:'카드',src:'',...x});
P('2025-11-05',8000000);P('2025-12-05',10000000);P('2026-10-05',12000000);P('2026-11-05',13000000);P('2026-12-05',12500000,{id:'big',mids:['a','b'],unpaid:200000});P('2026-12-09',500000);
D.expenses.push({id:'e1',date:'2026-12-01',cat:'광고·마케팅',desc:'가상 광고 이름이 꽤 긴 경우',amount:12000000},{id:'e2',date:'2026-12-02',cat:'소모품',desc:'',amount:5000});
ui.tab='rev';ui.mon='2026-12';ui.rv='pay';save();render()});
const fit=s=>ev(s=>[...document.querySelectorAll(s)].every(t=>{const o=(t.closest('.scroll')||t.parentElement).getBoundingClientRect();return [...t.querySelectorAll('td')].filter(x=>x.offsetWidth).every(x=>{const r=x.getBoundingClientRect();return r.right<=o.right+1&&r.left>=o.left-1&&x.scrollWidth<=x.clientWidth+1})}),s);
ck('결제 금액이 안 잘림',await p.$('#view .xlp')&&await fit('#view .xlp'));const row=(await p.innerText('#view .xlr:has([data-id=big])')).replace(/\s+/g,' ');
ck('금액·미수 보임',/12,500,000원/.test(row)&&/200,000원/.test(row),row);
const before=await ev(()=>JSON.stringify(D));await p.locator('#view .xlr:has(button[data-id=big]) td.n').first().click();ck('줄 누르면 수정',await ev(()=>$('#dlg').open&&/12500000|12,500,000/.test($('#dlg').innerHTML)));await ev(()=>closeDlg());
await p.locator('#view .xlr:has(button[data-id=big]) [data-act=member]').click();ck('이름은 회원 창',await ev(()=>$('#dlg').open&&!$('#dlg [name=amount]')));await ev(()=>closeDlg());
await p.selectOption('#xps','amt');ck('금액순이면 날짜 보임',await ev(()=>getComputedStyle($('#view .xlr td')).display!=='none'));ck('금액순도 안 잘림',await fit('#view .xlp'));await p.selectOption('#xps','new');
await ev(()=>{ui.rv='exp';render()});ck('비용 안 잘림',await p.$('#view .xle')&&await fit('#view .xle'));await p.locator('#view .xlr:has([data-id=e1]) td').nth(2).click();ck('비용 줄 누르면 수정',await ev(()=>$('#dlg').open&&/가상 광고/.test($('#dlg').innerHTML)));await ev(()=>closeDlg());
await ev(()=>{ui.rv='ana';render()});const tip=()=>p.innerText('#xdb .xdc:nth-child(1) .tip');
ck('월초엔 기록 있는 마지막 달',/26년 12월 매출 13,000,000원 · 목표의 260%/.test(await tip()),await tip());
ck('막대 숫자',/1200/.test(await p.textContent('#xdb .xdc:nth-child(1) svg'))&&/1300/.test(await p.textContent('#xdb .xdc:nth-child(1) svg')));
await p.click('[data-act=xdbp]');ck('작년 비교',/작년 10,000,000원 \(▲30%\)/.test(await tip()),await tip());ck('고른 달 유지·눌림 표시',await p.getAttribute('.xcp','aria-pressed')==='true');
// 손가락으로 쓸기
const H=i=>p.locator(`#xdb .xdc:nth-child(1) .hit[data-i="${i}"]`);await H(8).scrollIntoViewIfNeeded();const A=await H(11).boundingBox(),B=await H(8).boundingBox(),y=A.y+40,h0=await ev(()=>document.documentElement.scrollHeight);
const cdp=await c.newCDPSession(p),t=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});await t('touchStart',A.x+8);for(let x=A.x;x>B.x+6;x-=6)await t('touchMove',x);await t('touchMove',B.x+10);await t('touchEnd');
ck('쓸면 달이 바뀜',/26년 10월 매출 12,000,000원/.test(await tip()),await tip());ck('쓸 때 출렁이지 않음',await ev(()=>document.documentElement.scrollHeight)===h0);
await p.click('#xdb .xdc:nth-child(1) .xgo');ck('그 달 결제로',await ev(()=>ui.rv==='pay'&&ui.mon==='2026-10'));
await ev(()=>{ui.rv='ana';render()});for(const k of ['월별 신규','결제수단','재등록 비중','']){await p.click(`#xdb .xdj [data-k="${k}"]`);await p.waitForTimeout(700);const r=await ev(k=>{const j=$('#xdb .xdj').getBoundingClientRect(),d=(k?$$('#xdb .xdc').find(c=>c.querySelector('h4').textContent.startsWith(k)):$('#xdb .xdn')).getBoundingClientRect();return {j:j.top,jb:j.bottom,d:d.top,end:innerHeight+scrollY>=document.documentElement.scrollHeight-2}},k);ck('바로 가기 '+(k||'표'),r.j>=-1&&r.j<4&&r.d>=r.jb-1&&(r.d<r.jb+40||r.end),r)}
ck('표 펼침',await ev(()=>$('#xdb .xdn').open));ck('기록 안 바뀜',await ev(()=>JSON.stringify(D))===before);ck('안 넘침',await ev(()=>document.documentElement.scrollWidth<=innerWidth));
await p.setViewportSize({width:1000,height:800});await ev(()=>{ui.mon='2026-12';ui.rv='pay';render()});ck('넓은 화면은 표 그대로',await ev(()=>getComputedStyle($('#view .xlr')).display==='table-row'&&getComputedStyle($('#view .xlp')).display==='table'));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})().catch(e=>{console.log('CRASH',e.message);process.exit(1)});
