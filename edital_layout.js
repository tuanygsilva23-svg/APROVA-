// Editais com conhecimentos comuns e blocos numerados por cargo;
// cronogramas tabulares com datas completas e abreviadas.
(function(){
 const fold=x=>String(x||'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const flatten=x=>String(x||'').normalize('NFC').replace(/[\u00a0\u202f]/g,' ').replace(/\s+/g,' ').trim();
 const clean=x=>String(x||'').normalize('NFC').replace(/[\u00a0\u202f]/g,' ').replace(/(?:^|\n)[ \t]*\d{1,3}[ \t]*(?=\n|$)/g,'\n');
 const depage=x=>clean(x).replace(/([\p{L}])-\s*\n\s*(?=[\p{L}])/gu,'$1-');
 const numberOfRole=x=>String(x||'').match(/\bcargo[ \t]*(?:n[º°o.]?[ \t]*)?(\d{1,3})\b/i)?.[1]||'';
 const heading=/^[ \t]*([A-ZÀ-Ý][A-ZÀ-Ý0-9 ,/()&\-–—.]+(?:\n[ \t]*[A-ZÀ-Ý][A-ZÀ-Ý0-9 ,/()&\-–—.]+){0,3}?)[ \t]*:[ \t]*(?=1\.?[ \t\n])/gmu;
 function titles(text){return [...String(text).matchAll(heading)]}
 function titleCase(x){
  const lower=new Set(['de','da','das','do','dos','e','em','no','na','nos','nas','para','por','a','o']);
  return flatten(x).split(' ').map((w,i)=>{
   if(/^(?:TI|IA|LGPD|LAI|ANPD|RLM|AFO|RGPD|SUS|SUAS|DF|CF|CTN|MEC|RFB|CE|ISO|IEC)$/i.test(w))return w.toUpperCase();
   const z=w.toLocaleLowerCase('pt-BR');return i&&lower.has(z)?z:z.charAt(0).toLocaleUpperCase('pt-BR')+z.slice(1);
  }).join(' ');
 }
 const basicHeader=/^[ \t]*\d+(?:\.\s*\d+){1,5}[.)]?[ \t]+CONHECIMENTOS[ \t]+B[ÁA]SICOS(?:[ \t]+PARA[ \t]+TODOS[ \t]+OS[ \t]+CARGOS)?[ \t]*$/im;
 const specHeader=/^[ \t]*\d+(?:\.\s*\d+){1,5}[.)]?[ \t]+CONHECIMENTOS[ \t]+ESPEC[ÍI]FICOS[ \t]*$/im;
 function roleProgram(raw,role){
  const text=depage(raw),b=basicHeader.exec(text),sp=specHeader.exec(text);
  if(!sp){if([...text.matchAll(/^[ \t]*CARGO[ \t]+\d{1,3}[ \t]*:/gim)].length>=2&&titles(text).length>=2)return {error:'Inclua as páginas que identificam conhecimentos básicos e específicos ou analise o PDF completo para separar os cargos.'};return null;}
  let tail=text.slice(sp.index+sp[0].length);
  const end=tail.search(/^[ \t]*ANEXO[ \t]+[IVX\d]+(?:[ \t]*[–—-][^\n]*)?[ \t]*$/im);
  if(end>=0)tail=tail.slice(0,end);
  const cargos=[...tail.matchAll(/^[ \t]*CARGO[ \t]+(\d{1,3})[ \t]*:/gim)];
  if(!cargos.length)return null;
  if(!b||b.index>=sp.index)return {error:'Inclua também as páginas de conhecimentos básicos; o edital contém blocos específicos por cargo.'};
  const blocks=[];
  for(let i=0;i<cargos.length;i++){
   let h=cargos[i],chunk=tail.slice(h.index+h[0].length,cargos[i+1]?.index??tail.length),first=titles(chunk)[0];
   if(!first)continue;
   let title=flatten(chunk.slice(0,first.index)),body=chunk.slice(first.index).trim();
   // Some long specializations wrap before the first subject, e.g. TECNOLOGIA DA / INFORMAÇÃO.
   if(/\b(?:DA|DE|DO|DAS|DOS|E)$/i.test(title)){const continuation=body.match(/^([A-ZÀ-Ý]{2,30})[ \t]*\n/);if(continuation){title+=' '+continuation[1];body=body.slice(continuation[0].length).trim()}}
   if(!title||title.length>300)continue;
   blocks.push({code:h[1],title,body});
  }
  const code=numberOfRole(role),q=fold(role);
  const exact=blocks.filter(a=>{
   if(code)return Number(a.code)===Number(code);
   const title=fold(a.title),special=fold(a.title.split(/FORMA[ÇC][ÃA]O\s*:/i).at(-1));
   return q&&(q===title||q===special||(q.split(' ').length>=2&&title.startsWith(q+' ')));
  });
  const roles=blocks.map(a=>'CARGO '+a.code+': '+a.title);
  if(exact.length!==1)return {roles,error:'Informe o número do cargo conforme o edital. Cargos encontrados: '+blocks.map(a=>'Cargo '+a.code+' – '+a.title).join('; ')};
  let c=exact[0],common=text.slice(b.index+b[0].length,sp.index).trim();
  const label='CARGO '+c.code+': '+c.title;
  return {role:label,roles,program:'CONTEÚDO PROGRAMÁTICO — '+label+'\nCONHECIMENTOS BÁSICOS\n'+common+'\nCONHECIMENTOS ESPECÍFICOS\n'+c.body};
 }
 function parseNumbered(raw){
  const text=String(raw||'');
  if(!/^CONTEÚDO PROGRAMÁTICO\s*[–—-]\s*CARGO\s+\d+\s*:/i.test(text))return null;
  const ms=[...text.matchAll(/^[ \t]*CONHECIMENTOS[ \t]+(B[ÁA]SICOS|ESPEC[ÍI]FICOS)[ \t]*$/gim)],out=[];
  if(ms.length!==2)return null;
  for(let i=0;i<ms.length;i++){
   let h=ms[i],section='Conhecimentos '+h[1].toLocaleLowerCase('pt-BR'),body=text.slice(h.index+h[0].length,ms[i+1]?.index??text.length),ds=titles(body);
   for(let j=0;j<ds.length;j++){
    let d=titleCase(ds[j][1]),part=flatten(body.slice(ds[j].index+ds[j][0].length,ds[j+1]?.index??body.length));
    let all=[...part.matchAll(/(?:^|\s)(\d{1,2}(?:\.\d{1,2}){0,6})(?:\.)?\s+(?=[\p{L}(])/gu)],ok=[],prev=null;
    for(const a of all){
     let nums=a[1].split('.').map(Number);
     if(!nums.every(n=>n>=1))continue;
     const valid=!prev?nums.length===1&&nums[0]===1:
      (nums.length===prev.length+1&&nums.at(-1)===1&&prev.every((x,k)=>x===nums[k]))||
      (nums.length<=prev.length&&nums.slice(0,-1).every((x,k)=>x===prev[k])&&nums.at(-1)===prev[nums.length-1]+1);
     if(valid){ok.push(a);prev=nums}
    }
    let stack=[];
    for(let k=0;k<ok.length;k++){
     let a=ok[k],num=a[1],value=part.slice(a.index+a[0].length,ok[k+1]?.index??part.length).trim().replace(/\.$/,'');
     if(!value)continue;
     let depth=num.split('.').length;stack=stack.slice(0,depth-1);stack[depth-1]=value;
     out.push({d,p:stack.filter(Boolean),num,section,originalDisc:d,raw:d+': '+num+' '+value});
    }
   }
  }
  return out.length?out:null;
 }
 function iso(day,month,year){let a=String(year)+'-'+String(month).padStart(2,'0')+'-'+String(day).padStart(2,'0'),date=new Date(a+'T00:00:00Z');return Number.isFinite(+date)&&date.toISOString().slice(0,10)===a?a:''}
 const endDate=/(?:(\d{1,2})(?:\/(\d{1,2})(?:\/(\d{4}))?)?[ \t]+(?:a|e|até|[–—-])[ \t]+)?(\d{1,2})\/(\d{1,2})\/(\d{4})[ \t]*(?:\*+)?[ \t]*$/i;
 const eventStart=/^(?:per[ií]odo|solicita[cç][aã]o|in[ií]cio|fim|data|prazo|consulta|divulga[cç][aã]o|aplica[cç][aã]o|realiza[cç][aã]o|resultado|gabaritos?|recursos?|publica[cç][aã]o|disponibiliza[cç][aã]o|homologa[cç][aã]o|convoca[cç][aã]o|entrega|envio|inscri(?:ção|ções)|pagamento|provas?)\b/i;
 function readSchedule(pages){
  const rows=[];let started=false,table=false,done=false,pending='',pendingPage=0,afterDate=false,skipTime=false;
  for(let i=0;i<pages.length&&!done;i++){
   let lines=clean(pages[i]).replace(/(?:^|\n)[ \t]*Consulte a página de autenticação no final deste documento\.[^\n]*\n[^\n]*\nDocumento de \d+ página\(s\) assinado digitalmente[^\n]*(?=\n|$)/gi,'\n').split('\n');
   if(!started){
    const x=lines.findIndex(l=>/^\s*(?:ANEXO\s+[IVX\d]+[ \t]*[–—-][ \t]*)?CRONOGRAMA\s+(?:PREVISTO|DE ATIVIDADES)\s*$/i.test(l));
    if(x<0)continue;
    started=true;lines=lines.slice(x+1);
   }
   for(let line of lines){
    line=flatten(line);if(!line)continue;
    if(/^ANEXO\s+[IVX\d]+\b/i.test(line)||/^\*+\s*(?:As datas|As demais datas)/i.test(line)){done=true;break}
    if(/^(?:Atividade|Evento|Etapa)\s+(?:Datas? previstas?|Data\s*\/\s*Per[ií]odo|Data prevista|Per[ií]odo)$/i.test(line)){table=true;continue}
    if(!table){if(eventStart.test(line)&&endDate.test(line))table=true;else continue}
    if(/^PÁGINA DE AUTENTICAÇÃO/i.test(line)){done=true;break}if(/^Consulte a página de autenticação|^Documento de \d+ página/i.test(line))continue;
    if(/^Das?\s+\d{1,2}\s*(?:horas?|h)\b/i.test(line)){skipTime=!/horário oficial|dia\s*\)/i.test(line);continue}
    if(skipTime&&/^(?:dia\b|último dia\b|\(horário)/i.test(line)){skipTime=false;continue}
    skipTime=false;
    if(eventStart.test(line)){
     // A new labeled event starts a row; a previous incomplete row is never invented.
     if(!pending){pendingPage=i+1;pending=line;afterDate=false}else pending+=' '+line;
    }else if(pending){pending+=' '+line}
    else if(afterDate&&rows.length&&!/^[*\d]|^https?:/i.test(line)){rows.at(-1).label+=' '+line;rows.at(-1).toPage=i+1;continue}
    else continue;
    const m=endDate.exec(pending);
    if(!m)continue;
    const label=pending.slice(0,m.index).trim(),end=iso(m[4],m[5],m[6]),start=m[1]?iso(m[1],m[2]||m[5],m[3]||m[6]):end;
    if(label&&start&&end&&start<=end&&eventStart.test(label))rows.push({label,start,end,page:i+1,fromPage:pendingPage,toPage:i+1});
    pending='';afterDate=true;
   }
  }
  return rows.slice(0,200).map(r=>({...r,label:r.label.slice(0,1000)}));
 }
 function dateFields(rows,result){
  let found=new Map();
  function add(k,row,which='start'){if(!found.has(k))found.set(k,[]);found.get(k).push({value:row[which],page:row.page})}
  for(const r of rows){
   let k=fold(r.label);
   if(/^periodo (?:de|para) (?:solicitacao de )?inscri(?:cao|coes)\b/.test(k)){
    add('registrationStart',r);add('registrationEnd',r,'end');
    if(/\be (?:de )?(?:solicitacao de )?isencao\b/.test(k)){add('exemptionStart',r);add('exemptionEnd',r,'end')}
   }
   if(/^(?:(?:periodo (?:de|para)|prazo para) )?solicitacao de isencao\b/.test(k)){add('exemptionStart',r);add('exemptionEnd',r,'end')}
   if(/^(?:consulta a situacao final|resultado (?:definitivo|final)|divulgacao (?:do )?resultado (?:definitivo|final)).*\bisencao\b/.test(k))add('exemptionResult',r);
   if(/^(?:data|prazo) final para (?:o )?pagamento\b.*\binscri(?:cao|coes)\b/.test(k))add('paymentDeadline',r,'end');
   if(/^aplicacao (?:das?|dos?) provas? objetivas?\b/.test(k))add('examDate',r);
   if(/^(?:divulgacao (?:dos? )?)?gabaritos? (?:oficiais? )?preliminares?\b/.test(k))add('answerPrelim',r);
   if(/^(?:divulgacao (?:dos? )?)?gabaritos? (?:oficiais? )?definitivos?\b/.test(k))add('answerFinal',r);
   if(/^(?:prazo para (?:a )?interposicao de |recursos? ).*\b(?:gabaritos?|questoes formuladas)\b/.test(k)&&!/^recursos? .*resultado/.test(k)){add('appealStart',r);add('appealEnd',r,'end')}
   // These are global contest outcomes, not outcomes of objective/discursive or accessibility stages.
   if(/^(?:divulgacao (?:do )?)?resultado (?:preliminar|provisorio)(?: (?:do|no) concurso(?: publico)?)?$/.test(k))add('resultPrelim',r);
   if(/^(?:divulgacao (?:do )?)?resultado (?:final|definitivo)(?: (?:do|no) concurso(?: publico)?)?$/.test(k))add('resultFinal',r);
   if(/^(?:divulgacao (?:da )?)?homologacao(?: do (?:resultado final|concurso(?: publico)?))?$/.test(k))add('homologation',r);
  }
  for(const [key,vals] of found){
   // Conflicting dates require manual review rather than selecting a random event.
   if(new Set(vals.map(x=>x.value)).size!==1){delete result.values[key];delete result.sources[key];continue}
   result.values[key]=vals[0].value;result.sources[key]=vals[0].page;
  }
  return result;
 }
 function metadataForRole(pages,role,result){
  const code=numberOfRole(role);if(!code)return result;
  for(let i=0;i<pages.length;i++){
   const p=depage(pages[i]),m=[...p.matchAll(/^[ \t]*CARGO[ \t]+(\d{1,3})[ \t]*:/gim)];
   // Requirements explicitly following the selected role title.
   for(let j=0;j<m.length;j++){
    if(Number(m[j][1])!==Number(code))continue;
    const block=p.slice(m[j].index,m[j+1]?.index??p.length);
    const req=block.match(/\bREQUISITOS?\s*:\s*([\s\S]*?)(?=\n\s*(?:ATRIBUIÇÕES|REMUNERAÇÃO|JORNADA DE TRABALHO|\d+\s+DOS? REQUISITOS|CARGO\s+\d+\s*:)|$)/i);
    if(req){result.values.requirements=flatten(req[1]);result.sources.requirements=i+1}
   }
   const hours=p.match(/^\s*JORNADA DE TRABALHO\s*:\s*(\d{1,2}\s*(?:horas?|h)\s*(?:semanais|por semana|diárias|por dia))\b/im);
   if(hours){result.values.workload=flatten(hours[1]);result.sources.workload=i+1}
   let t=flatten(p);
   // Vagas imediatas / limite de aprovados, each group has five categories plus total.
   if(/VAGAS IMEDIATAS\s+LIMITE DE APROVADOS/i.test(t)){
    let heads=[...t.matchAll(/\bCargo\s+(\d{1,3})\s*:/gi)];
    for(let j=0;j<heads.length;j++){
     let h=heads[j];if(Number(h[1])!==Number(code))continue;
     const chunk=t.slice(h.index+h[0].length,heads[j+1]?.index??t.length);
     const n=chunk.match(/(?:^|\s)((?:\d+|\*|[-–])(?:\s+(?:\d+|\*|[-–])){11})(?=\s|$)/);
     if(!n)continue;
     const nums=n[1].split(/\s+/).map(x=>/^\d+$/.test(x)?Number(x):0);
     if(nums.slice(0,5).reduce((a,b)=>a+b,0)===nums[5]&&nums.slice(6,11).reduce((a,b)=>a+b,0)===nums[11]){
      result.values.vacancies=String(nums[5])+' imediatas · limite de '+nums[11]+' aprovados';result.sources.vacancies=i+1;
     }
    }
   }
  }
  return result;
 }
 function mapSchedule(rows,numbers){return Array.isArray(rows)?rows.map(r=>({...r,page:numbers[r.page-1]||r.page,fromPage:numbers[r.fromPage-1]||r.fromPage,toPage:numbers[r.toPage-1]||r.toPage})):[]}
 function scheduleHtml(rows,preview=false){
  if(!Array.isArray(rows)||!rows.length)return '';
  const safe=rows.filter(r=>r&&typeof r.label==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.start||'')&&/^\d{4}-\d{2}-\d{2}$/.test(r.end||'')).slice(0,200);
  if(!safe.length)return '';
  const date=x=>x.split('-').reverse().join('/');
  return '<details class="edSchedule21"><summary>Cronograma do edital · '+safe.length+' eventos</summary><p class="edScheduleNote21">Datas previstas no documento importado. Retificações podem alterar os prazos.</p>'+(preview?'<label class="edScheduleCheck21"><input type="checkbox" data-ed-calendar checked> Importar cronograma para o Resumo</label>':'')+'<div class="edScheduleRows21">'+safe.map(r=>'<div><span>'+esc(r.label)+'</span><b>'+date(r.start)+(r.end!==r.start?' a '+date(r.end):'')+'</b><small>pág. '+esc(String(r.fromPage||r.page))+(r.toPage&&r.toPage!==(r.fromPage||r.page)?'–'+esc(String(r.toPage)):'')+'</small></div>').join('')+'</div></details>';
 }
 const priorSummary=summaryDates1712;summaryDates1712=function(c){return priorSummary(c)+scheduleHtml(c.schedule21)};
 const previousChoose=choose179;choose179=function(raw,c,j){
  const choice=roleProgram(raw,j.role||c.role||'');
  if(!choice)return previousChoose(raw,c,j);
  if(choice.error)throw Error(choice.error);
  const rows=parseNumbered(choice.program);if(!rows?.length||!rows.some(r=>r.section==='Conhecimentos específicos')||!rows.some(r=>r.section==='Conhecimentos básicos'))throw Error('Não foi possível separar os conteúdos do cargo. Confira as páginas e o número do cargo.');
  j.manual=false;j.programInfo={role:choice.role,disciplines:new Set(rows.map(r=>r.d)).size,disciplineNames:[...new Set(rows.map(r=>r.d))],items:rows.length};
  return choice.program;
 };
 const previousParse=flow21.current('parse75');flow21.use('parse75','edital-layout-21-13',function(raw){if(/^CONTEÚDO PROGRAMÁTICO\s*[–—-]\s*CARGO\s+\d+\s*:/i.test(String(raw)))return parseNumbered(raw)||[];return previousParse(raw)});
 const previousMetadata=extract1710;extract1710=function(pages,role){const r=metadataForRole(pages,role,previousMetadata(pages,role)),schedule=readSchedule(pages);if(schedule.length){dateFields(schedule,r);r.schedule=schedule}return r};
 window.editalLayout21={roleProgram,parseNumbered,readSchedule,dateFields,mapSchedule,scheduleHtml};
})();
