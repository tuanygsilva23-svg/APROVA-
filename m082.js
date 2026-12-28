
// V17.35: independent legal identity and contextual hierarchy before legacy matching.

const norm34=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function laws34(v){const id21=lawIdentity21(v);if(id21)return /:(estadual|municipal):$/.test(id21)?[]:[id21];let a=String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),out=[];for(let m of a.matchAll(/\b(lei\s+complementar|lc|lei|decreto|resolucao|instrucao\s+normativa|in|portaria|decreto-lei)\s*(?:(?:federal|distrital)\s*)?(?:n[º°o.]?\s*)?([\d.]+)\s*\/\s*(\d{2,4})\b/g)){let type=m[1].replace(/\s+/g,' '),num=m[2].replace(/\./g,'');if(type==='in')type='instrucao normativa';if(type==='lc'||type==='lei complementar'||(type==='lei'&&['840','101'].includes(num)&&/regime juridico|responsabilidade fiscal/.test(a)))type='lc';out.push(type+':'+num+':'+m[3].slice(-2))}if(!out.length){if(/\blrf\b|lei de responsabilidade fiscal/.test(a))out.push('lc:101:00');if(/\blgpd\b|lei geral de protecao de dados/.test(a))out.push('lei:13709:18');if(/\blai\b|lei de acesso a informacao/.test(a))out.push('lei:12527:11')}return [...new Set(out)]}
const cache34=new WeakMap();function index34(idx){if(cache34.has(idx))return cache34.get(idx);let all=[...idx.pools.values()].flatMap(p=>p.items).map(z=>({t:z.t,p:path83(z.t).map(norm34),raw:path83(z.t)}));let law=new Map();for(let h of all){for(let k of laws34(h.raw.join(' › '))){if(!law.has(k))law.set(k,[]);law.get(k).push(h)}}let o={all,law};cache34.set(idx,o);return o}
const generic34=/^(conceitos?|conceito e classificacoes|classificacoes?|estagios|fontes|elementos|especies|principios|disposicoes gerais|caracteristicas|estrutura|controle|lideranca|responsabilidades)$/;
void 0;
// Bulk selection: law roots, discipline and hierarchical groups; never select unrelated laws.
function bulk34(i,j,ids,checked){let x=draft77(i).rows[j];x.ids=checked?[...new Set([...x.ids,...ids])]:x.ids.filter(id=>!ids.includes(id));store77();list77(i,j)}
const listOld34=list77;list77=function(i,j){listOld34(i,j);let el=$('list77'+j),x=draft77(i).rows[j],d=$('disc77'+j).value;if(!el)return;let pool=s.topics.filter(t=>!t.contestId&&(d===''||+t.d===+d)),groups=new Map();for(let t of pool){let p=path83(t);for(let k of laws34(p.join(' › '))){let title=p.find(z=>laws34(z).includes(k))||k;if(!groups.has(k))groups.set(k,{title,ids:[]});groups.get(k).ids.push(t.id)}}let box=document.createElement('div');box.className='bulk34';function add(title,ids){let l=document.createElement('label'),b=document.createElement('input');b.type='checkbox';b.checked=ids.every(id=>x.ids.includes(id));b.indeterminate=!b.checked&&ids.some(id=>x.ids.includes(id));b.onchange=()=>bulk34(i,j,ids,b.checked);l.append(b,document.createTextNode(' '+title+' ('+ids.length+')'));box.append(l)}if(d!==''&&pool.length)add('Selecionar disciplina completa',pool.map(t=>t.id));for(let g of groups.values())add('Norma completa — '+g.title,g.ids);if(box.childNodes.length)el.prepend(box);for(let det of el.querySelectorAll('details.macro114')){let inputs=[...det.querySelectorAll('input[type=checkbox]')],b=document.createElement('input');b.type='checkbox';b.checked=inputs.every(e=>e.checked);b.indeterminate=!b.checked&&inputs.some(e=>e.checked);b.title='Selecionar grupo exibido';b.onclick=e=>e.stopPropagation();b.onchange=()=>{for(let a of inputs){a.checked=b.checked;a.onchange?.()}list77(i,j)};det.querySelector('summary')?.prepend(b)} };
// Replacement PDF: stage text and metadata, then explicitly apply; retain existing saved links/history.
const editalOld34=edital96;edital96=function(c,i){return editalOld34(c,i).replace('<div id="preview61"></div>',`<details class="replace34"><summary>Substituir edital (PDF) / reanalisar</summary><input type="file" accept="application/pdf,.pdf" id="replaceFile34"><label>Páginas (opcional) <input id="replacePages34" placeholder="1-8, 39-45"></label><button onclick="replace34(${i})">Ler novo PDF</button><div id="replaceStatus34"></div></details><div id="preview61"></div>`)};
function preview27(i,out,raw,values,meta={}){
 const c=s.contests[i],body=document.createElement('div'),form=document.createElement('details'),fields=[]
 let rows=[]
 const intro=document.createElement('p'),text=document.createElement('textarea'),edit=document.createElement('details'),again=document.createElement('button'),apply=document.createElement('button'),msg=document.createElement('p')
 form.innerHTML='<summary>Dados gerais · conferir campos marcados</summary>';const calendar=document.createElement('div');calendar.innerHTML=editalLayout21.scheduleHtml(meta.schedule,true);calendar.hidden=!meta.schedule?.length;const sourcesView=document.createElement('div');sourcesView.innerHTML=editalCore15.evidenceHtml(meta.evidence,meta.issues,contestFields,meta.numbers);sourcesView.hidden=!sourcesView.innerHTML
 for(const [key,label] of contestFields){
 if(!values[key])continue
 const line=document.createElement('label'),box=document.createElement('input')
 box.type='checkbox';box.checked=true
 line.append(box,document.createTextNode(' '+label+' · '+values[key]+(meta.sources?.[key]?' · pág. '+meta.sources[key]:'')));form.append(line);fields.push([key,box])
 }
 edit.innerHTML='<summary>Conferir ou corrigir o texto extraído</summary>'
 text.value=raw;text.rows=6;text.style.width='100%';edit.append(text)
 again.textContent='Analisar conteúdo do edital'
 apply.textContent='Abrir refinamento e aplicar campos marcados'
 function analyze(){
 rows=[];apply.disabled=true;msg.textContent=''
 try{
 rows=parse75(text.value).filter(r=>r.p?.length&&applicable1712(r,{...c,role:values.role||c.role}))
 if(!rows.length)throw Error('Nenhum assunto reconhecido para este cargo. Confira o texto e as páginas do conteúdo programático.')
 const groups=new Map()
 for(const r of rows){
 const section=r.section||'Conteúdo programático'
 if(!groups.has(section))groups.set(section,new Map())
 let m=groups.get(section)
 if(!m.has(r.d))m.set(r.d,[])
 m.get(r.d).push(r)
 }
 intro.textContent='Prévia do novo PDF · '+new Set(rows.map(r=>r.d)).size+' disciplinas · '+rows.length+' itens extraídos. O edital salvo permanece intacto.'
 body.innerHTML=[...groups].map(([g,m])=>'<details open><summary>'+esc(g)+' · '+m.size+'</summary>'+[...m].map(([d,a])=>'<details><summary>'+esc(d)+' · '+a.length+'</summary>'+a.map(r=>'<p>'+esc([r.num,r.p.join(' › ')].filter(Boolean).join(' '))+'</p>').join('')+'</details>').join('')+'</details>').join('')
 const existing=new Set((c.program96||[]).map(r=>norm61(r.d)))
 const found=new Set(rows.map(r=>norm61(r.d)))
 if(existing.size>found.size)intro.textContent+=' A prévia tem menos disciplinas que o edital salvo. Confira o cargo e as páginas antes de aplicar.'
 if(typeof window.recognition27==='function'){try{body.insertAdjacentHTML('afterbegin',window.recognition27(rows,c))}catch(err){console.warn(err)}}
 apply.disabled=false
 }catch(e){intro.textContent=e.message;body.innerHTML='';edit.open=true}
 }
 text.oninput=()=>{apply.disabled=true;body.innerHTML='';intro.textContent='Texto alterado. Analise novamente antes de aplicar.'}
 again.onclick=analyze
 apply.onclick=async()=>{
 if(apply.disabled||!rows.length||s.contests[i]!==c||jobs1711.has(c.id))return
 const d=draft77(i),patch={}
 for(const [k,b] of fields)if(b.checked&&String(values[k]??'').trim())patch[k]=values[k]
 if(calendar.querySelector('[data-ed-calendar]')?.checked&&meta.schedule?.length)patch.schedule21=meta.schedule;
 if(!await ask18('Abrir '+rows.length+' itens no refinamento e aplicar '+Object.keys(patch).filter(k=>k!=='schedule21').length+' campos gerais'+(patch.schedule21?' e o cronograma':'')+'? O rascunho anterior será substituído. Os conteúdos consolidados e o histórico serão mantidos.'))return
 if(!out.isConnected||s.contests[i]!==c||jobs1711.has(c.id))return
 if(d.rows?.length&&!await ask18('Já existe um rascunho de refinamento. Substituir as edições desse rascunho pela nova análise?'))return
 apply.disabled=true
 try{
 await progress18('Organizando conteúdo programático…','Análise pronta para conferência!',async()=>{
 const classified=rows.map(r=>classify1712(r)),old={...d},prior={...c}
 Object.assign(c,patch);Object.assign(d,{pdf:text.value,rows:classified,matchVersion79:1,appliedGeneral1822:{...patch}})
 delete d.cleared1820
 try{const data=JSON.stringify(s);storage187.write(data);if(!await storage187.flush(data))throw Error('Falha de gravação')}
 catch(e){for(let key of Object.keys(patch))delete c[key];Object.assign(c,prior);for(let key of Object.keys(d))delete d[key];Object.assign(d,old);storage187.write(JSON.stringify(s));throw e}
 pdf75raw[c.id]=text.value
 if($('raw61'))$('raw61').value=text.value
 if(out.isConnected){
 render84(i,false)
 out.closest('details').open=false
 $('preview61')?.scrollIntoView({block:'start'})
 }
 return true
 })
 }catch(e){msg.textContent='Falha ao preparar o refinamento. '+e.message;apply.disabled=false}
 }
 body.className='tree27';out.replaceChildren(intro,body,edit,again,form,calendar,sourcesView,apply,msg)
 const current=$('preview61')
 if(current&&!s.importDraft77?.[c.id]?.rows?.length)current.textContent=''
 analyze()
}
async function replace34(i){let c=s.contests[i],f=$('replaceFile34')?.files[0],out=$('replaceStatus34');if(!f||!out)return notify21('Selecione um PDF.');if(jobs1711.has(c.id))return notify21('Aguarde a análise atual.');try{out.textContent='Lendo PDF…';let lib=await timeout178(pdf21(),25000,'Leitor PDF');lib.GlobalWorkerOptions.workerSrc=worker21;let doc=await timeout178(lib.getDocument({data:await readPdfBytes90(f,$('replaceFile34'))}).promise,30000,'Abertura do PDF'),job={pages:$('replacePages34').value,role:c.role||'',code:'',cancelled:false},pages=await pages177(doc,job,out),raw=choose179(pages.join('\n'),c,job);if(raw===null){out.textContent='Leitura cancelada.';return}if(!out.isConnected||s.contests[i]!==c)return;if(job.programInfo&&!job.pages){const source=roleSwitch14.catalog(pages,job.numbers);if(source){out.textContent='Cargos identificados. Confira a prévia de substituição acima.';roleSwitch14.show(i,source);$('roleSwitch14')?.scrollIntoView({block:'start'});return}}let selectedRole=job.programInfo?.role||c.role,{values,sources,schedule,evidence,issues}=extract1710(pages,selectedRole);for(const k in sources)sources[k]=job.numbers[sources[k]-1]||sources[k];if(job.programInfo?.role)values.role=job.programInfo.role;preview27(i,out,raw||pages.join('\n'),values,{sources,evidence,issues,numbers:job.numbers,schedule:editalLayout21.mapSchedule(schedule,job.numbers)})}catch(e){out.textContent='PDF anterior preservado: '+e.message}}
const extractOld34=extract1710;extract1710=function(pages,role){let r=extractOld34(pages,role);if(!r.values.workload)for(let [i,p] of pages.entries()){let m=p.match(/JORNADA DE TRABALHO(?:\s+DIURNA)?\s*:\s*([\s\S]{10,500}?)(?=\s*\d+(?:\.\d+)*\s+(?:DOS? |DAS? |[A-ZÁÉÍÓÚÇ]{4,})|\n\s*Banca:|$)/i);if(m){r.values.workload=m[1].replace(/\s+/g,' ').trim();r.sources.workload=i+1;break}}return r};

