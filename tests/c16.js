const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];let fails=0,confirms=[],ans=true
pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('dialog',d=>{confirms.push(d.message());ans?d.accept():d.dismiss()});
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);await pg.evaluate(()=>{ui.more=true});
await pg.evaluate(()=>{const t=today(),mo=t.slice(0,7);D=defaults();
 D.members=[{id:'a',name:'김일번',phone:'010-1111-2222',status:'진행중'},{id:'b',name:'이둘',phone:'010-3333-4444',status:'진행중'}];
 D.passes=[{id:'p1',mids:['a'],date:addD(t,-40),count:30,unit:50000,amount:1500000,unpaid:0,type:'신규',product:'PT',method:'카드',start:addD(t,-40)},{id:'p2',mids:['b'],date:addD(t,-40),count:10,unit:50000,amount:500000,unpaid:0,type:'신규',product:'PT',method:'현금',start:addD(t,-20)}];
 D.lessons=[];for(let i=0;i<5;i++)D.lessons.push({id:'d'+i,date:addD(t,-18+i*3),start:'10:00',len:50,kind:'1:1',mids:['a'],state:'done'});
 D.lessons.push({id:'f1',date:addD(t,2),start:'10:00',len:50,kind:'1:1',mids:['a'],state:'booked'},{id:'f2',date:addD(t,5),start:'10:00',len:50,kind:'1:1',mids:['a'],state:'booked'});
 ui.tab='mem';render();memberDlg('a')});
const before=await pg.evaluate(()=>({r:remain(memById('a')),e:expiry(memById('a'))}));ck('환불 전 잔여 25회',before.r===25,before);
ck('회원 상세에 환불 버튼',!!(await pg.$('#dlg .xqb[data-act=xrefund]')));
await pg.click('[data-act=xrefund]');let T=await pg.innerText('#dlg');ck('환불 창',/환불 처리/.test(T)&&/현재 잔여 25회/.test(T));
await pg.click('[data-act=xrfall]');ck('남은 횟수 전부 → 25회, 금액 1,250,000',await pg.evaluate(()=>$('#f').elements.count.value==='25'&&$('#f').elements.amount.value==='1250000'),await pg.evaluate(()=>$('#f').elements.amount.value));
await pg.click('[data-act=xrfded][data-p="10"]');ck('10% 공제 → 환불 1,125,000',await pg.evaluate(()=>$('#f').elements.deduct.value==='125000'&&$('#f').elements.amount.value==='1125000'));
ck('미리보기',/환불 후 잔여 0회/.test(await pg.innerText('#rfpv')));
ans=false;await pg.fill('[name=count]','99');await pg.click('[data-act=xrfsave]');ans=true;ck('잔여 초과 확인',confirms.some(m=>/잔여\(25회\)보다 많아요/.test(m)));
// 정상 기록 (확인창은 모두 수락: 예약 취소 + 종료 전환)
confirms=[];await pg.fill('[name=count]','25');await pg.evaluate(()=>{$('#f').elements.amount.value=1125000});await pg.click('[data-act=xrfsave]');
const st=await pg.evaluate(()=>{const m=memById('a'),rf=D.passes.find(p=>p.type==='환불');return {rf,r:remain(m),status:m.status,bk:D.lessons.filter(l=>l.state==='booked').length,cancel:D.lessons.filter(l=>l.state==='cancel').length}});
ck('환불 기록 (음수 횟수·금액)',st.rf&&st.rf.count===-25&&st.rf.amount===-1125000&&st.rf.refOf==='p1',st.rf);
ck('잔여 0회',st.r===0,st.r);ck('예약 취소 제안 수락',confirms.some(m=>/예약된 수업이 2건/.test(m))&&st.cancel===2&&st.bk===0);ck('종료 전환 제안 수락',st.status==='종료'&&confirms.some(m=>/종료/.test(m)));
// 집계 영향
const agg=await pg.evaluate(()=>{const t=today(),mo=t.slice(0,7),S=xSetData(mo);return {exp:expiry(memById('a')),rev:S.rev,passN:payOnly(memById('a')).length,rs:renewalStats([addD(t,-0).slice(0,7),addD(t,-31).slice(0,7),addD(t,-62).slice(0,7)])}});
ck('만기 계산에서 환불 제외(원 결제 기준 만기 유지)',agg.exp===before.e,[agg.exp,before.e]);
ck('이번 달 매출에 환불이 마이너스로 반영',agg.rev===-1125000,agg.rev);
ck('재등록 통계에서 환불 건·환불된 원결제 제외',await pg.evaluate(()=>{const o=renewalStats([addD(today(),0).slice(0,7),monShift(today().slice(0,7),-1),monShift(today().slice(0,7),-2)]);return o.n+o.pend<=1}));
// 결제 표에 표시·수정 불가
await pg.evaluate(()=>{ui.tab='rev';ui.rv='pay';render()});T=await pg.innerText('#view');ck('결제 내역에 환불 행',/환불/.test(T)&&/-1,125,000원/.test(T));
const rid=await pg.evaluate(()=>D.passes.find(p=>p.type==='환불').id);await pg.evaluate(id=>payDlg(null,id),rid);ck('환불 기록은 보기·삭제 창',/환불 기록/.test(await pg.innerText('#dlg'))&&/삭제/.test(await pg.innerText('#dlg')));
// 새 결제 기본값이 환불에서 오염되지 않음
await pg.evaluate(()=>{closeDlg();memById('a').status='진행중';payDlg('a')});ck('새 결제 기본값은 환불이 아닌 원 결제',await pg.evaluate(()=>$('#f').elements.count.value==='30'&&$('#f').elements.amount.value==='1500000'),await pg.evaluate(()=>[$('#f').elements.count.value,$('#f').elements.amount.value]));
// 정산 창
await pg.evaluate(()=>{closeDlg();ui.tab='rev';ui.mon=today().slice(0,7);render();xSettle()});T=await pg.innerText('#dlg');ck('정산에 환불 반영 표시',/환불 1,125,000원 \(1건\) 반영/.test(T),T.match(/미수[^\n]*환불[^\n]*/)&&T.match(/미수[^\n]*환불[^\n]*/)[0]);
// 삭제 시 복원
await pg.evaluate(()=>closeDlg());ans=true;await pg.evaluate(id=>ACT.xrfdel({dataset:{id}}),rid);ck('환불 삭제 → 잔여 복원',await pg.evaluate(()=>remain(memById('a'))===25&&!D.passes.some(p=>p.type==='환불')));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
