<template>
    <aside class="sidebar" v-if="showSidebar">
        <div class="sidebar-container">
            <!-- 博主信息 -->
            <div class="sidebar-section profile-section card">
                <div class="avatar-container">
                    <img :src="bloggerInfo.avatar" :alt="bloggerInfo.name" class="avatar" />
                </div>
                <h3 class="blogger-name">{{ bloggerInfo.name }}</h3>
                <p class="blogger-bio">{{ bloggerInfo.bio }}</p>
                <div class="social-links">
                    <a v-for="link in bloggerInfo.socialLinks" :key="link.type" :href="link.url" :title="link.name"
                        target="_blank" rel="noopener noreferrer" class="social-link">
                        <svg class="icon" viewBox="0 0 24 24">
                            <path
                                d="M16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.31c.08.66.16 1.32.16 2s-.08 1.34-.16 2h-3.31zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77zM1.39 9l1.66 1.32c-.15.28-.25.59-.25.93 0 .34.1.65.25.93L1.39 15h1.75c.08-.66.16-1.32.16-2s-.08-1.34-.16-2H1.39zm10.24 5.31c-.37-.21-.76-.31-1.16-.31-.37 0-.76.1-.11.31l2.89 1.66c.37.21.59.6.59 1.02 0 .43-.22.82-.59 1.02l-2.89 1.66c-.65.37-1.47.37-2.12 0l-2.89-1.66c-.37-.21-.59-.6-.59-1.02 0-.43.22-.82.59-1.02l2.89-1.66c.65-.37.12-.31.11-.31-.37 0-.76.1-.11.31l-2.89 1.66c-.1.06-.16.16-.16.27 0 .11.06.21.16.27l2.89 1.66c.28.16.61.25 1.02.25s.74-.09 1.02-.25l2.89-1.66c.1-.06.16-.16.16-.27 0-.11-.06-.21-.16-.27l-2.89-1.66zM7.5 8.31c.37-.21.76-.31 1.16-.31.37 0 .76.1.11.31L5.88 9.97c-.37.21-.59.6-.59 1.02 0 .43.22.82.59 1.02l2.89 1.66c.65.37 1.47.37 2.12 0l2.89-1.66c.37-.21.59-.6.59-1.02 0-.43-.22-.82-.59-1.02l-2.89-1.66c-.65-.37-.12-.31-.11-.31.37 0 .76.1.11.31l2.89 1.66c.1.06.16.16.16.27 0 .11-.06.21-.16.27l-2.89 1.66c-.28.16-.61.25-1.02.25s-.74-.09-1.02-.25L5.67 11.5c-.1-.06-.16-.16-.16-.27 0-.11.06-.21.16-.27l2.89-1.66c.28-.16.61-.25 1.02-.25s.74.09 1.02.25l2.89 1.66c.1.06.16.16.16.27 0 .11-.06.21-.16.27l-2.89 1.66c-.37.21-.76.31-1.16.31-.37 0-.76-.1-1.16-.31l-2.89-1.66c-.21-.12-.34-.37-.34-.64s.13-.52.34-.64L7.5 8.31zM14 14.77v-2.06c-2.89-.86-5-3.54-5-6.71s2.11-5.85 5-6.71V3.23c-4.01.91-7 4.49-7 8.77s2.99 7.86 7 8.77z" />
                        </svg>
                    </a>
                </div>
            </div>

            <!-- 网站统计 -->
            <div class="sidebar-section stats-section card">
                <h3 class="section-title">网站统计</h3>
                <div class="stats-grid">
                    <div class="stat-item">
                        <span class="stat-value">{{ siteStats.articleCount }}</span>
                        <span class="stat-label">文章</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">{{ siteStats.categoryCount }}</span>
                        <span class="stat-label">分类</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">{{ siteStats.tagCount }}</span>
                        <span class="stat-label">标签</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">{{ siteStats.commentCount }}</span>
                        <span class="stat-label">评论</span>
                    </div>
                </div>
            </div>

            <!-- 热门文章 -->
            <div class="sidebar-section hot-articles-section card">
                <h3 class="section-title">热门文章</h3>
                <ul class="hot-articles-list">
                    <li v-for="article in hotArticles" :key="article.id" class="hot-article-item">
                        <router-link :to="`/article/${article.id}`" class="hot-article-link">
                            <div class="hot-article-rank">{{ article.rank }}</div>
                            <div class="hot-article-info">
                                <h4 class="hot-article-title text-ellipsis-2">{{ article.title }}</h4>
                                <div class="hot-article-meta">
                                    <span class="hot-article-views">{{ article.viewCount }} 阅读</span>
                                </div>
                            </div>
                        </router-link>
                    </li>
                </ul>
            </div>

            <!-- 标签云 -->
            <div class="sidebar-section tags-section card">
                <h3 class="section-title">标签云</h3>
                <div class="tags-container">
                    <router-link v-for="tag in tags" :key="tag.id" :to="`/tag/${tag.id}`" class="tag"
                        :style="getTagStyle(tag)">
                        {{ tag.name }}
                        <span class="tag-count">{{ tag.count }}</span>
                    </router-link>
                </div>
            </div>

            <!-- 最近评论 -->
            <div v-if="showComment" class="sidebar-section comments-section card">
                <h3 class="section-title">最近评论</h3>
                <ul class="comments-list">
                    <li v-for="comment in recentComments" :key="comment.id" class="comment-item">
                        <div class="comment-avatar">
                            <img :src="comment.author.avatar" :alt="comment.author.name" />
                        </div>
                        <div class="comment-content">
                            <p class="comment-text text-ellipsis-2">{{ comment.content }}</p>
                            <div class="comment-meta">
                                <span class="comment-author">{{ comment.author.name }}</span>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>

            <!-- 友情链接 -->
            <div class="sidebar-section links-section card">
                <h3 class="section-title">友情链接</h3>
                <div class="friend-links">
                    <a v-for="link in friendLinks" :key="link.name" :href="link.url" :title="link.name" target="_blank"
                        rel="noopener noreferrer" class="friend-link">
                        {{ link.name }}
                    </a>
                </div>
            </div>
        </div>
    </aside>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
// import { useThemeStore } from '../../stores/theme'; // 暂时未使用
import { formatNumber } from '../../utils/common';
import { mockData } from '../../api/mockData';
// api 导入已移除，暂时不需要使用

// const themeStore = useThemeStore(); // 暂时未使用

// 响应式数据
const bloggerInfo = ref(mockData.bloggerInfo);
const siteStats = ref(mockData.siteStats);
const hotArticles = ref(mockData.articles.slice(0, 5).map((article, index) => ({
    ...article,
    rank: index + 1,
    viewCount: formatNumber(article.viewCount),
})));
const tags = ref(mockData.tags);
const recentComments = ref(mockData.comments.slice(0, 3));
const friendLinks = ref([
    { name: 'Vue.js官网', url: 'https://vuejs.org/' },
    { name: 'TypeScript官网', url: 'https://www.typescriptlang.org/' },
    { name: '二次元社区', url: 'https://example.com/anime' },
    { name: '前端博客', url: 'https://example.com/frontend' },
]);

// 计算属性
const showSidebar = computed(() => true); // 暂时硬编码为true
const showComment = computed(() => true); // 暂时硬编码为true

// 方法
const getTagStyle = (tag: any) => {
    // 根据标签使用频率计算字体大小和颜色
    const maxCount = Math.max(...tags.value.map(t => t.count));
    const ratio = tag.count / maxCount;
    const fontSize = `${12 + ratio * 8}px`;

    // 随机选择辅助色
    const colors = [
        'var(--primary-color)',
        'var(--secondary-color-1)',
        'var(--secondary-color-2)',
        'var(--secondary-color-3)',
    ];
    const color = colors[tag.id % colors.length];

    return {
        fontSize,
        borderColor: color,
        color,
    };
};

// 获取数据
const fetchData = async () => {
    try {
        // 实际项目中应该调用API
        // const [articles, tagsRes, commentsRes] = await Promise.all([
        //   api.article.getHot(),
        //   api.tag.getList(),
        //   api.comment.getList({ limit: 3, orderBy: 'createTime', order: 'desc' })
        // ]);
        // hotArticles.value = articles.data;
        // tags.value = tagsRes.data;
        // recentComments.value = commentsRes.data;
    } catch (error) {
        console.error('获取侧边栏数据失败:', error);
    }
};

// 生命周期
onMounted(() => {
    fetchData();
});
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';

.sidebar {
    width: var(--sidebar-width);
    flex-shrink: 0;

    .sidebar-container {
        position: sticky;
        top: 100px;
        display: flex;
        flex-direction: column;
        gap: var(--spacing-lg);
    }

    .sidebar-section {
        .section-title {
            font-size: var(--font-size-lg);
            margin-bottom: var(--spacing-md);
            padding-bottom: var(--spacing-sm);
            border-bottom: 2px solid var(--primary-color);
        }
    }
}

// 博主信息
.profile-section {
    text-align: center;
    padding: var(--spacing-xl) var(--spacing-lg);

    .avatar-container {
        width: 100px;
        height: 100px;
        border-radius: 50%;
        overflow: hidden;
        margin: 0 auto var(--spacing-md);
        border: 3px solid var(--primary-color);
        box-shadow: var(--shadow-medium);
        animation: float 3s ease-in-out infinite;

        .avatar {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }

    .blogger-name {
        font-family: var(--font-family-title);
        font-size: var(--font-size-xl);
        color: var(--primary-color);
        margin-bottom: var(--spacing-xs);
    }

    .blogger-bio {
        color: var(--text-secondary);
        margin-bottom: var(--spacing-md);
        font-size: var(--font-size-sm);
    }

    .social-links {
        display: flex;
        justify-content: center;
        gap: var(--spacing-md);

        .social-link {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: rgba(255, 156, 187, 0.1);
            color: var(--primary-color);
            transition: all var(--transition-fast);

            &:hover {
                background-color: var(--primary-color);
                color: white;
                transform: translateY(-3px);
                box-shadow: var(--shadow-light);
            }

            .icon {
                width: 20px;
                height: 20px;
                fill: currentColor;
            }
        }
    }
}

// 网站统计
.stats-section {
    .stats-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--spacing-sm);

        .stat-item {
            text-align: center;
            padding: var(--spacing-sm);
            background-color: rgba(255, 255, 255, 0.5);
            border-radius: var(--border-radius-medium);
            transition: transform var(--transition-fast);

            &:hover {
                transform: scale(1.05);
            }

            .stat-value {
                display: block;
                font-size: var(--font-size-xl);
                font-weight: bold;
                color: var(--primary-color);
                margin-bottom: var(--spacing-xs);
            }

            .stat-label {
                font-size: var(--font-size-xs);
                color: var(--text-secondary);
            }
        }
    }
}

// 热门文章
.hot-articles-section {
    .hot-articles-list {
        list-style: none;

        .hot-article-item {
            margin-bottom: var(--spacing-md);

            &:last-child {
                margin-bottom: 0;
            }

            .hot-article-link {
                display: flex;
                gap: var(--spacing-sm);
                color: var(--text-primary);
                transition: all var(--transition-fast);

                &:hover {
                    color: var(--primary-color);
                }
            }

            .hot-article-rank {
                width: 24px;
                height: 24px;
                flex-shrink: 0;
                display: flex;
                align-items: center;
                justify-content: center;
                background-color: var(--primary-color);
                color: white;
                border-radius: var(--border-radius-full);
                font-size: var(--font-size-xs);
                font-weight: bold;
            }

            .hot-article-info {
                flex: 1;
            }

            .hot-article-title {
                font-size: var(--font-size-sm);
                margin-bottom: var(--spacing-xs);
                font-weight: 500;
                line-height: 1.4;
            }

            .hot-article-meta {
                font-size: var(--font-size-xs);
                color: var(--text-light);
            }
        }
    }
}

// 标签云
.tags-section {
    .tags-container {
        display: flex;
        flex-wrap: wrap;
        gap: var(--spacing-xs);

        .tag {
            padding: var(--spacing-xs) var(--spacing-sm);
            border-radius: var(--border-radius-full);
            border: 1px solid;
            font-size: var(--font-size-sm);
            transition: all var(--transition-fast);

            &:hover {
                background-color: currentColor;
                color: white !important;
                transform: scale(1.05);
            }

            .tag-count {
                margin-left: var(--spacing-xs);
                font-size: var(--font-size-xs);
                opacity: 0.7;
            }
        }
    }
}

// 最近评论
.comments-section {
    .comments-list {
        list-style: none;

        .comment-item {
            display: flex;
            gap: var(--spacing-sm);
            padding: var(--spacing-sm) 0;
            border-bottom: var(--border-width) var(--border-style) var(--border-color);

            &:last-child {
                border-bottom: none;
            }

            .comment-avatar {
                width: 36px;
                height: 36px;
                flex-shrink: 0;
                border-radius: 50%;
                overflow: hidden;

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
            }

            .comment-content {
                flex: 1;
            }

            .comment-text {
                font-size: var(--font-size-sm);
                margin-bottom: var(--spacing-xs);
                line-height: 1.4;
                color: var(--text-secondary);
            }

            .comment-meta {
                font-size: var(--font-size-xs);

                .comment-author {
                    color: var(--primary-color);
                    font-weight: 500;
                }
            }
        }
    }
}

// 友情链接
.links-section {
    .friend-links {
        display: flex;
        flex-wrap: wrap;
        gap: var(--spacing-xs);

        .friend-link {
            padding: var(--spacing-xs) var(--spacing-sm);
            background-color: rgba(255, 156, 187, 0.1);
            color: var(--primary-color);
            border-radius: var(--border-radius-medium);
            font-size: var(--font-size-sm);
            transition: all var(--transition-fast);

            &:hover {
                background-color: var(--primary-color);
                color: white;
                transform: translateY(-2px);
            }
        }
    }
}

// 响应式设计
@media (max-width: 1024px) {
    .sidebar {
        width: 240px;
    }
}

@media (max-width: 768px) {
    .sidebar {
        display: none;
    }
}
</style>