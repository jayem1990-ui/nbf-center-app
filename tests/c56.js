// 한 앱 껍데기(one.html): 아래 메뉴 하나로 두 앱을 오가기. 수업노트는 다른 저장소라 가짜 화면으로 대신함(실제 주소처럼 http로 확인)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));let fails=0;const ck=(n,c,x)=>{if(!c){fails++;console.log('FAIL',n,x===undefined?'':JSON.stringify(x))}};
const http=require('http'),fs=require('fs');const FAKE='<nav id="nav"></nav><p id="scr"></p><script>var tab="cls";function nav(){document.getElementById("nav").innerHTML=[["cls","수업"],["cal","일정"],["mem","회원"],["rt","운동·루틴"],["set","설정"]].map(function(t){return "<button data-t="+t[0]+" class="+(tab===t[0]?"on":"off")+"><i>x</i>"+t[1]+"</button>"}).join("");document.getElementById("scr").textContent=tab}document.addEventListener("click",function(e){var b=e.target.closest("#nav button");if(b){tab=b.dataset.t;nav()}});nav();window.got=[];addEventListener("message",function(e){got.push(e.data)});window.say=function(m){parent.postMessage(m,location.origin)}</script>';
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0].split('#')[0];if(u.startsWith('/nbf-class/')){r.setHeader('content-type','text/html; charset=utf-8');return r.end(FAKE)}
 const f='/home/user/nbf-center-app'+u.replace('/nbf-center-app','');fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',/\.html$/.test(f)?'text/html; charset=utf-8':/\.js$/.test(f)?'text/javascript':'application/octet-stream');r.end(d)})}).listen(0);
const P=srv.address().port;let NBM=null;await ctx.route('https://script.google.com/**',r=>r.fulfill({status:200,contentType:'application/json',body:NBM?JSON.stringify({ok:true,rev:1,data:{data:{fav:{},members:NBM,sessions:[]}}}):'{"ok":false}'}));
await pg.goto(`http://localhost:${P}/nbf-center-app/one.html`);await pg.waitForTimeout(900);
const C=()=>pg.frames().find(f=>/index\.html/.test(f.url())),N=()=>pg.frames().find(f=>/nbf-class/.test(f.url()));
const on=()=>pg.evaluate(()=>(document.querySelector('#bar [aria-pressed=true]')||{dataset:{}}).dataset.k),shown=()=>pg.evaluate(()=>[...document.querySelectorAll('iframe')].filter(f=>!f.hidden).map(f=>f.id).join());
const tap=async k=>{await pg.click('#bar [data-k='+k+']');await pg.waitForTimeout(700)};
ck('처음은 수업, 매출 쪽은 아직 안 불러옴',await on()==='cls'&&await shown()==='f_cls'&&!(await pg.getAttribute('#f_ctr','src')));
ck('아래 메뉴 6칸(수업·일정·회원·매출·상담·더보기)',(await pg.$$eval('#bar button',a=>a.map(x=>x.textContent).join())).replace(/[^가-힣,]/g,'')==='수업,일정,회원,매출,상담,더보기',await pg.$$eval('#bar button',a=>a.map(x=>x.textContent)));
await tap('mem');ck('회원 → 수업노트 회원 화면',await on()==='mem'&&await N().evaluate(()=>tab)==='mem');
ck('수업노트의 원래 아래 메뉴는 가려짐',await N().evaluate(()=>getComputedStyle(document.getElementById('nav')).display)==='none');
await tap('rev');await pg.waitForTimeout(600);ck('매출 → 센터앱 홈(오늘)과 위 3칸',await on()==='rev'&&await shown()==='f_ctr'&&await pg.evaluate(()=>document.body.classList.contains('sub')&&document.querySelector('#sub [aria-pressed=true]').dataset.s==='home'));
ck('센터앱의 원래 아래 메뉴는 가려짐',await C().evaluate(()=>getComputedStyle(document.getElementById('nav')).display)==='none');
await pg.click('#sub [data-s=rev]');await pg.waitForTimeout(600);ck('위 칸 「매출」 → 매출 화면',await C().evaluate(()=>ui.tab)==='rev'&&await on()==='rev');
await pg.click('#sub [data-s=mem]');await pg.waitForTimeout(600);ck('위 칸 「결제 장부」 → 센터앱 회원',await C().evaluate(()=>ui.tab)==='mem'&&await on()==='rev');
await tap('lead');ck('상담 → 센터앱 상담, 위 3칸 사라짐',await C().evaluate(()=>ui.tab)==='lead'&&await on()==='lead'&&await pg.evaluate(()=>!document.body.classList.contains('sub')));
await C().evaluate(()=>{ui.tab='rev';render()});await pg.waitForTimeout(700);ck('앱 안에서 화면이 바뀌면 아래 메뉴 표시도 따라감',await on()==='rev');
await pg.click('#bar [data-k=more]');const M=await pg.innerText('#more');ck('더보기: 운동·루틴, 설정 하나',/운동·루틴/.test(M)&&/설정/.test(M)&&!/\(매출\)|\(수업\)/.test(M)&&await pg.$$eval('#more button',a=>a.length)===2,M);
await pg.click('#more [data-a=cls][data-t=set]');await pg.waitForTimeout(600);ck('설정 → 수업노트 설정 한 곳',await N().evaluate(()=>tab)==='set'&&await shown()==='f_cls'&&await on()==='more'&&await pg.evaluate(()=>window.NBF_SET===1&&!document.querySelector('#more').classList.contains('on')));
await N().evaluate(()=>say({nbf:1,go:'ctr',act:'set:goal'}));await pg.waitForTimeout(700);ck('수업노트 설정의 매출 칸 → 센터앱 그 설정 칸',await shown()==='f_ctr'&&await on()==='more'&&await C().evaluate(()=>ui.tab==='set'&&document.querySelector('#view details.xsec.cur').dataset.t==='운영 설정'&&!!document.querySelector('#xbackset')&&!document.querySelector('#xsg').offsetParent&&!document.querySelector('#xsall').offsetParent&&[...document.querySelectorAll('#view details.xsec')].filter(d=>d.offsetParent).length===1));
await N().evaluate(()=>say({nbf:1,go:'ctr',act:'set:txt'}));await pg.waitForTimeout(500);ck('set:txt → 문자 문구 창',await C().evaluate(()=>dlg.open));await C().evaluate(()=>closeDlg());
await N().evaluate(()=>{tab='cls';nav();got.length=0});await C().evaluate(()=>document.querySelector('#xbackset button').click());await pg.waitForTimeout(600);
ck('‹ 설정으로 → 수업 쪽으로 넘기고 tab:set 전달(회원 탭으로 안 돌림)',await shown()==='f_cls'&&await N().evaluate(()=>tab==='cls'&&got.length===1&&got[0].act==='tab:set'));
await pg.click('#bar [data-k=more]');await pg.waitForTimeout(100);
await pg.click('#more [data-a=cls][data-t=rt]');await pg.waitForTimeout(600);ck('운동·루틴',await N().evaluate(()=>tab)==='rt'&&await shown()==='f_cls'&&await on()==='more');
// 서로 넘어가기
await C().evaluate(()=>{D=defaults();D.members=[{id:'a',name:'가상하나',phone:'',status:'진행중',nbid:'n1'}];save();localStorage.setItem('nbf_nb_conn',JSON.stringify({u:'https://script.google.com/macros/s/FAKE/exec',t:'TOK'}));render()});
await N().evaluate(()=>say({nbf:1,go:'ctr',act:'pay',nbid:'n1',name:'실리면안됨'}));await pg.waitForTimeout(700);
ck('수업노트에서 결제 → 매출 쪽에서 그 회원 결제 창',await shown()==='f_ctr'&&await C().evaluate(()=>dlg.open&&/가상하나/.test(dlg.textContent)&&/결제/.test(dlg.querySelector('h2').textContent)));
await C().evaluate(()=>{closeDlg();ui.tab='mem';render();memberDlg('a')});ck('잠금 안내에 수업노트로 가는 버튼',await C().evaluate(()=>!!document.querySelector('#xnbl [data-act=xgocls]')));
await C().evaluate(()=>document.querySelector('#xnbl [data-act=xgocls]').click());await pg.waitForTimeout(700);
ck('수업 쪽 회원으로 넘어가고 id만 전달',await shown()==='f_cls'&&await on()==='mem'&&await N().evaluate(()=>{const m=got[got.length-1];return !!m&&m.act==='member'&&m.cid==='a'&&m.nbid==='n1'&&Object.keys(m).sort().join()==='act,cid,go,nbf,nbid'}));
await pg.evaluate(()=>window.postMessage({nbf:1,go:'ctr',act:'pay'},location.origin));await pg.waitForTimeout(300);ck('두 앱이 아닌 곳에서 온 메시지는 무시',await shown()==='f_cls');
// 방금 수업노트에서 등록한 회원의 결제: 먼저 가져온 뒤 바로 결제 창
NBM=[{id:'n1',name:'가상하나',cid:'a'},{id:'n77',name:'가상방금',phone:'010-0000-7700'}];await N().evaluate(()=>say({nbf:1,go:'ctr',act:'pay',nbid:'n77'}));await pg.waitForTimeout(1200);
ck('새 회원 결제 → 가져와서 회원을 만들고 결제 창',await shown()==='f_ctr'&&await C().evaluate(()=>{const m=D.members.find(x=>x.nbid==='n77');return !!m&&m.name==='가상방금'&&m.phone==='010-0000-7700'&&dlg.open&&/결제/.test(dlg.querySelector('h2').textContent)&&D.members.filter(x=>x.name==='가상방금').length===1}));
await C().evaluate(()=>closeDlg());NBM=null;
await C().evaluate(()=>{ui.tab='mem';render()});await N().evaluate(()=>{got.length=0});await C().evaluate(()=>document.querySelector('#xnbr [data-act=xnewmem]').click());await pg.waitForTimeout(400);
ck('＋ 새 회원은 회원 탭에서 → 수업노트로 newmem',await shown()==='f_cls'&&await N().evaluate(()=>got.some(m=>m.act==='newmem'&&Object.keys(m).every(k=>['nbf','go','act','cid','nbid'].includes(k)))));
// 회원 화면의 결제로 넘어온 뒤: 메뉴 불은 매출, 닫으면 그 회원 화면으로
await tap('lead');await N().evaluate(()=>{got.length=0;say({nbf:1,go:'ctr',act:'pay',cid:'a',nbid:'n1'})});await pg.waitForTimeout(900);
ck('결제로 넘어오면 아래 메뉴 불이 매출, 제목은 결제 장부, 바깥 카드 없음',await on()==='rev'&&await C().evaluate(()=>dlg.open&&document.querySelector('#ptitle').textContent==='결제 장부'&&getComputedStyle(document.querySelector('#view')).boxShadow==='none'&&!document.querySelector('#note').offsetParent),await on());
await C().evaluate(()=>closeDlg());await pg.waitForTimeout(900);
ck('결제 창을 닫으면 그 회원 화면으로(ids 만)',await shown()==='f_cls'&&await N().evaluate(()=>got.some(m=>m.act==='member'&&m.cid==='a'&&m.nbid==='n1'))&&await C().evaluate(()=>!!localStorage.getItem('nbf_ctr_sum')));
// 상담 → 등록: 수업노트 회원 등록을 거쳐, 결제가 저장되면 문의가 등록 완료
await C().evaluate(()=>{D.leads.push({id:'L8',name:'가상 문의',phone:'010-0000-8800',status:'상담 중',src:'네이버',date:today()},{id:'L9',name:'가상하나',phone:'',status:'상담 중',date:today()});save()});
await N().evaluate(()=>{got.length=0});await C().evaluate(()=>ACT.leadMem({dataset:{id:'L8'}}));await pg.waitForTimeout(400);
ck('등록·결제 → 수업노트 새 회원 화면으로(이름·연락처는 껍데기 변수로만)',await shown()==='f_cls'&&await pg.evaluate(()=>window.NBF_NEW&&window.NBF_NEW.name==='가상 문의'&&window.NBF_NEW.phone==='010-0000-8800')&&await N().evaluate(()=>got.some(m=>m.act==='newmem'&&!/가상|010/.test(JSON.stringify(m))))&&await C().evaluate(()=>!D.members.some(m=>/문의/.test(m.name))&&D.leads.find(l=>l.id==='L8').status==='상담 중'&&!/가상|010/.test(localStorage.getItem('nbf_lead_wait'))));
NBM=[{id:'n1',name:'가상하나',cid:'a'},{id:'n77',name:'가상방금',phone:'010-0000-7700'},{id:'n88',name:'가상문의',phone:'010-0000-8800'}];await N().evaluate(()=>say({nbf:1,go:'ctr',act:'pay',nbid:'n88'}));await pg.waitForTimeout(1500);
await C().evaluate(()=>{const E=$('#f').elements;E.count.value=10;E.amount.value=500000});await C().click('[data-act=savePay]');await pg.waitForTimeout(400);
ck('결제 저장 → 문의가 등록 완료, 유입경로가 회원에 붙음',await C().evaluate(()=>{const m=D.members.find(x=>x.nbid==='n88');return !!m&&D.passes.some(p=>p.mids[0]===m.id)&&D.leads.find(l=>l.id==='L8').status==='등록 완료'&&m.source==='네이버'&&localStorage.getItem('nbf_lead_wait')==='[]'}),await C().evaluate(()=>JSON.stringify([D.leads.map(l=>l.status),localStorage.getItem('nbf_lead_wait'),document.querySelector('#err')&&document.querySelector('#err').textContent])));
ck('저장 뒤 이어지는 창이 떠 있는 동안은 매출에 머묾',await shown()==='f_ctr'&&await C().evaluate(()=>dlg.open&&!/^결제/.test(dlg.querySelector('h2').textContent.trim())),await C().evaluate(()=>dlg.open&&dlg.querySelector('h2').textContent));
await N().evaluate(()=>{got.length=0});await C().evaluate(()=>closeDlg());await pg.waitForTimeout(900);
ck('그 창까지 닫으면 그 회원 화면으로',await shown()==='f_cls'&&await N().evaluate(()=>got.some(m=>m.act==='member'&&m.nbid==='n88')));
ck('이미 있는 회원의 문의는 예전처럼 센터앱에서 바로',await C().evaluate(()=>{closeDlg();ACT.leadMem({dataset:{id:'L9'}});const ok=dlg.open;closeDlg();return ok}));
NBM=null;
await N().evaluate(()=>say({nbf:1,go:'ctr',act:'set:help'}));await pg.waitForTimeout(400);
ck('set:help → 바뀐 내용·사용법 창',await shown()==='f_ctr'&&await C().evaluate(()=>{const h=document.querySelector('#dlg #xhelp');const ok=dlg.open&&!!h&&/새 회원이 왔을 때/.test(h.textContent)&&/최근 바뀐 내용/.test(h.textContent);closeDlg();return ok}));
{const J=JSON.parse(require('fs').readFileSync('/home/user/nbf-center-app/news.json','utf8')),src=require('fs').readFileSync('/home/user/nbf-center-app/index.html','utf8');
ck('news.json 형식·길이, 앱 기본 문구와 같음, 실제 이름·전화·금액 없음',J.v===1&&J.news.length>=8&&J.news.length<=30&&J.how.length>=5&&J.news.every(n=>/^\d{4}-\d\d-\d\d$/.test(n.d)&&n.t&&n.t.length<=60&&n.s.length<=300&&src.includes(n.s))&&J.how.every(h=>h.t&&Array.isArray(h.s)&&h.s.length&&src.includes(h.t))&&!/01\d-?\d{3,4}-?\d{4}|\d{2,3},\d{3}원/.test(JSON.stringify(J)))}
// 한 앱 안의 백업 알림 → 설정의 두 앱 함께 백업
await tap('rev');await C().evaluate(()=>{D.cfg.lastBackup=addD(today(),-40);save();ui.tab='home';render()});await pg.waitForTimeout(300);
{const r=await C().evaluate(()=>{const b=document.querySelector('#view [data-act=xbakone]');return b?[b.textContent,!!document.querySelector('#view [data-act=shareBackup]'),/이 기기에만/.test(b.parentElement.textContent)]:null});
ck('백업 알림: 문구에서 "이 기기에만" 빠지고 단추는 두 앱 함께 백업',!!r&&r[0]==='두 앱 함께 백업'&&!r[1]&&!r[2],JSON.stringify(r));
if(r){await N().evaluate(()=>{got.length=0});await C().evaluate(()=>{const d=document.querySelector('#view [data-act=xbakone]').closest('details');if(d)d.open=true;ACT.xbakone()});await pg.waitForTimeout(500);
ck('누르면 수업노트 설정으로 set:bak',await shown()==='f_cls'&&await N().evaluate(()=>got.some(m=>m.act==='set:bak')&&tab==='set'),await N().evaluate(()=>tab))}}
// 연결 한 번으로: 값은 껍데기 변수로만, 이미 다른 곳에 연결된 기기는 안 바꿈
await tap('mem');await N().evaluate(()=>{got.length=0;say({nbf:1,go:'ctr',act:'conn:get'})});await pg.waitForTimeout(400);
ck('conn:get(연동 안 된 기기) → ctr 는 null, 화면 그대로',await shown()==='f_cls'&&await pg.evaluate(()=>window.NBF_CONN1===1&&window.NBF_CONN&&window.NBF_CONN.ctr===null)&&await N().evaluate(()=>got.some(m=>m.act==='conn:ready'&&Object.keys(m).length<=5)));
await pg.evaluate(()=>{window.NBF_CONN={ctr:{u:'https://evil.example/x',t:'T'}}});await N().evaluate(()=>{got.length=0;say({nbf:1,go:'ctr',act:'conn:put'})});await pg.waitForTimeout(400);
ck('conn:put 구글 스크립트 주소가 아니면 거절하고 변수는 비움',await N().evaluate(()=>got.some(m=>m.act==='conn:none'))&&await pg.evaluate(()=>window.NBF_CONN===null)&&await C().evaluate(()=>!SY.url));
await C().evaluate(()=>{SY.url='https://script.google.com/macros/s/FAKE/exec';SY.token='TOK'});await pg.evaluate(()=>{window.NBF_CONN={ctr:{u:'https://script.google.com/macros/s/OTHER/exec',t:'T2'}}});await N().evaluate(()=>{got.length=0;say({nbf:1,go:'ctr',act:'conn:put'})});await pg.waitForTimeout(400);
ck('이미 다른 곳에 연결된 기기는 안 바꿈(conn:diff)',await N().evaluate(()=>got.some(m=>m.act==='conn:diff'))&&await C().evaluate(()=>/FAKE/.test(SY.url)&&SY.token==='TOK'));
await N().evaluate(()=>{got.length=0;say({nbf:1,go:'ctr',act:'conn:get'})});await pg.waitForTimeout(400);
ck('conn:get(연동된 기기) → 값은 변수로만, 메시지에는 없음',await pg.evaluate(()=>window.NBF_CONN.ctr.t==='TOK')&&await N().evaluate(()=>got.length>0&&!/TOK|FAKE/.test(JSON.stringify(got))));
await pg.evaluate(()=>{window.NBF_CONN=null});await C().evaluate(()=>{SY.url='';SY.token=''});
// 매출에서 시작(수업노트가 아직 안 열림)해도 더보기에 설정이 나오고 들어가짐
{const p5=await ctx.newPage();await p5.goto(pg.url().replace(/#.*$/,'')+'#rev');await p5.waitForTimeout(900);
const lazy=await p5.evaluate(()=>!document.querySelector('#f_cls').getAttribute('src'));await p5.click('#bar [data-k=more]');await p5.waitForTimeout(200);
const btn=await p5.$$eval('#more button',a=>a.map(b=>b.dataset.t));ck('매출로 시작 → 더보기에 운동·설정',lazy&&btn.includes('set')&&btn.includes('ex'),JSON.stringify([lazy,btn]));
await p5.click('#more [data-t=set]');await p5.waitForTimeout(1800);ck('설정으로 들어가짐',await p5.evaluate(()=>!document.querySelector('#f_cls').hidden&&document.querySelector('#f_cls').contentWindow.tab==='set'));await p5.close()}
// 백업 하나로: 화면은 그대로, 내용은 껍데기 변수로만. 확인 창은 수업노트가 한 번만 띄우므로 센터앱은 묻지 않음
await tap('mem');await C().evaluate(()=>{D.cfg.pin='1234';D.cfg.syncToken='SECRETTOK';delete D.cfg.lastBackup;save()});await N().evaluate(()=>{got.length=0;say({nbf:1,go:'ctr',act:'bak:get'})});await pg.waitForTimeout(500);
ck('bak:get → 화면 안 바뀌고 백업·요약이 껍데기에 올라옴(토큰·연결 코드 없음)',await shown()==='f_cls'&&await on()==='mem'&&await pg.evaluate(()=>{const b=window.NBF_BAK,c=b&&b.ctr;return window.NBF_BK===1&&!!c&&c.members[0].name==='가상하나'&&!/FAKE|SECRETTOK/.test(JSON.stringify(b))&&/^회원 \d+명 · 결제 1건$/.test(b.sum)})&&await N().evaluate(()=>got.some(m=>m.act==='bak:ready')));
ck('파일이 만들어지기 전에는 백업 날짜를 안 찍음',await C().evaluate(()=>!D.cfg.lastBackup));await N().evaluate(()=>say({nbf:1,go:'ctr',act:'bak:ok'}));await pg.waitForTimeout(300);ck('bak:ok 뒤에 백업 날짜',await C().evaluate(()=>D.cfg.lastBackup===today()));
let asked='';pg.on('dialog',d=>{asked=d.message()});
await pg.evaluate(()=>{window.NBF_BAK={ctr:{members:[{id:'z',name:'가상복원',phone:'',status:'진행중'}],passes:[],lessons:[],leads:[],expenses:[],cfg:{goal:1234,pin:'9999'}}}});await N().evaluate(()=>{got.length=0;say({nbf:1,go:'ctr',act:'bak:put'})});await pg.waitForTimeout(500);
ck('bak:put → 묻지 않고 복원, 직전 내용 보관, 이 기기의 토큰·PIN 유지',asked===''&&await C().evaluate(()=>D.members.length===1&&D.members[0].name==='가상복원'&&D.cfg.goal===1234&&D.cfg.pin==='1234'&&D.cfg.syncToken==='SECRETTOK'&&/가상하나/.test(localStorage.getItem('nbf_snap_~prev')))&&await N().evaluate(()=>got.some(m=>m.act==='bak:done'))&&await shown()==='f_cls');
await pg.evaluate(()=>{window.NBF_BAK={ctr:{nope:1}}});await N().evaluate(()=>{got.length=0;say({nbf:1,go:'ctr',act:'bak:put'})});await pg.waitForTimeout(300);ck('이상한 내용은 아무것도 안 바꾸고 거절',await N().evaluate(()=>got.some(m=>m.act==='bak:fail'))&&await C().evaluate(()=>D.members[0].name==='가상복원'));
await C().evaluate(()=>{localStorage.removeItem('nbf_ctr_sum')});await N().evaluate(()=>say({nbf:1,go:'ctr',act:'sum:get'}));await pg.waitForTimeout(1300);
ck('sum:get → 화면 그대로, 요약 값 새로 씀',await shown()==='f_cls'&&await pg.evaluate(()=>window.NBF_SUM===1)&&await C().evaluate(()=>{const o=JSON.parse(localStorage.getItem('nbf_ctr_sum')||'null');return !!o&&!!o.m.z&&o.m.z.r===0}));
// 센터앱 단독 「백업 불러오기」에 합친 파일을 넣으면 매출 몫만
{const p4=await ctx.newPage();p4.on('dialog',d=>d.accept());await p4.goto('file:///home/user/nbf-center-app/index.html');await p4.waitForTimeout(300);await p4.evaluate(()=>{D=defaults();save();ui.tab='set';ui.sall=true;render();document.querySelectorAll('details.xsec').forEach(d=>d.open=true)});
await p4.setInputFiles('#rfile',{name:'one.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({app:'nbf-one-backup',v:1,at:'2026-01-01T00:00',cls:{members:[{id:'q',name:'수업쪽'}]},ctr:{members:[{id:'k',name:'가상합친',phone:'',status:'진행중'}],passes:[],lessons:[],leads:[]}}))});await p4.waitForTimeout(400);
ck('합친 파일 → 매출 몫만 복원',await p4.evaluate(()=>D.members.length===1&&D.members[0].name==='가상합친'));await p4.close()}
await tap('lead');await pg.reload();await pg.waitForTimeout(1200);ck('마지막에 본 칸으로 다시 열림',await on()==='lead'&&await pg.evaluate(()=>localStorage.getItem('nbf_one_tab'))==='lead');
await pg.setViewportSize({width:320,height:640});ck('작은 폰에서 가로로 안 넘침',await pg.evaluate(()=>document.documentElement.scrollWidth<=320&&document.querySelector('#bar').scrollWidth<=320));
srv.close();
// 설정: 그림 칸을 누르면 그 내용만
{const p3=await pg.context().newPage();p3.on('pageerror',e=>errs.push(e.message));await p3.goto('file:///home/user/nbf-center-app/index.html');await p3.waitForTimeout(300);await p3.evaluate(()=>{D=defaults();save();ui.tab='set';render()});
const vis=()=>p3.evaluate(()=>[...document.querySelectorAll('#view details.xsec')].filter(d=>d.offsetParent).map(d=>d.dataset.t));
ck('설정 칸 13개, 처음엔 백업·복원만 보임',await p3.$$eval('#xsg .xqb',a=>a.length)===13&&(await vis()).join()==='백업·복원',await vis());
await p3.click('#xsg [data-act=xsk][aria-label="목표·운영"]');ck('칸을 누르면 그 내용만',(await vis()).join()==='운영 설정'&&await p3.evaluate(()=>!!document.querySelector('#view details.cur [data-act=saveCfg]')&&document.querySelector('#xsg .on').textContent.includes('목표·운영')),await vis());
await p3.evaluate(()=>render());ck('다시 그려도 고른 칸 유지',(await vis()).join()==='운영 설정');
await p3.click('[data-act=xsallt]');ck('전체 펼쳐 보기',(await vis()).length===10&&await p3.evaluate(()=>[...document.querySelectorAll('#view details.xsec')].every(d=>d.open)));
await p3.click('[data-act=xsallt]');ck('다시 칸으로',(await vis()).length===1);
await p3.setViewportSize({width:320,height:640});ck('작은 폰에서 가로로 안 넘침',await p3.evaluate(()=>document.documentElement.scrollWidth<=320));await p3.close()}
const src=require('fs').readFileSync('/home/user/nbf-center-app/one.html','utf8');ck('바깥으로 보내는 코드 없음',!/fetch\(|XMLHttpRequest|https?:\/\//.test(src));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})()
