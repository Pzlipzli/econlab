<script setup>
import {ArrowRight,ArrowUpRight} from './pixelArrows.js'
import { computed, ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import {Construction,Languages} from 'lucide-vue-next'
import { fields, parseRoute, routePath } from './catalog.js'
import { language, t, text, displayText, readStored, writeStored } from './i18n.js'
import { closeTerm } from './glossary.js'
import LearningModule from './components/LearningModule.vue'
import {marketDay} from './marketDay.js'
import CatalogHome from './components/CatalogHome.vue'
import FieldIcon from './components/FieldIcon.vue'
import InternalTown from './components/InternalTown.vue'
import ModelSettings from './components/ModelSettings.vue'
import HoverMenu from './components/HoverMenu.vue'
import TermPopover from './components/TermPopover.vue'
const reasoningDemo=ref(location.hash.startsWith('#/demo/reasoning'))
const learningModule=ref(null), catalogHome=ref(null), townOpen=ref(false)
const route = ref(parseRoute(location.hash)), heading = ref(null)
const recent = ref(readStored('econlab-recent', null))
const field = computed(() => fields.find(f => f.id === route.value.field))
const model = computed(() => field.value?.models.find(m => m.id === route.value.model))
const recentField = computed(() => fields.find(f => f.id === recent.value?.field))
const recentModel = computed(() => recentField.value?.models.find(m => m.id === recent.value?.model && m.ready))
const groups = computed(() => [...new Set(field.value?.models.map(m => m.group.zh))])
const transitionName = ref('forward')
const related = computed(() => ({ islm: ['international', 'mf'], mf: ['macro', 'islm'], mm: ['investment', 'capm'] })[model.value?.id])
const relatedModel = computed(() => related.value && fields.find(f => f.id === related.value[0])?.models.find(m => m.id === related.value[1]))
function navigate(f = null, m = null, view = null) { townOpen.value=false; if(f&&!fields.find(x=>x.id===f)?.enabled)return;if(m&&!fields.find(x=>x.id===f)?.models.find(x=>x.id===m)?.ready)return;closeTerm();location.hash = routePath(f, m, view) }
function syncRoute() {
 reasoningDemo.value=location.hash.startsWith('#/demo/reasoning')
 const next = parseRoute(location.hash), old = route.value
 transitionName.value = next.field === old.field && next.model && old.model ? 'lateral' : !next.field || (!next.model && old.model && next.field === old.field) ? 'back' : 'forward'
 route.value = next;closeTerm()
 if (next.model) { recent.value = next; writeStored('econlab-recent', next) }
}
function recordRecentPhase(phase){if(!field.value||!model.value)return;recent.value={field:field.value.id,model:model.value.id,view:['game','lab','quiz'][phase]};writeStored('econlab-recent',recent.value)}
function focusPage() { nextTick(() => { if(!document.querySelector('.menu-trigger[aria-expanded="true"]')) { if(catalogHome.value) catalogHome.value.focus(); else heading.value?.focus({ preventScroll: true }) } }) }
watch([language, route], () => { document.title = `${reasoningDemo.value ? displayText(marketDay.title) : model.value ? displayText(text(model.value.name)) : field.value ? displayText(text(field.value.name)) : t('经济模型实验室', 'Economic Model Lab')} · EconLab` }, { immediate: true })
onMounted(() => window.addEventListener('hashchange', syncRoute))
onBeforeUnmount(() => window.removeEventListener('hashchange', syncRoute))
</script>
<template>
  <a class="skip-link" href="#main-content" @click.prevent="focusPage">{{ t('跳到主要内容', 'Skip to content') }}</a>
  <div :class="['app-frame','econ-design', { 'workbench-mode': model?.ready||reasoningDemo, 'catalog-mode':!model&&!townOpen&&!reasoningDemo }]">
    <header class="app-top"><button class="brand" @click="navigate()"><img src="/willow.svg" width="34" height="32" alt=""/>EconLab</button><ModelSettings :guide-available="learningModule?.phase===1" :guide-model="reasoningDemo?'micro-market':model?.id" @guide="learningModule?.openGuide($event)"/><HoverMenu :label="t('切换语言','Change language')" align="right"><template #trigger><Languages :size="16"/><span>{{ language==='zh'?'中文':'English' }}</span></template><button lang="zh-CN" :aria-current="language==='zh'?'true':undefined" @click="language='zh'">中文 <span>ZH</span></button><button lang="en" :aria-current="language==='en'?'true':undefined" @click="language='en'">English <span>EN</span></button></HoverMenu></header>
    <nav v-if="field||reasoningDemo" class="location-bar" :aria-label="t('领域与模型导航','Fields and models')">
      <button class="all-fields" @click="navigate()">{{ t('全部领域','All fields') }}</button><template v-if="reasoningDemo"><span class="slash">/</span><span>{{displayText(marketDay.title)}}</span></template><span v-if="field" class="slash">/</span>
      <HoverMenu v-if="field" :label="t('选择领域','Choose a field')"><template #trigger><FieldIcon v-if="field" :field="field.id" :size="16"/><span>{{ field ? text(field.name) : t('选择领域','Choose a field') }}</span></template><button v-for="f in fields" :key="f.id" :disabled="!f.enabled" :aria-current="field?.id===f.id?'true':undefined" @click="navigate(f.id)"><FieldIcon :field="f.id" :size="16"/>{{ text(f.name) }}</button></HoverMenu>
      <template v-if="model"><span class="slash">/</span><HoverMenu :key="field.id" :label="t('选择模型','Choose a model')"><template #trigger><span>{{ model ? text(model.name) : t('选择模型','Choose a model') }}</span></template><template v-for="group in groups" :key="group"><div class="menu-group-label">{{ text(field.models.find(m=>m.group.zh===group).group) }}</div><button v-for="m in field.models.filter(m=>m.group.zh===group)" :key="m.id" :disabled="!m.ready" :aria-current="model?.id===m.id?'true':undefined" @click="navigate(field.id,m.id)">{{ text(m.name) }}<small v-if="!m.ready">{{ t('筹备中','Planned') }}</small></button></template></HoverMenu></template>
    </nav>
    <div id="main-content" class="page-body"><div class="content-pane">
        <Transition :name="transitionName" mode="out-in" @after-enter="focusPage">
          <main v-if="reasoningDemo" class="model-page" key="market-day"><h1 ref="heading" tabindex="-1" class="sr-only">{{marketDay.title}}</h1><LearningModule ref="learningModule" id="micro-market" :demo-story="marketDay" @catalog="navigate('micro')"/></main><InternalTown v-else-if="townOpen" key="internal-town" @close="townOpen=false" @story="navigate('macro','islm','game')"/><CatalogHome v-else-if="!model" ref="catalogHome" :key="field?.id||'home'" :field="field" :recent-field="recentField" :recent-model="recentModel" :recent-view="recent?.view" @navigate="navigate" @town="townOpen=true"/>

          <main v-else :key="model.id+(route.view||'')" class="model-page"><h1 ref="heading" tabindex="-1" :class="{ 'sr-only': model.ready }">{{ text(model.name) }}</h1><LearningModule ref="learningModule" v-if="model.ready" :id="model.id" :key="model.id" :initial-phase="route.view==='lab'?1:route.view==='quiz'?2:0" @phase-change="recordRecentPhase" @catalog="navigate(field.id)"/><section v-else class="planned-model"><Construction :size="28" /><span class="model-status">{{ t('筹备中', 'Planned') }}</span><h2>{{ text(model.question) }}</h2><p>{{ t('这个模型尚未实现。这里保留其目录位置，后续将加入场景、图形、公式和机制解释。', 'This model is not implemented yet. Its place in the catalog is reserved for a future scene, diagrams, equations and mechanism explanations.') }}</p><button class="primary-button" @click="navigate('micro', 'supply')">{{ t('体验供需均衡', 'Explore supply & demand') }}<ArrowRight :size="15" /></button></section><div v-if="related && !model.ready" class="related-model"><span>{{ t('相关模型', 'Related model') }}</span><button @click="navigate(...related)">{{ text(relatedModel.name) }}<ArrowUpRight :size="13" /></button></div></main>
        </Transition>
      </div>
    </div>
    <footer class="app-footer"><span>EconLab · {{ t('从假设出发，理解变化。', 'From assumptions to understanding.') }}</span><span>{{ t('交互教学原型', 'Interactive learning prototype') }}</span></footer>
  </div>
  <TermPopover/>
</template>
