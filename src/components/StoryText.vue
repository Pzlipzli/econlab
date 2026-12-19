<script setup>
import {computed} from 'vue'
import {displayText,language} from '../i18n.js'
import {englishSource} from '../english.js'
import {bridgeEmphasis} from '../predictions/dialogue.js'
import {marketDayEmphasis} from '../marketDay.js'
import emphasis from '../storyEmphasis.json'
import {storyTextSegments} from '../storyText.js'
const props=defineProps({text:{type:String,required:true},visibleLength:{type:Number,default:undefined}})
const segments=computed(()=>{
 const text=displayText(props.text),source=englishSource.get(props.text)||props.text
 const quotes=(emphasis[source]||marketDayEmphasis[source]||bridgeEmphasis[source]||[]).map(displayText)
 const highlights=language.value==='en'&&quotes.length&&!quotes.some(q=>text.includes(q))?[text]:quotes
 return storyTextSegments(text,props.visibleLength,highlights)
})
</script>
<template><template v-for="(segment,i) in segments" :key="i"><strong v-if="segment.strong" class="story-knowledge">{{segment.text}}</strong><template v-else>{{segment.text}}</template></template></template>
<style scoped>.story-knowledge{font-weight:750;color:inherit}</style>
