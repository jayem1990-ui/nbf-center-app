const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:900,height:1200}})).newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(400);await pg.evaluate(()=>{ui.more=true});
await pg.evaluate(()=>{D.members=[{id:'a',name:'가',phone:'010',status:'진행중',source:'',baseRemain:5,baseDate:'2020-01-01'}];D.passes=[];D.lessons=[];D.leads=[];ui.tab='home';render()});
let T=await require('./all.js')(pg);ck('홈에는 없고 회원 탭 창에 있음',/🧹 데이터 점검/.test(T)&&!(await pg.$('#view .tg.xpad')));
await pg.evaluate(()=>{D.cfg.hide={'🧹':true,'🔑':true};ui.tab='mem';render()});T=await require('./all.js')(pg);ck('옛 숨김 설정이 있어도 칸으로 볼 수 있음',/🧹 데이터 점검/.test(T));ck('홈 카드 설정 버튼 없음',!(await pg.$('[data-act=xhcdlg]')));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
