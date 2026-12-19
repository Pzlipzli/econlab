import test from 'node:test'
import assert from 'node:assert/strict'
import {handleSettings,readConfig} from '../server/settings.js'
test('Settings are encrypted, private to each identity, write-only, replaceable and removable',async()=>{
 const rows=new Map(),env={SETTINGS_ENCRYPTION_KEY:btoa('12345678901234567890123456789012'),DEEPSEEK_API_KEY:'default-test',BUCKET:{get:async k=>rows.has(k)?{json:async()=>JSON.parse(rows.get(k))}:null,put:async(k,v)=>rows.set(k,v),delete:async k=>rows.delete(k)}}
 const req=(method,uid='alice',body,origin='https://test.site')=>new Request('https://test.site/api/model-settings',{method,headers:{'oai-authenticated-user-id':uid,origin,'content-type':'application/json'},...(body?{body:JSON.stringify(body)}:{})})
 assert.equal((await handleSettings(req('PUT','',{}),env)).status,401)
 assert.equal((await handleSettings(req('PUT','alice',{},'https://evil.test'),env)).status,403)
 assert.equal((await handleSettings(req('PUT','alice',{model:'deepseek-flash',apiKey:'test-private-key-12345'}),env)).status,200)
 assert(![...rows.values()][0].includes('test-private-key'))
 assert.equal((await readConfig('alice',env)).apiKey,'test-private-key-12345')
 assert.equal((await readConfig('bob',env)).apiKey,'default-test')
 const meta=await (await handleSettings(req('GET'),env)).json();assert(!('apiKey' in meta));assert(meta.custom)
 await handleSettings(req('PUT','alice',{model:'deepseek-v4-pro',apiKey:''}),env)
 assert.equal((await readConfig('alice',env)).apiKey,'test-private-key-12345')
 await handleSettings(req('PUT','alice',{model:'deepseek-v4-pro',apiKey:'replacement-key-12345'}),env)
 assert.equal((await readConfig('alice',env)).apiKey,'replacement-key-12345')
 await handleSettings(req('DELETE'),env);assert.equal((await readConfig('alice',env)).custom,false)
})
