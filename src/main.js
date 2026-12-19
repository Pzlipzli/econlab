import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import {displayText} from './i18n.js'
const app=createApp(App)
app.config.globalProperties.$display=displayText
app.mount('#app')

import './dashboard.css'

import './shop.css'

import './consumer.css'

import './islm-layout.css'

import './home.css'

import "./workbench-responsive.css"

import './design-system.css'
import './willow.css'
