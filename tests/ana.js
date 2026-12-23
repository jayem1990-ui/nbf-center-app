// 분석 화면의 글 + 칸을 하나씩 눌러 연 창의 글을 모두 모아요
module.exports=pg=>pg.evaluate(()=>{let t=document.querySelector('#view').innerText;[...document.querySelectorAll('[data-act=xan]')].forEach(b=>{b.click();document.querySelectorAll('#xanp details').forEach(d=>d.open=true);t+='\n'+document.querySelector('#xanp').innerText});closeDlg();return t});
