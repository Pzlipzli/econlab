import test from 'node:test'
import assert from 'node:assert/strict'
import {createRenderer} from 'vue'
import {useTownCamera} from './useTownCamera.js'
import {boundedCamera,limits} from './townCameraMath.js'
test('pointer gestures spring back after edge drag, pinch overshoot, cancellation and resize',()=>{
 const old={window:globalThis.window,ResizeObserver:globalThis.ResizeObserver,requestAnimationFrame:globalThis.requestAnimationFrame,cancelAnimationFrame:globalThis.cancelAnimationFrame};let resize;const frames=new Map();let id=0,now=performance.now();globalThis.window={addEventListener(){},removeEventListener(){}};globalThis.ResizeObserver=class{constructor(cb){resize=cb}observe(){}disconnect(){}};globalThis.requestAnimationFrame=fn=>{frames.set(++id,fn);return id};globalThis.cancelAnimationFrame=i=>frames.delete(i)
 const renderer=createRenderer({insert(){},remove(){},createElement:()=>({}),createText:()=>({}),createComment:()=>({}),setText(){},setElementText(){},parentNode(){},nextSibling(){},patchProp(){}});let cam;const surface={clientWidth:1000,clientHeight:700,getBoundingClientRect:()=>({left:0,top:0}),setPointerCapture(){}};const app=renderer.createApp({setup(){cam=useTownCamera();cam.viewport.value=surface;return ()=>null}});app.mount({})
 const event=(id,x,y,type='pointermove')=>({pointerId:id,clientX:x,clientY:y,pointerType:'touch',type});const run=()=>{for(let i=0;frames.size&&i<1200;i++){now+=16;const tasks=[...frames.values()];frames.clear();tasks.forEach(fn=>fn(now))}assert.equal(frames.size,0,'spring comes to rest');const c={...cam.offset.value,zoom:cam.zoom.value},b=boundedCamera(c,surface.clientWidth,surface.clientHeight);for(const k of ['x','y','zoom'])assert.ok(Math.abs(c[k]-b[k])<.001)}
 try{
 cam.centerOn({x:300,y:200});run()
 cam.down(event(1,100,100));cam.move(event(1,1200,900));assert.equal(cam.moved.value,true);assert.ok(cam.offset.value.x<1100);cam.up(event(1,1200,900,'pointerup'));run()
 cam.down(event(1,400,300));cam.down(event(2,410,300));cam.move(event(2,1000,300));assert.ok(cam.zoom.value>3&&cam.zoom.value<3.55);cam.up(event(2,1000,300,'pointerup'));cam.up(event(1,400,300,'pointercancel'));run();assert.equal(cam.zoom.value,3)
 cam.centerOn({x:600,y:700});run();assert.deepEqual(cam.offset.value,{x:-1300,y:-1750})
 cam.centerOn({x:40,y:25});run();assert.deepEqual(cam.offset.value,{x:0,y:0})
 cam.down(event(1,100,300));cam.down(event(2,1100,300));cam.move(event(2,101,300));assert.ok(cam.zoom.value<limits(surface.clientWidth,surface.clientHeight).min);cam.up(event(2,101,300,'pointerup'));cam.up(event(1,100,300,'pointerup'));run()
 surface.clientWidth=360;surface.clientHeight=420;resize();run()
 }finally{app.unmount();Object.assign(globalThis,old)}
})
