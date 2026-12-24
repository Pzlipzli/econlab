import {mapSize} from './townExterior.js'
import {clamp} from './townCameraMath.js'

// Keep the actor readable rather than shrinking the entire town into the stage.
export function followView(point,width,height){
 const w=Math.max(1,width),h=Math.max(1,height)
 const fit=Math.min(w/mapSize.width,h/mapSize.height)
 const scale=Math.max(.85,fit*2.8,w/mapSize.width,h/mapSize.height)
 const vw=w/scale,vh=h/scale
 return {x:clamp(point.x-vw/2,0,mapSize.width-vw),y:clamp(point.y-24-vh*.55,0,mapSize.height-vh),width:vw,height:vh}
}
