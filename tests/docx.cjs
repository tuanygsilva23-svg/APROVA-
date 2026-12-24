const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const text=fs.readFileSync('src/core.js','utf8')
const read=vm.runInThisContext('('+text.slice(text.indexOf('async function docxXml21'))+')')
;(async()=>{
 for(const path of process.argv.slice(2)){
  const xml=await read(new Blob([fs.readFileSync(path)]))
  assert.match(xml,/Aprova/)
 }
 console.log('OK: leitura DOCX local',process.argv.length-2)
})()
