import { defineStore } from 'pinia'
import defaultThemeConfig from '../assets/config/theme.json'

// 主题配置接口
export interface ThemeConfig {
    colors: {
        primary: string;
        secondary1: string;
        secondary2: string;
        secondary3: string;
        background: string;
        cardBackground: string;
        textPrimary: string;
        textSecondary: string;
    };
    darkMode: boolean;
    layout: {
        sidebarWidth: number;
        contentMaxWidth: number;
        showSidebarOnMobile: boolean;
    };
    features: {
        enableComments: boolean;
        enableSocialShare: boolean;
        enableReadingProgress: boolean;
    };
    animations: {
        enableAnimations: boolean;
        animationSpeed: 'slow' | 'normal' | 'fast';
    };
    // 首屏模式配置
    heroMode: {
        enabled: boolean;
        backgroundImage: string;
        titleSize: 'medium' | 'large' | 'extra-large';
        showSocialLinks: boolean;
        socialLinks: {
            name: string;
            icon: string;
            url: string;
        }[];
    };
}

export const useThemeStore = defineStore('theme', {
    state: (): ThemeConfig => ({
        ...defaultThemeConfig as ThemeConfig
    }),

    getters: {
        cssVariables(state) {
            const variables: Record<string, string> = {}

            // 生成颜色变量
            Object.entries(state.colors).forEach(([key, value]) => {
                variables[`--color-${key}`] = value as string
            })

            // 布局变量
            variables['--sidebar-width'] = `${state.layout.sidebarWidth}px`
            variables['--content-max-width'] = `${state.layout.contentMaxWidth}px`

            // 动画变量
            const animationSpeeds = {
                slow: '0.6s',
                normal: '0.3s',
                fast: '0.15s'
            }
            variables['--animation-speed'] = animationSpeeds[state.animations.animationSpeed as keyof typeof animationSpeeds]

            // 首屏模式变量
            variables['--hero-bg-image'] = state.heroMode.backgroundImage ? `url(${state.heroMode.backgroundImage})` : 'none'

            // 标题大小变量
            const titleSizes = {
                medium: '2.5rem',
                large: '3.5rem',
                'extra-large': '5rem'
            }
            variables['--hero-title-size'] = titleSizes[state.heroMode.titleSize as keyof typeof titleSizes]

            return variables
        },

        isDarkMode(state) {
            return state.darkMode
        },

        isHeroModeEnabled(state) {
            return state.heroMode.enabled
        }
    },

    actions: {
        // 应用CSS变量到文档
        applyCssVariables() {
            const variables = this.cssVariables
            Object.entries(variables).forEach(([key, value]) => {
                document.documentElement.style.setProperty(key, value as string)
            })
        },

        // 从本地存储加载主题配置（保持向后兼容）
        loadFromLocalStorage() {
            const savedTheme = localStorage.getItem('blogThemeConfig')
            if (savedTheme) {
                try {
                    const parsedTheme = JSON.parse(savedTheme)
                    this.$patch(parsedTheme)
                    document.documentElement.classList.toggle('dark', parsedTheme.darkMode)
                    this.applyCssVariables()
                } catch (error) {
                    console.error('Failed to load theme from localStorage:', error)
                    // 如果本地存储加载失败，使用默认配置
                    this.$reset()
                    this.applyCssVariables()
                }
            } else {
                // 首次加载时应用默认配置
                this.applyCssVariables()
            }
        },

        // 简单的暗黑模式切换（仅保留基本功能）
        toggleDarkMode() {
            this.darkMode = !this.darkMode
            document.documentElement.classList.toggle('dark', this.darkMode)
            this.applyCssVariables()
        }
    }
})