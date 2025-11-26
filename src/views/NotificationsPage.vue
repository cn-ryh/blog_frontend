<template>
    <div class="notifications-page">
        <!-- 页面标题 -->
        <div class="page-header">
            <h1 class="page-title">通知中心</h1>
        </div>

        <div class="notifications-container">
            <!-- 通知操作栏 -->
            <div class="notification-actions">
                <button class="mark-all-read-btn" @click="markAllAsRead" :disabled="loading || !hasUnreadNotifications">
                    全部标记为已读
                </button>

                <div class="filter-tabs">
                    <button class="tab-btn" :class="{ active: activeTab === 'all' }" @click="activeTab = 'all'">
                        全部通知
                    </button>
                    <button class="tab-btn" :class="{ active: activeTab === 'unread' }" @click="activeTab = 'unread'">
                        未读通知
                        <span v-if="unreadCount > 0" class="badge">{{ unreadCount }}</span>
                    </button>
                    <button class="tab-btn" :class="{ active: activeTab === 'system' }" @click="activeTab = 'system'">
                        系统通知
                    </button>
                </div>
            </div>

            <!-- 加载状态 -->
            <div v-if="loading" class="loading-state">
                <div class="loading-spinner"></div>
                <p>加载中...</p>
            </div>

            <!-- 错误状态 -->
            <div v-else-if="error" class="error-state">
                <p>{{ error }}</p>
                <button @click="fetchNotifications" class="retry-btn">重试</button>
            </div>

            <!-- 通知列表 -->
            <div v-else-if="filteredNotifications.length > 0" class="notifications-list">
                <div v-for="notification in filteredNotifications" :key="notification.id" class="notification-item card"
                    :class="{ unread: !notification.isRead }" @click="handleNotificationClick(notification)">
                    <div class="notification-icon">
                        <svg v-if="notification.type === 'comment'" class="icon" viewBox="0 0 24 24">
                            <path
                                d="M20,2H4C2.89,2 2,2.89 2,4V22L6,18H20C21.11,18 22,17.11 22,16V4C22,2.89 21.11,2 20,2M14,12H6V10H14V12M18,8H6V6H18V8Z" />
                        </svg>
                        <svg v-else-if="notification.type === 'like'" class="icon" viewBox="0 0 24 24">
                            <path
                                d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z" />
                        </svg>
                        <svg v-else-if="notification.type === 'system'" class="icon" viewBox="0 0 24 24">
                            <path
                                d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z" />
                        </svg>
                        <svg v-else-if="notification.type === 'follow'" class="icon" viewBox="0 0 24 24">
                            <path
                                d="M16,13C17.66,13 19,11.66 19,10C19,8.34 17.66,7 16,7C14.34,7 13,8.34 13,10C13,11.66 14.34,13 16,13M8,13C9.66,13 11,11.66 11,10C11,8.34 9.66,7 8,7C6.34,7 5,8.34 5,10C5,11.66 6.34,13 8,13M8,17C5.24,17 3,14.76 3,12C3,9.24 5.24,7 8,7C10.76,7 13,9.24 13,12C13,14.76 10.76,17 8,17M16,17C13.24,17 11,14.76 11,12C11,9.24 13.24,7 16,7C18.76,7 21,9.24 21,12C21,14.76 18.76,17 16,17Z" />
                        </svg>
                    </div>

                    <div class="notification-content">
                        <p class="notification-text">{{ notification.content }}</p>
                        <span class="notification-time">{{ formatRelativeTime(notification.createdAt) }}</span>
                    </div>

                    <button class="mark-read-btn" @click.stop="markAsRead(notification.id)" v-if="!notification.isRead">
                        标为已读
                    </button>
                </div>
            </div>

            <!-- 空状态 -->
            <div v-else class="empty-state">
                <div class="empty-icon">
                    <svg viewBox="0 0 24 24">
                        <path
                            d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,17V16A6,6 0 0,0 18,10V9L16,7V5H18V4L20,2H16L14,4H13V2H11V4H10L8,2H4L6,4V5H8V7L6,9V10A6,6 0 0,0 12,16V17L13,16H15L16,17H13L12,17Z" />
                    </svg>
                </div>
                <h3 v-if="activeTab === 'unread'">暂无未读通知</h3>
                <h3 v-else-if="activeTab === 'system'">暂无系统通知</h3>
                <h3 v-else>暂无通知</h3>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
// import { useRouter } from 'vue-router';
import { userService } from '../api';
import type { Notification } from '../types/notification';

// const router = useRouter();

// 响应式数据
const loading = ref(false);
const error = ref('');
const notifications = ref<Notification[]>([]);
const activeTab = ref<'all' | 'unread' | 'system'>('all');
const markingAllAsRead = ref(false);

// 计算属性
const unreadCount = computed(() => {
    return notifications.value.filter((notification: Notification) => !notification.isRead).length;
});

const hasUnreadNotifications = computed(() => unreadCount.value > 0);

const filteredNotifications = computed(() => {
    let filtered = [...notifications.value];

    if (activeTab.value === 'unread') {
        filtered = filtered.filter(notification => !notification.isRead);
    } else if (activeTab.value === 'system') {
        filtered = filtered.filter(notification => notification.type === 'system');
    }

    // 按时间降序排序
    return filtered.sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
});

// 获取通知列表
const fetchNotifications = async () => {
    loading.value = true;
    error.value = '';

    try {
        const res = await userService.getNotifications();
        notifications.value = res.data.data.content || [];
    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : '获取通知列表失败';
        error.value = errorMessage;
        console.error('获取通知列表失败:', err);
    } finally {
        loading.value = false;
    }
};

// 标记单条通知为已读
const markAsRead = async (notificationId: number) => {
    try {
        await userService.markNotificationAsRead(notificationId);

        // 更新本地通知状态
        const notification = notifications.value.find((n: Notification) => n.id === notificationId);
        if (notification) {
            notification.isRead = true;
        }
    } catch (err) {
        console.error('标记通知为已读失败:', err);
        alert('标记失败，请稍后重试');
    }
};

// 标记所有通知为已读
const markAllAsRead = async () => {
    if (markingAllAsRead.value) return;

    markingAllAsRead.value = true;

    try {
        await userService.markAllNotificationsAsRead();

        // 更新本地所有通知状态
        notifications.value.forEach((notification: Notification) => {
            notification.isRead = true;
        });
    } catch (err) {
        console.error('标记所有通知为已读失败:', err);
        alert('操作失败，请稍后重试');
    } finally {
        markingAllAsRead.value = false;
    }
};

// 处理通知点击
const handleNotificationClick = async (notification: Notification) => {
    // 如果是未读通知，先标记为已读
    if (!notification.isRead) {
        await markAsRead(notification.id);
    }
};

// 格式化相对时间
const formatRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) {
        return '刚刚';
    } else if (diffInSeconds < 3600) {
        return `${Math.floor(diffInSeconds / 60)}分钟前`;
    } else if (diffInSeconds < 86400) {
        return `${Math.floor(diffInSeconds / 3600)}小时前`;
    } else if (diffInSeconds < 604800) {
        return `${Math.floor(diffInSeconds / 86400)}天前`;
    } else {
        return date.toLocaleDateString('zh-CN');
    }
};

// 监听标签页变化
watch(activeTab, () => {
    // 当切换到未读标签时，确保数据是最新的
    if (activeTab.value === 'unread') {
        fetchNotifications();
    }
});

// 生命周期
onMounted(() => {
    fetchNotifications();
});
</script>

<style lang="scss" scoped>
@use '../assets/styles/theme.scss';

.notifications-page {

    // 页面标题
    .page-header {
        text-align: center;
        margin-bottom: var(--spacing-xl);

        .page-title {
            font-size: var(--font-size-3xl);
            color: var(--text-primary);
            margin-bottom: var(--spacing-sm);
            font-family: var(--font-family-title);
        }
    }

    // 通知操作栏
    .notification-actions {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: var(--spacing-xl);
        flex-wrap: wrap;
        gap: var(--spacing-md);

        .mark-all-read-btn {
            padding: var(--spacing-xs) var(--spacing-lg);
            background-color: var(--primary-color);
            color: white;
            border-radius: var(--border-radius-medium);
            font-size: var(--font-size-sm);
            transition: background-color var(--transition-fast);

            &:hover:not(:disabled) {
                background-color: var(--primary-color-dark);
            }

            &:disabled {
                opacity: 0.6;
                cursor: not-allowed;
            }
        }

        .filter-tabs {
            display: flex;
            gap: var(--spacing-sm);

            .tab-btn {
                padding: var(--spacing-xs) var(--spacing-md);
                background-color: var(--background-secondary);
                color: var(--text-secondary);
                border-radius: var(--border-radius-medium);
                font-size: var(--font-size-sm);
                position: relative;
                transition: all var(--transition-fast);

                &:hover {
                    background-color: var(--background-tertiary);
                }

                &.active {
                    background-color: var(--primary-color);
                    color: white;
                }

                .badge {
                    position: absolute;
                    top: -8px;
                    right: -8px;
                    background-color: var(--danger-color);
                    color: white;
                    border-radius: 50%;
                    min-width: 18px;
                    height: 18px;
                    font-size: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 0 4px;
                }
            }
        }
    }

    // 加载状态
    .loading-state {
        text-align: center;
        padding: var(--spacing-3xl) 0;
        color: var(--text-secondary);

        .loading-spinner {
            width: 40px;
            height: 40px;
            border: 3px solid var(--border-color);
            border-top-color: var(--primary-color);
            border-radius: 50%;
            margin: 0 auto var(--spacing-md);
            animation: spin 1s linear infinite;
        }
    }

    // 错误状态
    .error-state {
        text-align: center;
        padding: var(--spacing-3xl) 0;
        color: var(--text-secondary);

        .retry-btn {
            display: inline-block;
            margin-top: var(--spacing-md);
            padding: var(--spacing-sm) var(--spacing-lg);
            background-color: var(--primary-color);
            color: white;
            border-radius: var(--border-radius-medium);
            transition: background-color var(--transition-fast);

            &:hover {
                background-color: var(--primary-color-dark);
            }
        }
    }

    // 通知列表
    .notifications-list {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-md);
    }

    // 通知项
    .notification-item {
        display: flex;
        align-items: flex-start;
        padding: var(--spacing-lg);
        cursor: pointer;
        transition: all var(--transition-fast);
        border-left: 3px solid transparent;

        &:hover {
            background-color: var(--background-tertiary);
        }

        &.unread {
            border-left-color: var(--primary-color);
            background-color: var(--primary-color-light);

            .notification-title {
                font-weight: bold;
            }
        }

        .notification-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background-color: var(--background-tertiary);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: var(--spacing-md);
            flex-shrink: 0;

            .icon {
                width: 20px;
                height: 20px;
                color: var(--primary-color);
            }
        }

        .notification-content {
            flex: 1;
            min-width: 0;

            .notification-title {
                font-size: var(--font-size-base);
                color: var(--text-primary);
                margin-bottom: var(--spacing-xs);
                font-weight: 500;
            }

            .notification-text {
                font-size: var(--font-size-sm);
                color: var(--text-secondary);
                margin-bottom: var(--spacing-xs);
                line-height: 1.5;
            }

            .notification-time {
                font-size: var(--font-size-xs);
                color: var(--text-tertiary);
            }
        }

        .mark-read-btn {
            padding: var(--spacing-xs) var(--spacing-sm);
            background-color: var(--secondary-color);
            color: white;
            border-radius: var(--border-radius-small);
            font-size: var(--font-size-xs);
            margin-left: var(--spacing-md);
            flex-shrink: 0;
            transition: background-color var(--transition-fast);

            &:hover {
                background-color: var(--secondary-color-dark);
            }
        }
    }

    // 空状态
    .empty-state {
        text-align: center;
        padding: var(--spacing-4xl) 0;
        color: var(--text-secondary);

        .empty-icon {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background-color: var(--background-tertiary);
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto var(--spacing-lg);

            svg {
                width: 40px;
                height: 40px;
                color: var(--text-tertiary);
            }
        }

        h3 {
            font-size: var(--font-size-xl);
            color: var(--text-primary);
            margin-bottom: var(--spacing-sm);
        }
    }
}

// 动画
@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

// 响应式设计
@media (max-width: 768px) {
    .notification-actions {
        flex-direction: column;
        align-items: stretch;
    }

    .filter-tabs {
        justify-content: center;
    }

    .notification-item {
        flex-wrap: wrap;

        .mark-read-btn {
            width: 100%;
            margin-left: 0;
            margin-top: var(--spacing-md);
        }
    }
}
</style>