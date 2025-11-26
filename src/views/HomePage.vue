<template>
    <div class="home-page">
        <!-- 主要内容区 -->
        <div :class="['content-wrapper', { 'hero-mode-active': themeStore.isHeroModeEnabled }]">
            <!-- 顶部横幅 - 默认模式 -->
            <div class="hero-section" v-if="showHero && !themeStore.isHeroModeEnabled">
                <div class="hero-content">
                    <h1 class="hero-title">{{ siteTitle }}</h1>
                    <p class="hero-subtitle">{{ siteSubtitle }}</p>
                    <p class="hero-description">{{ siteDescription }}</p>
                    <div class="hero-actions">
                        <Button type="primary" :to="'/archive'" class="hero-btn primary-btn" anime-style>
                            浏览文章
                        </Button>
                        <Button type="default" :to="'/about'" class="hero-btn secondary-btn">
                            了解更多
                        </Button>
                    </div>
                </div>
            </div>

            <!-- 文章列表 -->
            <div class="articles-container">
                <div v-if="loading" class="loading-state">
                    <!-- 暂时移除n-loading组件 -->
                </div>

                <div v-else-if="error" class="error-state">
                    <NAlert type="error" title="加载失败" :description="error" show-icon />
                    <Button type="primary" @click="() => fetchArticles()" class="mt-4">重试</Button>
                </div>

                <div v-else-if="articles.length === 0" class="empty-state">
                    <NEmpty description="暂无文章" />
                </div>

                <div v-else class="articles-grid">
                    <UnifiedArticleCard v-for="article in articles" :key="article.id" :article="article"
                        :show-category="true" :show-tags="true" :show-summary="true" :show-author="true"
                        :show-date="true" :show-stats="true" />
                </div>

                <!-- 分页 -->
                <div v-if="articles.length > 0 && totalPages > 1" class="pagination">
                    <Button type="default" icon="ArrowLeft" :disabled="currentPage === 1"
                        @click="changePage(currentPage - 1)" class="pagination-btn">
                        上一页
                    </Button>

                    <div class="pagination-numbers">
                        <Button v-for="page in visiblePages" :key="page" type="default" :primary="page === currentPage"
                            @click="changePage(page)" class="pagination-number">
                            {{ page }}
                        </Button>
                    </div>

                    <Button type="default" icon="ArrowRight" :disabled="currentPage === totalPages"
                        @click="changePage(currentPage + 1)" class="pagination-btn">
                        下一页
                    </Button>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.hero-mode {
    height: 100vh;
    /* 确保首屏占满整个视口高度 */
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
    z-index: 1;
}

.hero-mode-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url('https://picsum.photos/1920/1080?random=hero');
    background-size: cover;
    background-position: center;
    z-index: -1;
}

.hero-mode-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: -1;
}

.hero-mode-content {
    text-align: center;
    color: white;
    padding: 20px;
    z-index: 1;
}

.content-wrapper {
    position: relative;
    z-index: 2;
    background-color: var(--background-color, white);
    border-top-left-radius: 20px;
    border-top-right-radius: 20px;
    box-shadow: 0 -5px 20px rgba(0, 0, 0, 0.1);
}

/* 滚动指示器样式 */
.scroll-indicator {
    position: absolute;
    bottom: 30px;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: opacity 0.3s ease;
}

.scroll-text {
    color: white;
    margin-bottom: 10px;
    font-size: 14px;
}

.scroll-arrow {
    width: 20px;
    height: 20px;
    border-left: 2px solid white;
    border-bottom: 2px solid white;
    transform: rotate(-45deg);
    animation: scrollArrow 2s infinite;
}

@keyframes scrollArrow {
    0% {
        opacity: 0;
        transform: rotate(-45deg) translate(0, 0);
    }

    50% {
        opacity: 1;
    }

    100% {
        opacity: 0;
        transform: rotate(-45deg) translate(10px, 10px);
    }
}
</style>

<script setup lang="ts">
import { ref, computed, onMounted, watch, onUnmounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import UnifiedArticleCard from '../components/common/UnifiedArticleCard.vue';
import Button from '@/components/common/Button.vue';
import { NAlert, NEmpty } from 'naive-ui';
import { useThemeStore } from '../stores/theme';
import { useUserStore } from '../stores/user';
// 导入工具函数
import { debounce } from '../utils/common';

const route = useRoute();
const router = useRouter();
const themeStore = useThemeStore();
const userStore = useUserStore();

// 初始化用户store
const initUserStore = async () => {
    try {
        await userStore.init();
        console.log('@' + userStore._user);
    } catch (error) {
        console.error('初始化用户store失败:', error);
    }
};
// 响应式数据
const articles = ref<any[]>([]);
const loading = ref(false);
const error = ref<string>('');
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);
const scrollProgress = ref(0); // 滚动进度，从0到1
const heroTranslateY = ref(0); // 首屏的Y轴位移
const totalPages = computed(() => Math.ceil(total.value / pageSize.value));


// 优化的滚动处理函数（使用防抖）
const debouncedHandleScroll = debounce(() => {
    const scrollPosition = window.scrollY;

    if (themeStore.isHeroModeEnabled) {
        const heroHeight = window.innerHeight;
        // 计算滚动进度（0-1）
        scrollProgress.value = Math.min(scrollPosition / heroHeight, 1);

        // 移除向上移动效果，让首屏像正常内容一样滚动
        heroTranslateY.value = 0;
    }
}, 100);

// 组件挂载时添加滚动监听
onMounted(() => {
    window.addEventListener('scroll', debouncedHandleScroll);
});

// 组件卸载时移除滚动监听
onUnmounted(() => {
    window.removeEventListener('scroll', debouncedHandleScroll);
});

const siteTitle = '二次元博客';
const siteSubtitle = '探索二次元的奇妙世界';
const siteDescription = '分享动漫、游戏、二次元文化和前端技术的个人博客';
const showHero = true;

const blogStats = ref({
    articles: 0,
    comments: 0,
    likes: 0
});

// 热门标签
const popularTags = ref<any[]>([]);

// 推荐文章
const recommendedArticles = ref<any[]>([]);

// 计算可见的页码
const visiblePages = computed(() => {
    const pages: number[] = [];
    const total = totalPages.value;
    const current = currentPage.value;

    // 如果总页数不超过5页，显示所有页码
    if (total <= 5) {
        for (let i = 1; i <= total; i++) {
            pages.push(i);
        }
    } else {
        // 显示当前页附近的页码
        if (current <= 3) {
            pages.push(1, 2, 3, 4, 5);
        } else if (current >= total - 2) {
            pages.push(total - 4, total - 3, total - 2, total - 1, total);
        } else {
            pages.push(current - 2, current - 1, current, current + 1, current + 2);
        }
    }

    return pages;
});

// 模拟数据处理 - 移除未使用的函数


// // 滚动到内容区域
// const scrollToContent = () => {
//     // 滚动到首屏高度的位置，触发非线性滚动效果
//     window.scrollTo({
//         top: window.innerHeight,
//         behavior: 'smooth'
//     });
// };

// 获取文章列表
const fetchArticles = async (pageNum = 1) => {
    loading.value = true;
    error.value = '';

    try {
        // 调用API获取文章列表
        // 暂时使用mock数据代替不存在的api调用
        useMockData();
        currentPage.value = pageNum;

        // 更新路由参数
        router.replace({ query: { page: pageNum.toString() } });
    } catch (err: any) {
        console.error('获取文章列表失败:', err);
        error.value = '获取文章列表失败，请稍后重试';

        // 使用Mock数据作为备用
        useMockData();
    } finally {
        loading.value = false;
    }
};

const fetchSidebarData = async () => {
    try {
        // 获取热门标签
        // 暂时使用mock数据代替不存在的api调用
        const tagsResponse = [
            { id: 1, name: 'Vue.js' },
            { id: 2, name: 'React' },
            { id: 3, name: 'JavaScript' }
        ];
        popularTags.value = tagsResponse.slice(0, 10).map((tag: any) => ({
            ...tag,
            articleCount: Math.floor(Math.random() * 50) + 1 // Mock文章数量
        }));

        // 获取推荐文章
        // 暂时使用mock数据代替不存在的api调用
        const mockRecommended = [
            { id: 1, title: 'Vue 3 Composition API 实战指南', views: 1234 },
            { id: 2, title: 'React Hooks 最佳实践', views: 892 },
            { id: 3, title: 'TypeScript 类型体操入门', views: 654 }
        ];
        recommendedArticles.value = mockRecommended;

        // 获取博客统计信息
        // 暂时使用mock数据代替不存在的api调用
        const mockStats = { articles: 42, comments: 128, likes: 256 };
        blogStats.value = mockStats;
    } catch (err) {
        console.error('Failed to fetch sidebar data:', err);
        // 使用Mock数据作为备用
        useMockSidebarData();
    }
};

const useMockData = () => {
    // Mock文章数据
    articles.value = [
        {
            id: 1,
            title: '《原神》4.5版本新角色解析',
            excerpt: '本文将详细解析《原神》4.5版本即将登场的新角色，包括技能机制、命之座效果、最佳武器和圣遗物搭配等内容...',
            coverImage: 'https://picsum.photos/800/450?random=1',
            hasCover: true,
            createdAt: '2024-01-15T10:30:00Z',
            updatedAt: '2024-01-15T10:30:00Z',
            author: {
                id: 1,
                username: '旅行者',
                avatar: ''
            },
            category: {
                id: 1,
                name: '游戏资讯'
            },
            tags: [
                { id: 1, name: '原神' },
                { id: 2, name: '游戏攻略' }
            ],
            views: 1280,
            likes: 256,
            comments: 42
        },
        {
            id: 2,
            title: '2024年冬季新番推荐',
            excerpt: '随着冬季的到来，又有一批精彩的新番即将上线。本文为大家精选了10部值得关注的冬季新番，涵盖各种不同类型...',
            hasCover: false,
            createdAt: '2024-01-14T15:20:00Z',
            updatedAt: '2024-01-14T15:20:00Z',
            author: {
                id: 1,
                username: '旅行者',
                avatar: ''
            },
            category: {
                id: 2,
                name: '动漫推荐'
            },
            tags: [
                { id: 3, name: '新番推荐' },
                { id: 4, name: '动漫资讯' }
            ],
            views: 892,
            likes: 178,
            comments: 36
        },
        {
            id: 3,
            title: '从零开始的插画学习指南',
            excerpt: '想要学习插画却不知从何开始？本文将为你提供一个全面的学习路线图，从基础工具到高级技巧，帮助你逐步成为一名优秀的插画师...',
            coverImage: 'https://picsum.photos/800/450?random=3',
            hasCover: true,
            createdAt: '2024-01-13T09:15:00Z',
            updatedAt: '2024-01-13T09:15:00Z',
            author: {
                id: 2,
                username: '画手小狼',
                avatar: ''
            },
            category: {
                id: 3,
                name: '创作教程'
            },
            tags: [
                { id: 5, name: '插画教程' },
                { id: 6, name: '绘画技巧' }
            ],
            views: 2156,
            likes: 482,
            comments: 67
        }
    ];
    total.value = articles.value.length;
};

const useMockSidebarData = () => {
    // Mock热门标签
    popularTags.value = [
        { id: 1, name: '原神', articleCount: 45 },
        { id: 2, name: '动漫推荐', articleCount: 38 },
        { id: 3, name: '插画教程', articleCount: 27 },
        { id: 4, name: 'cosplay', articleCount: 22 },
        { id: 5, name: '手办收藏', articleCount: 19 },
        { id: 6, name: '游戏攻略', articleCount: 52 },
        { id: 7, name: '二次元音乐', articleCount: 15 },
        { id: 8, name: '轻小说', articleCount: 31 }
    ];

    // Mock推荐文章
    recommendedArticles.value = articles.value.slice(0, 3).map((article: any) => ({
        ...article,
        views: article.views
    }));

    // Mock博客统计
    blogStats.value = {
        articles: 128,
        comments: 3564,
        likes: 12456
    };
};

// 切换页面
const changePage = (pageNum: number) => {
    if (pageNum >= 1 && pageNum <= totalPages.value) {
        fetchArticles(pageNum);
        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
};

// 监听路由变化，重置页码
watch(() => route.query.page, (newPage) => {
    if (newPage && !isNaN(Number(newPage))) {
        const pageNum = Number(newPage);
        if (pageNum !== currentPage.value) {
            fetchArticles(pageNum);
        }
    }
});

// 从路由参数获取页码
const getPageFromRoute = () => {
    const pageParam = route.query.page;
    return pageParam && !isNaN(Number(pageParam)) ? Number(pageParam) : 1;
};

// 生命周期
onMounted(async () => {
    // 添加滚动事件监听
    window.addEventListener('scroll', debouncedHandleScroll);

    // 初始化用户store
    await initUserStore();

    // 从路由参数获取页码并加载数据
    const pageNum = getPageFromRoute();
    fetchArticles(pageNum);
    fetchSidebarData();
});
</script>

<style lang="scss" scoped>
@use '../assets/styles/theme.scss';

.home-page {

    // 顶部横幅 - 默认模式
    .hero-section {
        background: linear-gradient(135deg, var(--primary-color), var(--secondary-color-1));
        color: white;
        padding: var(--spacing-3xl) 0;
        margin-bottom: var(--spacing-2xl);
        border-radius: var(--border-radius-large);
        overflow: hidden;
        position: relative;

        &::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSgxNSkiPjxwYXRoIGQ9Ik0gNDAgMCBMIDAgMCAwIDQwIiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMC41Ii8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI3BhdHRlcm4pIiAvPjwvc3ZnPg==');
            opacity: 0.1;
        }

        .hero-content {
            max-width: var(--max-width);
            margin: 0 auto;
            padding: 0 var(--spacing-lg);
            position: relative;
            z-index: 1;
            text-align: center;
        }

        .hero-title {
            font-size: var(--font-size-4xl);
            font-weight: bold;
            margin-bottom: var(--spacing-md);
            font-family: var(--font-family-title);
            text-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            animation: fadeInUp var(--transition-medium);
        }

        .hero-subtitle {
            font-size: var(--font-size-xl);
            margin-bottom: var(--spacing-md);
            opacity: 0.9;
            animation: fadeInUp calc(var(--transition-medium) + 0.1s);
        }

        .hero-description {
            font-size: var(--font-size-md);
            max-width: 600px;
            margin: 0 auto var(--spacing-xl);
            opacity: 0.8;
            line-height: 1.6;
            animation: fadeInUp calc(var(--transition-medium) + 0.2s);
        }

        .hero-actions {
            display: flex;
            justify-content: center;
            gap: var(--spacing-md);
            animation: fadeInUp calc(var(--transition-medium) + 0.3s);

            .hero-btn {
                padding: var(--spacing-md) var(--spacing-xl);
                border-radius: var(--border-radius-full);
                font-size: var(--font-size-md);
                font-weight: 600;
                transition: all var(--transition-fast);
                cursor: pointer;

                &.primary-btn {
                    background-color: white;
                    color: var(--primary-color);

                    &:hover {
                        transform: translateY(-3px);
                        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
                    }
                }

                &.secondary-btn {
                    background-color: transparent;
                    color: white;
                    border: 2px solid white;

                    &:hover {
                        background-color: rgba(255, 255, 255, 0.1);
                        transform: translateY(-3px);
                    }
                }
            }
        }
    }

    // 首屏模式样式 - 修复全屏显示问题
    .hero-mode {
        position: relative;
        height: 100vh;
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        color: white;
        margin-bottom: 0;
        overflow: hidden;
        z-index: 100;
        background: black;
        box-sizing: border-box;
        transition: transform 0.1s ease-out;

        // 背景图片
        .hero-mode-bg {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-image: var(--hero-bg-image, url('https://picsum.photos/id/1043/1920/1080'));
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            z-index: 0;
        }

        // 遮罩层
        .hero-mode-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7));
            z-index: 1;
        }

        // 内容
        .hero-mode-content {
            position: relative;
            z-index: 2;
            text-align: center;
            max-width: 800px;
            padding: 0 var(--spacing-lg);

            .hero-mode-title {
                font-size: var(--hero-title-size, 3.5rem);
                margin-bottom: var(--spacing-md);
                text-shadow: 0 4px 8px rgba(0, 0, 0, 0.5);
                line-height: 1.2;
                font-family: var(--font-family-title);
            }

            .hero-mode-subtitle {
                font-size: 1.5rem;
                margin-bottom: var(--spacing-xxl);
                text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
                opacity: 0.9;
            }

            // 社交链接
            .social-links {
                display: flex;
                justify-content: center;
                gap: var(--spacing-xl);
                margin-bottom: var(--spacing-xxl);

                .social-link {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.2);
                    color: white;
                    transition: all var(--transition-fast);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.3);

                    &:hover {
                        background: var(--primary-color);
                        transform: translateY(-5px) scale(1.1);
                        border-color: var(--primary-color);
                    }
                }
            }

            // 按钮
            .hero-mode-actions {
                display: flex;
                justify-content: center;
                gap: var(--spacing-lg);
                flex-wrap: wrap;

                .hero-mode-btn {
                    padding: var(--spacing-md) var(--spacing-xxl);
                    border-radius: var(--border-radius-full);
                    font-size: var(--font-size-lg);
                    font-weight: bold;
                    transition: all var(--transition-fast);
                    backdrop-filter: blur(10px);

                    &.primary-btn {
                        background: var(--primary-color);
                        color: white;
                        border: 2px solid var(--primary-color);

                        &:hover {
                            background: var(--primary-color-dark, #3a539b);
                            border-color: var(--primary-color-dark, #3a539b);
                            transform: translateY(-3px) scale(1.05);
                            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
                        }
                    }

                    &.secondary-btn {
                        background: rgba(255, 255, 255, 0.2);
                        color: white;
                        border: 2px solid rgba(255, 255, 255, 0.3);

                        &:hover {
                            background: rgba(255, 255, 255, 0.3);
                            border-color: white;
                            transform: translateY(-3px) scale(1.05);
                            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
                        }
                    }
                }
            }
        }

        // 滚动指示器
        .scroll-indicator {
            position: absolute;
            bottom: 50px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 2;
            cursor: pointer;
            text-align: center;
            transition: all var(--transition-fast);

            &:hover {
                transform: translateX(-50%) translateY(-5px);
            }

            .scroll-text {
                display: block;
                font-size: var(--font-size-sm);
                margin-bottom: var(--spacing-sm);
                opacity: 0.8;
                letter-spacing: 2px;
            }

            .scroll-arrow {
                width: 20px;
                height: 30px;
                border: 2px solid white;
                border-radius: 15px;
                position: relative;
                margin: 0 auto;

                &::after {
                    content: '';
                    position: absolute;
                    top: 5px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background: white;
                    animation: scroll 1.5s infinite;
                }
            }
        }
    }

    // 滚动动画
    @keyframes scroll {
        0% {
            top: 5px;
            opacity: 0;
        }

        50% {
            opacity: 1;
        }

        100% {
            top: 15px;
            opacity: 0;
        }
    }

    // 平滑滚动效果
    html {
        scroll-behavior: smooth;
    }

    // 响应式设计
    @media (max-width: 768px) {
        .hero-mode {
            .hero-mode-content {
                .hero-mode-title {
                    font-size: clamp(2rem, 5vw, 3.5rem);
                }

                .hero-mode-subtitle {
                    font-size: 1.2rem;
                }

                .social-links {
                    gap: var(--spacing-lg);

                    .social-link {
                        width: 40px;
                        height: 40px;
                    }
                }

                .hero-mode-actions {
                    flex-direction: column;
                    align-items: center;

                    .hero-mode-btn {
                        width: 200px;
                        text-align: center;
                    }
                }
            }
        }
    }

    // 内容包装器
    .content-wrapper {
        display: block;
        max-width: var(--max-width);
        margin: 0 auto;
        padding: 0 var(--spacing-lg);
        &.hero-mode-active {
            margin-top: 3vh;
            position: relative;
            z-index: 200;
            background-color: var(--bg-primary);
            padding-top: var(--spacing-xxl);
            padding-bottom: var(--spacing-xxl);
            min-height: 100vh;
            border-top-left-radius: var(--border-radius-large);
            border-top-right-radius: var(--border-radius-large);
            box-shadow: 0 -5px 20px rgba(0, 0, 0, 0.1);
            box-sizing: border-box;
            opacity: 1;
        }

        @media (max-width: 992px) {
            grid-template-columns: 1fr;
        }
    }

    // 文章容器
    .articles-container {

        // 加载状态
        .loading-state {
            text-align: center;
            padding: var(--spacing-3xl) 0;
            color: var(--text-secondary);
        }

        // 空状态
        .empty-state {
            text-align: center;
            padding: var(--spacing-3xl) 0;
            color: var(--text-secondary);
        }

        // 文章网格
        .articles-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: var(--spacing-xl);
            margin-bottom: var(--spacing-xl);
        }

        // 分页
        .pagination {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: var(--spacing-md);
            margin-top: var(--spacing-xl);

            .pagination-btn {
                display: flex;
                align-items: center;
                gap: var(--spacing-xs);
                padding: var(--spacing-sm) var(--spacing-md);

                &:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }
            }

            .pagination-numbers {
                display: flex;
                gap: var(--spacing-xs);
            }

            .pagination-number {
                min-width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
        }
    }

    // 侧边栏
    .sidebar {

        .sidebar-card {
            :deep(.n-card__header) {
                border-bottom: 1px solid var(--border-color);
                padding-bottom: 0.75rem;

                .n-card__title {
                    font-size: var(--font-size-lg);
                    font-weight: 600;
                    color: var(--text-primary);
                }
            }

            :deep(.n-card__content) {
                padding-top: 1rem;
            }
        }

        // 用户信息
        .user-info {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;

            .user-details {
                margin-top: 1rem;

                .user-name {
                    font-size: var(--font-size-lg);
                    font-weight: 600;
                    margin: 0 0 0.5rem 0;
                    color: var(--text-primary);
                }

                .user-bio {
                    font-size: var(--font-size-sm);
                    color: var(--text-secondary);
                    margin: 0 0 1rem 0;
                    line-height: 1.5;
                }

                .user-stats {
                    display: flex;
                    justify-content: space-around;
                    gap: 1rem;

                    .stat-item {
                        display: flex;
                        align-items: center;
                        gap: 0.5rem;
                        font-size: var(--font-size-xs);
                        color: var(--text-secondary);
                    }
                }
            }
        }

        // 标签云
        .tags-cloud {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }

        // 推荐文章
        .recommended-articles {
            .recommended-article-item {
                padding: 0.75rem 0;
                border-bottom: 1px solid var(--border-color-light);
                cursor: pointer;
                transition: all 0.2s ease;

                &:hover {
                    transform: translateX(4px);
                }

                &:last-child {
                    border-bottom: none;
                }

                .recommended-title {
                    font-size: var(--font-size-sm);
                    font-weight: 500;
                    margin: 0 0 0.5rem 0;
                    color: var(--text-primary);
                    overflow: hidden;
                    text-overflow: ellipsis;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    line-height: 1.4;
                }

                .recommended-meta {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    font-size: var(--font-size-xs);
                    color: var(--text-secondary);

                    .meta-item {
                        display: flex;
                        align-items: center;
                        gap: 0.25rem;
                    }
                }
            }
        }
    }
}

// 动画
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

// 响应式设计
@media (max-width: 768px) {
    .home-page {
        .hero-section {
            padding: var(--spacing-2xl) 0;

            .hero-title {
                font-size: var(--font-size-3xl);
            }

            .hero-subtitle {
                font-size: var(--font-size-lg);
            }

            .hero-actions {
                flex-direction: column;
                align-items: center;

                .hero-btn {
                    width: 100%;
                    max-width: 250px;
                }
            }
        }

        .content-wrapper {
            gap: 1.5rem;
            padding: 0 var(--spacing-sm);
        }

        .sidebar {
            .sidebar-card {
                margin-bottom: 1.5rem !important;
            }
        }

        .pagination {
            flex-wrap: wrap;

            .pagination-numbers {
                order: -1;
                width: 100%;
                justify-content: center;
            }
        }
    }
}

@media (max-width: 480px) {
    .home-page {
        .hero-section {
            padding: var(--spacing-xl) 0;

            .hero-title {
                font-size: var(--font-size-2xl);
            }
        }

        .pagination {
            .pagination-number {
                min-width: 32px;
                height: 32px;
                font-size: var(--font-size-sm);
            }
        }
    }
}
</style>