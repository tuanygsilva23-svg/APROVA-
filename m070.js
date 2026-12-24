
// V17.23: semantic aliases and hierarchical matching, without changing master IDs.
const clean1720 = v => String(v).replace(/\b(adminis\s+trativ|administr\s+ativ|cono\s+ta|geomé\s+tric|orga\s+niza|organi\s+za|tribuna\s+l|profission\s+al|critér\s+ios|g\s+ráficos|american\s+a|c\s+onceito)/gi,m=>m.replace(/\s+/g,''));
const parse1720old=flow21.current("parse75");flow21.use("parse75","70-346",function(raw){return parse1720old(clean1720(raw).replace(/(\/\d{4})\s*\.\s*(?=\d{1,2}(?:\.\d{1,2})*\s+[A-Za-zÀ-ÿ])/g,'$1. '))});
const k1720=v=>n1717(clean1720(v)).replace(/\b(?:nocoes|correto|correta|dominio)\b/g,' ').replace(/\s+/g,' ').trim();
const build1720old=build1712;build1712=function(){let idx=build1720old();for(let p of idx.pools.values())for(let a of p.items){a.keys20=path83(a.t).map(k1720);a.leaf20=k1720(a.t.t)}return idx};
const rules1720=[
[/^ortografia oficial$/, [/ortografia oficial/]],
[/^significado palavras.*sinonimos.*antonimos/, [/sinonim/,/antonim/]],
[/^coesao coerencia uso conectores$/, [/coesao textual/,/coerencia textual/,/conectiv|conector/]],
[/^relacoes coordenacao subordinacao$/, [/coordenacao/,/subordinacao/]],
[/^regencia verbal nominal uso crase$/, [/regencia verbal/,/regencia nominal/,/crase/]],
[/^emprego tempos modos verbais$/, [/emprego tempos verbais/,/emprego modos verbais/]],
[/^redacao oficial$/, [/redacao oficial correspondencia oficial/]],
[/^operacoes conjuntos numericos$/, [/conjuntos numericos/]],
[/^probabilidade$/, [/probabilidade/]],
[/^proposicoes conectivos$/, [/proposicoes logicas/,/conectivos logicos/]],
[/^gestao eletronica documentos$/, [/gestao eletronica documentos|gerenciamento eletronico documentos/]],
[/^descentralizacao desconcentracao administrativa$/, [/descentralizacao/,/desconcentracao/]],
[/^anulacao revogacao autotutela$/, [/anulacao/,/revogacao/,/autotutela/]],
[/^processos rescisao$|^rescisao contratual$/, [/extincao contrato|rescisao contratual/]],
[/^aplicacao penalidades$/, [/penalidades sancoes administrativas|sancoes administrativas/]]];

