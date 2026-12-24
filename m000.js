
function activeDisc107(fn){return Array.from(names,(n,i)=>({n,i})).filter(x=>!(s.hiddenDisc100||[]).some(d=>Number(d)===x.i)).sort((a,b)=>a.n.localeCompare(b.n,"pt-BR",{sensitivity:"base",numeric:true})).map(x=>fn(x.n,x.i));}

