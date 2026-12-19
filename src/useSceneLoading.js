import {ref,watch,nextTick,onBeforeUnmount} from 'vue'
import {createSceneImageCache,loadSceneImages} from './sceneAssets.js'
const images=createSceneImageCache()
const paint=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
export function useSceneLoading(assets,sceneKey=()=>null){
 const sceneRevision=ref(0),sceneLoading=ref(true),sceneLoaded=ref(0),sceneTotal=ref(0),sceneError=ref(false)
 let request=0,disposed=false
 async function retryScene(){
  const own=++request,urls=[...assets.value]
  sceneLoading.value=true;sceneError.value=false;sceneLoaded.value=0;sceneTotal.value=new Set(urls).size
  try{
   await nextTick()
   const shownAt=performance.now()
   await loadSceneImages(urls,url=>images.load(url),(done,total)=>{if(own===request&&!disposed){sceneLoaded.value=done;sceneTotal.value=total}})
   // Vue has mounted the destination behind the cover; give decoded SVG/IMG layers
   // a rendering opportunity before showing them. A newer destination owns the cover.
   if(own!==request||disposed)return
   sceneRevision.value++
   await nextTick()
   // Keep even cached transitions visible for 0.8 s. The percentage still
   // reports decoded assets, independently of this minimum display time.
   const remaining=800-(performance.now()-shownAt)
   if(remaining>0)await new Promise(resolve=>setTimeout(resolve,remaining))
   await paint()
   if(own===request&&!disposed)sceneLoading.value=false
  }catch{if(own===request&&!disposed)sceneError.value=true}
 }
 // Batch chapter/index and room/outside updates before reading destination assets;
 // the pre-render watcher still covers the new scene before Vue paints it.
 watch([()=>assets.value.join('\n'),sceneKey],retryScene,{immediate:true,flush:'pre'})
 onBeforeUnmount(()=>{disposed=true;request++})
 return {sceneLoading,sceneLoaded,sceneTotal,sceneError,sceneRevision,retryScene}
}
