<template>
    <header class="header" :class="{ 'fixed': uiState.isFixed }">
        <div class="container header-container">
            <!-- Logo -->
            <div class="logo" @click="navigateToHome">
                <span class="logo-text">二次元博客</span>
            </div>

            <!-- 导航菜单 - 桌面端 -->
            <nav class="nav-menu hide-mobile">
                <div class="nav-menu-container">
                    <router-link v-for="menu in navMenus" :key="menu.path" :to="menu.path" class="nav-item"
                        active-class="active" exact-active-class="exact-active">
                        {{ menu.title }}
                    </router-link>
                </div>
            </nav>

            <!-- 右侧功能区 -->
            <div class="header-right">
                <!-- 搜索按钮 -->
                <button class="header-btn search-btn" @click="openSearch" title="搜索">
                    <svg class="icon" viewBox="0 0 24 24">
                        <path
                            d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                    </svg>
                </button>

                <!-- 主题切换按钮 -->
                <button class="header-btn theme-btn" @click="toggleDarkMode" title="切换主题">
                    <svg v-if="!darkMode" class="icon" viewBox="0 0 24 24">
                        <path
                            d="M20 8.69V4h-4.69L12 .69 8.69 4H4v4.69L.69 12 4 15.31V20h4.69L12 23.31 15.31 20H20v-4.69L23.31 12 20 8.69zM12 18c-.89 0-1.74-.2-2.5-.55C11.56 16.5 13 14.42 13 12s-1.44-4.5-3.5-5.45C10.26 6.2 11.11 6 12 6c3.31 0 6 2.69 6 6s-2.69 6-6 6z" />
                    </svg>
                    <svg v-else class="icon" viewBox="0 0 24 24">
                        <path
                            d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41.39.39 1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41.39.39 1.03.39 1.41 0l1.06-1.06z" />
                    </svg>
                </button>

                <!-- 主题配置按钮 -->
                <router-link to="/config" class="header-btn config-btn" title="主题配置">
                    <svg class="icon" viewBox="0 0 24 24">
                        <path
                            d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
                    </svg>
                </router-link>

                <!-- 用户登录/头像按钮 -->
                <div class="user-auth-wrapper">
                    <!-- 未登录状态 -->
                    <button v-if="!isLoggedIn" class="header-btn login-btn" @click="navigateToLogin" title="登录">
                        登录
                    </button>

                    <!-- 已登录状态 - 头像和菜单 -->
                    <div v-else class="user-menu-wrapper">
                        <button id="user-button" class="header-btn user-btn" @click="toggleUserMenu" title="用户菜单">
                            <img :src="userInfo?.avatarUrl || userInfo?.avatar || '/default-avatar.png'"
                                class="user-avatar" alt="用户头像" />
                        </button>

                        <!-- 用户菜单 -->
                        <div id="user-menu" class="user-menu" :class="{ 'show': uiState.showUserMenu }">
                            <div class="user-menu-header">
                                <div class="user-menu-avatar">
                                    <img :src="userInfo?.avatarUrl || userInfo?.avatar || '/default-avatar.png'"
                                        alt="用户头像" />
                                </div>
                                <div class="user-menu-info">
                                    <div class="user-menu-name">{{ userInfo?.nickname || userInfo?.username || '用户' }}
                                    </div>
                                    <div class="user-menu-role">{{ isAdmin ? '管理员' : '普通用户' }}</div>
                                </div>
                            </div>

                            <div class="user-menu-divider"></div>

                            <div class="user-menu-content">
                                <button class="user-menu-item" @click="navigateToProfile">
                                    <svg class="icon" viewBox="0 0 24 24">
                                        <path
                                            d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                                    </svg>
                                    <span>个人中心</span>
                                </button>

                                <button v-if="isAdmin" class="user-menu-item" @click="navigateToAdmin">
                                    <svg class="icon" viewBox="0 0 24 24">
                                        <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
                                    </svg>
                                    <span>后台管理</span>
                                </button>

                                <button class="user-menu-item" @click="logout">
                                    <svg class="icon" viewBox="0 0 24 24">
                                        <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5z" />
                                        <path d="M4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
                                    </svg>
                                    <span>退出登录</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 移动端菜单按钮 -->
                <button class="header-btn menu-btn hide-desktop" @click="toggleMobileMenu" title="菜单">
                    <svg class="icon" viewBox="0 0 24 24">
                        <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
                    </svg>
                </button>
            </div>
        </div>

        <!-- 移动端菜单 -->
        <div class="mobile-menu" :class="{ 'open': uiState.showMobileMenu }">
            <nav class="mobile-nav">
                <router-link v-for="menu in navMenus" :key="menu.path" :to="menu.path" class="mobile-nav-item"
                    active-class="active" @click="closeMobileMenu">
                    {{ menu.title }}
                </router-link>
            </nav>
        </div>

        <!-- 搜索浮层 -->
        <div class="search-overlay" :class="{ 'visible': uiState.showSearch }" @click.self="closeSearch">
            <div class="search-container">
                <div class="search-input-wrapper">
                    <input type="text" class="search-input" v-model="uiState.searchKeyword" placeholder="搜索文章..."
                        @keyup.enter="handleSearch" ref="uiState.searchInput" />
                    <button class="search-submit-btn" @click="handleSearch">
                        <svg class="icon" viewBox="0 0 24 24">
                            <path
                                d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                        </svg>
                    </button>
                </div>
                <button class="search-close-btn" @click="closeSearch">
                    <svg class="icon" viewBox="0 0 24 24">
                        <path
                            d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                    </svg>
                </button>
            </div>
        </div>
    </header>

    <!-- 阅读进度条 -->
    <div v-if="showReadingProgress" class="progress-container">
        <div class="progress-bar" :style="{ width: uiState.progress + '%' }"></div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import { useThemeStore } from '../../stores/theme';
import { useUserStore } from '../../stores/user';
import { getScrollProgress } from '../../utils/common';

const router = useRouter();
const themeStore = useThemeStore();
const userStore = useUserStore();

// 导航菜单数据
const navMenus = [
    { title: '首页', path: '/' },
    { title: '分类', path: '/category' },
    { title: '标签', path: '/tag' },
    { title: '归档', path: '/archive' },
    { title: '个人资料', path: '/profile' },
    { title: '通知', path: '/notifications' },
    { title: '关于', path: '/about' },
];

// 响应式状态数据对象
const uiState = {
    // 移动端菜单状态
    showMobileMenu: ref(false),
    // 搜索状态
    showSearch: ref(false),
    searchKeyword: ref(''),
    searchInput: ref<HTMLInputElement>(),
    // 导航栏状态
    isFixed: ref(false),
    progress: ref(0),
    // 用户菜单状态
    showUserMenu: ref(false)
};

// 计算属性
const darkMode = computed(() => themeStore.darkMode);
const showReadingProgress = computed(() => themeStore.features.enableReadingProgress);
const isLoggedIn = computed(() => userStore.isAuthenticated);
const userInfo = computed(() => userStore.user);
const isAdmin = computed(() => {
    const role = userStore.role;
    return role.toLowerCase() === 'admin' || role.toLowerCase() === 'super_admin';
});

// 导航相关方法
const navigateToHome = () => {
    router.push('/');
};

const navigateToLogin = () => {
    router.push('/login');
};

const navigateToProfile = () => {
    if (userInfo.value) {
        router.push(`/profile/${userInfo.value.id}`);
        uiState.showUserMenu.value = false;
    }
};

const navigateToAdmin = () => {
    router.push('/admin');
    uiState.showUserMenu.value = false;
};

// 用户相关方法
const logout = async () => {
    try {
        await userStore.logout();
        uiState.showUserMenu.value = false;
        closeMobileMenu();
        router.push('/');
    } catch (error) {
        console.error('退出登录失败:', error);
    }
};

const toggleUserMenu = () => {
    uiState.showUserMenu.value = !uiState.showUserMenu.value;
    if (uiState.showUserMenu.value) {
        closeMobileMenu(); // 打开用户菜单时关闭移动端菜单
    }
};

const closeUserMenu = () => {
    uiState.showUserMenu.value = false;
};

// 移动端菜单相关方法
const toggleMobileMenu = () => {
    uiState.showMobileMenu.value = !uiState.showMobileMenu.value;
    if (uiState.showMobileMenu.value) {
        closeUserMenu(); // 打开移动端菜单时关闭用户菜单
        closeSearch(); // 打开移动端菜单时关闭搜索框
    }
};

const closeMobileMenu = () => {
    uiState.showMobileMenu.value = false;
};

// 搜索相关方法
const openSearch = async () => {
    uiState.showSearch.value = true;
    closeUserMenu(); // 打开搜索时关闭用户菜单
    closeMobileMenu(); // 打开搜索时关闭移动端菜单
    await nextTick();
    uiState.searchInput.value?.focus();
};

const closeSearch = () => {
    uiState.showSearch.value = false;
    uiState.searchKeyword.value = '';
};

const handleSearch = () => {
    if (uiState.searchKeyword.value.trim()) {
        router.push({ path: '/search', query: { keyword: uiState.searchKeyword.value.trim() } });
        closeSearch();
    }
};

// 主题相关方法
const toggleDarkMode = () => {
    themeStore.toggleDarkMode();
};

// 滚动相关方法
const handleScroll = () => {
    // 更新阅读进度
    uiState.progress.value = getScrollProgress();

    // 处理导航栏固定
    uiState.isFixed.value = window.scrollY > 100;
};

// 响应窗口大小变化，自动关闭移动端菜单
const handleResize = () => {
    if (window.innerWidth > 768) {
        closeMobileMenu();
    }
};

// 处理点击外部关闭菜单
const handleClickOutside = (event: Event) => {
    const userMenu = document.getElementById('user-menu');
    const userButton = document.getElementById('user-button');

    if (userMenu && userButton &&
        !userMenu.contains(event.target as Node) &&
        !userButton.contains(event.target as Node)) {
        closeUserMenu();
    }
};

// 处理键盘事件
const handleKeydown = (event: KeyboardEvent) => {
    // Escape键关闭所有菜单和搜索框
    if (event.key === 'Escape') {
        closeSearch();
        closeUserMenu();
        closeMobileMenu();
    }
    // 按下/键打开搜索框（在非输入状态下）
    if (event.key === '/' && 
        !uiState.showSearch.value && 
        !['INPUT', 'TEXTAREA'].includes((event.target as HTMLElement).tagName) && 
        !event.ctrlKey && !event.metaKey && !event.shiftKey) {
        event.preventDefault();
        openSearch();
    }
};

// 生命周期
onMounted(() => {
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeydown);
    handleScroll(); // 初始化进度条
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('resize', handleResize);
    document.removeEventListener('click', handleClickOutside);
    document.removeEventListener('keydown', handleKeydown);
});
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';

.header {
    position: relative;
    width: 100%;
    background-color: var(--card-background);
    box-shadow: var(--shadow-light);
    transition: all var(--transition-normal);
    z-index: 100;

    &.fixed {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        box-shadow: var(--shadow-medium);
        transform: translateY(0);
    }

    .header-container {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: var(--spacing-md) 0;
            flex-wrap: nowrap; /* 防止换行 */
            gap: var(--spacing-md); /* 添加间隙 */

        .logo {
            cursor: pointer;
            transition: transform var(--transition-fast);

            &:hover {
                transform: scale(1.05);
            }

            .logo-text {
                font-family: var(--font-family-title);
                font-size: var(--font-size-xl);
                color: var(--primary-color);
                font-weight: bold;
            }
        }

        .nav-menu {
            flex: 1;
            max-width: 600px;
            margin: 0 var(--spacing-lg);
            min-width: 0; /* 防止flex子元素溢出 */

            .nav-menu-container {
                display: flex;
                gap: var(--spacing-lg);
                overflow-x: auto;
                white-space: nowrap;
                -webkit-overflow-scrolling: touch;
                scrollbar-width: none; /* Firefox */

                &::-webkit-scrollbar {
                    display: none; /* Chrome, Safari */
                }
            }

            .nav-item {
                position: relative;
                padding: var(--spacing-sm) var(--spacing-xs);
                color: var(--text-primary);
                font-weight: 500;
                transition: all var(--transition-fast);
                flex-shrink: 0;

                &:hover {
                    color: var(--primary-color);
                }

                &.active,
                &.exact-active {
                    color: var(--primary-color);

                    &::after {
                        content: '';
                        position: absolute;
                        bottom: 0;
                        left: 50%;
                        transform: translateX(-50%);
                        width: 20px;
                        height: 3px;
                        background-color: var(--primary-color);
                        border-radius: var(--border-radius-full);
                    }
                }
            }
        }

        .header-right {
            display: flex;
            align-items: center;
            gap: var(--spacing-sm);

            .header-btn {
                width: 40px;
                height: 40px;
                border-radius: var(--border-radius-full);
                border: none;
                background-color: transparent;
                color: var(--text-primary);
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all var(--transition-fast);
                position: relative;

                &:hover {
                    background-color: v-bind('darkMode ? "rgba(255, 156, 187, 0.2)" : "rgba(255, 156, 187, 0.1)"');
                    color: var(--primary-color);
                    transform: scale(1.05);
                }

                .icon {
                    width: 20px;
                    height: 20px;
                    fill: currentColor;
                }
            }
        }
    }
}

// 移动端菜单
.mobile-menu {
    position: fixed;
    top: 0;
    right: -300px;
    width: 300px;
    height: 100vh;
    background-color: var(--card-background);
    box-shadow: var(--shadow-heavy);
    z-index: 200;
    transition: right var(--transition-normal);
    overflow-y: auto;
    -webkit-overflow-scrolling: touch; /* 优化iOS滚动体验 */

    &.open {
        right: 0;
    }

    .mobile-nav {
        padding: var(--spacing-xl) var(--spacing-lg);

        .mobile-nav-item {
            display: block;
            padding: var(--spacing-md) 0;
            color: var(--text-primary);
            font-size: var(--font-size-lg);
            border-bottom: var(--border-width) var(--border-style) var(--border-color);
            transition: all var(--transition-fast);
            touch-action: manipulation; /* 防止双击缩放 */
            -webkit-tap-highlight-color: transparent; /* 移除iOS点击高亮 */

            &:hover {
                color: var(--primary-color);
                padding-left: var(--spacing-sm);
            }

            &.active {
                color: var(--primary-color);
                font-weight: bold;
            }
        }
    }
}

// 搜索浮层
.search-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background-color: v-bind('darkMode ? "rgba(30, 30, 30, 0.95)" : "rgba(0, 0, 0, 0.8)"');
    z-index: 300;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    visibility: hidden;
    transition: all var(--transition-normal);
    backdrop-filter: blur(4px);

    &.visible {
        opacity: 1;
        visibility: visible;
    }

    .search-container {
        position: relative;
        width: 90%;
        max-width: 600px;

        .search-input-wrapper {
            position: relative;

            .search-input {
                width: 100%;
                padding: var(--spacing-lg) var(--spacing-xl) var(--spacing-lg) var(--spacing-lg);
                font-size: var(--font-size-lg);
                border-radius: var(--border-radius-full);
                border: none;
                outline: none;
                background-color: var(--card-background);
                color: var(--text-primary);

                &::placeholder {
                    color: var(--text-light);
                }
            }

            .search-submit-btn {
                position: absolute;
                right: var(--spacing-sm);
                top: 50%;
                transform: translateY(-50%);
                width: 40px;
                height: 40px;
                border-radius: var(--border-radius-full);
                border: none;
                background-color: var(--primary-color);
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all var(--transition-fast);

                &:hover {
                    background-color: #ff7a9a;
                    transform: translateY(-50%) scale(1.05);
                }

                .icon {
                    width: 20px;
                    height: 20px;
                    fill: currentColor;
                }
            }
        }

        .search-close-btn {
            position: absolute;
            top: -60px;
            right: 0;
            width: 40px;
            height: 40px;
            border-radius: var(--border-radius-full);
            border: none;
            background-color: transparent;
            color: v-bind('darkMode ? "#f0f0f0" : "white"');
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all var(--transition-fast);

            &:hover {
                background-color: v-bind('darkMode ? "rgba(255, 255, 255, 0.15)" : "rgba(255, 255, 255, 0.1)"');
                transform: scale(1.05);
            }

            .icon {
                width: 24px;
                height: 24px;
                fill: currentColor;
            }
        }
    }
}

// 用户认证区域样式
.user-auth-wrapper {
    position: relative;
}

.login-btn {
    font-size: var(--font-size-md);
    font-weight: 500;
    color: var(--text-primary);
    background-color: transparent;
    border: 2px solid var(--primary-color);
    border-radius: var(--border-radius-full);
    padding: var(--spacing-xs) var(--spacing-md);
    transition: all var(--transition-fast);

    &:hover {
        background-color: var(--primary-color);
        color: white;
        transform: scale(1.05);
    }
}

.user-menu-wrapper {
    position: relative;
}

.user-btn {
    width: 40px;
    height: 40px;
    padding: 2px;

    .user-avatar {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        object-fit: cover;
        border: 2px solid var(--primary-color);
        transition: all var(--transition-fast);
    }

    &:hover {
        .user-avatar {
            transform: scale(1.1);
            box-shadow: v-bind('darkMode ? "0 0 12px rgba(255, 156, 187, 0.7)" : "0 0 10px rgba(255, 156, 187, 0.5)"');
        }
    }
}

.user-menu {
    position: absolute;
    top: 100%;
    right: 0;
    width: 240px;
    margin-top: var(--spacing-xs);
    background-color: var(--card-background);
    border-radius: var(--border-radius-lg);
    box-shadow: var(--shadow-medium);
    overflow: hidden;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all var(--transition-normal);
    z-index: 1000;

    &.show {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }

    .user-menu-header {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        padding: var(--spacing-md);
        background-color: var(--background-primary);

        .user-menu-avatar {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            overflow: hidden;
            border: 2px solid var(--primary-color);

            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
        }

        .user-menu-info {
            flex: 1;

            .user-menu-name {
                font-weight: 600;
                color: var(--text-primary);
                margin-bottom: var(--spacing-xs);
            }

            .user-menu-role {
                font-size: var(--font-size-sm);
                color: var(--text-secondary);
            }
        }
    }

    .user-menu-divider {
        height: 1px;
        background-color: var(--border-color);
        margin: 0;
    }

    .user-menu-content {
        .user-menu-item {
            display: flex;
            align-items: center;
            gap: var(--spacing-md);
            width: 100%;
            padding: var(--spacing-md);
            border: none;
            background-color: transparent;
            color: var(--text-primary);
            text-align: left;
            transition: all var(--transition-fast);

            &:hover {
                background-color: var(--background-primary);
                color: var(--primary-color);
                padding-left: calc(var(--spacing-md) + var(--spacing-xs));
            }

            .icon {
                width: 20px;
                height: 20px;
                fill: currentColor;
                flex-shrink: 0;
            }

            span {
                font-size: var(--font-size-md);
            }
        }
    }
}

// 响应式设计
// 小屏幕设备（手机）
@media (max-width: 480px) {
    .header {
        .header-container {
            padding: var(--spacing-xs) 0;
            gap: var(--spacing-sm);
        }
    }

    .logo {
        .logo-text {
            font-size: var(--font-size-lg);
            .logo-emoji {
                font-size: var(--font-size-md);
            }
        }
    }

    .user-menu {
        width: 180px;
        right: -10px;
    }

    .login-btn {
        font-size: var(--font-size-sm);
        padding: var(--spacing-xs) var(--spacing-sm);
        min-width: 60px;
    }

    .search-overlay {
        .search-container {
            padding: 0 var(--spacing-sm);
        }
        .search-input-wrapper {
            padding: var(--spacing-xs) var(--spacing-sm);
        }
    }
}

// 平板设备
@media (max-width: 768px) {
    .header {
        .header-container {
            padding: var(--spacing-sm) 0;
        }
    }

    .user-menu {
        width: 200px;
        right: -20px;
    }

    .login-btn {
        font-size: var(--font-size-sm);
        padding: var(--spacing-xs) var(--spacing-sm);
    }

    .mobile-menu {
        .mobile-nav-item {
            padding: var(--spacing-md) var(--spacing-lg);
            font-size: var(--font-size-md);
        }
    }
}

// 中等屏幕设备
@media (min-width: 769px) and (max-width: 1024px) {
    .nav-menu {
        max-width: 500px;
    }
    .nav-item {
        font-size: var(--font-size-sm);
        padding: var(--spacing-xs) var(--spacing-md);
    }
}

// 大屏幕设备优化
@media (min-width: 1025px) {
    .header {
        .header-container {
            max-width: 1200px;
        }
    }
    .nav-menu {
        max-width: 650px;
    }
}

// 超大屏幕设备
@media (min-width: 1440px) {
    .header {
        .header-container {
            max-width: 1400px;
            padding: 0 var(--spacing-2xl);
        }
    }
}
</style>