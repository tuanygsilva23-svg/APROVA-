function backupChoice11(message,action,saveFile=backup,remote=false){
 return new Promise(resolve=>{
  if(document.getElementById('purgeDialog113'))return resolve(false)
  const d=document.createElement('dialog')
  d.id='purgeDialog113'
  d.className='message1838'
  d.setAttribute('aria-labelledby','purgeTitle113')
  d.innerHTML='<header><b id="purgeTitle113">Confirmar alteração</b><button type="button" data-choice="cancel" aria-label="Fechar">×</button></header><section><div><p></p><strong></strong></div></section><footer class="actions113"><button type="button" data-choice="backup"></button><button type="button" class="danger113" data-choice="skip"></button><button type="button" data-choice="cancel" autofocus>Cancelar</button></footer>'
  d.querySelector('p').textContent=message
  d.querySelector('strong').textContent=remote?'Baixar a versão remota antes de substituí-la?':'Deseja baixar uma cópia dos dados atuais?'
  d.querySelector('[data-choice="backup"]').textContent=(remote?'Baixar cópia remota e ':'Gerar backup e ')+action.toLowerCase()
  d.querySelector('[data-choice="skip"]').textContent=action+' sem baixar backup'
  document.body.append(d)
  let ended=false
  function finish(yes){
   if(ended)return
   ended=true;d.close();d.remove();resolve(yes)
  }
  d.addEventListener('cancel',e=>{e.preventDefault();finish(false)})
  d.addEventListener('close',()=>finish(false))
  d.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   if(ended)return
   if(b.dataset.choice==='skip')return finish(true)
   if(b.dataset.choice!=='backup')return finish(false)
   try{saveFile();finish(true)}
   catch(e){finish(false);notify21('Não foi possível iniciar o download. Operação cancelada.')}
  })
  d.showModal()
  d.querySelector('button[autofocus]').focus()
 })
}
function confirmPurge113(message,backupFn=storage108Backup){
 return backupChoice11(message,'Excluir',backupFn)
}
async function purgeBranch113(i){const a=(s.archive106||[])[i];if(!a)return;if(s.timer)return notify21('Finalize o cronômetro antes de excluir.');if(!await confirmPurge113('Excluir definitivamente o grupo “'+a.name+'” e seus '+a.rows.length+' conteúdos arquivados? Os registros de horas e questões serão preservados. O grupo não poderá ser restaurado sem backup.'))return;if(!(s.archive106||[]).includes(a))return;const old=s.archive106;s.archive106=old.filter(x=>x!==a);if(!persist16()){s.archive106=old;return}render()}
