const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();
const errs=[];pg.on('pageerror',e=>errs.push(e.stack.slice(0,300)));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
pg.on('dialog',d=>d.accept());
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
let fails=0;const ck=(n,c)=>{if(!c){fails++;console.log('FAIL',n)}else console.log('OK  ',n)};
await pg.evaluate(()=>{D=defaults();D.members=[{id:'a',name:'가나다',phone:'',status:'진행중'}];D.leads=[{id:'x1',name:'문의1',phone:'',status:'문의',type:'신규',created:today()}];save();ui.tab='set';render();(ui.sall=true,render(),document.querySelectorAll('details.xsec').forEach(d=>d.open=true))});
ck('설정에 상품 섹션',await pg.evaluate(()=>!!document.querySelector('[data-act=xprodlist]')));
await pg.click('#view [data-act=xprodlist]');await pg.waitForTimeout(100);
ck('빈 목록',await pg.evaluate(()=>/아직 등록한 상품이 없어요/.test(document.querySelector('#dlg .dl').innerText)));
// 직접 추가
await pg.click('#dlg [data-act=xpedit]');await pg.click('#dlg [data-act=xpsave]');await pg.waitForTimeout(50);ck('이름 필수',await pg.evaluate(()=>/상품 이름/.test(document.querySelector('#err').textContent)));
console.log(await pg.evaluate(()=>document.querySelector('#dlg .dl').innerText.slice(0,60)));await pg.fill('#dlg [name=name]','PT 24회');await pg.fill('#dlg [name=qty]','24');await pg.fill('#dlg [name=price]','1320000');await pg.fill('#dlg [name=desc]','첫 체형 평가 포함');await pg.click('#dlg [data-act=xpsave]');await pg.waitForTimeout(150);
console.log(await pg.evaluate(()=>JSON.stringify(D.cfg.products)+document.querySelector('#dlg .dl').innerText.slice(0,100)));ck('상품 저장',await pg.evaluate(()=>D.cfg.products.length===1&&D.cfg.products[0].price===1320000));
// 여러 줄 입력
await pg.click('#dlg [data-act=xpbulk]');await pg.fill('#xpbt','PT 10회 | 600000 | 평가 포함\nPT 24회 | 1400000 |\n헬스 3개월 | 270000 |\n엉터리');await pg.click('#dlg [data-act=xpbulkgo]');await pg.waitForTimeout(150);
const P=await pg.evaluate(()=>D.cfg.products.map(x=>[x.name,x.kind,x.count,x.price]));console.log(JSON.stringify(P));
ck('덮어쓰기·종류·수업수',P.length===3&&P.find(x=>x[0]==='PT 24회')[3]===1400000&&P.find(x=>x[0]==='헬스 3개월')[1]==='회원권'&&P.find(x=>x[0]==='PT 10회')[2]===10);
await pg.keyboard.press('Escape');
// 결제 등록 자동 입력
await pg.evaluate(()=>{ui.tab='home';render();payDlg('a')});await pg.waitForTimeout(100);
ck('결제창 상품 선택',await pg.evaluate(()=>!!document.querySelector('#xpprod')));
const id10=await pg.evaluate(()=>D.cfg.products.find(x=>x.name==='PT 10회').id);
await pg.selectOption('#xpprod',id10);await pg.waitForTimeout(150);
ck('수업수·금액·단가 자동',await pg.evaluate(()=>{const f=document.querySelector('#dlg #f').elements;return f.count.value==='10'&&f.amount.value==='600000'&&f.unit.value==='60000'&&f.product.value==='PT'}));
await pg.click('#dlg [data-act=savePay]');await pg.waitForTimeout(150);
ck('결제 저장 금액',await pg.evaluate(()=>{const p=D.passes[D.passes.length-1];return p&&p.amount===600000&&p.count===10}));
// 상담 자동 입력
await pg.evaluate(()=>leadDlg('x1'));await pg.waitForTimeout(100);
const id24=await pg.evaluate(()=>D.cfg.products.find(x=>x.name==='PT 24회').id);
await pg.selectOption('#xplprod',id24);await pg.waitForTimeout(100);
ck('상담 수업수·예상금액',await pg.evaluate(()=>{const f=document.querySelector('#dlg #f').elements;return f.count.value==='24'&&f.amount.value==='1400000'}));
await pg.keyboard.press('Escape');
// 견적·가격표·가격 답장 연동
await pg.evaluate(()=>ACT.xthub());await pg.click('#dlg [data-k=calc]');
ck('견적 상품 칩',await pg.evaluate(()=>document.querySelectorAll('#dlg [data-act=xtcalcprod]').length>=2));
await pg.click('#dlg [data-act=xtcalcprod]');await pg.waitForTimeout(100);
ck('견적에 횟수·회당 단가',await pg.evaluate(()=>document.querySelector('#xc_n').value&&document.querySelector('#xc_p').value));
await pg.click('#dlg [data-act=xthub]');await pg.click('#dlg [data-k=pimg]');
ck('가격표 기본값=상품',await pg.evaluate(()=>/PT 10회 \| 600000/.test(document.querySelector('#xprt').value)));
await pg.click('#dlg [data-act=xthub]');await pg.click('#dlg [data-k=price]');
ck('가격 답장 자동 문구',await pg.evaluate(()=>/PT 10회 600,000원/.test(document.querySelector('#xmt').value)));
await pg.click('#dlg [data-act=xthub]');await pg.click('#dlg [data-k=prod]');ck('허브에서 상품 관리',await pg.evaluate(()=>/상품·가격 관리/.test(document.querySelector('#dlg .dl h2').textContent)));
// 삭제
await pg.click('#dlg [data-act=xpedit]');await pg.click('#dlg [data-act=xpdel]');await pg.waitForTimeout(100);ck('삭제',await pg.evaluate(()=>D.cfg.products.length===2));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
