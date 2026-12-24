
async function clearExtraction1820(i){
 const c=s.contests[i];if(!c||!c.id)return;
 if(jobs1711.has(c.id)||pdf177job){notify21('Aguarde ou cancele a análise em andamento antes de limpar.');return;}
 const owned=s.topics.filter(t=>String(t.contestId||'')===String(c.id)), ids=new Set(owned.map(t=>String(t.id)));
 const refers=o=>{const text=JSON.stringify(o||{});return [...ids].some(id=>text.includes(JSON.stringify(id)))||String(o?.contestId||o?.focus61||'')===String(c.id)};
 if(owned.some(t=>t.done||t.q||t.review172||(t.reviews||[]).length)||[s.logs,s.plans,s.errorNotes,s.notes,s.hours,[s.timer]].some(a=>Array.isArray(a)&&a.some(refers))){notify21('Limpeza bloqueada: existem registros de estudo ou planejamento associados a este concurso. Nenhum dado foi alterado.');return;}
 if(s.contests.some(other=>other!==c&&[...(other.linked||[]),...(other.program96||[]).flatMap(r=>r.ids||[])].some(id=>ids.has(String(id))))){notify21('Limpeza bloqueada: existem referências de outro concurso.');return;}
 if(!await ask18('Limpar todo o conteúdo programático de '+(c.name||c.org||c.role||'este concurso')+'?\n\nSerão zeradas a extração e as disciplinas consolidadas somente deste concurso. Dados cadastrais, documentos, Edital Mestre, Biblioteca e demais concursos serão preservados.'))return;
 const old=draft77(i), next={}, previousTopics=s.topics, previousContest={...c};
 for(const k of ['pdf','text','appliedGeneral1822'])if(old[k]!==undefined)next[k]=old[k];
 next.cleared1820=true;
 s.importDraft77[c.id]=next;delete pdf75raw[c.id];
 s.topics=s.topics.filter(t=>String(t.contestId||'')!==String(c.id));
 for(const k of ['linked','program96','diagnostic22','cfScope1812'])c[k]=[];
 for(const k of ['original61','block97','checked96'])c[k]={};
 c.saved96=false;
 if(!persist16()){s.topics=previousTopics;Object.assign(c,previousContest);s.importDraft77[c.id]=old;return;}
 render();
}
const refineBefore1820=refine1710;
refine1710=function(i){const d=draft77(i);if(!d.cleared1820)return refineBefore1820(i);const el=$('raw61'),out=$('preview61');if(el)el.value=d.pdf||d.text||'';if(out){out.replaceChildren();const p=document.createElement('p');p.textContent='Conteúdo programático limpo. Reanalise o documento para começar uma nova importação.';out.append(p);const b=document.createElement('button');b.textContent='Reanalisar texto original';b.onclick=()=>refine1710fresh(i);out.append(b);}};
const analyzeBefore1820=analyze1711;
analyze1711=function(i,force=false){const c=s.contests[i];if(!c)return;const d=draft77(i);if(d.cleared1820){delete d.cleared1820;if(!persist16()){d.cleared1820=true;return;}}return analyzeBefore1820(i,force);};
const editalBefore1820=edital96;
edital96=function(c,i){return editalBefore1820(c,i).replace('↻ Atualizar vínculos</button>','↻ Atualizar vínculos</button> <button class="refresh1813 clear1820" title="Limpar extração e conteúdo consolidado deste concurso" onclick="clearExtraction1820('+i+')">⌫ Limpar conteúdo</button>');};
