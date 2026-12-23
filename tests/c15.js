const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844},acceptDownloads:true})).newPage();let fails=0;const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const mo=today().slice(0,7);D=defaults();D.members=[{id:'a',name:'김일번',phone:'010',status:'진행중'}];
 D.passes=[{id:'p1',mids:['a'],date:mo+'-02',count:30,unit:50000,amount:1500000,unpaid:200000,type:'신규',product:'PT',method:'카드'},{id:'p2',mids:['a'],date:mo+'-03',count:10,unit:50000,amount:500000,type:'재등록',product:'PT',method:'현금'}];
 D.expenses=[{id:'e1',date:mo+'-05',cat:'소모품',desc:'수건, "특대"',amount:80000}];ui.tab='rev';ui.mon=mo;render()});
const rv=await pg.evaluate(()=>{const t=$('#view').innerText;return t.match(/비용 ([\d,]+원)/)[1]});
await pg.click('[data-act=xsettle]');const dt=await pg.innerText('#dlg');const sm=dt.match(/비용[^\n]*\n([\d,]+원)/)[1];ck('매출 탭 비용과 정산 비용 일치',rv===sm,[rv,sm]);
const [d]=await Promise.all([pg.waitForEvent('download'),pg.click('[data-act=xcsvpay]')]);const txt=fs.readFileSync(await d.path(),'utf8');
ck('BOM 포함(엑셀 한글)',txt.charCodeAt(0)===0xFEFF);ck('이름 마스킹',txt.includes('김○○')&&!txt.includes('김일번'));ck('실입금·수수료 열',txt.includes('"1300000"')&&/"6000"/.test(txt),txt.split('\r\n')[1]);
await pg.evaluate(()=>{});await pg.uncheck('#xmask');const [d2]=await Promise.all([pg.waitForEvent('download'),pg.click('[data-act=xcsvpay]')]);ck('가리기 해제 시 실명',fs.readFileSync(await d2.path(),'utf8').includes('김일번'));
const [d3]=await Promise.all([pg.waitForEvent('download'),pg.click('[data-act=xcsvexp]')]);ck('지출 CSV 따옴표 이스케이프',fs.readFileSync(await d3.path(),'utf8').includes('"수건, ""특대"""'));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
