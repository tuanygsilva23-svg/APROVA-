
async function refreshLinks1812(i=null){
 let c=i===null?null:s.contests[i];if(i!==null&&!c)return;
 if(!await ask18(c?'Atualizar vínculos deste concurso com o Edital Mestre? O histórico será preservado.':'Atualizar vínculos de todos os concursos com o Edital Mestre? O histórico será preservado.'))return;
 let snapshot=JSON.stringify(s),n=0;
 try{window.refreshTarget1812=c?.id||null;n=expand186(false);if(!persist16())throw Error('Falha ao salvar');}
 catch(e){Object.assign(s,JSON.parse(snapshot));persist16();notify21('Não foi possível concluir a atualização: '+e.message);return;}
 finally{window.refreshTarget1812=null;}
 render();notify21(n+' referências acrescentadas. Nenhum concurso foi excluído.');
}
const refreshEd1812=edital96;edital96=function(c,i){return refreshEd1812(c,i).replace('<div id="preview61"></div>',`<div class="line" style="margin:8px 0"><button class="refresh1813 individual1813" title="Atualizar vínculos com o Edital Mestre" onclick="refreshLinks1812(${i})">↻ Atualizar vínculos</button></div><div id="preview61"></div>`)};
const refreshRender1812=flow21.current("render");flow21.use("render","96-1083",function(){refreshRender1812();if(![7,9,10].includes(page))return;let v=$('view');if(!v||$('refreshAll1812'))return;let b=document.createElement('button');b.id='refreshAll1812';b.className='refresh1813 geral1813';b.textContent='↻ Atualizar tudo';b.title='Reprocessar referências de todos os concursos';b.onclick=()=>refreshLinks1812();let h=v.querySelector('h1,h2');if(h)h.after(b);else v.prepend(b);});render();
