const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
let fails=0;const ck=(n,c)=>{if(!c){fails++;console.log('FAIL',n)}else console.log('OK  ',n)};
await pg.evaluate(()=>{D=defaults();save();ui.sall=true;ui.tab='set';render()});await pg.waitForTimeout(150);
let r=await pg.evaluate(()=>({n:document.querySelectorAll('details.xsec').length,o:[...document.querySelectorAll('details.xsec')].filter(d=>d.open).map(d=>d.dataset.t),h:document.querySelector('#view').scrollHeight}));
console.log(JSON.stringify(r));
ck('섹션 접기',r.n>=8);ck('기본 열림',r.o.includes('운영 설정')&&r.o.includes('백업·복원')&&!r.o.includes('PC·핸드폰 연동'));
await pg.click('details[data-t="PC·핸드폰 연동"] summary');await pg.waitForTimeout(100);
ck('눌러서 펼침',await pg.evaluate(()=>document.querySelector('details[data-t="PC·핸드폰 연동"]').open));
await pg.evaluate(()=>{render()});await pg.waitForTimeout(100);
ck('펼침 기억',await pg.evaluate(()=>document.querySelector('details[data-t="PC·핸드폰 연동"]').open===true&&D.cfg.setOpen['PC·핸드폰 연동']===true));
await pg.click('[data-act=xsecall][data-o="0"]');ck('모두접기',await pg.evaluate(()=>[...document.querySelectorAll('details.xsec')].every(d=>!d.open)));
await pg.screenshot({path:'/tmp/nbf-shots/set1.png'});
// 운영 설정 저장 동작
await pg.click('[data-act=xsecall][data-o="1"]');
ck('폼 존재',await pg.evaluate(()=>!!document.querySelector('details[data-t="운영 설정"] form#f')));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
