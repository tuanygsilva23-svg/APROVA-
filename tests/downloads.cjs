const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const src=fs.readFileSync('src/m047.js','utf8').split('async function purgeBranch113')[0]
let count=0,dialog
function make(){
 const buttons=['backup','skip','cancel'].map(choice=>({dataset:{choice},focus(){}}))
 return dialog={buttons,setAttribute(){},querySelector(){return buttons[2]},querySelectorAll(){return buttons},addEventListener(){},showModal(){},close(){},remove(){}}
}
const ctx={document:{getElementById:()=>null,body:{append(){}},createElement:make},backup:()=>count++,notify21(){}}
vm.runInNewContext(src,ctx)
;(async()=>{
 for(const [choice,allowed,delta] of [['cancel',false,0],['skip',true,0],['backup',true,1]]){
  for(const action of ['Substituir','Mesclar','Excluir','Aplicar vínculos','Recuperar','Enviar']){
   const before=count,result=ctx.backupChoice11('Teste',action)
   assert.equal(count,before)
   const b=dialog.buttons.find(t=>t.dataset.choice===choice)
   b.onclick();b.onclick()
   assert.equal(await result,allowed)
   assert.equal(count-before,delta)
  }
 }
 const result=ctx.confirmPurge113('Teste',()=>{throw Error('falha')})
 dialog.buttons[0].onclick()
 assert.equal(await result,false)
 console.log('OK: cancelar, avançar sem download, um download explícito e falha de exportação')
})()
