(function(){
 const name='Radar de Concursos',radarPage=menus.length;
 menus.push(name);
 const glyphs=[
  '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="3"/><path d="M12 12l7-7"/>',
  '<path d="M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4"/>',
  '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>'
 ];
 const icon=(i)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[i]+'</svg>';
 let tab=0;
 const tabs=['Radar e Multi-Foco','Comparador de Editais','Tópicos Compartilhados'];
 const active=()=>page===radarPage;
 const title=c=>c.name||c.org||'Concurso sem nome';
 const validDate=d=>/^\d{4}-\d{2}-\d{2}$/.test(d||'')&&Number.isFinite(Date.parse(d));
 const days=d=>Math.round((Date.parse(d)-Date.parse(today()))/86400000);
 const plural=(n,one,many)=>n+' '+(n===1?one:many);
 const contestAction=(i,section)=>{if(!s.contests[i])return;contestEdit=null;cOpen=i;cTab=section;go(7)};
 function radarCards(){
  const entries=s.contests.map((c,i)=>({c,i})).sort((a,b)=>(validDate(a.c.examDate)?a.c.examDate:'9999').localeCompare(validDate(b.c.examDate)?b.c.examDate:'9999'));
  const selected=new Set(focusIds52().map(String));
  return '<div class="rad21bar"><h2>Meus concursos</h2><button type="button" onclick="radarPlus21.contests()">Gerenciar concursos</button></div>'+
    (entries.length?'<div class="rad21stats"><span><b>'+entries.length+'</b> cadastrados</span><span><b>'+selected.size+'</b> no foco atual</span></div><div class="rad21cards">'+entries.map(({c,i})=>{
      const rows=rows96(c),finished=rows.filter(done96).length,d=validDate(c.examDate)?days(c.examDate):null,focused=selected.has(String(c.id)),percent=rows.length?Math.round(finished/rows.length*100):null;
      return '<article class="rad21card"><div class="rad21bar"><h3>'+esc(title(c))+'</h3>'+(focused?'<span class="rad21tag">No foco</span>':'')+'</div>'+
       '<p>'+esc([c.role,c.board].filter(Boolean).join(' · ')||'Cargo e banca a confirmar')+'</p>'+
       '<div class="rad21meta"><span><b>Prova</b> '+(d===null?'A confirmar':esc(brDate(c.examDate)))+'</span><span>'+(d===null?'':d<0?'Data passada':d===0?'Hoje':plural(d,'dia','dias')+' restantes')+'</span></div>'+
       '<p class="rad21status">'+esc(c.status||'A acompanhar')+'</p>'+
       (percent===null?'<small>Conteúdo programático ainda não cadastrado.</small>':'<div class="rad21meta"><small>'+finished+' de '+rows.length+' itens finalizados</small><b>'+percent+'%</b></div><progress aria-label="Progresso do edital" value="'+percent+'" max="100"></progress>')+
       '<div class="rad21actions"><button type="button" onclick="radarPlus21.open('+i+',\'Edital\')">Ver edital</button>'+focusPanel61(c,i)+'</div></article>';
     }).join('')+'</div>':'<p class="rad21empty">Nenhum concurso cadastrado. Importe um edital em Meus concursos para começar.</p>');
 }
 // Only show shared topics with an existing explicit identity/base link. Similar text is not proof of equivalence.
 function linkedTopics(){
  const baseById=new Map(s.topics.filter(t=>!t.contestId).map(t=>[String(t.id),t])),shared=new Map();
  for(const c of s.contests){
   const cid=String(c.id);
   for(const t of linked96(c)){
    const baseIds=Array.isArray(t.baseIds)?t.baseIds.map(String).filter(k=>baseById.has(k)):[];
    const keys=baseById.has(String(t.id))?[String(t.id)]:baseIds.length===1?baseIds:[];
    // A many-to-many mapping can represent only part of a topic, and is not automatically equivalent.
    for(const k of keys){
     if(!shared.has(k))shared.set(k,{topic:baseById.get(k),owners:new Map()});
     shared.get(k).owners.set(cid,c);
    }
   }
  }
  return [...shared.values()].filter(x=>x.owners.size>=2);
 }
 function sharedView(){
  if(s.contests.length<2)return '<p class="rad21empty">Cadastre pelo menos dois concursos com conteúdo programático para consultar os tópicos compartilhados.</p>';
  const shared=linkedTopics(),group=new Map();
  for(const entry of shared){
   const d=names[entry.topic.d]||'Sem disciplina';
   if(!group.has(d))group.set(d,[]);
   group.get(d).push(entry);
  }
  return '<div class="rad21bar"><h2>Tópicos vinculados à mesma base</h2><button type="button" onclick="radarPlus21.tab(1)">Comparar editais</button></div>'+
   '<p class="rad21note">Exibe vínculos registrados em dois ou mais concursos. Semelhanças de texto e vínculos múltiplos precisam de conferência no comparador.</p>'+
   (shared.length?'<div class="rad21stats"><span><b>'+shared.length+'</b> tópicos compartilhados</span><span><b>'+group.size+'</b> disciplinas</span></div>'+
     [...group.entries()].sort(([a],[b])=>a.localeCompare(b,'pt-BR')).map(([d,list])=>'<details class="rad21group"><summary>'+esc(d)+' · '+list.length+'</summary><ul>'+list.sort((a,b)=>path83(a.topic).join(' › ').localeCompare(path83(b.topic).join(' › '),'pt-BR')).map(({topic,owners})=>'<li><b>'+esc(path83(topic).join(' › '))+'</b><small>'+esc([...owners.values()].map(title).join(' · '))+'</small></li>').join('')+'</ul></details>').join(''):'<p class="rad21empty">Ainda não há vínculos comuns confirmados na base. Compare os editais para conferir as correspondências por tema.</p>');
 }
 function renderRadar(){
  const nav=$('nav'),view=$('view');
  if(nav){
   const label=b=>b.title||b.querySelector('.navtext')?.textContent||b.textContent;
   let btn=[...nav.querySelectorAll('button')].find(b=>label(b).trim()===name);
   if(!btn)btn=document.createElement('button');
   btn.type='button';btn.title=name;btn.id='radarNav21';btn.onclick=()=>go(radarPage);btn.classList.toggle('active',active());
   btn.innerHTML='<span class="navicon">'+icon(0)+'</span><span class="navtext">'+name+'</span>';
   const after=[...nav.querySelectorAll('button')].find(b=>label(b).trim()==='Meus concursos');
   if(after)after.after(btn);else nav.append(btn);
  }
  if(!active()||!view)return;
  view.innerHTML='<div class="rad21"><h1>'+name+'</h1><div class="rad21tabs" role="group" aria-label="Módulos do Radar">'+tabs.map((label,i)=>'<button type="button" aria-pressed="'+(i===tab)+'" onclick="radarPlus21.tab('+i+')">'+icon(i)+'<span>'+label+'</span></button>').join('')+'</div><section id="rad21body">'+(tab===0?radarCards():tab===1?cmp69.radarHtml():sharedView())+'</section></div>';
 }
 window.radarPlus21={active,tab(n){if(n>=0&&n<tabs.length){tab=n;render()}},open:contestAction,contests(){contestEdit=null;cOpen=-1;go(7)},linkedTopics};
 const old=flow21.current('render');flow21.use('render','radar-21',function(...args){const result=old.apply(this,args);renderRadar();return result});
 if(new URLSearchParams(location.search).get('radar')==='1')page=radarPage;
})();
