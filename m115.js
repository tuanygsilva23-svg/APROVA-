
window.R20=(()=>{
const data=catalog21("receita"),roles=['Analista-Tributário','Auditor-Fiscal'],norm=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(),key=(n,p)=>norm(n)+'|'+p.map(norm).join('>'),time=m=>Math.floor(m/60)+'h'+String(Math.round(m%60)).padStart(2,'0')
let role=1,dlg,mode=0,tab=0
const pack=data.map((z,a)=>z.flatMap(([n,ls,q,w],i)=>ls.map(([num,path])=>{
 let p=path.slice(),d=n
 if(n.startsWith('Administração Geral')){d=['','Administração Geral','Administração Pública','Finanças Públicas'][+num.split('.')[0]]||n;if(p.length>1)p.shift()}
 if(n.startsWith('Economia')){d='Economia';if(num.startsWith('3.')){d='Finanças Públicas';p.shift()}}
 if(n==='Direito Tributário e Previdenciário'){d=num.startsWith('1.')?'Direito Tributário':'Direito Previdenciário';if(p.length>1)p.shift()}
 if(n.startsWith('Raciocínio'))d=names[5]
 if(n==='Fluência em Dados')d=names[4]
 if(n.startsWith('Contabilidade'))d='Contabilidade Geral'
 return {n,i,num,path,d,p,k:key(d,p),t:p.at(-1),q,w}
})))
const sets=pack.map(z=>new Set(z.map(t=>t.k)))
const pct=(x,y)=>y?(100*x/y).toFixed(1).replace('.',',')+'%':'—'
function base(){
 let exact=new Map(),short=new Map(),rf=new Map()
 for(let t of s.topics){
 if(t.rKey20&&(!t.contestId||s.contests.some(c=>c.id===t.contestId))){if(!rf.get(t.rKey20)?.done)rf.set(t.rKey20,t)}
 if(t.contestId||!visible116(t))continue
 const n=names[t.d],p=[...path52(t)]
 if(norm(p.at(-1))!==norm(t.t))p.push(t.t)
 exact.set(key(n,p),t);if(t.rKey20)exact.set(t.rKey20,t)
 const k=key(n,[t.t]);short.set(k,short.has(k)?null:t)
 }
 return x=>exact.get(x.k)||((norm(x.t).length>=25||x.p.length===1)&&short.get(key(x.d,[x.t])))||rf.get(x.k)
}
function discipline(n){
 let d=names.findIndex((x,i)=>norm(x)===norm(n)&&!(s.purgedDisc111||[]).includes(i))
 if(d<0){d=names.length;names.push(n);colors.push('#387584');s.customDisciplines.push(n)}
 return d
}
function matrix(a){return data[a].map(([name,l,q,w],i)=>({name,q,w,essay:(a?[10,14]:[8]).includes(i)?30:0}))}
function law20(x){
 return x.n==='Direito Administrativo'?({'9':'lei:9784:99','12':'lei:8429:92','13':'lei:14133:21','18':'lei:13709:18','19':'lei:12527:11'})[x.num]:null
}

const original204=pack.map(rows=>rows.slice()),parents204=[[],[]]
function prepare204(){
 original204.forEach((rows,a)=>{
 const seen=new Set(),all=[];parents204[a]=[]
 for(let x of rows){
 for(let depth=1;depth<x.path.length;depth++){
 let path=x.path.slice(0,depth),title=path.at(-1),num=x.num.split('.').slice(0,depth).join('.'),id=[a,x.i,num].join('-')
 if(seen.has(id))continue
 seen.add(id)
 const detail=title.includes(':')?title.slice(title.indexOf(':')+1).trim():title
 const auto=/^(Escrituração:|Riscos humanos e engenharia social:|Previdência Social: modelos|Qualidade de segurado:|Responsabilidade solidária:|Da organização político-administrativa do Estado:|Estrutura Conceitual para Elaboração)/i.test(title)
 const active=s.parentRules204?.[id]??auto
 const p=path.slice(Math.max(0,x.path.length-x.p.length))
 if(!p.length)p.push(title)
 const text=detail===title?'Visão geral · '+title:detail.charAt(0).toUpperCase()+detail.slice(1)
 const item={...x,num,path:[...path,text],p:[...p,text],t:text,k:key(x.d,[...p,text]),own204:id}
 parents204[a].push({id,active,auto,title,item})
 if(active)all.push(item)
 }
 all.push(x)
 }
 pack[a]=all;sets[a]=new Set(all.map(t=>t.k))
 })
}
prepare204()
function settings204(){
 let c=s.contests.find(c=>c.rf20===role)
 let pending=parents204[role].filter(y=>y.active&&c&&!s.topics.some(t=>t.contestId===c.id&&t.rKey20===y.item.k))
 let list=data[role].map(([name],i)=>{
 let rows=parents204[role].filter(y=>y.item.i===i)
 if(!rows.length)return ''
 return '<details><summary>'+esc(name)+' · '+rows.filter(y=>y.active).length+' com conteúdo próprio</summary>'+rows.map(y=>'<label class="rline" style="display:block"><input type="checkbox" onchange="R20.titles213()" data-p204="'+y.id+'" '+(y.active?'checked':'')+'> '+esc(y.item.num+' · '+y.title)+'</label>').join('')+'</details>'
 }).join('')
 return '<details id="titles213"><summary>Quais títulos também entram no estudo? · <span id="counts213">'+parents204[role].filter(y=>y.active).length+' marcados · '+pending.length+' novos no concurso</span></summary><p>Marque quando o próprio título tiver conteúdo para estudar além dos subitens. Deixe desmarcado quando servir apenas para organizar. Os subitens continuam em ambos os casos.</p><p>Exemplo: “Escrituração” inclui métodos e partidas dobradas além de “Livros contábeis”. Já “Morfologia” pode ficar só como grupo.</p><label><input type="checkbox" id="only213" onchange="R20.titles213()"> Mostrar só os marcados</label><div style="max-height:32vh;overflow:auto">'+list+'</div><small>Aplica ao cargo selecionado. Não inclui itens no Mestre nem gera um novo cronograma. Salve antes de selecionar vínculos.</small><br><button onclick="R20.save204()">Salvar títulos do cargo</button></details>'
}
function titles213(){
 const c=s.contests.find(c=>c.rf20===role),existing=new Set(s.topics.filter(t=>c&&t.contestId===c.id).map(t=>t.rKey20))
 const selected=new Set([...dlg.querySelectorAll('[data-p204]:checked')].map(e=>e.dataset.p204))
 const pending=parents204[role].filter(y=>selected.has(y.id)&&c&&!existing.has(y.item.k)).length
 $('counts213').textContent=selected.size+' marcados · '+pending+' novos no concurso'
 const only=$('only213').checked
 for(const group of $('titles213').querySelectorAll('details')){
 const rows=[...group.querySelectorAll('[data-p204]')]
 const n=rows.filter(e=>e.checked).length
 for(const r of rows)r.closest('label').style.display=only&&!r.checked?'none':'block'
 group.hidden=only&&!n
 if(only&&n)group.open=true
 const summary=group.querySelector('summary')
 summary.textContent=summary.textContent.split(' · ')[0]+' · '+n+' marcados'
 }
}
function apply204(a,rules){
 let c=s.contests.find(c=>c.rf20===a)
 const removed=parents204[a].filter(y=>rules[y.id]===false)
 const keys=new Set(removed.map(y=>y.item.k))
 let stale=s.topics.filter(t=>keys.has(t.rKey20)&&c&&t.contestId===c.id&&t.own204)
 let ids=new Set(stale.map(t=>t.id))
 if(stale.some(t=>t.done||t.review172||t.reviews?.length||t.q)||[s.logs,s.plans,s.notes,s.errorNotes,s.timer,s.unscheduled11].some(z=>{let str=JSON.stringify(z||{});return [...ids].some(id=>str.includes(id))}))throw Error('Um dos títulos tem atividade ou histórico. Mantenha esse título marcado.')
 s.parentRules204={...s.parentRules204,...rules};prepare204()
 if(!c)return 0
 if(ids.size){
 s.topics=s.topics.filter(t=>!ids.has(t.id));c.linked=c.linked.filter(id=>!ids.has(id));c.program96=c.program96.filter(r=>!r.ids.some(id=>ids.has(id)))
 for(let id of ids)delete c.original61[id]
 }
 const chosen=new Set(pack[a].flatMap((x,i)=>x.own204&&!s.topics.some(t=>t.contestId===c.id&&t.rKey20===x.k)?[i]:[]))
 return chosen.size?make(a,false,chosen,c):0
}
async function save204(){
 const a=role,rules=Object.fromEntries([...dlg.querySelectorAll('[data-p204]')].map(e=>[e.dataset.p204,e.checked]))
 if(!await ask18('Atualizar os títulos do cargo selecionado? Títulos desmarcados criados por esta ferramenta e sem histórico sairão da contagem do concurso. O Mestre permanece separado.'))return
 return commit('Atualizando títulos…',()=>apply204(a,rules),()=>open(1),n=>'Classificação salva · '+n+' novos assuntos')
}
function library204(x){
 if(!/\b(?:lc|lei|decreto|resolução|portaria)\b/i.test(x.t)||/\b(?:arts?|artigos?|capítulo|seção)\b/i.test(x.t)||laws34(x.t).length>1)return ''
 const k=key182(x.t)
 return k&&library182()[k]?.articles?.length?k:''
}

function connect213(a,j,ids){
 const x=pack[a][j],valid=new Set(s.topics.filter(t=>!t.contestId&&visible116(t)).map(t=>t.id))
 if(!ids.length||ids.some(id=>!valid.has(id)))throw Error('Confira os conteúdos no Mestre.')
 const bag=s.eq213??={}
 bag[a+'|'+x.k]=[...new Set(ids)]
}
async function link213(j){
 const a=role,js=j==null?[...chosen203]:[j]
 if(!js.length||js.some(i=>found202[i].kind!==2&&!(j!=null&&found202[i].kind===1)))return notify21('Selecione possíveis equivalências.')
 const selections=js.map(i=>{
 const r=found202[i],opts=[...document.querySelectorAll('[data-select213="'+i+'"]:checked')]
 return [i,r.refs.length===1&&!r.check213?[r.refs[0].id]:opts.map(o=>r.refs[+o.value].id)]
 })
 const missing=selections.find(([,ids])=>!ids.length)
 if(missing)return notify21('Abra a comparação e marque os itens correspondentes a '+pack[a][missing[0]].t+'.')
 if(!await ask18('Vincular '+js.length+' assunto(s) a '+selections.reduce((n,[i,v])=>n+v.length,0)+' referência(s) do Mestre? O progresso será compartilhado. Nenhum conteúdo será criado.'))return
 return commit('Vinculando ao Mestre…',()=>{for(const [i,ids] of selections)connect213(a,i,ids);sync213();return js.length},()=>open(1),n=>n+' vínculo(s) salvo(s)')
}
async function separate213(j){
 if(found202[j].kind!==2||!await ask18('Criar um conteúdo separado no Mestre? Isso pode duplicar o assunto.'))return
 return commit('Cadastrando…',()=>make(role,true,new Set([j])),()=>open(1),n=>n+' conteúdo(s) criado(s)')
}

function inspect202(a){
 const map=new Map(),byDisc=new Map(),laws=master182()
 const clean=v=>norm61(v).replace(/^(?:subsecao|secao|titulo|capitulo|livro|parte) (?:[ivxlcdm]+|[0-9]+) /,'').replace(/\b(?:a|as|o|os|da|das|de|do|dos|e)\b/g,' ').replace(/\s+/g,' ').trim()
 const generic=/^(?:conceito|conceitos|classificacao|disposicoes gerais|principios|aplicacao|definicao|estrutura|origem|especies|competencia|competencias|caracteristicas|efeitos|base calculo|fato gerador|sujeicao passiva|aliquotas|apuracao|natureza|requisitos|objetivos|modalidades|fundamentos|introducao|tipos|elementos|historico|atribuicoes|procedimentos|vigencia|prazos|generalidades|incidencia|disposicoes preliminares)$/
 for(const t of s.topics){
 if(t.contestId||!visible116(t))continue
 const d=norm(names[t.d]),p=[...path52(t)]
 if(norm(p.at(-1))!==norm(t.t))p.push(t.t)
 const put=(k,path)=>{if(!map.has(k))map.set(k,new Map());map.get(k).set(t.id,{t,path})}
 put(key(d,p),p);if(t.rKey20)put(t.rKey20,p)
 p.forEach((v,i)=>{
 let h=clean(v);if(!h)return
 let k=d+'#'+h
 put(k,p.slice(0,i+1))
 if(!byDisc.has(d))byDisc.set(d,new Map())
 byDisc.get(d).set(h,k)
 })
 }
 const matches=pack[a].map(x=>{
 const d=norm(x.d),h=clean(x.t),exact=map.get(x.k),law=laws.get(law20(x)||library204(x))
 const linked=s.eq213?.[a+'|'+x.k]
 if(linked?.length){
 const refs=s.topics.filter(t=>!t.contestId&&linked.includes(t.id)&&visible116(t))
 if(refs.length===linked.length)return {kind:1,refs,path:[...path52(refs[0]),refs[0].t].join(' › '),saved213:true}
 }
 const lawKey=x.path.map(v=>key182(v)).find(Boolean)
 if(lawKey&&x.path.length>1&&!law20(x)){
 const all=laws.get(lawKey)||s.topics.filter(t=>!t.contestId&&visible116(t)&&key182(names[t.d])===lawKey)
 if(all.length){
 const terms=h.split(' ').filter(Boolean)
 const subset=all.filter(t=>[...path52(t).slice(1),t.t].some(v=>{
 const text=clean(v)
 return text===h||terms.length&&terms.some(w=>w.length>4&&text.split(' ').includes(w))
 }))
 const refs=subset.length?subset:all
 return {kind:2,refs,check213:true,path:path52(all[0])[0]+' › '+(subset.length?'Conferir artigos de '+x.t:'Lei localizada · selecione os artigos aplicáveis')}
 }
 }
 let arr=exact,kind=1
 if(law?.length)return {kind:1,refs:law,path:path52(law[0])[0]}
 if(library204(x))return {kind:3,refs:[],path:''}
 if(!arr){
 arr=map.get(d+'#'+h)
 if(arr&&arr.size>1&&!generic.test(h)){
 const precise=[...arr].filter(([,v])=>norm61(v.t.t)===norm61(x.t))
 if(precise.length===1)arr=new Map(precise)
 }
 if(arr&&(generic.test(h)||h.length<8||new Set([...arr.values()].map(y=>y.path.join(' › '))).size>1))kind=2
 }
 if(!arr&&d==='direito constitucional'&&['tribunal contas uniao','controle externo sistemas controle interno'].includes(h)){
 arr=map.get(d+'#fiscalizacao contabil financeira orcamentaria');kind=2
 }
 if(!arr){
 let best=0
 for(const [v,k] of byDisc.get(d)||[]){
 const tokens=h.split(' ').filter(w=>w.length>3),other=new Set(v.split(' '))
 const overlap=tokens.filter(w=>other.has(w)).length
 if((h.length>=10&&(' '+v+' ').includes(' '+h+' ')||v.length>=10&&(' '+h+' ').includes(' '+v+' ')||overlap>=2&&overlap>=tokens.length*.66)&&overlap>best){best=overlap;arr=map.get(k);kind=2}
 }
 }
 if(!arr)return {kind:3,refs:[],path:''}
 let rows=[...arr.values()],path=rows[0].path.join(' › ')
 if(kind===2)rows=rows.filter(r=>r.path.join(' › ')===path)
 return {kind,refs:rows.map(y=>y.t),path}
 })
 return matches
}
let found202=[],mode213=false
function master202(){
 chosen203.clear();found202=inspect202(role)
 const labels=['Todos','Já cadastrados','Possíveis equivalências','Sem correspondência']
 $('rbody').innerHTML='<div class="rnav"><select onchange="R20.choose(+this.value)">'+roles.map((n,i)=>'<option value="'+i+'" '+(i===role?'selected':'')+'>'+n+'</option>').join('')+'</select><input id="rfind" type="search" placeholder="Disciplina, assunto ou artigo" oninput="R20.list()"><select id="rfilter" onchange="R20.list()">'+labels.map(n=>'<option>'+n+'</option>').join('')+'</select></div><div class="rnav">'+labels.slice(1).map((n,i)=>'<button style="flex:1;background:'+['#d7eee5','#f9eacb','#dceafa'][i]+';color:#102944" onclick="document.getElementById(\'rfilter\').selectedIndex='+(i+1)+';R20.list()">'+n+' · '+found202.filter(z=>z.kind===i+1).length+'</button>').join('')+'</div>'+settings204()+'<small>Comparação com a base permanente. Um capítulo existente não significa que seus artigos já foram estudados. Confira variações de nome antes de incluir. Em Possíveis equivalências, marque as sugestões para vincular. Confira os artigos nas comparações. O contador mostra marcados/elegíveis. Trocar de operação limpa a seleção.</small><div class="rnav"><span id="all203"></span><button onclick="R20.pick203(-1)">Limpar seleção</button><b id="total203" aria-live="polite"></b></div><p><button id="apply203" onclick="R20.add(1)">Incluir selecionados no Mestre</button></p><div id="rl"></div>'
 list202()
}
let chosen203=new Set(),groups203=[],shown203=[]
function sync203(){
 for(let j of shown203){let el=$('leaf203_'+j);if(el)el.checked=chosen203.has(j)}
 groups203.forEach((ids,k)=>{
 let n=ids.filter(j=>chosen203.has(j)).length,cb=$('bulk203_'+k)
 if(!cb)return
 cb.disabled=!ids.length;cb.checked=n>0&&n===ids.length;cb.indeterminate=n>0&&n<ids.length
 $('count203_'+k).textContent=n+'/'+ids.length
 })
 let hidden=chosen203.size-shown203.filter(j=>chosen203.has(j)).length
 $('total203').textContent=chosen203.size+' selecionado(s)'+(hidden?' · '+hidden+' fora do filtro':'')
 $('apply203').disabled=!chosen203.size
}
function pick203(k,on,leaf=false){
 if(k===-1)chosen203.clear()
 else for(let j of leaf?[k]:groups203[k])if(found202[j].kind===(mode213?2:3)){if(on)chosen203.add(j);else chosen203.delete(j)}
 sync203()
}
function list202(){
 let find=norm($('rfind').value),f=$('rfilter').selectedIndex
 if(mode213!==(f===2)){chosen203.clear();mode213=f===2}
 $('apply203').textContent=mode213?'Vincular selecionados ao Mestre':'Incluir selecionados no Mestre'
 groups203=[];shown203=[]
 const root={children:new Map(),ids:[]}
 pack[role].forEach((x,j)=>{
 const {kind,refs,path}=found202[j]
 if(f&&kind!==f||!norm(x.n+' '+x.num+' '+x.path.join(' ')+' '+path+' '+refs.map(t=>t.t).join(' ')).includes(find))return
 shown203.push(j)
 let node=root
 for(const name of [x.n,...x.path.slice(0,-1)]){
 if(!node.children.has(name))node.children.set(name,{name,children:new Map(),ids:[]})
 node=node.children.get(name);node.ids.push(j)
 }
 node.children.set(j,{j})
 })
 function box(ids,name){
 let k=groups203.push(ids.filter(j=>found202[j].kind===(mode213?2:3)))-1
 return '<label class="b203" onclick="event.stopPropagation()"><input type="checkbox" id="bulk203_'+k+'" aria-label="Selecionar todos os novos de '+esc(name)+'" onchange="R20.pick203('+k+',this.checked)"><span id="count203_'+k+'"></span></label>'
 }
 function row(node){
 if(node.children)return '<details class="tree203" '+(find?'open':'')+'><summary>'+box(node.ids,node.name)+esc(node.name)+' <small>· '+node.ids.length+'</small></summary>'+[...node.children.values()].map(row).join('')+'</details>'
 const j=node.j,x=pack[role][j],{kind,path,refs}=found202[j],arts=refs.filter(t=>art182(t.t)),label=['','Já cadastrado','Conferir equivalência','Sem correspondência'][kind]
 const cb='<input id="leaf203_'+j+'" type="checkbox" data-r20="'+j+'" onchange="R20.pick203('+j+',this.checked,true)"> '
 let body='<div class="rline"><label>'+(kind===3||mode213&&kind===2?cb:'')+esc(x.num+' · '+x.path.at(-1))+'</label> <small style="color:'+['','#21694f','#976010','#225d98'][kind]+'">'+label+'</small>'
 if(kind===3&&library204(x))body+='<small> · Legislações · '+library182()[library204(x)].articles.length+' artigos disponíveis para inclusão</small>'
 if(path)body+='<details><summary>'+(found202[j].saved213?'Vinculado ao Mestre':kind===1?'Ver no Mestre':'Comparar com o Mestre')+' · '+esc(path.split(' › ').at(-1))+'</summary>'+esc(path)+
 (kind===2||kind===1&&!found202[j].saved213&&!law20(x)&&!library204(x)?'<p>Selecione somente o que corresponde ao assunto do edital.</p>'+(refs.length>1||found202[j].check213?'<div style="max-height:180px;overflow:auto">'+refs.map((t,i)=>'<label style="display:block"><input type="checkbox" data-select213="'+j+'" value="'+i+'"> '+esc([...path52(t).slice(1),t.t].join(' › '))+'</label>').join('')+'</div>':'')+'<button class="primary" onclick="R20.link213('+j+')">Vincular ao Mestre</button> '+(kind===2?'<button onclick="R20.separate213('+j+')">Cadastrar separadamente</button>':''):arts.length?'<p>'+arts.length+' artigos · '+esc(arts.map(t=>t.t).join(', '))+'</p>':'')+'</details>'
 return body+'</div>'
 }
 $('all203').innerHTML=box(shown203,'todas as disciplinas filtradas')+(mode213?'Selecionar sugestões do filtro':'Selecionar todos os novos do filtro')
 $('rl').innerHTML=[...root.children.values()].map(row).join('')||'Sem resultados para este filtro.'
 sync203()
}
function make(a,master=false,chosen=null,patch=null){
 const match=base(),id='rfb26-'+a,existing=s.contests.find(c=>c.id===id||(/receita federal|\brfb\b/i.test(c.name+' '+c.org)&&c.examDate==='2027-03-21'))
 if(!patch&&!master&&existing)throw Error('A Receita já está cadastrada. Use a comparação sem criar uma segunda prova.')
 let c={id,name:'RFB · '+roles[a],org:'Receita Federal do Brasil',role:roles[a],board:'FGV',examDate:'2027-03-21',registrationStart:'2026-12-21',registrationEnd:'2027-02-04',exemptionStart:'2026-12-21',exemptionEnd:'2027-01-05',paymentDeadline:'2027-02-05',officialUrl:'https://conhecimento.fgv.br/concursos/rfb26',salary:a?'22.921,71':'12.735,99',vacancies:a?'30':'116',fee:a?'230':'130',status:'Pretendido',created:today(),steps:{},linked:[],program96:[],original61:{},independent18:true,saved96:true,checked96:true,weights20:matrix(a),essay20:1,rf20:a}
 if(patch)c=patch
 const checks=inspect202(a),seen=new Set(),added=[],laws=master182(),progress=new Map()
 for(let t of s.topics)if(t.lawKey182&&t.article182&&s.contests.some(c=>c.id===t.contestId)){
 let k=t.lawKey182+'|'+t.article182,old=progress.get(k)
 if(!old||t.done||t.review172&&!old.done)progress.set(k,t)
 }
 pack[a].forEach((x,j)=>{
 if(chosen&&!chosen.has(j)||seen.has(x.k))return
 seen.add(x.k)
 if(master&&checks[j].kind===1)return
 const libkey=library204(x),law=law20(x)||libkey,arts=laws.get(law)||library182()[libkey]?.articles
 if(arts?.length){
 if(master&&laws.has(law))return
 if(master){
 const old=s.topics.find(t=>!t.contestId&&t.rKey20===x.k&&!t.article182)
 if(old){
 if(old.done||old.review172||old.reviews?.length||old.q||[s.plans,s.logs,s.errorNotes,s.notes,s.timer,s.unscheduled11].some(z=>JSON.stringify(z||{}).includes(String(old.id))))throw Error('A referência '+x.t+' já tem histórico ou agendamento. Desmarque essa lei para preservar os registros.')
 const linked=s.topics.filter(t=>t.baseIds?.includes(old.id)&&t!==old)
 if(linked.length||Object.values(s.eq213||{}).some(a=>a.includes(old.id)))throw Error('A norma possui vínculos. Revise os vínculos antes de substituir o conteúdo.')
 s.topics=s.topics.filter(t=>t!==old)
 }
 }
 const nums=new Set()
 for(let ref of arts){
 const num=art182(ref.t);if(!num||nums.has(num))continue
 nums.add(num)
 const id=uid16(),prior=progress.get(law+'|'+num),p=[x.t,...path52(ref).slice(1)],path=[...p,ref.t],section='Conhecimentos básicos'
 const k=JSON.stringify([section,x.n,path,x.num])
 if(master){
 for(let t of s.topics)if(t.contestId&&t.lawKey182===law&&String(t.article182)===String(num)&&s.contests.some(c=>c.id===t.contestId))t.baseIds=[...new Set([...(t.baseIds||[]),id])]
 let group=[library182()[libkey].title,...path52(ref).slice(1).filter(v=>v!==ref.t)]
 added.push({id,d:discipline(x.d),t:ref.t,group:group.join(' › '),path52:group,lawKey182:law,article182:num,done:!!ref.done,q:false,reviews:[],baseIds:[id]})
 continue
 }
 const obj={id,d:discipline(x.d),contestId:c.id,t:ref.t,group:p.join(' › '),path52:p,lawKey182:law,article182:num,key18:k,baseIds:laws.has(law)?[ref.id]:[],unit20:x.i,done:!!(ref.done||prior?.done),review172:!!(ref.review172||prior?.review172),q:false,reviews:[]}
 c.program96.push({section,d:x.n,originalDisc:x.n,p:path,num:x.num,k,ids:[id]});c.linked.push(id);c.original61[id]=path.join(' › ');added.push(obj)
 }
 return
 }
 let src=match(x),parent=src&&!src.contestId?src:null
 if(master&&parent)return
 let d=discipline(x.d),p=x.p.slice(0,-1),t={id:uid16(),d,t:x.t,group:p.join(' › ')||x.t,path52:p.length?p:[x.t],rKey20:x.k,own204:x.own204,done:!!src?.done,q:false,reviews:[],review172:!!src?.review172,sources:['RFB 2026 · '+roles[a]]}
 if(!master){
 Object.assign(t,{contestId:id,unit20:x.i,baseIds:parent?[parent.id]:[]})
 const section=x.w===1?'Conhecimentos básicos':'Conhecimentos específicos'
 const r={section,d:x.n,originalDisc:x.n,p:x.path,num:x.num,ids:[t.id],k:JSON.stringify([section,x.n,x.path,x.num])}
 t.key18=r.k;c.program96.push(r);c.linked.push(t.id);c.original61[t.id]=x.n+' · '+x.num+' '+x.path.join(' › ')
 }else{
 t.baseIds=[t.id]
 for(const old of s.topics)if(old.contestId&&old.rKey20===x.k&&s.contests.some(c=>c.id===old.contestId))old.baseIds=[...new Set([...(old.baseIds||[]),t.id])]
 }
 added.push(t)
 })
 s.topics.push(...added)
 if(!master&&!patch)s.contests.push(c)
 if(patch){const order=new Map(pack[a].map((x,i)=>[x.n+'|'+x.num,i]))
 c.program96.sort((u,v)=>(order.get(u.d+'|'+u.num)??1e6)-(order.get(v.d+'|'+v.num)??1e6))}
 return added.length
}
async function commit(msg,fn,refresh,success){
 if(feedbackActive1837)return
 feedbackActive1837=true
 let d,error,stored=false
 try{
 d=feedback1837(msg)
 await paint1837()
 await new Promise(r=>setTimeout(r,290))
 const old=JSON.stringify(s),len=names.length,cl=colors.length
 let result
 try{
 result=fn()
 if(!persist16()||!await storage187.flush(JSON.stringify(s)))throw Error('Não foi possível confirmar o salvamento. Confira o armazenamento e tente novamente.')
 stored=true
 }catch(e){
 names.length=len;colors.length=cl
 const prior=JSON.parse(old)
 for(const k of Object.keys(s))if(!(k in prior))delete s[k]
 Object.assign(s,prior);prepare204()
 if(storage187.read()!==old)storage187.write(old)
 throw e
 }
 render()
 refresh()
 feedback1837(success(result),true)
 await new Promise(r=>setTimeout(r,1250))
 return result
 }catch(e){error=stored?'Dados salvos. Reabra o aplicativo para atualizar a tela.':e.message||'Não foi possível concluir a operação.'}
 finally{if(d?.open)d.close();feedbackActive1837=false}
 if(error)await message1838(error,'warning')
}
function open(t=0){
 prepare204()
 tab=t
 if(!dlg?.open){$('r20')?.remove();dlg=dialog97('Estratégia de prova','<div id="r20"></div>')}
 dlg.style.width='min(960px,96vw)';dlg.style.maxWidth='96vw'
 $('r20').innerHTML='<div class="rnav">'+['Comparar cargos','Atualizar Edital Mestre','Focos e tempo','Pesos e desempenho'].map((x,i)=>'<button class="'+(i===t?'active20':'')+'" onclick="R20.open('+i+')">'+x+'</button>').join('')+'</div><div id="rbody"></div>'
 if(t===1)return master202()
 if(t===2)return focus()
 if(t===3)return weights()
 let match=base()
 $('rbody').innerHTML='<div class="rgrid">'+pack.map((rows,a)=>{
 const done=rows.filter(x=>match(x)?.done).length,common=rows.filter(x=>sets[1-a].has(x.k)).length
 return '<div class="rcard '+(a===role?'sel20':'')+'"><b>'+roles[a]+'</b> · '+(a?'30':'116')+' vagas<br>'+data[a].length+' disciplinas · 220 + '+(a?60:30)+' pontos<br>'+common+' de '+rows.length+' subitens coincidem ('+pct(common,rows.length)+')<progress style="display:block;accent-color:#297569;width:100%" value="'+common+'" max="'+rows.length+'"></progress>'+done+' com conclusão identificada · '+(rows.length-common)+' a comparar<br><button onclick="R20.choose('+a+')">'+(role===a?'Selecionado':'Selecionar')+'</button></div>'
 }).join('')+'</div><small>Receita Federal · 21/03/27 · Anexo I do edital enviado. Comparação por caminho normalizado, sem estimar equivalência por semelhança. Diferenças de redação podem aparecer como exclusivas.</small><p id="sim20"></p><div class="rnav"><input id="rfind" type="search" placeholder="Buscar assunto ou norma" oninput="R20.list()"><select id="rfilter" onchange="R20.list()"><option>Todos</option><option>Comuns</option><option>A comparar</option><option>Sem correspondência no Mestre</option></select></div>'+(t?'<p>Marque as inclusões desejadas. Confira sinônimos e leis já cadastradas. Trocar o filtro limpa a seleção.</p><button onclick="R20.add(1)">Incluir selecionados no Mestre</button>':'<button onclick="R20.add(0)">Cadastrar '+roles[role]+' em Meus concursos</button> <small>Inclui datas, programa e pesos. O cronograma atual permanece intacto.</small>')+'<div id="rl"></div>'
 $('sim20').innerHTML='Simular semana de <input id="rh" type="number" min="0" max="168" step=".5" value="41"> h · Receita <input id="rp" type="number" min="0" max="100" value="80">% até 28/02 · min/subitem <input id="rm" type="number" min="1" value="35"><div id="rs"></div>'
 $('sim20').oninput=simulate;simulate();list()
}
function simulate(){
 let hours=Math.min(168,Math.max(0,+$('rh').value)),part=Math.max(0,Math.min(100,+$('rp').value))/100,avail=0
 for(let d=today(),i=0;d<'2027-03-21'&&i<730;d=date(d,1),i++)if(!exam31(d)&&!['2027-02-28','2027-03-07'].includes(d))avail+=hours/7*(d<'2027-02-28'?part:1)
 let match=base(),laws=master182(),remaining=0
 for(let x of pack[role]){
 const arts=laws.get(law20(x))
 remaining+=arts?.length?arts.filter(t=>!t.done&&!t.review172).length:match(x)?.done?0:1
 }
 let need=remaining*Math.max(1,+$('rm').value)/60
 $('rs').textContent='Projeção média até 20/03 · '+avail.toFixed(1)+'h brutas para a Receita · '+need.toFixed(1)+'h de primeira passagem (leis desdobradas por artigo) · até '+pct(Math.min(need,avail),need)+' do restante. Estimativa sem revisões, discursivas e compromissos. Não altera metas.'
}
function list(){
 if(tab===1)return list202()
 let checks=inspect202(role),find=norm($('rfind').value),f=$('rfilter').selectedIndex,laws=master182(),match=base(),html=''
 data[role].forEach(([n,l,q,w],i)=>{
 let body=''
 pack[role].forEach((x,j)=>{
 if(x.i!==i)return
 let t=match(x),linked=checks[j].kind===1,common=sets[1-role].has(x.k)
 if(f===1&&!common||f===2&&common||f===3&&checks[j].kind!==3||!norm(x.n+' '+x.path.join(' ')).includes(find))return
 body+='<div class="rline">'+(tab&&!linked?'<input type="checkbox" data-r20="'+j+'"> ':'')+esc(x.num+' · '+x.path.join(' › '))+' <small>'+(linked?'Mestre · ':'')+(common?'Comum':'A comparar')+'</small></div>'
 })
 if(body)html+='<details '+(find?'open':'')+'><summary>'+esc(n)+' · '+q+' × '+w+' = '+q*w+' pts</summary>'+(tab?'<button onclick="this.parentElement.querySelectorAll(\'input\').forEach(e=>e.checked=!e.checked)">Inverter seleção do grupo</button>':'')+body+'</details>'
 })
 $('rl').innerHTML=html||'Sem resultados.'
}
async function add(m){
 if(m&&mode213)return link213()
 let a=role,set=m?new Set(chosen203):null
 if(m&&!set.size)return notify21('Selecione os conteúdos a incluir.')
 if(!await ask18(m?'Adicionar '+set.size+' itens ao Mestre, incluindo '+[...set].filter(j=>!shown203.includes(j)).length+' fora do filtro e '+[...set].filter(j=>found202[j].kind===2).length+' equivalências escolhidas separadamente?':'Cadastrar '+roles[a]+' da Receita Federal sem substituir nenhum concurso?'))return
 return commit(m?'Atualizando o Edital Mestre…':'Cadastrando concurso…',()=>make(a,!!m,set),()=>open(m?1:2),n=>(m?'Mestre atualizado':'Concurso cadastrado')+' · '+n+(n===1?' conteúdo incluído':' conteúdos incluídos'))
}
function focus(){
 let live=s.contests.filter(c=>c.examDate>today()&&c.status!=='Desisti')
 $('rbody').innerHTML='<p>Organize as prioridades pela porcentagem de tempo. Zero mantém o concurso apenas no calendário. A soma deve ser 100%. Salvar altera os focos de hoje em diante e mantém os blocos existentes.</p>'+live.map(c=>{
 let j=s.contests.indexOf(c),v=c.share20??(c.rf20!=null?80:/^cofen$/i.test(c.name)?20:0)
 return '<div class="rline"><input type="number" min="0" max="100" data-focus20="'+j+'" value="'+v+'"> % · '+esc(c.name)+' · '+brDate(c.examDate)+'</div>'
 }).join('')+'<p><button onclick="R20.saveFocus()">Salvar prioridades</button> <button onclick="R20.plan()">Abrir gerador com prioridades salvas</button></p><small>Os percentuais orientam as cotas diárias. Descansos, revisões, blocos mantidos e disponibilidade podem mudar a divisão efetiva. Confira a proposta antes de aplicar.</small><p>'+s.contests.filter(c=>c.share20>0).sort((a,b)=>b.share20-a.share20).map((c,i)=>'P'+(i+1)+' · '+esc(c.name)+' '+c.share20+'%').join('　')+'</p>'
}
function saveFocus(){
 let a=[...dlg.querySelectorAll('[data-focus20]')].map(e=>[s.contests[e.dataset.focus20],+e.value]).sort((a,b)=>a[1]-b[1])
 if(a.some(([c,v])=>!Number.isInteger(v)||v<0)||a.reduce((u,x)=>u+x[1],0)!==100||a.filter(x=>x[1]).length>s.subjects)return notify21('Use percentuais inteiros que somem 100% e respeitem o limite diário de disciplinas.')
 return commit('Salvando prioridades…',()=>{
 s.focusHistory62??=[]
 for(const h of s.focusHistory62)if(!h.closed&&h.start<=today()&&h.end>=today()&&a.some(([c])=>c.id===h.id))h.closed=today()
 for(let [c,v] of a){c.share20=v;if(v)s.focusHistory62.push({id:c.id,name:c.name,start:today(),end:c.examDate})}
 s.focus61=a.at(-1)[0].id;return true},focus,()=>'Prioridades salvas!')
}
function plan(){
 let a=s.contests.filter(c=>c.share20>0&&c.examDate>today()&&c.status!=='Desisti').sort((a,b)=>b.share20-a.share20)
 if(!a.length)return notify21('Salve as prioridades primeiro.')
 dlg.close();g175open(a[0].id);multi07.open()
}
function split(cap,a,min){
 let sum=a.reduce((u,c)=>u+c.share20,0),r=a.map(c=>Math.max(min,Math.floor(cap*c.share20/sum)))
 if(cap<min*a.length)return r
 for(let n=cap-r.reduce((u,v)=>u+v,0);n!==0;n-=Math.sign(n)){
 let j=a.map((c,i)=>[i,Math.sign(n)*(cap*c.share20/sum-r[i])]).filter(([i])=>n>0||r[i]>min).sort((u,v)=>v[1]-u[1])[0][0];r[j]+=Math.sign(n)
 }
 return r
}
function prefill(){
 let a=s.contests.filter(c=>c.share20>0&&c.examDate>today()&&c.status!=='Desisti')
 if(!a.length)return
 let cap=Math.max(...Array.from({length:7},(_,i)=>target164(date(today(),i)))),ns=split(+s.subjects,a,1),ms=split(cap,a,15)
 s.contests.forEach((c,i)=>{let j=a.indexOf(c);$('use07'+i).checked=j>=0;if(j>=0)[Math.floor(ms[j]/60),ms[j]%60,ns[j]].forEach((v,z)=>$('val07'+i+'_'+z).value=v)})
 $('flex09').checked=true
}
function weights(i=Mode()){
 let c=s.contests[i];if(!c){$('rbody').textContent='Cadastre um concurso primeiro.';return}
 let rows=rows96(c),groups=[...new Set(rows.map(r=>r.d))],ws=c.rf20!=null&&c.weights20?c.weights20:groups.map(name=>c.weights20?.find(v=>v.name===name)||{name,q:1,w:1,essay:0})
 const byId=new Map(s.topics.map(t=>[t.id,t])),links=new Map(rows.flatMap(r=>r.ids.map(id=>[id,r.d])))
 let total=0,covered=0,points=0,possible=0
 const body=ws.map(({name,q,w,essay},j)=>{
 let ids=new Set(rows.filter(r=>r.d===name).flatMap(r=>r.ids)),done=[...ids].filter(id=>byId.get(id)?.done).length,logs=s.logs.filter(l=>links.get(l.topicId)===name&&l.n>0),n=logs.reduce((v,l)=>v+Number(l.n),0),correct=logs.reduce((v,l)=>v+Number(l.a||0),0)
 total+=q*w;covered+=ids.size?q*w*done/ids.size:0
 if(n){points+=q*w*correct/n;possible+=q*w}
 return '<tr><td>'+esc(name)+'</td>'+[q,w,essay].map((v,k)=>'<td><input id="w20_'+j+'_'+k+'" type="number" step="'+(k===0?1:"any")+'" min="'+(k===2?0:k===1?0.01:1)+'" value="'+v+'"></td>').join('')+'<td>'+q*w+'</td><td>'+done+'/'+ids.size+'</td><td>'+(n?pct(correct,n)+' · '+n+' questões':'Sem dados')+'</td></tr>'
 }).join('')
 $('rbody').innerHTML='<select onchange="R20.weights(+this.value)">'+s.contests.map((v,k)=>'<option value="'+k+'" '+(i===k?'selected':'')+'>'+esc(v.name)+'</option>').join('')+'</select><p>'+(c.weights20?'Cobertura ponderada concluída · '+pct(covered,total)+' de '+total+' pontos objetivos. Aproveitamento ponderado nas matérias com questões vinculadas · '+pct(points,possible)+' (amostra cobre '+possible+' pontos).':'Preencha as questões e pesos oficiais. O valor inicial 1 é apenas uma referência.')+'</p><div style="overflow:auto"><table><tr><th>Disciplina</th><th>Itens</th><th>Peso</th><th>Disc. pts</th><th>Objetiva</th><th>Concluído</th><th>Acertos</th></tr>'+body+'</table></div><p>Treinos discursivos por semana <input id="ess20" type="number" min="0" max="4" value="'+(c.essay20||0)+'"> · 45 min cada, alternando as disciplinas com pontos discursivos.</p><button id="savew20">Salvar pesos</button>'
 let essays=s.plans.filter(p=>p.essay20&&p.focus61===c.id)
 $('rbody').insertAdjacentHTML('beforeend','<p>Discursivas concluídas · '+essays.filter(p=>p.done).length+' de '+essays.length+' programadas pelo gerador.</p><label><input id="adapt20" type="checkbox" '+(c.adapt20?'checked':'')+'> Reforçar matérias com menor aproveitamento a partir de 20 questões vinculadas (até 50% a mais de prioridade, sem alterar a nota oficial).</label>')
 if(c.rf20!=null){
 let a=c.rf20
 $('rbody').insertAdjacentHTML('beforeend','<details><summary>Simulado · verificar mínimos da Receita</summary>Informe acertos por disciplina, na ordem da tabela, separados por vírgula.<input id="hits20" style="width:96%"><p>Nota discursiva <input type="number" id="note20"></p><button id="eval20">Avaliar</button><p id="result20"></p></details>')
 $('eval20').onclick=()=>{$('result20').textContent=score(a,$('hits20').value,$('note20').value)}
 }
 $('savew20').onclick=()=>{
 let v=ws.map((x,j)=>{let [q,w,essay]=[0,1,2].map(k=>+$('w20_'+j+'_'+k).value);return {...x,q,w,essay}})
 let e=+$('ess20').value
 if(v.some(x=>!Number.isFinite(x.w)||!Number.isFinite(x.essay)||!Number.isInteger(x.q)||x.q<1||x.w<=0||x.essay<0)||!Number.isInteger(e)||e<0||e>4||e&&!v.some(x=>x.essay))return notify21('Confira pesos, quantidades e disciplinas da discursiva.')
 if(c.rf20!=null&&JSON.stringify(v)!==JSON.stringify(matrix(c.rf20)))return notify21('A matriz da Receita segue o edital enviado. Mantenha as pontuações oficiais.')
 return commit('Salvando pesos e treinos…',()=>{c.weights20=v;c.essay20=e;c.adapt20=$('adapt20').checked;return true},()=>weights(i),()=>"Pesos e treinos salvos!")
 }
}
function Mode(){return Math.max(0,s.contests.findIndex(c=>c.rf20!=null))}
function score(a,str,note){
 let v=str.split(',').map(x=>x.trim()===''?NaN:Number(x)),ws=matrix(a),n=+note,max=a?60:30
 if(v.length!==ws.length||v.some((x,i)=>!Number.isInteger(x)||x<0||x>ws[i].q)||note===''||n<0||n>max||!Number.isFinite(n))return 'Confira as quantidades e a nota discursiva.'
 let b=v.slice(0,a?8:7).reduce((u,x)=>u+x,0),e=v.reduce((u,x)=>u+x,0)-b,zero=ws.filter((x,i)=>!v[i]).map(x=>x.name)
 return 'Básicos '+b+'/60 · Específicos '+e+'/80 · Discursiva '+n+'/'+max+' · Total '+(b+2*e+n)+'/'+(220+max)+' · '+(zero.length?'Zero em '+zero.join(', '):b<30||e<40||n<max/2?'Abaixo do mínimo':'Mínimos atingidos. A classificação condiciona a correção.')
}
function attach(){
 if(![7,2].includes(page)||!$('view')||$('rbtn20'))return
 const button='<button id="rbtn20" onclick="R20.open('+(page===7?0:2)+')" style="background:#d8c6a9;color:#0c233f;margin:4px 7px;font-size:12px">Estratégia de prova</button>'
 $('view').insertAdjacentHTML('afterbegin',button)
}
const oldRender=flow21.current("render");flow21.use("render","119-188158",function(...args){let r=oldRender.apply(this,args);attach();return r})
return {titles213,link213,separate213,save204,apply204,parents204,pick203,inspect202,open,choose(a){role=a;open(tab)},plan,list,make,add,saveFocus,weights,prefill,score,pack,split}
})()
