const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:900,height:1200}})).newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(400);await pg.evaluate(()=>{ui.more=true});
await pg.evaluate(()=>{D.members=[{id:'a',name:'가',phone:'010',status:'진행중',source:'',baseRemain:5,baseDate:'2020-01-01'}];D.passes=[];D.lessons=[];D.leads=[];ui.tab='home';render()});
ck('데이터 점검 보임',/🧹 데이터 점검/.test(await pg.innerText('#view')));
await pg.click('[data-act=xhcdlg]');await pg.uncheck('[data-act=xhc][data-k="🧹"]');await pg.click('[data-act=close]');
ck('끄면 숨김',!/🧹 데이터 점검/.test(await pg.innerText('#view')));
await pg.evaluate(()=>{ui.tab='mem';render();ui.tab='home';render()});ck('다시 그려도 숨김 유지',!/🧹 데이터 점검/.test(await pg.innerText('#view')));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
