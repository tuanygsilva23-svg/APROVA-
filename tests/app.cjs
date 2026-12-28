const crypto=globalThis.crypto??require('node:crypto').webcrypto
const vm=require('vm'),fs=require('fs'),b=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2])):{},scripts=[...fs.readFileSync(require('node:path').join(__dirname,'../app/index.html'),'utf8').matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)]
let data=JSON.stringify(b),el=()=>new Proxy({style:{},options:[],dataset:{},children:[],classList:{add(){},remove(){},toggle(){},contains(){return false}},querySelector:()=>null,querySelectorAll:()=>[],innerHTML:'',textContent:'',value:'',getBoundingClientRect:()=>({width:800,height:200}),getContext:()=>null},{get:(o,k)=>k in o?o[k]:()=>{}})
let els={},doc=el();doc.getElementById=k=>els[k]??=el();doc.createElement=el;doc.body=el();doc.documentElement=el();doc.head=el()
doc.createTreeWalker=()=>({nextNode:()=>null});doc.querySelector=k=>k.includes('contest48')||k.includes('restore77')?null:el();let ctx={scrollTo(){},NodeFilter:{SHOW_TEXT:4},document:doc,console,storage187:{read:()=>data,write:x=>{data=x},mode:()=>'IndexedDB'},location:{protocol:'file:',search:''},navigator:{},localStorage:{getItem:()=>null,setItem(){}},matchMedia:()=>({matches:false}),requestAnimationFrame(){},addEventListener(){},setInterval(){},setTimeout(){},alert(){},confirm:()=>true,MutationObserver:class{observe(){}},crypto,URL,URLSearchParams,Blob,structuredClone,performance,queueMicrotask(){},innerWidth:1280,innerHeight:900}
ctx.TextEncoder=TextEncoder;ctx.window=ctx;vm.createContext(ctx)
let run=x=>vm.runInContext(x,ctx,{timeout:150000})
const assert=require('assert')
for(const [_,a,v] of scripts){
 if(a.includes('application/json'))els[a.match(/id="([^"]+)/)[1]]={textContent:v}
 else if(!a.includes('application/')&&!v.includes('storage187.init()')&&!v.includes('const storage187='))run(v)
}
for(let [_,a,v] of scripts)if(a.includes('x-aprova'))run(v.replace('function schedule07(config){','window.schedule07=schedule07; function schedule07(config){'))
run("install61();render();configTab='Backup e segurança'")
console.log(run("[s.topics.length,s.contests.length,s.logs.length,names.length,cfg16().includes('Histórico local')]"))
assert(run("cfg16().includes('Histórico local')"))
for(const val of ['null','true','""','undefined'])assert.throws(()=>run('Backup21.validate({...s,topics:[{...s.topics[0],d:'+val+'}]})'))
for(const k of ['assetV21','__proto__','constructor','prototype'])assert.throws(()=>run('Backup21.validate({...s,notes:[{["'+k+'"]:0}]})'))
assert(run("key182('Resolução COFEN 700/2022')===key182('Resolução 700/2022 COFEN')"))
assert(run("key182('IN RFB 2.000/2020')===key182('Instrução Normativa RFB nº 2000/2020')"))
assert(run("key182('Lei Estadual 9.999/2020')!==key182('Lei Municipal 9.999/2020')"))
assert(run("key182('Lei Municipal 9.999/2020 Recife')!==key182('Lei Municipal 9.999/2020 Natal')"))
assert(run(`(()=>{
 const m=new Map([['t','Fiscal'],['v','Fiscal'],['q','Outra']])
 const l={topicId:'group30:'+JSON.stringify([1,'Tema',['a','v']]),n:80,a:75}
 const links=[{id:'t',baseIds:['a']}]
 const z=metrics21(m,links,[l])
 return z.get('Fiscal').join()==='80,75'&&metrics21(m,links,[{...l,topicId:'group30:'+JSON.stringify([1,'Tema',['a','q']])}]).size===0
})()`))
assert(run(`(()=>{
 const tmp=s
 try{
 s={eq213:{'1|a':['m1','m2'],'2|b':['m1']},contests:[{id:'a',rf20:1},{id:'b',rf20:2}],topics:['m1','m2','a','b'].map((id,i)=>({id,done:i!==2,was213:true,...(i>1?{contestId:id,rKey20:id}:{})}))}
 sync213();sync213()
 return s.topics.map(t=>t.done).join()==='true,true,false,true'
 }finally{s=tmp}
})()`))
assert(run(`(()=>{
 const x={pair21:'test',topics:[],customDisciplines:[],logs:[],plans:[],intervals:[],contests:[]}
 const record=id=>({id,day:'2026-12-19'})
 const l={...x,logs:[record('a')]},r={...x,logs:[record('b')]}
 if(reconcile21(x,l,r).logs.length!==2)return false
 if(reconcile21(l,l,x).logs.length)return false
 try{reconcile21(l,{...l,logs:[{...record('a'),n:3}]},x);return false}catch(e){return /Conflito/.test(e.message)}
})()`))
console.log('OK: vínculos, normas, validação, grupos, combinação e conflitos')
assert(run('Backup21.validate(s)===s'))
assert(run("let copy21=JSON.stringify(s);JSON.stringify(Backup21.migrate(JSON.parse(copy21)))===copy21"))
assert(run("let p21=R20.pack[1],testRef=p21.find(x=>x.t==='Remoção');testRef.path.some(k=>key182(k)==='lei:8112:90')"))
if(b.contests)assert.deepStrictEqual(JSON.parse(run("JSON.stringify(s.contests.map(c=>c.id))")),b.contests.map(c=>c.id))
if(b.contests?.length===3){assert(run("exam31('2027-02-28')&&exam31('2027-03-21')"));assert(run("let x=R20.inspect202(1);x.length===R20.pack[1].length&&x.every(m=>m.kind>=1&&m.kind<=3)"))}
assert(run('s.contests.every(c=>contestsPage().includes(c.name))'))
assert(run('s.topics.filter(t=>t.pt209===29).length===6'))
assert(run('parse75("Direito Administrativo | Atos administrativos | Conceito").length>0'))
if(b.contests?.length===3){
 assert.deepStrictEqual(JSON.parse(JSON.stringify(run("let sim=schedule07({start:'2026-12-20',single:true,changes:{},replace:true,review:30,flex:true,choices:[{id:'rfb26-1',minutes:300,n:4}]});sim.out.filter(p=>p.t.includes('indicativo')).map(p=>[p.t,p.joint07.ids.length])"))),[["Verbo › Modo indicativo",6]])
}
assert(run("key182('Lei nº 8.112/1990')===key182('Lei 8.112/90')"))
assert(run("key182('Lei nº 8.112/1990')!==key182('Lei nº 14.133/2021')"))
assert(run("count212(4073,true)==='4.073'&&count212('Lei 8.112/1990',true)==='Lei 8.112/1990'"))
assert(run("let nTest={id:'test-review',reviewEnabled:true,reviewFirst:'2027-01-01',reviewFrequency:9,d:0};s.spaced21=true;syncNote38(nTest);let rTest=s.plans.at(-1);rTest.done=true;syncNote38(nTest);let rTest2=s.plans.at(-1);rTest2.day===date(rTest.day,1)&&rTest2.errorNote38===nTest.id"))
assert.throws(()=>run("Backup21.validate({...s,topics:[s.topics[0],s.topics[0]]})"))
assert.throws(()=>run("Backup21.validate({...s,schema21:200})"))
assert.throws(()=>run("Backup21.merge(s,{...s,customDisciplines:['ABC']})"))
if(process.argv[3]){
 ctx.mobile21=fs.readFileSync(process.argv[3],'utf8')
 run("s.markerOld=true;incoming164=Backup21.migrate(JSON.parse(mobile21));ask18=async()=>true;backupChoice11=async()=>true;storage187.flush=async()=>true;storage187.replace=async x=>{globalThis.restored=x};Backup21.apply('replace')").then(()=>{
 const result=JSON.parse(ctx.restored)
 assert(!result.markerOld)
 assert.deepStrictEqual(result.contests,JSON.parse(ctx.mobile21).contests)
 assert.deepStrictEqual(result.customDisciplines,JSON.parse(ctx.mobile21).customDisciplines)
 console.log('OK: substituição limpa')
 })
}
console.log('OK: integração')
// Radar: use only actual links and the same state as Meus concursos.
assert(run(`(()=>{
 const base=s.topics.find(t=>!t.contestId&&names[t.d]),old=s.contests
 try {
 s.contests=[{id:'test-a',name:'Concurso de Teste A',linked:[base.id],examDate:'2027-12-01',steps:{}},{id:'test-b',name:'Concurso de Teste B',linked:[base.id],examDate:'2027-12-02',steps:{}}]
 const linked=radarPlus21.linkedTopics()
 if(linked.length!==1||linked[0].owners.size!==2)return false
 if(!cmp69.radarHtml().includes('Concurso de Teste A'))return false
 go(menus.indexOf('Radar de Concursos'))
 if(!$('view').innerHTML.includes('Concurso de Teste B'))return false
 radarPlus21.tab(2)
 if(!$('view').innerHTML.includes('Tópicos vinculados à mesma base'))return false
 radarPlus21.tab(1)
 if(!$('view').innerHTML.includes('Selecionar dois ou mais editais'))return false
 return menus.filter(n=>n==='Radar de Concursos').length===1
 }finally{s.contests=old;go(7)}
})()`))
if(b.contests)assert.deepStrictEqual(JSON.parse(run("JSON.stringify(s.contests.map(c=>c.id))")),b.contests.map(c=>c.id))
console.log('OK: Radar com base única e três abas')
ctx.File=globalThis.File||require('node:buffer').File
ctx.Uint8Array=Uint8Array
ctx.clearTimeout=clearTimeout
ctx.setTimeout=setTimeout
ctx.fakePdf=Buffer.from('%PDF-1.4\n% Synthetic header for byte-reader regression\n')
ctx.TestFileReader=class {readAsArrayBuffer(file){Promise.resolve(Blob.prototype.arrayBuffer.call(file)).then(b=>{this.result=b;this.onload()},e=>{this.error=e;this.onerror()})}}
ctx.FileReader=ctx.TestFileReader
;(async()=>{
 assert(await run(`(async()=>{
 const file=new File([fakePdf],'fixture.pdf',{type:'application/pdf'})
 const bytes=await readPdfBytes90(file,{})
 if(bytes.length!==file.size)return false
 file.arrayBuffer=()=>Promise.reject(Error('simulação: acesso indisponível'))
 const fallback=await readPdfFresh90(file)
 return fallback.length===file.size
 })()`))
 await assert.rejects(run("readPdfFresh90(new File([],'vazio.pdf'))"),/0 bytes/)
 assert.throws(()=>run("checkPdfBytes90(new TextEncoder().encode('<html>erro</html>'))"),/PDF válido/)
 assert.throws(()=>run("checkPdfBytes90(new TextEncoder().encode('%PDF-1.4'),100)"),/incompleta/)
 assert(run("checkPdfBytes90(new TextEncoder().encode('\\n%PDF-1.4\\n')).length===10"))
 console.log('OK: PDF válido, fallback FileReader, vazio, formato inválido e tamanho incompleto')
})().catch(e=>{console.error(e);process.exitCode=1})

// Synthetic structured two-role notice. No user's PDF or data is committed.
ctx.sampleEdPages=[
 '1\nSECRETARIA DE TESTE\nEDITAL – Nº 1/2026\nCargo Nível de Escolaridade Requisitos Remuneração Inicial* Total de Vagas\nAnalista de Teste Nível Superior Diploma de graduação R$ 8.000,00 12\nTécnico de Teste Nível Médio Certificado de conclusão R$ 4.000,00 4\n*Fonte: referência fictícia',
 'O valor da taxa de inscrição será de R$ 100,00 (cem reais) para o cargo de Analista de Teste e R$ 50,00 (cinquenta reais) para o cargo de Técnico de Teste.\nAplicação das Provas Objetiva e Discursiva 12/05/2027',
 'ANEXO I – CONTEÚDO PROGRAMÁTICO\nANALISTA DE TESTE\nMÓDULO I – CONHECIMENTOS BÁSICOS\nLíngua Portuguesa : 1. Textos. 1.1. Interpretação. 2. Gramática.\nMÓDULO II – CONHECIMENTOS ESPECÍFICOS\nAdministração : 1. Planejamento. 1.1. Indicadores. 2. Processos.\nCONTEÚDO PROGRAMÁTICO - TÉCNICO DE TESTE\nMÓDULO I – CONHECIMENTOS BÁSICOS\nLíngua Portuguesa . 1. Textos. 2. Sintaxe.\nMÓDULO II – CONHECIMENTOS ESPECÍFICOS\nInformática . 1. Planilhas. 1.1. Fórmulas. 2. Redes.\nANEXO II – ATRIBUIÇÕES DOS CARGOS\nTexto não programático',
 'ANEXO IV – CRONOGRAMA PREVISTO\nEvento Data / Período\nPeríodo de inscrições 01/02/2027 a 10/02/2027\nSolicitação de isenção da taxa de inscrição 01/02/2027 a 03/02/2027\nPrazo final para pagamento da taxa de inscrição 11/02/2027\nAplicação das Provas Objetiva e Discursiva 12/05/2027'
]
assert(run(`(()=>{
 const j={role:'Analista de Teste'},r=choose179(sampleEdPages.join('\\n'),{role:j.role},j),topics=parse75(r),m=extract1710(sampleEdPages,j.role)
 return j.programInfo.disciplines===2&&topics.length===6&&!r.includes('TÉCNICO DE TESTE')&&!r.includes('ATRIBUIÇÕES')&&topics.some(x=>x.d==='Administração'&&x.num==='1.1'&&x.p.length===2&&x.section==='Conhecimentos específicos')&&m.values.salary==='8.000,00'&&m.values.vacancies==='12'&&m.values.fee==='100,00'&&m.values.registrationStart==='2027-02-01'&&m.values.registrationEnd==='2027-02-10'&&m.values.exemptionEnd==='2027-02-03'&&m.values.paymentDeadline==='2027-02-11'&&m.values.examDate==='2027-05-12'&&!m.values.workload
})()`))
assert(run(`(()=>{
 const j={role:'Técnico de Teste'},r=choose179(sampleEdPages.join('\\n'),{role:j.role},j),topics=parse75(r),m=extract1710(sampleEdPages,j.role)
 return j.programInfo.disciplines===2&&topics.some(x=>x.d==='Informática')&&!topics.some(x=>x.d==='Administração')&&m.values.salary==='4.000,00'&&m.values.vacancies==='4'&&m.values.fee==='50,00'
})()`))
assert.throws(()=>run("choose179(sampleEdPages.join('\\n'),{role:'Cargo inexistente'},{role:'Cargo inexistente'})"),/Cargo não localizado/)
console.log('OK: anexo por cargo, títulos, hierarquia, tabela de vagas e cronograma')

// Synthetic common curriculum with numbered roles and a separate schedule annex.
ctx.numberedNotice=[
 '1\nCARGO 1: ESPECIALISTA – FORMAÇÃO: DIREITO\nCARGO 2: ESPECIALISTA – FORMAÇÃO: QUALQUER FORMAÇÃO',
 '17.2.2 CONHECIMENTOS BÁSICOS PARA TODOS OS CARGOS\nLÍNGUA PORTUGUESA: 1 Textos. 1.1 Interpretação. 2 Gramática.\n17.2.3 CONHECIMENTOS ESPECÍFICOS\nCARGO 1: ESPECIALISTA – FORMAÇÃO: DIREITO\nDIREITO: 1 Contratos. 2 Recursos.\nCARGO 2: ESPECIALISTA – FORMAÇÃO: QUALQUER FORMAÇÃO\nGESTÃO PÚBLICA: 1 Planejamento. 1.1 Indicadores. 2 Governança.\nCARGO 3: ESPECIALISTA – FORMAÇÃO: TECNOLOGIA\nINFORMÁTICA: 1 Redes. 2 Sistemas.',
 'ANEXO I\nCRONOGRAMA PREVISTO\nAtividade Datas previstas\nPeríodo de solicitação de inscrições e de isenção da taxa de inscrição\n10/01/2027 a 20/01/2027\nConsulta à situação provisória da solicitação de isenção de taxa de inscrição\n23 a 25/1/2027\nPrazo para a interposição de recursos contra o resultado provisório da solicitação de isenção\n24 e 25/1/2027\nConsulta à situação final da solicitação de isenção de taxa de inscrição\n27/01/2027\nData final para o pagamento da taxa de inscrição\n30/01/2027\nAplicação das provas objetivas e discursiva\n01/03/2027\nPrazo para a interposição de recursos contra os gabaritos oficiais preliminares\n3 e 4/3/2027\nDivulgação dos gabaritos oficiais preliminares das provas objetivas\n04/03/2027\nDivulgação do resultado final nas provas objetivas\n15/03/2027\nANEXO II'
]
assert(run(`(()=>{
 const j={role:'Cargo 2'},raw=choose179(numberedNotice.join('\\n'),{role:j.role},j),rows=parse75(raw),r=extract1710(numberedNotice,j.programInfo.role)
 const v=r.values,cal=r.schedule
 return rows.length===6&&rows.filter(x=>x.section==='Conhecimentos básicos').length===3&&rows.filter(x=>x.d==='Gestão Pública').length===3&&!raw.includes('INFORMÁTICA')&&!raw.includes('DIREITO:')&&j.programInfo.role.includes('CARGO 2')&&v.registrationStart==='2027-01-10'&&v.registrationEnd==='2027-01-20'&&v.exemptionStart===v.registrationStart&&v.exemptionEnd===v.registrationEnd&&v.exemptionResult==='2027-01-27'&&v.paymentDeadline==='2027-01-30'&&v.examDate==='2027-03-01'&&v.appealStart==='2027-03-03'&&v.appealEnd==='2027-03-04'&&v.answerPrelim==='2027-03-04'&&!v.resultFinal&&cal.length===9&&cal[1].start==='2027-01-23'&&cal[2].end==='2027-01-25'&&summaryDates1712({schedule21:cal}).includes('Cronograma do edital · 9 eventos')&&editalLayout21.mapSchedule(cal,[15,16,73])[0].page===73
})()`))
assert.throws(()=>run("choose179(numberedNotice.join('\\n'),{role:'Especialista'},{role:'Especialista'})"),/número do cargo/)
assert.throws(()=>run("choose179(numberedNotice.join('\\n'),{role:'Cargo 9'},{role:'Cargo 9'})"),/número do cargo/)
assert(run(`(()=>{let j={role:'Qualquer formação'};return choose179(numberedNotice.join('\\n'),{},j).includes('GESTÃO PÚBLICA:')&&j.programInfo.role.startsWith('CARGO 2:')})()`))
console.log('OK: conhecimentos comuns, número do cargo, cronograma conjunto, datas abreviadas e recursos distintos')

// On-demand role switching: source contains a single set of PDF pages, never a saved program for every role.
ctx.CompressionStream=globalThis.CompressionStream
ctx.DecompressionStream=globalThis.DecompressionStream
ctx.Response=globalThis.Response
assert(run(`(()=>{
 const source=roleSwitch14.catalog(sampleEdPages,[1,2,3,4])
 if(source.roles.length!==2||source.entries||source.program||roleSwitch14.describe(source).pages)return false
 const role=source.roles.find(v=>v.includes('ANALISTA')),e=roleSwitch14.entry(source,role)
 return roleSwitch14.entryRows(e).length===6&&!e.program.includes('TÉCNICO DE TESTE')
})()`))
assert(run(`(()=>{
 const before=JSON.stringify(s),n=names.slice(),cs=colors.slice()
 try{
 const source=roleSwitch14.catalog(sampleEdPages,[1,2,3,4])
 const a=roleSwitch14.entry(source,source.roles[0]),b=roleSwitch14.entry(source,source.roles[1])
 const c={id:'role-test',name:'Teste de troca',role:a.role,steps:{0:true},linked:[]}
 s.contests.push(c)
 roleSwitch14.applyPrepared(c,roleSwitch14.prepare(c,a,source))
 const old=linked96(c),shared=old.find(t=>t.t==='Textos'),exclusive=old.find(t=>t.t==='Planejamento')
 if(!shared||!exclusive)return false
 shared.done=true;exclusive.done=true
 s.logs.push({id:'history-role-test',topicId:exclusive.id,day:'2026-12-28',n:3,a:2,m:30})
 s.plans.push({id:'scheduled-role-test',topicId:exclusive.id,day:'2099-01-01',done:false})
 const p=roleSwitch14.prepare(c,b,source)
 roleSwitch14.applyPrepared(c,p)
 if(c.id!=='role-test'||c.steps[0]!==true||c.role!==b.role||c.salary!=='4.000,00'||!c.roleSource14||c.roleSource14.pages||linked96(c).some(t=>t.t==='Planejamento')||!linked96(c).some(t=>t.id===shared.id&&t.done)||!s.topics.find(t=>t.id===exclusive.id)?.contestId.startsWith('role-history:')||!s.logs.some(l=>l.topicId===exclusive.id)||s.plans.some(l=>l.id==='scheduled-role-test')||!c.roleHistory14.at(-1).futurePlans.length)return false
 roleSwitch14.applyPrepared(c,roleSwitch14.prepare(c,a,source))
 return linked96(c).some(t=>t.id===exclusive.id&&t.done)&&!linked96(c).some(t=>t.t==='Planilhas')&&Backup21.validate(s)===s
 }finally{s=JSON.parse(before);names.splice(0,names.length,...n);colors.splice(0,colors.length,...cs);delete pdf75raw['role-test']}
})()`))
;(async()=>{
 const result=await run(`(async()=>{const source=roleSwitch14.catalog(numberedNotice,[1,2,3]);const record=await roleSwitch14.encode(source),restored=await roleSwitch14.decode(record);return restored.roles.length===3&&JSON.stringify(restored.pages)===JSON.stringify(source.pages)&&!roleSwitch14.describe(restored).pages})()`)
 assert(result)
 console.log('OK: fonte única compactada, troca de cargos, preservação de progresso, histórico e outros registros')
})().catch(e=>{console.error(e);process.exitCode=1})

// Different layout from the table and numbered-role fixtures: labeled information,
// long-form dates, single-role modules, unknown organizer and no announced results.
ctx.plainNotice=[
 'Órgão: Agência Fictícia de Testes\nSeleção pública para o cargo de Assistente de Pesquisa, com cadastro de reserva.\nBanca organizadora: Instituto de Seleção Exemplo\nRemuneração: R$ 5.200\nJornada semanal: 30 horas\nVagas: 15\nEscolaridade exigida: diploma de graduação em qualquer área\nTaxa de inscrição: R$ 80\nInscrições: 1 a 15 de fevereiro de 2027\nIsenção: 1 a 3 de fevereiro de 2027\nPrazo de pagamento: 16 de fevereiro de 2027\nProva objetiva: 25 de abril de 2027\nLocal da prova: Cidade Exemplo\nO resultado definitivo será divulgado oportunamente.',
 'ANEXO I – CONTEÚDO PROGRAMÁTICO\nCONHECIMENTOS GERAIS\nLÍNGUA PORTUGUESA: 1. Textos. 1.1. Interpretação. 2. Sintaxe.\nCONHECIMENTOS ESPECÍFICOS\nADMINISTRAÇÃO: 1. Planejamento. 2. Indicadores.\nANEXO II – ATRIBUIÇÕES\nNão é programa.'
]
assert(run(`(()=>{
 const role='Assistente de Pesquisa',j={role},m=extract1710(plainNotice,role),v=m.values,raw=choose179(plainNotice.join('\\n'),{},j),r=parse75(raw)
 return v.org==='Agência Fictícia de Testes'&&v.board==='Instituto de Seleção Exemplo'&&v.salary==='5.200,00'&&v.fee==='80,00'&&v.workload==='30 horas semanais'&&v.vacancies==='15'&&v.requirements.includes('diploma')&&v.registrationStart==='2027-02-01'&&v.registrationEnd==='2027-02-15'&&v.exemptionEnd==='2027-02-03'&&v.paymentDeadline==='2027-02-16'&&v.examDate==='2027-04-25'&&v.examPlace==='Cidade Exemplo'&&!v.resultFinal&&j.programInfo.disciplines===2&&r.length===5&&!raw.includes('ATRIBUIÇÕES')&&m.evidence.salary[0].page===1&&roleSwitch14.catalog(plainNotice,[1,2]).roles.length===1
})()`))
assert(run(`(()=>{
 const m=extract1710([plainNotice[0]+'\\nRemuneração: R$ 9.900'], 'Assistente de Pesquisa');
 return !m.values.salary&&m.issues.salary&&m.evidence.salary.length===2
})()`))
console.log('OK: nova banca, campos rotulados, datas por extenso, cargo único e conflitos de evidências')
