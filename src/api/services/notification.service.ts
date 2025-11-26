import apiClient from '../axios'
import type {
    NotificationListParams,
    NotificationListResponse,
    RNotification
} from '../../types/notification'

const notificationService = {
    /**
     * 获取通知列表
     * @param params 查询参数
     * @returns 通知列表响应
     */
    getNotifications(params?: NotificationListParams) {
        return apiClient.get<NotificationListResponse>('/notifications', { params })
    },

    /**
     * 获取未读通知数量
     * @returns 未读通知数量
     */
    getUnreadCount() {
        return apiClient.get<{ count: number }>('/notifications/unread-count')
    },

    /**
     * 标记通知为已读
     * @param id 通知ID
     * @returns 更新后的通知
     */
    markAsRead(id: number) {
        return apiClient.put<RNotification>(`/notifications/${id}/read`)
    },

    /**
     * 标记所有通知为已读
     * @returns 操作结果
     */
    markAllAsRead() {
        return apiClient.put<{ message: string }>('/notifications/read-all')
    },

    /**
     * 删除通知
     * @param id 通知ID
     * @returns 操作结果
     */
    deleteNotification(id: number) {
        return apiClient.delete<{ message: string }>(`/notifications/${id}`)
    },

    /**
     * 批量删除通知
     * @param ids 通知ID数组
     * @returns 操作结果
     */
    batchDeleteNotifications(ids: number[]) {
        return apiClient.post<{ message: string }>('/notifications/batch-delete', { ids })
    }
}

export default notificationService