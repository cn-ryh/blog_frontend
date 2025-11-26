<template>
    <header class="dynamic-island" :class="{
        'expanded': isExpanded || isHovered,
        'shrinked': !isExpanded && !isHovered,
        'transparent': isTransparent,
        'hidden': !headerVisible
    }" :style="{
        width: islandWidth + 'px',
        top: headerVisible ? (islandTop + 'px') : '-100px'
    }" @mouseenter="handleMouseEnter" @mouseleave="handleMouseLeave">
        <!-- 短胶囊状态和长胶囊状态都保留在DOM中，通过CSS控制显示和过渡 -->

        <!-- 左侧圆形博客图标 - 两种状态共用 -->
        <div class="icon-circle" @click="navigateToHome">
            <svg class="blog-icon" viewBox="0 0 24 24">
                <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
            </svg>
            <span class="logo-text">二次元</span>
        </div>

        <!-- 右侧导航区域 -->
        <div class="nav-area">
            <!-- 短胶囊导航链接 (1:2比例) -->
            <div class="short-nav">
                <router-link to="/" class="nav-item" active-class="active" data-tooltip="主页">
                    <svg class="icon" viewBox="0 0 24 24">
                        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                    </svg>
                </router-link>
                <router-link to="/profile" class="nav-item" active-class="active" data-tooltip="个人中心">
                    <svg class="icon" viewBox="0 0 24 24">
                        <path
                            d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                </router-link>
            </div>

            <!-- 长胶囊导航链接 (1:5比例) -->
            <div class="long-nav">
                <router-link v-for="menu in navMenus" :key="menu.path" :to="menu.path" class="nav-item"
                    active-class="active">
                    {{ menu.title }}
                </router-link>

                <!-- 功能按钮区域 -->
                <div class="action-buttons">
                    <button class="action-btn" @click="openSearch" title="搜索">
                        <svg class="icon" viewBox="0 0 24 24">
                            <path
                                d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                        </svg>
                    </button>

                    <button class="action-btn" @click="toggleDarkMode" title="切换主题">
                        <svg v-if="!darkMode" class="icon" viewBox="0 0 24 24">
                            <path
                                d="M20 8.69V4h-4.69L12 .69 8.69 4H4v4.69L.69 12 4 15.31V20h4.69L12 23.31 15.31 20H20v-4.69L23.31 12 20 8.69zM12 18c-.89 0-1.74-.2-2.5-.55C11.56 16.5 13 14.42 13 12s-1.44-4.5-3.5-5.45C10.26 6.2 11.11 6 12 6c3.31 0 6 2.69 6 6s-2.69 6-6 6z" />
                        </svg>
                        <svg v-else class="icon" viewBox="0 0 24 24">
                            <path
                                d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41.39.39 1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41.39.39 1.03.39 1.41 0l1.06-1.06z" />
                        </svg>
                    </button>

                    <router-link to="/config" class="action-btn" title="主题配置">
                        <svg class="icon" viewBox="0 0 24 24">
                            <path
                                d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
                        </svg>
                    </router-link>
                </div>

                <!-- 用户区域 -->
                <div class="user-area">
                    <button v-if="!isLoggedIn" class="login-btn" @click="navigateToLogin">
                        登录
                    </button>
                    <div v-else class="user-avatar-wrapper" @click="toggleUserMenu">
                        <img :src="userInfo?.avatarUrl || userInfo?.avatar || '/default-avatar.png'" class="user-avatar"
                            alt="用户头像" />
                    </div>
                </div>
            </div>
        </div>

        <!-- 用户菜单 (从原Header.vue移植) -->
        <div id="user-menu" class="user-menu" :class="{ 'show': showUserMenu }">
            <div class="user-menu-header">
                <div class="user-menu-avatar">
                    <img :src="userInfo?.avatarUrl || userInfo?.avatar || '/default-avatar.png'" alt="用户头像" />
                </div>
                <div class="user-menu-info">
                    <div class="user-menu-name">{{ userInfo?.nickname || userInfo?.username || '用户' }}</div>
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

        <!-- 搜索浮层 (从原Header.vue移植) -->
        <div class="search-overlay" :class="{ 'visible': showSearch }" @click.self="closeSearch">
            <div class="search-container">
                <div class="search-input-wrapper">
                    <input type="text" class="search-input" v-model="searchKeyword" placeholder="搜索文章..."
                        @keyup.enter="handleSearch" ref="searchInput" />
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
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import { useThemeStore } from '../../stores/theme';
import { useUserStore } from '../../stores/user';

const router = useRouter();
const themeStore = useThemeStore();
const userStore = useUserStore();

// 响应式数据
const isExpanded = ref(true); // 控制是否展开（初始为展开状态）
const isHovered = ref(false); // 控制是否悬浮
const isTransparent = ref(true); // 控制半透明状态
const showUserMenu = ref(false);
const showSearch = ref(false);
const searchKeyword = ref('');
const searchInput = ref<HTMLInputElement>();
const scrollY = ref(0); // 当前滚动位置
// scrollProgress变量已移除，保留用于未来可能的功能实现
const islandWidth = ref(800); // 灵动岛宽度（用于动画）- 展开状态宽度
const islandTop = ref(20); // 灵动岛顶部距离（用于动画）
const isShrinking = ref(false); // 标记是否正在进行收缩动画
const headerVisible = ref(false); // 控制导航栏是否可见
const lastScrollTop = ref(0); // 上一次滚动位置，用于判断滚动方向

// 导航菜单数据 - 简化版用于长胶囊
const navMenus = [
    { title: '首页', path: '/' },
    { title: '分类', path: '/category' },
    { title: '标签', path: '/tag' },
    { title: '归档', path: '/archive' },
    { title: '关于', path: '/about' },
];

// 计算属性
const darkMode = computed(() => themeStore.darkMode);
const isLoggedIn = computed(() => userStore.isAuthenticated);
const userInfo = computed(() => userStore.user);
const isAdmin = computed(() => {
    const role = userStore.role;
    return role.toLowerCase() === 'admin' || role.toLowerCase() === 'super_admin';
});

// 方法 - 从原Header.vue移植必要的功能
const navigateToHome = () => {
    router.push('/');
};

const toggleDarkMode = () => {
    themeStore.toggleDarkMode();
};

const navigateToLogin = () => {
    router.push('/login');
};

const navigateToProfile = () => {
    if (userInfo.value) {
        router.push(`/profile/${userInfo.value.id}`);
        showUserMenu.value = false;
    }
};

const navigateToAdmin = () => {
    router.push('/admin');
    showUserMenu.value = false;
};

const logout = async () => {
    try {
        await userStore.logout();
        showUserMenu.value = false;
        router.push('/');
    } catch (error) {
        console.error('退出登录失败:', error);
    }
};

const toggleUserMenu = () => {
    showUserMenu.value = !showUserMenu.value;
};

const openSearch = async () => {
    showSearch.value = true;
    await nextTick();
    searchInput.value?.focus();
};

const closeSearch = () => {
    showSearch.value = false;
    searchKeyword.value = '';
};

const handleSearch = () => {
    if (searchKeyword.value.trim()) {
        router.push({ path: '/search', query: { keyword: searchKeyword.value.trim() } });
        closeSearch();
    }
};

// 处理点击外部关闭菜单
const handleClickOutside = (event: Event) => {
    const userMenu = document.getElementById('user-menu');
    const userAvatar = document.querySelector('.user-avatar-wrapper');

    if (userMenu && userAvatar &&
        !userMenu.contains(event.target as Node) &&
        !userAvatar.contains(event.target as Node)) {
        showUserMenu.value = false;
    }
};

// 滚动处理 - 实现导航栏首屏隐藏、向下滚动时显示的效果
const handleScroll = () => {
    const currentScrollTop = window.scrollY;
    scrollY.value = currentScrollTop;
    
    // 定义常量
    const HIDE_THRESHOLD = 100; // 滚动超过100px才显示导航栏
    const SHRINK_THRESHOLD = 150; // 滚动超过150px开始收缩
    const ANIMATION_DURATION = 300; // 动画持续时间（毫秒）
    
    // 判断滚动方向
    const isScrollingDown = currentScrollTop > lastScrollTop.value;
    
    // 导航栏显示逻辑：
    // 1. 首屏时（滚动100px以内）隐藏
    // 2. 向下滚动时显示
    // 3. 向上滚动时保持显示
    if (currentScrollTop > HIDE_THRESHOLD && isScrollingDown) {
        // 向下滚动超过阈值，显示导航栏
        headerVisible.value = true;
    } else if (currentScrollTop <= 20) {
        // 回到顶部附近，隐藏导航栏
        headerVisible.value = false;
    }
    
    // 更新上一次滚动位置
    lastScrollTop.value = currentScrollTop;
    
    // 检查是否需要收缩
    if (currentScrollTop > SHRINK_THRESHOLD && !isShrinking.value && isExpanded.value) {
        // 开始收缩动画
        isShrinking.value = true;
        isExpanded.value = false;
        
        // 记录开始时间
        const startTime = Date.now();
        // 记录起始值
        const startWidth = 800;
        const endWidth = 300;
        const startTop = 20;
        const endTop = 10;
        
        // 动画函数
        const animateShrink = () => {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / ANIMATION_DURATION, 1);
            
            // 根据时间进度均匀更新宽度和位置
            islandWidth.value = startWidth - ((startWidth - endWidth) * progress);
            islandTop.value = startTop - ((startTop - endTop) * progress);
            
            // 动画未完成则继续
            if (progress < 1) {
                requestAnimationFrame(animateShrink);
            } else {
                isShrinking.value = false;
            }
        };
        
        // 开始动画
        animateShrink();
        // 确保设置为半透明
        isTransparent.value = true;
    } else if (currentScrollTop <= SHRINK_THRESHOLD && isExpanded.value === false && !isShrinking.value) {
        // 回到顶部附近时完全展开并保持半透明效果
        isExpanded.value = true;
        islandWidth.value = 800;
        islandTop.value = 20;
        isTransparent.value = true;
    }
};

// 鼠标事件处理
const handleMouseEnter = () => {
    if (!isExpanded.value) { // 只在非展开状态下响应悬浮
        isHovered.value = true;
        // 稍微调整位置以增强悬浮感
        islandTop.value = 15;
        
        // 第一步：先变大到最大宽度的60%
        islandWidth.value = 800 * 0.6; // 480px
        
        // 第二步：延迟后完全展开并显示文字
        setTimeout(() => {
            islandWidth.value = 800;
        }, 200); // 200ms延迟，确保先看到大小变化再看到文字变化
    }
};

const handleMouseLeave = () => {
    isHovered.value = false;
    // 离开时恢复收缩状态的宽度和位置
    if (scrollY.value > 20) {
        islandWidth.value = 300;
        islandTop.value = 10;
    } else {
        islandWidth.value = 800;
        islandTop.value = 20;
    }
};

// 生命周期
onMounted(() => {
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('click', handleClickOutside);
    // 初始化时设置导航栏为隐藏状态
    headerVisible.value = false;
    // 初始化时立即调用一次，确保状态正确设置
    handleScroll();
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
    document.removeEventListener('click', handleClickOutside);
});
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';
@use '../../assets/styles/dynamic_island_header.scss';

.dynamic-island {
    /* 添加过渡效果，确保导航栏显示/隐藏的动画平滑 */
    transition: top 0.3s ease, opacity 0.3s ease;
    opacity: 1;
}

/* 当导航栏隐藏时设置透明度为0，增强过渡效果 */
.dynamic-island.hidden {
    opacity: 0;
    pointer-events: none; /* 隐藏时不响应鼠标事件 */
}
</style>