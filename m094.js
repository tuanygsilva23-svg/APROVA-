
function cfRange1812(r,rows){let n=norm61(r.p.at(-1)),p=norm61(r.p.join(' '));if(!r.num||!/^direito constitucional$/.test(norm61(r.d)))return null;let children=rows.some(x=>x.d===r.d&&x.section===r.section&&x.num&&x.num.startsWith(r.num+'.'));if(children)return null;
if(n==='principios fundamentais')return [[1,4]];
if(n.includes('direitos e deveres individuais e coletivos'))return n.includes('partidos politicos')?[[5,17]]:[[5,5]];
if(n==='direitos sociais')return [[6,11]];
if(n==='direitos e garantias fundamentais')return [[5,17]];
if(n.includes('estado federal brasileiro'))return [[18,33]];
if(n==='administracao publica')return [[37,43]];
if(n==='disposicoes gerais'&&p.includes('administracao publica'))return [[37,38]];
if(n==='servidores publicos')return [[39,41]];
if(n.includes('atribuicoes e responsabilidades do presidente'))return [[84,86]];
if(n==='estrutura'&&p.includes('poder legislativo'))return [[44,47]];
if(n==='funcionamento e atribuicoes')return [[48,58]];
if(n==='processo legislativo')return [[59,69]];
if(n.includes('fiscalizacao contabil'))return [[70,75]];
if(n.includes('comissoes parlamentares de inquerito'))return [[58,58]];
if(n==='disposicoes gerais'&&p.includes('poder judiciario'))return [[92,100]];
if(n==='orgaos do poder judiciario')return [[92,126]];
if(n==='ministerio publico')return [[127,130]];
if(n==='advocacia publica')return [[131,132]];
if(n==='defensoria publica')return [[134,135]];
if(n==='funcoes essenciais a justica')return [[127,135]];
if(n==='principio da separacao dos poderes')return [[2,2]];
if(n.includes('estrutura e competencias basicas dos poderes'))return [[44,126]];
if(n==='saude'&&p.includes('ordem social'))return [[196,200]];
return null;}
var refreshTarget1812=null;
function cfApply1812(){let src=(master182().get('cf')||[]).filter(t=>path52(t).some(v=>/^crfb\b|^constituicao federal\b/i.test(norm61(v)))&&!path52(t).some(v=>/adct/i.test(v)));if(!src.length)return 0;let changes=0;for(let c of s.contests.filter(c=>c.independent18&&(!window.refreshTarget1812||c.id===window.refreshTarget1812))){let rows=c.program96||[],original=rows.filter(r=>r.num),used=new Set();for(let r of original){let ranges=cfRange1812(r,original);if(!ranges)continue;let parent=r.ids.map(topicById).find(t=>t&&!t.article182);if(!parent)continue;for(let a of src){let art=art182(a.t),n=parseInt(art);if(!ranges.some(([lo,hi])=>n>=lo&&n<=hi))continue;let t=s.topics.find(t=>t.contestId===c.id&&t.lawKey182==='cf'&&t.article182===art&&t.d===parent.d);if(!t){t={id:uid16(),d:parent.d,t:a.t,done:!!a.done,q:false,reviews:[],contestId:c.id,lawKey182:'cf',article182:art};setPath52(t,path52(a).slice());s.topics.push(t);changes++}used.add(t.id);let path=[...r.p,...path52(a).slice(1),a.t];let before=rows.length;record96(c,{section:r.section,d:r.d,originalDisc:r.originalDisc,p:path,num:''},t.id);if(rows.length!==before)changes++;if(!(c.linked||[]).includes(t.id)){(c.linked??=[]).push(t.id);changes++}}}if(used.size){c.cfScope1812=[...used];}}
return changes;}
const cfRows1812=rows96;rows96=function(c){let rows=cfRows1812(c);if(!c.cfScope1812?.length)return rows;return rows.filter(r=>!(norm61(r.d)==='direito constitucional'&&!r.num&&r.ids.every(id=>topicById(id)?.lawKey182==='cf')&&/^constituicao da republica federativa do brasil de 1988$/i.test(norm61(r.p[0]))&&/^titulo /i.test(norm61(r.p[1]||''))))};
const cfScopeOld1812=scopeTopic95;scopeTopic95=function(t){let c=scopeContest95();if(c?.cfScope1812?.length&&t.contestId===c.id&&t.lawKey182==='cf'&&norm61(names[t.d])==='direito constitucional'&&!c.cfScope1812.includes(t.id))return false;return cfScopeOld1812(t)};
const cfExpandOld1812=expand186;expand186=function(notify=true){let n=cfExpandOld1812(false)+cfApply1812();persist16();if(notify){render();notify21(n+' referências atualizadas. Histórico preservado.')}return n};
let cfLast1812=null;const cfRenderOld1812=flow21.current("render");flow21.use("render","95-3883",function(){if(cfLast1812!==s){cfLast1812=s;if(cfApply1812())persist16()}return cfRenderOld1812()});render();

