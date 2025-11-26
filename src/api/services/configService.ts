import apiClient from '../axios';
import type { SystemConfig } from '../../types/config'

/**
 * 配置服务
 */
export const configService = {
    /**
     * 获取系统配置
     * @returns 系统配置
     */
    async getSystemConfig(): Promise<SystemConfig> {
        try {
            const response = await apiClient.get<SystemConfig>('/config');
            return response.data
        } catch (error) {
            console.error('获取系统配置失败:', error)
            throw error
        }
    },

    /**
     * 刷新配置缓存（如果后端支持）
     * @returns 是否成功
     */
    async refreshConfig(): Promise<boolean> {
        try {
            await apiClient.post('/config/refresh')
            return true
        } catch (error) {
            console.error('刷新配置缓存失败:', error)
            return false
        }
    },
}