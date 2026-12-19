export const bankSceneAssets=scene=>[
 ...['olivia','maya','noah','eric'].flatMap(name=>[`/assets/shop-interior/${name}.png`,`/assets/shop-interior/${name}-walk.png`]),
 '/assets/story-props/plant.png',
 ...({bank:['/assets/story-props/atm.png','/assets/story-props/bench.png'],bakery:['/assets/shop-interior/bread.png','/assets/story-props/crate.png'],workshop:['/assets/story-props/tools.png','/assets/story-props/shelf.png']}[scene]||[])
]
export const townSceneAssets=(room,outside,sprites)=>[...(outside?['/assets/town-v3/exterior-map.png','/assets/town-v3/creek-gazette.png']:[`/assets/town-interiors/${room}.png`]),...new Set(sprites)]

// Keep decoded images alive for the current page. Failed requests are never cached.
export function createSceneImageCache(makeImage=()=>new Image(),timeoutMs=20000){
 const cache=new Map()
 function load(url){
  if(cache.has(url))return cache.get(url)
  const promise=new Promise((resolve,reject)=>{
   const img=makeImage();let settled=false
   const finish=error=>{if(settled)return;settled=true;clearTimeout(timer);img.onload=null;img.onerror=null;if(error)reject(error);else resolve(img)}
   const timer=setTimeout(()=>finish(new Error('Image load timed out')),timeoutMs)
   img.onload=async()=>{try{if(!img.naturalWidth)throw Error('Empty image');if(img.decode)await img.decode();finish()}catch{finish(new Error('Image decode failed'))}}
   img.onerror=()=>finish(new Error('Image request failed'))
   img.src=url
  })
  cache.set(url,promise)
  promise.catch(()=>{if(cache.get(url)===promise)cache.delete(url)})
  return promise
 }
 return {load}
}
export async function loadSceneImages(urls,load,progress=()=>{}){
 const unique=[...new Set(urls.filter(Boolean))];let completed=0
 progress(0,unique.length)
 const results=await Promise.allSettled(unique.map(async url=>{await load(url);progress(++completed,unique.length)}))
 if(results.some(r=>r.status==='rejected'))throw Error('Scene images unavailable')
 return unique.length
}
