import { defineStore } from 'pinia'
import apiClient from '../api/axios'
import { setLocalStorage, getLocalStorage, removeLocalStorage } from '../utils/storageUtils'
import type { SystemConfig } from '../types/config'

// 存储键名
const CONFIG_STORAGE_KEY = 'blog_system_config'

// 默认配置
const defaultConfig: SystemConfig = {
    siteInfo: {
        title: 'cn_ryh\'s Blog',
        subtitle: '个人博客',
        description: '一个简洁的博客系统',
    },
    features: {
        enableComments: true,
        enableSocialShare: true,
        enableSearch: true,
        enableGuestView: true,
    },
    pagination: {
        articlePageSize: 10,
        commentPageSize: 20,
        momentPageSize: 15,
    },
}

export const useConfigStore = defineStore('config', {
    state: () => ({
        config: { ...defaultConfig } as SystemConfig,
        isLoading: false,
        isLoaded: false,
        lastUpdated: 0,
    }),

    getters: {
        /**
         * 获取站点信息
         */
        siteInfo: (state) => state.config.siteInfo,

        /**
         * 获取功能开关
         */
        features: (state) => state.config.features,

        /**
         * 获取分页配置
         */
        pagination: (state) => state.config.pagination,

        /**
         * 检查配置是否已加载
         */
        isConfigReady: (state) => state.isLoaded,
    },

    actions: {
        /**
         * 从后端获取配置
         */
        async fetchConfig() {
            this.isLoading = true
            try {
                const response = await (await apiClient.get<SystemConfig>('/config')).data

                // 更新配置
                this.config = { ...response }
                this.isLoaded = true
                this.lastUpdated = Date.now()

                // 保存到localStorage
                this.saveConfigToStorage()

                return response
            } catch (error) {
                console.error('获取系统配置失败:', error)
                // 尝试从localStorage恢复配置
                this.loadConfigFromStorage()
                throw error
            } finally {
                this.isLoading = false
            }
        },

        /**
         * 从localStorage加载配置
         */
        loadConfigFromStorage() {
            try {
                const storedConfig = getLocalStorage<SystemConfig>(CONFIG_STORAGE_KEY)
                if (storedConfig) {
                    this.config = { ...storedConfig }
                    this.isLoaded = true
                    return true
                }
            } catch (error) {
                console.error('从localStorage加载配置失败:', error)
            }
            return false
        },

        /**
         * 保存配置到localStorage
         */
        saveConfigToStorage() {
            try {
                setLocalStorage(CONFIG_STORAGE_KEY, this.config)
                return true
            } catch (error) {
                console.error('保存配置到localStorage失败:', error)
                return false
            }
        },

        /**
         * 清除存储的配置
         */
        clearConfigStorage() {
            try {
                removeLocalStorage(CONFIG_STORAGE_KEY)
                return true
            } catch (error) {
                console.error('清除配置存储失败:', error)
                return false
            }
        },

        /**
         * 强制刷新配置
         */
        async refreshConfig() {
            this.isLoaded = false
            return this.fetchConfig()
        },

        /**
         * 获取单个配置项
         * @param path 配置路径，如 'siteInfo.title'
         * @param defaultValue 默认值
         */
        getConfigItem<T = any>(path: string, defaultValue?: T): T | undefined {
            const keys = path.split('.')
            let value: any = this.config

            for (const key of keys) {
                if (value && typeof value === 'object' && key in value) {
                    value = value[key]
                } else {
                    return defaultValue
                }
            }

            return value
        },
    },
})