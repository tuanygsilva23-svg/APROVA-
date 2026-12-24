
function exportDiagnostic1718(i){
 const d=draft77(i), c=s.contests[i], rows=[...(c.diagnostic22||[]),...(d.rows||[])];
 if(!rows.length)return notify21('Analise o conteúdo do edital antes de exportar.');
 const byId=new Map(s.topics.map(t=>[String(t.id),t]));
 const refs=ids=>(ids||[]).map(id=>{const t=byId.get(String(id));return t?{id,disciplina:names[t.d],caminho:path83(t)}:{id,referenciaAusente:true}});
 const assuntos=rows.map((x,j)=>({ordem:j+1,disciplinaOriginal:x.originalDisc||x.d,disciplinaInterpretada:x.d,disciplinaBase:names[disc75(x.d)]||null,numero:x.num||null,textoOriginal:x.raw||null,caminhoEdital:x.p,secao:x.section||null,salvo:!!x.saved22,classificacao:x.mode==='link'?'Já existentes':x.mode==='pending'?'Correspondências a validar':x.manual79?'Exclusivos confirmados':!masterHas36(x.d)?'Novas disciplinas':'Novos conteúdos',selecionado:!!x.use,confirmacaoManual:!!x.manual79,motivo:x.reason1720||null,vinculos:refs(x.ids),sugestoes:refs(x.suggestions1713)}));
 const contagem={};for(const a of assuntos)contagem[a.classificacao]=(contagem[a.classificacao]||0)+1;
 const data={formato:'aprova-diagnostico-v1',versao:'18.0',concurso:{orgao:c.org||'',cargo:c.role||'',banca:c.board||''},total:assuntos.length,contagem,textoOriginal:d.pdf||d.text||document.getElementById('raw61')?.value||'',assuntos};
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='APROVA-diagnostico-'+String(c.org||'edital').replace(/[^a-zA-Z0-9_-]/g,'_')+'-v18-0.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
