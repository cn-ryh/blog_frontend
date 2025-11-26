<template>
    <div class="admin-layout">
        <!-- 管理侧边栏 -->
        <aside class="admin-sidebar" :class="{ collapsed: isSidebarCollapsed }">
            <div class="sidebar-header">
                <h1 class="sidebar-title">后台管理</h1>
                <button class="toggle-sidebar-btn" @click="toggleSidebar" aria-label="切换侧边栏">
                    <svg class="icon" viewBox="0 0 24 24">
                        <path d="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z" />
                    </svg>
                </button>
            </div>

            <nav class="sidebar-nav">
                <ul class="nav-list">
                    <li class="nav-item">
                        <router-link to="/admin/basic-settings" class="nav-link" active-class="active">
                            <svg class="icon" viewBox="0 0 24 24">
                                <path
                                    d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" />
                            </svg>
                            <span class="nav-text">基础设置</span>
                        </router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/admin/theme-settings" class="nav-link" active-class="active">
                            <svg class="icon" viewBox="0 0 24 24">
                                <path
                                    d="M12,3C16.97,3 21,6.58 21,11C21,15.42 16.97,19 12,19C7.03,19 3,15.42 3,11C3,6.58 7.03,3 12,3M12,5C8.14,5 5,8.14 5,12C5,15.86 8.14,19 12,19C15.86,19 19,15.86 19,12C19,8.14 15.86,5 12,5M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7Z" />
                            </svg>
                            <span class="nav-text">主题设置</span>
                        </router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/admin/articles" class="nav-link" active-class="active">
                            <svg class="icon" viewBox="0 0 24 24">
                                <path
                                    d="M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.9 20.1,3 19,3Z" />
                            </svg>
                            <span class="nav-text">文章管理</span>
                        </router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/admin/comments" class="nav-link" active-class="active">
                            <svg class="icon" viewBox="0 0 24 24">
                                <path
                                    d="M9,22A1,1 0 0,1 8,21V18H4A2,2 0 0,1 2,16V4C2,2.89 2.9,2 4,2H20A2,2 0 0,1 22,4V16A2,2 0 0,1 20,18H13.9L10.2,21.71C10,21.9 9.75,22 9.5,22V22H9Z" />
                            </svg>
                            <span class="nav-text">评论管理</span>
                        </router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/admin/users" class="nav-link" active-class="active">
                            <svg class="icon" viewBox="0 0 24 24">
                                <path
                                    d="M16,13C15.71,13 15.38,13 15.03,13.05C16.19,13.89 17,15 17,16.5V19H23V17L20,15V12C20,10 17.97,8.17 16,8.17C13.65,8.17 12,10.16 12,12.83C12,13.07 12,13.31 12.03,13.55C11.71,13.5 11.38,13.46 11,13.46C8.79,13.46 7,15.25 7,17.46V19H9V17.46C9,16.82 9.35,16.27 9.89,16C9.67,15.5 9.5,14.86 9.5,14.17C9.5,11.69 11.43,9.67 14,9.67C15.45,9.67 16.69,10.65 17.23,11.94C17.75,11.6 18.32,11.38 19,11.38V14H16M14,1C11.79,1 10,2.79 10,5C10,7.21 11.79,9 14,9C16.21,9 18,7.21 18,5C18,2.79 16.21,1 14,1Z" />
                            </svg>
                            <span class="nav-text">用户管理</span>
                        </router-link>
                    </li>
                </ul>
            </nav>
        </aside>

        <!-- 主内容区域 -->
        <main class="admin-content" :class="{ 'sidebar-collapsed': isSidebarCollapsed }">
            <!-- 顶部导航栏 - 灵动岛样式 -->
            <DynamicIslandHeader />
            <!-- 侧边栏切换按钮 -->
            <button class="mobile-sidebar-toggle absolute top-4 left-4 z-1001" @click="toggleSidebar" aria-label="移动端切换侧边栏">
                <svg class="icon" viewBox="0 0 24 24">
                    <path d="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z" />
                </svg>
            </button>
            <!-- 移动端返回网站按钮 -->
            <router-link to="/" class="back-to-site absolute top-4 right-4 z-1001" aria-label="返回网站">
                <svg class="icon" viewBox="0 0 24 24">
                    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                </svg>
            </router-link>

            <!-- 页面内容 -->
            <div class="admin-page-container">
                <slot></slot>
            </div>
        </main>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useUserStore } from '../../stores/user';
import DynamicIslandHeader from './DynamicIslandHeader.vue';

// const router = useRouter(); // 暂时移除未使用的router
const userStore = useUserStore();

// 侧边栏折叠状态 - 直接根据窗口大小初始化，避免页面加载时的闪烁
const isSidebarCollapsed = ref(window.innerWidth < 768);
const userName = ref('管理员');

// 切换侧边栏
const toggleSidebar = () => {
    isSidebarCollapsed.value = !isSidebarCollapsed.value;
};

// 移除未使用的logout函数

// 处理窗口大小变化
const handleResize = () => {
    if (window.innerWidth < 768) {
        isSidebarCollapsed.value = true;
    } else if (window.innerWidth >= 768) {
        isSidebarCollapsed.value = false;
    }
};

// 生命周期
onMounted(() => {
    // 初始化用户名
    if (userStore.user?.username) {
        userName.value = userStore.user.username;
    }

    // 添加窗口大小变化监听
    window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
    window.removeEventListener('resize', handleResize);
});
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';

.admin-layout {
    display: flex;
    height: 100vh;
    overflow: hidden;
    background-color: var(--background);
}

// 侧边栏样式
.admin-sidebar {
    width: 250px;
    background-color: var(--card-background);
    box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    transition: width 0.3s ease;
    position: relative;
    z-index: 100;

    &.collapsed {
        width: 60px;
    }

    .sidebar-header {
        padding: var(--spacing-lg);
        border-bottom: 1px solid var(--border-color);
        display: flex;
        align-items: center;
        justify-content: space-between;

        .sidebar-title {
            font-size: var(--font-size-xl);
            color: var(--primary-color);
            margin: 0;
            transition: opacity 0.3s ease;
        }

        .toggle-sidebar-btn {
            background: none;
            border: none;
            color: var(--text-secondary);
            cursor: pointer;
            padding: var(--spacing-sm);
            border-radius: var(--border-radius-medium);
            transition: all 0.3s ease;

            &:hover {
                background-color: rgba(0, 0, 0, 0.05);
                color: var(--primary-color);
            }

            .icon {
                width: 20px;
                height: 20px;
                fill: currentColor;
            }
        }
    }

    .sidebar-nav {
        flex: 1;
        padding: var(--spacing-md) 0;

        .nav-list {
            list-style: none;
            margin: 0;
            padding: 0;

            .nav-item {

                .nav-link {
                    display: flex;
                    align-items: center;
                    padding: var(--spacing-md) var(--spacing-lg);
                    color: var(--text-primary);
                    text-decoration: none;
                    transition: all 0.3s ease;

                    &:hover {
                        background-color: rgba(255, 156, 187, 0.1);
                        color: var(--primary-color);
                    }

                    &.active {
                        background-color: rgba(255, 156, 187, 0.2);
                        color: var(--primary-color);
                        border-left: 3px solid var(--primary-color);
                    }

                    .icon {
                        width: 24px;
                        height: 24px;
                        fill: currentColor;
                        margin-right: var(--spacing-md);
                    }

                    .nav-text {
                        transition: opacity 0.3s ease;
                    }
                }
            }
        }
    }

    // 折叠状态样式
    &.collapsed {

        .sidebar-title,
        .nav-text {
            opacity: 0;
            pointer-events: none;
        }

        .nav-link {
            justify-content: center;

            .icon {
                margin-right: 0;
            }
        }

        .toggle-sidebar-btn {
            margin-left: auto;
        }
    }
}

// 主内容区域样式
.admin-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    transition: margin-left 0.3s ease;

    &.sidebar-collapsed {
        margin-left: 0;
    }

    .admin-header {
        padding: var(--spacing-md) var(--spacing-lg);
        background-color: var(--card-background);
        border-bottom: 1px solid var(--border-color);
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

        .mobile-sidebar-toggle {
            display: none;
            background: none;
            border: none;
            color: var(--text-primary);
            cursor: pointer;
            padding: var(--spacing-sm);
            border-radius: var(--border-radius-medium);

            .icon {
                width: 24px;
                height: 24px;
                fill: currentColor;
            }
        }

        .header-right {
            display: flex;
            align-items: center;
            gap: var(--spacing-lg);

            .back-to-site {
                color: var(--primary-color);
                text-decoration: none;
                padding: var(--spacing-sm) var(--spacing-md);
                border-radius: var(--border-radius-medium);
                transition: all 0.3s ease;

                &:hover {
                    background-color: rgba(255, 156, 187, 0.1);
                }
            }

            .user-info {
                display: flex;
                align-items: center;
                gap: var(--spacing-md);

                .user-name {
                    font-weight: 500;
                    color: var(--text-primary);
                }

                .logout-btn {
                    padding: var(--spacing-xs) var(--spacing-md);
                    background-color: transparent;
                    border: 1px solid var(--border-color);
                    color: var(--text-secondary);
                    border-radius: var(--border-radius-medium);
                    cursor: pointer;
                    transition: all 0.3s ease;

                    &:hover {
                        background-color: #f44336;
                        color: white;
                        border-color: #f44336;
                    }
                }
            }
        }
    }

    .admin-page-container {
        flex: 1;
        overflow-y: auto;
        padding: var(--spacing-xl);
    }
}

// 移动端按钮样式
.mobile-sidebar-toggle {
    display: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(0, 0, 0, 0.1);
    color: var(--text-primary);
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(8px);
    
    // 深色模式样式
    :deep(.dark &) {
        background-color: rgba(26, 32, 44, 0.9);
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    }
    
    &:hover {
        transform: scale(1.05);
    }
    
    .icon {
        width: 24px;
        height: 24px;
        fill: currentColor;
    }
}

.back-to-site {
    display: none;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(0, 0, 0, 0.1);
    color: var(--primary-color);
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(8px);
    
    // 深色模式样式
    :deep(.dark &) {
        background-color: rgba(26, 32, 44, 0.9);
        border-color: rgba(255, 255, 255, 0.1);
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    }
    
    &:hover {
        transform: scale(1.05);
        background-color: var(--primary-color);
        color: white;
    }
    
    .icon {
        width: 24px;
        height: 24px;
        fill: currentColor;
    }
}

// 响应式设计
@media (max-width: 768px) {
    .admin-sidebar {
        position: fixed;
        height: 100vh;
        left: 0;
        top: 0;
        transform: translateX(-100%);

        &:not(.collapsed) {
            transform: translateX(0);
        }
    }

    .admin-content {
        margin-left: 0;

        .mobile-sidebar-toggle,
        .back-to-site {
            display: flex;
        }
    }
}

// 桌面端不显示移动按钮
@media (min-width: 769px) {
    .mobile-sidebar-toggle,
    .back-to-site {
        display: none !important;
    }
}
</style>