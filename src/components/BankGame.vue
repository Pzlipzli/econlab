<script setup>
import {ArrowRight,ChevronRight} from '../pixelArrows.js'
import {ref,computed,watch,onMounted,onBeforeUnmount,nextTick} from 'vue'
import {BookOpen,ChartNoAxesCombined,Smartphone,History,Play,Pause,Maximize,X,Check,Map,GraduationCap} from 'lucide-vue-next'
import {t,language,displayText} from '../i18n.js'
import ReasoningCheck from './ReasoningCheck.vue'
import {islm as bankLesson} from '../predictions/macro-islm.js'
import {blankResponse,captureResponse} from '../predictions/storyReasoning.js'
import {translateEnglish} from '../english.js'
import StoryTasks from './StoryTasks.vue'
import StoryText from './StoryText.vue'
import StoryHistory from './StoryHistory.vue'
import {appendStoryEntry,rewindStoryEntry} from '../storyHistory.js'
import {storyTimeLabel} from '../townStoryTime.js'
import {storyJobs,taskState,validateTask,canAdvanceStory} from '../storyTasks.js'
import StoryRoom from './StoryRoom.vue'
import SceneLoading from './SceneLoading.vue'
import {useSceneLoading} from '../useSceneLoading.js'
import {bankSceneAssets} from '../sceneAssets.js'
import GameLedger from './GameLedger.vue'
import {storyPanelCue,panelCueAction} from '../storyPanelCue.js'
import {TRAVEL_MS,walkProgress,dialogueFrame,dialogueDuration,ARRIVAL_MS} from '../storyPresentation.js'
import BusinessRecords from './BusinessRecords.vue'
import {replayLedger} from '../settlementInfra.js'
import {reportLines,reportReachedEvents,reportAccount,reportBusiness} from '../reportGame.js'
import {longRunChapters} from '../longRunChapters.js'
import {chapterNotes} from '../longRunModels.js'
import {reportNotes} from '../dataChapter.js'
import {account} from '../gameAccounts.js'
import {businessRecords,unreadBusinessRecords} from '../businessRecords.js'
import TownMap from './TownMap.vue'

import MathFormula from './MathFormula.vue'
import {personName} from '../personNames.js'
import {people,stageCast} from '../townModel.js'

import {gameChapters as originalChapters,events,reachedEvents as originalReachedEvents,shopBalance,personalRecords} from '../bankGame.js'
import {spriteNames} from '../storyMotion.js'
import '../bank-game.css'
import {town,townEquilibrium,townProductionRows,moneyIncomeElasticity,moneyRateElasticity} from '../townEconomy.js'
import {bondTrade,candlesFor,generalChart} from '../bondMarket.js'
import {updatesFor,unreadUpdates} from '../gameUpdates.js'
const emit=defineEmits(['complete']);
function pauseStory(){historyDialog.value?.close();playing.value=false;clearTimeout(panelTimer);pendingCue.value=null;close()}
async function enterWorkbench(){pauseStory();if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{});emit('complete')}
defineExpose({pause:pauseStory});
const props=defineProps({active:{type:Boolean,default:true},curriculum:{type:String,default:'islm'}});
const isData=props.curriculum==='data',extra=longRunChapters[props.curriculum],hero=extra?.hero||'Alice',single=isData||!!extra;
const initialChapter=extra?props.curriculum:isData?'data':'intro';
const ledgerChapter=computed(()=>extra?'intro':chapter.value);
const gameChapters=extra?{[props.curriculum]:extra.lines}:isData?{data:reportLines}:originalChapters;
const reachedEvents=extra?()=>[]:isData?reportReachedEvents:originalReachedEvents;
const settlementError=ref('');
const tutorSession=ref({entries:[],question:''});
const chapter=ref(initialChapter),index=ref(0),playing=ref(false),panel=ref(''),person=ref('Alice'),root=ref(null),modal=ref(null),clock=ref(0),walk=ref(1),transition=ref(false),bondPrice=ref(100)
const jobAccepted=ref(false),jobRecords=ref({}),jobDrafts=ref({}),travelRequest=ref(null),travelError=ref(''),workReceipt=ref('');
const completedJobs=computed(()=>jobRecords.value[chapter.value]||{}),draftJobs=computed(()=>jobDrafts.value[chapter.value]||{}),jobState=computed(()=>taskState(chapter.value,index.value,completedJobs.value));
function saveJobDraft(draft){jobDrafts.value={...jobDrafts.value,[chapter.value]:{...draftJobs.value,[draft.id]:{values:draft.values,read:draft.read}}}}
function acceptJob(){jobAccepted.value=true;close();schedulePanel()}
function advanceStory(){
 if(!canAdvanceStory(chapter.value,index.value,completedJobs.value,jobAccepted.value)){open('tasks');return;}
 const nextIndex=index.value+1;if(nextIndex>=gameChapters[chapter.value].length)return;
 try{replayLedger(reachedEvents(chapter.value,nextIndex),ledgerChapter.value);settlementError.value='';close();travelRequest.value=null;index.value=nextIndex}catch(error){playing.value=false;settlementError.value='这笔业务未通过账务核对，已暂停。'+error.message}
}
function continueWork(){
 const nextLine=gameChapters[chapter.value][index.value+1];
 if(nextLine&&nextLine.scene!==current.value.scene){travelRequest.value={scene:nextLine.scene,index:index.value+1};travelError.value='';open('town')}else advanceStory()
}
function goToWork(scene){if(!travelRequest.value)return;if(scene!==travelRequest.value.scene){travelError.value='当前工作需要先去'+({bank:'Maple 银行',bakery:'Maple 面包店',workshop:'Noah 维修店'})[travelRequest.value.scene]+'。在地图上选择该地点再出发。';return}advanceStory()}
const jobExperiment=computed(()=>jobAccepted.value&&bankLesson.scenes[chapter.value+'.'+jobState.value.due?.id])
const response=ref(blankResponse())
watch([chapter,index],()=>{response.value=blankResponse()},{flush:'sync'})
const taskAction=computed(()=>jobExperiment.value
 ? response.value.initial?t('对照答案','Compare answers'):t('作出判断','Make a prediction')
 : t('办理当前任务','Handle current task'))
function submitBank(){
 const prompt=jobExperiment.value
 if(!prompt||panel.value!=='tasks')return
 const nextResponse=captureResponse(prompt,response.value)
 if(!nextResponse)return
 const {option,reason}=nextResponse.initial
 historyEntries.value=appendStoryEntry(historyEntries.value,historyEntry('choice',prompt.question,{
  target:'tasks',answer:prompt.options[option],studentReason:reason
 }))
 response.value=nextResponse
 playing.value=false
 close()
 resetDialogue()
 typingStartedAt.value=clock.value
}
function finishBankForecast(openLab){
 const due=jobState.value.due,prompt=jobExperiment.value,initial=response.value.initial
 if(!prompt||!due||!initial||panel.value!=='tasks')return
 const selected=prompt.options[initial.option]
 const answer={answer:selected,answerEn:translateEnglish(selected),studentReason:initial.reason}
 try{replayLedger(reachedEvents(chapter.value,index.value+1),ledgerChapter.value)}
 catch(e){settlementError.value=e.message;return}
 jobRecords.value={...jobRecords.value,[chapter.value]:{...completedJobs.value,[due.id]:{prediction:answer}}}
 workReceipt.value=due.outcome;settlementError.value='';close();continueWork()
 if(openLab)emit('complete',{...prompt.lab,review:{title:prompt.title,logic:prompt.logic}})
}
function completeJob(payload){
 const due=jobState.value.due;if(!jobAccepted.value||!due||due.id!==payload.id||!validateTask(due,payload.values,payload.read).ok)return;
 try{replayLedger(reachedEvents(chapter.value,index.value+1),ledgerChapter.value)}catch(error){settlementError.value=error.message;return}
 jobRecords.value={...jobRecords.value,[chapter.value]:{...completedJobs.value,[due.id]:{values:payload.values,read:payload.read}}};workReceipt.value=due.outcome;close();continueWork();
}
const current=computed(()=>gameChapters[chapter.value][index.value]),ids=computed(()=>reachedEvents(chapter.value,index.value)),balance=computed(()=>shopBalance(ids.value,ledgerChapter.value)),records=computed(()=>gameChapters[chapter.value].slice(0,index.value+1)),rate=computed(()=>{const r=records.value.filter(l=>l.rate);return r.length?r.at(-1).rate:5}),cast=computed(()=>sceneCast(chapter.value,index.value)),entry=ref([]),task=computed(()=>[...records.value].reverse().find(l=>l.task)?.task||['继续对话','Continue the conversation']),personal=computed(()=>personalRecords.find(p=>p.name===person.value)),cashTotal=computed(()=>balance.value.cash+balance.value.bonds+balance.value.equipment)
const label=pair=>pair[language.value==='zh'?0:1],money=n=>new Intl.NumberFormat(language.value==='zh'?'zh-CN':'en-US').format(n),sceneName=computed(()=>({bank:t('Maple 银行','Maple Bank'),bakery:t('Maple 面包店','Maple Bakery'),workshop:t('Noah 维修店','Noah’s Repairs')})[current.value.scene])
const sceneAssets=computed(()=>bankSceneAssets(current.value.scene))
const {sceneLoading,sceneLoaded,sceneTotal,sceneError,sceneRevision,retryScene}=useSceneLoading(sceneAssets,()=>chapter.value==='intro'?1:2)
let tick,sceneTimer,bondTimer,panelTimer,start=Date.now(),completedAt=null
const revealDialogue=ref(false),typingStartedAt=ref(0)
const dialogueText=computed(()=>displayText((()=>{if(jobExperiment.value)return (response.value.initial?jobExperiment.value.reveal:jobExperiment.value.opening)[0].text;if(jobState.value.due?.id==='report'&&chapter.value==='data')return '编辑在等最终稿。我得把产出、生活成本和就业分开核实，注明这些数字究竟覆盖谁，再签发今晚的简报。';return language.value==='zh'?current.value.zh:current.value.en})()))
const dialogue=computed(()=>dialogueFrame(dialogueText.value,clock.value,{arriving:!!entry.value.length,transitioning:transition.value,reveal:revealDialogue.value,startedAt:typingStartedAt.value}))
function resetDialogue(){const speech=root.value?.querySelector('.typed-dialogue');if(speech)speech.scrollTop=0;revealDialogue.value=false;typingStartedAt.value=0;completedAt=null}
watch(playing,value=>{if(value)completedAt=null})
watch(language,()=>{revealDialogue.value=false;typingStartedAt.value=clock.value;completedAt=null})
const guide=ref(false),checked=ref({}),ledgerSeen=ref({}),ledgerFocus=ref(''),ledgerSheet=ref(''),previousScene=ref('bank'),expandedFlow=ref(''),newsExpanded=ref(false)
// Story state belongs to this visit; remove legacy saved progress on entry.
for(const key of ['econ-bank-game-v2','bank-ledger-seen-v3','bank-checked-v1']){try{localStorage.removeItem(key)}catch{}}
const ledgerPending=computed(()=>[]);
const businessSeen=ref({}),ledgerMode=ref('records');
const business=computed(()=>extra?[]:isData?reportBusiness(ids.value):businessRecords(ids.value,chapter.value));
function readBusiness(key){businessSeen.value={...businessSeen.value,[key]:true}}
const showingDialogue=computed(()=>dialogue.value.ready&&!travelRequest.value)
const displayedPerson=computed(()=>showingDialogue.value?current.value.speaker:hero)
const profile=computed(()=>people[displayedPerson.value]);
const idleInstruction=computed(()=>{
 const destination=travelRequest.value?.scene
 if(destination)return t('在小镇地图中选择 '+({bank:'Maple 银行',bakery:'Maple 面包店',workshop:'Noah 维修店'})[destination]+'，前往办理下一项工作。','Choose the next workplace on the town map to continue your task.')
 if(transition.value||entry.value.length)return t('正在前往 '+sceneName.value+'。抵达后继续：','Arriving at '+sceneName.value+'. Next: ')+label(task.value)
 return label(task.value)
});
function viewStatement({key,values}){ledgerSeen.value={...ledgerSeen.value,[key]:values}}
function openAccount(name){ledgerMode.value='reports';ledgerFocus.value=name;ledgerSheet.value=ledgerPending.value.find(p=>p.entity===name)?.sheet||'balance';open('ledger',true)}
function openPhone(){if(single){open(extra?'news':'flows');return}open(['news','flows','bonds'].find(k=>unread(k))||'news')}
function markKind(kind){for(const u of updates.value.filter(u=>u.kind===kind))checkUpdate(u.id)}
function showNews(){newsExpanded.value=true;markKind('news')}
function showFlow(id){expandedFlow.value=id;for(const u of updates.value.filter(u=>u.kind==='flows'&&u.event===id))checkUpdate(u.id)}
const flowNew=id=>updates.value.some(u=>u.kind==='flows'&&u.event===id&&!checked.value[u.id]);


const updates=computed(()=>extra?[]:isData?ids.value.map(id=>({id:'data:'+id,kind:'flows',event:id})):updatesFor(chapter.value,index.value)),panelUpdates=computed(()=>updates.value.filter(u=>u.kind===panel.value));
const unread=kind=>kind==='ledger'?unreadBusinessRecords(business.value,businessSeen.value).length:unreadUpdates(updates.value,checked.value,kind).length;
function checkUpdate(id){checked.value={...checked.value,[id]:true}}
function tutorialNext(){next()}

function acknowledge(){try{localStorage.setItem('bank-guide-'+panel.value,'seen')}catch{}guide.value=false}
const pendingCue=ref(null);
function presentCue(){
 const cue=pendingCue.value;if(!cue)return;
 clearTimeout(panelTimer);pendingCue.value=null;
 const action=panelCueAction(panel.value,cue);
 if(action==='open')open(cue.panel);else playing.value=false;
 if(cue.panel==='ledger'&&(cue.focus||cue.sheet)){ledgerMode.value='reports';ledgerFocus.value=cue.focus;ledgerSheet.value=cue.sheet||'balance'}
 if(cue.expandNews)showNews();
}
function schedulePanel(){
 clearTimeout(panelTimer);if(!jobAccepted.value||jobState.value.due){pendingCue.value=null;return;}pendingCue.value=storyPanelCue(current.value,{arriving:!!entry.value.length||transition.value});
 if(single&&current.value.end){pendingCue.value=null;return;}
 if(!pendingCue.value)return;
 pendingCue.value.delay=Math.max(pendingCue.value.delay,(entry.value.length?ARRIVAL_MS:0)+dialogueDuration(dialogueText.value)+1000);
 // The visible story clock opens the panel only after the sentence has finished.
}
function sceneCast(c,i){const lines=gameChapters[c],scene=lines[i]?.scene;let start=i;while(start>0&&lines[start-1].scene===scene)start--;return [...new Set(lines.slice(start,i+1).flatMap(castFor))]}
function castFor(l){return l?stageCast(l):[]}
function selectBranch(c){close();branch(c)}
function next(){if(!props.active||sceneLoading.value)return;if(!jobAccepted.value){open('tasks');return}if(panel.value==='tasks')return;if(!dialogue.value.ready)return;if(!dialogue.value.complete){revealDialogue.value=true;return;}if(jobState.value.due){open('tasks');return;}if(pendingCue.value){if(clock.value>=pendingCue.value.delay)presentCue();return;}if(!current.value.end&&!current.value.choice&&index.value<gameChapters[chapter.value].length-1)continueWork();else playing.value=false}
function branch(key){logBranch(key);jobRecords.value={...jobRecords.value,[key]:{}};jobDrafts.value={...jobDrafts.value,[key]:{}};travelRequest.value=null;workReceipt.value='';settlementError.value='';businessSeen.value=Object.fromEntries(Object.entries(businessSeen.value).filter(([id])=>!id.startsWith(key+':')));ledgerSeen.value=Object.fromEntries(Object.entries(ledgerSeen.value).filter(([id])=>!id.startsWith(key+':')));checked.value=Object.fromEntries(Object.entries(checked.value).filter(([id])=>!id.startsWith(key+':')));playing.value=false;chapter.value=key;index.value=0}
let readTimer;
function open(key,keepFocus=false){clearTimeout(readTimer);playing.value=false;panel.value=key;guide.value=false;newsExpanded.value=false;if(key==='ledger'&&!keepFocus){ledgerMode.value=chapter.value==='intro'?'reports':'records';ledgerFocus.value=current.value.focus||(chapter.value==='intro'?'Alice':ledgerPending.value[0]?.entity);ledgerSheet.value=current.value.sheet||ledgerPending.value.find(p=>p.entity===ledgerFocus.value)?.sheet||'balance'}if(key==='bonds'||key==='economy'){readTimer=setTimeout(()=>{if(panel.value===key)markKind(key)},1200)}}
function stopBond(){clearInterval(bondTimer)}
function close(){clearTimeout(readTimer);panel.value='';clearInterval(bondTimer)}
function backdrop(e){if(e.target===modal.value){const r=modal.value.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}}
function key(e){if(!props.active||sceneLoading.value||historyVisible.value)return;if(panel.value==='tasks'||travelRequest.value)return;if(/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName))return;if(e.code==='Space'||e.code==='ArrowRight'){e.preventDefault();next()}}
async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await root.value.closest('.learning-module').requestFullscreen()}catch{}}
watch([chapter,index],([c,i],[oldC,oldI])=>{if(restoringHistory)return;const previous=gameChapters[oldC]?.[oldI];const changed=previous?.scene!==current.value.scene;previousScene.value=previous?.scene||current.value.scene;const prevCast=sceneCast(oldC,oldI);entry.value=cast.value.filter(n=>(n!=={bank:'Alice',bakery:'Maya',workshop:'Noah'}[current.value.scene]||(changed&&prevCast.includes(n)))&&(changed||!prevCast.includes(n)));if(changed||entry.value.length||current.value.payment||c!==oldC)close();clearTimeout(sceneTimer);transition.value=changed;start=Date.now()+(changed?TRAVEL_MS:0);clock.value=0;resetDialogue();walk.value=entry.value.length?0:1;schedulePanel()})
watch(()=>props.active,active=>{if(!active)pauseStory();else if(travelRequest.value)open('town');else schedulePanel()})
onMounted(()=>{start=Date.now();let lastTick=start;tick=setInterval(()=>{const now=Date.now(),dt=now-lastTick;lastTick=now;if(!props.active||sceneLoading.value||historyVisible.value||panel.value||document.hidden){start+=dt;return;}if(transition.value&&now>=start)transition.value=false;clock.value=Math.max(0,now-start);walk.value=walkProgress(clock.value,!!entry.value.length);
 if(dialogue.value.complete){if(pendingCue.value&&clock.value>=pendingCue.value.delay)presentCue();completedAt??=Date.now();if(playing.value&&!pendingCue.value&&Date.now()-completedAt>=4000)next()}else completedAt=null
 },16);open('tasks');window.addEventListener('keydown',key)})
onBeforeUnmount(()=>{clearTimeout(readTimer);clearInterval(tick);clearInterval(bondTimer);clearTimeout(sceneTimer);clearTimeout(panelTimer);window.removeEventListener('keydown',key)})
const quoteChapter=computed(()=>records.value.some(l=>l.rate)?chapter.value:'intro');
const currentQuote=computed(()=>bondTrade(quoteChapter.value));
const candles=computed(()=>candlesFor(quoteChapter.value));
const policyActive=computed(()=>chapter.value==='fiscal'?ids.value.includes('government'):chapter.value==='monetary'?ids.value.includes('sale'):false);
const chart=computed(()=>generalChart(single?'intro':chapter.value,policyActive.value));
const macro=computed(()=>chart.value.equilibrium),macroBase=townEquilibrium();
const macroMoney=n=>new Intl.NumberFormat(language.value==='zh'?'zh-CN':'en-US',{maximumFractionDigits:2}).format(n);
const townMoneyEquation=String.raw`H=25\left(\frac{Y}{10}\right)^{${moneyIncomeElasticity.toFixed(4)}}\left(\frac{0.05}{i}\right)^{${moneyRateElasticity.toFixed(4)}}`;
const macroRows=computed(()=>[['消费 C',macroBase.c,macro.value.c],['投资 I',macroBase.investment,macro.value.investment],['政府购买 G',macroBase.g,macro.value.g],['月度均衡产出 Y',macroBase.y,macro.value.y],['基础货币 H',macroBase.h,macro.value.h]]);
const trade=computed(()=>bondTrade(single?'intro':chapter.value));
const phone=computed(()=>['news','bonds','flows'].includes(panel.value));
const phoneUnread=()=>isData?unread('ledger'):unread('news')+unread('bonds');
const quoteY=v=>120-(v-100)*65;
const historyDialog=ref(null),historyVisible=ref(false),historyEntries=ref([])
let restoringHistory=false
const historyTime=computed(()=>{const t=storyTimeLabel((chapter.value==='intro'?0:1440)+510+index.value*5);return `第 ${t.day} 天 · ${t.time} · ${{intro:'开门营业',fiscal:'财政政策分支',monetary:'货币政策分支'}[chapter.value]||'工作日'}`})
function storySnapshot(){return {chapter:chapter.value,index:index.value,response:response.value,jobAccepted:jobAccepted.value,jobRecords:jobRecords.value,jobDrafts:jobDrafts.value,checked:checked.value,ledgerSeen:ledgerSeen.value,businessSeen:businessSeen.value,tutorSession:tutorSession.value}}
function historyEntry(kind,text,extra={}){return {kind,key:`${chapter.value}:${index.value}:${language.value}:${response.value.initial?'result':'start'}`,time:historyTime.value,place:sceneName.value,speaker:personName(kind==='dialogue'?current.value.speaker:hero),text,snapshot:storySnapshot(),...extra}}
function logDialogue(){if(restoringHistory||!props.active||!jobAccepted.value||!showingDialogue.value)return;historyEntries.value=appendStoryEntry(historyEntries.value,historyEntry('dialogue',dialogueText.value))}
function logJobAttempt(payload){const task=storyJobs[chapter.value].tasks.find(t=>t.id===payload.id);historyEntries.value=appendStoryEntry(historyEntries.value,historyEntry('choice',task.request,{target:'tasks',answer:task.fields.map(f=>`${f.label}：${payload.values[f.id]??'未填写'}${f.unit||''}`).join('；'),feedback:payload.ok?task.outcome:Object.values(payload.errors).join('；')}))}
function logBranch(key){if(restoringHistory||!jobAccepted.value||!['fiscal','monetary'].includes(key))return;historyEntries.value=appendStoryEntry(historyEntries.value,historyEntry('choice','接下来，跟随哪一种政策变化？',{target:'choice',answer:key==='fiscal'?'政府增加采购':'央行投放货币'}))}
function openHistory(){playing.value=false;historyVisible.value=true;historyDialog.value.open()}
async function jumpHistory(i){
 const {entry:chosen,entries}=rewindStoryEntry(historyEntries.value,i),s=chosen.snapshot
 replayLedger(reachedEvents(s.chapter,s.index),s.chapter)
 restoringHistory=true;playing.value=false;close();clearTimeout(sceneTimer);clearTimeout(panelTimer);pendingCue.value=null;travelRequest.value=null;travelError.value='';workReceipt.value='';settlementError.value=''
 chapter.value=s.chapter;index.value=s.index;response.value=s.response||blankResponse();jobAccepted.value=s.jobAccepted;jobRecords.value=s.jobRecords;jobDrafts.value=s.jobDrafts;checked.value=s.checked;ledgerSeen.value=s.ledgerSeen;businessSeen.value=s.businessSeen;tutorSession.value=s.tutorSession
 entry.value=[];transition.value=false;walk.value=1;previousScene.value=current.value.scene;start=Date.now();clock.value=0;resetDialogue();revealDialogue.value=true;historyEntries.value=entries
 await nextTick();restoringHistory=false;if(chosen.kind==='choice')open(chosen.target);else schedulePanel()
}
watch([chapter,index,jobAccepted,showingDialogue,()=>props.active,()=>!!response.value.initial],logDialogue,{flush:'post'})
const titles=computed(()=>({teacher:t('AI 教师','AI teacher'),ledger:t('账本与资产','Accounts & assets'),flows:t('资金流记录','Payment trail'),news:t('小镇新闻','Town news'),bonds:t('债券报价','Bond quotes'),economy:t('当前经济状态','Economic state'),history:t('通讯记录','Conversation log'),choice:t('明天会发生什么？','What happens tomorrow?'),help:t('在柜台另一边','Behind the counter'),town:t('Maple 小镇','Maple Town')}))
</script>
<template>
<section class="bank-game" :class="{'scene-loading':sceneLoading}" :aria-busy="sceneLoading" :key="sceneRevision" :data-chapter="chapter" :data-step="index" :data-task-due="jobState.due?.id" ref="root" :aria-label="extra?extra.title:t('银行工作人员像素游戏','Bank clerk pixel game')">
 <p v-if="settlementError" role="alert" class="settlement-error">{{settlementError}}</p><div class="game-world"><StoryRoom :scene="current.scene" game-mode :cast="cast" :speaker="current.speaker" :entrants="entry" :walk="walk" :clock="clock" :payment="current.payment" :payment-progress="Math.min(1,Math.max(0,(clock-2300)/2500))" :ready="dialogue.ready"/><div class="game-vignette"></div></div>
 <aside class="game-task" :inert="!!panel||transition||walk<1"><small class="bank-story-time">{{historyTime}}</small><span>{{hero.toUpperCase()}} · 今日工作 {{jobState.done}} / {{jobState.tasks.length}}</span><strong>{{jobState.active?.title||'今日工作已全部完成'}}</strong><button @click="open('tasks')">{{!jobAccepted?'接下工作':jobState.due?taskAction:'打开工作手册'}}<ChevronRight :size="15"/></button></aside>
 <div v-if="workReceipt&&!panel" class="work-receipt" role="status"><Check :size="18"/><p>{{workReceipt}}</p><button @click="workReceipt=''" aria-label="收起工作回执"><X :size="16"/></button></div>
 <Teleport v-if="active && !sceneLoading && !panel" to="#module-tool-stack">
 <nav class="story-tools game-tools" :inert="transition||walk<1" aria-label="游戏工具"><button @click="openHistory"><History/><span>查看记录</span></button><button @click="open('ledger')"><BookOpen/><span>账本与资产</span><b v-if="unread('ledger')">{{unread('ledger')}}</b></button><button @click="open('economy')"><ChartNoAxesCombined/><span>经济状态</span><b v-if="unread('economy')">{{unread('economy')}}</b></button><button @click="openPhone"><Smartphone/><span>实时消息</span><b v-if="phoneUnread()">{{phoneUnread()}}</b></button>
  <button @click="open('town')" class="town-map-button"><Map/><span>{{t('小镇地图','Town map')}}</span></button>
  <button @click="fullscreen"><Maximize/><span>{{t('全屏','Fullscreen')}}</span></button>
 </nav>
 </Teleport>
 <div v-if="panel" class="game-focus-shade" :class="{'choice-shade':panel==='choice'}" aria-hidden="true"></div>
 <Transition name="room-fade"><div v-if="transition" class="game-scene-change"><small>{{t('前往','ARRIVING AT')}}</small><strong>{{sceneName}}</strong><div class="travel-minimap"><TownMap :current="current.scene" :from="previousScene"/></div></div></Transition>
 <footer class="game-dialogue" :data-mode="showingDialogue?'dialogue':'task'" :inert="panel==='choice'||panel==='tasks'||!!travelRequest||!dialogue.ready"><div class="game-portrait"><img :src="`/assets/shop-interior/${spriteNames[displayedPerson]}.png`" alt=""/><small>{{personName(displayedPerson)}}</small></div><div class="character-profile"><strong>{{personName(displayedPerson)}}</strong><span>{{profile.age}} {{t('岁','years')}} · {{t(profile.role,profile.roleEn)}}</span><span>{{t(profile.education,profile.educationEn)}}</span><button @click="openAccount(displayedPerson)"><BookOpen :size="13"/>{{t('人物账本','Account')}}</button></div><div class="game-speech"><div class="game-speaker">{{personName(displayedPerson)}}<span v-if="displayedPerson===hero">{{t('你','YOU')}}</span></div><p v-if="!showingDialogue" class="typed-dialogue task-instruction">{{idleInstruction}}</p><p v-else class="typed-dialogue" role="button" tabindex="0" :aria-label="dialogueText" @click="revealDialogue=true" @keydown.enter.prevent="revealDialogue=true" @keydown.space.stop.prevent="revealDialogue=true"><span class="dialogue-measure" aria-hidden="true"><StoryText :text="dialogueText"/></span><span aria-hidden="true"><StoryText :text="dialogueText" :visible-length="dialogue.text.length"/></span></p><div v-if="showingDialogue" class="game-actions"><button v-if="current.panel" class="game-context" @click="open(current.panel)"><BookOpen :size="16"/>{{current.panel==='ledger' && current.focus ? current.focus+' · '+(current.sheet==='policy'?t('政策记账','Policy entries'):t('账本','Accounts')):titles[current.panel]}}<ChevronRight :size="15"/></button><span class="game-action-space"></span><template v-if="single&&current.end"><button class="game-primary" @click="enterWorkbench">进入本章工作台 <ArrowRight :size="16"/></button><button @click="open('economy')">回看简报</button></template><template v-else-if="current.choice||current.end"><button v-if="chapter!=='fiscal'" class="game-primary" @click="branch('fiscal')">{{t('政府增加采购','Government spending')}}</button><button v-if="chapter!=='monetary'" class="game-primary" @click="branch('monetary')">{{t('央行投放货币','Monetary expansion')}}</button><button v-if="current.end" class="game-primary" @click="enterWorkbench">进入本章工作台<ArrowRight :size="16"/></button><button v-if="current.end" @click="open('economy')">{{t('回顾变化','Review')}}</button></template><template v-else><button :aria-label="playing?t('暂停','Pause'):t('自动播放','Autoplay')" @click="playing=!playing"><Pause v-if="playing" :size="17"/><Play v-else :size="17"/></button><button class="game-primary" :disabled="!dialogue.ready||(dialogue.complete&&!!pendingCue)" @click="next">{{!dialogue.complete?t('显示全文','Show full text'):jobState.due?taskAction:t('继续','Continue')}}<ArrowRight :size="16"/></button></template></div></div></footer>
 <section v-if="panel==='choice'" class="story-choice" role="dialog" aria-modal="true" aria-labelledby="story-choice-title">
 <button class="story-choice-close" @click="close" :aria-label="t('关闭','Close')"><X :size="22"/></button>
 <div class="story-choice-rule" aria-hidden="true"><span></span>✦<span></span></div>
 <h2 id="story-choice-title">{{chapter==='intro'?t('明天，小镇会发生什么？','What will tomorrow bring?'):t('接下来，你想看看什么？','What would you like to explore next?')}}</h2>
 <div class="story-choice-options">
 <button @click="selectBranch('fiscal')"><span class="choice-number">01</span><span>{{t('政府增加采购','Government increases spending')}}</span><ArrowRight :size="24"/></button>
 <button @click="selectBranch('monetary')"><span class="choice-number">02</span><span>{{t('央行投放货币','Central bank injects money')}}</span><ArrowRight :size="24"/></button>
 </div>
 </section>
 <ReasoningCheck :module-id="curriculum" v-if="jobExperiment&&panel==='tasks'&&!sceneLoading&&active" :key="chapter+jobState.due.id" :prompt="jobExperiment" v-model:response="response" :action="t('继续剧情','Continue story')" @submit="submitBank" :error="settlementError" @finish="finishBankForecast" @cancel="close"/>
 <StoryTasks :goal="chapter==='intro'?displayText(bankLesson.goal):''" v-else-if="panel==='tasks'&&!sceneLoading&&active" :chapter="chapter" :index="index" :completed="completedJobs" :drafts="draftJobs" :accepted="jobAccepted" @close="close" @accept="acceptJob" @draft="saveJobDraft" @complete="completeJob" @attempt="logJobAttempt" @ledger="open('ledger')"/>
 <section v-if="panel && !['choice','tasks'].includes(panel)" ref="modal" role="region" aria-label="功能窗口" class="game-modal game-feature" :class="{'ledger-book':panel==='ledger','economy-board':panel==='economy','news-phone':phone,'town-feature':panel==='town','teacher-feature':panel==='teacher'}"><header><div><small>MAPLE BANK</small><h2>{{phone?'实时消息':titles[panel]}}</h2></div><button @click="close" :aria-label="t('关闭','Close')"><X/></button></header><div v-if="phone" class="phone-tabs"><button :class="{active:panel==='news'}" @click="open('news')">新闻<i v-if="unread('news')" class="unread-dot" aria-label="有未读新闻"/></button><button v-if="!single" :class="{active:panel==='bonds'}" @click="open('bonds')">债券行情<i v-if="unread('bonds')" class="unread-dot" aria-label="有行情变化"/></button><button :class="{active:panel==='flows'}" @click="open('flows')">交易通知</button></div><div class="game-modal-body"><div v-if="guide" class="game-first-guide"><strong>{{t('先看看这里怎么用','A quick introduction')}}</strong><p>{{panel==='ledger'?'业务记录按交易汇总，展开后清除提醒。财务报表实时更新，可切换账户查看。':panel==='bonds'?'蜡烛图展示虚拟报价的开、高、低、收；最后报价对应当前剧情。下方可核对成交记录。':panel==='economy'?'IS 与 LM 以一般性曲线表达均衡条件。灰色为原状态，彩色为当前状态。':panel==='choice'?'选择一条政策分支。每条分支均从共同起点开始。':'阅读当前记录，点击右上角关闭或窗口外灰色区域返回故事。'}}</p><button class="game-primary" @click="acknowledge">{{t('知道了','Got it')}}</button></div>
 <div v-if="panel==='teacher'&&isData"><h3>用记录回答问题</h3><p>先在地图选择账户，再在交易通知中核对付款方与收款方。产出、物价和就业的对照实验在本章工作台中。</p><button @click="enterWorkbench">打开工作台 <ArrowRight :size="16"/></button><p>{{reportNotes}}</p><p class="game-note">本章尚未连接 AI 教师，以上为固定学习提示。</p></div>
 <p v-if="panel==='town'&&travelRequest" class="travel-work-order">下一站：{{({bank:'Maple 银行',bakery:'Maple 面包店',workshop:'Noah 维修店'})[travelRequest.scene]}}。请在地图上选择地点并出发。</p><p v-if="panel==='town'&&travelError" role="alert" class="task-error">{{travelError}}</p><TownMap v-if="panel==='town'" :current="current.scene" :destination="travelRequest?.scene" @travel="goToWork" @account="openAccount"/>
 <p v-if="extra&&['ledger','flows'].includes(panel)" class="game-note">本章是规划与名册核查，没有新增货币交易。这里保留原小镇期初账户；教学指数和人数不会写入现金账本。</p><div v-if="panel==='ledger'" class="game-tabs"><button :class="{active:ledgerMode==='records'}" @click="ledgerMode='records'">业务记录</button><button :class="{active:ledgerMode==='reports'}" @click="ledgerMode='reports'">财务报表</button></div><BusinessRecords v-if="panel==='ledger' && ledgerMode==='records'" :records="business" :seen="businessSeen" @read="readBusiness"/><GameLedger v-if="panel==='ledger' && ledgerMode==='reports'" :ids="ids" :chapter="ledgerChapter" :account-provider="isData?reportAccount:account" :focus="ledgerFocus" :sheet="ledgerSheet" :pending="ledgerPending" :seen="ledgerSeen" @view="viewStatement"/>
 <BusinessRecords v-if="panel==='flows'" :records="business" :seen="businessSeen" @read="readBusiness"/>
 <template v-if="extra&&['news','economy','teacher'].includes(panel)"><h3>{{extra.title}}</h3><p>{{current.evidence}}</p><p>{{chapterNotes[curriculum]}}</p><p v-if="panel==='teacher'">以上为当前任务的固定学习提示，本章未连接AI教师。</p><button @click="enterWorkbench">用同一组设定进入工作台 <ArrowRight :size="16"/></button></template><template v-if="panel==='news'&&isData"><p class="news-kicker">MAPLE DAILY · 今晚截稿</p><h3>{{index<24?'简报正在核实':'不要把涨价写成增产'}}</h3><p>{{current.evidence}}</p><p>已确认的交易：{{business.length}} 笔。请在交易通知中展开核对。</p></template><template v-if="panel==='news'&&!single"><button class="news-read-card" @click="showNews"><Smartphone :size="20"/>{{chapter==='fiscal'?'政府增加早餐采购':chapter==='monetary'?'央行公布债券购买计划':'今日两笔设备贷款咨询'}}<i v-if="unread('news')" class="unread-dot" aria-label="未读新闻"/><ChevronRight :size="18"/></button><div v-if="newsExpanded"><p class="news-kicker">MAPLE DAILY · {{t('政策快讯','POLICY NEWS')}}</p><h3>{{chapter==='intro'?t('平常的一天，新的工作','An ordinary day, new assignments'):chapter==='fiscal'?t('政府扩大早餐采购','Government expands breakfast purchases'):t('央行买入已有债券','Central bank buys existing bonds')}}</h3><p>{{chapter==='intro'?t('Maya 与 Noah 提交了设备融资咨询。当前初步年利率为 5%。','Maya and Noah requested equipment financing. The indicative annual rate is 5%.'):chapter==='fiscal'?t('全镇新增公共采购 500,000 元，其中 Maya 的店获得 500 元，其余企业获得 499,500 元。款项由已有财政存款支付，税率与基础货币供给不变。','Town purchases rise by ¥500,000: ¥500 to Maya and ¥499,500 to other businesses, funded from treasury deposits. Tax rates and the monetary base are unchanged.'):t('央行面向全镇购债投放 2,499,971.52 元，其中Maya 个人获得 8,076.80 元。政府采购不变。','The central bank injects ¥2,499,971.52 through town-wide bond purchases, including ¥8,076.80 to Maya personally. Government purchases are unchanged.')}}</p></div></template>
 <template v-if="panel==='bonds'"><div class="quote-heading"><small>MAPLE TREASURY · MT105</small><h3>一年期零息债券</h3><span>虚拟行情 · 每份到期兑付 ¥105</span></div><svg viewBox="0 0 600 240" class="game-economic-chart"><path d="M30 20V210H580" fill="none" stroke="#9ba99a"/><g v-for="(q,n) in candles" :key="n"><title>{{`开 ${q.open.toFixed(2)} · 高 ${q.high.toFixed(2)} · 低 ${q.low.toFixed(2)} · 收 ${q.close.toFixed(2)}`}}</title><path :d="`M${65+n*40} ${quoteY(q.high)}V${quoteY(q.low)}`" :stroke="q.close>=q.open?'#418879':'#b77756'" stroke-width="2"/><rect :x="56+n*40" :y="Math.min(quoteY(q.open),quoteY(q.close))" width="18" :height="Math.max(2,Math.abs(quoteY(q.open)-quoteY(q.close)))" :fill="q.close>=q.open?'#418879':'#b77756'"/></g><text x="40" y="235">虚拟时序 →</text></svg><div class="bond-display"><div><small>最新价格</small><strong>¥{{currentQuote.price.toFixed(2)}}</strong></div><div><small>到期收益率</small><strong>{{(currentQuote.rate*100).toFixed(4)}}%</strong></div></div><h3>成交与结算详情</h3><table v-if="ids.includes('sale')"><tbody><tr><td>卖出方</td><td>Maya（个人）</td></tr><tr><td>成交数量</td><td>{{trade.quantity}} 份</td></tr><tr><td>成交价格</td><td>¥{{trade.price.toFixed(2)}}</td></tr><tr><td>结算金额</td><td :class="unread('bonds')?(trade.gain>0?'number-up':'number-down'):''">¥{{trade.proceeds.toFixed(2)}}</td></tr><tr><td>处置损益</td><td :class="unread('bonds')?(trade.gain>0?'number-up':'number-down'):''">{{trade.gain.toFixed(2)}}</td></tr></tbody></table><p v-else>本步骤尚无新的成交结算。</p><p class="game-note">虚拟报价序列，所有报价最小变动为 0.01 元，收益率由成交价反算。Maya 个人持有同一债券 80 份，成本每份 100 元。成交金额＝两位小数报价 × 整数份数。</p></template>
 <template v-if="panel==='economy'&&isData"><h3>今天的核对板</h3><p>{{current.evidence}}</p><table><thead><tr><th>已发生的业务</th><th>状态</th></tr></thead><tbody><tr v-for="b in business" :key="b.id"><td>{{b.title}}</td><td>双边核对通过</td></tr></tbody></table><template v-if="index>=13"><MathFormula tex="Y=200+(500-200)+80=80+100+400=580"/><p>本日这组生产链：消费80、库存投资100、政府购买400。580元不是全镇月度GDP。</p></template><p v-if="index>=17">名义产出580元；按基期价格计算的实际产出480元。</p><p v-if="index>=19">固定消费篮子：42元 → 55元；CPI为130.95。</p><p v-if="index>=23">就业60人保持不变；5人退出求职，参与率从70%降至65%。</p><p class="game-note">{{reportNotes}}</p><button @click="enterWorkbench">用同一组数据做对照实验 <ArrowRight :size="16"/></button></template><template v-if="panel==='economy'&&!single">
 <div class="town-macro-summary"><div><small>{{t(policyActive?'政策后的月度均衡目标':'小镇当前月度产出',policyActive?'MONTHLY EQUILIBRIUM TARGET':'CURRENT MONTHLY OUTPUT')}}</small><strong>¥{{macroMoney(macro.y)}}</strong></div><div><small>{{t('年利率','ANNUAL INTEREST')}}</small><strong>{{(macro.i*100).toFixed(2)}}%</strong></div></div>
 <p v-if="policyActive" class="game-note">{{t('曲线交点是计划支出与流动性需求共同决定的均衡目标。订单交付和付款按剧情逐笔入账，未完成的计划不会提前写入账本。','The intersection is an equilibrium target. Orders and payments enter the ledger as they occur; planned activity is not booked early.')}}</p>
 <svg class="game-economic-chart" viewBox="0 0 600 330" role="img" aria-label="全镇 IS LM 月度均衡"><defs><clipPath id="townChartClip"><rect x="70" y="30" width="490" height="250"/></clipPath></defs><path d="M70 30V280H560" fill="none" stroke="#899b94" stroke-width="2"/><text x="12" y="26">i（年）</text><text x="555" y="310">Y</text><g clip-path="url(#townChartClip)"><g v-if="policyActive" fill="none" stroke="#a1aba6" stroke-width="3" stroke-dasharray="7 6"><path :d="chart.oldIS"/><path :d="chart.oldLM"/></g><path :d="chart.is" fill="none" stroke="#d49b58" stroke-width="4"/><path v-if="chapter!=='intro'||current.curve!=='is'" :d="chart.lm" fill="none" stroke="#4d9c91" stroke-width="4"/><circle v-if="policyActive" :cx="chart.old.x" :cy="chart.old.y" r="5" fill="#a1aba6"/><circle v-if="chapter!=='intro'||current.curve==='both'" :cx="chart.point.x" :cy="chart.point.y" r="7" fill="#345f4e"/></g><g v-for="tick in chart.ticks" :key="tick.x"><text :x="tick.x" y="300" text-anchor="middle">{{tick.label}}</text></g><text x="38" y="37">10%</text><text x="38" y="283">1%</text><text x="220" y="325">{{t('月度产出（万元）','Monthly output (¥10,000)')}}</text></svg>
 <div class="town-curve-legend"><span>● IS</span><span>● LM</span><span v-if="policyActive">┄ {{t('共同起点','Baseline')}}</span></div>
 <table class="macro-table"><thead><tr><th>{{t('全镇指标','Town aggregate')}}</th><th>{{t('共同起点','Baseline')}}</th><th>{{t('当前均衡目标','Target')}}</th></tr></thead><tbody><tr v-for="r in macroRows" :key="r[0]"><td>{{r[0]}}</td><td>{{macroMoney(r[1])}}</td><td>{{macroMoney(r[2])}}</td></tr></tbody></table>
 <details class="town-model-details"><summary>{{t('小镇其他部门与产出构成','Town sectors and output')}}</summary><p>{{t('四位人物只是小镇的一小部分。其他居民、供应商、企业和银行仍在镇内，合并记账。下表为共同起点的月度增加值。','The four characters are a small part of the town. Other residents, suppliers, businesses and banks remain inside the economy and are consolidated below.')}}</p><table><tbody><tr v-for="r in townProductionRows()" :key="r[0]"><td>{{r[0]}}</td><td>{{macroMoney(r[1])}}</td></tr><tr><td>合计 Y</td><td>{{macroMoney(town.output)}}</td></tr></tbody></table><div class="policy-links"><button @click="openAccount('其他居民与企业')">其他居民与企业 <ArrowRight :size="16"/></button><button @click="openAccount('其他银行')">其他银行 <ArrowRight :size="16"/></button></div></details>
 <details class="town-model-details"><summary>{{t('均衡计算与口径','Equations and measurement')}}</summary><p>金额单位：百万元／月；i 为年利率小数；固定价格 P = 1。</p><MathFormula tex="C=6.5+0.65(0.72Y-7.2)"/><MathFormula tex="I=1.5-25(i-0.05)+100(i-0.05)^2"/><MathFormula tex="Y=C+I+G"/><MathFormula :tex="townMoneyEquation"/><p>居民税前收入为 0.8Y（劳动报酬 0.7Y＋分红 0.1Y），个人税后收入为 0.72Y。企业税前利润为 0.3Y，企业税与个人税均为 10%。居民消费随税后收入变化。H 为基础货币，流动性需求汇总公众持现和银行准备金需求；商业银行存款单列，不能重复加到 H 中。</p><p>上期生产增加值、C＋I＋G 与收入分配均对应 1,000 万元。政策分支由同一组方程求解。财政分支投资目标减少 24 万元，其中 Noah 的项目为 10 万元；货币分支投资目标增加 26 万元，其中 Maya 的烤箱为 10 万元。其余由其他部门承担。目标是月度流量，故事中的逐笔交易记录尚未执行完整的月度结账。</p></details>
 </template>

 <template v-if="panel==='help'"><p>左上的工作手册记录你的角色任务。打开凭证、填写业务单并提交后，相关交易才会继续；错误可以修改，未完成任务不能用自动播放跳过。换地点时在地图选中下一站出发。剧情记录可以回到之前的对话与选择。</p><p>{{'你扮演 '+hero+'。点击继续或按空格推进；自动播放可以随时暂停。'}}</p><p>{{t('左上是当前任务。右侧按钮打开账本、资金流和经济状态。打开窗口后也可以继续对话。','Your task is at top left. Tools on the right open accounts, payments and economic state. Continue dialogue while a window stays open.')}}</p><p v-if="extra">本章是连续角色任务。规划与就业名册不会产生资金转账；原账户可在地图和账本中查阅。工作台与故事共用教学设定。</p><p v-else-if="isData">本章是一段连续故事。地图中每座建筑连接对应账本，所有交易由同一结算系统逐笔核对。</p><p v-else>{{t('第一天结束后选择两个政策分支。每个分支从同一个起点开始，每次重新进入故事都会恢复初始状态。','Choose either policy after day one. Branches share a baseline; each new visit starts from the initial state.')}}</p></template>

 </div></section>
<SceneLoading :loading="sceneLoading" :loaded="sceneLoaded" :total="sceneTotal" :error="sceneError" :label="`第 ${chapter==='intro'?1:2} 天 · ${sceneName}`" @retry="retryScene"/><StoryHistory ref="historyDialog" :entries="historyEntries" @jump="jumpHistory" @close="historyVisible=false"/></section>
</template>
