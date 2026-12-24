
mapD97=-1;mapLaw97='';branch99=[];
// Display-only flattening: original paths, indices and editing callbacks stay intact.
const branchY0=branch52;
function same210(name,root){
 const a=key182(name),b=key182(root)
 if(a&&b)return a===b
 return norm61(name)===norm61(root)
}
function single211(rows){
 return rows.length&&rows.every(t=>path52(t)[0]===path52(rows[0])[0])&&rows.some(t=>law104id(t.t)||t.legalStructure)
}
function only210(d,rows){
 return single211(rows)&&(s.lawLayout211?.[d]??same210(names[d],path52(rows[0])[0]))
}
function set211(d,direct){
 const rows=s.topics.filter(t=>t.d===d&&!t.contestId)
 if(!single211(rows))return
 ;(s.lawLayout211??={})[d]=direct
 if(!direct){
 const c=own115(d);let g=c.groups.find(v=>norm61(v.n)==='legislacao')
 if(!g){g={id:uid16(),n:'Legislação',icon:7,type:'law'};c.groups.push(g)}
 c.assign[root115(rows[0])]=g.id
 }
 save()
 const el=document.querySelector('[data-disc60="'+d+'"]');if(el)el.open=true
}
function soloY(d){return /^(?:lei|lc|lai|lgpd|lrf|decreto|resolu[cç][aã]o|portaria|estatuto|c[oó]digo|emenda constitucional|instru[cç][aã]o normativa)\b/i.test(names[d]||'')}
branch52=function(rows,depth){
 if(depth===0&&rows.length&&only210(rows[0].d,rows)){
 let html='',batch=[],last=0
 for(const t of rows){
 const p=path52(t);let i=1
 while(i<p.length&&(norm61(p[i])==='legislacao'||same210(names[t.d],p[i])))i++
 if(last&&i!==last){html+=branchBefore114(batch,last);batch=[]}
 last=i;batch.push(t)
 }
 return html+branchBefore114(batch,last)
 }
 return branchY0(rows,depth)
}
function action210(d,rows){
 const toggle=single211(rows)?'<button type="button" onclick="set211('+d+','+(!only210(d,rows))+')">'+(only210(d,rows)?'Agrupar em Legislação':'Exibir como lei isolada')+'</button>':''
 return toggle+'<button type="button" onclick="direct210('+d+')" title="Importar arquivo nesta disciplina"><svg aria-hidden="true" width="14" height="14" style="vertical-align:middle" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none"><path d="M5 3h10l4 4v6M5 3v18h6M14 3v5h5M17 12v9m-4-4 4 4 4-4"/></svg> Importar legislação</button>'
}
async function direct210(d){
 const input=$('newdiscipline')
 let n=d<0?input.value.trim():names[d]
 if(!n){input.focus();return notify21('Digite o nome da lei em Nova disciplina.')}
 if(d<0)d=names.findIndex(x=>norm61(x)===norm61(n))
 if(lawReadBusy101)return notify21('Aguarde a leitura do arquivo atual.')
 const el=$('law55')
 if(!el)return
 if($('law57file').value||$('law55raw').value||law56Tree.length||$('lawUrl102').value){
 const gen=law57Generation
 await law57Reset(true)
 if(gen===law57Generation)return
 }
 const rows=s.topics.filter(t=>t.d===d&&!t.contestId)
 const current=rows.length?(only210(d,rows)?path52(rows[0])[0]:""):n
 const target=JSON.stringify([d,current])
 const update=rows.length&&only210(d,rows)&&law104groups().has(target)
 el.hidden=false
 $('law104op').value=update?'update':'new'
 law104Choose()
 if(update){$('law104target').value=target;law104Choose()}
 const dest=$('law55dest')
 dest.value=d<0?'new':String(d)
 if(!dest.value)return notify21('Disciplina indisponível. Verifique se está ativa no Mestre.')
 $('law55new').hidden=d>=0
 $('law55new').value=d<0?n:''
 $('law55name').value=current
 lawGroups118()
 if(!rows.length)$('lawGroup118').value='solo211';$('lawGroup118').closest('label').hidden=!!update
 lawMode102('pdf');law58Ready()
 el.scrollIntoView({block:'start'})
 $('law57file').focus({preventScroll:true})
}
function treePathY(t){let p=path83(t).map(heading120),m=macro116(t);if(soloY(t.d)){while(p.length>1&&/^(lei\b|lc\b|lai$|lgpd$)/i.test(p[0]))p.shift();return p}return m?[m,...p]:p}
displayPath116=treePathY;
hierarchy99=function(t){let p=treePathY(t),l=lawY(t);return p.filter(x=>x!==l&&!/^art(?:igo)?\.?\s*\d/i.test(x)&&!(l&&x===macro116(t)))};
// Only compare meaningful labels; approvals identify the exact pair and current paths.
function auditKeyY(a){return JSON.stringify(a.map(t=>[String(t.id),+t.d,path83(t).map(norm61)]).sort((x,y)=>x[0].localeCompare(y[0])))}
function auditRowsY(){return s.topics.filter(t=>!t.contestId&&masterActive121(t.d))}
function auditPairsY(rows){let exact=new Map(),similar=new Map();for(let t of rows){let p=path83(t).map(norm61),k=t.d+'|'+p.join('|');if(!exact.has(k))exact.set(k,[]);exact.get(k).push(t);let l=norm61(t.t);if(l.length<8||law104id(t.t)||/^(conceito[s]?|fundamentos|elementos|disposicoes|classificacao|caracteristicas|finalidade|objetivos|principios|aspectos gerais|nocoes gerais)(\b|$)/.test(l))continue;if(!similar.has(l))similar.set(l,[]);similar.get(l).push(t)}let cross=[];for(let a of similar.values())for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i].d!==a[j].d||path83(a[i]).join('|')!==path83(a[j]).join('|'))cross.push([a[i],a[j]]);return {exact:[...exact.values()].filter(a=>a.length>1),cross}}
let auditCacheY=[];
function auditApproveY(i,v){let k=auditKeyY(auditCacheY[i]);s.auditApprovedY??={};if(v)s.auditApprovedY[k]=true;else delete s.auditApprovedY[k];persist16();document.querySelector('dialog[open]')?.close();audit119()}
audit119=function(){let rows=auditRowsY(),{exact,cross}=auditPairsY(rows),empty=activeDisc107((n,i)=>i).filter(masterActive121).filter(d=>!rows.some(t=>+t.d===d)),line=a=>a.map(t=>esc(names[t.d]+' — '+path83(t).join(' › '))).join('<br>');auditCacheY=cross;let pending=cross.filter(a=>!s.auditApprovedY?.[auditKeyY(a)]),approved=cross.filter(a=>s.auditApprovedY?.[auditKeyY(a)]),draw=(a,v)=>`<div class="auditY">${line(a)}<br><button onclick="auditApproveY(${cross.indexOf(a)},${v})">${v?'Não é duplicidade':'Reavaliar'}</button></div>`;dialog97('Conferência do Edital Mestre',`<p>${rows.length} conteúdos ativos. Nenhuma exclusão automática.</p><h4>Duplicidades exatas (${exact.length})</h4>${exact.map(a=>'<p>'+line(a)+'</p>').join('')||'Nenhuma'}<h4>Possíveis duplicidades (${pending.length})</h4>${pending.map(a=>draw(a,true)).join('')||'Nenhuma'}<details><summary>Validadas (${approved.length})</summary>${approved.map(a=>draw(a,false)).join('')}</details><details><summary>Disciplinas sem conteúdo (${empty.length})</summary>${empty.map(d=>esc(names[d])).join('<br>')}</details><details><summary>Artigos suspeitos da LRF</summary>${rows.filter(t=>/101\/2000/.test(path52(t)[0])&&law104id(t.t)&&(parseInt(law104id(t.t))>75||(law104id(t.t)==='37'&&path52(t).some(p=>/^Capítulo IV\b/i.test(p))))).map(t=>esc(path83(t).join(' › '))).join('<br>')||'Nenhum'}</details>`)};
// Shared searchable selector, retaining native value and change event for existing forms.
let panelY=null,buttonY=null;
function closeTreeY(){panelY?.remove();panelY=null;buttonY=null}
function mountTreeY(){for(let id of ['logTopic','nt','pfTopic117','ttopic']){let sel=$(id);if(!sel||sel.dataset.treeY)continue;sel.dataset.treeY='1';sel.style.display='none';let btn=document.createElement('button');btn.type='button';btn.className='treeBtnY';sel.after(btn);let sync=()=>{btn.textContent=(sel.selectedOptions[0]?.textContent||'Selecionar conteúdo')+' ▾';btn.disabled=sel.disabled};sync();new MutationObserver(sync).observe(sel,{childList:true,subtree:true,attributes:true});sel.addEventListener('change',sync);btn.onclick=e=>{e.preventDefault();e.stopPropagation();if(buttonY===btn){closeTreeY();return}closeTreeY();buttonY=btn;let panel=document.createElement('div');panel.className='treeY';panelY=panel;let root={kids:new Map(),opts:[]};for(let o of sel.options){let t=topicById(o.value),p=t?treePathY(t):[];if(t&&id==='pfTopic117'&&pf.d==='all')p.unshift(names[t.d]);let node=root;for(let name of p){if(!node.kids.has(name))node.kids.set(name,{kids:new Map(),opts:[]});node=node.kids.get(name)}node.opts.push({v:o.value,n:t?(p.at(-1)||t.t):o.textContent})}function draw(node,el){for(let o of node.opts){let b=document.createElement('button');b.type='button';b.textContent=o.n;b.onclick=()=>{sel.value=o.v;sync();closeTreeY();sel.dispatchEvent(new Event('change',{bubbles:true}))};el.append(b)}for(let [n,ch] of node.kids){if(!ch.kids.size&&ch.opts.length===1){draw(ch,el);continue}let d=document.createElement('details'),s=document.createElement('summary');s.textContent=n;d.append(s);draw(ch,d);el.append(d)}}draw(root,panel);search96(panel);document.body.append(panel);let r=btn.getBoundingClientRect(),w=Math.min(Math.max(r.width,360),innerWidth-24);panel.style.width=w+'px';panel.style.left=Math.max(12,Math.min(r.left,innerWidth-w-12))+'px';let below=innerHeight-r.bottom-12,above=r.top-12;if(below<180&&above>below){panel.style.bottom=(innerHeight-r.top+4)+'px';panel.style.maxHeight=Math.min(420,above)+'px'}else{panel.style.top=(r.bottom+4)+'px';panel.style.maxHeight=Math.max(80,Math.min(420,below))+'px'}}}}
const renderY0=flow21.current("render");flow21.use("render","53-8687",function(){closeTreeY();renderY0();mountTreeY()});document.addEventListener('click',e=>{if(panelY&&!panelY.contains(e.target)&&!buttonY?.contains(e.target))closeTreeY()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeTreeY()});window.addEventListener('resize',closeTreeY);
// Use the actual constitutional title roots, not an invented article index.
const groupY0=group115;group115=function(t,c){if(kind115(t.d)==='const'){let r=root115(t),g=c.groups.find(x=>/^legislacao|^constituicao federal/.test(norm61(x.n)));if(g&&/^(titulo |adct|ato das disposicoes|constituicao (federal|da republica))/.test(r))return g.id}return groupY0(t,c)};

