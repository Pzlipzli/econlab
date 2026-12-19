<script setup>
import {computed} from 'vue'
import {displayText} from '../i18n.js'
import katex from 'katex'
import 'katex/dist/katex.min.css'
const props=defineProps({tex:{type:String,required:true},display:{type:Boolean,default:true}})
const html=computed(()=>katex.renderToString(displayText(props.tex),{displayMode:props.display,throwOnError:false,trust:false,output:'htmlAndMathml'}))
</script>
<template><div class="math-formula" v-html="html"/></template>
<style>
.math-formula{max-width:100%;overflow-x:auto;overflow-y:hidden;padding:3px 0;font-size:1.04rem}.math-formula .katex-display{margin:.35em 0;text-align:left}.math-formula .katex-display>.katex{text-align:left}.math-formula .katex-html{white-space:nowrap}
</style>
