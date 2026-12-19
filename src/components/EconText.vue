<script setup>
import {computed} from 'vue'
import {tokenizeTerms,openTerm} from '../glossary.js'
const props=defineProps({text:{type:String,default:''}})
const parts=computed(()=>tokenizeTerms(props.text))
</script>
<template><span class="econ-text"><template v-for="(part,i) in parts" :key="i"><a v-if="part.term" :href="`#term-${part.term}`" :data-term="part.term" aria-haspopup="dialog" @click.prevent.stop="openTerm(part.term,$event.currentTarget)">{{ part.text }}</a><template v-else>{{ part.text }}</template></template></span></template>
