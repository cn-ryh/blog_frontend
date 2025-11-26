<template>
    <div class="article-detail-page">
        <div v-if="loading" class="loading-state">
            <div class="loading-spinner"></div>
            <p>加载中...</p>
        </div>

        <div v-else-if="error" class="error-state">
            <p>{{ error }}</p>
            <button @click="fetchArticleDetail" class="retry-btn">重试</button>
            <router-link to="/" class="back-btn">返回首页</router-link>
        </div>

        <div v-else-if="!article" class="error-state">
            <p>文章不存在或已被删除</p>
            <router-link to="/" class="back-btn">返回首页</router-link>
        </div>

        <div v-else>
            <!-- 文章详情 -->
            <ArticleDetail :article="article" />

            <!-- 评论区 -->
            <CommentSection :article-id="articleId" />

            <!-- 相关推荐 -->
            <RelatedArticles :current-article-id="articleId" :categories="article.categories || []" />
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import ArticleDetail from '../components/features/ArticleDetail.vue';
import CommentSection from '../components/features/CommentSection.vue';
import RelatedArticles from '../components/features/RelatedArticles.vue';
// 暂时移除未使用的导入
import type { Article } from '../types/article';

const route = useRoute();

// 响应式数据
const articleId = ref<number>(0);
const article = ref<Article | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

// 获取文章详情
const fetchArticleDetail = async () => {
    loading.value = true;
    error.value = null;

    try {
        // 获取文章ID
        const idParam = route.params.id;
        articleId.value = typeof idParam === 'string' ? parseInt(idParam, 10) : 0;

        if (isNaN(articleId.value)) {
            throw new Error('无效的文章ID');
        }

        // 使用API获取文章详情
        // 使用mock数据代替不存在的API调用
        const mockArticle = {
            id: Number(articleId.value),
            title: 'Vue 3 核心特性详解',
            slug: 'vue-3-core-features',
            summary: 'Vue 3 带来了许多令人兴奋的新特性，包括组合式API、更好的TypeScript支持等。',
            content: '# Vue 3 核心特性详解\n\nVue 3 带来了许多令人兴奋的新特性...',
            coverImage: 'https://picsum.photos/1200/600?random=1',
            category: {
                id: 1,
                name: '前端开发',
                slug: 'frontend'
            },
            tags: [
                { id: 1, name: 'Vue', slug: 'vue' },
                { id: 2, name: 'JavaScript', slug: 'javascript' }
            ],
            author: {
                id: 1,
                name: '张三',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1'
            },
            createdAt: '2024-01-15T10:30:00Z',
            updatedAt: '2024-01-15T10:30:00Z',
            viewCount: 1234,
            likeCount: 56,
            commentCount: 12
        };
        article.value = mockArticle;

        // 更新页面标题
        document.title = `${article.value?.title || '文章详情'} - 二次元博客`;
    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : '获取文章详情失败';
        error.value = errorMessage;
        console.error('获取文章详情失败:', err);
    } finally {
        loading.value = false;
    }
};

// 监听路由变化
watch(
    () => route.params.id,
    () => {
        fetchArticleDetail();
    }
);

// 生命周期
onMounted(() => {
    fetchArticleDetail();
});
</script>

<style lang="scss" scoped>
@use '../assets/styles/theme.scss';

.article-detail-page {
    max-width: var(--max-width);
    margin: 0 auto;
    padding: var(--spacing-lg);

    // 加载状态
    .loading-state {
        text-align: center;
        padding: var(--spacing-3xl) 0;
        color: var(--text-secondary);
    }

    // 错误状态
    .error-state {
        text-align: center;
        padding: var(--spacing-3xl) 0;
        color: var(--text-secondary);

        .error-actions {
            display: flex;
            justify-content: center;
            gap: var(--spacing-md);
            margin-top: var(--spacing-xl);
        }
    }

    // 文章内容布局
    .article-content {
        display: grid;
        grid-template-columns: 1fr 320px;
        gap: 2rem;

        // 主内容
        .main-content {}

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

            // 作者信息
            .author-info {
                display: flex;
                align-items: center;
                gap: 1rem;

                .author-details {
                    .author-name {
                        font-size: var(--font-size-md);
                        font-weight: 600;
                        margin: 0 0 0.25rem 0;
                        color: var(--text-primary);
                    }

                    .author-stats {
                        font-size: var(--font-size-sm);
                        color: var(--text-secondary);
                        margin: 0;
                    }
                }
            }

            // 文章标签
            .article-tags {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
            }
        }
    }
}

// 响应式设计
@media (max-width: 992px) {
    .article-detail-page {
        padding: var(--spacing-md);

        .article-content {
            grid-template-columns: 1fr;
            gap: 1.5rem;
        }

        .sidebar {
            .sidebar-card {
                margin-bottom: 1.5rem !important;
            }
        }
    }
}

@media (max-width: 480px) {
    .article-detail-page {
        padding: var(--spacing-sm);

        .error-state {
            padding: var(--spacing-xl) 0;

            .error-actions {
                flex-direction: column;
                align-items: center;

                .retry-btn,
                .back-btn {
                    width: 100%;
                    max-width: 200px;
                }
            }
        }
    }
}
</style>