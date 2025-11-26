<template>
    <div class="main-layout">
        <!-- 首屏只在首页显示 -->
        <div class="hero-mode" v-if="isHomePage && themeStore.isHeroModeEnabled" :style="{ opacity: heroOpacity, transform: `scale(${heroScale})` }">
            <div class="hero-mode-bg" ref="heroBgRef"></div>
            <div class="hero-mode-overlay"></div>
            <div class="hero-mode-content">
                <h1 class="hero-mode-title">{{ siteTitle }}</h1>
                <p class="hero-mode-subtitle">{{ siteSubtitle }}</p>

                <!-- 社交平台链接 -->
                <div class="social-links" v-if="themeStore.heroMode.showSocialLinks">
                    <a v-for="link in themeStore.heroMode.socialLinks" :key="link.name" :href="link.url" target="_blank"
                        rel="noopener noreferrer" class="social-link" :title="link.name">
                        <NIcon size="32">
                            <Globe />
                        </NIcon>
                    </a>
                </div>

                <div class="hero-mode-actions">
                    <Button type="primary" :to="'/archive'" class="hero-mode-btn primary-btn" anime-style>
                        浏览文章
                    </Button>
                    <Button type="default" :to="'/about'" class="hero-mode-btn secondary-btn">
                        了解更多
                    </Button>
                </div>
            </div>

            <!-- 向下滚动指示器 -->
            <div class="scroll-indicator" :style="{ opacity: 1 - scrollProgress }">
                <span class="scroll-text">向下滚动</span>
                <div class="scroll-arrow"></div>
            </div>
        </div>

        <!-- 阅读进度条 -->
        <div v-if="themeStore.features.enableReadingProgress" class="reading-progress"
            :style="{ width: `${scrollProgress}%` }"></div>

        <!-- 头部导航 - 灵动岛样式 -->
        <!-- 在非首页，header不使用透明度动画效果 -->
        <Header class="header-after-hero" :style="{ opacity: isHomePage ? headerOpacity : 1 }" />

        <!-- 主内容区域 - 在首屏hero下方显示，非首页时直接显示 -->
        <main class="main-content" id="main-content" :class="{ 'no-hero-margin': !isHomePage }">
            <div class="content-container" :style="{ '--content-max-width': `${themeStore.layout.contentMaxWidth}px` }">
                <!-- 文章区域 -->
                <div class="article-area">
                    <router-view></router-view>
                </div>

                <!-- 侧边栏 -->
                <Sidebar v-if="showSidebar" :style="{ '--sidebar-width': `${themeStore.layout.sidebarWidth}px` }" />
            </div>
        </main>

        <!-- 页脚 -->
        <Footer />

        <!-- 返回顶部按钮 -->
        <button v-if="showBackToTop && themeStore.features.enableReadingProgress" class="back-to-top" @click="backToTop"
            aria-label="返回顶部">
            <svg class="icon" viewBox="0 0 24 24">
                <path d="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" />
            </svg>
        </button>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useThemeStore } from '../../stores/theme';
import { useConfigStore } from '../../stores/config';
import { NIcon } from 'naive-ui'
import { Globe } from '@vicons/ionicons5'

import Button from '../common/Button.vue';
import Header from './DynamicIslandHeader.vue';
import Sidebar from './Sidebar.vue';
import Footer from './Footer.vue';


// 使用Vue Router
const route = useRoute();

// 使用主题store
const themeStore = useThemeStore();
// 使用配置store
const configStore = useConfigStore();

// 判断是否是首页
const isHomePage = computed(() => {
    return route.path === '/' || route.path === '/home';
});

// 站点信息计算属性
const siteTitle = computed(() => {
    return configStore.getConfigItem('siteInfo.title', '博客系统');
});

const siteSubtitle = computed(() => {
    return configStore.getConfigItem('siteInfo.subtitle', '个人博客');
});

// 返回顶部按钮显示状态
const showBackToTop = ref(false);
const scrollProgress = ref(0);
// 非线性滚动相关
const heroOpacity = ref(1);
const heroScale = ref(1);
const headerOpacity = ref(0);
const isScrollingUp = ref(false);
const lastScrollTop = ref(0);
const heroBgRef = ref<HTMLElement>();
// 导航栏位置控制
const headerTranslateY = ref(-100); // 默认隐藏在视口上方

// 计算是否显示侧边栏
const showSidebar = computed(() => {
    const isMobile = window.innerWidth <= 768;
    return !isMobile || themeStore.layout.showSidebarOnMobile;
});

// 滚动处理
const handleScroll = () => {
    const scrollTop = window.scrollY;
    const windowHeight = window.innerHeight;
    
    // 判断滚动方向
    isScrollingUp.value = scrollTop < lastScrollTop.value;
    lastScrollTop.value = scrollTop;
    
    // 计算滚动进度
    const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / totalHeight) * 100;
    scrollProgress.value = progress;
    
    // 非线性滚动效果 - Hero区域（仅在首页应用）
    if (isHomePage.value && scrollTop <= windowHeight) {
        // 随着向下滚动，Hero区域逐渐淡出并缩小
        const heroProgress = scrollTop / windowHeight;
        heroOpacity.value = 1 - heroProgress;
        heroScale.value = 1 - (heroProgress * 0.1); // 缩小10%
        
        // 头部导航栏逐渐显示
        headerOpacity.value = Math.min(heroProgress * 2, 1);
        
        // Hero背景视差效果
        if (heroBgRef.value) {
            heroBgRef.value.style.transform = `translateY(${scrollTop * 0.5}px)`;
        }
    } else if (!isHomePage.value) {
        // 在非首页，重置相关状态
        heroOpacity.value = 1;
        heroScale.value = 1;
        headerOpacity.value = 1;
    }
    
    // 控制返回顶部按钮显示
    showBackToTop.value = scrollTop > 500;
    
    // 非线性滚动增强 - 当向上滚动时应用不同的滚动速率
    if (isScrollingUp.value) {
        // 这里可以添加额外的非线性滚动逻辑
        // 例如调整页面元素的移动速度或添加额外的动画效果
    }
};

// 处理窗口大小变化，更新侧边栏显示状态
const handleResize = () => {
    // 响应式逻辑由computed自动处理
};

// 返回顶部
const backToTop = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};

// 监听暗黑模式变化，更新body类名
watch(() => themeStore.isDarkMode, (newVal) => {
    document.documentElement.classList.toggle('dark', newVal);
});

// 生命周期
onMounted(() => {
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    // 在组件挂载时获取配置
    const loadConfig = async () => {
        try {
            // 首先尝试从localStorage加载配置以快速显示
            configStore.loadConfigFromStorage();
            // 然后从后端获取最新配置
            await configStore.fetchConfig();
        } catch (error) {
            console.error('加载配置失败，但使用了缓存配置:', error);
        }
    };

    loadConfig();
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('resize', handleResize);
});
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';

.main-layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background-color: var(--bg-primary);
    position: relative;
}

// 阅读进度条
.reading-progress {
    position: fixed;
    top: 0;
    left: 0;
    height: 4px;
    background-color: var(--primary-color);
    z-index: 9999;
    transition: width var(--transition-fast);
    border-radius: 0 var(--border-radius-full) var(--border-radius-full) 0;
}

// Hero模式样式
.hero-mode {
    min-height: 100vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
    background-color: var(--bg-primary);
}

.hero-mode-bg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        /* 使用渐变作为主要背景，避免依赖外部图片 */
        background-image: url("https://t.alcy.cc/pc");
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        z-index: 1;
    }

.hero-mode-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 2;
}

.hero-mode-content {
    position: relative;
    z-index: 3;
    text-align: center;
    color: white;
    padding: var(--spacing-xl);
    max-width: 800px;
    width: 100%;
}

.hero-mode-title {
    font-size: 3.5rem;
    font-weight: 700;
    margin-bottom: var(--spacing-lg);
    line-height: 1.2;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.hero-mode-subtitle {
    font-size: 1.5rem;
    font-weight: 300;
    margin-bottom: var(--spacing-xl);
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

.social-links {
    display: flex;
    justify-content: center;
    gap: var(--spacing-lg);
    margin-bottom: var(--spacing-xl);
}

.social-link {
    color: white;
    transition: transform var(--transition-fast);

    &:hover {
        transform: scale(1.2);
    }
}

.hero-mode-actions {
    display: flex;
    justify-content: center;
    gap: var(--spacing-md);
    flex-wrap: wrap;
}

.hero-mode-btn {
    padding: var(--spacing-md) var(--spacing-xl);
    font-size: 1.1rem;
    border-radius: var(--border-radius-full);
    transition: all var(--transition-fast);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);

    &:hover {
        transform: translateY(-3px);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
    }
}

.scroll-indicator {
    position: absolute;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    z-index: 3;
    color: white;
    animation: bounce 2s infinite;
}

.scroll-text {
    font-size: 0.9rem;
    margin-bottom: var(--spacing-sm);
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

.scroll-arrow {
    width: 20px;
    height: 20px;
    border-left: 2px solid white;
    border-bottom: 2px solid white;
    transform: rotate(-45deg);
}

@keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
        transform: translate(-50%, 0);
    }
    40% {
        transform: translate(-50%, -20px);
    }
    60% {
        transform: translate(-50%, -10px);
    }
}

// 非线性滚动动画过渡
.hero-mode,
.hero-mode-bg,
.hero-mode-content,
.header-after-hero {
    transition: transform var(--transition-slow) ease-out, opacity var(--transition-slow) ease-out, scale var(--transition-slow) ease-out;
}

.main-content {
        flex: 1;
        padding: var(--spacing-xxxl) 0;
        background-color: var(--bg-primary);
        border-radius: var(--border-radius-lg) var(--border-radius-lg) 0 0;
        margin-top: calc(-1 * var(--spacing-xxl));
        position: relative;
        z-index: 100;
        box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.05);
    }

    /* 非首页时移除顶部负边距 */
    .main-content.no-hero-margin {
        margin-top: 0;
        border-radius: 0;
        box-shadow: none;
    }

.content-container {
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 0 var(--spacing-lg);
    display: flex;
    gap: var(--spacing-xl);
}

.article-area {
    flex: 1;
    min-width: 0; // 防止内容溢出
}

// 头部导航样式
.header-after-hero {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background-color: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    z-index: 1000;
    padding: var(--spacing-lg) 0;
    transition: all var(--transition-medium);
    transform: translateY(0);
    
    :global(.dark) & {
        background-color: rgba(17, 24, 39, 0.95);
    }
}

// 返回顶部按钮
.back-to-top {
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: var(--primary-color);
    color: white;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 1000;
    box-shadow: var(--shadow-medium);
    transition: all var(--transition-fast);
    animation: fadeIn var(--transition-medium);

    &:hover {
        background-color: var(--primary-color-dark);
        transform: translateY(-5px) scale(1.1);
        box-shadow: var(--shadow-heavy);
    }

    &:active {
        transform: translateY(-3px) scale(1.05);
    }

    .icon {
        width: 24px;
        height: 24px;
        fill: currentColor;
    }
}

// 动画
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

// 响应式设计
@media (max-width: 1024px) {
    .content-container {
        gap: var(--spacing-lg);
        padding: 0 var(--spacing-md);
    }
}

@media (max-width: 768px) {
    .main-content {
        padding: var(--spacing-lg) 0;
    }

    .content-container {
        flex-direction: column;
        padding: 0 var(--spacing-sm);
        gap: var(--spacing-md);
    }

    .back-to-top {
        width: 40px;
        height: 40px;
        bottom: 20px;
        right: 20px;

        .icon {
            width: 20px;
            height: 20px;
        }
    }
}

@media (max-width: 480px) {
    .back-to-top {
        bottom: 15px;
        right: 15px;
    }
}
</style>