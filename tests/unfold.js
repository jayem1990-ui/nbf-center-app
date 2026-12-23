module.exports=p=>p.addInitScript(()=>{new MutationObserver(()=>document.querySelectorAll('details.xmore:not([open])').forEach(d=>d.open=true)).observe(document,{childList:true,subtree:true})});
