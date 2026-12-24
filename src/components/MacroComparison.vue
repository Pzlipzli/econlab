<script setup>
import {computed} from 'vue'
import {t,text} from '../i18n.js'
import {caseValues,macroCases} from '../macroCases.js'
import CaseComparison from './CaseComparison.vue'
const props=defineProps({id:String,step:Number,values:Object,controls:Array,story:Object,period:Number})
const emit=defineEmits(['opening','apply'])
const design=computed(()=>macroCases[props.id][props.step])
const config=computed(()=>{
 const {step,id}=props,base=design.value.plans[0].params
 const yesNo=x=>x?t('是','Yes'):t('否','No')
 const controls=props.controls.map(c=>({...c,label:typeof c.label==='string'?c.label:text(c.label)}))
 if(id==='technology'&&step===1)controls.push({key:'__neighbor',label:t('邻镇储蓄率','Neighbor saving'),format:x=>x<0?t('与本镇相同','Same as town'):x+'%'})
 if(id==='stabilization'&&step===1)controls.push({key:'__evidence',label:t('变化来源','Change'),format:x=>x==='lucas'?t('制度','Policy rule'):t('样本','Sample')})
 if(id==='stabilization'&&step===2)controls.push({key:'__expand',label:t('实际扩张','Expansion'),format:yesNo},{key:'__aware',label:t('预期扩张','Expected expansion'),format:yesNo})
 let note=''
 if(id==='technology'&&step!==3)note=t('当前年份','Selected year')+' '+props.period+(step===1?t(' · 资本按每单位有效劳动计',' · Capital per effective worker'):'')
 if(id==='dynamics')note=t('所选时期','Selected period')+' '+props.period+t(' · 第 0 期为冲击前',' · Period 0 precedes the shock')
 if(id==='islm')note=t('短期固定物价。金额是模型单位，和银行流水分开。','Fixed prices in the short run. The model uses illustrative units separate from bank transactions.')
 if(id==='islm'&&step===0)note+=t(' 本图采用定额税，比例税会改变 IS 斜率。',' This plot uses lump-sum taxes. A proportional tax changes the IS slope.')
 if(id==='inflation'&&step===2)note=t('从物价指数 100 开始。各列达标年份可能不同。','Prices start at 100. Target years may differ across columns.')
 return {kind:id,name:design.value.tab,note,controls:controls.map(c=>({...c,value:base[c.key]}))}
})
const solve=p=>caseValues(props.id,props.step,p,props.period)
</script>
<template>
<CaseComparison :config="config" :values="values" :story="story" :design="design" :solve="solve" @opening="emit('opening')" @apply="emit('apply',$event)"/>
</template>
