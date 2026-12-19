import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const manifest=JSON.parse(fs.readFileSync('manifest.json','utf8'))
const assemble=process.argv.includes('--assemble')
if(assemble) fs.mkdirSync('assembled',{recursive:true})
for(const file of manifest.files){
  if(!/^[a-zA-Z0-9_-]+\.gguf$/.test(file.name)) throw Error('Unexpected filename')
  const total=createHash('sha256')
  let bytes=0
  const path='assembled/'+file.name
  const out=assemble ? fs.openSync(path+'.tmp','w') : null
  try {
    for(const [i,part] of file.parts.entries()){
      if(part.path!==file.name+'.part'+String(i+1).padStart(3,'0')) throw Error('Unexpected part order')
      const data=fs.readFileSync(part.path)
      if(data.length!==part.bytes || createHash('sha256').update(data).digest('hex')!==part.sha256)
        throw Error('Invalid part '+part.path)
      total.update(data)
      bytes+=data.length
      if(assemble) fs.writeFileSync(out,data)
    }
    if(bytes!==file.bytes || total.digest('hex')!==file.sha256) throw Error('Invalid file '+file.name)
  } finally { if(assemble) fs.closeSync(out) }
  if(assemble) fs.renameSync(path+'.tmp',path)
  console.log('Verified',file.name,bytes,file.parts.length,'parts')
}
