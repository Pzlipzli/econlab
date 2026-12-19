<script setup>
import {Play,Pause} from 'lucide-vue-next'
import {t} from '../i18n.js'
defineProps({playing:Boolean,stage:Number,progress:Number,stages:Array})
defineEmits(['toggle','step'])
</script>
<template>
 <div class="shop-playback"><button class="shop-play" :aria-label="playing?t('暂停讲解','Pause lesson'):t('播放讲解','Play lesson')" @click="$emit('toggle')"><Pause v-if="playing" :size="14"/><Play v-else :size="14"/></button><div class="segment-track" :aria-label="t('讲解进度，每步五秒','Lesson progress, five seconds per step')"><button v-for="(label,i) in stages" :key="i" class="progress-segment" :data-lesson="i" :aria-pressed="stage===i" :aria-label="`${i+1}. ${label}`" :title="`${i+1}. ${label} · ${t('5 秒','5 seconds')}`" @click="$emit('step',i)"><i :style="{width:`${i<stage?100:i===stage?Math.max(4,Math.min(1,progress)*100):0}%`}"/><span class="segment-tooltip">{{ i+1 }} · {{ label }}</span></button></div><span class="segment-count">{{ stage+1 }}/4</span></div>
</template>
