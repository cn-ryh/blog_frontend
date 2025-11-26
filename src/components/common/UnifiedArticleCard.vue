<template>
    <div class="article-card" :class="{ 'has-cover': article.coverImage }">
        <!-- 文章封面 -->
        <div v-if="article.coverImage" class="article-cover">
            <router-link :to="`/article/${article.id}`" class="cover-link">
                <img :src="article.coverImage" :alt="article.title" class="cover-image" loading="lazy" />
            </router-link>
        </div>

        <div class="article-content">
            <!-- 文章分类 -->
            <div v-if="showCategory && article.category" class="article-category">
                <router-link :to="`/category/${article.category.id}`">
                    {{ article.category.name }}
                </router-link>
            </div>

            <!-- 文章标签 -->
            <div v-if="showTags && article.tags && article.tags.length > 0" class="article-tags">
                <router-link v-for="tag in (limitTags ? article.tags.slice(0, limitTags) : article.tags)" :key="tag.id"
                    :to="`/tag/${tag.id}`" class="tag">
                    #{{ tag.name }}
                </router-link>
            </div>

            <!-- 文章标题 -->
            <h3 class="article-title">
                <router-link :to="`/article/${article.id}`" class="title-link">
                    {{ article.title }}
                </router-link>
            </h3>

            <!-- 文章摘要 -->
            <p v-if="showSummary" class="article-summary">{{ article.summary || '' }}</p>

            <!-- 文章元数据 -->
            <div class="article-meta">
                <!-- 作者信息 -->
                <div v-if="showAuthor" class="author-info">
                    <img v-if="article.author.avatar" :src="article.author.avatar"
                        :alt="article.author.name || article.author.username" class="author-avatar" />
                    <span class="author-name">{{ article.author.name || article.author.username || '匿名作者' }}</span>
                </div>

                <!-- 发布日期 -->
                <div v-if="showDate" class="publish-date">
                    {{ formatDate(article.createdAt) }}
                </div>

                <!-- 文章统计 -->
                <div v-if="showStats" class="article-stats">
                    <div v-if="article.viewCount" class="stat-item">
                        <span class="stat-icon">👁️</span>
                        <span>{{ formatNumber(article.viewCount || 0) }}</span>
                    </div>
                    <div v-if="article.likeCount" class="stat-item">
                        <span class="stat-icon">👍</span>
                        <span>{{ formatNumber(article.likeCount || 0) }}</span>
                    </div>
                    <div v-if="article.commentCount" class="stat-item">
                        <span class="stat-icon">💬</span>
                        <span>{{ formatNumber(article.commentCount || 0) }}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

// 导入类型定义
import type { Article } from '../../types/article';

// Props定义
defineProps<{
    article: Article | {
        id: number;
        title: string;
        content?: string;
        summary?: string;
        excerpt?: string;
        category?: {
            id: number;
            name: string;
        };
        tags?: Array<{
            id: number;
            name: string;
        }>;
        viewCount?: number;
        likeCount?: number;
        commentCount?: number;
        createdAt: string;
        updatedAt?: string;
        coverImage?: string;
        hasCover?: boolean;
        author: {
            id: number;
            name?: string;
            username?: string;
            avatar?: string;
        };
    };
    showCategory?: boolean;
    showTags?: boolean;
    showSummary?: boolean;
    showAuthor?: boolean;
    showDate?: boolean;
    showStats?: boolean;
    limitTags?: number;
}>();

// 格式化日期
const formatDate = (dateString: string): string => {
    try {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 60) {
            return `${diffMins}分钟前`;
        } else if (diffHours < 24) {
            return `${diffHours}小时前`;
        } else if (diffDays < 7) {
            return `${diffDays}天前`;
        } else {
            return format(date, 'yyyy-MM-dd', { locale: zhCN });
        }
    } catch (error) {
        return '未知时间';
    }
};

// 格式化数字
const formatNumber = (num: number): string => {
    if (num >= 10000) {
        return (num / 10000).toFixed(1) + '万';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
};
</script>

<style scss scoped>
.article-card {
    display: flex;
    flex-direction: column;
    background: #ffffff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    overflow: hidden;
    transition: all 0.3s ease;
    margin-bottom: 16px;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
    }

    &.has-cover {
        .article-content {
            padding: 16px;
        }
    }
}

.article-cover {
    position: relative;
    width: 100%;
    height: 0;
    padding-bottom: 56.25%;
    /* 16:9 比例 */
    overflow: hidden;

    .cover-link {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: block;
    }

    .cover-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.3s ease;
    }

    /* 悬停效果 */
    .cover-link:hover .cover-image {
        transform: scale(1.05);
    }
}

.article-content {
    padding: 16px;
    flex: 1;
    display: flex;
    flex-direction: column;
}

.article-category {
    margin-bottom: 8px;

    a {
        display: inline-block;
        padding: 4px 12px;
        background: #f0f2f5;
        color: #606266;
        border-radius: 4px;
        font-size: 12px;
        text-decoration: none;
        transition: all 0.3s ease;

        &:hover {
            background: #e6f7ff;
            color: #1890ff;
        }
    }
}

.article-tags {
    margin-bottom: 8px;

    .tag {
        display: inline-block;
        padding: 2px 8px;
        margin-right: 8px;
        background: #f5f7fa;
        color: #8c8c8c;
        border-radius: 4px;
        font-size: 12px;
        text-decoration: none;
        transition: all 0.3s ease;

        &:hover {
            background: #e6f7ff;
            color: #1890ff;
        }
    }
}

.article-title {
    margin: 0 0 12px 0;
    font-size: 18px;
    font-weight: 600;
    line-height: 1.4;
    color: #303133;

    .title-link {
        color: inherit;
        text-decoration: none;
        transition: color 0.3s ease;

        &:hover {
            color: #1890ff;
        }
    }
}

.article-summary {
    margin: 0 0 16px 0;
    font-size: 14px;
    line-height: 1.6;
    color: #606266;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
}

.article-meta {
    margin-top: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    font-size: 13px;
    color: #909399;
}

.author-info {
    display: flex;
    align-items: center;

    .author-avatar {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        margin-right: 8px;
    }

    .author-name {
        color: #606266;
    }
}

.publish-date {
    margin: 0 12px;
}

.article-stats {
    display: flex;
    align-items: center;

    .stat-item {
        display: flex;
        align-items: center;
        margin-left: 12px;

        .stat-icon {
            margin-right: 4px;
            font-size: 14px;
        }
    }
}

/* 响应式设计 */
@media (max-width: 768px) {
    .article-card {
        margin-bottom: 12px;
    }

    .article-content {
        padding: 12px;
    }

    .article-title {
        font-size: 16px;
    }

    .article-meta {
        font-size: 12px;
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;

        .publish-date {
            margin: 0;
        }

        .article-stats {
            width: 100%;
            justify-content: space-between;

            .stat-item {
                margin-left: 0;
            }
        }
    }
}
</style>
