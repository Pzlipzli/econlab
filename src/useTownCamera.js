import {mapSize} from './townExterior.js'
import {ref,onMounted,onBeforeUnmount} from 'vue'
import {boundedCamera,limits,rubber,zoomAround,clamp} from './townCameraMath.js'
export function useTownCamera(){
 const viewport=ref(null),zoom=ref(.4),offset=ref({x:0,y:0}),moved=ref(false)
 const pointers=new Map();let gesture,frame,timer,observer,velocity={x:0,y:0},previous,clickTimer
 const size=()=>({w:viewport.value?.clientWidth||800,h:viewport.value?.clientHeight||600})
 const camera=()=>({zoom:zoom.value,...offset.value})
 const put=c=>{zoom.value=c.zoom;offset.value={x:c.x,y:c.y}}
 function stop(){cancelAnimationFrame(frame);clearTimeout(timer)}
 function fitMap(){stop();const {w,h}=size(),z=limits(w,h).min;put(boundedCamera({zoom:z,x:0,y:0},w,h))}
 function centerOn({x,y}){
  stop()
  const {w,h}=size(),z=zoom.value
  put(boundedCamera({zoom:z,x:w/2-x*z,y:h/2-y*z},w,h))
 }
 function settle(inertia=false){stop();const initial=size(),zoomTarget=boundedCamera(camera(),initial.w,initial.h).zoom;const v={x:inertia?clamp(velocity.x*.45,-900,900):0,y:inertia?clamp(velocity.y*.45,-900,900):0,zoom:0};let last=performance.now();const animate=now=>{const dt=Math.min((now-last)/1000,.025);last=now;const c=camera(),{w,h}=size(),target=boundedCamera(c,w,h);target.zoom=zoomTarget;let active=false
 for(const k of ['x','y','zoom']){const delta=target[k]-c[k];if(Math.abs(delta)>(k==='zoom'?.0001:.05)){v[k]+=(delta*220-v[k]*26)*dt}else v[k]*=Math.exp(-10*dt);c[k]+=v[k]*dt;if(Math.abs(delta)>(k==='zoom'?.0001:.08)||Math.abs(v[k])>(k==='zoom'?.001:2))active=true}
 put(c);if(active)frame=requestAnimationFrame(animate);else put(boundedCamera({...c,zoom:zoomTarget},w,h))};frame=requestAnimationFrame(animate)}
 function scaleAt(f,x,y){stop();const {w,h}=size();x??=w/2;y??=h/2;const c=camera(),l=limits(w,h),raw=c.zoom*f,b=clamp(raw,l.min,l.max),next=rubber(raw,b,b*.16);put(zoomAround(c,next,x,y));timer=setTimeout(()=>settle(),140)}
 function wheel(e){e.preventDefault();if(pointers.size)return;const r=viewport.value.getBoundingClientRect();scaleAt(Math.exp(-clamp(e.deltaY*(e.deltaMode===1?16:1),-100,100)*.0014),e.clientX-r.left,e.clientY-r.top)}
 function resetGesture(){const ps=[...pointers.values()];gesture={camera:camera(),center:{x:ps.reduce((s,p)=>s+p.x,0)/ps.length,y:ps.reduce((s,p)=>s+p.y,0)/ps.length},distance:ps.length>1?Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y):0};previous={...offset.value,t:performance.now()};velocity={x:0,y:0}}
 function local(e){const r=viewport.value.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}}
 function down(e){if(e.pointerType==='mouse'&&e.button!==0)return;stop();clearTimeout(clickTimer);if(!pointers.size)moved.value=false;pointers.set(e.pointerId,local(e));if(pointers.size>1)moved.value=true;resetGesture()}
 function move(e){if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,local(e));const ps=[...pointers.values()],center={x:ps.reduce((s,p)=>s+p.x,0)/ps.length,y:ps.reduce((s,p)=>s+p.y,0)/ps.length},dx=center.x-gesture.center.x,dy=center.y-gesture.center.y;if(Math.hypot(dx,dy)>4||ps.length>1)moved.value=true;if(!moved.value)return;viewport.value.setPointerCapture(e.pointerId);const {w,h}=size();let c={...gesture.camera};if(ps.length>1&&gesture.distance){const raw=c.zoom*Math.pow(Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y)/gesture.distance,.8),l=limits(w,h),b=clamp(raw,l.min,l.max);c=zoomAround(c,rubber(raw,b,b*.18),gesture.center.x,gesture.center.y)}c.x+=dx*.8;c.y+=dy*.8;
 // Keep scale overshoot visible while calculating translation bounds at that scale.
 const bx=mapSize.width*c.zoom<=w?(w-mapSize.width*c.zoom)/2:clamp(c.x,w-mapSize.width*c.zoom,0),by=mapSize.height*c.zoom<=h?(h-mapSize.height*c.zoom)/2:clamp(c.y,h-mapSize.height*c.zoom,0);c.x=rubber(c.x,bx);c.y=rubber(c.y,by);const now=performance.now(),dt=Math.max((now-previous.t)/1000,.008);velocity={x:(c.x-previous.x)/dt,y:(c.y-previous.y)/dt};previous={x:c.x,y:c.y,t:now};put(c)}
 function up(e){if(!pointers.has(e.pointerId))return;pointers.delete(e.pointerId);if(pointers.size){resetGesture();return}settle(e.type!=='pointercancel'&&performance.now()-previous.t<100);clickTimer=setTimeout(()=>moved.value=false,0)}
 function key(e){const shifts={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]};if(shifts[e.key]){e.preventDefault();stop();offset.value={x:offset.value.x+shifts[e.key][0],y:offset.value.y+shifts[e.key][1]};settle()}else if(['+','=','-'].includes(e.key)){e.preventDefault();scaleAt(e.key==='-'?1/1.16:1.16)}else if(e.key==='Home'){e.preventDefault();fitMap()}}
 onMounted(()=>{fitMap();observer=new ResizeObserver(()=>settle());observer.observe(viewport.value);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up)})
 onBeforeUnmount(()=>{stop();clearTimeout(clickTimer);observer?.disconnect();window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up)})
 return {viewport,zoom,offset,moved,fitMap,centerOn,scaleAt,wheel,down,move,up,key}
}
