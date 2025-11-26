import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import './assets/styles/global.scss'
import { useThemeStore } from './stores/theme'
import { createInitializedUserStore } from './stores/user'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

const app = createApp(App)
const pinia = createPinia()

// 使用插件
app.use(pinia)
app.use(router)
app.use(ElementPlus)

// 初始化主题
const themeStore = useThemeStore()
// 从本地存储加载主题配置
themeStore.loadFromLocalStorage()

// 应用CSS变量到文档中
const applyThemeVariables = () => {
    const variables = themeStore.cssVariables
    Object.entries(variables).forEach(([key, value]) => {
        document.documentElement.style.setProperty(key, value as string)
    })
}

// 初始应用主题变量
applyThemeVariables()

// 监听主题变化，实时更新CSS变量
app.provide('themeUpdated', () => applyThemeVariables())

// 初始化用户状态（从本地存储恢复）
// 直接调用createInitializedUserStore确保userStore在应用启动时自动初始化
createInitializedUserStore()

// 挂载应用
app.mount('#app')
