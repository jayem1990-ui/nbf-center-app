const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const errs=[];let bad=0;
for(const [w,dark] of [[360,false],[360,true],[320,false]]){
 const ctx=await b.newContext({viewport:{width:w,height:740},colorScheme:dark?'dark':'light'});const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
 await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
 await pg.evaluate(()=>{const t=today(),mo=t.slice(0,7);D=defaults();D.cfg.goal=5000000;
  D.members=[...Array(30)].map((_,i)=>({id:'m'+i,name:'아주긴이름회원'+i,phone:'010-1234-56'+(10+i),status:'진행중',source:'당근'}));
  D.passes=D.members.map((m,i)=>({id:'p'+i,mids:[m.id],date:addD(t,-(i%25)),count:10,unit:50000,amount:500000,unpaid:i%4?0:100000,type:i%3?'신규':'재등록',product:'PT',method:i%2?'카드':'현금',src:'당근'}));
  const m=monday(t);D.lessons=[];for(let d=0;d<7;d++)for(const s of ['09:00','10:00','11:00','15:00','19:00'])D.lessons.push({id:'l'+d+s,date:addD(m,d),start:s,len:50,kind:d%2?'2:1':'1:1',mids:d%2?['m1','m2']:['m3'],state:'booked'});
  D.leads=[{id:'x1',name:'체험왕',phone:'',status:'체험 예약',type:'신규',when:t,wt:'14:00',created:t}];
  D.expenses=[{id:'e1',date:mo+'-05',cat:'임대료',desc:'월세',amount:1200000}];save()});
 const tabs=[['home'],['sched'],['mem'],['mem','list'],['rev','sum'],['rev','pay'],['rev','exp'],['rev','ana'],['lead'],['set']];
 for(const [tab,sub] of tabs){
  const r=await pg.evaluate(([tab,sub])=>{ui.tab=tab;if(tab==='rev')ui.rv=sub;if(sub==='list')D.cfg.memList=true;render();
   const de=document.documentElement;const over=[...document.querySelectorAll('#view *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1&&!e.closest('.scroll,.xrowx')}).slice(0,3).map(e=>e.tagName+'.'+e.className);
   return {sw:de.scrollWidth,cw:de.clientWidth,over}},[tab,sub]);
  if(r.sw>r.cw+1||r.over.length){bad++;console.log('넘침',w,dark?'dark':'light',tab,sub||'',JSON.stringify(r))}}
 await ctx.close()}
console.log('errors',JSON.stringify(errs),'넘침',bad);await b.close()})();
