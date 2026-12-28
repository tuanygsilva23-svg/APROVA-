// V21.15: evidence-first extraction for unstructured public examination notices.
// The document is the only source. Contextual clauses, tables and schedules are
// processed separately. Candidate conflicts are left for review, never guessed.
(function(){
 const clean=v=>String(v||'').replace(/(?<=\p{L})[ \t]+(?=\p{M})/gu,'').replace(/(?<=\p{M})[ \t]+(?=\p{L})/gu,'').normalize('NFC').replace(/\u00ad/g,'').replace(/[\u00a0\u202f]/g,' ').replace(/([\p{L}])-\s*\n\s*(?=[\p{L}])/gu,'$1-');
 const flat=v=>clean(v).replace(/\s+/g,' ').trim();
 const fold=v=>flat(v).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
 const key=v=>fold(v).replace(/[^a-z0-9]+/g,' ').trim();
 const pageHeader=/^\s*[^\n]{2,160}\s*\|\s*(?:CONCURSO P[ÚU]BLICO|PROCESSO SELETIVO(?: SIMPLIFICADO)?)\s*$/im;
 const skipLine=l=>pageHeader.test(l)||/^\s*\d{1,3}\s*$/.test(l)||/^\s*Consulte a página de autenticação|^\s*Documento de \d+ página/i.test(l);
 const annex=/^\s*ANEXO\s+(?:[IVXLCDM]+|\d+)(?:\s*[–—-]\s*[^\n]+)?\s*$/im;
 const top=/^\s*\d{1,2}\s*[.\-–]\s+[A-ZÀ-Ý][A-ZÀ-Ý /(),–-]{3,}\s*$/u;
 const sub=/^\s*(\d{1,2}(?:\.\d{1,3}){1,5})\.?[ \t]+(?=\S)/;
 function records(pages){
  const out=[];let section='',current=null,body=true;
  function flush(){if(current?.lines.length){current.text=flat(current.lines.join('\n'));current.raw=current.lines.join('\n');delete current.lines;if(current.text)out.push(current)}current=null}
  for(let i=0;i<pages.length;i++){
   const lines=clean(pages[i]).split('\n');
   for(let line of lines){
    line=line.trim();if(!line||skipLine(line))continue;
    if(annex.test(line)){flush();body=false;section=line;continue}if(!body)continue;
    if(/^(?:D[AO]S? |SOBRE )(?:INSCRI[CÇ][ÕO]ES|ISEN[CÇ][ÃA]O|PROVAS?|REQUISITOS|VAGAS|REMUNERA[CÇ][ÃA]O)[A-ZÀ-Ý /()–-]*$/.test(line)){flush();section=line;continue}
    if(top.test(line)){flush();section=line.replace(/^\d+\s*[.\-–]\s*/,'');continue}
    const label=/^(?:[ÓO]rg[aã]o|Banca(?: organizadora)?|Remunera[cç][aã]o(?: inicial)?|Vagas|N[uú]mero de vagas|Jornada(?: de trabalho| semanal)?|Carga hor[aá]ria|Escolaridade(?: exigida)?|Requisitos?|Taxa(?: de inscri[cç][aã]o)?|Inscri[cç][õo]es|Isen[cç][aã]o(?: da taxa)?|Provas? objetivas?|Local da prova|Prazo de pagamento)\s*:/i.test(line);
    if(label){flush();current={page:i+1,toPage:i+1,section,num:'',lines:[line]};continue}
    const n=sub.exec(line);
    if(n){flush();current={page:i+1,toPage:i+1,section,num:n[1],lines:[line.slice(n[0].length)]}}
    else{if(!current)current={page:i+1,toPage:i+1,section,num:'',lines:[]};current.lines.push(line);current.toPage=i+1}
   }
  }
  flush();return out;
 }
 const months={janeiro:1,fevereiro:2,marco:3,abril:4,maio:5,junho:6,julho:7,agosto:8,setembro:9,outubro:10,novembro:11,dezembro:12};
 function iso(d,m,y){d=Number(d);m=Number(m);y=Number(y);if(!Number.isInteger(d)||!Number.isInteger(m)||!Number.isInteger(y)||y<1900||y>2100)return '';const str=y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0'),date=new Date(str+'T00:00:00Z');return Number.isFinite(+date)&&date.toISOString().slice(0,10)===str?str:''}
 function dates(text){
  const t=fold(text),out=[];
  const re=/\b(\d{1,2})\s*[/.-]\s*(\d{1,2})\s*[/.-]\s*(\d{4})\b|\b(\d{1,2})(?:º|o)?\s+de\s+(janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)\s+de\s+(\d{4})\b/g;
  for(const m of t.matchAll(re)){const v=m[1]?iso(m[1],m[2],m[3]):iso(m[4],months[m[5]],m[6]);if(v)out.push({value:v,index:m.index,end:m.index+m[0].length})}
  // Short endpoints with the same explicit month/year (e.g. 23 a 25 de março de 2027).
  for(const m of t.matchAll(/\b(\d{1,2})\s+(?:a|e|ate|–|-)\s+(\d{1,2})\s*(?:de\s+(janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)\s+de\s+|\/\s*(\d{1,2})\s*\/\s*)(\d{4})\b/g)){
   const v=iso(m[1],m[3]?months[m[3]]:m[4],m[5]);if(v)out.push({value:v,index:m.index,end:m.index+m[1].length})
  }
  return out.sort((a,b)=>a.index-b.index).filter((x,i,a)=>!i||x.index!==a[i-1].index||x.value!==a[i-1].value)
 }
 function money(v){
  let m=String(v).replace(/\s/g,'').match(/^(?:R\$)?(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{2}))?$/i);if(!m)return '';
  const n=Number(m[1].replace(/\./g,''));if(!Number.isSafeInteger(n)||n<0)return '';
  return n.toLocaleString('pt-BR')+','+(m[2]||'00')
 }
 const amounts=t=>[...t.matchAll(/R\s*\$\s*(\d{1,3}(?:\.\d{3})+(?:,\d{2})?|\d+(?:,\d{2})?)(?![\d,.]\d)/gi)].map(m=>({value:money(m[1]),index:m.index})).filter(m=>m.value);
 const orgFromHeader=pages=>{for(const l of clean(pages[0]).split('\n').slice(0,12)){const m=l.match(/^\s*(.{3,150}?)\s*\|\s*(?:CONCURSO P[ÚU]BLICO|PROCESSO SELETIVO)/i);if(m)return flat(m[1])}return ''};
 function roleNames(raw){
  const first=clean(raw).split(/\n\s*(?:\d{1,2}\s*[.\-–]\s+(?:DAS?|DOS?|DO)\s+|ANEXO\s+)/i)[0].slice(0,6500), text=flat(first);
  if(/\bcargos\s+(?:de|para|abaixo|previstos)|\b(?:para os cargos|para diversos cargos|para as carreiras)\b/i.test(text))return [];
  let names=[];
  for(const m of text.matchAll(/\b(?:para\s+o\s+cargo\s+de|cargo\s+de)\s+(.{3,125}?)(?=\s*[,;.]|\s+(?:mais cadastro|observado o|com cadastro|de acordo com|nos termos)|$)/gi)){
   const role=flat(m[1]);if(!/\b(?:e\s+(?:para\s+o\s+cargo|analista|tecnico|auditor|especialista)|ou\s+(?:analista|tecnico|auditor|especialista)|cargos)\b/i.test(fold(role))&&!names.some(x=>key(x)===key(role)))names.push(role)
  }
  return names;
 }
 function sameRole(selected,title){const a=key(selected),b=key(title);return !!(a&&b&&(a===b||b.startsWith(a+' ')||a.startsWith(b+' ')))}
 function singleProgram(raw,selected){
  const text=clean(raw).split('\n').filter(l=>!skipLine(l)).join('\n');
  const roles=roleNames(text);if(roles.length!==1)return null;
  const hs=[...text.matchAll(/^\s*ANEXO\s+(?:[IVXLCDM]+|\d+)\s*(?:[–—-]\s*|\n\s*)CONTE[ÚU]DO\s+PROGRAM[ÁA]TICO[^\n]*$/gim)];
  if(hs.length!==1)return null;
  const h=hs[0],tail=text.slice(h.index+h[0].length),end=tail.search(annex),body=end>=0?tail.slice(0,end):tail;
  const sections=[...body.matchAll(moduleRe())];if(!sections.length||sections.filter(m=>/^(?:b[aá]sicos|gerais)$/i.test(m[1])).length>1||/^\s*CARGO\s+\d+\s*:/im.test(body)||/^\s*CONTE[ÚU]DO PROGRAM[ÁA]TICO\s*[–—-]/im.test(body))return null;
  if(!sameRole(selected,roles[0]))return {error:'O cargo identificado na abertura do edital é '+roles[0]+'. Confira o cargo informado.'};
  return {role:roles[0],program:'CONTEÚDO PROGRAMÁTICO — '+roles[0]+'\nFORMATO: MÓDULOS DO CARGO ÚNICO\n'+body.slice(sections[0].index).trim()};
 }
 function moduleRe(){return /^[ \t]*(?:M[ÓO]DULO[ \t]+[IVXLCDM\d]+[ \t]*[-–—:]?[ \t]*)?CONHECIMENTOS[ \t]+(B[ÁA]SICOS|GERAIS|ESPEC[ÍI]FICOS|ESPECIALIZADOS|COMPLEMENTARES)[ \t]*$/gim}
 function titleCase(v){
  const lower=new Set(['de','da','do','das','dos','e','em','no','na','nos','nas','para','com','por']);
  return flat(v).split(' ').map((w,i)=>{if(/^(?:TI|IA|LGPD|LAI|AFO|RLM|CF|CTN|SUS|DF|ISO|IEC|SGBD)$/i.test(w))return w.toUpperCase();const q=w.toLocaleLowerCase('pt-BR');return i&&lower.has(q)?q:q.charAt(0).toLocaleUpperCase('pt-BR')+q.slice(1)}).join(' ')
 }
 function numbered(body){
  const part=flat(body),seq=[];let prev=null;
  for(const a of part.matchAll(/(?:^|\s)(\d{1,2}(?:\.\d{1,2}){0,6})(?:\.)?\s+(?=[\p{L}(])/gu)){
   const nums=a[1].split('.').map(Number);if(nums.some(n=>n<1))continue;
   const before=part.slice(Math.max(0,a.index-38),a.index);
   if(/(?:\bart(?:igo)?\.?|\blei(?:\s+n[º°o.]?)?|\bdecreto(?:\s+n[º°o.]?)?|\bn[º°])\s*$/i.test(before))continue;
   const valid=!prev?nums.length===1&&nums[0]===1:(nums.length===prev.length+1&&nums.at(-1)===1&&prev.every((x,k)=>x===nums[k]))||(nums.length<=prev.length&&nums.slice(0,-1).every((x,k)=>x===prev[k])&&nums.at(-1)===prev[nums.length-1]+1);
   if(valid){seq.push(a);prev=nums}
  }
  const out=[],stack=[];
  for(let i=0;i<seq.length;i++){const a=seq[i],num=a[1],level=num.split('.').length,txt=part.slice(a.index+a[0].length,seq[i+1]?.index??part.length).trim().replace(/\.$/,'');if(!txt)continue;stack.length=level-1;stack[level-1]=txt;out.push({num,p:stack.slice()})}
  return out
 }
 function parseSingle(raw){
  if(!/^CONTEÚDO PROGRAMÁTICO\s*[–—-][^\n]+\nFORMATO: MÓDULOS DO CARGO ÚNICO\n/i.test(raw))return null;
  const sections=[...raw.matchAll(moduleRe())],out=[];
  for(let i=0;i<sections.length;i++){
   const m=sections[i],section='Conhecimentos '+m[1].toLocaleLowerCase('pt-BR'),body=raw.slice(m.index+m[0].length,sections[i+1]?.index??raw.length);
   // A standalone all-uppercase heading followed by title-case subheadings is a parent discipline.
   const heading=/^[ \t]*([\p{L}][\p{L}\d ,/()&\-–—.]{1,140}?)[ \t]*:[ \t]*(?=1\.?[ \t\n])|^[ \t]*([A-ZÀ-Ý][A-ZÀ-Ý0-9 ,/()&\-–—]{3,140})[ \t]*$/gmu;
   const heads=[...body.matchAll(heading)];let group='';
   for(let j=0;j<heads.length;j++){
    const h=heads[j];if(h[2]){group=titleCase(h[2]);continue}
    const label=titleCase(h[1]),plain=flat(h[1]),isUpper=plain===plain.toLocaleUpperCase('pt-BR');
    if(isUpper)group='';
    const d=group||label,prefix=group?[label]:[];
    for(const r of numbered(body.slice(h.index+h[0].length,heads[j+1]?.index??body.length)))out.push({d,p:[...prefix,...r.p],num:r.num,section,originalDisc:d,raw:d+': '+r.num+' '+[...prefix,...r.p].join(' › ')})
   }
  }
  return out
 }
 function metadata(pages,role,prior){
  const rs=records(pages), candidates=new Map(),result={values:{...prior.values},sources:{...prior.sources},schedule:prior.schedule||[],evidence:{},issues:{}},roleKey=key(role);
  function add(k,v,r,score,kind='Trecho do edital'){
   v=String(v||'').trim();if(!v)return;
   if(!candidates.has(k))candidates.set(k,[]);
   const clause=r.num?'Item '+r.num+' · ':'',plain=flat(r.text||'');let at=plain.indexOf(v);if(at<0&&v.match(/\d+/))at=plain.indexOf(v.match(/\d+/)[0]);const excerpt=plain.length>450&&at>250?'… '+plain.slice(Math.max(0,at-155),at+280):plain.slice(0,450);
   candidates.get(k).push({value:v,page:r.page,toPage:r.toPage||r.page,score,kind,excerpt:clause+excerpt})
  }
  const header=orgFromHeader(pages);if(header)add('org',header,{page:1,text:clean(pages[0]).split('\n').find(l=>pageHeader.test(l))},120,'Cabeçalho');
  // Board names from the actual contest URL or explicit organizer, not from any arbitrary institution mentioned.
  const boards=[[/\bfgv\.br\b/i,'Fundação Getulio Vargas'],[/\bcebraspe\.org\.br\b/i,'Cebraspe'],[/\b(?:concursosfcc|fcc)\.(?:com\.br|org\.br)\b/i,'Fundação Carlos Chagas'],[/\bquadrix\.org\.br\b/i,'Instituto Quadrix'],[/\binstitutoavalia\.org\.br\b/i,'Instituto Avalia'],[/\bvunesp\.com\.br\b/i,'Vunesp'],[/\bcesgranrio\.org\.br\b/i,'Fundação Cesgranrio'],[/\binstitutoaocp\.org\.br\b/i,'Instituto AOCP'],[/\bibfc\.org\.br\b/i,'IBFC'],[/\bidecan\.org\.br\b/i,'IDECAN'],[/\biades\.com\.br\b/i,'IADES']];
  const single=roleNames(pages.slice(0,2).join('\n'));const one=single.length===1&&sameRole(role,single[0]);
  const allText=pages.join('\n'),knownRoles=editalLayout21.roleProgram(allText,'')?.roles||editalPlus21.findRoleProgram(allText,'')?.roles||[],multi=knownRoles.length>1;
  const roleFields=new Set(['salary','fee','vacancies','requirements','workload']);
  const roleContext=r=>{
   const t=key(r.text);if(one)return true;
   if(multi){const named=knownRoles.filter(x=>{const k=key(x);return t.includes(k)||(/^cargo \d+/.test(k)&&t.includes(k.split(' ').slice(0,2).join(' ')))});return named.length===1&&sameRole(role,named[0])}
   return !!(roleKey&&(t.includes(roleKey)||/\b(?:todos os cargos|qualquer cargo|taxa unica|todos os candidatos)\b/.test(t)))
  };
  const dateKeys=['registrationStart','registrationEnd','exemptionStart','exemptionEnd','exemptionResult','paymentDeadline','examDate','answerPrelim','answerFinal','appealStart','appealEnd','resultPrelim','resultFinal','homologation'];
  function uniqueDates(ds){return [...new Map(ds.map(d=>[d.value,d])).values()]}
  function pair(a,b,ds,r,score){const d=uniqueDates(ds);if(d.length===2&&d[0].value<=d[1].value){add(a,d[0].value,r,score);add(b,d[1].value,r,score)}}
  function singleDate(k,ds,r,score){const d=uniqueDates(ds);if(d.length===1)add(k,d[0].value,r,score)}
  for(const r of rs){
   const t=r.text,n=fold(t),sec=fold(r.section),ds=dates(t),am=amounts(t),initial=r.page<=4;
   const urlRe=/https?:\/\/[\w.-]+(?::\d+)?(?:\/[\w~%+@!$&'()*=;:,-]+(?:\.[\w~%+@!$&'()*=;:,-]+)?)*\/?(?:\?[^\s<>]+)?/gi;
   const urls=[...t.matchAll(urlRe)].map(m=>m[0].replace(/[.,;:!?]+$/,''));
   if(urls.length&&(/endere[cç]o eletr[oô]nico|divulgad[oa]s? na internet|site|portal|p[aá]gina|inscri[cç][aã]o/i.test(t))){
    for(const u of urls){
     let parsed;try{parsed=new URL(u)}catch(e){continue}
     if(!/\/(?:concursos?|selec(?:ao|oes)|processos?|certames?)(?:\/|$)/i.test(parsed.pathname)&&!boards.some(([re])=>re.test(parsed.hostname)))continue;
     const explicitly=/editais? e demais documentos|divulgad[oa]s? na internet|endere[cç]o eletr[oô]nico oficial|p[aá]gina oficial/i.test(t),baseScore=explicitly?118:initial?99:85;
     add('officialUrl',u,r,baseScore,'Link no edital');
     if(/efetuar (?:sua |a )?inscri[cç][aã]o|acessar[^.]{0,80}(?:para|de) inscri[cç][aã]o|inscri[cç][oõ]es.{0,80}(?:endere[cç]o|site)/i.test(t))add('registrationUrl',u,r,98,'Link de inscrição');
     for(const [re,name] of boards)if(re.test(parsed.hostname))add('board',name,r,baseScore,'Domínio da banca no edital')
    }
   }
   const boardName=t.match(/\b(?:executad[oa]|organizad[oa]|realizad[oa]|coordenad[oa])\s+(?:pel[ao]|por)\s+(?:(?:a|o)\s+)?((?:Funda[cç][aã]o|Instituto|Centro|Comiss[aã]o|Universidade)\s+[^.;,:()\n]{4,95}?)(?=\s*[,.;(]|$)/i);
   if(boardName&&initial){
    const name=flat(boardName[1]),alias=t.slice(boardName.index+boardName[0].length).match(/^\s*\(([^()]{2,35})\)/)?.[1],known=boards.map(b=>b[1]).find(v=>key(v)===key(name)||alias&&key(v)===key(alias)||key(name)==='centro brasileiro de pesquisa em avaliacao e selecao e de promocao de eventos'&&v==='Cebraspe');
    add('board',known||name,r,126);
   }
   const boardLabel=r.raw.split('\n')[0].match(/^Banca(?: organizadora)?\s*:\s*([^.;]{3,120})/i);if(boardLabel&&initial)add('board',flat(boardLabel[1]),r,125);
   const orgLabel=r.raw.split('\n')[0].match(/^[ÓO]rg[aã]o\s*:\s*([^.;]{3,150})/i);if(orgLabel&&initial)add('org',flat(orgLabel[1]),r,125);
   if(roleContext(r)&&am.length===1){
    if(/\b(?:remuneracao(?: inicial| mensal| do cargo)?|vencimento(?: basico| inicial)?|salario(?: base| inicial)?)\b/.test(n)&&!/(?:renda familiar|salario minimo|remuneracao\s+mensal\s+dos\s+familiares|isen[cç][aã]o)/i.test(n))add('salary',am[0].value,r,113)
    if(/\b(?:valor\s+(?:da|de)\s+taxa\s+(?:de|da)\s+inscricao|taxa\s+(?:de|da)\s+inscricao\s*(?:e\b|sera\b|:)|taxa\s+de\s+inscricao\s+para\b)/.test(n)&&!/\b(?:isencao|devolucao|reembolso|restituicao)\b/.test(n))add('fee',am[0].value,r,113)
   }
   if(roleContext(r)&&/\b(?:jornada(?: de trabalho)?|carga horaria|regime de trabalho)\b/.test(n)){
    const m=n.match(/(?:jornada(?: de trabalho)?|carga horaria|regime de trabalho)[^.;]{0,100}?(\d{1,2})\s*(?:\([^)]*\)\s*)?(?:horas?|h)\s*(?:\(?\s*(semanais|por semana|diarias|por dia)\s*\)?)\b/);
    if(m&&Number(m[1])>0&&Number(m[1])<=80)add('workload',m[1]+' horas '+(/semana/.test(m[2])?'semanais':'diárias'),r,119);
    else{const w=n.match(/(?:jornada|carga horaria)\s+semanal\s*:\s*(\d{1,2})\s*(?:horas?|h)\b/);if(w&&Number(w[1])>0&&Number(w[1])<=80)add('workload',w[1]+' horas semanais',r,119)}
   }
   if(roleContext(r)&&initial){
    let v=n.match(/\b(?:provimento|preenchimento|oferta)\s+(?:de|das?)\s+(\d{1,6})\s*(?:\([^)]*\)\s*)?vagas\b/);
    if(!v)v=n.match(/^(?:numero de )?vagas\s*:\s*(\d{1,6})\b/);
    if(!v)v=n.match(/\b(?:oferece|ofertadas|disponibilizadas)\s+(\d{1,6})\s*(?:\([^)]*\)\s*)?vagas\b/);
    if(v&&Number(v[1])>0&&!/\b(?:limite de aprovados|corrigid[ao]s? as provas|percentual)\b/.test(n))add('vacancies',v[1]+(/\b(?:mais|alem de|e)\s+(?:o\s+)?cadastro\s+de\s+reserva\b/.test(n)?' + cadastro de reserva':''),r,/\b(?:mais|alem de|e)\s+(?:o\s+)?cadastro\s+de\s+reserva\b/.test(n)?124:110);
    const req=t.match(/(?:requisitos?\s+(?:para\s+(?:ingresso|exerc[ií]cio|provimento)(?:\s+no cargo)?|de escolaridade)\s*(?:[ée]\s+|s[aã]o\s+|:\s*)|(?:escolaridade|forma[cç][aã]o)\s*(?:exigida|m[ií]nima)?\s*:\s*)([^;]{12,550})/i);
    if(req&&/\b(?:certificado|diploma|curso|ensino|gradua[cç][aã]o|n[ií]vel|forma[cç][aã]o)\b/i.test(req[1]))add('requirements',flat(req[1]).replace(/\.$/,''),r,120);
   }
   if(/\b(?:prova objetiva|provas objetivas|prova discursiva|provas objetivas e discursivas)\b/.test(n)&&/\b(?:ser[aã]o? realizadas?|ser[aá] realizada|aplicacao|realizacao)\b/i.test(n)&&!/\b(?:locais?\s+(?:para|de)\s+(?:a\s+)?realizacao|local(?:is)?\s+de\s+prova.*divulg|procedimento.{0,30}autodeclaracao)\b/.test(n)){
    if(/\b(?:data (?:provavel|prevista)|no dia|em \d{1,2} de|\d{1,2}\/\d{1,2}\/\d{4})\b/.test(n))singleDate('examDate',ds,r,116)
    if(/\b(?:todas as capitais (?:do pais|brasileiras))\b/.test(n))add('examPlace','Todas as capitais do país',r,117);
    else{const pl=t.match(/ser[aã]o?\s+realizadas?\s+em\s+([^.;,]{3,85})(?=\s*[,.;]|$)/i);if(pl&&!/^(?:data|hor[aá]rio|turno|duas etapas|dias)/i.test(pl[1]))add('examPlace',flat(pl[1]),r,97)}
    const hr=n.match(/\bdas?\s+(\d{1,2})\s*h(?:\s*(\d{2}))?\s*(?:as|ate|a)\s*(\d{1,2})\s*h(?:\s*(\d{2}))?\b/);
    if(hr&&Number(hr[1])<=23&&Number(hr[3])<=23)add('examTime',hr[1]+'h'+(hr[2]||'')+' às '+hr[3]+'h'+(hr[4]||''),r,116)
   }
   const place=r.raw.split('\n')[0].match(/^Local da prova\s*:\s*([^.;]{3,120})/i);if(place)add('examPlace',flat(place[1]),r,120);
   if(/^inscricoes\s*:/.test(n))pair('registrationStart','registrationEnd',ds,r,122);
   if(/^isencao(?: da taxa)?\s*:/.test(n))pair('exemptionStart','exemptionEnd',ds,r,122);
   if(/^prazo de pagamento\s*:/.test(n))singleDate('paymentDeadline',ds,r,122);
   if(/^provas? objetivas?\s*:/.test(n))singleDate('examDate',ds,r,122);
   if(!ds.length)continue;
   // Dates are anchored to a particular event in a numbered clause. Legal references and other stages are excluded.
   const exemption=/\bisencao\b/.test(n),special=/\b(?:deficiencia|autodeclaracao|atendimento especial|condicoes especiais|candidatos negros|indigenas|quilombolas|foto|documentos complementares|nome social)\b/.test(n);
   const range=/\b(?:periodo|entre|a partir|estarao abertas|inicio|ate)\b/.test(n);
   if(exemption&&/\b(?:solicitad[ao]s?|solicitacao|requerimento|pedido)\b/.test(n)&&range&&!/\b(?:indeferid[ao]|deferid[ao]|resultado|recurso|divulgacao|pagamento|lei n)\b/.test(n))pair('exemptionStart','exemptionEnd',ds,r,119);
   if(!exemption&&!special&&/\binscri(?:cao|coes)\b/.test(n)&&range&&/\b(?:estarao abertas|estara aberta|periodo (?:de|das|para)|realizad[ao]s?|efetuad[ao]s?|efetuar sua inscricao|formulario de requerimento de inscricao)\b/.test(n)){
    if(!/\b(?:pagamento|taxa|recurso|divulgacao|resultado|imprimir|reimprimir)\b/.test(n))pair('registrationStart','registrationEnd',ds,r,117);
   }
   if(!exemption&&/(?:pagamento\s+(?:da|de|do)\s+(?:taxa|gru|boleto)|pag(?:ar|amento)\s+(?:a\s+)?gru|pagamento\s+da\s+inscricao)/.test(n)&&/\b(?:ate|prazo final|data limite|ap[oó]s o dia|nao seja efetuado ate)\b/.test(n)&&!special)singleDate('paymentDeadline',ds,r,115);
   if(exemption&&/\b(?:resultado (?:final|definitivo)|pedidos de isencao deferidos.{0,35}apos recurso)\b/.test(n)&&/\b(?:divulg|public)/.test(n)&&!special)singleDate('exemptionResult',ds,r,112);
   if(!exemption&&!special&&/\b(?:divulgacao|publicacao|ser[aá]o? divulgad[oa]s?)\b/i.test(n)){
    if(/\bgabaritos?\s+(?:oficiais?\s+)?preliminares?\b/.test(n))singleDate('answerPrelim',ds,r,110)
    if(/\bgabaritos?\s+(?:oficiais?\s+)?definitivos?\b/.test(n))singleDate('answerFinal',ds,r,110)
    if(/\bresultado\s+(?:preliminar|provisorio)\s+(?:do|no)\s+concurso\b/.test(n))singleDate('resultPrelim',ds,r,110)
    if(/\bresultado\s+(?:final|definitivo)\s+(?:do|no)\s+concurso\b/.test(n))singleDate('resultFinal',ds,r,110)
    if(/\bhomologacao\s+(?:do\s+resultado\s+final|do\s+concurso)\b/.test(n)&&!/\b(?:contado|prazo de validade|apos)\b/.test(n))singleDate('homologation',ds,r,110)
   }
   if(!exemption&&!special&&/\b(?:interposicao de recursos?|recursos? contra)\b/.test(n)&&/\b(?:gabaritos?|questoes)\b/.test(n)&&range)pair('appealStart','appealEnd',ds,r,112);
  }
  // Preserve exact schedule rows from the dedicated table reader: they outrank narrative estimates.
  const schedule=prior.schedule||[];
  for(const k of dateKeys){
   const priorVal=prior.values[k],p=prior.sources[k];
   const labels={
    registrationStart:/^(?:periodo|inscricoes).*inscri|^inscricoes/,registrationEnd:/^(?:periodo|inscricoes).*inscri|^inscricoes/,exemptionStart:/^(?:periodo|solicitacao|prazo).*isencao/,exemptionEnd:/^(?:periodo|solicitacao|prazo).*isencao/,exemptionResult:/^(?:consulta|resultado|divulgacao).*?(?:final|definitiv).*isencao/,paymentDeadline:/pagamento.*inscri|prazo.*pagamento/,examDate:/aplicacao.*provas? objetiva/,answerPrelim:/gabaritos?.*preliminar/,answerFinal:/gabaritos?.*definitiv/,appealStart:/recursos?.*(?:gabaritos?|questoes)/,appealEnd:/recursos?.*(?:gabaritos?|questoes)/,resultPrelim:/resultado.*(?:preliminar|provisorio).*concurso/,resultFinal:/resultado.*(?:final|definitivo).*concurso/,homologation:/homologacao/};
   const scheduleRow=schedule.find(row=>(row.start===priorVal||row.end===priorVal)&&row.page===p&&labels[k]?.test(fold(row.label)));
   if(scheduleRow&&priorVal)add(k,priorVal,{page:scheduleRow.page,toPage:scheduleRow.toPage,text:scheduleRow.label+' · '+scheduleRow.start+(scheduleRow.end===scheduleRow.start?'':' a '+scheduleRow.end)},140,'Cronograma do edital');
   else if(priorVal&&p&&schedule.some(row=>row.page===p&&(row.start===priorVal||row.end===priorVal)))add(k,priorVal,{page:p,text:flat(pages[p-1])},130,'Cronograma do edital');
  }
  // Cross-check older, format-specific table extraction rather than letting an unsupported guess override a nearby clause.
  for(const [k,v] of Object.entries(prior.values)){
   if(!v||!prior.sources[k])continue;
   const pg=prior.sources[k],page=flat(pages[pg-1]||''),n=fold(page),existing=candidates.get(k)||[];
   if(existing.some(x=>x.value===v))continue;
   if(dateKeys.includes(k)){
    const valid=dates(page).some(x=>x.value===v);
    if(valid&&!existing.length){result.issues[k]='Data localizada, mas a etapa não pôde ser confirmada com segurança.';delete result.values[k];delete result.sources[k]}
    else if(!valid){delete result.values[k];delete result.sources[k]}
    continue
   }
   if(k==='workload'&&!/^\s*\d{1,2}\s*(?:h|horas?)\s*(?:semanais|di[aá]rias|por semana|por dia)\s*$/i.test(v)){delete result.values[k];delete result.sources[k];continue}
   if(k==='requirements'&&(/^(?:a\)\s*)?ser aprovado/i.test(v)||v.length>700)){delete result.values[k];delete result.sources[k];result.issues[k]='Requisitos gerais de investidura não substituem a escolaridade exigida.';continue}
   if(k==='officialUrl'&&!/^https?:\/\/[^\s]+$/.test(v)){delete result.values[k];delete result.sources[k];continue}
   // Explicit table and legacy field values must be backed by their source page. Keep specialized multi-role table support.
   let verified=false;
   if(k==='salary'||k==='fee')verified=amounts(page).some(a=>a.value===money(v));
   else if(k==='requirements')verified=key(page).includes(key(v))&&/\b(?:diploma|certificado|curso|ensino|graduacao|nivel)\b/.test(fold(v));
   else if(k==='workload')verified=/\b(?:jornada|carga horaria)\b/.test(n)&&n.includes(String(v).match(/\d+/)?.[0]||'__');
   else if(k==='vacancies')verified=/\bvagas\b/.test(n)&&n.includes(String(v).match(/\d+/)?.[0]||'__');
   else if(k==='officialUrl'||k==='registrationUrl')verified=page.includes(v);
   else if(k==='org'||k==='board'||k==='examPlace')verified=key(page).includes(key(v));
   else verified=page.includes(v);
   if(verified){const score=multi&&roleFields.has(k)?135:existing.length?89:98;add(k,v,{page:pg,text:page},score,'Extração de campo/tabela')}
   else if(!existing.length){delete result.values[k];delete result.sources[k]}
  }
  // Select consistent evidence with a margin; a conflicting pair of equivalent strength is not saved.
  for(const [k,list] of candidates){
   if(k==='examPlace')for(const item of list)if(/^todas as capitais (?:do pa\s*i\s*s|brasileiras)$/.test(key(item.value)))item.value='Todas as capitais do país';
   const sorted=list.sort((a,b)=>b.score-a.score),best=sorted[0],other=sorted.find(x=>key(x.value)!==key(best.value));
   if(other&&best.score-other.score<8){delete result.values[k];delete result.sources[k];result.issues[k]='Foram encontradas sugestões divergentes. Confira as páginas '+best.page+' e '+other.page+'.';result.evidence[k]=[best,other];continue}
   result.values[k]=best.value;result.sources[k]=best.page;result.evidence[k]=[best];
   delete result.issues[k]
  }
  if(!result.schedule.length){
   const names=[['registrationStart','registrationEnd','Inscrições'],['exemptionStart','exemptionEnd','Solicitação de isenção'],['exemptionResult',null,'Resultado da isenção'],['paymentDeadline',null,'Prazo de pagamento'],['examDate',null,'Aplicação das provas'],['answerPrelim',null,'Gabarito preliminar'],['appealStart','appealEnd','Recursos contra questões/gabarito'],['answerFinal',null,'Gabarito definitivo'],['resultPrelim',null,'Resultado preliminar do concurso'],['resultFinal',null,'Resultado definitivo do concurso'],['homologation',null,'Homologação']];
   result.schedule=names.flatMap(([a,b,label])=>{const start=result.values[a],end=b?result.values[b]:start,pg=result.sources[a];return start&&end&&pg?[{label,start,end,page:pg,fromPage:pg,toPage:result.sources[b]||pg}]:[]}).sort((a,b)=>a.start.localeCompare(b.start));
  }
  return result
 }
 function evidenceHtml(evidence,issues,fields,numbers=[]){
  const labels=new Map(fields.map(([k,l])=>[k,l])),parts=[];
  for(const [k,arr] of Object.entries(evidence||{})){
   if(!labels.has(k))continue;
   for(const item of arr)parts.push('<div><b>'+esc(labels.get(k))+' · pág. '+esc(String(numbers[item.page-1]||item.page))+'</b><small>'+esc(item.kind||'Fonte')+'</small><p>'+esc(item.excerpt)+'</p></div>');
  }
  const missing=Object.entries(issues||{}).filter(([k])=>labels.has(k)).map(([k,m])=>'<li>'+esc(labels.get(k))+': '+esc(m)+'</li>');
  if(!parts.length&&!missing.length)return '';
  return '<details class="edEvidence15"><summary>Conferir fontes da leitura · '+parts.length+' trechos</summary>'+(missing.length?'<ul class="edWarn15">'+missing.join('')+'</ul>':'')+'<div>'+parts.join('')+'</div></details>'
 }
 const oldExtract=extract1710;extract1710=function(pages,role){return metadata(pages,role,oldExtract(pages,role))};
 const oldChoose=choose179;choose179=function(raw,c,j){const chosen=oldChoose(raw,c,j);if(chosen===null||j.programInfo)return chosen;const found=singleProgram(raw,j.role||c.role||'');if(!found)return chosen;if(found.error)throw Error(found.error);const rows=parseSingle(found.program);if(!rows?.length)throw Error('O anexo foi localizado, mas a estrutura das disciplinas exige conferência.');j.manual=false;j.programInfo={role:found.role,disciplines:new Set(rows.map(r=>r.d)).size,disciplineNames:[...new Set(rows.map(r=>r.d))],items:rows.length};return found.program};
 const oldParse=flow21.current('parse75');flow21.use('parse75','edital-core-21-15',function(raw){const r=parseSingle(String(raw||''));return r===null?oldParse(raw):r});
 window.editalCore15={records,dates,metadata,roleNames,singleProgram,parseSingle,evidenceHtml};
})();
