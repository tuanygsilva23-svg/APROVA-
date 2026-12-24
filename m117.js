
(()=>{
const original=catalog21("original")
const path=path52
path52=function(t){
 const p=path(t)
 if(t.contestId||t.d!==0||kind115(0)!=='port'||s.macros115?.[0]?.assign?.[norm61(p[0])]!=null)return p
 if(p.length===2&&p[0]==='Conteúdos complementares'&&p[1]===t.t)return [t.t]
 if(p.length===1&&p[0]==='Domínio da estrutura morfossintática do período'&&t.t==='Emprego das classes de palavras')return ['Morfologia']
 if(p.length===1&&p[0]==='Domínio dos mecanismos de coesão textual'&&t.t==='Emprego de tempos e modos verbais')return ['Morfologia']
 return p
}
const classify=group115
group115=function(t,c){
 const id=classify(t,c),k=root115(t)
 if(id!=='other'||t.d!==0||Object.hasOwn(c.assign,k))return id
 const n=/^(tipos |organizacao e estrutura|intertextualidade|citacoes|literatura)/.test(k)?0:/^(variacao|1\s*gramatica|1\.gramatica)/.test(k)?4:-1
 return c.groups.some(g=>g.id==='a'+n)?'a'+n:id
}
function match(t){return s.topics.find(x=>!x.contestId&&(x.id===t.id||x.baseIds?.includes(t.id)||(x.d===t.d&&norm61(x.t)===norm61(t.t))))}
window.old208=function(){
 const d=document.createElement('dialog')
 d.style.cssText='width:min(740px,92vw);max-height:82vh;padding:18px;color:#102944;border:0;border-radius:12px'
 const rows=original.map((t,i)=>({t,i,x:match(t)}))
 d.innerHTML='<button style="float:right">Fechar</button><b>Acervo original · 16.87</b><p>Abra uma disciplina para consultar os grupos antigos e a localização atual. Confira se o assunto já existe em outra lei ou com outro nome antes de recuperar. A recuperação inclui o texto original sem histórico de estudo.</p>'+Array.from(new Set(original.map(t=>t.d))).map(n=>{
 const list=rows.filter(r=>r.t.d===n)
 let last=null
 return '<details '+(n===0?'open':'')+'><summary style="padding:9px;background:#edf2f6;margin:4px 0;cursor:pointer">'+esc(names[n])+' · '+list.filter(r=>r.x).length+'/'+list.length+' localizados</summary>'+list.map(({t,i,x})=>{
 let h=last!==t.group?'<p><b>'+esc(t.group||'Sem grupo')+'</b></p>':''
 last=t.group
 return h+'<label style="display:block;padding:5px;border-bottom:1px solid #eee">'+(x?'✓ ':t.id==='base-55fa67345f3618d0'?'Exclusão mantida · ':'<input type="checkbox" value="'+i+'"> ')+esc(t.t)+(x?'<small style="display:block;color:#456">'+esc([macro116(x),...path52(x)].filter(Boolean).join(' › '))+'</small>':'')+'</label>'
 }).join('')+'</details>'
 }).join('')+'<button style="position:sticky;bottom:0;background:#102944;color:white">Recuperar selecionados</button>'
 document.body.append(d);d.onclose=()=>d.remove()
 d.querySelector('button').onclick=()=>d.close()
 const btn=d.lastElementChild
 btn.onclick=async()=>{
 const chosen=[...d.querySelectorAll('input:checked')].map(e=>original[+e.value]).filter(t=>!match(t)&&t.id!=='base-55fa67345f3618d0')
 if(!chosen.length){btn.textContent='Marque um item ausente';return}
 if(!await backupChoice11('Recuperar '+chosen.length+' item(ns) no Mestre?','Recuperar'))return
 d.close()
 await progress18('Recuperando conteúdos…','Conteúdos recuperados',async()=>{
 const old=s.deletedTopics,sz=s.topics.length
 try{
 for(const t of chosen)if(!match(t))s.topics.push({...t,baseIds:[t.id],path52:[t.group||t.t]})
 s.deletedTopics=(old||[]).filter(id=>!chosen.some(t=>t.id===id))
 const data=JSON.stringify(s);storage187.write(data)
 if(!await storage187.flush(data))throw Error()
 render();return true
 }catch(e){s.topics.length=sz;s.deletedTopics=old;persist16();notify21('Não foi possível concluir. Confira o backup anterior.');return false}
 })
 }
 d.showModal()
}
})()
