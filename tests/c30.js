const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const errs=[];let fails=0;const ck=(n,c)=>{if(!c){fails++;console.log('FAIL',n)}else console.log('OK  ',n)};
for(const [fake,mo] of [['2026-12-30','2026-12'],['2027-01-03','2026-12']]){
 const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();pg.on('pageerror',e=>errs.push(e.message));
 await pg.clock.setFixedTime(new Date(fake+'T12:00:00+09:00'));
 await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.evaluate(()=>{ui.hf=true});await pg.waitForTimeout(300);
 await pg.evaluate(mo=>{D=defaults();D.members=[{id:'a',name:'가나다',phone:'',status:'진행중'}];D.passes=[{id:'p1',mids:['a'],date:mo+'-10',count:10,unit:50000,amount:500000,unpaid:0,type:'신규',product:'PT',method:'카드'}];save();ui.tab='home';render()},mo);
 ck(fake+' 날짜',await pg.evaluate(f=>today()===f,fake));
 ck(fake+' 알림',await pg.evaluate(()=>/월 정산이 아직 마감 전/.test(document.querySelector('#view').innerText)));
 await pg.click('[data-act=xstlgo]');await pg.waitForTimeout(150);ck(fake+' 정산 열림',await pg.evaluate(m=>ui.mon===m&&!!document.querySelector('dialog[open]'),mo));
 await pg.keyboard.press('Escape');
 await pg.click('[data-act=xstlsnz]');await pg.waitForTimeout(100);ck(fake+' 3일 뒤',await pg.evaluate(()=>!/월 정산이 아직 마감 전/.test(document.querySelector('#view').innerText)));
 await pg.evaluate(m=>{D.cfg.closed={[m]:today()};D.cfg.stlSnz={};render()},mo);ck(fake+' 마감하면 사라짐',await pg.evaluate(()=>!/월 정산이 아직 마감 전/.test(document.querySelector('#view').innerText)))}
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})();
