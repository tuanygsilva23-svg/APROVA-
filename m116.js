
(()=>{
const original=group115
group115=function(t,c){
 const id=original(t,c)
 if(id!=='other'||kind115(t.d)!=='port'||Object.hasOwn(c.assign,root115(t)))return id
 const k=root115(t),v=norm61(t.t)
 let i=/estrutura morfossintatica/.test(k)?3:/tipos e generos textuais/.test(k)?0:-1
 if(k==='conteudos complementares')i=/^fonetica/.test(v)?1:/^morfologia/.test(v)?2:/^sintaxe/.test(v)?3:/^redacao oficial/.test(v)?5:/^(semantica|tipos de textos|producao e interpretacao|intertextualidade|citacoes)/.test(v)?0:-1
 return c.groups.some(g=>g.id==='a'+i)?'a'+i:id
}
window.audit206=function(){
 const d=document.createElement('dialog')
 d.style.cssText='width:min(680px,90vw);max-height:80vh;padding:18px;color:#102944;border:0;border-radius:12px'
 d.innerHTML='<button style="float:right">Fechar</button><b>Conferir Edital Mestre</b><p>Escolha um backup JSON anterior para comparar pelo identificador. Nada será importado. Itens com outro identificador podem ter sido recriados.</p><input type="file" accept=".json"><p role="status"></p><input type="search" placeholder="Buscar assunto ou disciplina" style="width:100%"><section></section>'
 document.body.append(d);d.onclose=()=>d.remove();d.querySelector('button').onclick=()=>d.close()
 const [file,q]=d.querySelectorAll('input'),out=d.querySelector('section'),status=d.querySelector('[role=status]')
 const live=s.topics.filter(t=>!t.contestId),by=new Map(live.filter(t=>t.id).map(t=>[t.id,t]))
 let missing=[]
 function show(){
 const groups=new Map()
 for(const t of [...missing,...live]){
 const old=missing.includes(t),name=(old?'Verificar no backup · ':'')+(old?t.label:names[t.d]) 
 const line=[old?'':macro116(t),...path52(t),t.t].filter(Boolean).join(' › ')
 if(!norm61(name+' '+line).includes(norm61(q.value)))continue
 if(!groups.has(name))groups.set(name,[])
 groups.get(name).push(line)
 }
 out.innerHTML=[...groups].map(([n,a])=>'<details><summary style="padding:8px;cursor:pointer">'+esc(n)+' · '+a.length+'</summary>'+a.map(v=>'<p>'+esc(v)+'</p>').join('')+'</details>').join('')||'Nenhum resultado.'
 }
 status.textContent=live.length+' conteúdos atuais';q.oninput=show;show()
 file.onchange=async()=>{
 if(!file.files.length)return
 try{
 const b=JSON.parse(await file.files[0].text())
 const rows=b.topics.filter(t=>!t.contestId)
 if(!rows.length||rows.some(t=>typeof t.t!=='string'))throw Error()
 missing=rows.filter(t=>!by.has(t.id)).map(t=>({...t,label:b.discNames100?.[t.d]||b.names?.[t.d]||names[t.d]||'Disciplina '+t.d}))
 const renamed=rows.filter(t=>by.has(t.id)&&by.get(t.id).t!==t.t).length
 status.textContent=live.length+' atuais · '+rows.length+' no backup · '+missing.length+' sem ID correspondente · '+renamed+' com título alterado'
 }catch{missing=[];status.textContent='Não foi possível comparar. Selecione um backup JSON completo do APROVA+.'}
 q.value='';show()
 }
 d.showModal()
}
let manual=false,seq=0,blocked=false
for(const event of ['click','submit','change','drop'])document.addEventListener(event,e=>{
 if(event==='click'&&!e.target.closest?.('button,[onclick],input,[role=button],a'))return
 manual=true;blocked=false;const n=++seq
 setTimeout(()=>{if(n===seq)manual=false},0)
},true)
const notice=message1838
message1838=function(...args){blocked=true;return notice.apply(this,args)}
const write=storage187.write
let revision=0
storage187.write=function(data){
 const before=storage187.read(),result=write.call(this,data)
 if(!manual||feedbackActive1837||before===data||result===false)return result
 const token=++revision
 Promise.resolve().then(async()=>{
 if(token!==revision||blocked||feedbackActive1837)return
 feedbackActive1837=true
 let d,ok=false
 try{
 d=feedback1837('Salvando alterações…')
 await paint1837()
 await new Promise(r=>setTimeout(r,340))
 ok=await storage187.flush(data)
 if(ok&&d.open){feedback1837('Alterações salvas',true);await new Promise(r=>setTimeout(r,850))}
 }catch(err){console.error(err)}
 finally{if(d?.open)d.close();feedbackActive1837=false}
 if(!ok)message1838('Não foi possível confirmar a gravação. Confira os dados antes de fechar.')
 })
 return result
}
})()
