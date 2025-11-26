// 配置相关的模拟数据
import type { SystemConfig } from '../../types/config'

/**
 * 模拟的系统配置数据
 */
export const mockConfig: SystemConfig = {
    siteInfo: {
        title: '我的技术博客',
        subtitle: '分享技术，记录成长',
        description: '这是一个使用Vue 3和TypeScript构建的现代化博客系统',
        logoUrl: '/logo.png',
        faviconUrl: '/favicon.ico',
        copyright: '© 2024 我的技术博客. 保留所有权利。'
    },
    features: {
        enableComments: true,
        enableSocialShare: true,
        enableSearch: true,
        enableGuestView: true
    },
    pagination: {
        articlePageSize: 10,
        commentPageSize: 20,
        momentPageSize: 15
    }
}

/**
 * 模拟获取配置的延迟函数
 */
export const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

/**
 * 模拟的配置API响应
 */
export const getMockConfig = async (): Promise<SystemConfig> => {
    await delay(300) // 模拟网络延迟
    return { ...mockConfig }
}