// Leitura estruturada de editais com anexo de conteúdo programático por cargo.
// Conservadora: não supõe datas, valores, cargo nem equivalência entre disciplinas.
(function(){
 const fold=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const joined=v=>String(v||'').normalize('NFC').replace(/([\p{L}])-\s*\n\s*(?=[\p{L}])/gu,'$1-').replace(/[\u00a0\u202f]/g,' ');
 const flat=v=>joined(v).replace(/\s+/g,' ').trim();
 const matchesRole=(a,b)=>{
  a=fold(a);b=fold(b);
  return !!(a&&b&&(a===b||(a.split(' ').length>=2&&b.startsWith(a+' '))||(b.split(' ').length>=2&&a.startsWith(b+' '))));
 };
 function clearPageFurniture(raw){
  return joined(raw)
   .replace(/(?:^|\n)[ \t]*\d{1,3}[ \t]*\n(?:[A-ZÀ-Ý0-9 .\-–—/]+[ \t]*\n){1,4}EDITAL[ \t]*[–—-]?[ \t]*N[º°o.]?[ \t]*\d+\/\d{4}[^\n]*\n/gu,'\n')
   .replace(/(?:^|\n)[ \t]*Consulte a página de autenticação no final deste documento\.[^\n]*\n[^\n]*\nDocumento de \d+ página\(s\) assinado digitalmente[^\n]*(?=\n|$)/gi,'\n')
   .replace(/(?:^|\n)[ \t]*\d{1,3}[ \t]*(?=\n|$)/g,'\n');
 }
 const moduleHeading=/^[ \t]*M[ÓO]DULO[ \t]+[IVX]+[ \t]*[–—-][ \t]*CONHECIMENTOS[ \t]+(B[ÁA]SICOS|GERAIS|ESPEC[ÍI]FICOS|ESPECIALIZADOS|COMPLEMENTARES)[ \t]*$/gim;
 const roleHeading=/^[ \t]*(?:ANEXO[ \t]+[IVX]+[ \t]*[–—-][ \t]*)?CONTE[ÚU]DO[ \t]+PROGRAM[ÁA]TICO(?:[ \t]*[–—-][ \t]*([^\n]+))?[ \t]*$/im;
 const annexHeading=/^[ \t]*ANEXO[ \t]+([IVX]+)[ \t]*[–—-][ \t]*([^\n]+)/gim;
 function findRoleProgram(raw,role){
  let text=clearPageFurniture(raw);
  let annex=[...text.matchAll(annexHeading)],start=annex.find(a=>/^conteudo programatico\b/.test(fold(a[2])));
  if(!start)return null; // Existing formats continue through their original parsers.
  const end=annex.find(a=>a.index>start.index&&fold(a[1])!==fold(start[1]));
  const body=text.slice(start.index,end?.index??text.length);
  const heads=[];
  // Every first module is preceded by a role heading; require one unambiguous selection.
  for(const m of body.matchAll(moduleHeading)){
   if(!/M[ÓO]DULO[ \t]+I[ \t]+[–—-]/i.test(m[0]))continue;
   const before=body.slice(0,m.index).replace(/\s+$/,'');
   const line=before.slice(before.lastIndexOf('\n')+1).trim();
   if(!line||line.length>110||/^M[ÓO]DULO|^CONHECIMENTOS/i.test(line))continue;
   const h=roleHeading.exec(line);
   const title=h?(h[1]||''):line;
   if(!title||!/[A-Za-zÀ-ÿ]/.test(title)||/[.!?;:]$/.test(title))continue;
   heads.push({title:title.trim(),start:before.lastIndexOf('\n')+1,module:m.index});
  }
  if(!heads.length)return null;
  let matched=heads.filter(h=>matchesRole(role,h.title));
  if(!matched.length&&/^(analista|auditor|tecnico|especialista|assistente)$/.test(fold(role)))matched=heads.filter(h=>fold(h.title).split(' ')[0]===fold(role));
  if(matched.length!==1)return {ambiguous:true,roles:heads.map(h=>h.title)};
  const h=matched[0],next=heads[heads.indexOf(h)+1];
  const program=body.slice(h.module,next?.start??body.length).trim();
  // Retain module and discipline titles exactly as printed, plus a readable selected-role header.
  return {role:h.title,roles:heads.map(h=>h.title),program:'CONTEÚDO PROGRAMÁTICO — '+h.title+'\n'+program};
 }
 function parseEdProgram(raw){
  let text=String(raw||'');
  // Marker is readable, not a serialized internal format. Partial/manual text uses previous import logic.
  if(!/^CONTEÚDO PROGRAMÁTICO\s*[–—-]\s*[^\n]+\n/i.test(text))return null;
  const modules=[...text.matchAll(moduleHeading)];
  if(!modules.length)return null;
  const rows=[];
  for(let mi=0;mi<modules.length;mi++){
   const m=modules[mi],section='Conhecimentos '+m[1].toLocaleLowerCase('pt-BR');
   const body=text.slice(m.index+m[0].length,modules[mi+1]?.index??text.length);
   const heads=[...body.matchAll(/^[ \t]*([\p{L}][^\n:]{1,100}?)(?:[ \t]*:[ \t]*|[ \t]+\.[ \t]*)(?=1\.[ \t])/gmu)];
   for(let hi=0;hi<heads.length;hi++){
    let h=heads[hi],d=flat(h[1]),part=flat(body.slice(h.index+h[0].length,heads[hi+1]?.index??body.length));
    const found=[...part.matchAll(/(?:^|\s)(\d{1,2}(?:\.\d{1,2}){0,6})\.[ \t]+(?=\S)/g)];
    const seq=[];
    let previous=null;
    // Do not split article numbers, monetary amounts or law numbers as independent items.
    for(const k of found){
     const nums=k[1].split('.').map(Number);
     if(!nums.every(n=>n>0))continue;
     let valid=!previous?nums.length===1&&nums[0]===1:
      (nums.length===previous.length+1&&nums.at(-1)===1&&previous.every((x,j)=>x===nums[j]))||
      (nums.length<=previous.length&&nums.slice(0,-1).every((x,j)=>x===previous[j])&&nums.at(-1)===previous[nums.length-1]+1);
     if(valid){seq.push(k);previous=nums}
    }
    let stack=[];
    for(let k=0;k<seq.length;k++){
     const a=seq[k],num=a[1],value=part.slice(a.index+a[0].length,seq[k+1]?.index??part.length).trim().replace(/\.$/,'');
     if(!value)continue;
     const depth=num.split('.').length;
     stack=stack.slice(0,depth-1);stack[depth-1]=value;
     rows.push({d,p:stack.filter(Boolean),num,section,originalDisc:d,raw:d+': '+num+' '+value});
    }
   }
  }
  return rows.length?rows:null;
 }
 function dateISO(v){
  const m=String(v).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if(!m)return '';
  const iso=m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0'),d=new Date(iso+'T00:00:00Z');
  return Number.isFinite(+d)&&d.toISOString().slice(0,10)===iso?iso:'';
 }
 function tableMetadata(pages,role,result){
  const ps=pages.map(flat),v=result.values,src=result.sources;
  const put=(key,val,i)=>{if(val){v[key]=String(val).trim();src[key]=i+1}};
  const clear=(...ks)=>{for(const k of ks){delete v[k];delete src[k]}};
  // A distinct row for each role in a table with explicit headings.
  let table=false;
  for(let i=0;i<ps.length;i++){
   let text=ps[i],head=/Cargo\s+N[ií]vel de Escolaridade\s+Requisitos\s+Remunera[cç][aã]o(?:\s+Inicial\*?)?\s+Total de Vagas\s*/i.exec(text);
   if(!head)continue;
   table=true;
   clear('salary','vacancies','requirements');
   let tail=text.slice(head.index+head[0].length).split(/\*\s*Fonte\s*:|\b\d+\.\d+\.?\s+As atribui[cç][õo]es/i)[0];
   let rows=[...tail.matchAll(/(?:^|\s)([^$]{2,130}?)\s+(N[ií]vel\s+(?:Superior|M[eé]dio|Fundamental|T[eé]cnico))\s+([^$]{6,500}?)\s+R\$\s*([\d.]+,\d{2})\s+(\d{1,6})(?=\s|$)/gi)];
   let match=rows.filter(r=>matchesRole(role,r[1]));
   if(match.length===1){let r=match[0];put('salary',r[4],i);put('vacancies',r[5],i);put('requirements',r[3],i)}
   break;
  }
  if(table){
   for(let i=0;i<ps.length;i++){
    const head=/valor da taxa de inscri[cç][aã]o\s+ser[aá] de\s+R\$/i.exec(ps[i]);
    if(!head)continue;
    const span=ps[i].slice(head.index,head.index+600).split(/\s\d+\.\d+\.\s/)[0];
    const fees=[...span.matchAll(/R\$\s*([\d.]+,\d{2})\s*(?:\([^)]*\)\s*)?para\s+(?:o\s+)?cargo\s+de\s+(.+?)(?=\s+e\s+R\$|\.\s|\.$|$)/gi)];
    if(fees.length>1){clear('fee');let found=fees.filter(f=>matchesRole(role,f[2]));if(found.length===1)put('fee',found[0][1],i)}
    break;
   }
  }
  // Prefer exact, adjacent dates on labeled rows of the schedule; no result dates.
  for(let i=0;i<ps.length;i++){
   const t=ps[i];
   if(!/CRONOGRAMA\s+(?:PREVISTO|DE ATIVIDADES)/i.test(t))continue;
   const date='(\\d{1,2}/\\d{1,2}/\\d{4})';
   const pair=(a,b,label)=>{let m=t.match(new RegExp(label+'\\s+'+date+'\\s*(?:a|e|até)\\s*'+date,'i'));if(m){const x=dateISO(m[1]),y=dateISO(m[2]);if(x&&y&&x<=y){put(a,x,i);put(b,y,i)}}};
   const single=(a,label)=>{let m=t.match(new RegExp(label+'\\s+'+date,'i'));if(m)put(a,dateISO(m[1]),i)};
   pair('registrationStart','registrationEnd','Per[ií]odo de (?:solicita[cç][aã]o de )?inscri[cç](?:[aã]o|[õo]es)');
   pair('exemptionStart','exemptionEnd','(?:Per[ií]odo de )?solicita[cç][aã]o de isen[cç][aã]o (?:da|de) taxa de inscri[cç][aã]o');
   single('paymentDeadline','(?:Prazo|Data) final para (?:o )?pagamento (?:da taxa|do valor) (?:da|de) inscri[cç][aã]o');
   single('examDate','Aplica[cç][aã]o das Provas? Objetivas?(?: e (?:da Prova )?Discursivas?)?');
  }
  // Correct the running header without including page numbers.
  let org=String(pages[0]||'').match(/^\s*\d{1,3}\s*\n((?:[A-ZÀ-Ý][A-ZÀ-Ý .\-–—/]+\s*\n){1,4}?)EDITAL\s*[–—-]/u);
  if(org)put('org',flat(org[1]),0);
  for(let i=0;i<ps.length;i++){
   // PDF text sometimes inserts spaces between a base letter and its accent.
   let f=ps[i].normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
   if(/provas?\b[\s\S]{0,200}?serao realizadas? em todas as capitais do pa\s*i\s*s\b/.test(f)){put('examPlace','Todas as capitais do país',i);break}
  }
  return result;
 }
 const oldChoose=choose179;
 choose179=function(raw,c,j){
  const selected=findRoleProgram(raw,j.role||c.role||'');
  if(!selected)return oldChoose(raw,c,j);
  if(selected.ambiguous)throw Error('Cargo não localizado no anexo. Use um dos títulos encontrados: '+selected.roles.join('; '));
  const rows=parseEdProgram(selected.program);
  if(!rows?.length)throw Error('O cargo foi localizado, mas a estrutura dos assuntos precisa de conferência. Selecione as páginas do anexo ou cole o conteúdo.');
  j.manual=false;j.programInfo={role:selected.role,disciplines:new Set(rows.map(r=>r.d)).size,disciplineNames:[...new Set(rows.map(r=>r.d))],items:rows.length};
  return selected.program;
 };
 const oldExtract=extract1710;
 extract1710=function(pages,role){return tableMetadata(pages,role,oldExtract(pages,role))};
 const oldParse=flow21.current('parse75');
 flow21.use('parse75','edital-21-12',function(raw){return parseEdProgram(raw)||oldParse(raw)});
 window.editalPlus21={findRoleProgram,parseEdProgram};
})();
