import { ViteSSG } from 'vite-ssg/single-page'
import App from './App.vue'
import './fonts'
import './style.css'

export const createApp = ViteSSG(App)
