import {ref,shallowRef,readonly,onBeforeUnmount} from 'vue'
import {requestModel, validateConfig, TutorError} from './client.js'

const active = shallowRef(null)
let key = ''
export const connection = readonly(active)
export const configuring = ref(false)
export function openSettings() { configuring.value = true }
export function useConnection(config) {
  validateConfig(config)
  key = config.apiKey
  active.value = {provider:config.provider, model:config.model}
}
export function disconnect() {
  key = ''
  active.value = null
}
if (typeof window !== 'undefined') window.addEventListener('pagehide',()=>{
  configuring.value = false
  disconnect()
})

export function useModelRequest() {
  const busy = ref(false), error = ref('')
  let current
  function cancel() {
    current?.abort()
    current = null
    busy.value = false
    error.value = ''
  }
  onBeforeUnmount(cancel)
  async function send(payload, config) {
    if (busy.value) return
    const controller = new AbortController()
    current = controller
    busy.value = true
    error.value = ''
    const timeout = setTimeout(()=>{
      if (current !== controller) return
      cancel()
      error.value = 'timeout'
    },60000)
    try {
      const reply = await requestModel(config || {...active.value,apiKey:key},payload,controller.signal)
      if (current === controller) return reply
    } catch (e) {
      if (current === controller) error.value = e instanceof TutorError ? e.message : 'rejected'
    } finally {
      clearTimeout(timeout)
      if (current === controller) {
        busy.value = false
        current = null
      }
    }
  }
  return {busy,error,send,cancel}
}
