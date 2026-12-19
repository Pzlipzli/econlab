import { ref, watch } from 'vue'
import {translateEnglish} from './english.js'
export const displayText = value => language.value === 'en' ? translateEnglish(value) : value
export function readStored(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }
export function writeStored(key, value) { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* Storage may be unavailable. */ } }
export const language = ref(readStored('econlab-language', 'zh') === 'en' ? 'en' : 'zh')
export const t = (zh, en) => language.value === 'zh' ? zh : en
export const text = pair => pair?.[language.value] ?? ''
watch(language, value => { document.documentElement.lang = value === 'zh' ? 'zh-CN' : 'en'; document.title = value === 'zh' ? 'EconLab · 经济模型实验室' : 'EconLab · Economic Model Lab'; document.querySelector('meta[name=description]')?.setAttribute('content',value==='zh'?'EconLab — 通过故事、互动模型与练习学习经济学。':'EconLab — Learn economics through stories, interactive models and practice.'); writeStored('econlab-language', value) }, { immediate: true })
