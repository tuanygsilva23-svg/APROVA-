// Integridade 21.08. Diagnóstico sem mutação. A gravação exige revisão explícita.
const Integrity08=(()=>{
 const unique=a=>[...new Set(a)]
 const path=t=>String(t.group||t.path52?.join(' › ')||'').split(/\s*›\s*/).filter(Boolean)
 const title=v=>norm34(v).replace(/^(capitulo|secao|subsecao|titulo|livro) (unico|[ivxlcdm]+|\d+) /,'').replace(/^(da|das|do|dos) /,'')
 function law(t){
  const labels=[...path(t),t.t]
  for(const label of labels){
   const k=key182(label)
   if(k)return k
  }
  return key182(names[t.d]||'')
 }
 const active=(x,t)=>!t.contestId&&!(x.hiddenDisc100||[]).includes(t.d)&&!(x.purgedDisc111||[]).includes(t.d)
 // Cabeçalho da norma no concurso e artigos avulsos no Mestre.
 function matchHeading(x,t,pool){
  const key=law(t)
  if(!/^lc:\d+:\d+$/.test(key)||key182(t.t)!==key||title(t.t)!==title(path(t).at(-1)))return null
  const subject=v=>title(String(v).replace(/\b(?:lei\s+complementar|lc)\s*(?:n[º°o.]?\s*)?[\d.]+\s*\/\s*(?:\d{4}|\d{2})\b/ig,' '))
  const root=subject(t.t)
  if(!root)return null
  const members=x.topics.filter(a=>a.contestId===t.contestId&&a.d===t.d&&a.id!==t.id&&art182(a.t)&&path(a).some(v=>title(v)===title(t.t)))
  const refs=pool.filter(r=>art182(r.t)&&path(r).some(v=>key182(v)===key&&subject(v)===root))
  if(!refs.length||!members.length)return null
  const nums=new Set(refs.map(r=>art182(r.t)))
  if(refs.length!==pool.filter(r=>art182(r.t)).length||nums.size!==refs.length||members.length!==nums.size||
     new Set(members.map(r=>art182(r.t))).size!==nums.size||members.some(a=>!nums.has(art182(a.t))||a.lawKey182&&a.lawKey182!==key))
   return {why:'Artigos divergentes ou repetidos. Confira os dois cadastros.'}
  return {refs,why:'Mesma lei complementar, assunto e artigos no edital e no Mestre'}
 }
 function suggest(t,pool,x){
  if(!pool.length)return {why:'Norma não localizada no Mestre ativo. Confira a disciplina ou importe a legislação.'}
  if(new Set(pool.map(r=>r.d)).size!==1)return {why:'Norma em mais de uma disciplina. Confira a equivalência.'}
  const art=art182(t.t)
  if(art){
   const exact=pool.filter(r=>art182(r.t)===art)
   return exact.length===1?{refs:exact,why:'Mesmo artigo e norma'}:{why:'Artigo ausente ou repetido.'}
  }
  const label=title(t.t)
  const direct=pool.filter(r=>title(r.t)===label&&!art182(r.t))
  if(direct.length===1)return {refs:direct,why:'Mesmo título na norma'}
  const heading=matchHeading(x,t,pool)
  if(heading)return heading
  const groups=new Map()
  for(const r of pool){
   if(!art182(r.t))continue
   const p=path(r)
   for(let j=1;j<p.length;j++){
    const name=title(p[j]),key=p.slice(0,j+1).join(' › ')
    if(!groups.has(key))groups.set(key,{name,items:[]})
    groups.get(key).items.push(r)
   }
  }
  const candidates=[...groups.values()]
  let g=candidates.filter(v=>v.name===label),why='Título correspondente'
  if(!g.length&&label.includes(' e ')){
   const parts=label.split(' e ')
   const matches=parts.map(part=>candidates.filter(v=>v.name===part))
   if(matches.every(m=>m.length===1)){g=matches.flat();why='Títulos correspondentes'}
  }
  if(!g.length&&label.length>=6){
   const m=candidates.filter(v=>v.name.endsWith(' e da '+label)||v.name.endsWith(' e do '+label))
   if(m.length===1){g=m;why='Título mais amplo. Confira o alcance';}
  }
  if(!g.length||new Set(g.map(o=>o.name)).size!==g.length)return {why:'Título ausente ou ambíguo. Confira a hierarquia.'}
  const refs=unique(g.flatMap(o=>o.items))
  if(new Set(refs.map(r=>art182(r.t))).size!==refs.length)return {why:'Há artigos repetidos. Compare as versões.'}
  return {refs,why}
 }
 function scan(x){
  const all=new Set(x.topics.map(t=>t.id)),master=x.topics.filter(t=>active(x,t)),valid=new Set(master.map(t=>t.id))
  const problems=[],laws=new Map(),broken=[...x.logs,...x.plans].filter(r=>refs21(r).some(i=>!all.has(i)))
  const notes=(x.errorNotes||[]).filter(r=>r.topicId&&!all.has(r.topicId))
  for(const t of x.topics){
   const missing=(t.baseIds||[]).filter(i=>!valid.has(i))
   if(!missing.length)continue
   const k=law(t)
   if(k&&!laws.size)for(const m of master){
    const id=law(m)
    if(!laws.has(id))laws.set(id,[])
    laws.get(id).push(m)
   }
   const pool=laws.get(k)||[]
   const proposal=(!k||/:(municipal|estadual):$/.test(k)||!t.contestId||missing.length!==1||t.baseIds.length!==1||t.done)?
    {why:'Confira manualmente a norma, o progresso e os vínculos existentes.'}:suggest(t,pool,x)
   problems.push({t,missing,...proposal})
  }
  return {problems,broken,notes,groups:[...x.plans,...x.logs].filter(r=>groupInfo21(r)).length}
 }
 function repair(x,chosen){
  const copy=JSON.parse(JSON.stringify(x)),index=new Map(scan(copy).problems.map(r=>[r.t.id,r]))
  for(const selected of chosen){
   const row=index.get(selected.t.id)
   const ids=row?.refs?.map(t=>t.id)
   if(!ids?.length||canonical21(ids)!==canonical21(selected.refs.map(t=>t.id))||canonical21(row.missing)!==canonical21(selected.missing))throw Error('A base mudou. Confira novamente.')
   const t=row.t,c=copy.contests.find(o=>o.id===t.contestId)
   if(!c)throw Error('Concurso ausente.')
   if(c.rf20!=null&&t.rKey20){
    const k=c.rf20+'|'+t.rKey20,eq=copy.eq213??={}
    if(eq[k]?.some(i=>!row.missing.includes(i)&&!ids.includes(i)))throw Error('Já existe outra equivalência. Confira antes de continuar.')
    eq[k]=ids
   }
   t.baseIds=ids
   t.was213=!!t.done
   ;(copy.repairs08??=[]).push({topic:t.id,before:row.missing,after:ids,at:new Date().toISOString()})
  }
  return Backup21.validate(copy)
 }
 function cleanCopy(x){
  if(x.timer)throw Error('Finalize o cronômetro antes de criar a cópia.')
  const y=JSON.parse(JSON.stringify(x))
  y.logs=[];y.plans=[];delete y.undoPlan11;delete y.pair21
  for(const t of y.topics){
   t.done=false;t.q=false;t.reviews=[];t.review172=false
   delete t.was213;delete t.pending213
  }
  return Backup21.validate(y)
 }
 let view=[],busy=false
 function show(){
  const a=scan(s);view=a.problems
  const n=view.filter(r=>r.refs).length
  const sections=new Map()
  view.forEach((r,i)=>{
   const d=r.t.d
   if(!sections.has(d))sections.set(d,[])
   sections.get(d).push(i)
  })
  const table=[...sections].map(([d,indices])=>{
   const eligible=indices.filter(i=>view[i].refs).length
   const pending=indices.length-eligible
   const rows=indices.map(i=>{
    const {t,refs,why,missing}=view[i],c=s.contests.find(o=>o.id===t.contestId)
    const dest=refs?'<p>'+esc(names[refs[0].d])+'</p>'+unique(refs.map(r=>r.group)).map(g=>'<p>'+esc(g)+'</p>').join('')+esc(refs.map(r=>r.t).join(', ')):''
    return '<article style="border-left:3px solid '+(refs?'#ba9455':'#b64539')+';padding:7px;margin:6px 0;overflow-wrap:anywhere">'+
     (refs?'<input type="checkbox" aria-label="Selecionar '+esc(t.t)+'" data-fix08="'+i+'" style="float:left;margin-right:8px">':'')+
     '<details data-topic09><summary><b>'+esc(t.t)+'</b> · '+(refs?refs.length+' '+(refs.length===1?'item':'itens'):'Conferência manual')+'</summary><small>'+esc(c?.name||'Mestre')+'</small>'+
     (t.group&&t.group!==t.t?'<p>'+esc(t.group)+'</p>':'')+'<p><b>'+esc(why)+'</b></p>'+dest+'<details><summary>Referência anterior</summary>'+esc(missing.join(', '))+'</details></details></article>'
   }).join('')
   return '<section data-disc09 style="padding:9px;margin:8px 0;border:1px solid #b9a37d80;border-radius:8px"><details data-list09><summary><b>'+esc(names[d]||'Sem disciplina')+'</b> · <span data-total09 '+(eligible?'':'hidden')+'>0 de '+eligible+' selecionadas</span>'+(pending?(eligible?' · ':'')+pending+' para conferir manualmente':'')+'</summary>'+
    '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px">'+
    (eligible?'<button data-op08="selectDisc">Selecionar tudo na disciplina</button><button data-op08="clearDisc">Desmarcar disciplina</button>':'')+
    '<button data-op08="openDisc">Expandir todos os assuntos</button><button data-op08="closeDisc">Recolher todos os assuntos</button></div>'+rows+'</details></section>'
  }).join('')
  $('v21history').innerHTML='<h3>Integridade da base</h3><p>'+view.length+(view.length===1?' conteúdo com vínculo ausente · ':' conteúdos com vínculo ausente · ')+n+(n===1?' sugestão · ':' sugestões · ')+(view.length-n)+' para conferir manualmente</p><p>'+a.broken.length+' registros ou blocos com referência ausente · '+a.notes.length+' anotações sem referência válida · '+a.groups+' blocos agrupados</p>'+
  '<details '+(view.length?'open':'')+'><summary>Revisar vínculos ('+view.length+')</summary><p>Confira os artigos antes de selecionar. O progresso dos conteúdos vinculados poderá ser compartilhado.</p>'+
  (n?'<button data-op08="all">Selecionar em todas as disciplinas</button> <button data-op08="none">Desmarcar todas</button> ':'')+table+
  (n?'<button class="m164primary" data-op08="apply">Aplicar selecionados (0)</button>':'')+'</details>'+
  '<details><summary>Preparar cópia sem testes</summary><p>Gera outro arquivo sem sessões, questões registradas, calendário, revisões dos tópicos nem progresso. Mantém concursos, conteúdos, configurações e Caderno de Erros, inclusive as revisões habilitadas das anotações. A base aberta permanece intacta.</p><button data-op08="clean">Baixar cópia sem testes</button></details>'
 }
 const boxes=()=>[...document.querySelectorAll('[data-fix08]')]
 const picked=()=>boxes().filter(b=>b.checked).map(b=>view[+b.dataset.fix08])
 function updateDisc(group,cmd){
  if(cmd==='selectDisc'||cmd==='clearDisc'){
   for(const box of group.querySelectorAll('[data-fix08]'))box.checked=cmd==='selectDisc'
  }else{
   for(const item of group.querySelectorAll('[data-topic09]'))item.open=cmd==='openDisc'
  }
 }
 function count(){
  for(const group of document.querySelectorAll('[data-disc09]')){
   const options=[...group.querySelectorAll('[data-fix08]')]
   group.querySelector('[data-total09]').textContent=options.filter(b=>b.checked).length+' de '+options.length+' selecionadas'
  }
  const b=document.querySelector('[data-op08="apply"]');if(b)b.textContent='Aplicar selecionados ('+picked().length+')'}
 document.addEventListener('change',e=>{if(e.target.matches?.('[data-fix08]'))count()})
 document.addEventListener('click',async e=>{
  const cmd=e.target.closest?.('[data-op08]')?.dataset.op08
  if(!cmd||busy)return
  busy=true
  try{
   if(['selectDisc','clearDisc','openDisc','closeDisc'].includes(cmd)){updateDisc(e.target.closest('[data-disc09]'),cmd);count();return}
   if(cmd==='all'||cmd==='none'){for(const b of boxes())b.checked=cmd==='all';count();return}
   if(cmd==='clean'){
    if(await ask18('Gerar um arquivo separado sem atividades e progresso? Seus dados atuais não serão alterados.'))Backup21.exportClean(cleanCopy(s))
    return
   }
   const chosen=picked()
   if(!chosen.length)return notify21('Selecione pelo menos uma sugestão.')
   if(s.timer)throw Error('Finalize o cronômetro.')
   if(!await backupChoice11('Vincular '+chosen.length+' conteúdo(s) ao Mestre e reabrir o aplicativo?','Aplicar vínculos'))return
   if(!persist16())throw Error('Não foi possível salvar a base atual.')
   const before=JSON.stringify(s),out=repair(s,chosen)
   if(!await storage187.flush(before)||JSON.stringify(s)!==before)throw Error('A gravação mudou ou está pendente. Confira novamente.')
   await storage187.replace(JSON.stringify(out))
  }catch(err){notify21(err.message)}finally{busy=false}
 })
 return {show,scan,repair,cleanCopy,updateDisc}
})()

// Bloqueia exclusões com dependências reais antes de qualquer alteração.
function protected08(rows,x=s){
 const ids=new Set(rows.map(t=>t.id))
 const uses=x.topics.filter(t=>!ids.has(t.id)&&t.baseIds?.some(i=>ids.has(i))).length
 const notes=(x.errorNotes||[]).filter(n=>refs21(n).some(id=>ids.has(id))).length
 const manual=Object.values(x.eq213||{}).filter(a=>Array.isArray(a)&&a.some(i=>ids.has(i))).length
 if(!uses&&!notes&&!manual)return false
 notify21('Exclusão interrompida. Dependências encontradas em '+uses+' conteúdo(s), '+manual+' equivalência(s) e '+notes+' anotação(ões). Revise os vínculos primeiro.')
 return true
}
