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

// Frame-rate independent tracking; called only when the actor actually changes position.
export function trackPoint(current,target,seconds){
 const a=1-Math.exp(-Math.max(0,seconds)/.065)
 const next={x:current.x+(target.x-current.x)*a,y:current.y+(target.y-current.y)*a}
 return Math.hypot(target.x-next.x,target.y-next.y)<.15?{x:target.x,y:target.y}:next
}
