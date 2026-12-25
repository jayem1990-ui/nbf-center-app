// 한 앱 껍데기(one.html): 두 앱을 한 화면에서 오가기. 수업노트는 다른 저장소라 여기서는 센터 쪽과 전환만 확인
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));let fails=0;const ck=(n,c)=>{if(!c){fails++;console.log('FAIL',n)}};
await pg.route('**/nbf-class/**',r=>r.fulfill({status:200,contentType:'text/html',body:'<p>수업노트 자리</p>'}));await pg.goto('file:///home/user/nbf-center-app/one.html#ctr');await pg.waitForTimeout(700);const f=pg.frameLocator('#f_ctr');
ck('매출 쪽이 열림',await pg.getAttribute('#sw [data-k=ctr]','aria-pressed')==='true'&&await f.locator('#nav [data-t=rev]').count()===1);
ck('수업 쪽은 누르기 전에는 안 불러옴',!(await pg.getAttribute('#f_cls','src')));
await f.locator('#nav [data-t=rev]').click();await pg.click('#sw [data-k=cls]');ck('수업 쪽으로 전환',await pg.getAttribute('#f_cls','src')==='../nbf-class/'&&await pg.evaluate(()=>document.querySelector('#f_ctr').hidden));
await pg.click('#sw [data-k=ctr]');ck('돌아와도 보던 화면 그대로',await f.locator('#nav [data-t=rev][aria-selected=true]').count()===1);
ck('껍데기는 마지막 본 쪽만 기억',await pg.evaluate(()=>localStorage.getItem('nbf_one_tab')==='ctr'));
const src=require('fs').readFileSync('/home/user/nbf-center-app/one.html','utf8');ck('바깥으로 보내는 코드 없음',!/fetch\(|XMLHttpRequest|https?:\/\//.test(src));
console.log('errors',JSON.stringify(errs),'fails',fails);await b.close()})()
