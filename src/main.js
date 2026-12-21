import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import App from './App.vue'
import router from './router'
import './styles/main.css'

const pinia = createPinia()
// 持久化插件：把点赞、评论、浏览量等项目写入 localStorage，刷新后仍在
pinia.use(piniaPluginPersistedstate)

createApp(App).use(pinia).use(router).mount('#app')
