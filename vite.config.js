import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import {localizeTemplates} from './scripts/localize-templates.mjs'
export default defineConfig({ plugins: [localizeTemplates(),vue()] })
