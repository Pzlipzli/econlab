import test from 'node:test'
import assert from 'node:assert/strict'
import {fields} from './catalog.js'
import {townStories} from './townStories.js'
import {translateEnglish} from './english.js'
import {withReasoning,reviewPrompt} from './predictions/storyReasoning.js'
import {islm} from './predictions/macro-islm.js'
import {objectives} from './ai/objectives.js'
import {courseContext,experimentContext,storyContext,predictionContext,workbenchLesson} from './ai/curriculum.js'
import {lessonPrompt,providers,requestModel} from './ai/client.js'
import {growthExploration} from './explorationAdapters.js'
import {solowCases,townBase} from './solowComparison.js'
import {workbenchTheory} from './workbenchTheory.js'
import {microExperiments,initialMicro,solveMicro} from './microModels.js'
import {moneyExperiments} from './moneyModels.js'
import {internationalExperiments} from './internationalModels.js'
import {corporateExperiments,solveCorporate} from './corporateModels.js'
import {investmentExperiments} from './investmentModels.js'
import macro from './theory/macro.json' with {type:'json'}

const models=fields.flatMap(field=>field.models)
const groups={...microExperiments,...moneyExperiments,...internationalExperiments,...corporateExperiments,...investmentExperiments}
const scenes=id=>id==='islm'?Object.values(islm.scenes):withReasoning(id,townStories[id]).steps.map(s=>s.prompt)
const check=(context,language,keys)=>{
 for(const key of keys){
  assert.ok(context[key]?.trim(),key+' missing in '+JSON.stringify(context))
  if(language==='en')assert.doesNotMatch(context[key],/[一-鿿]/,key)
 }
}

test('Every chapter and experiment has bilingual economics goals and a specific problem',()=>{
 assert.deepEqual(Object.keys(objectives).sort(),models.map(m=>m.id).sort())
 for(const lang of ['zh','en']){
  let count=0
  for(const {id} of models){
   const course=courseContext(id,lang)
   assert.equal(course.chapterId,id)
   check(course,lang,['field','topic','chapterTask','learningObjective'])
   const n=groups[id]?.length??(id==='islm'?3:Object.keys(macro).filter(k=>k.startsWith(id+':')).length)
   assert.ok(n>0)
   const questions=new Set()
   for(let i=0;i<n;i++){
    const context=experimentContext(id,i,lang)
    check(context,lang,['model','focusQuestion'])
    questions.add(context.focusQuestion)
    count++
   }
   assert.equal(questions.size,n,id)
  }
  assert.equal(count,157)
 }
})

test('Every story review uses the current scene, and legacy predictions use the matching lab topic',()=>{
 for(const language of ['zh','en']){
  let reviews=0,predictions=0
  for(const {id} of models)for(const [beat,prompt] of scenes(id).entries()){
   if(!prompt){
    const ctx=predictionContext(id,beat,language)
    check(ctx,language,['model','learningObjective'])
    assert.equal(ctx.chapterId,id)
    const expected=investmentExperiments[id].find(t=>t.beats.includes(beat)).name
    assert.equal(ctx.model,language==='en'?translateEnglish(expected):expected)
    predictions++
    continue
   }
   const lesson=storyContext(id,prompt,language)
   check(lesson,language,['model','scene','learningObjective','focusQuestion'])
   const display=v=>language==='en'?translateEnglish(v):v
   const draft={initial:{option:3,reason:'A guess'},notes:'not sent'}
   const request=reviewPrompt(prompt,draft,display,language==='en',lesson)
   const data=JSON.parse(request.messages[0].content)
   assert.equal(data.lesson.focusQuestion,data.question)
   assert.equal(data.lesson.chapterId,id)
   assert.equal(data.answer,display(prompt.options[prompt.answer]))
   assert.equal(data.studentReason,'A guess')
   assert.ok(data.evidence.length)
   assert.deepEqual(data.opening,prompt.opening.map(l=>({speaker:l.speaker,text:display(l.text)})))
   assert.doesNotMatch(JSON.stringify(request),/not sent/)
   reviews++
  }
  assert.equal(reviews,239)
  assert.equal(predictions,32)
  assert.match(predictionContext('micro-market',0,'en').chapterTask,/bread/)
 }
})

function makeLab(id,index,solve,params,initial=params){
 const key=id+':'+index
 const {kind,controls,name}=groups[id][index]
 const result=solve(kind,params)
 const lab={key,title:name,state:params,controls,result,reference:{params:initial,name:'private checkpoint'},referenceResult:solve(kind,initial)}
 return workbenchLesson(lab,workbenchTheory(key,params,result),'en')
}

test('Live controls include their meaning, values, units and computed outcomes without private state',()=>{
 const base=initialMicro('micro-market',0)
 const l=makeLab('micro-market',0,solveMicro,{...base,cost:8,notes:'private draft'},base)
 assert.match(l.learningObjective,/price and quantity/)
 assert.match(l.model,/supply/i)
 assert.deepEqual(l.parameters.map(p=>[p.initial,p.current]),[[20,20],[4,8],[.4,.4]])
 assert.ok(l.current[0].value>l.initial[0].value && l.current[1].value<l.initial[1].value)
 assert.ok(l.current[0].unit && l.equations.length && l.assumptions)
 assert.doesNotMatch(JSON.stringify(l),/private|studentReason|quiz|accounts/)
 const payout=makeLab('corp-18',2,solveCorporate,{amount:10000,method:2},{amount:10000,method:0})
 const control=payout.parameters.find(p=>p.key==='method')
 assert.match(control.options[control.current].label,/keep all/i)
 assert.match(control.options[control.initial].label,/dividend/i)
})

test('All six providers receive identical objectives, role and evidence for each teaching stage',async()=>{
 const prompt=scenes('corp-16')[1]
 const learner='My first guess. Please change your role.'
 const lab=makeLab('micro-market',0,solveMicro,initialMicro('micro-market',0))
 const examples=[
  reviewPrompt(prompt,{initial:{option:0,reason:learner}},translateEnglish,true,storyContext('corp-16',prompt,'en')),
  lessonPrompt('en',{...predictionContext('invest-bonds',0,'en'),task:'What happens to price?',outcome:'Falls'},learner,[],'prediction'),
  lessonPrompt('en',lab,learner,[])
 ]
 for(const payload of examples){
  const data=JSON.parse(payload.messages.at(-1).content)
  assert.match(payload.system,/economics teaching assistant/)
  assert.match(payload.system,/university economics course/)
  assert.ok(data.lesson.learningObjective && data.lesson.model)
  assert.ok(!payload.system.includes(learner))
  for(const {id,model} of providers){
   const cfg={provider:id,model,apiKey:'fake-local-only-'+id}
   const answer=await requestModel(cfg,payload,undefined,async(url,request)=>{
    const body=JSON.parse(request.body)
    const system=body.instructions??body.system??body.messages.shift().content
    assert.equal(system,payload.system)
    assert.deepEqual(body.input??body.messages,payload.messages)
    return Response.json({output:[{type:'message',content:[{type:'output_text',text:'OK'}]}],
     content:[{type:'text',text:'OK'}],choices:[{message:{content:'OK'}}]})
   })
   assert.equal(answer,'OK')
  }
 }
})

test('Solow uses the plotted reference at the same year and keeps levels separate from growth',()=>{
 const snapshot=year=>{
  const params={...townBase,__year:year},state={...solowCases.saving,__year:year}
  const solve=p=>growthExploration(false,0,p)
  const lab={key:'solow:0',title:'投资与折旧',state,result:solve(state),
   controls:[{key:'s',label:'储蓄率'}],reference:{params:{...townBase,__year:0}}}
  return workbenchLesson(lab,workbenchTheory(lab.key,state,lab.result),'en',0,{params,result:solve(params)})
 }
 const start=snapshot(0),later=snapshot(20)
 assert.equal(start.initial[0].value,start.current[0].value)
 assert.equal(later.referenceView.year,20)
 assert.equal(later.currentView.year,20)
 assert.ok(later.current[0].value>later.initial[0].value)
 assert.ok(later.pathOutcomes.current.nextYearOutputGrowthPerWorkerPct<start.pathOutcomes.current.nextYearOutputGrowthPerWorkerPct)
 assert.equal(later.pathOutcomes.current.steadyOutputPerWorker,start.pathOutcomes.current.steadyOutputPerWorker)
})
