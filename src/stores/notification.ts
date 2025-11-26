import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import notificationService from '../api/services/notification.service'
import type {
  Notification,
  NotificationListParams
} from '../types/notification'

export const useNotificationStore = defineStore('notification', () => {
  // 状态
  const notifications = ref<Notification[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const unreadCount = ref(0)
  const pagination = ref({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    pageSize: 20
  })

  // 计算属性
  const isLoading = computed(() => loading.value)
  const hasError = computed(() => error.value !== null)
  const notificationList = computed(() => notifications.value)
  const unreadNotifications = computed(() => 
    notifications.value.filter(n => !n.isRead)
  )
  const readNotifications = computed(() => 
    notifications.value.filter(n => n.isRead)
  )

  // 动作
  async function fetchNotifications(params?: NotificationListParams) {
    loading.value = true
    error.value = null
    try {
      const response = await notificationService.getNotifications(params)
      // 正确处理分页响应数据
      const pageData = response.data.data;
      notifications.value = pageData.content || []
      pagination.value = {
        currentPage: pageData.pageNumber || 1,
        totalPages: pageData.totalPages || 1,
        totalItems: pageData.totalElements || 0,
        pageSize: pageData.pageSize || 20
      }
      
      // 更新未读数量
      updateUnreadCount()
    } catch (err) {
      error.value = '获取通知列表失败'
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  async function fetchUnreadCount() {
    try {
      const response = await notificationService.getUnreadCount()
      unreadCount.value = response.data.count
    } catch (err) {
      console.error('获取未读通知数量失败', err)
    }
  }

  async function markAsRead(id: number) {
      try {
        const response = await notificationService.markAsRead(id)
        if (notifications.value) {
          const index = notifications.value.findIndex(n => n.id === id)
          if (index !== -1 && notifications.value[index]) {
              // 直接更新isRead属性，保持其他属性不变
              notifications.value[index].isRead = true
              unreadCount.value = Math.max(0, unreadCount.value - 1)
            }
        }
        return response.data
      } catch (err) {
      error.value = '标记已读失败'
      console.error(err)
      throw err
    }
  }

  async function markAllAsRead() {
    loading.value = true
    try {
      await notificationService.markAllAsRead()
        if (notifications.value) {
          notifications.value.forEach(notification => {
        notification.isRead = true
        })
        unreadCount.value = 0
      }
    } catch (err) {
      error.value = '标记全部已读失败'
      console.error(err)
      throw err
    } finally {
      loading.value = false
    }
  }

  async function deleteNotification(id: number) {
    try {
      await notificationService.deleteNotification(id)
      if (notifications.value) {
      const notification = notifications.value.find(n => n.id === id)
        if (notification && !notification.isRead) {
          unreadCount.value = Math.max(0, unreadCount.value - 1)
        }
        notifications.value = notifications.value.filter(n => n.id !== id)
      }
    } catch (err) {
      error.value = '删除通知失败'
      console.error(err)
      throw err
    }
  }

  async function batchDeleteNotifications(ids: number[]) {
    loading.value = true
    try {
      await notificationService.batchDeleteNotifications(ids)
      if (notifications.value) {
      
      // 更新未读数量
      const deletedUnreadCount = notifications.value
        .filter(n => ids.includes(n.id) && !n.isRead)
        .length
      unreadCount.value = Math.max(0, unreadCount.value - deletedUnreadCount)
      
      notifications.value = notifications.value.filter(n => !ids.includes(n.id))
      }
    } catch (err) {
      error.value = '批量删除通知失败'
      console.error(err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // 内部方法
  function updateUnreadCount() {
    unreadCount.value = notifications.value.filter(n => !n.isRead).length
  }

  function clearError() {
    error.value = null
  }

  function reset() {
    notifications.value = []
    unreadCount.value = 0
    error.value = null
    pagination.value = {
      currentPage: 1,
      totalPages: 1,
      totalItems: 0,
      pageSize: 20
    }
  }

  return {
    // 状态
    notifications,
    loading,
    error,
    unreadCount,
    pagination,
    
    // 计算属性
    isLoading,
    hasError,
    notificationList,
    unreadNotifications,
    readNotifications,
    
    // 动作
    fetchNotifications,
    fetchUnreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    batchDeleteNotifications,
    clearError,
    reset
  }
})