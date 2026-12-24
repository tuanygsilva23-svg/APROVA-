
// 17.23: canonical display names, context-aware vocabulary and legal coverage.
const discKey21=v=>norm61(v).replace(/^nocoes de /,'').replace(/^lingua portuguesa$/,'portugues');
const display21=v=>{let k=discKey21(v);return ({informatica:'Noções de Informática','legislacao especifica':'Legislação Específica',portugues:'Língua Portuguesa'})[k]||String(v).trim()};
const parseBefore21=flow21.current("parse75");flow21.use("parse75","71-395",function(raw){let a=parseBefore21(String(raw).replace(/(\/\d{4})\.(?=\d+(?:\.\d+)*\s+[A-Za-zÀ-ÿ])/g,'$1. '));return a.map(x=>({...x,originalDisc:display21(x.originalDisc||x.d)})).filter(x=>!( /:\s*$/.test(x.p.at(-1)) && a.some(y=>y!==x&&y.section===x.section&&discKey21(y.d)===discKey21(x.d)&&y.num?.startsWith(x.num+'.'))))});
const recordBefore21=record96;record96=function(c,x,id){recordBefore21(c,{...x,originalDisc:display21(x.originalDisc||x.d)},id)};
const rowsBefore21=rows96;rows96=function(c){let a=rowsBefore21(c),m=new Map();for(let r of a){let d=display21(r.d),k=[r.section,discKey21(d),r.num||'',r.p.map(k1720).join('|'),/^Art[.]?\s*\d/i.test(r.p.at(-1))?norm61(r.p.at(-1)):''].join('::');if(m.has(k)){let old=m.get(k);old.ids=[...new Set([...old.ids,...r.ids])]}else m.set(k,{...r,d})}let rows=[...m.values()];return rows.filter(r=>!(/:\s*$/.test(r.p.at(-1))&&rows.some(y=>y!==r&&y.section===r.section&&discKey21(y.d)===discKey21(r.d)&&y.num?.startsWith(r.num+'.'))))};
const vocabulary21=[
[/^ortografia(?: oficial)?$|^normas ortograficas$/, /^ortografia(?: oficial)?$/],
[/^gestao eletronica documentos$|^ged$|^gerenciamento eletronico documentos$/, /^(?:gestao|gerenciamento) eletronico? documentos$|^gestao eletronica documentos$|^ged$/],
[/^uso sinais pontuacao$|^uso correto sinais pontuacao$/, /^(?:emprego|uso) sinais pontuacao$/],
[/^reescrita frases textos$/, /^reescrita frases paragrafos texto$|^reescrita frases textos$/],
[/^proposicoes conectivos$/, /^proposicoes logicas$|^conectivos logicos$/],
[/^cargo emprego funcao publica$/, /^cargos? empregos? funcoes? publicas?$/],
[/^descentralizacao desconcentracao administrativa$/, /^descentralizacao(?: administrativa)?$|^desconcentracao(?: administrativa)?$/],
[/^anulacao revogacao autotutela$/, /^anulacao$|^revogacao$|^autotutela$/],
[/^aplicacao penalidades$|^sancoes contratuais$/, /^penalidades sancoes administrativas$|^definicao aplicacao penalidades sancoes administrativas$/],
[/^gestao qualidade$/, /^gestao qualidade$/], [/^gestao processos$/, /^gestao processos$/], [/^gestao projetos$/, /^gestao projetos$/],
[/^emprego correto tempos modos verbais$/, /^emprego tempos verbais$|^emprego modos verbais$/],
[/^hardware software perifericos$/, /^hardware software$|^perifericos$/]
];

