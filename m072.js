
// 17.23: aliases scoped by discipline and complete component coverage.
const clean22=v=>clean1720(String(v)).replace(/\b(or\s+ganiza|admin\s+istrativ|admini\s+strativ|cono\s+ta|geomé\s+tric)/gi,m=>m.replace(/\s/g,'')).replace(/e\s*-\s*mail/gi,'e-mail');
const key22=v=>k1720(clean22(v));
const displayBefore22=display21; // canonical names applied at consolidation
const rowsBefore22=rows96;rows96=function(c){return rowsBefore22(c).map(r=>({...r,d:/^(?:noções de )?informática(?:\s*\(|$)/i.test(r.d)?'Informática':r.d}));};
const parseBefore22=flow21.current("parse75");flow21.use("parse75","72-555",function(raw){return parseBefore22(clean22(raw)).map(x=>({...x,originalDisc:x.originalDisc||x.d}));});

const commitBefore22=commit61;commit61=function(i,patch){let c=s.contests[i],d=draft77(i),before=structuredClone(d.rows||[]);commitBefore22(i,patch);let remaining=new Set((d.rows||[]).map(x=>JSON.stringify([x.section,x.d,x.num,x.p])));let archive=c.diagnostic22??=[];for(let x of before){let k=JSON.stringify([x.section,x.d,x.num,x.p]);if(!remaining.has(k)&&x.use&&x.mode!=='pending'&&!archive.some(y=>JSON.stringify([y.section,y.d,y.num,y.p])===k))archive.push({...x,saved22:true});}persist16();if(cTab==='Edital')render84(i,false);};
const renderBefore22=render84;render84=function(i,fresh){renderBefore22(i,fresh);let c=s.contests[i],d=draft77(i),p=$('preview61')?.querySelector('p');if(p&&c.diagnostic22?.length){let n=c.diagnostic22.length,m=(d.rows||[]).length;for(let node of p.childNodes)if(node.nodeType===3){node.textContent=(n+m)+' assuntos no edital · '+n+' salvos · '+m+' pendentes. ';break;}}};
