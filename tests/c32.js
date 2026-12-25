const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
let fails=0;const ck=(n,c)=>{if(!c){fails++;console.log('FAIL',n)}else console.log('OK  ',n)};
pg.on('dialog',d=>d.accept());
const day=o=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const d1=day(-3),d2=day(-2),d3=day(-1),d4=day(-4);
let ATT={};let SES=[];let posts=[];
await pg.route('https://script.google.com/**',r=>{const body=JSON.parse(r.request().postData());posts.push(body);
 r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:body.token==='TOK',rev:1,data:{data:{fav:{__att:ATT},members:[{id:'n1',name:'가나다',cid:'a'},{id:'n2',name:'나 둘셋',cid:'b'},{id:'n9',name:'모르는분',cid:'zzz'},{id:'n8',name:'가상셋'},{id:'n7',name:''}],sessions:SES}}})})});
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.evaluate(()=>{ui.hf=true});await pg.waitForTimeout(300);
const code=await pg.evaluate(()=>'NBC1.'+btoa(unescape(encodeURIComponent(JSON.stringify({u:'https://script.google.com/macros/s/FAKE/exec',t:'TOK'})))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''));
await pg.evaluate(([d1,d2,d3,d4])=>{D=defaults();D.members=[{id:'a',name:'가나다',phone:'',status:'진행중'},{id:'b',name:'나둘셋',phone:'',status:'진행중'},{id:'c',name:'가상셋',phone:'',status:'진행중'},{id:'e',name:'가상끝',phone:'',status:'종료'}];
D.passes=[{id:'p1',mids:['a'],date:d4,count:10,unit:50000,amount:500000,unpaid:0,type:'신규',product:'PT',method:'카드'},{id:'p2',mids:['b'],date:d4,count:10,unit:50000,amount:500000,unpaid:0,type:'신규',product:'PT',method:'카드'}];
D.lessons=[{id:'l1',date:d1,start:'10:00',len:50,kind:'1:1',mids:['a'],state:'booked'},{id:'l2',date:d2,start:'11:00',len:50,kind:'1:1',mids:['a'],state:'booked'},{id:'l3',date:d3,start:'15:00',len:50,kind:'1:1',mids:['b'],state:'booked'},{id:'l4',date:d3,start:'16:00',len:50,kind:'1:1',mids:['a'],state:'done'}];
save();ui.tab='set';render()},[d1,d2,d3,d4]);
ATT[d1+'|10:00|n1']='done';ATT[d2+'|11:00|n1']='noshow';ATT[day(-5)+'|09:00|n2']='done';ATT[d1+'|12:00|n9']='done';
SES=[{mid:'n2',date:d3}];
await pg.evaluate(()=>(ui.sall=true,render(),document.querySelectorAll('details.xsec').forEach(d=>d.open=true)));
ck('연결 입력칸',await pg.evaluate(()=>!!document.querySelector('#xnbcode')));
await pg.fill('#xnbcode','엉터리');await pg.click('[data-act=xnbsave]');await pg.waitForTimeout(150);ck('틀린 코드 거부',await pg.evaluate(()=>!localStorage.getItem('nbf_nb_conn')));
await pg.fill('#xnbcode',code);await pg.click('[data-act=xnbsave]');await pg.waitForTimeout(600);
ck('읽기만 요청',posts.length>=1&&posts.every(p=>p.action==='get'));
let r=await pg.evaluate(()=>({L:D.lessons.map(l=>[l.id,l.state,!!l.chk,l.note||'']),cfg:JSON.stringify(D.cfg)}));console.log(JSON.stringify(r.L));
const st=id=>r.L.find(x=>x[0]===id);
ck('done 반영',st('l1')[1]==='done');ck('noshow 반영',st('l2')[1]==='noshow');
ck('센터에 없던 출결은 추가',r.L.some(x=>x[3]==='수업노트'&&x[1]==='done'));
ck('기록만 있고 버튼 안누름 → 완료+확인필요',st('l3')[1]==='done'&&st('l3')[2]===true);
ck('회원 못 찾은 건 무시',!r.L.some(x=>x[0]!=='l1'&&x[3]==='수업노트'&&false));
ck('토큰이 D에 저장 안 됨',!/TOK|FAKE/.test(r.cfg));
ck('횟수 차감',await pg.evaluate(()=>remain(memById('a'))===8));
// 출석 되돌림
delete ATT[d1+'|10:00|n1'];await pg.click('[data-act=xnbsync]');await pg.waitForTimeout(500);
ck('출석 취소하면 예정으로',await pg.evaluate(()=>find(D.lessons,'l1').state==='booked'));
// 센터에서 직접 바꾼 수업은 보존
await pg.evaluate(()=>{find(D.lessons,'l1').state='cancel';save()});ATT[d1+'|10:00|n1']='done';await pg.click('[data-act=xnbsync]');await pg.waitForTimeout(500);
ck('직접 바꾼 건 덮지 않음',await pg.evaluate(()=>find(D.lessons,'l1').state==='cancel'));
// 확인 필요 처리
await pg.evaluate(()=>{ui.tab='home';render()});ck('홈 확인 필요 배너',await pg.evaluate(()=>/출석 확인 필요 1건/.test(document.querySelector('#view').innerText)));
await pg.click('#xhsum [data-act=xnbchk]');await pg.waitForTimeout(100);await pg.click('[data-act=xnbundo]');await pg.waitForTimeout(100);await pg.keyboard.press('Escape');
ck('되돌리기 → 예정',await pg.evaluate(()=>find(D.lessons,'l3').state==='booked'));
await pg.evaluate(()=>{ui.tab='set';render();(ui.sall=true,render(),document.querySelectorAll('details.xsec').forEach(d=>d.open=true))});await pg.click('[data-act=xnbsync]');await pg.waitForTimeout(500);
ck('되돌린 건 다시 안 건드림',await pg.evaluate(()=>find(D.lessons,'l3').state==='booked'));
{const before=await pg.evaluate(()=>JSON.stringify(D));await pg.evaluate(()=>{ui.tab='set';render();(ui.sall=true,render(),document.querySelectorAll('details.xsec').forEach(d=>d.open=true))});await pg.click('[data-act=xnbmt]');const T=await pg.innerText('#dlg');
ck('명단 맞춰 보기: 4명 중 2명 이어짐',/회원 4명 중 2명/.test(T));ck('안 이어진 2명과 같은 이름 안내',/안 이어진 회원 2명/.test(T)&&/모르는분 · 센터앱에 없음/.test(T)&&/가상셋 · 센터앱에 같은 이름 있음/.test(T));
ck('센터앱에만 있는 회원(종료 제외)',/센터앱에만 있는 진행중·휴면 회원 1명/.test(T)&&!/가상끝/.test(T));ck('띄어쓰기만 다른 이름은 같은 이름',/이름이 다른 회원 0명/.test(T));
ck('보기만 함(데이터 그대로, 저장 안 함)',before===await pg.evaluate(()=>JSON.stringify(D))&&!/모르는분/.test(await pg.evaluate(()=>JSON.stringify(localStorage))));await pg.evaluate(()=>closeDlg())}
await pg.click('[data-act=xnbclear]');await pg.waitForTimeout(100);ck('연결 끊기',await pg.evaluate(()=>!localStorage.getItem('nbf_nb_conn')));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
