

function reconcileLinks1833(c){
 const rows=c.program96||[], originals=rows.filter(r=>r.num), norm=v=>norm61(v||''), prefix=(a,b)=>b.length<=a.length&&b.every((x,i)=>norm(x)===norm(a[i]));
 const cache=new Map(), source=k=>{if(!cache.has(k))cache.set(k,source182(k));return cache.get(k)};
 const out=[], seen=new Map();let changes=0, pending=0;
 for(const r of rows){
  if(r.num){out.push(r);continue;}
  for(const id of r.ids||[]){const t=topicById(id);let p=r.p.slice();
   if(t?.contestId===c.id&&t.lawKey182&&t.article182){
    const candidates=originals.filter(o=>norm(o.section)===norm(r.section)&&norm(o.d)===norm(r.d)&&prefix(r.p,o.p)&&o.p.length<r.p.length).sort((a,b)=>b.p.length-a.p.length);
    const a=source(t.lawKey182).filter(x=>art182(x.t)===t.article182);
    if(candidates.length&&a.length===1){const ap=path52(a[0]),at=ap.findIndex(x=>key182(x)===t.lawKey182);p=[...candidates[0].p,...ap.slice(at>=0?at+1:0).filter(x=>x!==a[0].t),a[0].t];if(JSON.stringify(p)!==JSON.stringify(r.p))changes++;setPath52(t,p.slice(0,-1));}else if(candidates.length)pending++;
   }
   const k=JSON.stringify([r.section||'',r.d,p,r.num||'']);let existing=seen.get(k);if(existing){if(!existing.ids.includes(id))existing.ids.push(id);else changes++;}else{existing={...r,k,p,ids:[id]};seen.set(k,existing);out.push(existing);}
  }
 }
 c.program96=out;
 // Restricted contract oversight: explicit article 117 only; keep original syllabus text.
 for(const r of originals){let leaf=r.p.at(-1)||'';if(key182(leaf)!=='lei:14133:21'||!/nos temas indicados/i.test(leaf)||!/fiscaliza[cç][aã]o administrativa de contratos/i.test(leaf))continue;let a=source('lei:14133:21').filter(x=>art182(x.t)==='117');let parent=r.ids.map(topicById).find(Boolean);if(a.length!==1||!parent){pending++;continue;}let t=s.topics.find(t=>t.contestId===c.id&&t.d===parent.d&&t.lawKey182==='lei:14133:21'&&t.article182==='117');if(!t){t={id:uid16(),d:parent.d,t:a[0].t,done:false,q:false,reviews:[],contestId:c.id,lawKey182:'lei:14133:21',article182:'117'};s.topics.push(t);changes++;}let ap=path52(a[0]),at=ap.findIndex(x=>key182(x)==='lei:14133:21');let p=[...r.p,...ap.slice(at>=0?at+1:0),t.t];setPath52(t,p.slice(0,-1));let before=c.program96.length;record96(c,{...r,p,num:''},t.id);if(c.program96.length>before)changes++;c.linked=[...new Set([...(c.linked||[]),t.id])];}
 return {changes,pending};
}
refreshLinks1812=async function(i=null){let c=i===null?null:s.contests[i];if(i!==null&&!c)return;if(!await message1838('Atualizar vínculos e substituir caminhos antigos pela estrutura atual do Edital Mestre? Os registros de estudo serão preservados.','confirm'))return;let snapshot=JSON.stringify(s),n=0,p=0;try{window.refreshTarget1812=c?.id||null;expand186(false);for(let x of c?[c]:s.contests){let r=reconcileLinks1833(x);n+=r.changes;p+=r.pending;}if(!persist16())throw Error('Falha ao salvar');}catch(e){Object.assign(s,JSON.parse(snapshot));persist16();await message1838('Não foi possível concluir: '+e.message);return;}finally{window.refreshTarget1812=null;}render();await message1838(n+' ajustes de vínculos. '+p+' referências sem correspondência única mantidas para conferência. Nenhum concurso excluído.');};

