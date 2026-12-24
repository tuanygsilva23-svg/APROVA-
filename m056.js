
var originQ171='base',originN171='base';

function rows171(v){return v==='base'?s.topics.filter(t=>baseZ(t.d)&&!t.contestId):contest171(v)?linked96(contest171(v)).filter(t=>activeY(t.d)):[]}
function discs171(v){return sortedZ(v==='base'?names.map((_,d)=>d).filter(baseZ):[...new Set(rows171(v).map(t=>+t.d))])}
function originOpts171(v){return q74opts([['base','Edital Mestre'],...s.contests.map(c=>[c.id,c.org||c.name||c.role||'Concurso'])],v)}
function discOpts171(v){return '<option value="" selected disabled>Selecione uma disciplina</option>'+optsZ(discs171(v),null)}
function topicOpts171(d,v){return '<option value="">Sem tópico específico</option>'+rows171(v).filter(t=>+t.d===+d).map(t=>`<option value="${esc(t.id)}">${esc(topicLabel(t))}</option>`).join('')}
function noteMatches171(n){if(originN171==="all42")return true;return originN171==='base'?!n.contestId&&!topicById(n.topicId)?.contestId:String(n.contestId||topicById(n.topicId)?.contestId||'')===originN171||rows171(originN171).some(t=>String(t.id)===String(n.topicId))}
function originChangeQ171(v){originQ171=v;$('disc').innerHTML=discOpts171(v);q74topic()}
q74topic=function(){let d=$('disc').value;$('logTopic').disabled=!d;$('logTopic').innerHTML=topicOpts171(d===''?-1:+d,originQ171);$('q74save').disabled=d===''};
const qPage171=questionPage17;questionPage17=function(){if(originQ171!=='base'&&!contest171(originQ171))originQ171='base';return qPage171().replace(/<label>Disciplina<select id="disc"[\s\S]*?<\/select><\/label>/,`<label>Origem do conteúdo<select onchange="originChangeQ171(this.value)">${originOpts171(originQ171)}</select></label><label>Disciplina<select id="disc" onchange="q74topic()">${discOpts171(originQ171)}</select></label>`)};
const notesOld171=notes16;notes16=function(){if(originN171!=='all42'&&originN171!=='base'&&!contest171(originN171))originN171='base';if(noteDisc>=0&&!discs42().includes(noteDisc)){noteDisc=-1;noteEdit=-1}return notesOld171()};
// A legal root without an article is not a doctrinal cell. Preserve all source records.
function mapRows171(){return eligible99().filter(t=>!lawZ(t)||article99(rawZ(t)))}
mapItems97=function(){let m=new Map();for(let t of mapRows171()){let l=lawZ(t),p=pathZ(t),art=article99(rawZ(t));if(mapLaw97&&lawId99(l)!==lawId99(mapLaw97))continue;if(branch99.some((x,i)=>p[i]!==x))continue;if(l==='Constituição Federal de 1988'&&art&&!cfArticleFits17(parseInt(art),p))continue;let k=art?'Art. '+art:p[branch99.length]||p.at(-1)||t.t,id=lawId99(l)+'|'+(art||norm61(p.slice(0,branch99.length+1).join('|')));if(!m.has(id))m.set(id,{k,art,ts:[],p,law:l});m.get(id).ts.push(t)}return [...m.values()].sort((a,b)=>a.law.localeCompare(b.law,'pt-BR')||(a.art&&b.art?a.art.localeCompare(b.art,'pt-BR',{numeric:true}):0)).map(x=>({...x,...stats97(x.ts)}))};
const mapOld171=map97;map97=function(){let h=mapOld171(),a=mapItems97(),groups=new Map();a.forEach((v,i)=>{let k=v.law||'Conteúdos doutrinários';if(!groups.has(k))groups.set(k,[]);groups.get(k).push([v,i])});let html=[...groups].map(([k,items])=>`<section class="mapGroup171"><small>${esc(k)} · ${items.length}</small><div class="cells97">${items.map(([v,i],j)=>`<button title="${esc(v.k)}" style="background:${palette97[v.status]};color:${ink97[v.status]};opacity:${mapFilter97<0||mapFilter97===v.status?1:.2}" onclick="mapDetail97(${i})">${esc(v.art||j+1)}</button>`).join('')}</div></section>`).join('');return h.replace(/<div class="cells97">[\s\S]*?<\/div><small>/,html+'<small>')};

