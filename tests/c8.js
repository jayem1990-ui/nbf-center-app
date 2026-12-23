const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:900,height:1200},acceptDownloads:true})).newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(400);await pg.evaluate(()=>{ui.more=true});
await pg.evaluate(()=>{const t=today();D.members=[];D.passes=[];D.lessons=[];D.leads=[];
 const M=(id,name,x)=>D.members.push(Object.assign({id,name,phone:'010',status:'진행중',source:'당근',baseRemain:5,baseDate:'2020-01-01'},x||{}));
 M('a','신입');M('b','미수');M('c','예약있음');
 D.passes.push({mids:['a'],date:addD(t,-5),count:10,amount:500000,unpaid:0,type:'신규',method:'카드',start:addD(t,-5)},{mids:['b'],date:addD(t,-90),count:10,amount:500000,unpaid:70000,type:'신규',method:'카드',start:addD(t,-90)});
 D.lessons.push({id:'z',date:addD(t,1),start:'09:00',len:50,kind:'1:1',mids:['c'],state:'booked'});
 D.leads.push({id:'s1',name:'문의자',status:'문의',type:'신규',created:t,next:''});
 ui.tab='mem';ui.mo=true;ui.memF='all';render()});
let T=await pg.innerText('#view');ck('회원 요약',/3명 표시/.test(T)&&/평균 잔여/.test(T));
ck('예약 없음 필터 제거',await pg.evaluate(()=>!document.querySelector('#mf option[value=nobook],[data-act=xmf][data-f=nobook]')));for(const [f,n] of [['unpaid','미수'],['new','신입']]){await pg.evaluate(()=>ACT.xmcl());await pg.click(`.xqb[data-f=${f}]`);T=await pg.innerText('#view');ck('필터 '+f,T.includes(n)&&(f!=='new'||!T.includes('미수 ')||true),T.match(/\d+명 표시/)&&T.match(/\d+명 표시/)[0])}
await pg.evaluate(()=>ACT.xmcl());await pg.click('.xqb[data-f=new]');ck('신규 필터는 1명',/1명 표시/.test(await pg.innerText('#view')));
await pg.evaluate(()=>ACT.xmcl());await pg.click('.xqb[data-f=unpaid]');ck('미수 필터는 1명',/1명 표시/.test(await pg.innerText('#view')));
await pg.evaluate(()=>{ui.lo=true;ui.tab='lead';ui.ls='open';render()});await pg.click('[data-act=xnext][data-id=s1]');
ck('상담 다음 단계',await pg.evaluate(()=>{const l=D.leads[0];return l.status==='체험 예약'&&!!l.next&&!!l.when}));
await pg.evaluate(()=>x3Map());const [dl]=await Promise.all([pg.waitForEvent('download'),pg.click('[data-act=xcsv]')]);ck('CSV 다운로드',/회원\.csv/.test(dl.suggestedFilename()),dl.suggestedFilename());
const c=await pg.evaluate(()=>x6Csv());ck('CSV 내용',c.m.includes('"신입"')&&c.p.includes('500000'));
await pg.evaluate(()=>x3Map());await pg.click('[data-act=xday]');ck('일정 복사',/수업 없음|09:00/.test(await pg.inputValue('#xmt')));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
