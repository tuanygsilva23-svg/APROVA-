
// V17.16: contextual index, conservative legal and thematic equivalences.
const disc1716old=disc75;
disc75=function(n){let k=norm61(n), aliases=[[/^gestao de projetos$|^gestao de processos$/,'administracao geral'],[/^organizacao e controle de documentos$|^gestao de documentos$/,'arquivologia']];for(let [re,target] of aliases)if(re.test(k)){let d=names.findIndex((v,i)=>norm61(v)===target&&masterActive121(i));if(d>=0)return d}return disc1716old(n)};
function addMaster1716(){if(s.expansion1716)return;let groups=[['Administração Geral','Gestão de projetos',['Conceitos e fundamentos','Ciclo de vida de projetos','Elaboração, análise e avaliação de projetos','Gerenciamento de escopo, tempo, custos e recursos','Gerenciamento de riscos','Gerenciamento da qualidade','Monitoramento e controle de projetos','Ferramentas de gestão de projetos']],['Arquivologia','Gestão eletrônica de documentos',['Gestão eletrônica de documentos']]];for(let [disc,group,items] of groups){let d=names.findIndex((n,i)=>norm61(n)===norm61(disc)&&masterActive121(i));if(d<0)continue;for(let v of items){if(s.topics.some(t=>!t.contestId&&+t.d===d&&norm1714(t.t)===norm1714(v)&&(v!=='Conceitos e fundamentos'||path52(t).some(p=>/projetos/i.test(p)))))continue;let t={id:uid16(),d,t:v,done:false,q:false,reviews:[]};setPath52(t,[group]);s.topics.push(t)}}s.expansion1716=true;persist16()}
addMaster1716();
const parse1716old=flow21.current("parse75");flow21.use("parse75","67-1410",function(raw){return parse1716old(String(raw).replace(/(\/\d{4}|\bartigos?\s+\d+\s+a\s+\d+)\s*\.\s*(?=\d{1,2}\s+(?:Lei|Decreto|Resolu|CRFB|Processo Administrativo|Transparência|Proteção))/gi,'$1. '))});


