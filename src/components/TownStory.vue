<script setup>
import {ArrowDown,ArrowRight} from '../pixelArrows.js'
import {ref,computed,watch,nextTick,onBeforeUnmount} from 'vue'
import {displayText,language,t} from '../i18n.js'
import {Map,LocateFixed,BookOpen,History,Maximize,ClipboardList,Play,Pause,X} from 'lucide-vue-next'
import {personName} from '../personNames.js'
import {townStories} from '../townStories.js'
import {townPeople,townPlaces,townOrganizations} from '../testTownData.js'
import {createTownRun,recordTownTask} from '../testTownLedger.js'
import {actorImage,alongRoute} from '../townWalking.js'
import {routeSlice,projectToRoute} from '../townRouteProgress.js'
import {roomById,placeById,roomRoute,roomFree,taskTarget,taskStreetRoute,routeLength} from '../townTaskMovement.js'
import {storySchedule,storyTimeLabel,advanceStoryTime,storyEventTime} from '../townStoryTime.js'
import {dialogueFrame} from '../storyPresentation.js'
import {spokenStoryLines} from '../storyText.js'
import ReasoningCheck from './ReasoningCheck.vue'
import {blankResponse,captureResponse,withReasoning} from '../predictions/storyReasoning.js'
import PredictionDialog from './PredictionDialog.vue'
import {experiments,settlement} from '../predictions/index.js'
import {bridgeLines} from '../predictions/dialogue.js'
import MarketPrediction from './ReasoningDemo.vue'
import {predictionEvent} from '../marketDay.js'
import StoryText from './StoryText.vue'
import StoryHistory from './StoryHistory.vue'
import {appendStoryEntry,rewindStoryEntry} from '../storyHistory.js'
import TownFollowMap from './TownFollowMap.vue'
import TownFinance from './TownFinance.vue'
import RouteGuide from './RouteGuide.vue'
import SceneLoading from './SceneLoading.vue'
import {useSceneLoading} from '../useSceneLoading.js'
import {townSceneAssets} from '../sceneAssets.js'
const props=defineProps({curriculum:String,active:Boolean,demoStory:Object}),emit=defineEmits(['complete','progress'])
const story=props.demoStory||withReasoning(props.curriculum,townStories[props.curriculum])
const response=ref(blankResponse())
const hero=townPeople.find(p=>p.id===story.hero),index=ref(0),line=ref(0),roomId=ref(hero.work),outside=ref(false),dialogue=ref(false),intro=ref(true),panel=ref(null),personId=ref(hero.id),feedback=ref(''),run=ref(createTownRun({international:!!story.international})),finished=ref(false),root=ref(null),playing=ref(false),clock=ref(0)
const mapOverview=ref(false),streetJourney=ref(null)
const speechContent=ref(null)
watch([line,index,language],()=>{if(speechContent.value)speechContent.value.scrollTop=0},{flush:"post"})
const choiceOpen=ref(false),choiceTrigger=ref(null),choiceError=ref('')
const schedule=(props.demoStory||story.steps[0].prompt)?story.steps.map(s=>s.at):storySchedule(props.curriculum),storyMinutes=ref(schedule[0]),dayNotice=ref(null),timeLabel=computed(()=>storyTimeLabel(storyMinutes.value))
function markTime(event){setStoryTime(storyEventTime(step.value,event,line.value,lines.value.length))}
function setStoryTime(next){const result=advanceStoryTime(storyMinutes.value,next);storyMinutes.value=result.time;if(result.notice)dayNotice.value=result.notice}
function showChoices(){if(!typedSpeech.value.complete){revealText();return}playing.value=false;choiceOpen.value=true}
async function closeChoices(){choiceOpen.value=false;await nextTick();choiceTrigger.value?.focus()}
const room=computed(()=>roomById(roomId.value)),position=ref(roomRoute(room.value,{x:240,y:316},{x:204,y:212}).at(-1)),direction=ref(18),movement=ref(null),building=ref(null)
const step=computed(()=>story.steps[index.value]),target=computed(()=>taskTarget(story,step.value)),atTask=computed(()=>roomId.value===step.value.place&&!outside.value)
const walkingRoom=computed(()=>atTask.value&&target.value.kind==='person'?{...room.value,objects:[...room.value.objects,{x:target.value.point.x-7,y:target.value.point.y-4,w:14,h:8}]}:room.value)
const prompt=computed(()=>step.value.prompt)
const lines=computed(()=>prompt.value
 ? (response.value.initial ? prompt.value.reveal : prompt.value.opening)
 : bridgeLines(step.value.id,spokenStoryLines(step.value)))
const choiceLabel=computed(()=>{
 if(!typedSpeech.value.complete)return t('显示全文','Show full text')
 if(!response.value.initial)return t('作出判断','Make a prediction')
 return t('对照答案','Compare answers')
})
const experiment=computed(()=>experiments[props.curriculum][index.value])
const approved=computed(()=>step.value.choices?.find(c=>c.ok))
const settlementLabel=computed(()=>{
 const items=approved.value?.payments
 if(!items?.length)return ''
 const total=items.reduce((n,p)=>n+p.value,0).toLocaleString('en-US')
 return t('确认入账 '+total+' 元','Confirm $'+total)
})
const taskId=i=>props.demoStory?'market-day-'+story.steps[i].id:story.steps[i].prompt?story.steps[i].id:props.curriculum+'-'+i
const record=computed(()=>run.value.records.find(r=>r.id===taskId(index.value)))
const current=computed(()=>props.demoStory&&record.value?{speaker:hero.id,text:step.value.after}:lines.value[line.value])
const speaker=computed(()=>dialogue.value?(townPeople.find(p=>p.id===current.value.speaker)||hero):hero)
const typingStart=ref(0),revealSpeech=ref(false)
const typedSpeech=computed(()=>dialogueFrame(displayText(current.value.text),clock.value*1000,{startedAt:typingStart.value,reveal:revealSpeech.value}))
watch([current,dialogue,language],()=>{typingStart.value=clock.value*1000;revealSpeech.value=false},{flush:'sync'})
function revealText(){revealSpeech.value=true}
const sprite=id=>actorImage(id,townPeople.findIndex(p=>p.id===id)),fmt=n=>n.toLocaleString('zh-CN')
const sceneAssets=computed(()=>townSceneAssets(room.value.id,outside.value,[hero.id,...story.steps.flatMap(s=>spokenStoryLines(s).map(l=>l.speaker)),...story.steps.map(s=>taskTarget(story,s)).filter(t=>t.kind==='person').map(t=>t.id)].map(sprite)))
const {sceneLoading,sceneLoaded,sceneTotal,sceneError,sceneRevision,retryScene}=useSceneLoading(sceneAssets,()=>timeLabel.value.day)
const guide=computed(()=>{if(dialogue.value||intro.value)return [];if(outside.value)return streetJourney.value?routeSlice(streetJourney.value.points,streetJourney.value.distance):[];if(movement.value)return routeSlice(movement.value.points,movement.value.distance);return roomRoute(walkingRoom.value,position.value,atTask.value?target.value.stand:{x:240,y:316})})
const walkSpeed=computed(()=>outside.value?400:72)
const walkFrame=computed(()=>{
 const m=movement.value
 return m?Math.floor(((m.streetStart??0)+m.distance)*8/walkSpeed.value)%6:0
})
const followed=computed(()=>({id:hero.id,...position.value,direction:direction.value,frame:walkFrame.value,sprite:sprite(hero.id)}))
const hint=computed(()=>{
 if(props.demoStory){
  if(finished.value)return t('明早的备货单写好了。','The order is ready for tomorrow.')
  if(intro.value)return story.goal
  if(dialogue.value)return step.value.time
  if(building.value)return t('进入杂货店，找 George 取货。','Go inside to collect the box from George.')
  if(outside.value)return t('沿红色路线去杂货店找 George。','Follow the red route to George’s market.')
  if(!atTask.value)return t('从门口出去，去杂货店取原料。','Head out the door to pick up the ingredients.')
  return step.value.id==='fair'?t('点击 Henry，和他商量明早的备货。','Click Henry to plan tomorrow’s bake.'):t('点击 George，取订好的原料。','Click George to pick up your order.')
 }
 if(finished.value)return t('今日任务已完成。','Work complete.')
 if(intro.value)return story.goal
 if(dialogue.value)return step.value.title
 const destination=displayText(placeById(step.value.place).name)
 const label=displayText(target.value.label)
 if(building.value)return t('进入'+destination+'，寻找'+label+'。','Enter '+destination+' and find '+label+'.')
 if(outside.value)return t('沿红色路线前往'+destination+'。','Follow the red route to '+destination+'.')
 if(!atTask.value)return t('从门口出去，前往'+destination+'。','Go through the exit to '+destination+'.')
 return target.value.kind==='person'?t('与 '+label+' 交谈。','Talk to '+label+'.'):t('查看'+label+'。','Inspect '+label+'.')
})
function notify(){feedback.value=t('当前任务：','Task · ')+hint.value}
function startMove(points,action){if(sceneLoading.value||movement.value||intro.value||dialogue.value)return;feedback.value='';if(outside.value)mapOverview.value=false;const total=routeLength(points);if(!total){action();return}movement.value={points,distance:0,total,action}}
function targetClick(){if(!atTask.value||intro.value||movement.value||dialogue.value){if(!dialogue.value)notify();return}startMove(roomRoute(walkingRoom.value,position.value,target.value.stand),()=>{dialogue.value=true;line.value=0;markTime('conversation')})}
function exitRoom(){if(dialogue.value||intro.value||movement.value)return;if(atTask.value){notify();return}startMove(roomRoute(walkingRoom.value,position.value,{x:240,y:316}),()=>{outside.value=true;mapOverview.value=false;position.value={...placeById(roomId.value).door};streetJourney.value={points:taskStreetRoute(roomId.value,step.value.place),distance:0};markTime('departure')})}
function groundClick(e){if(intro.value||dialogue.value||movement.value)return;const svg=e.currentTarget,p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());const point={x:Math.round(p.x/4)*4,y:Math.round(p.y/4)*4};if(!roomFree(walkingRoom.value,point)){notify();return}startMove(roomRoute(walkingRoom.value,position.value,point),()=>{})}
function walkStreet(point){
 if(!outside.value||intro.value||dialogue.value||building.value||panel.value||!streetJourney.value)return
 const remaining=routeSlice(streetJourney.value.points,streetJourney.value.distance),hit=projectToRoute(remaining,point)
 if(!hit||hit.distance<1)return
 const start=streetJourney.value.distance,points=routeSlice(remaining,0,hit.distance)
 movement.value=null
 startMove(points,()=>{if(routeLength(routeSlice(streetJourney.value.points,streetJourney.value.distance))<1){building.value=placeById(step.value.place);markTime('arrival')}})
 if(movement.value)movement.value.streetStart=start
}
function selectBuilding(id){
 if(intro.value||dialogue.value)return
 if(id!==placeById(step.value.place).id){notify();return}
 const destination=placeById(id)
 if(Math.hypot(position.value.x-destination.door.x,position.value.y-destination.door.y)<2){building.value=destination;return}
 walkStreet(destination.door)
}
function enterBuilding(){markTime('enter');roomId.value=step.value.place;outside.value=false;streetJourney.value=null;position.value={x:240,y:316};direction.value=6;building.value=null;feedback.value='';dialogue.value=false}
function accept(){intro.value=false}
function submitReasoning(){
 if(!choiceOpen.value||record.value||!prompt.value)return
 const next=captureResponse(prompt.value,response.value)
 if(!next)return
 const entry=next.initial
 const option=prompt.value.options[entry.option]
 historyEntries.value=appendStoryEntry(historyEntries.value,{
  kind:'choice',time:historyTime(storyMinutes.value),place:room.value.name,speaker:hero.name,
  text:prompt.value.question,answer:option,studentReason:entry.reason,
  snapshot:storySnapshot()
 })
 response.value=next
 line.value=0
 playing.value=false
 choiceOpen.value=false
 choiceError.value=''
 markTime('dialogue')
}
function finishReasoning(openLab){
 const p=prompt.value, a=response.value.initial
 if(!choiceOpen.value||record.value||!p||!a)return
 try{
  const event={id:taskId(index.value),title:step.value.title,choice:p.options[a.option],result:p.logic,payments:approved.value.payments}
  run.value=recordTownTask(run.value,event)
  choiceOpen.value=false;choiceError.value='';markTime('complete')
  emit('progress',{model:props.curriculum,beat:index.value,title:step.value.title,result:p.logic})
  if(openLab&&p.lab)emit('complete',p.lab.tab?{...p.lab,review:{title:p.title,logic:p.logic}}:p.lab)
  else if(!event.payments?.length)nextTask()
 }catch(e){choiceError.value=e.message}
}
function finishExperiment(guess){
 if(!choiceOpen.value||record.value||sceneLoading.value)return
 try{
  const {event,history}=settlement(step.value,props.curriculum,index.value,guess)
  const next=recordTownTask(run.value,event)
  historyEntries.value=appendStoryEntry(historyEntries.value,{kind:'choice',time:historyTime(storyMinutes.value),place:room.value.name,speaker:hero.name,...history,snapshot:storySnapshot()})
  run.value=next
  choiceOpen.value=false;choiceError.value='';markTime('complete')
  emit('progress',{model:props.curriculum,beat:index.value,title:step.value.title,result:event.result})
  if(!event.payments?.length)nextTask()
 }catch(e){choiceError.value=e.message}
}
function finishPrediction(guess){
 if(!props.demoStory||record.value||!choiceOpen.value)return
 const event=predictionEvent(step.value,guess)
 try{
  const next=recordTownTask(run.value,event)
  historyEntries.value=appendStoryEntry(historyEntries.value,{kind:'choice',time:historyTime(storyMinutes.value),place:room.value.name,speaker:hero.name,text:step.value.question,answer:event.choice,feedback:event.result,snapshot:storySnapshot()})
  run.value=next;choiceOpen.value=false;choiceError.value='';markTime('complete')
  line.value=lines.value.length
 }catch(e){choiceError.value=e.message}
}
function nextTask(){choiceOpen.value=false;choiceError.value='';dialogue.value=false;playing.value=false;feedback.value='';if(index.value===story.steps.length-1){finished.value=true;panel.value='finish';return}response.value=blankResponse();index.value++;line.value=0;setStoryTime(schedule[index.value])}
function advanceDialogue(){if(line.value<lines.value.length-1){line.value++;markTime('dialogue')}}
function nextLine(){if(sceneLoading.value)return;playing.value=false;if(!typedSpeech.value.complete){revealText();return}advanceDialogue()}
function pause(){playing.value=false;historyDialog.value?.close();panel.value=null;building.value=null}
function openAccount(id){personId.value=id;panel.value='finance'}
function fullscreen(){if(document.fullscreenElement)document.exitFullscreen();else root.value?.closest('.learning-module')?.requestFullscreen?.()}
defineExpose({pause})
watch(()=>props.active,a=>{if(!a)pause()})
const historyDialog=ref(null),historyVisible=ref(false),historyEntries=ref([])
let restoringHistory=false
const historyTime=minutes=>{const t=storyTimeLabel(minutes);return `第 ${t.day} 天 · ${t.time}`}
function storySnapshot(){return {...(prompt.value?{response:response.value}:{}),index:index.value,line:line.value,roomId:roomId.value,position:position.value,direction:direction.value,storyMinutes:storyMinutes.value,run:run.value}}
function logDialogue(){if(restoringHistory||!props.active||intro.value||!dialogue.value)return;historyEntries.value=appendStoryEntry(historyEntries.value,{kind:'dialogue',key:`${index.value}:${response.value.initial?"outcome":"intro"}:${line.value}`,time:historyTime(storyMinutes.value),place:room.value.name,speaker:personName(current.value.speaker),text:current.value.text,snapshot:storySnapshot()})}
function openHistory(){playing.value=false;historyVisible.value=true;historyDialog.value.open()}
async function jumpHistory(i){
 const {entry,entries}=rewindStoryEntry(historyEntries.value,i),s=entry.snapshot
 restoringHistory=true;playing.value=false;movement.value=null;streetJourney.value=null;building.value=null;panel.value=null;dayNotice.value=null;feedback.value='';choiceError.value='';intro.value=false;finished.value=false;outside.value=false
 response.value=s.response||blankResponse();index.value=s.index;line.value=s.line;roomId.value=s.roomId;position.value=s.position;direction.value=s.direction;storyMinutes.value=s.storyMinutes;run.value=s.run;dialogue.value=true;choiceOpen.value=entry.kind==='choice';historyEntries.value=entries
 const last=run.value.records.at(-1),beat=last?story.steps.findIndex((s,n)=>last.id===taskId(n)):-1
 emit('progress',last?{model:props.curriculum,beat,title:story.steps[beat].title,result:last.result}:null)
 await nextTick();restoringHistory=false;revealText()
}
watch([index,line,dialogue,intro,()=>!!response.value.initial,()=>props.active],logDialogue,{flush:'post'})

const paused=computed(()=>!props.active||sceneLoading.value||historyVisible.value||intro.value||panel.value||building.value||choiceOpen.value||dayNotice.value||finished.value)
let animation=0,lastFrame=0
function syncMovement(){
 cancelAnimationFrame(animation)
 if(!movement.value||paused.value||document.hidden)return
 lastFrame=performance.now()
 animation=requestAnimationFrame(move)
}
function move(now){
 const m=movement.value
 if(!m||paused.value||document.hidden)return
 // Limit jumps after a slow frame. All three views consume the same distance.
 const elapsed=Math.max(0,Math.min(50,now-lastFrame))
 lastFrame=now
 m.distance=Math.min(m.total,m.distance+walkSpeed.value*elapsed/1000)
 const street=m.streetStart!==undefined
 if(street)streetJourney.value.distance=m.streetStart+m.distance
 const p=street?alongRoute(streetJourney.value.points,streetJourney.value.distance):alongRoute(m.points,m.distance)
 position.value={x:p.x,y:p.y}
 direction.value=p.direction
 if(m.distance<m.total)animation=requestAnimationFrame(move)
 else{
  movement.value=null
  m.action()
 }
}
watch([movement,paused],syncMovement,{flush:'post'})
document.addEventListener('visibilitychange',syncMovement)
let auto=0
const timer=setInterval(()=>{
 if(paused.value||document.hidden)return
 clock.value+=.05
 if(playing.value&&dialogue.value&&typedSpeech.value.complete){
  auto+=.05
  if(auto>=2){auto=0;if(line.value<lines.value.length-1)advanceDialogue();else playing.value=false}
 }else auto=0
},50)
onBeforeUnmount(()=>{
 cancelAnimationFrame(animation)
 document.removeEventListener('visibilitychange',syncMovement)
 clearInterval(timer)
})
</script>
<template><section ref="root" class="walk-game prediction-story" :class="{talking:dialogue,'scene-loading':sceneLoading}" :aria-busy="sceneLoading" :key="sceneRevision" :data-location="outside?'town':roomId" :data-moving="!!movement">
<div class="walk-world">
<div v-if="outside" class="walk-town" @click.self="notify"><TownFollowMap :overview="mapOverview" :places="townPlaces" :people="[hero]" :selected="placeById(step.place).id" :followed="followed" :journey="guide" @select="selectBuilding" @person="notify" @walk="walkStreet"/></div>
<svg v-else viewBox="0 0 480 336" class="walk-room" aria-label="任务场景，点击通道移动" @click="groundClick">
<image :href="`/assets/town-interiors/${room.id}.png`" width="480" height="336"/>
<g v-for="(o,i) in room.objects" :key="i" role="button" tabindex="0" :aria-label="o.label" @click.stop="atTask&&target.kind==='object'&&target.id===i?targetClick():notify()" @keydown.enter="atTask&&target.kind==='object'&&target.id===i?targetClick():notify()"><rect :x="o.x" :y="o.y" :width="o.w" :height="o.h" fill="transparent" :stroke="atTask&&target.kind==='object'&&target.id===i?'#ed493f':'transparent'" stroke-width="2"/><title>{{o.label}}</title></g>
<RouteGuide :points="guide" :width="7"/>
<g v-if="atTask&&target.kind==='object'&&!dialogue" :transform="`translate(${target.point.x},${target.object.y-10})`" pointer-events="none"><circle r="7" fill="#ed493f" stroke="#171a17" stroke-width="1.5"/><text y="3.5" text-anchor="middle" font-size="11" font-weight="bold" fill="white">!</text></g>
<g class="task-person" v-if="atTask&&target.kind==='person'" :transform="`translate(${target.point.x},${target.point.y})`"  @click.stop="targetClick" @keydown.enter="targetClick"><rect x="-15" y="-45" width="30" height="65" fill="transparent" role="button" tabindex="0" :aria-label="'交谈：'+target.label" @keydown.enter="targetClick"/><ellipse rx="9" ry="3" fill="#dfb14d" pointer-events="none"/><svg pointer-events="none" x="-8" y="-30" width="16" height="32" viewBox="288 0 16 32"><image :href="sprite(target.id)" width="384" height="32"/></svg><text pointer-events="none" y="14" text-anchor="middle" class="actor-label">{{target.label}}</text><circle pointer-events="none" v-if="!dialogue" cy="-38" r="7" fill="#ed493f" stroke="#171a17" stroke-width="1.5"/><text pointer-events="none" v-if="!dialogue" y="-35" text-anchor="middle" font-size="11" font-weight="bold" fill="white">!</text></g>
<g :transform="`translate(${position.x},${position.y})`" class="followed-actor" :class="{idle:!movement}" @click.stop="openAccount(hero.id)"><ellipse rx="8" ry="3" fill="#38534255"/><svg x="-8" y="-30" width="16" height="32" :viewBox="`${(direction+walkFrame)*16} 0 16 32`"><image :href="sprite(hero.id)" width="384" height="32"/></svg><text y="13" text-anchor="middle" class="actor-label">{{hero.name}} · 你</text></g>
<g class="task-exit" role="button" tabindex="0" aria-label="走到门口，离开建筑" @click.stop="exitRoom" @keydown.enter="exitRoom"><rect x="218" y="306" width="44" height="30"  :fill="!atTask?'#ed493f':'#fff2c8aa'" :stroke="!atTask?'#171a17':'transparent'" stroke-width="1.5"/><text x="234" y="325" text-anchor="middle" font-size="9">出口</text><ArrowDown x="246" y="315" :size="12"/></g>
</svg>
</div>
<aside class="walk-task"><div class="story-time" aria-label="故事时间"><span>{{t('第 '+timeLabel.day+' 天','Day '+timeLabel.day)}}</span><strong>{{timeLabel.time}}</strong></div><button @click="panel='tasks'" aria-label="查看当前任务"><ClipboardList :size="18"/><span>{{index+1}} / {{story.steps.length}} · {{step.title}}</span></button></aside>
<Teleport v-if="active && !sceneLoading && !intro && !panel && !building && !dayNotice && !choiceOpen" to="#module-tool-stack">
<nav class="story-tools walk-tools" aria-label="故事工具"><button v-if="outside" :aria-label="mapOverview?'跟随人物':'查看全图'" :title="mapOverview?'跟随人物':'查看全图'" :aria-pressed="!mapOverview" @click="mapOverview=!mapOverview"><LocateFixed v-if="mapOverview"/><Map v-else/><span>{{mapOverview?'跟随人物':'查看全图'}}</span></button><button v-if="dialogue" @click="panel='evidence'" title="手边资料"><BookOpen/><span>手边资料</span></button><button @click="openAccount(hero.id)" title="人物与账本"><BookOpen/><span>人物与账本</span></button><button @click="openHistory" title="查看记录"><History/><span>查看记录</span></button><button @click="panel='records'" title="工作账本"><ClipboardList/><span>工作账本</span></button><button @click="fullscreen" title="全屏"><Maximize/><span>全屏</span></button></nav>
</Teleport>
<div v-if="feedback" class="walk-toast" role="status">{{feedback}}<button aria-label="关闭提示" @click="feedback=''">×</button></div>
<footer class="walk-dialogue" :data-mode="dialogue?'dialogue':'task'">
<div class="walk-profile"><svg viewBox="288 0 16 32"><image :href="sprite(speaker.id)" width="384" height="32"/></svg><div><strong>{{speaker.name}}</strong><small>{{speaker.age}} 岁 · {{speaker.job}}</small><small v-if="!demoStory">{{speaker.story}}</small><button @click="openAccount(speaker.id)"><BookOpen :size="14"/>人物账本</button></div></div>
<div class="walk-speech"><header><strong>{{dialogue?personName(current.speaker):hero.name}}</strong><span v-if="!dialogue||current.speaker===hero.id">你</span><small>{{dialogue?(demoStory&&record?step.title:`${line+1} / ${lines.length}`):step.title}}</small></header><div ref="speechContent" class="walk-speech-content" tabindex="0" :aria-label="dialogue?'当前对话':'下一步任务'"><p v-if="dialogue" class="progressive-speech" role="button" tabindex="0" :aria-label="current.text+'（点击显示全文）'" @click="revealText" @keydown.enter.prevent="revealText" @keydown.space.prevent="revealText"><span class="speech-measure" aria-hidden="true"><StoryText :text="current.text"/></span><span aria-hidden="true"><StoryText :text="current.text" :visible-length="typedSpeech.text.length"/></span></p><p v-else>{{hint}}</p><template v-if="dialogue&&record"><p v-if="!demoStory" class="walk-outcome">✓ {{prompt?prompt.options[prompt.answer]:approved.label}}</p><p v-for="j in run.journal.filter(j=>j.id.startsWith(record.id+'-'))" :key="j.id" class="walk-payment">{{j.posting?j.label:personName(j.from)}}{{j.posting?'：':' → '}}{{fmt(j.value)}} 元<template v-if="!j.posting"> → {{personName(j.to)}}</template></p></template></div>
<div v-if="dialogue&&line===lines.length-1&&!record" class="walk-controls"><button v-if="line" @click="line--;playing=false">回看上一句</button><button ref="choiceTrigger" class="primary" @click="showChoices">{{choiceLabel}} <ArrowRight :size="17"/></button></div>
<div v-if="dialogue&&record" class="walk-controls"><button class="primary" @click="demoStory&&!typedSpeech.complete?revealText():nextTask()">{{demoStory&&!typedSpeech.complete?t('显示全文','Reveal text'):index===story.steps.length-1?'完成本次工作':'继续下一项任务'}} <ArrowRight :size="16"/></button></div>
<div v-else-if="dialogue&&line<lines.length-1" class="walk-controls"><button v-if="line" @click="line--;playing=false">上一句</button><button :aria-label="playing?'暂停播放':'自动播放'" @click="playing=!playing"><Pause v-if="playing" :size="18"/><Play v-else :size="18"/></button><button class="primary" @click="nextLine">{{typedSpeech.complete?'继续':'显示全文'}} <ArrowRight :size="17"/></button></div>
<div v-if="outside&&!dialogue&&!intro&&!finished" class="walk-controls"><button class="primary destination-button" :disabled="sceneLoading||!!building" @click="selectBuilding(placeById(step.place).id)">前往目的地</button></div>
</div></footer>
<MarketPrediction v-if="demoStory&&choiceOpen&&active" :key="step.id" :step="step" :error="choiceError" @cancel="closeChoices" @finish="finishPrediction"/>
<ReasoningCheck :module-id="curriculum" v-if="prompt&&choiceOpen&&active" :key="step.id" :prompt="prompt" v-model:response="response" :action="settlementLabel" :error="choiceError" @submit="submitReasoning" @cancel="closeChoices" @finish="finishReasoning"/>
<PredictionDialog :module-id="curriculum" :beat="index" :scene="step.title" v-if="!demoStory&&!prompt&&choiceOpen&&active" :key="step.id" :spec="experiment" :reason="approved.result" :action="settlementLabel" :error="choiceError" @cancel="closeChoices" @finish="finishExperiment"/>
<div v-if="dayNotice" class="day-shade"><section class="day-card" role="dialog" aria-modal="true" aria-labelledby="day-title"><p>{{t('第 '+dayNotice.from+' 天 → 第 '+dayNotice.to+' 天','Day '+dayNotice.from+' → Day '+dayNotice.to)}}</p><h2 id="day-title">{{dayNotice.to===dayNotice.from+1?'新的一天开始了':'时间来到新的阶段'}}</h2><strong>{{t('第 '+timeLabel.day+' 天','Day '+timeLabel.day)}} · {{timeLabel.time}}</strong><p>{{step.time}} · {{step.title}}</p><button class="primary" @click="dayNotice=null">继续今天的任务 <ArrowRight :size="17"/></button></section></div>
<div v-if="intro||panel||building" class="walk-shade" @click.self="!intro&&(panel=null,building=null)" @keydown.esc="!intro&&(panel=null,building=null)"><section class="walk-modal" role="dialog" aria-modal="true" :aria-label="intro?'人物与今日任务':building?'建筑信息':'任务资料'"><header><h2>{{intro?'今天，你是 '+hero.name:building?building.name:panel==='evidence'?'手边资料':panel==='tasks'?'任务安排':panel==='finance'?'人物与账本':panel==='finish'?'本次工作完成':panel==='records'?'工作记录':'怎样在小镇工作'}}</h2><button v-if="!intro" aria-label="关闭窗口" @click="panel=null;building=null"><X/></button></header><div class="walk-modal-body">
<template v-if="intro">
 <div class="intro-person">
  <svg viewBox="288 0 16 32"><image :href="sprite(hero.id)" width="384" height="32"/></svg>
  <div>
   <h3>{{hero.job}} · {{hero.age}}{{t('岁',' years')}}</h3>
   <p v-if="prompt">{{story.goal}}</p>
   <p v-else-if="!demoStory">{{hero.story}}</p>
  </div>
 </div>
 <h3>{{story.title}}</h3>
 <p v-if="prompt">{{t('点击带红色感叹号的人物，听完对话后选出你的判断，写一两句理由。剧情继续后，再对照答案。','Click the person with a red exclamation mark. Choose an answer and explain it briefly. Watch what happens, then compare answers.')}}</p>
 <template v-else>
  <p>{{story.goal}}</p>
  <ol v-if="!demoStory"><li v-for="s in story.steps" :key="s.title">{{s.title}}</li></ol>
 </template>
 <button class="primary accept-work" @click="accept">接下今天的工作 <ArrowRight :size="16"/></button>
</template>
<template v-else-if="building"><p>{{building.description}}</p><p>{{t("寻找","Find")}} {{target.label}}</p><button class="primary enter-building" @click="enterBuilding">进入建筑 <ArrowRight :size="16"/></button></template>
<template v-else-if="panel==='tasks'"><p>{{hero.name}} · {{hero.job}}</p><p>{{story.goal}}</p><ol><li v-for="(s,i) in story.steps" :key="s.title"><strong>{{run.records.some(r=>r.id===taskId(i))?'✓ ':i===index?'→ ':''}}{{s.title}}</strong><p>{{s.time}} · {{roomById(s.place).name}}</p></li></ol><p>{{hint}}</p></template>
<template v-else-if="panel==='evidence'"><p class="material-context">{{step.title}} · 本幕所用的虚构记录与测算</p><article v-for="(doc,i) in step.documents" :key="i"><h3>{{doc.title}}</h3><p>{{doc.body}}</p></article><details class="reading-note"><summary>{{prompt?t('待判断的问题','Question to consider'):t('知识提示与计算口径','Hints and calculations')}}</summary><p>{{step.preparation}}</p></details></template>
<template v-else-if="panel==='finance'"><label>查看主体<select v-model="personId"><option v-for="p in [...townPeople,...townOrganizations,{id:'Pension Fund',name:'养老金基金'},...(story.international?[{id:'Overseas Partner',name:'境外贸易商'},{id:'Overseas Bank',name:'境外结算银行'}]:[])]" :key="p.id" :value="p.id">{{p.name}}</option></select></label><TownFinance :id="personId" :accounts="run.accounts"/></template>
<template v-else-if="panel==='records'||panel==='finish'"><p v-if="!run.records.length">还没有完成任务。报价、排班与预测不会自动改变余额。</p><article v-for="r in run.records" :key="r.id"><h3>{{r.title}}</h3><p>{{r.result}}</p></article><article v-for="j in run.journal" :key="j.id"><strong>{{j.label}} · {{fmt(j.value)}}元</strong><template v-if="j.posting"><p v-for="detail in j.details" :key="detail">{{detail}}</p></template><p v-else>{{personName(j.from)}} {{fmt(j.before[0])}} → {{fmt(j.after[0])}}<br/>{{personName(j.to)}} {{fmt(j.before[1])}} → {{fmt(j.after[1])}}</p></article><template v-if="panel==='finish'"><p>{{story.bridge}}</p><p v-if="story.limit">{{story.limit}}</p><button class="primary" @click="panel=null;emit('complete')">进入工作台 <ArrowRight :size="16"/></button></template></template>
<template v-else><p>左侧查看当前任务；右侧最上方“阶段跳转”可以随时选择故事、工作台或练习。</p><ol><li>在室内点击通道，人物会绕开家具。流动箭头路线指向出口或交互对象。</li><li>换地点时，先点击门口并走出建筑。</li><li>在小镇点击目标建筑，人物沿道路与桥梁走到入口。查看建筑信息，选择进入。</li><li>进入后点击任务人物或高亮物品，走近后开始剧情。无关对象会提示跟随任务。</li><li>对话时人物原地待机。交谈后选择处理方法；需要核对数字时，右侧“手边资料”可以随时查阅。</li></ol><p>时间只在到达任务地点、推进对话、完成记录或开始下一项任务时更新到预设时间点。停留、回看、答错和切换学习阶段不会让时间自行流逝。跨日会弹出提示；跨周、跨季按剧情跳转，故事时间不对应现实日期。实际付款进入本章小镇账本。不同章节从同一期初状态独立开始。</p></template>
</div></section></div>
<SceneLoading :loading="sceneLoading" :loaded="sceneLoaded" :total="sceneTotal" :error="sceneError" :label="`第 ${timeLabel.day} 天 · ${outside?'Maple 小镇':room.name}`" @retry="retryScene"/><StoryHistory ref="historyDialog" :entries="historyEntries" @jump="jumpHistory" @close="historyVisible=false"/></section></template>
<style scoped>
.walk-game{height:100%;min-height:0;display:flex;flex-direction:column;position:relative;background:#c4cfb7;color:#345b46;overflow:hidden}.walk-world{flex:1;position:relative;min-height:0;background:radial-gradient(ellipse,#e6e9d9,#b1c0a3)}.walk-room{display:block;width:100%;height:100%;image-rendering:pixelated}.walk-room [role=button]{cursor:pointer;outline:none}.walk-room [role=button]:focus rect{stroke:#c08a2e;stroke-width:2}.actor-label{font:8px system-ui;fill:#244e39;paint-order:stroke;stroke:#fff9e4;stroke-width:3px}.followed-actor.idle>svg,.task-person>svg{animation:idle-breathe 3s ease-in-out infinite}.walk-town{position:absolute;inset:0;overflow:hidden}.walk-town :deep(.pixel-scene){width:100%;height:100%;max-height:100%;object-fit:contain}.walk-game button{font:inherit;cursor:pointer;background:#f8f3e2;border:1px solid #a9ba98;color:#365e46;border-radius:9px;padding:9px 13px;display:inline-flex;gap:7px;align-items:center}.walk-game .primary{background:#3e6b50;color:#fff9e7}.walk-task{position:absolute;top:16px;left:18px;width:225px;background:#fcf6e3ed;border:1px solid #aebd9a;border-radius:10px;padding:12px;z-index:4;box-shadow:0 4px 18px #19342618}.walk-task button{padding:0;border:0;background:transparent;text-align:left;font-weight:600}.walk-task p{font-size:12px;line-height:1.6;margin:8px 0 0}.walk-toast{position:absolute;z-index:9;bottom:45%;left:50%;transform:translateX(-50%);background:#fff3d6;border:1px solid #c2a777;border-radius:10px;padding:12px 18px;max-width:70%;font-size:14px;box-shadow:0 4px 20px #10281b22;display:flex;align-items:center;gap:10px}.walk-toast button{border:0;background:none;padding:0}.walk-dialogue{flex:none;display:flex;gap:20px;padding:18px 24px;background:#f9f3e1;border:2px solid #a89670;border-radius:13px;max-height:45%;overflow:auto;z-index:6;margin:0 4px 4px;box-shadow:0 0 0 3px #4c695d55}.walk-profile{display:flex;align-items:center;gap:14px;width:275px;flex:none;border-right:1px solid #bcc4a8;padding-right:18px}.walk-profile>svg{height:96px;width:48px;image-rendering:pixelated;flex:none}.walk-profile strong{display:block;font-size:20px}.walk-profile small{display:block;font-size:12px;line-height:1.7;color:#7d8c70}.walk-profile button{font-size:12px;padding:6px 9px;margin-top:7px}.walk-speech{flex:1;min-width:0}.walk-speech header{display:flex;gap:12px;align-items:center}.walk-speech header strong{font-size:18px}.walk-speech header span{border:1px solid #a4bc94;padding:1px 6px;font-size:12px}.walk-speech header small{margin-left:auto;color:#87957c}.walk-speech>p{font-size:21px;line-height:1.75;margin:12px 0;white-space:pre-line}.walk-controls{display:flex;justify-content:flex-end;gap:9px}.walk-choices{display:flex;gap:8px;flex-wrap:wrap}.walk-choices button{text-align:left;font-size:15px}.walk-result p{font-size:15px;line-height:1.7}.walk-result .payment{font-size:12px;color:#92743c}.walk-shade{position:absolute;inset:0;background:#19342777;z-index:30;display:grid;place-items:center;padding:18px}.walk-modal{width:min(720px,95%);max-height:94%;display:flex;flex-direction:column;background:#fffae9;border:2px solid #b5a37b;border-radius:15px;box-shadow:0 15px 70px #152c2455;min-height:0}.walk-modal>header{display:flex;justify-content:space-between;align-items:center;padding:15px 22px;border-bottom:1px solid #d4d5bb;flex:none}.walk-modal h2{font-size:22px;margin:0}.walk-modal-body{overflow:auto;padding:18px 24px;line-height:1.8;font-size:16px;overscroll-behavior:contain}.walk-modal-body li{padding:5px}.walk-modal-body article{border-bottom:1px solid #d6ddc6}.walk-modal-body select{display:block;width:100%;padding:10px;background:#fffdf2;color:#365e46;font:inherit;border:1px solid #afbf9f;border-radius:7px}.intro-person{display:flex;align-items:center;gap:25px}.intro-person svg{height:110px;width:55px;flex:none;image-rendering:pixelated}.intro-person h3{margin:0}.intro-person p{margin:5px 0;color:#748364}.walk-game:fullscreen{height:100dvh}@keyframes idle-breathe{50%{transform:translateY(-.6px)}}@media(max-width:700px){.walk-task{left:8px;top:8px;width:160px;padding:8px}.walk-task button{font-size:12px}.walk-task p{font-size:10px}.walk-town{inset:0}.walk-dialogue{padding:10px;gap:10px;max-height:48%;align-items:flex-start}.walk-profile{width:85px;flex-direction:column;gap:3px;padding-right:9px;align-items:flex-start}.walk-profile>svg{height:54px;width:27px}.walk-profile strong{font-size:13px}.walk-profile small{font-size:10px}.walk-profile small+small{display:none}.walk-profile button{font-size:10px;padding:5px}.walk-speech>p{font-size:16px;line-height:1.7;margin:7px 0}.walk-speech header strong{font-size:14px}.walk-controls button{padding:7px 9px;font-size:12px}.walk-choices{display:grid}.walk-choices button{font-size:13px}.walk-modal{width:100%;max-height:96%}.walk-modal-body{padding:14px;font-size:14px}.walk-modal h2{font-size:19px}.walk-shade{padding:8px}.walk-toast{max-width:90%;width:max-content;font-size:12px}.walk-room{height:100%}}
@media(prefers-reduced-motion:reduce){.followed-actor.idle>svg,.task-person>svg{animation:none}}
.progressive-speech{display:grid;cursor:pointer}.progressive-speech>span{grid-area:1/1;min-width:0;overflow-wrap:anywhere}.progressive-speech>.speech-measure{visibility:hidden}
</style>

<style scoped>
.story-time{display:grid;grid-template-columns:1fr auto;align-items:center;gap:2px 12px;border-bottom:1px solid #b9c6a7;padding-bottom:9px;margin-bottom:10px}.story-time>span{font-size:13px}.story-time>strong{font-size:22px;letter-spacing:1px;font-variant-numeric:tabular-nums}.story-time>small{font-size:10px;color:#74856b;grid-column:1/-1}
.choice-shade,.day-shade{position:absolute;inset:0;z-index:25;display:flex;align-items:center;justify-content:center;background:#12261ed1;backdrop-filter:blur(2px);padding:32px 160px;min-height:0}.choice-panel{width:min(760px,100%);max-height:100%;overflow:auto;overscroll-behavior:contain;background:#fcf5e3;border:2px solid #ad9970;border-radius:15px;padding:24px 28px;box-shadow:0 20px 70px #081b18aa;outline:none}.choice-panel>header{display:flex;justify-content:space-between;gap:12px;font-size:12px;color:#758366;line-height:1.6}.choice-panel h2{font-size:23px;font-weight:600;line-height:1.6;margin:12px 0 22px;color:#2e5141}.story-options{display:grid;gap:10px}.story-options>button{width:100%;padding:15px 16px;text-align:left;line-height:1.65;font-size:16px;background:#fffcf3;border:1px solid #a8b69c;gap:14px;align-items:center;border-radius:8px}.story-options b{flex:none;width:27px;height:27px;display:grid;place-items:center;background:#e6ecd9;border-radius:5px;font-size:13px}.story-options>button>span:first-of-type{flex:1}.story-options>button:hover:not(:disabled),.story-options>button:focus-visible{background:#e8efdd;border-color:#406851;outline:2px solid #769579;outline-offset:2px}.story-options>button.is-wrong{border-color:#ac4a39;background:#fff0df}.story-options>button.is-correct{border-color:#356950;background:#dfeddc}.story-options>button:disabled{cursor:default;opacity:.65}.story-options>button.is-correct:disabled{opacity:1}.choice-feedback{background:#f3e6cb;border-left:3px solid #b97a42;padding:13px 16px;margin-top:17px;border-radius:4px;font-size:14px;line-height:1.7}.choice-feedback.correct{background:#e5edda;border-color:#3e7658}.choice-feedback p{margin:5px 0}.choice-feedback small{color:#67795e}.choice-panel>footer{display:flex;justify-content:flex-end;margin-top:20px}.day-shade{z-index:35;background:#13291cdb}.day-card{background:#fcf5e3;border:2px solid #aa9972;border-radius:16px;max-width:620px;padding:36px;text-align:center;box-shadow:0 20px 70px #081b18aa}.day-card>p{color:#718165;font-size:14px;line-height:1.8}.day-card>strong{font-size:24px}.day-card h2{font-size:28px}.day-card button{margin-top:12px}
@media(max-width:700px){.story-time{padding-bottom:5px;margin-bottom:7px;gap:1px}.story-time>strong{font-size:18px}.story-time>span{font-size:11px}.choice-shade,.day-shade{padding:62px 12px 12px;align-items:center}.choice-panel{padding:16px;max-height:100%;width:100%;box-sizing:border-box}.choice-panel h2{font-size:18px;margin:8px 0 14px}.choice-panel>header{font-size:10px}.story-options{gap:8px}.story-options>button{font-size:14px;padding:11px 10px;gap:9px}.story-options b{width:23px;height:23px}.choice-feedback{font-size:13px;padding:10px;margin-top:12px}.day-card{padding:22px}.day-card h2{font-size:24px}}
.progressive-speech{display:grid;cursor:pointer}.progressive-speech>span{grid-area:1/1;min-width:0;overflow-wrap:anywhere}.progressive-speech>.speech-measure{visibility:hidden}
</style>

<style scoped>
/* Reserve the same scene area before, during and after a conversation. */
.walk-game{--dialogue-height:clamp(160px,22dvh,190px);box-sizing:border-box;padding-bottom:calc(var(--dialogue-height) + 8px)}
.walk-world{overflow:hidden}
.walk-dialogue{padding:12px 20px;position:absolute;bottom:4px;left:4px;right:4px;margin:0;height:var(--dialogue-height);min-height:0;max-height:none;box-sizing:border-box;overflow:hidden}
.walk-profile{min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-gutter:stable}
.walk-speech{display:flex;flex-direction:column;min-height:0;overflow:hidden}
.walk-speech>header,.walk-controls{flex:none}
.walk-speech-content{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-gutter:stable;padding-right:6px;margin:8px 0}
.walk-speech-content>p{font-size:21px;line-height:1.75;margin:0 0 10px;white-space:pre-line}
.walk-speech-content>.walk-outcome{font-size:15px}.walk-speech-content>.walk-payment{font-size:12px;color:#92743c}
.walk-controls{flex-wrap:wrap;max-height:45%;overflow:auto}
@media(max-width:700px){.walk-game{--dialogue-height:clamp(180px,28dvh,220px)}.walk-dialogue{align-items:stretch}.walk-speech-content>p{font-size:16px;line-height:1.7}.walk-speech-content{margin:6px 0}.walk-profile{justify-content:flex-start}}
@media(max-height:500px){.walk-game{--dialogue-height:40dvh}.walk-dialogue{padding:8px 12px}.walk-speech-content>p{font-size:15px;line-height:1.5}}
.progressive-speech{display:grid;cursor:pointer}.progressive-speech>span{grid-area:1/1;min-width:0;overflow-wrap:anywhere}.progressive-speech>.speech-measure{visibility:hidden}
</style>

<style scoped>
.choice-materials{margin:-8px 0 18px;padding:10px 14px;border:1px solid #bec5ab;border-radius:8px;font-size:14px;line-height:1.7}.choice-materials summary,.reading-note summary{cursor:pointer;font-weight:600}.choice-materials article{padding-top:12px}.choice-materials p{margin:5px 0}.material-context{font-size:13px;color:#718167}.reading-note{margin-top:18px;padding:12px 0}
</style>

<style scoped>
.prediction-story .walk-speech-content{margin:4px 0}
.prediction-story .walk-speech-content>p{margin:0;font-size:clamp(15px,1.45vw,20px);line-height:1.48}
.prediction-story .walk-speech-content>.walk-payment{font-size:13px}
.prediction-story .walk-controls button{padding-block:7px}
</style>
