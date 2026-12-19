<script setup>
import {ref,computed,watch} from 'vue'
import {Bookmark,ArrowUpRight} from 'lucide-vue-next'
import {fields} from '../catalog.js'
import {t,text} from '../i18n.js'
import {learningProgress,isLearningComplete,completedInField} from '../learningProgress.js'
import TownMapArtwork from './TownMapArtwork.vue'
import FieldIcon from './FieldIcon.vue'
import LearningCanvas from './LearningCanvas.vue'
const props=defineProps({field:Object,recentField:Object,recentModel:Object,recentView:String})
const emit=defineEmits(['navigate','town'])
const page=ref(0),filter=ref('all'),group=ref(''),heading=ref(null)
defineExpose({focus:()=>heading.value?.focus({preventScroll:true})})
const ready=f=>f?.models.filter(m=>m.ready)||[]
const completed=f=>completedInField(learningProgress.value,f.models)
const complete=m=>isLearningComplete(learningProgress.value[m.id])
const score=m=>Math.round(learningProgress.value[m.id]?.bestScore||0)
const groups=computed(()=>[...new Set(ready(props.field).map(m=>m.group.zh))])
const shown=computed(()=>ready(props.field).filter(m=>(!group.value||m.group.zh===group.value)&&(filter.value==='all'||(filter.value==='done'?complete(m):!complete(m)))))
const pages=computed(()=>Math.max(1,Math.ceil(shown.value.length/6)))
const rows=computed(()=>shown.value.slice(page.value*6,page.value*6+6))
watch([filter,group],()=>page.value=0)
watch(()=>props.field?.id,()=>{page.value=0;filter.value='all';group.value=''})
watch(pages,n=>page.value=Math.min(page.value,n-1))
</script>
<template><LearningCanvas>
 <main v-if="!field" class="landing entry-layout">
  <h1 ref="heading" tabindex="-1">{{t('从一个领域，进入一个问题。','Start with a field. Explore a question.')}}</h1>
  <div class="field-grid"><button v-for="f in fields" :key="f.id" class="field-tile" :disabled="!f.enabled" @click="emit('navigate',f.id)"><span class="field-icon"><FieldIcon :field="f.id"/></span><ArrowUpRight class="tile-arrow" :size="18" aria-hidden="true"/><strong>{{text(f.name)}}</strong><span class="field-description">{{text(f.description)}}</span><span class="course-progress" :aria-label="t('已完成','Completed')+' '+completed(f)+' / '+ready(f).length"><span class="course-track" role="progressbar" :aria-valuenow="completed(f)" :aria-valuemax="ready(f).length" aria-valuemin="0"><span :style="{width:(ready(f).length?completed(f)/ready(f).length*100:0)+'%'}"></span></span><span class="course-count">{{completed(f)}}/{{ready(f).length}}</span></span></button></div>
  <button class="town-home-entry" @click="emit('town')"><svg class="town-home-preview" viewBox="0 0 2000 1600" role="img" :aria-label="t('小镇地图','Town map')"><TownMapArtwork/></svg><span><small>ECONLAB · WILLOW CREEK</small><strong>{{t('探索背景的小镇','Explore the town behind the stories')}}</strong><ArrowUpRight :size="20" aria-hidden="true"/></span></button>
  <button v-if="recentModel" class="resume" @click="emit('navigate',recentField.id,recentModel.id,recentView)"><span class="resume-label">{{t('上次浏览','Last visited')}}</span><strong>{{text(recentModel.name)}}</strong><span class="resume-bottom"><span>{{text(recentField.name)}}</span><ArrowUpRight :size="18" aria-hidden="true"/></span></button>
  <div v-else class="resume resume-empty"><Bookmark :size="30" :stroke-width="1.5"/><span>{{t('这里可以留存上次浏览','Your last visit will appear here')}}</span></div>
 </main>
 <main v-else class="field-overview catalog-layout">
  <header class="catalog-heading"><p class="eyebrow">{{text(field.name)}}</p><h1 ref="heading" tabindex="-1">{{t('选择一个故事，探索其中的问题。','Choose a story. Explore its question.')}}</h1></header>
  <aside class="catalog-sidebar"><h2>{{text(field.name)}}</h2><span class="sidebar-label">{{t('学习进度','Learning progress')}}</span><strong class="catalog-count">{{completed(field)}}/{{ready(field).length}}</strong><div class="course-track" role="progressbar" :aria-label="t('学习进度','Learning progress')" :aria-valuenow="completed(field)" :aria-valuemax="ready(field).length" aria-valuemin="0"><span :style="{width:completed(field)/ready(field).length*100+'%'}"></span></div><nav class="catalog-filters" :aria-label="t('模块筛选','Filter modules')"><button v-for="[key,zh,en] in [['all','全部模块','All modules'],['todo','继续探索','Keep exploring'],['done','已经完成','Completed']]" :key="key" :aria-pressed="filter===key" @click="filter=key">{{t(zh,en)}}</button></nav><label v-if="groups.length>1" class="catalog-group-label">{{t('主题','Topic')}}<select v-model="group"><option value="">{{t('所有主题','All topics')}}</option><option v-for="g in groups" :key="g" :value="g">{{text(field.models.find(m=>m.group.zh===g).group)}}</option></select></label></aside>
  <section class="catalog-lessons" :aria-label="t('学习模块','Learning modules')"><button v-for="m in rows" :key="m.id" class="model-row" :class="{'lesson-complete':complete(m)}" @click="emit('navigate',field.id,m.id)"><span class="model-copy"><strong>{{text(m.name)}}</strong><small>{{text(m.question)}}</small></span><span v-if="complete(m)" class="score-stamp" :class="score(m)===100?'perfect':'passed'" :style="score(m)<100?{'--stamp-background':`hsl(103 38% ${78-(score(m)-80)*1.7}%)`}:{}" :aria-label="t('已完成','Completed')+' '+score(m)+' '+t('分','points')"><span>{{t('已完成','Completed')}}</span><strong>{{score(m)}}<small>{{t('分','pts')}}</small></strong></span></button><p v-if="!shown.length" class="empty-modules">{{t('完成的学习会留在这里。','Completed modules will appear here.')}}</p></section>
  <nav class="catalog-pagination" :aria-label="t('模块分页','Module pages')"><span>{{shown.length?page*6+1:0}}–{{Math.min((page+1)*6,shown.length)}} / {{shown.length}}</span><div><button :disabled="page===0" @click="page--">{{t('上一页','Previous')}}</button><button :disabled="page>=pages-1" @click="page++">{{t('下一页','Next')}}</button></div></nav>
 </main>
</LearningCanvas></template>

<style scoped>.town-home-preview{width:100%;height:156px;display:block;object-fit:cover;image-rendering:pixelated;border-radius:6px;background:#b8c99d}</style>
