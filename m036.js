
// Stable discipline indices: removal from the master is reversible, not destruction of history.
function renameDisc100(d){let old=names[d],v=prompt('Novo nome da disciplina:',old);if(v===null||!v.trim())return;v=v.trim();if(names.some((n,i)=>i!==d&&norm61(n)===norm61(v)&&!(s.purgedDisc111||[]).some(x=>+x===i)))return notify21('Já existe uma disciplina com esse nome.');s.discNames100??={};s.discNames100[d]=v;s.discAliases100??={};s.discAliases100[old]=d;names[d]=v;
for(const c of s.contests){
 const sections=new Set((c.program96||[]).filter(r=>norm61(r.d)===norm61(old)&&r.ids?.length&&r.ids.every(id=>+topicById(id)?.d===+d)).map(r=>r.section))
 for(const section of sections)rename1834(c,section,old,v)
}
if(!persist16()){names[d]=old;delete s.discNames100[d];return}render()}
async function removeDisc100(d){if(!await ask18('Excluir '+names[d]+' da visualização do Edital Mestre? Os conteúdos, históricos e vínculos serão preservados. Você poderá restaurar a disciplina.'))return;s.hiddenDisc100=[...new Set([...(s.hiddenDisc100||[]),d])];save()}
function restoreDisc100(d){s.hiddenDisc100=(s.hiddenDisc100||[]).filter(x=>x!==d);save()}
const hierarchyBefore100=hierarchy52;hierarchy52=function(){let h=hierarchyBefore100();let hidden=(s.hiddenDisc100||[]).filter(d=>!(s.purgedDisc111||[]).includes(Number(d)));if(!hidden.length)return h;return h+'<div class="card"><details><summary>Disciplinas excluídas do Edital Mestre ('+hidden.length+')</summary>'+hidden.map(d=>`<div class="v16row">${esc(names[d]||'Disciplina')} <button onclick="restoreDisc100(${d})">Restaurar</button> <button class="purge113" title="Excluir definitivamente" onclick="purgeDisc111(${d})"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M5 6l1 14h12l1-14M10 10v6M14 10v6"/></svg> Definitivo</button></div>`).join('')+'</details></div>'};
const exclusiveBefore100=exclusiveDisc61;exclusiveDisc61=function(d){return (s.hiddenDisc100||[]).includes(d)||exclusiveBefore100(d)};
const discBefore100=disc75;disc75=function(n){let i=discBefore100(n);if(i>=0)return i;let k=Object.keys(s.discAliases100||{}).find(x=>norm61(x)===norm61(n));return k===undefined?-1:s.discAliases100[k]};
const renderBefore100=flow21.current("render");flow21.use("render","36-2332",function(){for(let [d,n] of Object.entries(s.discNames100||{}))if(names[d]!==undefined)names[d]=n;renderBefore100()});
