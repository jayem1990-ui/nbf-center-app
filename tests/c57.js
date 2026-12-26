// 상담 연락 기록: 거절·보류 사유를 이 창에서 고르거나, 적은 말로 넣기 (가짜 자료만)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));let asked=[];pg.on('dialog',d=>{asked.push(d.message());d.dismiss()});
let fails=0;const ck=(n,ok,x)=>{if(!ok){fails++;console.log('FAIL',n,x===undefined?'':x)}};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{D=defaults();D.leads=[{id:'L1',name:'가상문의',phone:'',status:'상담 중',date:today()},{id:'L2',name:'가상둘',phone:'',status:'상담 중',date:today()},{id:'L3',name:'가상셋',phone:'',status:'상담 중',date:today()}];save();ui.tab='lead';render()});
const open=id=>pg.evaluate(i=>ACT.xlog({dataset:{id:i}}),id),L=id=>pg.evaluate(i=>D.leads.find(l=>l.id===i),id);
await open('L1');ck('상담 중일 때는 사유 줄이 안 보임',await pg.evaluate(()=>document.querySelector('#xrsn').hidden));
ck('진행 중: 날짜 단추는 짧은 줄만 실제로 보임',await pg.evaluate(()=>!!$('#xnxa').offsetParent&&!$('#xnxb').offsetParent&&!$('#xrsn').offsetParent));
await pg.selectOption('#xlst','거절');ck('거절로 바꾸면 사유 줄이 보임',await pg.evaluate(()=>!document.querySelector('#xrsn').hidden&&document.querySelectorAll('[data-act=xlr]').length===7));
await pg.fill('#f [name=note]','군 입대로 계속하기 어려움');await pg.click('[data-act=xlogsave]');await pg.waitForTimeout(200);
let l=await L('L1');ck('적은 말로 사유가 들어가고 묻지 않음',asked.length===0&&l.status==='거절'&&l.reason==='군 입대·학업'&&/사유: 군 입대·학업/.test(await pg.innerText('#toast')),JSON.stringify([asked,l.reason]));
await open('L2');await pg.selectOption('#xlst','보류');await pg.click('[data-act=xlr][data-v="가격"]');await pg.fill('#f [name=note]','다음 달에 다시');await pg.click('[data-act=xlogsave]');await pg.waitForTimeout(200);
l=await L('L2');ck('고른 사유가 적은 말보다 먼저',asked.length===0&&l.reason==='가격');
await open('L3');await pg.selectOption('#xlst','거절');await pg.click('[data-act=xlogsave]');await pg.waitForTimeout(200);
l=await L('L3');ck('둘 다 비었을 때만 묻고, 취소하면 저장 안 함',asked.length===1&&/위의 「사유」/.test(asked[0])&&l.status==='상담 중');
ck('말로 짐작',await pg.evaluate(()=>[['너무 비싸대요','가격'],['야근이 많아서','시간·거리'],['다른 헬스장 등록','다른 센터 선택'],['부재중','연락 안 됨'],['그냥','기타'],['','']].every(([a,b])=>rsnGuess(a)===b)));
await pg.evaluate(()=>closeDlg());await open('L1');ck('다시 열면 고른 사유가 눌린 상태',await pg.evaluate(()=>{const x=document.querySelector('[data-act=xlr][aria-pressed=true]');return !!x&&x.dataset.v==='군 입대·학업'}));
// 다시 연락할 날
await pg.evaluate(()=>closeDlg());await open('L3');const def=await pg.evaluate(()=>$('#f').elements.next.value);
await pg.selectOption('#xlst','거절');ck('거절로 바꾸면 손대지 않은 기본 날짜는 비고, 긴 간격 단추가 나옴',def===await pg.evaluate(()=>addD(today(),3))&&await pg.evaluate(()=>$('#f').elements.next.value===''&&!!$('#xnxb').offsetParent&&!$('#xnxa').offsetParent&&!!$('#xrsn').offsetParent&&$('#xnxl').textContent==='다시 연락할 날'));
await pg.selectOption('#xlst','상담 중');ck('다시 상담 중으로 바꾸면 기본 날짜가 돌아옴',await pg.evaluate(()=>$('#f').elements.next.value===addD(today(),3)));
await pg.selectOption('#xlst','거절');await pg.click('#xnxb [data-v="91"]');await pg.fill('#f [name=note]','그냥');await pg.click('[data-act=xlogsave]');await pg.waitForTimeout(200);
l=await L('L3');ck('3개월 뒤로 저장',l.status==='거절'&&l.next===await pg.evaluate(()=>addD(today(),91)));
ck('그날 전에는 안 보임',await pg.evaluate(()=>!document.querySelector('#xbackl')));
await pg.evaluate(()=>{const y=addD(today(),-1);D.leads.find(l=>l.id==='L3').next=y;const o=D.leads.find(l=>l.id==='L2');o.log=[{d:addD(today(),-10),t:'통화',n:''}];o.next=addD(today(),-7);save();render()});
ck('그날이 되면 상담 탭 위에, 기본 날짜가 그대로 저장된 지난 건은 빼고',await pg.evaluate(()=>{const b=document.querySelector('#xbackl');return !!b&&/1명/.test(b.textContent)&&/가상셋/.test(b.textContent)&&!/가상둘/.test(b.textContent)&&b.querySelectorAll('button').length===3}));
await pg.click('#xbackl [data-act=xblater]');await pg.waitForTimeout(200);l=await L('L3');ck('다음에 → 날짜만 비우고 목록에서 내림',l.next===''&&l.status==='거절'&&await pg.evaluate(()=>!document.querySelector('#xbackl')));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
