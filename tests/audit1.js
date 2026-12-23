const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});const pg=await ctx.newPage();const errs=[];
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(400);
// 현실적인 규모: 회원 120명, 결제 400건, 수업 6000건, 상담 150건
await pg.evaluate(()=>{const t=today();D.members=[];D.passes=[];D.lessons=[];D.leads=[];D.expenses=[];let r=7;const rnd=()=>(r=(r*9301+49297)%233280)/233280;
 const src=['네이버·블로그','내 지인','기존회원 가족','인스타그램','당근','네이버플레이스','',''];
 for(let i=0;i<120;i++){D.members.push({id:'m'+i,name:'회원'+i,phone:'010'+(10000000+i),status:i<80?'진행중':i<100?'휴면':'종료',source:src[i%8],baseRemain:Math.floor(rnd()*10),baseDate:'2020-01-01',locker:String(i%90)})}
 for(let i=0;i<400;i++){const m=D.members[Math.floor(rnd()*120)];D.passes.push({mids:[m.id],date:addD(t,-Math.floor(rnd()*400)),count:10,amount:400000+Math.floor(rnd()*5)*50000,unpaid:rnd()<.05?50000:0,type:rnd()<.3?'신규':'재등록',method:'카드',src:src[Math.floor(rnd()*8)]})}
 for(let i=0;i<6000;i++){const m=D.members[Math.floor(rnd()*120)];D.lessons.push({id:'L'+i,date:addD(t,-Math.floor(rnd()*400)+20),start:(8+Math.floor(rnd()*13))+':00'.padStart(3,'0'),len:50,kind:'1:1',mids:[m.id],state:rnd()<.8?'done':rnd()<.5?'noshow':'booked'})}
 D.lessons.forEach(l=>{if(l.start.length<5)l.start='0'+l.start});
 for(let i=0;i<150;i++)D.leads.push({id:'l'+i,name:'상담'+i,status:['문의','체험 예약','체험 완료','상담 중','등록 완료','거절'][i%6],type:'신규',created:addD(t,-Math.floor(rnd()*100)),when:addD(t,-Math.floor(rnd()*100)),next:'',src:src[i%8]});
 ui.tab='home'});
for(const tab of ['home','sched','mem','rev','lead','set']){const ms=await pg.evaluate(t=>{ui.tab=t;const a=performance.now();render();return Math.round(performance.now()-a)},tab);console.log(tab,ms+'ms')}
await pg.evaluate(()=>{ui.tab='home';render()});const h=await pg.evaluate(()=>document.querySelector('#view').scrollHeight);console.log('홈 높이(px)',h,'카드수',await pg.evaluate(()=>document.querySelectorAll('#view .tg').length));
await pg.screenshot({path:'/tmp/nbf-shots/home.png',fullPage:true});
await pg.evaluate(()=>{ui.tab='rev';render()});await pg.screenshot({path:'/tmp/nbf-shots/rev.png',fullPage:true});
// 가로 넘침 점검
for(const tab of ['home','mem','rev','lead']){const o=await pg.evaluate(t=>{ui.tab=t;render();return document.documentElement.scrollWidth-window.innerWidth},tab);console.log(tab,'가로넘침',o)}
console.log('errors',errs);await b.close()})()
