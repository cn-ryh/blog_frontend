<template>
    <div class="article-card" :class="{ 'has-cover': article.coverImage }">
        <div v-if="article.coverImage" class="article-cover">
            <img :src="article.coverImage" :alt="article.title" class="cover-image" loading="lazy" />
        </div>

        <div class="article-content">
            <div v-if="!article.coverImage" class="article-tags">
                <router-link v-for="tag in article.tags.slice(0, 3)" :key="tag.id" :to="`/tag/${tag.id}`" class="tag">
                    #{{ tag.name }}
                </router-link>
            </div>

            <h3 class="article-title">
                <router-link :to="`/article/${article.id}`" class="title-link">
                    {{ article.title }}
                </router-link>
            </h3>

            <p class="article-summary">{{ article.summary || article.excerpt || '' }}</p>

            <div class="article-meta">
                <div class="author-info">
                    <img v-if="article.author.avatar" :src="article.author.avatar" :alt="article.author.name || article.author.username" class="author-avatar" />
                    <span class="author-name">{{ article.author.name || article.author.username || '匿名作者' }}</span>
                </div>

                <div class="publish-date">
                    {{ formatDate(article.createdAt) }}
                </div>

                <div class="article-stats">
                    <div class="stat-item">
                        <span>👁️</span>
                        <span>{{ article.viewCount || article.views || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span>👍</span>
                        <span>{{ article.likeCount || article.likes || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span>💬</span>
                        <span>{{ article.commentCount || article.comments || 0 }}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">

// 直接定义props，不使用额外变量
const { article } = defineProps<{
    article: {
        id: number;
        title: string;
        content?: string;
        summary?: string;
        excerpt?: string;
        category: {
            id: number;
            name: string;
        };
        tags: Array<{
            id: number;
            name: string;
        }>;
        viewCount?: number;
        views?: number;
        likeCount?: number;
        likes?: number;
        commentCount?: number;
        comments?: number;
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
}>();

// 不再使用主题store

// 格式化日期
const formatDate = (dateString: string): string => {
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
    } else if (diffDays < 30) {
        return `${diffDays}天前`;
    } else {
        return date.toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    }
};
</script>

<style scoped lang="scss">
.article-card {
    background-color: #ffffff;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    padding: 16px;
    transition: all 0.3s ease;
    display: flex;
    flex-direction: column;
    min-height: 200px;
    color: #333333;
    text-decoration: none;
    cursor: pointer;
    position: relative;
    overflow: hidden;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        border-color: #0066cc;

        .title-link {
            color: #0066cc;
            text-shadow: 0 0 5px rgba(244, 114, 182, 0.3);
        }

        .cover-image {
            transform: scale(1.05);
        }
    }

    &.has-cover {
        padding: 0;

        .article-content {
            padding: 16px;
        }
    }
}

.article-cover {
    width: 100%;
    height: 180px;
    overflow: hidden;
    border-radius: 8px 8px 0 0;

    .cover-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.3s ease;
    }
}

.article-content {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.article-tags {
    display: flex;
    gap: 8px;
    margin-bottom: 12px;
    flex-wrap: wrap;
}

.tag {
    background-color: #e6f0ff;
    color: #0066cc;
    font-size: 12px;
    padding: 2px 8px;
    border-radius: 12px;
    text-decoration: none;
    transition: all 0.2s ease;

    &:hover {
        background-color: #f8f9fa;
        color: #333333;
    }
}

.article-title {
    margin: 0 0 12px 0;
    font-size: 18px;
    font-weight: 600;
    line-height: 1.4;

    .title-link {
        color: #333333;
        text-decoration: none;
        transition: all 0.3s ease;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-overflow: ellipsis;
    }
}

.article-summary {
    margin: 0 0 16px 0;
    font-size: 14px;
    color: #666666;
    line-height: 1.6;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    flex: 1;
}

.article-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    font-size: 12px;
    color: #999999;
    margin-top: auto;
}

.author-info {
    display: flex;
    align-items: center;
    gap: 8px;
}

.author-avatar {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid #e0e0e0;
}

.author-name {
    font-weight: 500;
}

.publish-date {
    flex: 1;
    text-align: center;
}

.article-stats {
    display: flex;
    align-items: center;
    gap: 16px;
}

.stat-item {
    display: flex;
    align-items: center;
    gap: 4px;
    transition: color 0.2s ease;

    &:hover {
        color: #0066cc;
    }

    :deep(.n-icon) {
        font-size: 14px;
    }
}

// 响应式设计
@media (max-width: 768px) {
    .article-card {
        padding: 12px;
    }

    .article-cover {
        height: 150px;
    }

    .article-title {
        font-size: 16px;
    }

    .article-meta {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
    }

    .publish-date {
        text-align: left;
    }
}

@media (max-width: 480px) {
    .article-cover {
        height: 120px;
    }

    .article-summary {
        -webkit-line-clamp: 2;
    }
}
</style>