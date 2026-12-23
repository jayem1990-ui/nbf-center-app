const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];let f=0;const ck=(n,o,x)=>{if(!o){f++;console.log('FAIL',n,x===undefined?'':JSON.stringify(x))}};
const pg=await (await b.newContext({viewport:{width:360,height:780}})).newPage();pg.setDefaultTimeout(4000);pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);
// 속도: 회원 150명, 수업 15,000건
const ms=await pg.evaluate(()=>{const t=today();D=defaults();for(let i=0;i<150;i++){D.members.push({id:'m'+i,name:'가상'+i,phone:'',status:'진행중'});D.passes.push({id:'p'+i,mids:['m'+i],date:addD(t,-i%30),count:120,unit:1,amount:120,type:'재등록',product:'PT',method:'카드'});for(let k=0;k<100;k++)D.lessons.push({id:'l'+i+'_'+k,date:addD(t,-k*3),start:'10:00',len:50,kind:'1:1',mids:['m'+i],state:'done'})}
 return ['home','mem'].map(x=>{ui.tab=x;const s=performance.now();render();return performance.now()-s})});ck('큰 기록도 1.5초 안',ms.every(x=>x<1500),ms);
// 목록이 낡지 않는지: 바꾼 직후 계산과 다음 화면 모두 최신
ck('기록 변경 바로 반영',await pg.evaluate(()=>{const m=D.members[0],a=remain(m);D.lessons.find(l=>l.mids[0]==='m0').mids=['m1'];const b1=remain(m);render();return b1===a+1&&remain(m)===a+1&&IX===null&&IXd===0}));
ck('그리다 오류 나도 목록 정리',await pg.evaluate(()=>{try{ixRun(()=>{memById('m0');throw 1})}catch(e){}return IX===null&&IXd===0}));
// 저장 공간이 찬 상황(한도를 흉내)
await pg.evaluate(()=>{const t=today();D=defaults();D.members=[{id:'a',name:'가상',phone:'',status:'진행중'}];localStorage.clear();window.LIM=1e9;const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){let n=0;for(let i=0;i<this.length;i++){const q=this.key(i);if(q!==k)n+=this.getItem(q).length}if(n+String(v).length>LIM)throw new DOMException('full','QuotaExceededError');return o.call(this,k,v)};
 for(let i=1;i<7;i++)localStorage.setItem('nbf_snap_'+addD(t,-i),'x'.repeat(2000));localStorage.setItem('nbf_snap_~prev','y'.repeat(2000));save()});
const st=()=>pg.evaluate(()=>({k:Object.keys(localStorage).filter(x=>x.startsWith('nbf_snap_')).sort(),bar:!!document.querySelector('#xsvf'),ok:JSON.parse(localStorage.getItem(KEY)||'{}').members?.[0].memo||''}));
let s=await st();ck('평소엔 보관본 그대로',s.k.length===7&&!s.bar,s);
await pg.evaluate(()=>{let n=0;for(let i=0;i<localStorage.length;i++)n+=localStorage.getItem(localStorage.key(i)).length;LIM=n;D.members[0].memo='z'.repeat(1000);save()});s=await st();
ck('차면 가장 오래된 보관본 1개만 비우고 저장',s.ok.length===1000&&!s.bar&&s.k.length===6&&s.k.includes('nbf_snap_~prev'),[s.k,s.bar]);
await pg.evaluate(()=>{LIM=100;D.members[0].memo='새 메모';save()});s=await st();ck('그래도 안 되면 크게 알림 + 이전 기록 유지',s.bar&&s.ok.length===1000,s);
ck('백업 글자 잘 보임',await pg.$eval('#xsvf .btn',e=>{const c=getComputedStyle(e);return c.color!==c.backgroundColor&&c.color==='rgb(180, 35, 24)'}));ck('알림에 백업 버튼',await pg.isVisible('#xsvf [data-act=shareBackup]'));ck('넘침 없음',await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await pg.screenshot({path:'/tmp/nbf-shots/c50.png'});
await pg.evaluate(()=>{LIM=1e9;save()});s=await st();ck('저장되면 알림 사라짐',!s.bar&&s.ok==='새 메모',s);
await pg.evaluate(()=>{localStorage.setItem('nbf_snap_2020-01-01','x');const o=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw new DOMException('no','SecurityError')};save();Storage.prototype.setItem=o});s=await st();ck('공간 문제가 아니면 보관본 안 지움',s.bar&&s.k.includes('nbf_snap_2020-01-01'),s);await pg.evaluate(()=>save());
// 홍보 도구
await pg.evaluate(()=>ACT.xthub());ck('홍보 도구 8개',await pg.$$eval('#dlg .xhb',a=>a.map(x=>x.dataset.k).join())==='calc,rej,price,post,rvq,trial,prod,pimg',await pg.$$eval('#dlg .xhb',a=>a.map(x=>x.dataset.k)));
await b.close();console.log('errors',JSON.stringify(errs),'fails',f)})().catch(e=>{console.log('CRASH',e.message);process.exit(1)});
