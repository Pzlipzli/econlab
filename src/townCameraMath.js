import {mapSize} from './townExterior.js'
export const clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
export function limits(w,h){return {min:Math.min(w/mapSize.width,h/mapSize.height)*.96,max:3}}
export function boundAxis(value,view,world){return world<=view?(view-world)/2:clamp(value,view-world,0)}
export function boundedCamera(c,w,h){const l=limits(w,h),zoom=clamp(c.zoom,l.min,l.max);return {zoom,x:boundAxis(c.x,w,mapSize.width*zoom),y:boundAxis(c.y,h,mapSize.height*zoom)}}
export function rubber(value,bound,length=100){const d=value-bound;return bound+Math.sign(d)*length*(1-1/(Math.abs(d)/length+1))}
export function zoomAround(c,next,x,y){const ratio=next/c.zoom;return {zoom:next,x:x-(x-c.x)*ratio,y:y-(y-c.y)*ratio}}
