
// v17.00: use canonical content paths, not presentation macro prefixes.
function purgedZ(d){return (s.purgedDisc111||[]).some(x=>+x===+d)}
function baseZ(d){return masterActive121(d)&&!purgedZ(d)}
function contestZ(d){return (s.contests||[]).some(c=>linked96(c).some(t=>+t.d===+d))}
function activeZ(d){return activeY(d)&&(baseZ(d)||contestZ(d))}
function excludedZ(d){return names[d]!==undefined&&!purgedZ(d)&&!activeZ(d)}
function sortedZ(ds){return ds.sort((a,b)=>names[a].localeCompare(names[b],'pt-BR',{sensitivity:'base'}))}
function optsZ(ds,selected,disabled=false){let opt=(d,off=false)=>`<option value="${d}" ${String(selected)===String(d)?'selected':''} ${off?'disabled':''}>${esc(names[d])}</option>`,a=sortedZ(ds.filter(activeZ)),b=sortedZ(ds.filter(excludedZ));return a.map(d=>opt(d)).join('')+(b.length?'<optgroup label="Excluídas">'+b.map(d=>opt(d,disabled)).join('')+'</optgroup>':'')}
const optionsZ0=options;options=function(){if(page===2||page===1)return optionsZ0();return '<option value="" selected disabled>Selecione uma disciplina</option>'+optsZ(names.map((_,d)=>d).filter(d=>!purgedZ(d)),null,true)};
perfDiscsY=function(){let c=perfContestY();return names.map((_,d)=>d).filter(d=>!purgedZ(d)&&(pf.scopeY==='base'?baseZ(d):c?(linked96(c).some(t=>+t.d===d)||s.logs.some(l=>+l.d===d&&perfLogY(l))):activeZ(d)||excludedZ(d)))};
perfDiscOptionsY=function(){return optsZ(perfDiscsY(),pf.d)};
mapDiscsY=function(){let c=(s.contests||[]).find(c=>String(c.id)===scope99);return names.map((_,d)=>d).filter(d=>!purgedZ(d)&&(scope99==='base'?baseZ(d):c?linked96(c).some(t=>+t.d===d):activeZ(d)||excludedZ(d)&&s.logs.some(l=>+l.d===d)))};
mapDiscOptionsY=function(){let ds=mapDiscsY(),news=ds.filter(d=>/^atualidades/i.test(String(names[d]||'').trim())),keep=news.includes(mapD97)?mapD97:news.find(activeZ)??news[0];let html=optsZ(ds.filter(d=>!news.includes(d)||d===keep),mapD97);if(keep!==undefined)html=html.replace(new RegExp('(<option value="'+keep+'"[^>]*>)[^<]*(</option>)'),'$1Atualidades – Discursiva$2');return '<option value="-1" '+(mapD97<0?'selected':'')+'>Selecione uma disciplina</option>'+html};
function rawZ(t){return path83(t).map(heading120)}
function lawZ(t){let p=rawZ(t),r=norm61(p[0]||'');if(kind115(t.d)==='const'){if(/^(adct|ato das disposicoes)/.test(r))return 'ADCT';if(/^(titulo |constituicao federal|constituicao da republica)/.test(r))return 'Constituição Federal de 1988';return ''}return lawY(t)}
law97=lawZ;
function pathZ(t){let p=rawZ(t),l=lawZ(t);if(l){if(kind115(t.d)==='const'){if(/^(constituicao federal|constituicao da republica|adct|ato das disposicoes)/.test(norm61(p[0])))p.shift()}else if(norm61(p[0])===norm61(l))p.shift();while(p.length>1&&/^(lai|lgpd)$/.test(norm61(p[0])))p.shift();}return p.filter(x=>!/^art(?:igo)?\.?\s*\d/i.test(x))}
hierarchy99=pathZ;
mapItems97=function(){let m=new Map();for(let t of eligible99()){let l=lawZ(t),p=pathZ(t),art=article99(rawZ(t));if(mapLaw97&&lawId99(l)!==lawId99(mapLaw97))continue;if(branch99.some((x,i)=>p[i]!==x))continue;if(mapLaw97&&!art)continue;let k=art?'Art. '+art:p[branch99.length]||p.at(-1)||t.t,id=lawId99(l)+'|'+(art||norm61(p.slice(0,branch99.length+1).join('|')));if(!m.has(id))m.set(id,{k,art,ts:[],p});m.get(id).ts.push(t)}return [...m.values()].sort((a,b)=>a.art&&b.art?a.art.localeCompare(b.art,'pt-BR',{numeric:true}):0).map(x=>({...x,...stats97(x.ts)}))};
// Keep map filter paths and cell grouping on the same canonical hierarchy.
const mapZ0=map97;map97=function(){let h=mapZ0();if(mapD97<0)return h.replace('Tópicos agrupados por nível. Histórico global dos conteúdos vinculados.','Selecione uma disciplina para consultar o mapa.');if(mapLaw97&&!mapItems97().length)h=h.replace('Somente artigos individualizados na base. Estrutura incompleta? Importe o índice oficial em Meu edital.','Esta norma não possui artigos individuais no recorte selecionado. Importe o texto oficial em Meu edital para preencher o mapa, sem criar artigos fictícios.');return h};

