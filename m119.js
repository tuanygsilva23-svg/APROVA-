
function count212(value,metric=false){
 const str=String(value)
 if(!/\d{4}/.test(str))return str
 return str.replace(/(?<![\p{L}\d_])([1-9]\d{3,})(?![\d_\p{L}])/gu,(n,_,i)=>{
 const left=str.slice(0,i),right=str.slice(i+n.length)
 if(/(?:lei|lc|decreto|resolução|portaria|norma|edital|n[º°])[^/]{0,45}\/\s*$/iu.test(left)||/\d{1,3}\.\d{3}\/$/.test(left)||/[\d][.,:]$|(?:lei|lc|decreto|resolução|art\.?|n[º°o.]|ano|edital|concurso|prova|versão|código|questão nº|cf|crfb)\s*$/iu.test(left)||/^[.:]\d|^[-/]\d{2}([-/]\d{2})?(?!\d)|^[º°]/.test(right)||/\d{2}[-/]\d{2}[-/]$/.test(left))return n
 if(!metric&&!/^\s*(?:conteúdos?|questões|acertos?|erros?|horas?|dias?|itens|artigos?|registros?|tópicos?|estudados?|pontos?|revisões|disciplinas?|anotações|sessões|minutos?|%|\/\s*\d)/i.test(right)&&!/(?:total|meta|questões|acertos|erros|conteúdos|registros|itens|pontos|estudados|pendentes|finalizados|revisões|horas|artigos|disciplinas|tópicos)\s*[:·]?\s*$|\d\s*\/\s*$/i.test(left))return n
 return n.replace(/\B(?=(\d{3})+(?!\d))/g,'.')
 })
}
(()=>{
 const metrics='.metric,.kpi-target,.kpi-caption,.m164metrics h2,#questions201,.kpi strong,.stats strong,.stats b,.matrixbar18 + small'
 const update=n=>{
  if(!n?.parentElement?.matches(metrics)||n.parentElement.closest('textarea,[contenteditable],input,select'))return
  if(!/^[0-9.,% /]+$/.test(n.data))return
  const v=count212(n.data,true)
  if(v!==n.data)n.data=v
 }
 new MutationObserver(ms=>{for(const m of ms){
  if(m.type==='characterData')update(m.target)
  for(const el of m.addedNodes){
   if(el.nodeType===3)update(el)
   else if(el.nodeType===1){
    if(el.matches(metrics))el.childNodes.forEach(update)
    for(const item of el.querySelectorAll(metrics))item.childNodes.forEach(update)
   }
  }
 }}).observe(document.body,{childList:true,subtree:true,characterData:true})
})()
