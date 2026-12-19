import test from 'node:test'
import assert from 'node:assert/strict'
import {boundedCamera,limits,rubber,zoomAround} from './townCameraMath.js'
import {roadSegments,streetEdges,streetNodes,mapSize,riverBanks} from './townExterior.js'
test('camera returns to bounds after excessive pan or zoom, including narrow screens',()=>{for(const [w,h] of [[1100,700],[360,420]]){const l=limits(w,h);const tiny=boundedCamera({x:9999,y:-9999,zoom:.001},w,h);assert.equal(tiny.zoom,l.min);assert.equal(tiny.x,(w-mapSize.width*l.min)/2);assert.equal(tiny.y,(h-mapSize.height*l.min)/2);assert.deepEqual(boundedCamera({x:9999,y:-99999,zoom:10},w,h),{x:0,y:h-mapSize.height*3,zoom:3})}})
test('zoom keeps the touched world point fixed and elastic resistance is bounded',()=>{const c={x:-240,y:-100,zoom:1},n=zoomAround(c,2,300,200);assert.equal((300-c.x)/c.zoom,(300-n.x)/n.zoom);assert.equal((200-c.y)/c.zoom,(200-n.y)/n.zoom);assert.ok(rubber(10000,0)<100);assert.ok(rubber(-10000,0)>-100);assert.equal(rubber(0,0),0)})
test('all roads are orthogonal and the riverside district has the single main bridge in the sketch',()=>{for(const [a,b] of streetEdges)assert.ok(streetNodes[a][0]===streetNodes[b][0]||streetNodes[a][1]===streetNodes[b][1]);assert.equal(roadSegments.filter(s=>s.a[0]<riverBanks.west&&s.b[0]>riverBanks.east).length,1);assert.equal(roadSegments.filter(s=>s.main).length,2)})
