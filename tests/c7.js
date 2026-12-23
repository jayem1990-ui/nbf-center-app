const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:900,height:1200}})).newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n)};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(400);await pg.evaluate(()=>{ui.more=true});
await pg.evaluate(()=>{ui.tab='home';render()});
await pg.evaluate(()=>{ui.tab='mem';render()});await pg.click('#view .xtab [data-act=member]');ck('새 회원 창',/회원 등록/.test(await pg.innerText('#dlg')));await pg.click('[data-act=close]');
await pg.evaluate(()=>{ui.tab='lead';render()});await pg.click('#view .xtab [data-act=lead]');ck('상담 등록 창',/상담·문의 등록/.test(await pg.innerText('#dlg')));await pg.click('[data-act=close]');
await pg.evaluate(()=>{ui.tab='home';render()});await pg.click('#xquick [data-act=payAny]');ck('결제 등록 창',/결제 등록/.test(await pg.innerText('#dlg')));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
