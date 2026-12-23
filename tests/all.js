// 홈(접힌 것 펼침) + 회원 탭 + 「회원 관리」 칸을 하나씩 연 창의 글을 모두 모아요. 끝나면 홈으로 돌아와요.
module.exports=pg=>pg.evaluate(()=>{const tx=()=>{document.querySelectorAll('#view details,#dlg details').forEach(d=>d.open=true);return document.querySelector('#view').innerText};ui.hf=true;ui.tab='home';render();let t=tx();ui.tab='mem';render();t+='\n'+tx();
 const n=document.querySelectorAll('#xmg [data-act=xpd]').length;for(let i=0;i<n;i++){document.querySelectorAll('#xmg [data-act=xpd]')[i].click();document.querySelectorAll('#dlg details').forEach(d=>d.open=true);t+='\n'+document.querySelector('#dlg').innerText;closeDlg()}
 ui.tab='home';render();return t});
