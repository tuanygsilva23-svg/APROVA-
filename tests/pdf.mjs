import "../vendor/compat.js"
import fs from 'node:fs'
import assert from 'node:assert/strict'
globalThis.DOMMatrix??=class {}
globalThis.ImageData??=class {}
globalThis.Path2D??=class {}
const pdf=await import('../vendor/pdf.min.mjs')
pdf.GlobalWorkerOptions.workerSrc=new URL('../vendor/pdf.worker.min.mjs',import.meta.url).href
const file=await pdf.getDocument({data:new Uint8Array(fs.readFileSync(process.argv[2])),useSystemFonts:true}).promise
let found=false
for(let i=1;i<=Math.min(5,file.numPages);i++){
 const text=(await (await file.getPage(i)).getTextContent()).items.map(i=>i.str).join(' ')
 if(/Receita\s+Federal/i.test(text))found=true
}
assert(found)
console.log('Texto Receita Federal encontrado. Páginas:',file.numPages)
await file.destroy()
