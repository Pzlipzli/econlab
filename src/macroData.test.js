import {test} from 'node:test'
import assert from 'node:assert/strict'
import {reportModel,reportEvents,shortEvents,reportCash} from './dataChapter.js'
import {quiz} from './macroData.js'
import {parseRoute} from './catalog.js'
test('report-day expenditure and value added reconcile without double counting wages',()=>{const x=reportModel();assert.equal(x.c+x.i+x.g,580);assert.equal(200+300+80,580);assert.equal(x.nominal,580);assert.equal(x.real,480);assert.equal(reportCash.reduce((s,r)=>s+r[1],0),0)})
test('school collection reallocates output between purchases and inventory',()=>{for(let n=0;n<=50;n++){const x=reportModel({delivered:n});assert.equal(x.c+x.i+x.g,580);assert.equal(x.i,10*(50-n))}})
test('price quantity and imported-price comparisons',()=>{assert.equal(reportModel({breadQ:60}).real,560);assert.equal(reportModel({teaP:20}).deflator,reportModel().deflator);assert.equal(reportModel({teaP:20}).cpi,60/42*100);assert.equal(reportModel({breadQ:0,repairQ:0}).deflator,null)})
test('job transitions conserve surveyed people for every supported combination',()=>{for(let exit=0;exit<=10;exit++)for(let hire=0;hire<=10-exit;hire++){const x=reportModel({exit,hire});assert.equal(x.e+x.u+x.outside,100);assert.ok(x.u>=0);assert.equal(x.participation,x.lf)}assert.equal(reportModel().e,60);assert.equal(reportModel({exit:0,hire:5}).e,65)})
test('one story, excerpts preserve original event identity and valid casts',()=>{assert.equal(new Set(reportEvents.map(e=>e.id)).size,reportEvents.length);for(const e of reportEvents){assert.ok(e.cast.includes(e.who));if(e.payment){assert.ok(e.cast.includes(e.payment.to)||e.payment.to==='supplier');assert.ok(e.cast.includes(e.payment.from)||e.payment.from==='government')}}for(const e of shortEvents)assert.ok(reportEvents.includes(e));assert.equal(quiz.length,5);for(const q of quiz){assert.ok(q.options[q.answer]);assert.equal(q.options.length,q.pitfalls.length)}})
test('chapter routes are preserved',()=>{for(const view of ['story','module','lab'])assert.deepEqual(parseRoute('#/macro/data/'+view),{field:'macro',model:'data',view})})
