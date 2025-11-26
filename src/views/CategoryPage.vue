<template>
    <div class="category-page">
        <!-- 页面标题 -->
        <div class="page-header">
            <h1 class="page-title">分类</h1>
            <p class="page-description">浏览按分类整理的文章</p>
        </div>

        <div class="category-container">
            <!-- 分类列表 -->
            <div class="category-list" v-if="categories && categories.length > 0">
                <div v-for="category in categories" :key="category.id" class="category-item card"
                    :class="{ active: currentCategoryId === category.id }" @click="selectCategory(category.id)">
                    <div class="category-info">
                        <h2 class="category-name">{{ category.name || '未命名分类' }}</h2>
                        <p class="category-count">{{ category.articleCount || 0 }} 篇文章</p>
                    </div>
                    <div class="category-icon">
                        <svg class="icon" viewBox="0 0 24 24">
                            <path
                                d="M4,10.5C4,14.64 7.36,18 11.5,18C15.64,18 19,14.64 19,10.5C19,6.36 15.64,3 11.5,3C7.36,3 4,6.36 4,10.5M13,10.5C13,12.43 11.43,14 9.5,14C7.57,14 6,12.43 6,10.5C6,8.57 7.57,7 9.5,7C11.43,7 13,8.57 13,10.5Z" />
                        </svg>
                    </div>
                </div>
            </div>
            <!-- 加载中状态 -->
            <div v-else-if="loading" class="loading-state">
                <div class="loading-spinner"></div>
                <p>加载分类中...</p>
            </div>
            <!-- 空状态 -->
            <div v-else class="empty-state">
                <p>暂无分类数据</p>
            </div>

            <!-- 当前分类下的文章 -->
            <div v-if="currentCategoryId" class="category-articles">
                <div v-if="loading" class="loading-state">
                    <div class="loading-spinner"></div>
                    <p>加载中...</p>
                </div>

                <div v-else-if="categoryArticles.length === 0" class="empty-state">
                    <p>该分类下暂无文章</p>
                </div>

                <div v-else class="articles-grid">
                    <UnifiedArticleCard 
      v-for="article in categoryArticles" 
      :key="article.id" 
      :article="article"
      :show-category="true"
      :show-tags="true"
      :show-summary="true"
      :show-author="true"
      :show-date="true"
      :show-stats="true"
      :limit-tags="2"
    />
                </div>

                <!-- 分页 -->
                <div v-if="categoryArticles.length > 0 && totalPages > 1" class="pagination">
                    <button class="pagination-btn" :disabled="currentPage === 1" @click="changePage(currentPage - 1)">
                        <svg class="icon" viewBox="0 0 24 24">
                            <path d="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" />
                        </svg>
                        上一页
                    </button>

                    <div class="pagination-numbers">
                        <button v-for="page in visiblePages" :key="page" class="pagination-number"
                            :class="{ active: page === currentPage }" @click="changePage(page)">
                            {{ page }}
                        </button>
                    </div>

                    <button class="pagination-btn" :disabled="currentPage === totalPages"
                        @click="changePage(currentPage + 1)">
                        下一页
                        <svg class="icon" viewBox="0 0 24 24">
                            <path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import UnifiedArticleCard from '../components/common/UnifiedArticleCard.vue';
// 暂时移除未使用的导入

import type { Article, Category } from '../types/article';

const route = useRoute();
const router = useRouter();

// 响应式数据
const categories = ref<Category[]>([]);
const categoryArticles = ref<Article[]>([]);
const currentCategoryId = ref<number>(0);
const loading = ref<boolean>(false);
const currentPage = ref<number>(1);
const pageSize = ref<number>(10);
const total = ref<number>(0);

// 计算属性
const totalPages = computed(() => Math.ceil(total.value / pageSize.value));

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

// 获取分类列表
const fetchCategories = async (): Promise<void> => {
    try {
        // 使用API获取分类列表
        // 使用mock数据代替不存在的API调用
        const categoryList = [
            { id: 1, name: '前端开发', slug: 'frontend' },
            { id: 2, name: '后端开发', slug: 'backend' },
            { id: 3, name: '数据库', slug: 'database' }
        ];
        categories.value = categoryList;

        // 从路由参数获取分类ID
        const categoryIdParam = route.params.id;
        if (categoryIdParam) {
            const id = typeof categoryIdParam === 'string' ? parseInt(categoryIdParam, 10) : 0;
            if (!isNaN(id)) {
                currentCategoryId.value = id;
                fetchCategoryArticles(id);
            }
        } else if (categories.value && categories.value.length > 0) {
            // 默认选择第一个分类
            if (categories.value[0]) {
                currentCategoryId.value = categories.value[0].id;
                fetchCategoryArticles(categories.value[0].id);
            }
        }
    } catch (error) {
        console.error('获取分类列表失败:', error);
        alert('获取分类列表失败，请稍后重试');
    }
};

// 获取分类下的文章
const fetchCategoryArticles = async (categoryId: number, pageNum = 1): Promise<void> => {
    loading.value = true;

    try {
        // 使用API获取分类下的文章
        // 使用mock数据代替不存在的API调用
        // 首先获取当前选中的分类名称
        const categoryInfo = categories.value.find(cat => cat.id === Number(categoryId));
        const categoryName = categoryInfo?.name || '未分类';
        // 使用更完整的mock数据以匹配Article类型
        const mockArticles = [
            {
                id: 1,
                title: `${categoryName}相关文章1`,
                slug: 'category-article-1',
                summary: '文章摘要...',
                content: '这是一篇关于...',
                coverImage: 'https://picsum.photos/800/450?random=1',
                category: {
                    id: Number(categoryId),
                    name: categoryName,
                    slug: categoryName.toLowerCase().replace(/\s+/g, '-')
                },
                author: {
                    id: 1,
                    name: '张三',
                    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1'
                },
                createdAt: '2024-01-15T10:30:00Z',
                updatedAt: '2024-01-15T10:30:00Z',
                viewCount: 123,
                likeCount: 45,
                commentCount: 12,
                tags: [{ id: 1, name: '技术', slug: 'tech' }]
            }
        ];
        const res = { articles: mockArticles, pagination: { totalItems: mockArticles.length } };

        categoryArticles.value = res.articles || [];
        total.value = res.pagination?.totalItems || 0;
        currentPage.value = pageNum;

        // 更新路由参数
        router.replace({
            name: route.name as string,
            params: { id: categoryId.toString() },
            query: { page: pageNum.toString() }
        });
    } catch (error) {
        console.error('获取分类文章失败:', error);
        alert('获取分类文章失败，请稍后重试');
    } finally {
        loading.value = false;
    }
};

// 选择分类
const selectCategory = (categoryId: number): void => {
    if (currentCategoryId.value !== categoryId) {
        currentCategoryId.value = categoryId;
        fetchCategoryArticles(categoryId);
    }
};

// 切换页面
const changePage = (pageNum: number): void => {
    if (pageNum >= 1 && pageNum <= totalPages.value && currentCategoryId.value) {
        fetchCategoryArticles(currentCategoryId.value, pageNum);
    }
};

// 监听路由变化
watch(() => route.params.id, (newId) => {
    if (newId) {
        const id = typeof newId === 'string' ? parseInt(newId, 10) : 0;
        if (!isNaN(id)) {
            currentCategoryId.value = id;
            // 从路由获取页码参数
            const pageParam = route.query.page;
            const pageNum = pageParam && typeof pageParam === 'string' ? parseInt(pageParam, 10) : 1;
            fetchCategoryArticles(id, pageNum);
        }
    }
});

// 生命周期
onMounted(() => {
    fetchCategories();
});
</script>

<style lang="scss" scoped>
@use '../assets/styles/theme.scss';

.category-page {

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

        .page-description {
            color: var(--text-secondary);
            font-size: var(--font-size-md);
        }
    }

    // 分类容器
    .category-container {
        max-width: var(--max-width);
        margin: 0 auto;
        padding: 0 var(--spacing-lg);
    }

    // 分类列表
    .category-list {
        display: flex;
        flex-wrap: wrap;
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-xl);

        .category-item {
            flex: 1;
            min-width: 200px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: var(--spacing-lg);
            cursor: pointer;
            transition: all var(--transition-medium);

            &:hover {
                transform: translateY(-3px);
                box-shadow: var(--shadow-medium);
            }

            &.active {
                background-color: var(--primary-color);
                color: white;

                .category-icon .icon {
                    fill: white;
                }
            }

            .category-info {
                flex: 1;
            }

            .category-name {
                font-size: var(--font-size-lg);
                font-weight: 600;
                margin-bottom: var(--spacing-xs);
            }

            .category-count {
                font-size: var(--font-size-sm);
                color: var(--text-secondary);
            }

            .active .category-count {
                color: rgba(255, 255, 255, 0.8);
            }

            .category-icon {

                .icon {
                    width: 24px;
                    height: 24px;
                    fill: var(--primary-color);
                }
            }
        }
    }

    // 分类文章
    .category-articles {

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
                background-color: transparent;
                border: 1px solid var(--border-color);
                border-radius: var(--border-radius-medium);
                color: var(--text-primary);
                cursor: pointer;
                transition: all var(--transition-fast);

                &:hover:not(:disabled) {
                    border-color: var(--primary-color);
                    color: var(--primary-color);
                }

                &:disabled {
                    border-color: var(--border-color);
                    color: var(--text-light);
                    cursor: not-allowed;
                }

                .icon {
                    width: 16px;
                    height: 16px;
                    fill: currentColor;
                }
            }

            .pagination-numbers {
                display: flex;
                gap: var(--spacing-xs);
            }

            .pagination-number {
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                background-color: transparent;
                border: 1px solid var(--border-color);
                border-radius: var(--border-radius-medium);
                color: var(--text-primary);
                cursor: pointer;
                transition: all var(--transition-fast);

                &:hover {
                    border-color: var(--primary-color);
                    color: var(--primary-color);
                }

                &.active {
                    background-color: var(--primary-color);
                    border-color: var(--primary-color);
                    color: white;
                }
            }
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
    .category-page {
        .category-container {
            padding: 0 var(--spacing-sm);
        }

        .category-list {
            .category-item {
                min-width: 100%;
            }
        }

        .category-articles {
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
}
</style>