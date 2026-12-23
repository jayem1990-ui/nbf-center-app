const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
await require('./unfold.js')(pg);await pg.goto('file:///home/user/nbf-center-app/index.html');await pg.waitForTimeout(300);await pg.evaluate(()=>{ui.more=true});
await pg.evaluate(()=>{const t=today();D=defaults();
 const M=(id,name,x)=>D.members.push(Object.assign({id,name,phone:'010-1111-2222',status:'진행중'},x||{}));
 M('a','임박');M('b','고민');M('c','만기후');M('d','여유');M('e','이탈');
 const P=(id,off,count,type)=>D.passes.push({id:'p'+id+off,mids:[id],date:addD(t,off),count,unit:50000,amount:count*50000,type:type||'신규',product:'PT',start:addD(t,off)});
 P('a',-110,30);   // 4일*30=120일 → 만기 +10일
 P('b',-130,10);P('b',-50,10,'재등록'); // 둘 다 오래됨 → 만기 지남
 P('c',-60,10);   // 만기 160일 전 → 이탈 후보
 P('d',-10,30);P('e',-400,10);
 D.lessons=[];for(let i=0;i<25;i++)D.lessons.push({id:'a'+i,date:addD(t,-100+i*4),start:'10:00',len:50,kind:'1:1',mids:['a'],state:'done'});
 for(let i=0;i<8;i++)D.lessons.push({id:'b'+i,date:addD(t,-120+i*3),start:'10:00',len:50,kind:'1:1',mids:['b'],state:'done'});
 ui.tab='home';render()});
let T=await pg.innerText('#view');ck('홈 재등록 센터 버튼',/🔁 재등록 센터/.test(T));
await pg.click('#xgoal [data-act=xrc]');T=await pg.innerText('#dlg');
ck('센터 열림·현황',/재등록 센터/.test(T)&&/이번 달 현황/.test(T));
ck('임박 회원 대상',/임박/.test(T)&&/D-\d+/.test(T));ck('여유 회원은 대상 아님',!/\n여유\n/.test('\n'+T));
ck('6개월 추이',/최근 6개월 재등록률/.test(T));ck('재등록 타이밍 통계',/재등록 타이밍/.test(T),T.match(/재등록 타이밍[^\n]*/)&&T.match(/재등록 타이밍[^\n]*/)[0]);
ck('이탈 후보',/이탈 후보/.test(T)&&/이탈/.test(T));
await pg.click('[data-act=xrn][data-id=a][data-s="안내함"]');ck('안내함 처리',await pg.evaluate(()=>memById('a').rn.s==='안내함'&&!!memById('a').rn.f));
ck('오늘 할 일 중복 방지(스누즈)',await pg.evaluate(()=>snz('renew','a')));
await pg.click('[data-act=xrn][data-id=b][data-s="고민 중"]');ck('고민 중 처리',await pg.evaluate(()=>memById('b').rn.s==='고민 중'));
await pg.click('[data-act=xrn][data-id=c][data-s="거절"]');ck('거절 사유 창',/안 하시는 이유/.test(await pg.innerText('#dlg')));await pg.click('[data-act=xrej][data-w="가격 부담"]');
ck('거절 사유 저장·분포',await pg.evaluate(()=>memById('c').rn.why==='가격 부담')&&/가격 부담/.test(await pg.innerText('#dlg')));
await pg.click('[data-act=xrnf][data-f="고민 중"]');T=await pg.innerText('#dlg');ck('필터',/고민/.test(T)&&!/\n임박\n/.test('\n'+T));
await pg.click('[data-act=xrnf][data-f="all"]');await pg.click('[data-act=xsum][data-id=a]');T=await pg.inputValue('#xmt');ck('수업 요약',/누적 수업 25회/.test(T)&&/남은 수업/.test(T),T.split('\n').slice(0,4));await pg.click('#dlg [data-act=xrc]');
ck('템플릿 3종',await pg.evaluate(()=>['renew1','renew2','renew3'].every(k=>tplText(k,memById('a')).includes('임박님'))));
// 문자 큐
await pg.evaluate(()=>{memById('a').rn=null;memById('b').rn=null;memById('c').rn=null;closeDlg()});await pg.evaluate(()=>ACT.xq({dataset:{k:'rn'}}));ck('미안내 문자 큐',/문자 1\/\d/.test(await pg.innerText('#dlg')));
await pg.click('[data-act=xqnext][data-d="1"]');ck('문자 열면 안내함 처리',await pg.evaluate(()=>['안내함','고민 중'].includes(xRnCand()[0]&&xRnCand()[0].st.s)||D.members.some(m=>m.rn&&m.rn.s==='안내함')));
// 결제 저장 시 완료 처리
await pg.waitForTimeout(300);await pg.evaluate(()=>{closeDlg();payDlg('b')});await pg.evaluate(()=>{$('#f').elements.type.value='재등록'});await pg.click('[data-act=savePay]');
ck('재등록 결제 → 완료',await pg.evaluate(()=>memById('b').rn.s==='완료'));
await pg.evaluate(()=>closeDlg());await pg.evaluate(()=>memberDlg('a'));ck('회원 상세 재등록 상태',/재등록 상태/.test(await pg.innerText('#dlg')));
console.log('errors',errs,'fails',fails);await b.close();process.exit(fails||errs.length?1:0)})()
