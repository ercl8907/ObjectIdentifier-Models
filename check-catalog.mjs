import fs from 'node:fs'
import assert from 'node:assert/strict'
const {schema,models}=JSON.parse(fs.readFileSync(new URL('./catalog.json',import.meta.url)))
assert.equal(schema,1)
assert.ok(models.length>0 && models.length<=60)
const ids=new Set()
for(const m of models){
  assert.match(m.id,/^[a-z0-9][a-z0-9-]{0,47}$/)
  assert.ok(!ids.has(m.id)); ids.add(m.id)
  assert.match(m.repo,/^[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\/[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/)
  assert.match(m.revision,/^[0-9a-f]{40}$/)
  assert.ok(m.name.trim().length && m.name.length<=80 && m.description.length<=140)
  assert.deepEqual(m.files.map(f=>f.role).sort(),['language','vision'])
  assert.notEqual(m.files[0].name,m.files[1].name)
  for(const f of m.files){
    assert.match(f.name,/^[a-zA-Z0-9_][a-zA-Z0-9_.-]{0,159}\.gguf$/)
    assert.ok(Number.isSafeInteger(f.bytes) && f.bytes>0 && f.bytes<=16000000000)
    assert.match(f.sha256,/^[0-9a-f]{64}$/)
    if(process.argv.includes('--remote')){
      const r=await fetch('https://huggingface.co/'+m.repo+'/resolve/'+m.revision+'/'+f.name,{headers:{Range:'bytes=0-3'}})
      assert.equal(r.status,206)
      assert.equal(r.headers.get('content-range'),'bytes 0-3/'+f.bytes)
      assert.equal(await r.text(),'GGUF')
    }
  }
  console.log(m.id,m.files.reduce((s,f)=>s+f.bytes,0),'bytes')
}
