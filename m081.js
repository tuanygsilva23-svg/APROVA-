
// Restore controls after dynamic rendering, including the contest discipline tree.
expand1715=function(root,open){if(root.tagName==='DETAILS')root.open=open;for(const e of root.querySelectorAll('details:not(.hint1714)'))e.open=open};
function mount33(){for(const e of document.querySelectorAll('#preview61 details[data-group81],#preview61 details[data-tree83],.v16tree details,.block96,.macro114'))controls1715(e,e.querySelector(':scope > summary'));}
let queued33=false;new MutationObserver(()=>{if(queued33)return;queued33=true;queueMicrotask(()=>{queued33=false;mount33()})}).observe(document.body,{childList:true,subtree:true});mount33();
// Live hierarchical index: only unique, non-generic matches are automatically linked.

const n33=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().split(/ +/).filter(w=>!['de','da','do','das','dos','e','a','o','as','os','em','na','no','para'].includes(w)).join(' ');
const generic33=/^(conceito|conceitos|classificacao|classificacoes|disposicoes gerais|especies|caracteristicas|elementos|fundamentos|responsabilidades|competencias|composicao|introducao|generalidades)$/;
const cache33=new WeakMap();
function index33(idx){if(cache33.has(idx))return cache33.get(idx);let all=[...idx.pools.values()].flatMap(p=>p.items).map(z=>({z,parts:path83(z.t).map(n33),leaf:n33(z.t.t)}));cache33.set(idx,all);return all}
void 0;
