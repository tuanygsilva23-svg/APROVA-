(function(){
const original=contestsPage; let opened=false, chosen=[], calculated=false;
const norm=x=>norm61(x||''); const fmt=x=>Number(x).toLocaleString('pt-BR',{maximumFractionDigits:1});
function category73(d,law,n,path){let x=norm(d),p=norm(path);if(!law&&/redacao oficial|comunicacoes oficiais/.test(n))return 'Redação Oficial';if(!law&&/gestao de processos|gestao da qualidade|gestao de projetos/.test(n)&&/administracao/.test(x))return 'Administração Geral';if(!law&&/processo administrativo/.test(n))return 'Direito Administrativo';if(law){if(['cf','adct'].includes(law))return 'Direito Constitucional';if(['14133:21','8666:93','10520:02','13303:16','7892:13','10024:19','11246:22'].includes(law)||/licitac|contratos/.test(x))return 'Licitações e Contratos';if(['4320:64','101:00'].includes(law)||/orcament|financeira e orcament|\bafo\b/.test(x))return 'Administração Financeira e Orçamentária';if(['9784:99','8429:92'].includes(law))return 'Direito Administrativo';return 'Legislação Geral e Específica';}for(let [r,v] of [[/portugues/,'Língua Portuguesa'],[/constitucional/,'Direito Constitucional'],[/direito administrativo/,'Direito Administrativo'],[/orcament|\bafo\b/,'Administração Financeira e Orçamentária'],[/licitac|gestao de contratos/,'Licitações e Contratos'],[/raciocinio|matematica/,'Raciocínio Lógico e Matemática Financeira'],[/arquiv|documentos|protocolo/,'Arquivologia e Gestão Documental'],[/administracao publica/,'Administração Pública'],[/administracao geral|nocoes de administracao/,'Administração Geral'],[/informatica/,'Informática'],[/atualidades/,'Atualidades'],[/legislacao|etica/,'Legislação Geral e Específica']])if(r.test(x))return v;return d;}
function macro73(d,n){let rules={
'Língua Portuguesa':[[/interpretacao|compreensao|analise de textos/,'Compreensão e interpretação de textos'],[/ortografia|acentuacao/,'Ortografia e acentuação'],[/sintaxe|oracao|periodo|concordancia|regencia|crase/,'Sintaxe'],[/semantica|significado|sinonim|antonim/,'Semântica'],[/pontuacao/,'Pontuação'],[/coesao|coerencia|conectores|estruturacao textual/,'Coesão e estruturação textual'],[/reescrita|reformulacao/,'Reescrita de textos'],[/redacao oficial/,'Redação oficial'],[/morfologia|classes de palavras|classes gramaticais|classes? de palavra|flexao|verbos|tempos e modos verbais|colocacao pronominal|formacao de palavras/,'Morfologia']],
'Raciocínio Lógico e Matemática Financeira':[[/probabilidade|combinatoria|contagem/,'Análise combinatória e probabilidade'],[/juros|descontos|matematica financeira/,'Matemática financeira'],[/estatistica|graficos|tabelas|analise de dados/,'Análise de dados e estatística'],[/logica|proposic|argumentac|deducao/,'Raciocínio lógico'],[/conjuntos|proporcao|porcentagem|regra de tres|equacoes|matematica basica/,'Matemática básica']],
'Arquivologia e Gestão Documental':[[/arquiv|document|protocolo/,'Gestão documental e arquivologia']],
'Informática':[[/redes|internet|intranet/,'Redes e internet'],[/office|escritorio|planilha|editor de texto/,'Aplicativos de escritório'],[/windows|linux|sistemas operacionais/,'Sistemas operacionais'],[/seguranca/,'Segurança da informação'],[/navegador/,'Navegadores'],[/correio|e-mail|email|e mail/,'Correio eletrônico']],
'Direito Constitucional':[[/principios fundamentais|direitos e garantias|organizacao do estado|organizacao dos poderes|ordem social|funcoes essenciais|administracao publica|relacao entre os poderes|orgaos de controle|direitos fundamentais|constituicao/,'Constituição Federal']],
'Licitações e Contratos':[[/licitac|contratacao direta|contratos|contratual|gestores e fiscais|recebimento do objeto|pagamento|penalidades|reajuste/,'Lei nº 14.133/2021 — Licitações e Contratos']],
'Administração Pública':[[/principios.*administracao publica/,'Princípios da Administração Pública'],[/etica/,'Ética no serviço público'],[/organizac|estrutura/,'Organização administrativa']], 'Redação Oficial':[[/redacao|comunicac|oficios|memorandos|documentos oficiais/,'Redação oficial']], 'Administração Geral':[[/processos|procedimentos operacionais/,'Gestão de processos'],[/planejamento|organizacao|direcao|controle|funcoes administrativas/,'Funções administrativas'],[/projetos/,'Gestão de projetos']]};return (rules[d]||[]).find(([r])=>r.test(n))?.[1];}
function clean75(v){return norm(v).replace(/[^a-z0-9 ]/g,' ').replace(/\be\s+mails?\b/g,'emails').replace(/cono\s+tacao/g,'conotacao').replace(/\s+/g,' ').trim()}
function law75(t){let k=String(t.lawKey182||'').toLowerCase();if(k==='cf'||k==='adct')return k;let m=k.match(/^(?:(lei|decreto|resolucao|portaria):)?(\d+):(\d{2,4})(.*)$/);if(m)return (m[1]&&m[1]!=='lei'?m[1]+':':'')+m[2]+':'+m[3].slice(-2)+m[4];let n=norm(t.t);m=n.match(/\b(lei|decreto|resolucao|portaria)(?:\s+(?:federal|complementar|n[oº°.]?))*\s*(\d[\d.]*)\s*\/\s*(\d{2,4})/);if(m)return (m[1]==='lei'?'':m[1]+':')+m[2].replace(/\./g,'')+':'+m[3].slice(-2);if(/constituicao federal/.test(n))return 'cf';return ''}
function label75(k){if(k==='cf')return 'Constituição Federal de 1988';if(k==='adct')return 'ADCT';let m=k.match(/^(?:(lei|decreto|resolucao|portaria):)?(\d+):(\d{2})(.*)$/);if(!m)return k;let labels={lei:'Lei',decreto:'Decreto',resolucao:'Resolução',portaria:'Portaria'};let special={'13709:18':' — LGPD','9784:99':' — Processo Administrativo','8429:92':' — Improbidade Administrativa','12527:11':' — Acesso à Informação','14133:21':' — Licitações e Contratos','101:00':' — LRF'};return (labels[m[1]||'lei'])+' nº '+Number(m[2]).toLocaleString('pt-BR')+'/'+(+m[3]>26?'19':'20')+m[3]+(special[k]||'')+(m[4]? ' — '+m[4].slice(1).toUpperCase():'')}
const fixed19=new Map()
for(const group of [
['Língua Portuguesa','Português','Português instrumental'],
['Raciocínio Lógico e Matemática Financeira','RLM','Raciocínio Lógico','Raciocínio Lógico e Matemática','Matemática Financeira'],
['Licitações e Contratos','Licitações e Gestão de Contratos','Licitações','Gestão de Contratos'],
['Arquivologia e Gestão Documental','Arquivologia','Protocolo e Arquivologia','Organização e Controle de Documentos','Gestão Documental'],
['Administração Geral','Administração','Gestão de Projetos'],
['Administração Financeira e Orçamentária','AFO'],
['Informática','Informática Básica','Microinformática'],
['Direito Constitucional','D. Constitucional'],['Direito Administrativo','D. Administrativo'],
['Legislação e Ética na Administração Pública','Ética e Legislação na Administração Pública'],
['Análise de Dados, Estatística e IA','Análise de Dados, Estatística e Inteligência Artificial']
])for(let a of group)fixed19.set(norm(a),group[0])
function dn19(v){return norm(v).replace(/^nocoes (de |basicas de )/,'')}
function mother19(v){
 let k=dn19(v)
 if(/^atualidades\b/.test(k))return 'Atualidades'
 let alias=Object.entries(s.discAliases100||{}).find(([x,d])=>dn19(x)===k&&names[d]&&!s.hiddenDisc100?.includes(+d))
 let n=alias?names[alias[1]]:names.find((x,i)=>dn19(x)===k&&!s.hiddenDisc100?.includes(i))
 return fixed19.get(k)||fixed19.get(dn19(n||''))||n||String(v||'Sem disciplina').trim()
}
const variants19=new Map()
for(let g of [
['Ortografia oficial','Domínio da ortografia','Domínio da ortografia oficial'],
['Emprego dos sinais de pontuação','Uso correto dos sinais de pontuação','Uso dos sinais de pontuação'],
['Correio eletrônico','E-mail','Email'],
['Interpretação de textos','Interpretação textual'],
['Concordância verbal e nominal','Concordância nominal e verbal'],
['Regência verbal e nominal','Regência nominal e verbal'],
['Procedimentos de backup','Procedimentos de cópia de segurança'],
['Atos administrativos','Ato administrativo'],
['Gestão de processos','Gerenciamento de processos'],
['Gestão de projetos','Gerenciamento de projetos'],
['Navegadores Chrome Firefox e Edge','Navegadores Chrome Firefox Edge'],
['Editores de texto planilhas e apresentações Microsoft 365 Google Workspace','Recursos básicos de editores de texto planilhas e apresentações Microsoft 365 e Google Workspace']
])for(let v of g)variants19.set(clean75(v),g[0])
function clean19(v){return clean75(v).replace(/\b(geome trica|p rote[c]ao|obriga[c] oes|exercici o|pa dronizacao|e mails?)\b/g,x=>x.replace(' ',''))}
const families1902=[
 ['Informática','Windows',/^(nocoes de |sistema operacional )?windows( 10 e 11| 11| 10)?$/],
 ['Informática','Correio eletrônico e ferramentas de busca',/^(uso de e ?mails? outlook webmail e sites de busca|correio eletronico e ferramentas de busca)$/,true],
 ['Informática','Armazenamento em nuvem',/^armazenamento( e compartilhamento)? em nuvem( onedrive google drive| onedrive e google drive)?$/],
 ['Informática','Segurança da informação',/^seguranca virus (golpes digitais )?antivirus (e )?firewall$/],
 ['Informática','Inteligência artificial',/^conceitos basicos (de inteligencia artificial e computacao em nuvem|e aplicacoes de inteligencia artificial generativa)$/],
 ['Legislação e Ética na Administração Pública','Ética na função pública',/^(conceito de )?etica na funcao publica( e conduta profissional)?$/],
 ['Redação Oficial','Redação oficial',/^(redacao oficial|caracteristicas das comunicacoes oficiais e padrao oficio .*)$/],
 ['Arquivologia e Gestão Documental','Organização e arquivamento de documentos',/^(tipos de arquivos e metodos de arquivamento|organizacao de arquivos fisico ?s e digitais .*)$/]
]
function classify19(d,raw,path=[]){
 let text=String(raw).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),hit=text.match(/\b(lei|decreto|resolucao|portaria)(?:\s+(?:cofen|confef|tcu|cnj))?(?:\s+(?:federal|complementar|n[º°o.]?))*\s*(\d[\d.]*)\s*\/\s*(\d{4}|\d{2})\b/),n=clean19(raw),law=(hit?law75({lawKey182:hit[1]+':'+hit[2].replace(/\./g,'')+':'+hit[3]}):'')||(/^((crfb|cf)( 1988| 88)?|constituicao federal)( |$)/.test(n)?'cf':/^adct\b/.test(n)?'adct':({lgpd:'13709:18',lai:'12527:11'})[n])
 if(/lei complementar/.test(n)&&law)law='LC '+law
 if(law&&/^(resolucao|portaria)/.test(law)&&!law.split(':')[3])law+=':'+(n.match(/\b(cofen|confef|tcu|cnj)\b/)?.[1]||norm(d))
 let m=law?category73('',law,n,''):mother19(d)
 if(!law&&/^redacao oficial$/.test(n))m='Redação Oficial'
 if(!law)for(let [disc,title,pattern,same] of families1902)if(m===disc&&pattern.test(n))return {d:m,t:title,theme:title,key:JSON.stringify([norm(m),'family',clean19(title)]),family:true,same}
 let title=law?label75(law):variants19.get(n)||String(raw).trim(),key=law?'law:'+law:clean19(title)
 if(!law&&/^(conceito|conceitos|introducao|principios|especies|caracteristicas|definicao|classificacao|generalidades|fundamentos|legislacao pertinente|conceitos fundamentais|conceitos basicos)$/.test(n))key+='@'+path.map(clean19).join('/')
 return {d:m,t:title,key:JSON.stringify([norm(m),key]),law,theme:law?title:(m==='Licitações e Contratos'||m==='Direito Constitucional'?path[0]||title:macro73(m,n)||path[0]||title)}
}
function collect19(c,db){
 const out=new Map(),parents=new Set(),rows=c.program96||[],lookup=new Map(),topics=linked96(c)
 const pathkey=(r,p)=>JSON.stringify([norm(r.section||''),norm(r.d),p.map(clean19)])
 for(let r of rows){
  for(let id of r.ids||[])lookup.set(String(id),r)
  if(r.num)for(let j=1;j<r.p.length;j++)parents.add(pathkey(r,r.p.slice(0,j)))
 }
 for(let t of topics){
  let r=lookup.get(String(t.id)),path=r?.p||[...(t.path52||[]),t.t],raw=path.at(-1)||t.t
  if(!raw||(!t.article182&&r&&parents.has(pathkey(r,path))))continue
  let d=r?.d||names[t.d],x=classify19(d,raw,path.slice(0,-1))
  if(t.article182&&t.lawKey182){
   let law=law75(t)||t.lawKey182
   x={law,t:label75(law),d:category73('',law,'',''),key:JSON.stringify([norm(category73('',law,'','')),'law:'+law]),theme:label75(law)}
  }
  let v=out.get(x.key)||{...x,scope:new Set(),articles:new Set(),original:new Set(),refs:new Set(),done:false,studied:false,finished:new Set()}
  let article=t.article182?String(t.article182):''
  if(article)v.articles.add(article)
  else {let sig=x.law==="13709:18"&&/^(lei n 13 709 2018 lei geral de protecao de dados lgpd|nocoes da lei geral de protecao de dados lgpd lei n 13 709 2018)$/.test(clean19(raw))?"lgpd":x.law||x.family&&!x.same?clean19(raw):x.key;if(!v.scope.has(sig))v.original.add(String(raw).trim());v.scope.add(sig)}
  let refs=[t.id,...(t.baseIds||[])].map(String)
  if(!x.law&&(!x.family||x.same||clean19(db?.get(x.key)?.[0]?.t)===clean19(raw))&&!/^art(igo)? [0-9]/.test(clean19(raw))&&db?.get(x.key)?.length===1)refs.push(String(db.get(x.key)[0].id))
  for(let id of refs)v.refs.add(id)
  if(refs.some(id=>db?.complete.has(id))){if(article)v.finished.add(article);else v.done=true}
  v.studied||=refs.some(id=>db?.seen.has(id))
  out.set(x.key,v)
 }
 for(let v of out.values())if(v.articles.size)v.done=v.finished.size===v.articles.size
 return out
}
function equal19(a,b){return a.size===b.size&&[...a].every(x=>b.has(x))}
function relation19(a,b){
 if(!a.law)return equal19(a.scope,b.scope)?'Equivalente':'Parcial'
 if(a.articles.size||b.articles.size)return equal19(a.articles,b.articles)?'Mesmos artigos cadastrados':[...a.articles].some(x=>b.articles.has(x))?'Parcial':'Conferir recorte'
 return equal19(a.scope,b.scope)?'Mesma redação normalizada':'Conferir recorte'
}
function knowledge19(){
 let index=new Map(),seen=index.seen=new Set(),complete=index.complete=new Set()
 function record(id,done){
  if(!id)return
  seen.add(String(id));if(done)complete.add(String(id))
  if(String(id).startsWith('group30:'))try{for(let x of JSON.parse(id.slice(8))[2])if(typeof x==='string'&&!x.startsWith('group30:'))record(x,done)}catch{}
 }
 for(let t of s.topics){
  if(t.done)record(t.id,true)
  if(t.contestId||s.hiddenDisc100?.includes(+t.d)||!names[t.d]||!t.t)continue
  let path=[...(t.path52||[])];if(clean19(path.at(-1))===clean19(t.t))path.pop()
  let x=classify19(names[t.d],t.t,path);if(/^art(igo)? [0-9]/.test(clean19(t.t)))x.key+=JSON.stringify(path.map(clean19))
  if(!index.has(x.key))index.set(x.key,[])
  index.get(x.key).push(t)
 }
 for(let p of s.plans||[])if(p.done)for(let id of [p.topicId,...(p.joint07?.ids||p.group30?.ids||[])])record(id,p.contentFinished19)
 for(let l of s.logs||[])if(+l.m>0||+l.n>0)record(l.topicId,false)
 return index
}
function identify19(row,index){
 let x=classify19(row.d,row.p.at(-1),row.p.slice(0,-1)),hits=index.get(x.key)||[]
 if(index.laws06){
 const refs=resolutions28(row.p.at(-1),index.contest28,index.laws06)
 if(refs){
 const linked=refs.filter(q=>q.key)
 return {...x,hits:linked.map(q=>({t:q.label})),status:linked.length===refs.length?'Localizada em Legislações ou no Edital Mestre · '+linked.length+' de '+refs.length:'Conferir órgão ou cadastro · '+linked.length+' de '+refs.length+' localizadas'}
 }
 }
 if(x.law&&index.laws06){
 let key=key182(row.p.at(-1)),articles=index.laws06.get(key)
 if(articles?.length)return {...x,hits:articles,status:'Norma localizada no Edital Mestre'}
 }
 return {...x,hits,status:hits.length>1?'Conferir '+hits.length+' correspondências':hits.length===1?(x.law?'Conferir norma':'Correspondência no Mestre'):'Sem correspondência direta'}
}
window.recognition27=(rows,c)=>preview19(rows,c)
function preview19(rows,c){
 let idx=knowledge19(),seen=new Set(),hits=0,repeat=0
 if(typeof master182==='function')idx.laws06=master182();idx.contest28=c
 let body=rows.map(r=>{
  let x=identify19(r,idx),dup=seen.has(x.key);seen.add(x.key)
  if(x.hits.length)hits++
  if(dup)repeat++
  return '<div class="cmp70item"><b>'+esc(x.d)+'</b> · '+esc(r.p.at(-1))+'<br><small>'+esc(x.status)+(dup?' · Tema repetido':'')+(x.hits.length===1?' · '+esc(x.hits[0].t):'')+'</small></div>'
 }).join('')
 return '<details class="cmp69card"><summary>Reconhecimento V19 · '+hits+' de '+rows.length+' linhas com correspondência · '+repeat+' repetições</summary><small>Inclui títulos e itens desmarcados. Sugestões para conferência. Os textos e vínculos permanecem independentes.</small>'+body+'</details>'
}
const draft19=render84
render84=function(i){
 const result=draft19.apply(this,arguments),el=$('preview61')?.querySelector('.preview181')
 if(el){el.querySelector('.v19preview')?.remove();let box=document.createElement('div');box.className='v19preview';box.innerHTML=preview19((draft77(i).rows||[]).filter(r=>r.p?.length),s.contests[i]);el.prepend(box)}
 return result
}
const pct69=(n,d)=>d?100*n/d:0;
function bar(n){return `<span class="cmp69bar"><i style="width:${Math.min(100,n)}%"></i></span><b>${fmt(n)}%</b>`}
let pair05=0,cache05=null
function overview05(){
 if(chosen.length<=2)return panel()
 const db=knowledge19()
 cache05=chosen.map(id=>s.contests.find(c=>String(c.id)===id)).filter(Boolean).map(c=>({c,u:collect19(c,db)}))
 let all=new Set(cache05.flatMap(x=>[...x.u.keys()])),common=[...all].filter(k=>cache05.every(x=>x.u.has(k)))
 let pairs=[]
 for(let i=0;i<cache05.length;i++)for(let j=i+1;j<cache05.length;j++){
 let x=cache05[i],y=cache05[j],n=[...x.u.keys()].filter(k=>y.u.has(k)).length,total=x.u.size+y.u.size-n
 pairs.push({pair:[x,y],label:esc(x.c.name)+' × '+esc(y.c.name)+' · '+(x.u.size&&y.u.size?fmt(pct69(n,total))+'%':'sem conteúdo')})
 }
 if(!pairs.length)return '<p>Selecione novamente os editais disponíveis.</p>'
 if(pair05>=pairs.length)pair05=0
 cache05=pairs
 return '<section class="cmp69card multi05"><b>'+chosen.length+' editais · '+common.length+' temas comuns a todos em '+all.size+' distintos</b><label>Comparação detalhada <select onchange="cmp69.pair(this.value)">'+pairs.map((x,i)=>'<option value="'+i+'" '+(i===pair05?'selected':'')+'>'+x.label+'</option>').join('')+'</select></label></section><div id="pair05">'+panel()+'</div>'
}
function model(){
 let db=chosen.length>2?null:knowledge19(),a=chosen.length>2?cache05[pair05].pair:chosen.map(id=>s.contests.find(c=>String(c.id)===id)).filter(Boolean).map(c=>({c,u:collect19(c,db)}))
 let all=[...new Set(a.flatMap(x=>[...x.u.keys()]))],common=all.filter(k=>a.every(x=>x.u.has(k)))
 let get=k=>a.map(x=>x.u.get(k)).filter(Boolean)
 let full=common.filter(k=>['Equivalente','Mesmos artigos cadastrados','Mesma redação normalizada'].includes(relation19(...get(k))))
 let load=[]
 for(let k of all){
  let vs=get(k),arts=new Set(vs.flatMap(v=>[...v.articles])),done=new Set(vs.flatMap(v=>[...v.finished]))
  if(arts.size)load.push({articles:arts.size,finished:done.size})
  else if(vs.length===2&&!full.includes(k))load.push(...vs.map(v=>({done:v.done})))
  else load.push({done:vs.some(v=>v.done)})
 }
 return {a,all,common,full,get,load}
}
function groups(keys,m){
 return keys.map(k=>{
 let vs=m.get(k),v=vs[0],shared=vs.length===2
 let tag=!shared?'':m.full.includes(k)?'<small style="color:#278453">✓ Integral</small>':('<small style="color:#a37b24">◐ '+(relation19(...vs)==='Parcial'?'Parcial':'A conferir')+'</small>')
 let texts=x=>[...x.original].filter((t,i,list)=>!x.law||list.length===1||!/^((nocoes da )?lei n [0-9 ]+|nocoes da lei geral de protecao de dados lgpd lei n [0-9 ]+)$/.test(clean19(t))||!list.some(y=>clean19(y).length>clean19(t).length)).map(t=>'<p>'+esc(t)+'</p>').join('')
 if(!shared)return '<div class="cmp70item">'+(v.law||!v.original.size?esc(v.t):texts(v))+'</div>'
 let label=esc(v.t)+' '+tag
 if(vs.every(x=>!x.original.size||[...x.original].every(t=>t===v.t)))return '<div class="cmp70item">'+label+'</div>'
 return '<details class="cmp70item variants1901" ontoggle="cmp69.syncCard(this.closest(&quot;.cmp70fold&quot;))"><summary>'+label+'</summary>'+vs.map((x,i)=>'<section><b>'+esc(m.a[i].c.name)+'</b>'+(texts(x)||esc(x.t))+'</section>').join('')+'</details>'
 }).join('')||'<small>Nenhum conteúdo</small>'
}
function columns1901(d,m,cards){
 return '<div class="cmp70cols" style="--n:3">'+cards.map((ks,i)=>'<div class="cmp70col '+['common','first','second'][i]+'"><b>'+(i?'▤ Exclusivos '+esc(m.a[i-1].c.name):'✓ Conteúdos em comum')+'</b><div>'+groups(ks.filter(k=>m.get(k)[0].d===d),m)+'</div></div>').join('')+'</div>'
}
let current19
function panel(){
 let m=current19=model(),{a,all,common,full,get}=m
 if(a.length!==2||a.some(x=>!x.u.size))return '<p>Selecione dois editais com conteúdos cadastrados.</p>'
 let rows=[...new Set(all.map(k=>get(k)[0].d))].sort((x,y)=>x.localeCompare(y,'pt-BR'))
 let cards=[common,...a.map(x=>all.filter(k=>x.u.has(k)&&!common.includes(k)))]
 let byDisc=rows.map(d=>({d,owners:a.map(x=>[...x.u.values()].some(v=>v.d===d))})),sets=[byDisc.filter(r=>r.owners.every(Boolean)),...a.map((_,i)=>byDisc.filter(r=>r.owners[i]&&!r.owners[1-i]))];let studied=common.filter(k=>get(k).some(v=>v.studied))
 return `<section class="cmp69panel"><div class="cmp69head">Comparador de editais <button onclick="cmp69.close()">×</button></div><div class="cmp69body"><div class="cmp69kpis">${[
 ['Compatibilidade por tema',fmt(pct69(common.length,all.length))+'%',common.length+' comuns em '+all.length+' distintos'],
 ['Recortes coincidentes',full.length+' / '+common.length,(common.length-full.length)+' parciais ou a conferir'],
 ['Temas comuns com estudo',studied.length+' / '+common.length,'Inclui sessões e questões'],
 ['Carga conjunta estimada','<span id="cmp70load">—</span>','Conteúdo, revisão e questões']
 ].map(([l,v,t])=>`<div><small>${l}</small><strong>${v}</strong><small>${t}</small></div>`).join('')}</div>
 <div class="cmp69card"><h3>Participação dos temas comuns em cada edital</h3>${a.map(x=>`<div class="cmp69line"><b>${esc(x.c.name)}</b><span>${common.length} de ${x.u.size} temas</span>${bar(pct69(common.length,x.u.size))}</div>`).join('')}<small>Cada norma conta uma vez. O percentual inclui temas parciais. Abra uma disciplina para comparar os conteúdos. A seta ao lado de um tema mostra as redações dos editais.</small></div>
 <div class="grid1903">${sets.map((rs,i)=>`<details class="cmp69card cmp70fold" ontoggle="cmp69.syncCard(this)" ${i?'':'open'}><summary style="color:${['#278453','#527da6','#a68b65'][i]}">${i?'▤ Disciplinas exclusivas · '+esc(a[i-1].c.name):'✓ Disciplinas em comum'} · ${rs.length}${rs.length?'<button type="button" class="all1903" onclick="event.preventDefault();event.stopPropagation();cmp69.allCard(this.closest(&quot;details&quot;))">Expandir tudo</button>':''}</summary>${rs.map(({d})=>{
 let sub=cards[i].filter(k=>get(k)[0].d===d),total=all.filter(k=>get(k)[0].d===d).length
 return `<details class="cmp71discipline" ontoggle="cmp69.syncCard(this.closest(' .cmp70fold'))"><summary>${esc(d)} <small>${sub.length} conteúdos${i?'':' · '+fmt(pct69(sub.length,total))+'%'}</small></summary>${i?groups(sub,m):columns1901(d,m,cards)}</details>`}).join('')||'<small>Nenhuma disciplina</small>'}</details>`).join('')}</div>
 <div class="cmp69card"><h3>Viabilidade da preparação</h3><div id="cmp69projection" aria-live="polite"></div><details class="tune04"><summary>Ajustar estimativa</summary><div class="cmp69params"><label>Novo bloco (min) <input id="cmp69min" type="number" min="1" max="600" value="90" oninput="cmp69.project()"></label><label>Revisão (min) <input id="cmp70rev" type="number" min="1" max="600" value="35" oninput="cmp69.project()"></label><label>Questões (%) <input id="cmp69reserve" type="number" min="0" max="90" value="20" oninput="cmp69.project()"></label><label>Artigos por bloco <input id="per19" type="number" min="1" max="500" value="15" oninput="cmp69.project()"></label></div><label>Horas semanais simuladas <input id="week04" type="number" min="0" max="168" step="0.5" placeholder="Usar metas" oninput="cmp69.project()"></label></div><div id="split04"></div><small>Deixe as horas em branco para usar suas metas e dias de descanso. A simulação distribui as horas igualmente pela semana.</small></details></div></div></section>`}
window.cmp69={
syncCard(card){
 if(!card)return
 const b=card.querySelector('.all1903')
 if(!b)return
 const expanded=card.open&&[...card.querySelectorAll('details')].every(x=>x.open)
 b.textContent=expanded?'Recolher tudo':'Expandir tudo'
 b.setAttribute('aria-expanded',String(expanded))
},
allCard(card){
 const nodes=[...card.querySelectorAll('details')]
 const expand=!card.open||nodes.some(x=>!x.open)
 card.open=expand
 for(const node of nodes)node.open=expand
 this.syncCard(card)
},
toggle(){opened=!opened;calculated=false;render()},close(){opened=false;calculated=false;if(window.radarPlus21?.active())window.radarPlus21.tab(0);else render()},select(el){pair05=0;cache05=null;chosen=[...document.querySelectorAll('.cmp69choice:checked')].map(x=>x.value);calculated=false;document.getElementById('cmp69run').disabled=chosen.length<2;document.getElementById('cmp69result').innerHTML=''},pair(i){pair05=Number(i);document.getElementById('pair05').innerHTML=panel();this.project()},
run(){
 const target=document.getElementById('cmp69result')
 if(chosen.length<2){target.textContent='Marque pelo menos dois editais.';return}
 try{calculated=true;pair05=0;target.innerHTML=overview05();this.project();target.scrollIntoView?.({block:'start',behavior:'smooth'})}
 catch(e){console.error(e);calculated=false;target.textContent='Não foi possível comparar. Confira os conteúdos salvos nos editais selecionados.'}
},project(){
 let el=id=>document.getElementById(id)
 if(!el('cmp69projection')||!current19)return
 let val=(id,d,max,low=1)=>Math.min(max,Math.max(low,el(id).value===''?d:Number(el(id).value)||0))
 let min=val('cmp69min',90,600),rev=val('cmp70rev',35,600),reserve=val('cmp69reserve',20,90,0),per=Math.floor(val('per19',15,500))
 let fresh=0,reviewed=0
 for(let v of current19.load)if(v.articles){fresh+=Math.ceil((v.articles-v.finished)/per);reviewed+=Math.ceil(v.finished/per)}else if(v.done)reviewed++;else fresh++
 let base=fresh*min+reviewed*rev,needed=base/(1-reserve/100)
 const now=today(),start=Date.parse(now),date=i=>new Date(start+i*86400000).toISOString().slice(0,10)
 const exams=current19.a.map(({c})=>{
 let d=c.examDate,valid=/^\d{4}-\d{2}-\d{2}$/.test(d||'')&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d
 return {name:esc(c.name),label:valid?d.split('-').reverse().join('/'):'Data a confirmar',days:valid?(Date.parse(d)-start)/86400000:null}
 })
 const week=el('week04').value,manual=week!=='',first=Math.min(...exams.map(x=>x.days??Infinity))
 let summary=exams.some(x=>x.days===null)?'A estimativa de tempo disponível depende das duas datas.':first<0?'O período de preparação conjunta já terminou.':''
 if(!summary){
 let available=0
 if(manual)available=val('week04',0,168,0)*first/7
 else for(let i=0;i<first;i++)available+=Math.max(0,Number(target164(date(i)))||0)/60
 let diff=Math.round((available-needed/60)*10)/10
 summary='<div class="balance04"><span>Até a véspera da primeira prova</span><b style="color:'+(diff<0?'#a35b24':'#278453')+'">'+(diff<0?'Faltam '+fmt(-diff)+' h':diff>0?'Sobram '+fmt(diff)+' h':'Tempo suficiente')+'</b></div><small>'+fmt(available)+' h disponíveis'+(manual?' na simulação':' pelas metas')+' · '+fmt(needed/60)+' h estimadas para os dois editais</small>'
 }
 el('cmp70load').textContent=fmt(needed/60)+'h'
 el('cmp69projection').innerHTML='<div class="dates04">'+exams.map(x=>'<div><b>'+esc(x.name)+'</b> · '+esc(x.label)+'<small>'+(x.days===null?'':x.days<0?'Data passada':x.days===0?'Hoje':x.days===1?'Amanhã':'Em '+x.days+' dias')+'</small></div>').join('')+'</div>'+summary
 el('split04').textContent='Novos conteúdos · '+fmt(fresh*min/60)+' h   |   Revisão · '+fmt(reviewed*rev/60)+' h   |   Questões · '+fmt((needed-base)/60)+' h'
}};
contestsPage=function(){let html=original();if(contestEdit!==null)return html;let button=`<button class="cmp69button" onclick="cmp69.toggle()">⇄ Comparar editais</button>`;html=html.replace('<div class="line">','<div class="line">'+button);if(!opened)return html;return html+chooser69()};
function chooser69(){let available=new Set(s.contests.map(c=>String(c.id)));let valid=chosen.filter(id=>available.has(id));if(valid.length!==chosen.length){chosen=valid;calculated=false;cache05=null;pair05=0}let chooser=`<section class="cmp69card cmp69choose"><h3>Selecionar dois ou mais editais</h3><p style="font-size:12px;color:#526477"><svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true" style="vertical-align:-3px"><circle cx="10" cy="10" r="8.3" stroke="currentColor" stroke-width="1.6"/><circle cx="10" cy="6" r="1.2" fill="currentColor"/><path d="M10 9v5" stroke="currentColor" stroke-linecap="round" stroke-width="2"/></svg> Visão global: comparação por disciplinas e macroconteúdos, sem análise individual de artigos, incisos ou alíneas. Compatibilidade integral ou parcial é estimada conforme o cadastro; nomenclaturas diferentes podem exigir conferência.</p><div class="cmp69choices">${s.contests.map(c=>`<label><input class="cmp69choice" type="checkbox" value="${esc(String(c.id))}" ${chosen.includes(String(c.id))?'checked':''} onchange="cmp69.select(this)"> ${esc(c.name)}</label>`).join('')}</div><div class="line"><button onclick="cmp69.close()">Cancelar</button><button id="cmp69run" onclick="cmp69.run()" ${chosen.length<2?'disabled':''}>Comparar</button></div></section><div id="cmp69result">${calculated?overview05():''}</div>`;if(calculated)queueMicrotask(()=>window.cmp69.project());return chooser}
window.cmp69.radarHtml=function(){return chooser69()};
if(typeof groups97==='function'){
 const previous=groups97
 groups97=function(c){
 const groups=previous(c)
 if(!/\btcdf\b|tribunal de contas do distrito federal/i.test([c.name,c.org,c.title].join(' ')))return groups
 const topics=new Map(s.topics.map(t=>[String(t.id),t]))
 for(let [,m] of groups){
 let admin=[...m.keys()].find(d=>norm61(d)==='direito administrativo')
 if(!admin)continue
 for(let [acronym,number,key] of [['lai','12527','lei:12527:11'],['lgpd','13709','lei:13709:18']]){
 let name=[...m.keys()].find(d=>norm61(d).split(' ')[0]===acronym)
 if(!name)continue
 let main=m.get(admin),other=m.get(name)
 let matches=r=>r.ids.some(id=>topics.get(String(id))?.lawKey182===key)||r.p.some(v=>norm61(v).replace(/ /g,'').includes(number)||norm61(v)===acronym)
 let root=main.find(r=>matches(r)&&r.num)||main.find(matches)
 if(!other.length||!other.every(matches))continue
 if(!root){
 let origin=other.find(r=>r.ids.some(id=>norm61(c.original61?.[id]||'').startsWith('direito administrativo ')))
 if(!origin)continue
 main.push(...other.map(r=>({...r,d:admin})));m.delete(name);continue
 }
 let existing=new Set(main.flatMap(r=>r.ids.map(String)))
 for(let r of other){
 let ids=r.ids.filter(id=>!existing.has(String(id)))
 if(!ids.length)continue
 let article=ids.some(id=>topics.get(String(id))?.article182)
 let p=r.p.slice()
 if(article){
 let numberArt=topics.get(String(ids[0]))?.article182
 let duplicate=main.findIndex(z=>z.ids.some(id=>{let t=topics.get(String(id));return numberArt&&t?.lawKey182===key&&t.article182===numberArt}))
 if(duplicate>=0){main[duplicate]={...main[duplicate],ids:[...main[duplicate].ids,...ids]};ids.forEach(id=>existing.add(String(id)));continue}
 let pos=p.findIndex(v=>norm61(v).replace(/ /g,'').includes(number)||norm61(v)===acronym)
 p=[...root.p,...p.slice(pos+1)]
 }else if(r.num&&r.num===root.num&&clean19(r.p.at(-1))===clean19(root.p.at(-1))){
 let idx=main.indexOf(root);root={...root,ids:[...root.ids,...ids]};main[idx]=root;ids.forEach(id=>existing.add(String(id)));continue
 }
 main.push({...r,p,d:admin,ids});ids.forEach(id=>existing.add(String(id)))
 }
 m.delete(name)
 }
 }
 return groups
 }
}
if(typeof groups97==='function'){
 const prior06=groups97
 groups97=function(c){
 const blocks=prior06(c)
 if(!c.independent18)return blocks
 const byId=new Map(s.topics.map(t=>[String(t.id),t]))
 for(const [,disciplines] of blocks){
 const origins=new Map(),pathKey=p=>JSON.stringify(p.map(clean19))
 for(const [d,rows] of disciplines)for(const r of rows){
 if(!r.num||!r.p?.length)continue
 const key=pathKey(r.p)
 if(!origins.has(key))origins.set(key,new Set())
 origins.get(key).add(d)
 }
 const output=new Map([...disciplines.keys()].map(d=>[d,[]]))
 for(const [d,rows] of disciplines)for(const r of rows){
 let target=d
 if(!r.num&&r.ids.some(id=>byId.get(String(id))?.article182)){
 for(let j=r.p.length-1;j>0;j--){
 const candidates=origins.get(pathKey(r.p.slice(0,j)))
 if(!candidates)continue
 if(candidates.size===1)target=[...candidates][0]
 break
 }
 }
 output.get(target).push(target===d?r:{...r,d:target})
 }
 for(const [d,rows] of output){
 if(!rows.length){disciplines.delete(d);continue}
 const unique=new Map()
 for(const r of rows){
 let k=JSON.stringify([r.num||'',r.p,r.ids.map(String).sort()])
 if(!unique.has(k))unique.set(k,r)
 }
 disciplines.set(d,[...unique.values()])
 }
 }
 return blocks
 }
}
if(typeof saveEd96==='function'){
 const saveOld=saveEd96,commitOld=commit61
 let inside=false
 async function saving(i,fn){
 if(feedbackActive1837)return
 let c=s.contests[i],pending=()=> (draft77(i).rows||[]).filter(x=>x.use&&x.mode!=='pending').length
 const count=pending()
 const job=wrap1837(async()=>{
 inside=true
 try{
 let result=fn()
 if(await result===false)return
 if(!c.saved96||s.contests[i]!==c||(count&&pending()>=count)||(!count&&!linked96(c).length))return
 let data=JSON.stringify(s)
 storage187.write(data)
 if(await storage187.flush(data))feedbackOK1837=true
 else notify21('Gravação não confirmada. Mantenha a página aberta e exporte um backup.')
 }finally{inside=false}
 },'Salvando edital…','Edital salvo!')
 try{await job()}catch(e){console.error(e);notify21('Não foi possível confirmar o salvamento do edital. Mantenha a página aberta e exporte um backup.')}
 }
 saveEd96=function(i){return saving(i,()=>saveOld(i))}
 commit61=function(i,...args){return inside?commitOld(i,...args):saving(i,()=>commitOld(i,...args))}
}
if(typeof g175form==='function'){
let proposal=null,changes10={}
const fmt07=m=>Math.floor(m/60)+'h'+String(m%60).padStart(2,'0')
const aliases15=new Map()
function refresh15(c,ts){
 const groups=new Map(),alias=new Map()
 for(const t of ts){
 const d=String(t.d),name=clean19(names[t.d]||'')
 if(!/^atualidades .*discursiva/.test(name))continue
 if(!groups.has(d))groups.set(d,[])
 groups.get(d).push(JSON.stringify([...(t.path52||[]),t.group||'',t.t].map(v=>String(v).trim())))
 }
 const seen=new Map()
 for(const [d,rows] of [...groups].sort(([a],[b])=>names[a].length-names[b].length)){
 const sig=JSON.stringify(rows.sort())
 if(!seen.has(sig))seen.set(sig,d)
 alias.set(d,seen.get(sig))
 }
 aliases15.set(String(c.id),alias)
}
window.alias24=(c,ts)=>{refresh15(c,ts);return d=>resolve15(c.id,d)}
function resolve15(id,d){return aliases15.get(String(id))?.get(String(d))||String(d)}
function titlePriority19(raw){
 return String(raw).normalize('NFC').replace(/[\u00ad\u200b]/g,'').replace(/\s+/g,' ').trim().replace(/([çÇ]) (?=(?:ões|ão)\b)/gi,'$1')
}
function selected15(){
 return [...new Set((s.priority14||[]).map(k=>{
 const [id,d,...topic]=JSON.parse(k)
 return JSON.stringify([id,resolve15(id,d),...topic.map(titlePriority19)])
 }))]
}
function key14(c,t,child=false){
 return JSON.stringify([String(c.id),resolve15(c.id,t.d),...(child?[titlePriority19(t.path52?.[0]||t.group||t.t)]:[])])
}
function rank14(c,t){
 let a=selected15(),key=key14(c,t,true)
 if(a.includes(key))return key
 key=key14(c,t)
 return a.includes(key)?key:''
}
window.priorityForm14=function(c,joint){
 if(!c)return ''
 let ts=linked96(c);refresh15(c,ts)
 let map=new Map(),selected=selected15()
 for(let t of ts){
 if(!names[t.d]||t.lawExpanded182)continue
 let k=key14(c,t)
 if(!map.has(k))map.set(k,new Set())
 map.get(k).add(key14(c,t,true))
 }
 const option=(k,name)=>'<label><input type="checkbox" value="'+esc(k).replace(/"/g,'&quot;')+'" '+(selected.includes(k)?'checked':'')+' onchange="change14(this,'+joint+')"> '+esc(name)+'</label>'
 const count=selected.filter(k=>JSON.parse(k)[0]===String(c.id)).length
 return '<details class="prior14" data-owner="'+esc(String(c.id))+'"><summary>Prioridades · '+esc(c.name||c.org)+' <span>'+count+'</span></summary><p><button type="button" onclick="clearPriority30(this,'+joint+')">Limpar prioridades</button> Marque a disciplina inteira ou escolha assuntos. Desmarcar a disciplina limpa seus assuntos.</p><div>'+[...map].map(([k,a])=>{
 const n=[...a].filter(key=>selected.includes(key)).length
 return '<section>'+option(k,names[JSON.parse(k)[1]])+(a.size>1||n?'<details '+(n?'open':'')+'><summary>Assuntos · '+a.size+' <b style="color:#236b58">'+(n?'· '+n+' em prioridade':'')+'</b></summary>'+[...a].map(key=>option(key,JSON.parse(key)[2])).join('')+'</details>':'')+'</section>'
 }).join('')+'</div></details>'
}
window.clearPriority30=function(el,joint){
 const parent=el.closest('.prior14')
 savePriority30(parent,selected15().filter(k=>JSON.parse(k)[0]!==parent.dataset.owner),joint)
}
window.change14=function(el,joint){
 const [id,d,topic]=JSON.parse(el.value)
 const a=selected15().filter(k=>{
 const [owner,disc,child]=JSON.parse(k)
 if(owner!==id||disc!==d)return true
 return topic!==undefined&&child!==undefined&&child!==topic
 })
 if(el.checked)a.push(el.value)
 savePriority30(el.closest('.prior14'),a,joint)
}
function savePriority30(parent,a,joint){
 const old=s.priority14
 s.priority14=a
 if(!persist16())s.priority14=old
 const selected=new Set(selected15())
 for(const input of parent.querySelectorAll('input'))input.checked=selected.has(input.value)
 for(const box of parent.querySelectorAll('section details')){
 const n=box.querySelectorAll('input:checked').length
 box.querySelector('b').textContent=n?'· '+n+' em prioridade':''
 if(n)box.open=true
 }
 parent.querySelector('span').textContent=[...selected].filter(k=>JSON.parse(k)[0]===parent.dataset.owner).length
 if(joint)multi07.reset()
 else{g175.rows=[];$('g175preview').innerHTML='';$('coverage32').innerHTML=''}
}
function report14(p){
 const cards=p.coverage.map(x=>x.priority14.length?'<div class="report14"><b>Prioridades · '+esc(x.name)+'</b>'+x.priority14.map(([k,n,total])=>'<div>'+esc(JSON.parse(k)[2]||names[JSON.parse(k)[1]])+' · '+n+' de '+total+(n<total?' <strong>· '+(total-n)+' fora da cobertura</strong>':' · Coberta')+'</div>').join('')+'</div>':'').join('')
 return cards?'<div class="forecasts08 priorities16">'+cards+'</div>':''

}

function marks09(){
 let keys=new Set(),ids=new Set()
 function match(t){
 if(t.lawKey182&&t.article182)return JSON.stringify([t.lawKey182,String(t.article182)])
 let path=t.path52||[]
 if(/^art\.?\s*\d/i.test(t.t)){
 let k=path.map(key182).find(Boolean)||key182(t.group||'')
 return k?JSON.stringify([k,String(art182(t.t))]):'id:'+t.id
 }
 let info=classify19(names[t.d],t.t,path)
 return info.law||info.family&&!info.same?'raw:'+norm61(names[t.d])+':'+clean19(t.t):info.key
 }
 for(let t of s.topics)if(t.review172){ids.add(String(t.id));if(!t.contestId)keys.add(match(t))}
 const parent14=new Set()
 for(const t of s.topics)if(t.review172&&!t.article182){
 let path=(t.path52||[]).slice()
 if(clean19(path.at(-1)||'')!==clean19(t.t))path.push(t.t)
 if(path.length&&t.t)parent14.add(JSON.stringify([String(t.contestId||''),String(t.d),path.map(clean19)]))
 }
 function inherited14(t){
 if(!parent14.size)return false
 let path=(t.path52||[]).map(clean19)
 for(let n=path.length;n>0;n--)if(parent14.has(JSON.stringify([String(t.contestId||''),String(t.d),path.slice(0,n)])))return true
 return false
 }
 return t=>inherited14(t)||ids.has(String(t.id))||(t.baseIds||[]).some(id=>ids.has(String(id)))||keys.size>0&&keys.has(match(t))
}
function prep09(tracks,keep,start,baseMin,limit,changes={}){
 let marked=marks09(),seen=new Set(),packs=new Map(),planned=[]
 for(let x of tracks)for(let q of x.queue.values())for(let v of q){
 if(seen.has(v.item)||![...v.item.refs.values()].flat().some(marked))continue
 seen.add(v.item)
 let owners=tracks.filter(y=>v.item.refs.has(y.id)).sort((a,b)=>a.c.examDate.localeCompare(b.c.examDate))
 let ids=owners.flatMap(y=>v.item.refs.get(y.id).map(t=>String(t.id)))
 if(keep.some(p=>p.day>=start&&p.day<owners[0].c.examDate&&!p.done&&isRevision(p)&&(p.joint07?.ids||p.group30?.ids||[p.topicId]).some(id=>ids.includes(String(id)))))continue
 let key=JSON.stringify([x.id,v.t.d,v.parent,owners.map(y=>y.id)])
 if(!packs.has(key))packs.set(key,{x,owners,members:[],ids:[]})
 let pack=packs.get(key);pack.members.push(v.t);pack.ids.push(...ids)
 }
 let missed=0
 const high=p=>p.members.some(t=>rank14(p.x.c,t))
 for(let {x,owners,members,ids} of [...packs.values()].sort((a,b)=>Number(high(b))-Number(high(a)))){
 let editKey='rev:'+ids[0],duration=changes[editKey]??baseMin
 let placed=false
 for(let day=start;day<owners[0].c.examDate;day=date(day,1)){
 let a=keep.concat(planned).filter(p=>p.day===day),own=a.filter(p=>String(p.focus61||p.contestId)===x.id),d=members[0].d
 if(a.some(isRevision)&&planned.some(p=>p.day===day&&p.d===d))continue
 if(pSum(a,'duration')+duration>target164(day)||pSum(own,'duration')+duration>x.minutes||new Set([...a.map(p=>+p.d),+d]).size>limit||new Set([...own.map(p=>+p.d),+d]).size>x.n)continue
 let label=members.length===1?members[0].t:(members[0].path52?.at(-1)||names[d])+' · '+members.length+' conteúdos',g=members.length===1?members[0]:group30(label,members)
 planned.push({day,d,t:label,topicId:g.id,group30:g.group30,focus61:x.id,contestId:x.id,joint07:{ids:[...new Set(ids)],scopes:owners.map(y=>y.id)},duration,generated175:true,activity:'Revisão',mode:'Flexível',time:'',done:false,questionGoal:0,revMode:'none',estimate10:{key:editKey,initial:baseMin,total:duration,why:'Tempo de revisão configurado'},notes:'Revisão · '+members.map(t=>t.t).join('; ')})
 placed=true;break
 }
 if(!placed)missed++
 }
 return {seen,planned,missed}
}

function estimator10(){
 const laws=new Map(),stats=new Map(),byTopic=new Map(),plans=new Map(s.plans.map(p=>[p.sessionId,p]))
 for(let [law,ts] of master182())for(let t of ts)laws.set(law+'|'+art182(t.t),t)
 for(let l of s.logs){
 let p=plans.get(l.planId)
 if(isRevision(p||l)||p?.practice09)continue
 let v=stats.get(+l.d)||{n:0,a:0,time:[]}
 v.n+=+l.n||0;v.a+=+l.a||0
 if(l.m>=10&&l.m<=600&&(p?.contentFinished19||l.contentFinished19)&&!p?.group30)v.time.push(+l.m)
 stats.set(+l.d,v)
 if(l.topicId&&l.m>0)byTopic.set(String(l.topicId),(byTopic.get(String(l.topicId))||0)+Number(l.m))
 }
 return t=>{
 let txt=String(t.t),n=norm61(txt),art=t.article182||art182(txt),law=t.lawKey182,src=laws.get(law+'|'+art)||t
 let structural=a=>Array.isArray(a)?a.reduce((s,x)=>s+1+structural(x.children),0):0
 let chars=src.legalText104?.length||0,parts=structural(src.legalStructure),min,why=[]
 if(art&&law){
 min=chars||parts?12+chars/115+parts*1.3:25
 why.push(chars||parts?'Artigo · '+chars+' caracteres e '+parts+' subdivisões':'Artigo sem texto detalhado · estimativa inicial')
 }else{
 let count=Math.min(14,(txt.match(/[,;]|\s+(?:e|ou)\s+/gi)||[]).length)
 let calc=/juros|equacoes|raciocinio logico|probabilidade|combinatoria|porcentagem|regra de tres|calculo|estatistica|progressoes/.test(n)
 let dense=/direitos e garantias|direitos fundamentais|controle de constitucionalidade|licitacoes|improbidade|execucao orcamentaria|principios fundamentais|gestao de contratos|poderes administrativos/.test(n)
 min=30+count*12+Math.min(70,Math.max(0,txt.length-65)*0.34)+(calc?30:dense?25:0)
 why.push((calc?'Cálculos e exercícios':dense?'Teoria abrangente':'Teoria')+' · '+(count+1)+(count?' partes estimadas':' parte estimada'))
 }
 let v=stats.get(+t.d)
 if(v?.time.length>=3){let a=[...v.time].sort((a,b)=>a-b),median=a[Math.floor(a.length/2)];min*=Math.min(1.3,Math.max(.8,1+.2*(median/60-1)));why.push('ritmo de sessões concluídas')}
 if(v?.n>=20){let rate=v.a/v.n;min*=rate<.7?1.2:rate>=.9?.95:1;why.push(Math.round(rate*100)+'% de acertos na disciplina')}
 let logged=byTopic.get(String(t.id))||0
 if(logged){min-=Math.min(min*.5,logged);why.push('estudo anterior registrado')}
 return {minutes:Math.max(15,Math.min(600,Math.round(min/5)*5)),why:why.join(' · ')}
 }
}
function parse10(value){
 let v=String(value).trim().toLowerCase(),h=v.match(/^(\d+)\s*(?:h|:)\s*(\d{0,2})\s*(?:min)?$/)
 let n=h&&+h[2]<60?60*+h[1]+ +h[2]:/^\d+$/.test(v)?+v:NaN
 if(!Number.isInteger(n)||n<15||n>1440)throw Error('Use minutos ou horas e minutos, por exemplo 45, 1h30 ou 1:30. Mínimo de 15 min e máximo de 24h.')
 return n
}
function index13(tracks,bank,byId,used){
 for(let x of tracks){
 let ts=linked96(x.c),rows=x.c.program96||[],map=new Map(),parents=new Set()
 refresh15(x.c,ts)
 if(!ts.length)throw Error('Salve o conteúdo de '+x.c.name+' antes de gerar.')
 const pk=(r,p)=>JSON.stringify([r.section,r.d,p.map(clean19)])
 for(let r of rows){for(let id of r.ids||[])map.set(String(id),r);if(r.num)for(let j=1;j<r.p.length;j++)parents.add(pk(r,r.p.slice(0,j)))}
 for(let t of expand209(ts)){
 let r=t.lesson209?null:map.get(String(t.id)),path=r?.p||[...(t.path52||[]),t.t],raw=path.at(-1)||t.t
 if(!raw||!names[t.d]||t.lawExpanded182||(!t.article182&&r&&parents.has(pk(r,path))))continue
 let info=classify19(r?.d||names[t.d],raw,path.slice(0,-1))
 let k=t.lawKey182&&t.article182?JSON.stringify(['art',t.lawKey182,String(t.article182)]):JSON.stringify([info.key,info.law||info.family&&!info.same?clean19(raw):'',/^art(igo)? [0-9]/.test(clean19(raw))?path.slice(0,-1).map(clean19):''])
 if(t.rKey20&&!t.article182&&(!info.same||raw.length<26))k='rf:'+t.rKey20
 if(t.lesson209)k="pt209:"+t.lesson209
 let item=bank.get(k)||{k,refs:new Map()}
 bank.set(k,item);byId.set(String(t.id),item)
 if(!item.refs.has(x.id))item.refs.set(x.id,[])
 item.refs.get(x.id).push(t)
 if(t.lesson209&&item.refs.get(x.id).length>1)continue
 if(t.done||t.review172)used.add(k)
 let parent=path.slice(0,-1).join(' › ')||t.group||raw
 let d=+resolve15(x.id,t.d)
 if(!x.queue.has(d))x.queue.set(d,[])
 if(d===+t.d||!item.refs.get(x.id).some(z=>+z.d===d))x.queue.get(d).push({item,t,parent})
 }
 }
}
function name20(t){
 const k=t.lawKey182
 const known={cf:'Constituição Federal de 1988',adct:'Ato das Disposições Constitucionais Transitórias','lei:12527:11':'Lei nº 12.527/2011 — Acesso à Informação (LAI)','lei:13709:18':'Lei nº 13.709/2018 — Proteção de Dados Pessoais (LGPD)','lei:14133:21':'Lei nº 14.133/2021 — Licitações e Contratos Administrativos','lei:8429:92':'Lei nº 8.429/1992 — Improbidade Administrativa','lei:9784:99':'Lei nº 9.784/1999 — Processo Administrativo','lei:12846:13':'Lei nº 12.846/2013 — Lei Anticorrupção','lc:101:00':'LC nº 101/2000 — Responsabilidade Fiscal','lc:840:11':'LC nº 840/2011 — Servidores Públicos do DF'}
 if(Object.hasOwn(known,k))return known[k]
 if(s.library182?.[k]?.title)return s.library182[k].title
 const [kind,num,year,org]=k.split(':')
 if(num&&year)return (({lei:'Lei',lc:'LC',decreto:'Decreto',resolucao:'Resolução',portaria:'Portaria'})[kind]||kind)+(org?' '+org.toUpperCase():'')+' nº '+num.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+'/'+year
 return t.path52?.[0]||t.group||k
}


window.mdLawLabel43=function(p){
 const label=planLabel(p)
 if(!label||p.errorNote38)return label
 const root=topicById(p.topicId), keys=new Map(), parents=new Set()
 const ids=new Set([...(p.group30?.ids||root?.group30?.ids||[]),...(p.joint07?.ids||[])])
 const add=t=>{
 const path=t?.path52?.length?[...t.path52]:String(t?.group||'').split(' › ')
 const chain=path.reverse().map(x=>String(x).trim()).filter(Boolean)
 const parent=chain.find(x=>!label.toLowerCase().includes(x.toLowerCase()))
 if(parent)parents.add(parent)
 if(t?.lawKey182){keys.set(t.lawKey182,t);return}
 for(const x of chain){
 const found=laws34(x), key=key182(x)
 if(found.length>1){for(const k of found)keys.set(k,t);return}
 if(key){keys.set(key,t);return}
 if(/^ADCT\b/i.test(x)){keys.set('adct',t);return}
 }
 }
 if(root)add(root)
 for(const id of ids){const t=topicById(id);if(t&&t!==root)add(t)}
 if(!keys.size&&!parents.size&&p.generated175&&p.notes?.includes(' › '))add({group:p.notes.split(' › ').slice(0,-1).join(' › ')})
 const generic=/^(?:legislação\b|arts?\b|artigos?\b|capítulo|título|seção|subseção|disposições|parágrafo|inciso|alínea|anexo|livro\b)/i.test(label)
 const titles=[]
 for(const [key,t] of keys){
 const title=key==='cf'?'CF/88':key==='adct'?'ADCT':name20({...t,lawKey182:key}).split(/\s+[-–—(]/)[0].trim()
 if(title&&!label.includes(title)&&!laws34(label).includes(key)&&key182(label)!==key)titles.push(title)
 }
 if(!keys.size&&generic&&parents.size===1)titles.push([...parents][0])
 return titles.length?[...new Set(titles)].join(' + ')+' · '+label:label
}
function lawLines20(rows){
 const printed=new Set()
 return rows.map(row=>{
 const g=row.law
 if(!g)return '<p>'+esc(row.label)+' <small> · '+esc(row.reason)+'</small></p>'
 if(printed.has(g))return ''
 printed.add(g)
 const {done,planned,out}=g,n=done.length+planned.length,total=n+out.length
 const list=a=>a.slice().sort((x,y)=>x.localeCompare(y,'pt-BR',{numeric:true})).join(', ')
 const display=(label,a)=>a.length?'<div>'+label+' · '+esc(list(a))+'</div>':''
 const summary=!n?'Todos os '+total+' artigos do edital fora da cobertura':n+' de '+total+' cobertos · '+out.length+' fora'
 const detail=!n?'':n<=out.length?display('Já estudados',done)+display('No cronograma',planned):display('Fora da cobertura',out)
 const reasons=[...g.reasons].filter(([r])=>r!=='Sem agendamento').map(([r,num])=>esc(r)+' · '+num).join(' / ')
 return '<div class="law20"><b>'+esc(g.title)+'</b> · '+(total===1?'Art. '+esc(out[0])+' fora da cobertura':summary)+(Math.min(n,out.length)>8?'<details><summary>Ver artigos</summary>'+detail+'</details>':detail)+(reasons?'<div><small>'+reasons+'</small></div>':'')+'</div>'
 }).join('')
}

window.audit13=function(){
 const mark=marks09(),waiting=s.unscheduled11||[],now=today()
 return s.contests.map(c=>{
 const id=String(c.id),end=c.examDate
 if(!end||end<=now)return {c,error:end?'Prova já realizada · '+brDate(end):'Data da prova não informada'}
 const bank=new Map(),byId=new Map(),x={id,c,queue:new Map()}
 if(!linked96(c).length)return {c,error:'Sem conteúdos vinculados'}
 index13([x],bank,byId,new Set())
 const done=new Set(),planned=new Set(),why=new Map(),parts=new Map(),park=new Set()
 for(const v of bank.values())if(v.refs.get(id).some(t=>t.done||mark(t)))done.add(v)
 const items=p=>new Set((p.joint07?.ids||p.group30?.ids||[p.topicId]).map(k=>byId.get(String(k))).filter(Boolean))
 for(const l of s.logs)if(!l.planId&&l.contentFinished19===true&&l.day<end)for(const v of items({topicId:l.topicId}))done.add(v)
 for(const p of s.plans){
 if(isRevision(p)||p.practice09||/^(questões|simulado|redação)$/i.test(p.activity||'')||p.movedTo)continue
 for(const v of items(p)){
 if(!p.day||p.day>=end){why.set(v,p.day?'Após a véspera':'Sem data');continue}
 if(p.done&&p.contentFinished19===true){done.add(v);continue}
 if(p.done&&!p.estimate10?.part)continue
 if(!p.done&&p.day<now){why.set(v,'Em atraso');continue}
 if(!(p.duration>0))continue
 if(!p.done&&exam31(p.day)){why.set(v,'Dia de prova · Redistribuir');continue}
 if(!p.done&&(full17(p.day)||restHit09(part17(p.day)?.period,p.time,p.duration))){why.set(v,'Conflito com descanso');continue}
 if(p.estimate10?.part){
 let a=parts.get(v)||[];a.push(p);parts.set(v,a)
 }else if(p.estimate10?.complete!==false)planned.add(v)
 else why.set(v,'Estudo parcial')
 }
 }
 for(const [v,a] of parts){
 let last=a.find(p=>p.estimate10.complete&&!p.done)
 if(last&&a.filter(p=>p.day<=last.day).reduce((m,p)=>m+Number(p.duration),0)>=last.estimate10.total)planned.add(v)
 else why.set(v,'Estudo parcial')
 }
 for(const p of waiting)if(!p.practice09&&!isRevision(p))for(const v of items(p))park.add(v)
 for(const v of done)planned.delete(v)
 const groups=new Map(),laws=new Map()
 for(const v of bank.values()){
 const t=v.refs.get(id)[0],d=names[resolve15(id,t.d)],a=groups.get(d)||[]
 const reason=park.has(v)?'Sem data após redistribuição':why.get(v)||'Sem agendamento'
 let law=null
 if(t.lawKey182&&t.article182){
 const key=JSON.stringify([d,t.lawKey182])
 if(!laws.has(key))laws.set(key,{title:name20(t),done:[],planned:[],out:[],reasons:new Map()})
 law=laws.get(key)
 const status=done.has(v)?'done':planned.has(v)?'planned':'out'
 law[status].push(String(t.article182))
 if(status==='out')law.reasons.set(reason,(law.reasons.get(reason)||0)+1)
 }
 if(done.has(v)||planned.has(v))continue
 a.push({law,label:[...(t.path52?.length?t.path52:t.group?[t.group]:[]),t.t].filter((q,i,arr)=>q&&q!==arr[i-1]).join(' › '),reason})
 groups.set(d,a)
 }
 return {c,total:bank.size,done:done.size,planned:planned.size,left:bank.size-done.size-planned.size,groups}
 })
}
window.show13=function(){
 const d=document.createElement('dialog'),w=s.unscheduled11||[]
 d.id='audit13'
 d.innerHTML='<div class="head13"><b>Análise do planejamento</b><button onclick="this.closest(\'dialog\').close()">Fechar</button></div><p>Até a véspera de cada prova · conteúdos já estudados ou marcados para revisão + estudos completos previstos. Revisões e questões não somam novos conteúdos.</p>'+
 (w.length?'<details><summary>Blocos sem data após redistribuição · '+w.length+'</summary>'+w.map(p=>'<p>'+esc((p.joint07?.scopes||[p.focus61||p.contestId]).map(id=>contest171(id)?.name).filter(Boolean).join(' + '))+' · '+esc(names[p.d]||'')+' · '+esc(p.t||'')+' · '+esc(activity25(p))+' · '+fmtDuration(p.duration)+'</p>').join('')+'<button onclick="this.closest(\'dialog\').close();manage11Open(selectedDay,\'retry\')">Reencaixar pendências</button></details>':'')+
 (audit13().map(x=>{
 let c=x.c,h='<section><b>'+esc(c.name||c.org||'Concurso')+'</b>'
 if(!x.total)return h+' · '+esc(x.error||'Sem conteúdos contabilizáveis')+'</section>'
 let n=x.done+x.planned,pct=Math.floor(n*1000/x.total)/10
 return h+' · até '+brDate(date(c.examDate,-1))+'<strong style="float:right">'+pct.toLocaleString('pt-BR')+'%</strong><progress max="'+x.total+'" value="'+n+'"></progress>'+n+' de '+x.total+' conteúdos · '+x.done+' estudados · '+x.planned+' previstos · <b>'+x.left+' fora</b>'+
 (x.left?'<details><summary>Fora da cobertura por disciplina · '+x.groups.size+'</summary>'+[...x.groups].map(([k,a])=>'<details><summary>'+esc(k)+' · '+a.length+'</summary>'+lawLines20(a)+'</details>').join('')+'</details>':'')+'</section>'
 }).join('')||'<p>Nenhum concurso cadastrado.</p>')
 document.body.append(d);d.onclose=()=>d.remove();d.showModal()
}

function schedule07(config){
 let {start,choices,replace}=config,limit=Math.max(1,+s.subjects||3)
 if(!start||start<today()||choices.length<1)throw Error('Escolha uma data a partir de hoje e pelo menos um concurso.')
 let tracks=choices.map(x=>({...x,c:contest171(x.id),queue:new Map(),last:new Map()}))
 let selected=new Set(tracks.map(x=>x.id)),end=tracks.map(x=>x.c?.examDate).sort().at(-1)
 if(selected.size!==tracks.length||tracks.some(x=>!x.c?.examDate||x.c.examDate<=start))throw Error('Cada prova deve ter data posterior ao início.')
 let days=d172days(start,end)-1
 if(days>730)throw Error('O prazo máximo é de dois anos.')
 if(tracks.some(x=>!Number.isInteger(x.n)||x.n<1||!Number.isInteger(x.minutes)||x.minutes<15*x.n))throw Error('Reserve no mínimo 15 minutos por disciplina e use números inteiros.')
 if(tracks.reduce((a,x)=>a+x.n,0)>limit)throw Error('Sua meta permite até '+limit+' disciplinas por dia. Ajuste a divisão.')
 const cap=Math.max(...Array.from({length:days},(_,i)=>+target164(date(start,i))||0))
 if(tracks.reduce((a,x)=>a+x.minutes,0)>cap)throw Error('A soma ultrapassa a maior meta diária do período ('+fmt07(cap)+').')
 let removed=[],keep=[],used=new Set(),bank=new Map(),byId=new Map(),out=[],links=[]
 for(let p of s.plans){
 let safe=replace&&!s.mdClosed169?.[p.day]&&!p.movedTo&&!p.contentFinished19&&p.day>=start&&p.day<end&&p.generated175&&!isRevision(p)&&selected.has(String(p.focus61))&&g175safe(p)&&!p.special28&&(!p.joint07||p.joint07.scopes.every(id=>selected.has(id)))&&!s.logs.some(l=>l.planId&&l.planId===p.sessionId)
 ;(safe?removed:keep).push(p)
 }
 index13(tracks,bank,byId,used)
 for(const x of tracks){
 x.unit=new Map((x.c.program96||[]).flatMap(r=>r.ids.map(id=>[id,r.d])))
 x.weights=new Map((x.c.weights20||[]).map(w=>[w.name,w.q*w.w]))
 if(x.c.adapt20){
 const metrics=metrics21(x.unit,s.topics,s.logs)
 for(const [name,[n,h]] of metrics)if(n>=20&&x.weights.has(name))x.weights.set(name,x.weights.get(name)*(1+.5*Math.max(0,1-h/n)))
 }
 x.use20=new Map()
 for(let q of x.queue.values())for(let v of q){v.unit=x.unit.get(v.t.source209||v.t.id);v.w=x.weights.get(v.unit)||1}
 }
 const spent14=new Map()
 for(let x of tracks)for(let q of x.queue.values()){
 for(let v of q)v.rank=rank14(x.c,v.t)
 q.sort((a,b)=>Number(!!b.rank)-Number(!!a.rank))
 }
 function refs(p){return p.joint07?.ids||p.group30?.ids||[p.topicId]}
 for(let p of keep){
 if(p.estimate10?.complete===false&&!p.practice09&&!isRevision(p)){
 if(p.done||p.day>=today())for(let item of new Set(refs(p).map(id=>byId.get(String(id))).filter(Boolean))){
 item.carry=(item.carry||0)+p.duration
 item.carryUntil=p.day>(item.carryUntil||'')?p.day:item.carryUntil
 item.originalTime=p.estimate10.total
 }
 continue
 }
 if(p.practice09||isRevision(p)||p.done&&!p.contentFinished19||!p.done&&p.day<today())continue
 let items=[...new Set(refs(p).map(id=>byId.get(String(id))).filter(Boolean))]
 for(let item of items)used.add(item.k)
 if(p.done||p.day<start||!items.length||!p.sessionId||!g175safe(p)||isRevision(p))continue
 let owners=tracks.filter(x=>x.c.examDate>p.day&&items.every(item=>item.refs.has(x.id)))
 if(owners.length<2)continue
 let ids=[...new Set([...refs(p),...items.flatMap(item=>owners.flatMap(x=>item.refs.get(x.id).map(t=>t.id)))])]
 if(ids.length>refs(p).length&&items.length===refs(p).length)links.push({p,joint07:{scopes:owners.map(x=>x.id),ids}})
 }
 let duration=config.review??30
 if(!Number.isInteger(duration)||duration<15||duration>600)throw Error('Informe de 15 a 600 minutos por revisão.')
 let reviews09=prep09(tracks,keep,start,duration,limit,config.changes)
 for(let item of reviews09.seen)used.add(item.k)
 out.push(...reviews09.planned)
 const predict=estimator10(),changes=config.changes||{}
 for(let item of bank.values()){
 let refsAll=[...item.refs.values()].flat(),pred=refsAll.map(predict).sort((a,b)=>b.minutes-a.minutes)[0]
 item.editKey='topic:'+String(refsAll[0].id)
 item.initial=pred.minutes;item.why=pred.why
 item.total=changes[item.editKey]??(item.carry?Math.max(15,item.originalTime-item.carry):pred.minutes)
 item.left=item.total;item.sessions=[]
 }
 for(let i=0;i<days;i++){
 let day=date(start,i),prior=keep.concat(reviews09.planned).filter(p=>p.day===day),free=target164(day)-pSum(prior,'duration'),ds=new Set(prior.map(p=>+p.d).filter(Number.isFinite))
 let active=tracks.filter(x=>day<x.c.examDate)
 if(free<15)continue
 for(let x of active){
 const essays=(x.c.weights20||[]).filter(w=>w.essay>0)
 if(!essays.length||!x.c.essay20||free<45||i%7>=x.c.essay20&&i%7!==6)continue
 const count=keep.concat(out).filter(p=>p.focus61===x.id&&p.activity==='Redação'&&p.day>=date(start,i-i%7)&&p.day<=date(start,i-i%7+6)).length
 if(count>=x.c.essay20||prior.some(p=>p.activity==='Redação'))continue
 const unit=essays[(Math.floor(i/7)*x.c.essay20+count)%essays.length],t=linked96(x.c).find(z=>x.unit.get(z.id)===unit.name)
 if(!t||(!ds.has(t.d)&&ds.size>=limit)||active.length>1&&x.minutes<45)continue
 const row={day,d:t.d,t:'Discursiva · '+unit.name+(x.c.rf20!=null?' · 20 a 30 linhas':''),focus61:x.id,contestId:x.id,joint07:{ids:[],scopes:[x.id]},duration:45,generated175:true,activity:'Redação',mode:'Flexível',time:'',done:false,questionGoal:0,manualGoal21:true,revMode:'none',notes:'Resposta manuscrita e autocorreção',essay20:true}
 out.push(row);prior.push(row);free-=45;ds.add(t.d)
 }
 let jobs=active.map(x=>{
 let a=prior.filter(p=>String(p.focus61||p.contestId)===x.id)
 return {x,spent:pSum(a,'duration'),seen:new Set(a.map(p=>+p.d))}
 })
 if(i%2)jobs.reverse()
 while(free>=15){
 jobs.sort((a,b)=>a.spent/a.x.minutes-b.spent/b.x.minutes)
 let pick
 for(let relax of ((config.flex||active.length<tracks.length)?[false,true]:[false])){
 for(let job of jobs){
 let {x,spent,seen}=job,available=Math.min(free,relax?free:x.minutes-spent)
 if(available<15)continue
 let candidates=[]
 for(let [d,q] of x.queue){
 if(!ds.has(d)&&ds.size>=limit||!relax&&!seen.has(d)&&seen.size>=x.n)continue
 let eligible14=v=>!used.has(v.item.k)&&v.item.left>0&&(!v.item.carryUntil||v.item.carryUntil<day)&&(!v.item.sessions.length||v.item.sessions.at(-1).day!==day)&&!(v.item.left>available&&available<30&&v.item.left<30)
 let v=q.find(eligible14)
 if(v&&!v.rank&&x.weights.size)for(let other of q)if((x.use20.get(other.unit)||0)/other.w<(x.use20.get(v.unit)||0)/v.w&&eligible14(other))v=other
 if(v?.rank)for(let z of q){
 if(!z.rank)break
 if((spent14.get(z.rank)||0)<(spent14.get(v.rank)||0)&&eligible14(z))v=z
 }
 if(v)candidates.push({d,v,job,available})
 }
 candidates.sort((a,b)=>Number(!!b.v.rank)-Number(!!a.v.rank)||(spent14.get(a.v.rank)||0)-(spent14.get(b.v.rank)||0)|| (x.weights.size?((x.use20.get(a.v.unit)||0)/a.v.w-(x.use20.get(b.v.unit)||0)/b.v.w):0)||Number(seen.has(a.d))-Number(seen.has(b.d))||Number(!!b.v.item.sessions.length)-Number(!!a.v.item.sessions.length)||(x.last.get(a.d)??-1)-(x.last.get(b.d)??-1))
 if(candidates.length){pick=candidates[0];break}
 }
 if(pick)break
 }
 if(!pick)break
 let {d,v,job,available}=pick,{item,t}=v,{x,seen}=job
 let dur=Math.min(item.left,available,Math.max(60,Math.min(120,Math.ceil(x.minutes/x.n))))
 if(item.left>dur&&item.left-dur<15)dur=item.left<=available?item.left:item.left-15
 if(dur<15)break
 let scopes=active.filter(y=>item.refs.has(y.id)).map(y=>y.id)
 let ids=[...new Set(scopes.flatMap(id=>item.refs.get(id).map(t=>t.id)))]
 let row={day,d,t:(item.carry?'Continuação · ':'')+t.t,topicId:t.id,focus61:x.id,contestId:x.id,joint07:{ids,scopes},duration:dur,generated175:true,activity:'Teoria + questões',mode:'Flexível',time:'',done:false,questionGoal:0,revMode:'none',notes:v.parent,estimate10:{key:item.editKey,total:item.total,initial:item.initial,why:item.why,part:item.sessions.length+1}}
 if(v.rank)spent14.set(v.rank,(spent14.get(v.rank)||0)+dur)
 x.use20.set(v.unit,(x.use20.get(v.unit)||0)+dur);out.push(row);item.sessions.push(row);item.left-=dur
 if(!item.left)used.add(item.k)
 job.spent+=dur;free-=dur;seen.add(d);ds.add(d);x.last.set(d,i)
 }
 }
 for(let item of bank.values())for(let row of item.sessions){
 row.estimate10.complete=row===item.sessions.at(-1)&&!item.left
 row.estimate10.parts=item.sessions.length
 if(item.sessions.length>1||item.left)row.t+=' · Parte '+row.estimate10.part+(item.left?' (continua)':'/'+item.sessions.length)
 }
 if(!config.single){
 for(let i=0;i<days;i++){
 let day=date(start,i),a=keep.concat(out).filter(p=>p.day===day),remaining=target164(day)-pSum(a,'duration')
 if(remaining<1||(!config.flex&&!tracks.some(x=>day>=x.c.examDate)))continue
 if(!a.length&&remaining>=15&&tracks.some(x=>day>=x.c.examDate)){
 const pool=new Map(),recent=new Map()
 for(const p of out){
 if(p.day>=day||!tracks.some(x=>x.id===p.focus61&&day<x.c.examDate))continue
 if(p.practice09){recent.set(p.topicId,p.day);continue}
 if(!p.topicId||!p.estimate10?.complete||p.joint07?.scopes.length!==1)continue
 pool.set(p.topicId,p)
 }
 const picks=new Map()
 for(const p of [...pool.values()].sort((a,b)=>(recent.get(a.topicId)||a.day).localeCompare(recent.get(b.topicId)||b.day))){
 if(!picks.has(p.d))picks.set(p.d,p)
 if(picks.size>=Math.min(limit,Math.floor(remaining/15)))break
 }
 let slots=picks.size
 for(const {d,t,topicId,focus61} of picks.values()){
 const duration=Math.floor(remaining/slots--)
 out.push({day,d,t,topicId,focus61,contestId:focus61,practice09:true,duration,generated175:true,activity:'Questões',mode:'Flexível',time:'',done:false,questionGoal:0,revMode:'none',notes:'Questões de fixação · '+t,joint07:{scopes:[focus61],ids:[topicId]}})
 remaining-=duration
 }
 if(!remaining)continue
 }
 let candidates21=a.filter(p=>!p.done&&!p.practice09&&!p.essay20&&p.topicId&&tracks.some(x=>x.id===String(p.focus61||p.contestId)&&day<x.c.examDate))
 let candidate=candidates21.find(p=>suggestion21(remaining,p.d,a)>0)||candidates21[0]
 if(!candidate)continue
 let {topicId,group30,d,t}=candidate,owner=String(candidate.focus61||candidate.contestId)
 out.push({day,d,t,topicId,group30,focus61:owner,contestId:owner,practice09:true,duration:remaining,generated175:true,activity:'Questões',mode:'Flexível',time:'',done:false,questionGoal:suggestion21(remaining,d,a.map(z=>({...z,questionGoal:goal21(z)}))),revMode:'none',notes:'Questões de fixação · '+t,joint07:{scopes:[owner],ids:group30?.ids||[topicId]}})
 }
 }
 proposed22(keep,out)
 out.sort((a,b)=>a.day.localeCompare(b.day))
 const revised=new Map(links.map(x=>[x.p,x.joint07.ids]))
 const missing09=new Map()
 const coverage=tracks.map(({id,c})=>{
 let units=new Set(),done=new Set(),scheduled=new Set()
 for(let item of bank.values()){
 let members=item.refs.get(id)
 if(!members)continue
 units.add(item)
 if(reviews09.seen.has(item)||members.some(t=>t.done))done.add(item)
 }
 const include=(ids,dest)=>{
 for(let ref of ids){
 let item=byId.get(String(ref))
 if(item?.refs.get(id)?.some(t=>String(t.id)===String(ref)))dest.add(item)
 }
 }
 for(let p of [...keep,...out]){
 if(isRevision(p)||!p.day||p.day>=c.examDate||p.estimate10?.complete===false)continue
 if(p.done){if(p.contentFinished19===true)include(refs(p),done);continue}
 if(p.day<today()||!(p.duration>0)||/^(questões|simulado|redação)$/i.test(p.activity||''))continue
 include(revised.get(p)||refs(p),scheduled)
 }
 for(let l of s.logs)if(!l.planId&&l.contentFinished19===true&&l.day<c.examDate)include([l.topicId],done)
 for(let item of done)scheduled.delete(item)
 let estimate=0
 for(let item of units)if(!done.has(item)&&!scheduled.has(item)){
 let m=Math.max(0,item.total-item.sessions.filter(row=>row.day<c.examDate).reduce((sum,row)=>sum+row.duration,0))
 estimate+=m
 if(!missing09.has(item.k)||missing09.get(item.k).end>c.examDate)missing09.set(item.k,{m,end:c.examDate})
 }
 let total=units.size,n=done.size+scheduled.size
 let priority14=[]
 for(let k of selected15()){
 if(JSON.parse(k)[0]!==id)continue
 let matches=[...units].filter(u=>u.refs.get(id).some(t=>key14(c,t)===k||key14(c,t,true)===k))
 if(matches.length)priority14.push([k,matches.filter(u=>done.has(u)||scheduled.has(u)).length,matches.length])
 }
 return {id,estimate,priority14,name:c.name||c.org,until:date(c.examDate,-1),total,done:done.size,scheduled:scheduled.size,left:total-n,n,pct:total?n*100/total:0}
 })
 const daily=Array.from({length:days},(_,i)=>{
 let day=date(start,i),a=keep.filter(p=>p.day===day),b=out.filter(p=>p.day===day),target=+target164(day)||0,existing=pSum(a,'duration'),added=pSum(b,'duration'),balance=target-existing-added,subjects=new Set([...a,...b].map(p=>+p.d).filter(Number.isFinite)).size
 return {day,target,existing,added,subjects,free:Math.max(0,balance),over:Math.max(0,-balance),practice:pSum(b.filter(p=>p.practice09),'duration'),review:pSum(a.concat(b).filter(isRevision),'duration')}
 })
 let gap=0,extra=0
 for(let x of tracks){
 let eligible=daily.filter(d=>d.day<x.c.examDate&&d.target>0)
 let need=[...missing09.values()].filter(v=>v.end<=x.c.examDate).reduce((a,v)=>a+v.m,0)-pSum(eligible,'free')
 gap=Math.max(gap,need)
 if(eligible.length)extra=Math.max(extra,Math.ceil(need/eligible.length))
 }
 return {out,keep,removed,links,config,coverage,daily,gap,extra,limit,missed:reviews09.missed}
}
function audit09(p){
 let a=p.daily,sum=k=>pSum(a,k),h=fmt07,issues=a.filter(d=>d.over||d.subjects>p.limit),idle=a.filter(d=>d.free),full=a.filter(d=>d.target&&d.existing+d.added===d.target)
 return `<details class="audit09"><summary>Uso do tempo · ${h(sum('free'))} livres · ${h(sum('over'))} acima da meta · ${issues.length} ${issues.length===1?'dia':'dias'} com conflito</summary>
 <p>${a.filter(d=>d.target).length} dias de estudo · ${h(sum('target'))} disponíveis · ${full.length} dias com a carga exata · ${idle.length} com tempo livre</p>
 <p>${h(sum('existing'))} mantidas · ${h(sum('added'))} novas · ${h(sum('review'))} em revisões no total · ${h(sum('practice'))} para questões de fixação. Limite de ${p.limit} disciplinas por dia.</p>
 ${p.coverage.map(x=>`<div>${esc(x.name)} · até ${brDate(x.until)} · ${h(sumUntil(x))} livres no período · ${h(x.estimate)} estimadas para os itens de fora</div>`).join('')}
 <p>${p.gap?'Com os blocos desta proposta, o déficit estimado é de '+h(p.gap)+' para os itens de fora. Média de '+p.extra+' min extras por dia de estudo, considerando os prazos.':'A estimativa de tempo, sozinha, não indica déficit adicional para os itens de fora.'}</p>
 <small>Tempo estimado por extensão, tipo de conteúdo e histórico disponível. Partes incompletas não entram na cobertura. Conteúdos comuns entram uma vez na estimativa conjunta. Horas livres até cada prazo são compartilhadas. Excedentes não compensam folgas de outros dias.</small>
 <div class="list07"><table><thead><tr><th>Data</th><th>Meta</th><th>Mantido</th><th>Novo</th><th>Matérias</th><th>Saldo</th></tr></thead><tbody>${a.map(d=>`<tr><td>${brDate(d.day)}</td><td>${h(d.target)}</td><td>${h(d.existing)}</td><td>${h(d.added)}</td><td>${d.subjects}</td><td style="color:${d.over||d.subjects>p.limit?'#b04040':d.free?'#926425':'#28754f'}">${d.over?h(d.over)+' a mais':d.free?h(d.free)+' livres':d.target?'Completo':'Descanso'}${d.subjects>p.limit?' · limite excedido':''}</td></tr>`).join('')}</tbody></table></div></details>`
 function sumUntil(x){return pSum(a.filter(d=>d.day<=x.until),'free')}
}
function coverage08(p){
 return `<section class="forecast08">${p.missed?'<b>Revisões sem espaço na meta · '+p.missed+'</b>':''}<h4>Cobertura prevista até a véspera de cada prova</h4><div class="forecasts08">${p.coverage.map(x=>{
 let completed=x.total?100*x.done/x.total:0,percent=x.total?fmt(x.pct)+'%':'—'
 return `<article><div class="ring32" style="background:conic-gradient(#388661 0 ${completed}%,#315b88 ${completed}% ${x.pct}%,#dfd1bb ${x.pct}% 100%)"><b>${percent}</b></div><div><strong>${esc(x.name)} · até ${brDate(x.until)}</strong><div>${x.n} de ${x.total} conteúdos</div><span class="ok08">Estudados · ${x.done}</span> <span class="next08">Agendados · ${x.scheduled}</span><div class="left08">Fora do cronograma · ${x.left}</div></div></article>`
 }).join('')}</div><small>Inclui conteúdos marcados para revisão como já estudados e blocos de estudo previstos de hoje até a véspera. Cada tópico ou artigo vale uma unidade por edital. Revisões e repetições não aumentam o percentual.</small></section>`+audit09(p)
}
const singleOld09=g175build
g175build=function(){
 let c=contest171(g175.id),rev=Number($('singleRev09')?.value||30),start=g175.start||today()
 if(!c||!c.examDate||c.examDate<=start)return singleOld09()
 let marked=marks09()

 try{
 let cap=Math.max(...Array.from({length:Math.min(731,d172days(start,c.examDate)-1)},(_,i)=>target164(date(start,i))))
 let n=Math.max(1,Math.min(Math.floor(cap/15),s.subjects||3))
 let p=schedule07({start,single:true,changes:g175.changes10||{},replace:g175.replace,review:rev,flex:true,choices:[{id:String(c.id),minutes:cap,n}]})
 g175.rows=p.out;g175.total=pSum(p.daily,'target');g175.count=p.coverage[0].total;g175preview()
 $('g175preview').innerHTML=report14(p)+$('g175preview').innerHTML
 if(p.missed)notify21(p.missed+' blocos de revisão sem espaço na meta.')
 }catch(e){notify21(e.message)}
}
const priorForm=g175form
g175form=function(){
 priorForm()
 $('gen175').querySelector('.ghead')?.insertAdjacentHTML('beforeend','<button type="button" onclick="multi07.open()">Prioridades e pesos</button>')
}
window.multi07={
 open(){
 changes10={}
 let eligible=s.contests.filter(c=>c.examDate>today()),n=Math.min(2,eligible.length,+s.subjects||3),max=Math.max(...Array.from({length:7},(_,i)=>target164(date(today(),i)))),m=Math.floor(max/Math.max(n,1)),limit=Math.max(1,+s.subjects||3)
 proposal=null
 $('gen175').innerHTML=`<div class="ghead"><h3>Cronograma conjunto</h3><button onclick="manage11Open($('start07').value)">Limpar / redistribuir</button><button onclick="g175form()">Um concurso</button><button onclick="$('gen175').close()">Fechar</button></div>
 <div id="cfg07" oninput="multi07.reset(event.target)" onchange="multi07.reset(event.target)"><label>Início <input id="start07" type="date" min="${today()}" value="${today()}"></label> · ${limit} disciplinas por dia · Meta · <b>${goal201()}</b> · <span id="avail201"></span>
 <p>Divida a meta diária. Em dias mais curtos, o tempo diminui proporcionalmente e os concursos se alternam quando faltam vagas.</p>
 <div class="alloc07"><b>Concurso</b><b>Prova</b><b>Horas</b><b>Minutos</b><b>Disciplinas/dia</b>
 ${s.contests.map((c,i)=>{let j=eligible.indexOf(c),on=j>=0&&j<n
 return `<label><input id="use07${i}" type="checkbox" ${on?'checked':''} ${j<0?'disabled':''}> ${esc(c.name)}</label><span>${c.examDate?brDate(c.examDate):'Sem data'}${j<0?' · indisponível':''}</span>${[Math.floor(m/60),m%60,n===1?limit:j===0?Math.max(1,Math.ceil(limit/2)):Math.max(1,Math.floor(limit/2))].map((v,z)=>`<input aria-label="${['Horas','Minutos','Disciplinas'][z]} · ${esc(c.name)}" type="number" min="${z===2?1:0}" max="${[24,59,limit][z]}" id="val07${i}_${z}" value="${v}" ${j<0?'disabled':''}>`).join('')}`}).join('')}</div><p id="tot07" aria-live="polite"></p>
 ${s.contests.map((c,i)=>c.examDate>today()?`<div id="pri14${i}">${priorityForm14(c,true)}</div>`:"").join("")}<label><input type="checkbox" id="replace07"> Redistribuir blocos automáticos de estudo pendentes dos selecionados a partir do início</label>
 <p><label>Minutos por bloco de revisão <input type="number" id="rev09" min="15" max="600" value="30"></label></p><p><label><input type="checkbox" id="flex09"> Aproveitar horários livres</label> · Permite ajustar as cotas de horas e disciplinas entre concursos antes da primeira prova. O dia de cada prova fica livre de estudos. No dia seguinte, a cota liberada passa automaticamente aos concursos restantes, mesmo com esta opção desmarcada. Mantém a meta diária e o limite geral de disciplinas. Se não couber mais teoria, reserva as sobras para questões de uma disciplina do dia.</p><p>Um conteúdo comum ocupa um único bloco. O tempo e a disciplina saem da cota indicada. A conclusão vale para todos os editais listados. Cada revisão marcada ocupa tempo da meta diária. A projeção vai até a véspera de cada prova. Revisões e estudos manuais já agendados continuam no calendário.</p></div>
 <p><small>Pesos ativos por disciplina quando cadastrados. Para trocar o foco, os blocos anteriores só serão substituídos se você marcar a redistribuição. Blocos manuais e revisões permanecem.</small></p><button id="generate29"  onclick="multi07.preview()">Gerar proposta</button><div id="res07" aria-live="polite"></div>`
 R20.prefill();this.reset()
 },
 read(){
 let choices=[]
 s.contests.forEach((c,i)=>{if($('use07'+i)?.checked){
 let [h,m,n]=[0,1,2].map(z=>+$('val07'+i+'_'+z).value)
 choices.push({id:String(c.id),minutes:Number.isInteger(h)&&h>=0&&m>=0&&m<60?h*60+m:NaN,n})
 }})
 return {changes:changes10,start:$('start07').value,replace:$('replace07').checked,review:Number($('rev09')?.value||30),flex:$('flex09')?.checked===true,choices}
 },
 reset(field){
 proposal=null
 $('res07').innerHTML=''
 const indexes=[],limit=Math.max(1,+s.subjects||3),start=$('start07').value
 s.contests.forEach((c,i)=>{
   const on=!!$('use07'+i)?.checked
   if(on)indexes.push(i)
   if($('pri14'+i))$('pri14'+i).hidden=!on
   for(let j=0;j<3;j++)$('val07'+i+'_'+j).disabled=!on
 })
 const end=indexes.map(i=>s.contests[i].examDate).sort().at(-1)
 const days=start&&end&&end>start?Math.min(730,d172days(start,end)-1):0
 const cap=Math.max(0,...Array.from({length:days},(_,i)=>+target164(date(start,i))||0))
 const rows=indexes.map(i=>[0,1,2].map(j=>$('val07'+i+'_'+j)))
 $('avail201').textContent=start?fmt07(available17(start))+' disponíveis em 7 dias':''
 if(days&&String(field?.id||'').startsWith('use07')&&rows.length===1){
 const [h,m,n]=rows[0];h.value=Math.floor(cap/60);m.value=cap%60;n.value=Math.min(limit,Math.max(1,Math.floor(cap/15)))
 }
 let notice=''
 for(const row of rows){
   const [h,m,n]=row
   n.max=limit;h.max=Math.floor(cap/60);m.max=59
 }
 const a=this.read().choices,total=a.reduce((v,x)=>v+(x.minutes||0),0),count=a.reduce((v,x)=>v+x.n,0)
 let error=''
 if(!days||start<today()||indexes.some(i=>s.contests[i].examDate<=start))error='Confira a data inicial e as provas.'
 else if(a.length<1)error='Selecione um concurso.'
 else if(total>cap)error='A soma excede a meta em '+fmt07(total-cap)+'. Reduza outra cota ou deixe apenas um concurso marcado.';else if(count>limit)error='Distribua até '+limit+' disciplinas entre os selecionados.'
 else if(rows.flat().some(e=>e.value===''||!Number.isInteger(+e.value))||a.some(x=>x.n<1||!Number.isFinite(x.minutes)||x.minutes<15*x.n))error='Use valores inteiros e reserve pelo menos 15 minutos por disciplina.'
 const box=$('tot07')
 box.textContent='Distribuição diária · '+fmt07(total)+' de '+fmt07(cap)+' · '+count+' de '+limit+' disciplinas · '+(error||('Saldo de '+fmt07(cap-total)+' e '+(limit-count)+' disciplina(s). '+notice))
 box.style.color=error||notice?'#894516':'#285e58'
 $('generate29').disabled=!!error
 },
 edit(i,el){
 let x=proposal?.out[i],key=x?.estimate10?.key
 if(!key)return
 try{
 let value=parse10(el.value)
 if(value===x.estimate10.total){el.value=fmt07(value);return}
 let box=$('res07').querySelector('.list07:last-of-type'),pos=box?.scrollTop||0
 let old=changes10
 changes10={...changes10,[key]:value}
 let test;try{test=schedule07(this.read())}catch(err){changes10=old;throw err}
 if(!test.out.some(t=>t.estimate10?.key===key)){changes10=old;throw Error('O novo tempo não cabe na proposta. Ajuste a meta ou o período.')}
 this.preview()
 let list=$('res07').querySelector('.list07:last-of-type')
 if(list)list.scrollTop=pos
 }catch(e){el.value=fmt07(x.estimate10.total);notify21(e.message)}
 },
 singleEdit(i,el){
 let x=g175.rows[i],e=x.estimate10
 try{
 let n=parse10(el.value)
 if(n===e.total){el.value=fmt07(n);return}
 let old=g175.changes10,rows=g175.rows,scroll=$('g175preview')?.querySelector('.gscroll')?.scrollTop||0
 g175.changes10={...old,[e.key]:n}
 g175build()
 let list=$('g175preview')?.querySelector('.gscroll');if(list)list.scrollTop=scroll
 if(!g175.rows.some(p=>p.estimate10?.key===e.key)){g175.rows=rows;g175.changes10=old;g175preview();notify21('O bloco não cabe no período.')}
 }catch(err){el.value=fmt07(e.total);notify21(err.message)}
 },
 clearTimes(){changes10={};this.preview()},
 preview(){
 let el=$('res07');proposal=null
 try{
 let p=schedule07(this.read()),a=p.out
 if(!a.length&&(p.removed.length||!p.links.length)){
 proposal=null
 if(p.removed.length)p=schedule07({...p.config,replace:false})
 el.innerHTML=report14(p)+coverage08(p)+'<p>Sem novos blocos para incluir. A projeção considera o cronograma existente.</p>';return
 }
 proposal=p
 let label=id=>esc(contest171(id)?.name||'')
 el.innerHTML=report14(p)+coverage08(p)+`<p>Tempo dos novos blocos · ${p.config.choices.map(x=>label(x.id)+' '+fmt07(pSum(a.filter(r=>r.focus61===x.id),'duration'))).join(' · ')} · ${a.filter(r=>r.essay20).length} treinos discursivos</p><h4>Prévia · ${a.length} novos blocos · ${fmt07(pSum(a,'duration'))}</h4>
 <p>${a.filter(x=>x.joint07.scopes.length>1).length} novos compartilhados · ${p.links.length} existentes com novo vínculo · ${p.removed.length} pendentes a substituir</p>
 <p>Edite o tempo total do assunto em minutos ou em horas, como 45 ou 1h30. Pressione Enter para recalcular. Partes do mesmo assunto compartilham o total. Os blocos já salvos e as sobras para questões aparecem apenas para consulta. <button onclick="multi07.clearTimes()">Restaurar sugestões</button></p><div class="list07"><table><thead><tr><th>Dia</th><th>Cota</th><th>Disciplina e conteúdo</th><th>Tempo total</th><th>Atende</th></tr></thead><tbody>${a.concat(p.links.map(x=>({...x.p,joint07:x.joint07}))).sort((x,y)=>x.day.localeCompare(y.day)).map(x=>`<tr><td>${brDate(x.day)}</td><td>${label(x.focus61)||'Agendado'}</td><td>${isRevision(x)?'<b>↻ Revisão · </b>':x.practice09?'<b>Questões · </b>':''}${esc(names[x.d])} · ${esc(x.t)}<small>Meta · ${x.auto22?x.questionGoal:goal21(x)} questões</small></td><td>${x.estimate10&&a.includes(x)?`<input class="time10" type="text" aria-label="Tempo total de ${esc(x.t)}" value="${fmt07(x.estimate10.total)}" title="${esc(x.estimate10.why)} · Sugestão inicial ${fmt07(x.estimate10.initial)}" onchange="multi07.edit(${a.indexOf(x)},this)" onkeydown="if(event.key==='Enter'){event.preventDefault();this.blur()}">${x.estimate10.total!==x.duration?'<small>Neste dia · '+fmt07(x.duration)+'</small>':''}` :fmt07(x.duration)}</td><td>${x.joint07.scopes.map(label).join(' + ')}</td></tr>`).join('')}</tbody></table></div>
 <button onclick="multi07.apply()">Aprovar cronograma conjunto</button>`
 }catch(e){el.textContent=e.message}
 },
 async apply(){
 let p=proposal;if(!p)return
 if(!await message1838('Adicionar '+p.out.length+' blocos, vincular '+p.links.length+' existentes e substituir '+p.removed.length+' pendentes?','confirm'))return
 return progress18("Gerando cronograma…","Cronograma salvo!",async()=>{
 let check;try{check=schedule07(this.read())}catch(e){this.preview();return}
 if(JSON.stringify(check.out)!==JSON.stringify(p.out)||check.removed.length!==p.removed.length||check.links.length!==p.links.length){this.preview();return notify21('O planejamento mudou. Confira a nova prévia.')}
 let old=s.plans,links=new Map(check.links.map(x=>[x.p,x.joint07]))
 s.plans=check.keep.map(x=>links.has(x)?{...x,joint07:links.get(x)}:x).concat(check.out.map(x=>({...x,sessionId:uid16()})))
 if(!persist16()){s.plans=old;return}
 proposal=null;$('gen175').close();go(2);return true
 })
 }
}
}
;(()=>{
const actions={retry:'Reencaixar pendências sem data',shift:'Liberar um dia e redistribuir',day:'Limpar um dia sem redistribuir',auto:'Limpar cronogramas automáticos',all:'Limpar todas as pendências',undo:'Desfazer última alteração'}
const ids=p=>p.joint07?.ids||p.group30?.ids||[p.topicId]
function locked(p){
 if(p.done||p.movedTo||p.contentFinished19||linkedLog(p)||s.mdClosed169?.[p.day])return true
 if(s.timer&&((p.sessionId&&s.timer.planId===p.sessionId)||(!s.timer.planId&&s.timer.day===p.day&&s.timer.topicId===p.topicId)))return true
 if(s.logs.some(l=>!l.planId&&l.day===p.day&&l.topicId&&l.topicId===p.topicId))return true
 return false
}
const snap=()=>JSON.stringify([s.plans,s.logs,s.timer?.planId,s.mdClosed169,s.restDays1847,s.partial09,s.weekly17,s.contests.map(c=>[c.id,c.examDate]),s.dailyTargets,s.hours,s.subjects,s.unscheduled11,s.errorNotes?.map(n=>[n.id,n.reviewEnabled]),s.topics.map(t=>[t.id,t.done,t.reviews?.map(r=>[r.link,r.day,r.done,r.hidden])])])
function signature(value){
 let a=2166136261,b=5381
 for(let i=0;i<value.length;i++){a=Math.imul(a^value.charCodeAt(i),16777619);b=Math.imul(b,33)^value.charCodeAt(i)}
 return [value.length,a,b].join('.')
}
function calculate(mode,day){
 if(!actions[mode])throw Error('Selecione uma ação.')
 const undo=s.undoPlan11,waiting=s.unscheduled11||[]
 if(mode==='undo'){
 if(!undo||undo.after!==signature(snap()))throw Error('O planejamento ou o histórico mudou desde a última alteração. A restauração foi bloqueada para preservar os registros novos.')
 return {mode,day:undo.day,changes:undo.changes,plans:undo.plans,waiting:undo.waiting,mark:false,protectedCount:0}
 }
 if(['day','shift'].includes(mode)&&!/^\d{4}-\d{2}-\d{2}$/.test(day||''))throw Error('Escolha uma data.')
 if(mode==='retry'){
 let plans=s.plans.slice(),changes=[],pending=[]
 for(let p of waiting){
 let contests=(p.joint07?.scopes||[p.focus61||p.contestId]).map(id=>s.contests.find(c=>String(c.id)===String(id))).filter(Boolean)
 let end=contests.map(c=>c.examDate).filter(Boolean).sort()[0]||date(today(),730),found=false
 if((p.joint07?.scopes?.length&&contests.length!==p.joint07.scopes.length)||(p.focus61&&!contests.length)||ids(p).some(id=>id&&!topicById(id))){pending.push(p);continue}
 let first=p.day>=today()?p.day:today()
 let already=plans.some(x=>x.topicId&&x.topicId===p.topicId&&x.activity===p.activity&&(x.contentFinished19||x.day>=today()&&!x.done)&&x.estimate10?.part===p.estimate10?.part&&!isRevision(p)&&!p.practice09)
 if(p.estimate10?.part>1&&pending.some(x=>x.estimate10?.key===p.estimate10.key&&x.estimate10.part<p.estimate10.part))already=true
 if(!already)for(let dest=first;dest<end;dest=date(dest,1)){
 let a=plans.filter(x=>x.day===dest)
 if(s.mdClosed169?.[dest]||pSum(a,'duration')+Number(p.duration)>target164(dest)||new Set([...a,p].map(x=>+x.d).filter(Number.isFinite)).size>Math.max(1,+s.subjects||3))continue
 if(p.estimate10?.part>1&&plans.some(x=>x.estimate10?.key===p.estimate10.key&&x.estimate10.part<p.estimate10.part&&x.day>=dest))continue
 plans.push({...p,day:dest});changes.push({from:p.day,to:dest,label:p.t,d:p.d,duration:p.duration});found=true;break
 }
 if(!found)pending.push(p)
 }
 return {mode,day,plans,waiting:pending,changes,protectedCount:0,mark:false}
 }
 const matches=p=>mode==='all'||(mode==='auto'?!!p.generated175:p.day===day)
 const wanted=s.plans.filter(matches),targets=wanted.filter(p=>!locked(p)),protectedCount=wanted.length-targets.length
 let result={mode,day,protectedCount,mark:false,changes:[],plans:s.plans,waiting:waiting.slice()}
 if(mode==='all'||mode==='auto'){
 result.waiting=waiting.filter(p=>!matches(p))
 for(let p of waiting.filter(matches))result.changes.push({from:p.day,to:'',label:'Sem data · '+p.t,d:p.d,duration:p.duration})
 }
 if(!targets.length)return result
 if(mode!=='shift'){
 const removed=new Set(targets)
 result.changes.push(...targets.map(p=>({from:p.day,to:'',label:p.t,d:p.d,duration:p.duration})))
 result.plans=s.plans.filter(p=>!removed.has(p))
 return result
 }
 const start=day<today()?today():date(day,1)
 const map=new Map(s.topics.map(t=>[String(t.id),t])),bySession=new Map(s.plans.filter(p=>p.sessionId).map(p=>[p.sessionId,p]))
 function deadline(p){
 let cids=p.joint07?.scopes||[p.focus61||p.contestId||map.get(String(p.topicId))?.contestId]
 if(!cids.some(Boolean))cids=ids(p).map(id=>map.get(String(id))?.contestId)
 let exams=s.contests.filter(c=>cids.map(String).includes(String(c.id))&&c.examDate).map(c=>c.examDate)
 return exams.sort()[0]||date(start,730)
 }
 const parked=new Set(),moving=new Set(targets)
 for(let p of s.plans)if(p.day>=start&&!locked(p)&&!p.time&&p.mode!=='Fixo'&&p.generated175&&deadline(p)>p.day)moving.add(p)
 for(let p of s.plans)if(p.reviewOf&&moving.has(bySession.get(p.reviewOf))&&!locked(p)&&p.day>=start&&!p.time&&p.mode!=='Fixo')moving.add(p)
 const busy=new Map(),put=p=>{if(!busy.has(p.day))busy.set(p.day,[]);busy.get(p.day).push(p)}
 for(let p of s.plans)if(!moving.has(p))put(p)
 const queue=s.plans.filter(p=>moving.has(p)).sort((a,b)=>a.day.localeCompare(b.day)||Number(!!b.time)-Number(!!a.time)||Number(!!a.practice09)-Number(!!b.practice09))
 const moves=new Map(),last=new Map(),origins=new Map()
 for(let p of queue){
 let earliest=p.day>start?p.day:start,until=deadline(p)
 const key=p.estimate10?.key
 if(key&&[...parked].some(z=>z.estimate10?.key===key))earliest=until;
 if(key&&last.has(key)&&earliest<=last.get(key))earliest=date(last.get(key),1)
 let parent=p.reviewOf&&bySession.get(p.reviewOf)
 if(parent&&moves.has(parent)){
 let delta=d172days(parent.day,moves.get(parent).day)-1
 earliest=[earliest,date(p.day,delta)].sort().pop()
 }
 if(!isRevision(p)&&!p.practice09){
 for(let item of ids(p)){
 const check=origins.get(item)
 if(check&&check>earliest)earliest=check
 }
 }
 if(p.sessionId)for(let rev of s.plans)if(rev.reviewOf===p.sessionId&&!moving.has(rev)&&rev.day<until)until=rev.day
 let placed=false
 for(let dest=earliest;dest<until;dest=date(dest,1)){
 let a=busy.get(dest)||[]
 if(s.mdClosed169?.[dest]||target164(dest)<pSum(a,'duration')+Number(p.duration)||new Set([...a,p].map(v=>+v.d).filter(Number.isFinite)).size>Math.max(1,+s.subjects||3))continue
 if(p.time&&(restHit09(part17(dest)?.period,p.time,p.duration)||a.some(v=>v.time&&minute22(v.time)<minute22(p.time)+Number(p.duration)&&minute22(p.time)<minute22(v.time)+Number(v.duration))))continue
 let next=p.day===dest?p:{...p,day:dest}
 if(next!==p){
 if(next.generated175)next.notes=String(next.notes||'').replace(/^Descanso · (Manhã|Tarde|Noite) \| /,'')
 moves.set(p,next)
 result.changes.push({from:p.day,to:dest,d:p.d,label:p.t,duration:p.duration})
 }
 if(key)last.set(key,dest)
 for(let item of ids(p))origins.set(item,dest)
 put(next);placed=true;break
 }
 if(!placed&&p.generated175&&!p.time&&!p.legacyReview&&!p.errorNote38&&!p.reviewOf&&!s.plans.some(z=>p.sessionId&&z.reviewOf===p.sessionId)){
 parked.add(p);result.waiting.push(p)
 result.changes.push({from:p.day,to:'',d:p.d,label:p.t,duration:p.duration})
 continue
 }
 if(!placed){
 result.blocked={day:p.day,label:p.t,duration:p.duration,until}
 result.changes=[]
 return result
 }
 }
 result.plans=s.plans.filter(p=>!parked.has(p)).map(p=>{
 let next=moves.get(p)||p
 if(p.sessionId&&p.revDates?.length&&p.reviewsCreated){
 let children=queue.filter(x=>x.reviewOf===p.sessionId&&moves.has(x))
 if(children.length)next={...next,revDates:p.revDates.map(d=>{let r=children.find(x=>x.day===d);return r?moves.get(r).day:d})}
 }
 return next
 })
 result.mark=!exam31(day)&&!protectedCount&&!s.logs.some(l=>l.day===day)&&s.timer?.day!==day&&day>=today()
 return result
}
let preview,stamp,busy11=false
function show(){
 const mode=$('mode11').value,day=$('day11').value,el=$('summary11')
 $('date11').hidden=!['day','shift'].includes(mode)
 $('ok11').disabled=true
 preview=null
 try{
 let r=calculate(mode,day),list=r.changes,move=mode==='shift',retry=mode==='retry',undo=mode==='undo'
 if(r.blocked){el.textContent='Não foi possível encaixar “'+r.blocked.label+'” ('+fmtDuration(r.blocked.duration)+') antes de '+brDate(r.blocked.until)+'. Nada será alterado. Confira o prazo, as revisões e os horários fixos.';return}
 let protectedText=r.protectedCount?' · '+r.protectedCount+' protegidos':''
 if(!list.length&&retry){el.innerHTML='<p>Não há vaga compatível ou já existe bloco equivalente. As pendências continuam guardadas.</p><div class="rows11">'+r.waiting.map(p=>'<p>'+esc(p.t)+' · '+fmtDuration(p.duration)+'</p>').join('')+'</div>';return}
 if(!list.length){el.textContent='Nenhuma pendência para esta ação'+protectedText;return}
 let pending=list.filter(x=>!x.to).length
 let text=retry?'O sistema procura vagas a partir da data original ou de hoje, até a véspera da prova.':undo?'Restaurar o planejamento anterior a “'+actions[s.undoPlan11.mode]+'”.':move?'Os blocos deste dia passam para as próximas datas disponíveis. Os blocos automáticos flexíveis e as revisões vinculadas podem mudar de data para abrir espaço. '+(r.mark?'O dia liberado será marcado como descanso.':'Os registros protegidos permanecerão no dia.'):(mode==='auto'?'Inclui estudos, questões e revisões gerados automaticamente. Os lançamentos manuais permanecem.':mode==='all'?'Inclui todos os concursos, blocos manuais e revisões pendentes.':'Remove apenas as pendências da data, sem alterar os outros dias.')
 let desc=retry?'reencaixar':undo?'restaurar':move?'redistribuir':'remover'
 let total=pSum(list,'duration')
 el.innerHTML=`<p>${esc(text)}</p>${move&&pending?'<p class="warn11"><b>'+pending+' blocos sem vaga até a prova.</b> Ficarão guardados em “Reencaixar pendências sem data”. Confira a lista antes de confirmar.</p>':''}<strong>${list.length} blocos para ${desc} · ${fmtDuration(total)}${protectedText}</strong><div class="rows11"><table><thead><tr><th>Data</th><th>Atividade</th><th>Tempo</th><th>Destino</th></tr></thead><tbody>${list.map(x=>`<tr><td>${brDate(undo&&x.to?x.to:x.from)}</td><td>${esc(names[x.d]||'Atividade')} · ${esc(x.label||'')}</td><td>${fmtDuration(x.duration)}</td><td>${undo?brDate(x.from):x.to?brDate(x.to):move?'Sem data':'Remover'}</td></tr>`).join('')}</tbody></table></div><small>Estudos concluídos, sessões em andamento e registros de desempenho ficam protegidos. ${undo?'':'Você pode desfazer a última operação enquanto o planejamento e o histórico permanecerem iguais.'}</small>`
 $('ok11').textContent=retry?'Reencaixar':undo?'Restaurar':move?'Redistribuir':'Limpar pendências'
 $('ok11').disabled=false
 preview=r;stamp=snap()
 }catch(e){el.textContent=e.message}
}
function auxiliary(previous,after,undo){
 const changes=[]
 if(undo){
 for(let edit of undo.aux){
 let obj=edit.note?s.errorNotes?.find(n=>n.id===edit.note):topicById(edit.t)?.reviews?.find(r=>r.link===edit.link)
 if(obj)changes.push({obj,before:{...obj},value:edit.before})
 }
 }else{
 let sessions=new Map(after.filter(p=>p.sessionId).map(p=>[p.sessionId,p]))
 for(let p of previous){
 let next=sessions.get(p.sessionId)
 if(p.legacyReview&&p.sessionId&&next!==p){
 let obj=topicById(p.topicId)?.reviews?.find(r=>r.link===p.sessionId)
 if(obj)changes.push({obj,t:p.topicId,link:p.sessionId,before:{...obj},value:next?{...obj,day:next.day}:{...obj,hidden:true}})
 }
 if(p.errorNote38&&!after.some(x=>x.errorNote38===p.errorNote38&&!x.done)){
 let obj=s.errorNotes?.find(n=>n.id===p.errorNote38)
 if(obj&&obj.reviewEnabled)changes.push({obj,note:obj.id,before:{reviewEnabled:true},value:{reviewEnabled:false}})
 }
 }
 }
 return changes
}
async function apply(){
 if(busy11||!preview)return
 let r=preview
 busy11=true
 try{
 if(!await message1838(actions[r.mode]+'? '+r.changes.length+' blocos serão afetados.'+(r.mode==='shift'&&r.changes.some(x=>!x.to)?' Guardar '+r.changes.filter(x=>!x.to).length+' sem data?':''),'confirm'))return
 return await progress18('Atualizando planejamento…',r.mode==='undo'?'Planejamento restaurado!':['shift','retry'].includes(r.mode)?'Redistribuição concluída!':'Limpeza concluída!',async()=>{
 if(stamp!==snap()||preview!==r){show();return notify21('Os dados mudaram. Confira a prévia atualizada.')}
 const old={plans:s.plans,rest:s.restDays1847,partial:s.partial09,waiting:s.unscheduled11,undo:s.undoPlan11},undo=r.mode==='undo'?old.undo:null
 let aux=auxiliary(old.plans,r.plans,undo)
 const patch=(x,v)=>{if(!x.note&&!('reviewEnabled' in v))for(let key of Object.keys(x.obj))if(!(key in v))delete x.obj[key];Object.assign(x.obj,v)}
 try{
 for(let x of aux)patch(x,x.value)
 s.plans=r.plans;if(r.waiting?.length)s.unscheduled11=r.waiting;else delete s.unscheduled11
 if(undo){s.restDays1847=undo.rest;s.partial09=undo.partial;delete s.undoPlan11}
 else{
 if(r.mark){s.restDays1847={...old.rest,[r.day]:true};s.partial09={...old.partial};delete s.partial09[r.day]}
 s.undoPlan11={mode:r.mode,day:r.day,changes:r.changes,plans:old.plans,waiting:old.waiting,rest:old.rest,partial:old.partial,aux:aux.map(({obj,value,...fields})=>fields),after:signature(snap())}
 }
 let data=JSON.stringify(s);storage187.write(data)
 if(!await storage187.flush(data))throw Error('Falha de gravação')
 }catch(e){
 s.plans=old.plans;s.unscheduled11=old.waiting;s.restDays1847=old.rest;s.partial09=old.partial;s.undoPlan11=old.undo
 for(let x of aux)patch(x,x.before)
 try{storage187.write(JSON.stringify(s))}catch{}
 return notify21('Não foi possível confirmar a gravação. O planejamento anterior foi mantido em memória.')
 }
 $('manage11').close();if($('gen175')?.open)$('gen175').close()
 editingBlock=-1;g175.rows=[];render()
 return true
 })
 }finally{busy11=false}
}
window.manage11Open=function(day,mode='auto'){
 let d=document.createElement('dialog');d.id='manage11';document.body.append(d)
 d.innerHTML=`<div class="top11"><b>Gerenciar planejamento</b><button id="close11">Fechar</button></div><div class="top11"><select aria-label="Ação" id="mode11">${Object.entries(actions).filter(([k])=>(k!=='undo'||s.undoPlan11)&&(k!=='retry'||s.unscheduled11?.length)).map(([k,v])=>`<option value="${k}" ${k===mode?'selected':''}>${v}</option>`).join('')}</select><label id="date11">Data <input type="date" id="day11" value="${esc(day||today())}"></label></div><div id="summary11"></div><button id="ok11" disabled>Confirmar</button>`
 d.onclose=()=>d.remove();$('close11').onclick=()=>d.close();$('mode11').onchange=$('day11').onchange=show;$('ok11').onclick=apply;d.showModal();show()
}
})();
})();
