

// V18.34: discipline labels are scoped to the contest and section.
function label1834(v){v=String(v||'').trim();if(v!==v.toLocaleUpperCase('pt-BR'))return v;const sig=new Set('CF CRFB ADCT LGPD LAI LRF AFO RLM LODF LOAS SUAS RIDE TCDF TCU COFEN CONFEF CREF CONFEA IA TI DF STF STJ INSS PDF SQL GED PDPM'.split(' '));let i=0;return v.replace(/[\p{L}]+/gu,w=>{let n=i++;if(sig.has(w))return w;let a=w.toLocaleLowerCase('pt-BR');return n&&/^(a|o|as|os|de|da|do|das|dos|e|em|para|por|com|somente)$/.test(a)?a:a[0].toLocaleUpperCase('pt-BR')+a.slice(1)});}
function aliasKey1834(section,d){return JSON.stringify([norm61(section||''),norm61(d)]);}
function labelFor1834(c,r){return c.discLabels1834?.[aliasKey1834(r.section,r.d)]||label1834(r.d);}
function normalize1834(c){let changed=false, map=new Map(), out=[];for(let r of c.program96||[]){let v=labelFor1834(c,r);if(v!==r.d){r.d=v;changed=true;}let k=JSON.stringify([r.section||'',r.d,r.p,r.num||'']);if(r.k!==k){r.k=k;changed=true;}let prev=map.get(k);if(prev){prev.ids=[...new Set([...prev.ids,...r.ids])];changed=true;}else{map.set(k,r);out.push(r);}}if(c.program96)c.program96=out;for(let t of s.topics.filter(t=>t.contestId===c.id&&t.key18)){try{let a=JSON.parse(t.key18),v=labelFor1834(c,{section:a[0],d:a[1]});if(v!==a[1]){a[1]=v;t.key18=JSON.stringify(a);changed=true;}}catch(e){}}let draft=s.importDraft77?.[c.id];for(let r of draft?.rows||[]){let v=labelFor1834(c,r);if(v!==r.d){r.d=v;changed=true;}}return changed;}
function rename1834(c,section,old,v){
 const ix=names.findIndex(n=>norm61(n)===norm61(old))
 if(ix>=0&&!names.some((n,j)=>j!==ix&&norm61(n)===norm61(v))&&(c.program96||[]).some(r=>r.section===section&&norm61(r.d)===norm61(old)&&r.ids?.some(id=>+topicById(id)?.d===ix))){
 s.discNames100??={};s.discNames100[ix]=v;s.discAliases100??={};s.discAliases100[old]=ix;names[ix]=v
 }
 let key=aliasKey1834(section,old);c.discLabels1834??={};for(let k of Object.keys(c.discLabels1834)){let a=JSON.parse(k);if(a[0]===norm61(section||'')&&norm61(c.discLabels1834[k])===norm61(old))c.discLabels1834[k]=v;}c.discLabels1834[key]=v;for(let r of c.program96||[]){if(aliasKey1834(r.section,r.d)===key&&r.originalDisc)c.discLabels1834[aliasKey1834(section,r.originalDisc)]=v;}if(c.block97&&Object.hasOwn(c.block97,old)){c.block97[v]=c.block97[old];delete c.block97[old];}if(c.checked96){for(let k of Object.keys(c.checked96)){if(k.endsWith('|'+old)){c.checked96[k.slice(0,-old.length)+v]=c.checked96[k];delete c.checked96[k];}}}normalize1834(c);}
const editBefore1834=edit181;edit181=function(i,j,kind){if(kind!=='d')return editBefore1834(i,j,kind);let c=s.contests[i],r=draft77(i).rows[j];if(!r)return;let v=prompt('Novo nome',r.d);if(!v?.trim())return;v=v.trim();rename1834(c,r.section,r.d,v);store77();render();render84(i);};
const draftBefore1834=draft77;draft77=function(i){let a=draftBefore1834(i),c=s.contests[i];if(c)for(let r of a.rows||[])r.d=labelFor1834(c,r);return a;};
const recordBefore1834=record96;record96=function(c,x,id){return recordBefore1834(c,{...x,d:labelFor1834(c,x)},id);};
const commitBefore1834=commit61;commit61=function(i,patch){normalize1834(s.contests[i]);return commitBefore1834(i,patch);};
const rowsBefore1834=rows96;rows96=function(c){return rowsBefore1834(c).map(r=>({...r,d:labelFor1834(c,r)}));};
// Existing duplicate cards: merge only when the complete set of syllabus paths matches.
function repairLabels1834(c){let groups=new Map();for(let r of c.program96||[]){let k=aliasKey1834(r.section,r.d);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r);}let a=[...groups.values()];for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){let x=a[i],y=a[j];if(norm61(x[0].section)!==norm61(y[0].section))continue;let sig=z=>JSON.stringify([...new Set(z.map(r=>JSON.stringify([r.p,r.num||''])))].sort());if(sig(x)!==sig(y))continue;let nx=norm61(x[0].d),ny=norm61(y[0].d);let known=(u,v)=>(u==='rlm'&&v==='raciocinio logico e matematica')||(u==='atualidades discursiva'&&v.startsWith('atualidades somente para a prova discursiva'));if(known(nx,ny))rename1834(c,y[0].section,y[0].d,x[0].d);else if(known(ny,nx))rename1834(c,x[0].section,x[0].d,y[0].d);}normalize1834(c);}
for(let c of s.contests)repairLabels1834(c);persist16();render();

