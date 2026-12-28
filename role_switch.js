// V21.14 — selectable, document-backed roles; keep the contest identity and study history.
(function(){
 const same=(a,b)=>norm61(String(a||''))===norm61(String(b||''));
 const norm=x=>norm61(String(x||''));
 const owner=c=>'role-history:'+String(c.id);
 const keys=['salary','fee','vacancies','requirements','workload','examTime','examPlace','minimums','benefits'];
 function rolesFrom(raw){
  const numbered=editalLayout21.roleProgram(raw,'');
  if(numbered?.roles?.length)return numbered.roles;
  if(numbered?.error)return [];
  return editalPlus21.findRoleProgram(raw,'')?.roles||editalCore15.roleNames(raw);
 }
 // One compact source per contest, kept in a separate browser database, not in the backup.
 // Only the requested role is parsed. The popup keeps the original text temporarily in memory.
 function catalog(pages,numbers){
  const roles=[...new Set(rolesFrom(pages.join('\n')))];
  if(!roles.length||roles.length>40)return null;
  return {version:2,roles,pages,numbers:numbers||pages.map((_,i)=>i+1)};
 }
 function describe(source){return {version:2,roles:source.roles.slice()}}
 function entry(source,role){
  if(!source.roles.includes(role))throw Error('Selecione um cargo identificado no PDF.');
  const job={role},program=choose179(source.pages.join('\n'),{},job);
  if(!job.programInfo||!same(job.programInfo.role,role))throw Error('Não foi possível delimitar este cargo com segurança.');
  const {values,sources,schedule,evidence,issues}=extract1710(source.pages,role);
  for(const k in sources)sources[k]=source.numbers[sources[k]-1]||sources[k];
  return {role:job.programInfo.role,program,values:{...values,role:job.programInfo.role},sources,evidence,issues,numbers:source.numbers,schedule:editalLayout21.mapSchedule(schedule,source.numbers)};
 }
 const dbName='aprova-role-source21',storeName='edital';
 function openDB(){return new Promise((resolve,reject)=>{
  if(typeof indexedDB==='undefined')return reject(Error('Armazenamento de fonte indisponível.'));
  const req=indexedDB.open(dbName,1);req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(storeName))req.result.createObjectStore(storeName)};
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error||Error('Não foi possível abrir o armazenamento.'));req.onblocked=()=>reject(Error('Armazenamento ocupado.'));
 })}
 async function encode(source){
  const blob=new Blob([JSON.stringify(source)],{type:'application/json'});
  if(typeof CompressionStream==='function'&&typeof Response==='function'){
   try{return {gzip:true,data:await new Response(blob.stream().pipeThrough(new CompressionStream('gzip'))).blob()}}catch(e){}
  }
  return {gzip:false,data:blob};
 }
 async function decode(record){
  if(!record)return null;let text;
  if(record.gzip){if(typeof DecompressionStream!=='function')throw Error('Reabra o PDF neste navegador.');text=await new Response(record.data.stream().pipeThrough(new DecompressionStream('gzip'))).text()}
  else text=await record.data.text();
  const source=JSON.parse(text);if(!usable(source))throw Error('Fonte anterior incompatível. Selecione o PDF novamente.');
  return source;
 }
 async function sourceOp(id,mode,record){
  const db=await openDB();
  try{return await new Promise((resolve,reject)=>{
   const tx=db.transaction(storeName,mode==='get'?'readonly':'readwrite'),os=tx.objectStore(storeName);
   let req=mode==='get'?os.get(String(id)):mode==='put'?os.put(record,String(id)):os.delete(String(id));
   tx.oncomplete=()=>resolve(req.result);tx.onerror=()=>reject(tx.error||Error('Falha no armazenamento local.'));tx.onabort=()=>reject(tx.error||Error('Gravação interrompida.'));
  })}finally{db.close()}
 }
 async function store(id,source){if(!usable(source))return null;await sourceOp(id,'put',await encode(source));return describe(source)}
 async function retrieve(id){return decode(await sourceOp(id,'get'))}
 async function discard(id){return sourceOp(id,'delete')}
 function entryRows(entry){
  if(!entry||typeof entry.program!=='string'||typeof entry.role!=='string')throw Error('Selecione um cargo identificado no edital.');
  const marker=entry.program.match(/^CONTEÚDO PROGRAMÁTICO\s*[–—-]\s*([^\n]+)/i);
  if(!marker||!same(marker[1],entry.role))throw Error('O texto não corresponde ao cargo selecionado.');
  const rows=parse75(entry.program).filter(r=>r.p?.length&&applicable1712(r,{role:entry.role}));
  if(!rows.length)throw Error('Nenhum conteúdo reconhecido para o cargo selecionado.');
  return rows;
 }
 const contentKey=r=>JSON.stringify([norm(r.section),norm(r.d),r.p.map(norm)]);
 const topicKey=r=>JSON.stringify([r.section||'',r.d,r.num||'',r.p]);
 function topicSignature(t){
  if(t.roleSignature14)return t.roleSignature14;
  try{const [section,d,num,p]=JSON.parse(t.key18);if(Array.isArray(p))return contentKey({section,d,p})}catch(e){}
  return '';
 }
 function prepare(c,entry,source){
  const rows=entryRows(entry),current=s.topics.filter(t=>String(t.contestId)===String(c.id)),archived=s.topics.filter(t=>t.contestId===owner(c)),used=new Set(),byKey=new Map(),byContent=new Map(),oldRows=new Map();for(const r of c.program96||[])for(const id of r.ids||[])if(r.p?.length)oldRows.set(String(id),r);
  for(const t of [...current,...archived]){
   if(t.key18){if(!byKey.has(t.key18))byKey.set(t.key18,[]);byKey.get(t.key18).push(t)}
   const k=topicSignature(t)||(oldRows.has(String(t.id))?contentKey(oldRows.get(String(t.id))):'');if(k){if(!byContent.has(k))byContent.set(k,[]);byContent.get(k).push(t)}
  }
  const matches=rows.map(r=>{
   let candidates=(byKey.get(topicKey(r))||[]).filter(t=>!used.has(t.id));
   if(!candidates.length)candidates=(byContent.get(contentKey(r))||[]).filter(t=>!used.has(t.id));
   if(candidates.length===1||candidates.length>1&&candidates.filter(t=>String(t.contestId)===String(c.id)).length===1){
    const t=candidates.find(t=>String(t.contestId)===String(c.id))||candidates[0];used.add(t.id);return t;
   }
   return null;
  });
  const retired=current.filter(t=>!used.has(t.id)),ids=new Set(retired.map(t=>String(t.id)));
  const recordRefs=r=>r&&typeof r==='object'?[...refs21(r),r.topicId,...(r.group30?.ids||[]),...(r.joint07?.ids||[])].filter(Boolean).map(String):[];
  const plans=(s.plans||[]).filter(p=>!p.done&&p.day>=today()&&recordRefs(p).some(id=>ids.has(id)));
  const referenced=new Set([s.logs,s.plans,s.notes,s.errorNotes,s.hours].filter(Array.isArray).flat().flatMap(recordRefs));
  for(const other of s.contests){if(other===c)continue;for(const id of [...(other.linked||[]),...(other.program96||[]).flatMap(r=>r.ids||[])])referenced.add(String(id));for(const h of other.roleHistory14||[])for(const a of h.futurePlans||[])for(const id of recordRefs(a))referenced.add(id)}
  for(const h of c.roleHistory14||[])for(const a of h.futurePlans||[])for(const id of recordRefs(a))referenced.add(id);
  for(const t of s.topics)for(const id of t.baseIds||[])referenced.add(String(id));
  const kept=retired.filter(t=>referenced.has(String(t.id))||t.done||t.q||t.review172||t.reviews?.length);
  return {rows,matches,retired,kept,plans,source,entry};
 }
 function applyPrepared(c,p){
  const oldRole=c.role,changed=!same(oldRole,p.entry.role);
  const history={role:oldRole||'',at:new Date().toISOString(),oldFields:Object.fromEntries([...keys,'rf20','weights20','essay20','results61','blocks61','discLabels1834'].filter(k=>c[k]!=null).map(k=>[k,c[k]])),retired:p.kept.map(t=>t.id),futurePlans:p.plans.map(t=>JSON.parse(JSON.stringify(t)))};
  (c.roleHistory14??=[]).push(history);
  const oldRows=new Map();for(const r of c.program96||[])for(const id of r.ids||[])if(r.p?.length)oldRows.set(String(id),r);for(const t of p.kept){t.roleSignature14=topicSignature(t)||(oldRows.has(String(t.id))?contentKey(oldRows.get(String(t.id))):'');t.formerRole14=oldRole;t.contestId=owner(c)}
  const discarded=new Set(p.retired.filter(t=>!p.kept.includes(t)));s.topics=s.topics.filter(t=>!discarded.has(t));
  s.plans=s.plans.filter(a=>!p.plans.includes(a));
  // The chosen role's curriculum replaces, rather than adds to, all previous active rows.
  c.program96=[];c.linked=[];c.original61={};c.block97={};c.checked96={};c.cfScope1812=[];c.diagnostic22=[];
  for(const k of keys)delete c[k];if(changed){for(const k of ['rf20','weights20','essay20','results61','blocks61','discLabels1834'])delete c[k]}
  for(const [k] of contestFields)if(p.entry.values?.[k]&&k!=='role')c[k]=p.entry.values[k];
  c.role=p.entry.role;c.roleSource14=describe(p.source);if(p.entry.schedule?.length)c.schedule21=p.entry.schedule;
  for(let j=0;j<p.rows.length;j++){
   const r=p.rows[j];let t=p.matches[j];
   let d=names.findIndex((n,i)=>same(n,r.d)&&!(s.purgedDisc111||[]).some(x=>+x===i));
   if(d<0){d=names.length;names.push(r.d);colors.push('#65758B');s.customDisciplines.push(r.d);(s.exclusiveDisc61??=[]).push(r.d)}
   if(!t){t={id:uid16(),d,t:r.p.at(-1),done:false,q:false,reviews:[]};s.topics.push(t)}
   t.contestId=c.id;t.d=d;t.t=r.p.at(-1);t.key18=topicKey(r);t.roleSignature14=contentKey(r);delete t.formerRole14;setPath52(t,r.p.length>1?r.p.slice(0,-1):r.p);
   c.linked.push(t.id);c.original61[t.id]=r.raw;record96(c,r,t.id);
  }
  c.independent18=true;c.saved96=true;c.selectedRole14=p.entry.role;
  const draft=s.importDraft77??={};draft[c.id]={pdf:p.entry.program,rows:[],matchVersion79:1};
  pdf75raw[c.id]=p.entry.program;
  return p;
 }
 const priorOrphan=orphan55;orphan55=function(preserveHistory=false){
  // Keep retired role topics recoverable while their original contest still exists.
  const active=new Set(s.contests.map(owner)),protectedTopics=s.topics.filter(t=>active.has(t.contestId));
  if(!protectedTopics.length)return priorOrphan(preserveHistory);
  const set=new Set(protectedTopics);s.topics=s.topics.filter(t=>!set.has(t));
  try{return priorOrphan(preserveHistory)}finally{s.topics.push(...protectedTopics)}
 };
 const pending=new Map();
 function usable(source){return source&&source.version===2&&Array.isArray(source.roles)&&source.roles.length&&source.roles.every(e=>typeof e==='string')&&Array.isArray(source.pages)&&source.pages.every(e=>typeof e==='string')&&Array.isArray(source.numbers)}
 function panel(c,i){
  const raw=s.importDraft77?.[c.id]?.pdf||'',marker=String(raw).match(/^CONTEÚDO PROGRAMÁTICO\s*[–—-]\s*([^\n]+)/i),ok=marker&&same(marker[1],c.role);
  return '<section class="roleSwitch14" id="roleSwitch14"><div class="roleHead14"><div><b>Cargo selecionado</b><span>'+esc(c.role||'Não informado')+'</span>'+(ok?'<small>✓ Texto importado identificado para este cargo</small>':marker?'<small class="roleWarn14">A origem do conteúdo indica outro cargo. Reanalise o edital.</small>':'')+'</div><button type="button" onclick="roleSwitch14.open('+i+')">Trocar cargo / reanalisar</button></div><div id="roleWorkspace14" hidden></div></section>';
 }
 async function open(i){
  const c=s.contests[i],out=$('roleWorkspace14');if(!c||!out)return;out.hidden=false;out.textContent='Verificando fonte do edital…';
  let source=pending.get(c.id);
  if(!source){try{source=await retrieve(c.id)}catch(e){console.warn('Fonte não disponível',e)}}
  if(s.contests[i]!==c||!out.isConnected||out.hidden)return;
  if(usable(source)){show(i,source);return}
  newPdf(i);
 }
 async function load(i){
  const c=s.contests[i],input=$('roleFile14'),out=$('roleStatus14'),f=input?.files?.[0];if(!c||!f||!out)return notify21('Selecione o PDF completo.');
  try{
   out.textContent='Lendo edital…';const bytes=await readPdfBytes90(f,input),lib=await timeout178(pdf21(),25000,'Leitor PDF');lib.GlobalWorkerOptions.workerSrc=worker21;
   const doc=await timeout178(lib.getDocument({data:bytes}).promise,30000,'Abertura do PDF'),job={pages:'',cancelled:false},pages=await pages177(doc,job,out),source=catalog(pages,job.numbers);
   if(s.contests[i]!==c||!out.isConnected)return;
   if(!source)throw Error('Não foi possível identificar os cargos com segurança. Use o PDF completo ou a opção de cadastro manual.');
   pending.set(c.id,source);show(i,source);
  }catch(e){if(out.isConnected)out.textContent='Nenhuma alteração aplicada: '+e.message}
 }
 function show(i,source){
  const c=s.contests[i],out=$('roleWorkspace14');if(!out||!c)return;out.hidden=false;pending.set(c.id,source);
  out.innerHTML='<label for="roleChoice14">Escolha o cargo conforme o edital</label><select id="roleChoice14">'+source.roles.map((role,j)=>'<option value="'+j+'" '+(same(role,c.role)?'selected':'')+'>'+esc(role)+'</option>').join('')+'</select><small>'+source.roles.length+' cargo(s) identificados. O conteúdo é extraído apenas para o cargo selecionado. A fonte compacta fica neste dispositivo.</small><div class="line"><button type="button" onclick="roleSwitch14.preview('+i+')">Conferir conteúdo</button><button type="button" onclick="roleSwitch14.newPdf('+i+')">Usar outro PDF</button><button type="button" onclick="roleSwitch14.close('+i+')">Cancelar</button></div><div id="rolePreview14"></div>';
  $('roleChoice14').onchange=()=>preview(i);preview(i);
 }
 function newPdf(i){const c=s.contests[i];if(!c)return;pending.delete(c.id);const out=$('roleWorkspace14');if(!out)return;out.innerHTML='<p>Selecione o PDF completo. O edital consolidado não será alterado até a confirmação.</p><label>PDF do edital <input type="file" accept="application/pdf,.pdf" id="roleFile14"></label><button type="button" onclick="roleSwitch14.load('+i+')">Identificar cargos do PDF</button><div id="roleStatus14" role="status"></div>'}
 function close(i){const c=s.contests[i];if(c)pending.delete(c.id);const out=$('roleWorkspace14');if(out){out.hidden=true;out.replaceChildren()}}
 function preview(i){
  const c=s.contests[i],source=pending.get(c?.id),role=source?.roles[+$('roleChoice14')?.value],out=$('rolePreview14');if(!c||!out||!role)return;
  try{
   const selected=entry(source,role),p=prepare(c,selected,source),groups=new Map();
   for(const r of p.rows){if(!groups.has(r.section))groups.set(r.section,new Map());let m=groups.get(r.section);m.set(r.d,(m.get(r.d)||0)+1)}
   const values=selected.values||{};
   out.innerHTML='<h4>'+esc(selected.role)+'</h4><div class="line"><b>'+p.rows.length+' tópicos e subtópicos</b>'+ (values.salary?'<span>Remuneração: R$ '+esc(values.salary)+'</span>':'')+(values.vacancies?'<span>Vagas: '+esc(values.vacancies)+'</span>':'')+'</div>'+editalCore15.evidenceHtml(selected.evidence,selected.issues,contestFields,selected.numbers)+[...groups].map(([g,m])=>'<details open><summary>'+esc(g||'Conteúdo programático')+' · '+m.size+' disciplinas</summary><ul>'+[...m].map(([d,n])=>'<li>'+esc(d)+' · '+n+'</li>').join('')+'</ul></details>').join('')+'<p>'+p.matches.filter(Boolean).length+' conteúdos existentes compatíveis; '+p.retired.length+' conteúdos anteriores sairão do edital ativo. '+p.kept.length+' com registros serão preservados; os demais podem ser extraídos novamente da fonte.'+(p.plans.length?' '+p.plans.length+' atividades futuras incompatíveis serão guardadas no histórico; será necessário replanejar.':'')+'</p><button type="button" onclick="roleSwitch14.confirm('+i+')">'+(same(c.role,selected.role)?'Reimportar e substituir conteúdo deste cargo':'Confirmar troca de cargo')+'</button><div id="roleApply14" role="status"></div>';
  }catch(e){out.textContent='Não foi possível conferir: '+e.message}
 }
 async function confirm(i){
  const c=s.contests[i],source=pending.get(c?.id),role=source?.roles[+$('roleChoice14')?.value],out=$('roleApply14');if(!c||!out||!role)return;
  if(s.timer)return notify21('Finalize o cronômetro antes de trocar o cargo.');
  if(jobs1711.has(c.id))return notify21('Aguarde a análise atual.');
  let selected,p;try{selected=entry(source,role);p=prepare(c,selected,source)}catch(e){out.textContent=e.message;return}
  const message='Aplicar '+selected.role+' e substituir o conteúdo ativo deste concurso? O cadastro, a base mestre, os demais concursos e os registros de estudo serão mantidos. '+(p.plans.length?p.plans.length+' atividades futuras incompatíveis serão arquivadas. ':'')+'O rascunho anterior será substituído.';
  if(!await ask18(message)||s.contests[i]!==c||!out.isConnected||s.timer)return;
  const snapshot=JSON.stringify(s),oldNames=names.slice(),oldColors=colors.slice(),oldRaw=pdf75raw[c.id];
  try{
   applyPrepared(c,prepare(c,selected,source));const data=JSON.stringify(s);Backup21.validate(s);storage187.write(data);if(!await storage187.flush(data))throw Error('Não foi possível confirmar a gravação.');
   let savedSource=true;try{await store(c.id,source)}catch(e){savedSource=false;console.warn(e);try{await discard(c.id)}catch(err){}}
   pending.delete(c.id);render();notify21('Cargo e conteúdo programático atualizados. Histórico preservado.'+(savedSource?'':' A fonte não pôde ser guardada; será necessário selecionar o PDF novamente.'));
  }catch(e){s=JSON.parse(snapshot);names.splice(0,names.length,...oldNames);colors.splice(0,colors.length,...oldColors);if(oldRaw===undefined)delete pdf75raw[c.id];else pdf75raw[c.id]=oldRaw;storage187.write(snapshot);if(out.isConnected)out.textContent='Nenhuma alteração confirmada: '+e.message;else notify21(e.message)}
 }
 // Prevent editing a verified role label independently of its syllabus.
 const priorForm=contestForm;contestForm=function(c={}){
  let h=priorForm(c);if(c.id&&(c.roleSource14||c.saved96||c.program96?.length||s.importDraft77?.[c.id]?.pdf))h=h.replace(/(<input id="c-role"[^>]*)(>)/,'$1 readonly title="Use Trocar cargo na aba Edital"$2').replace('Cargo / especialidade<input','Cargo / especialidade (alterar pela aba Edital)<input');return h;
 };
 const priorSave=saveEd96;saveEd96=function(i){const c=s.contests[i],raw=s.importDraft77?.[c?.id]?.pdf||'',match=String(raw).match(/^CONTEÚDO PROGRAMÁTICO\s*[–—-]\s*([^\n]+)/i);if(match&&!same(match[1],c.role))return notify21('O conteúdo importado pertence a outro cargo. Use Trocar cargo / reanalisar.');return priorSave(i)};
 const priorEd=edital96;edital96=function(c,i){return panel(c,i)+priorEd(c,i)};
 const priorDetails=contestDetails;contestDetails=function(c,i){let h=priorDetails(c,i);if(cTab==='Resumo')h=h.replace('<h3>Datas e prazos</h3>','<button type="button" onclick="roleSwitch14.go('+i+')">Trocar cargo / reanalisar</button><h3>Datas e prazos</h3>');return h};
 function go(i){cOpen=i;cTab='Edital';render();open(i);$('roleSwitch14')?.scrollIntoView({block:'start'})}
 const priorRemove=removeContest;removeContest=async function(i){const c=s.contests[i];const result=await priorRemove(i);if(c&&!s.contests.some(x=>x.id===c.id)){pending.delete(c.id);try{await discard(c.id)}catch(e){console.warn(e)}}return result};
 window.roleSwitch14={catalog,rolesFrom,entry,describe,encode,decode,store,retrieve,discard,entryRows,prepare,applyPrepared,open,load,show,newPdf,close,preview,confirm,go};
})();
