const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext()).newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n)};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{D.members=[{id:'a',name:'가',status:'진행중',source:'내 지인'}];D.passes=[];D.lessons=[];D.leads=[];save();ACT.xsrc()});
ck('정리 후 값 변경',await pg.evaluate(()=>D.members[0].source==='지인소개'));
ck('정리 직전 보관본 생김',await pg.evaluate(()=>{const o=JSON.parse(localStorage.getItem('nbf_snap_~clean'));return o.members[0].source==='내 지인'}));
await pg.evaluate(()=>{ui.tab='set';render()});ck('설정에 되돌리기 버튼',/일괄 정리 직전 내용 되돌리기/.test(await pg.innerText('#view')));
await pg.click('[data-act=snapRestore][data-k="nbf_snap_~clean"]');ck('되돌리면 원래 값',await pg.evaluate(()=>D.members[0].source==='내 지인'));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
