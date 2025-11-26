<template>
    <div class="article-detail">
        <!-- 文章头部 -->
        <div class="article-header">
            <!-- 文章封面 -->
            <div v-if="article.coverImage" class="article-cover">
                <img :src="article.coverImage" :alt="article.title" class="cover-image" />
            </div>

            <!-- 文章标题 -->
            <h1 class="article-title">{{ article.title }}</h1>

            <!-- 文章元信息 -->
            <div class="article-meta">
                <div class="meta-left">
                    <div class="author-info">
                        <img :src="article.author.avatar" :alt="article.author.name" class="author-avatar" />
                        <div>
                            <span class="author-name">{{ article.author.name }}</span>
                            <span class="publish-time">{{ formatDate(article.createdAt) }}</span>
                        </div>
                    </div>
                </div>

                <div class="meta-right">
                    <span class="read-time">{{ calculateReadingTime(article.content) }} 分钟阅读</span>
                </div>
            </div>
        </div>

        <!-- 文章内容 -->
        <div class="article-body card">
            <!-- 内容区域 -->
            <div class="content-area" v-html="article.content"></div>

            <!-- 文章标签 -->
            <div class="article-tags" v-if="article.tags && article.tags.length > 0">
                <span class="tags-label">文章标签：</span>
                <router-link v-for="tag in article.tags" :key="tag.id" :to="`/tag/${tag.id}`" class="article-tag">
                    # {{ tag.name }}
                </router-link>
            </div>

            <!-- 文章分类 -->
            <div class="article-categories" v-if="article.categories && article.categories.length > 0">
                <span class="categories-label">文章分类：</span>
                <router-link v-for="category in article.categories" :key="category.id" :to="`/category/${category.id}`"
                    class="article-category">
                    {{ category.name }}
                </router-link>
            </div>

            <!-- 上一篇/下一篇 -->
            <div class="article-nav">
                <div v-if="prevArticle" class="nav-prev">
                    <span class="nav-label">上一篇</span>
                    <router-link :to="`/article/${prevArticle.id}`" class="nav-link">
                        {{ prevArticle.title }}
                    </router-link>
                </div>

                <div v-if="nextArticle" class="nav-next">
                    <span class="nav-label">下一篇</span>
                    <router-link :to="`/article/${nextArticle.id}`" class="nav-link">
                        {{ nextArticle.title }}
                    </router-link>
                </div>
            </div>
        </div>

        <!-- 文章操作 -->
        <div class="article-actions card">
            <div class="action-buttons">
                <button class="action-btn like-btn" :class="{ liked: isLiked }" @click="handleLike">
                    <svg class="icon" viewBox="0 0 24 24">
                        <path
                            d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z" />
                    </svg>
                    <span>{{ formatNumber(likeCount) }}</span>
                </button>

                <button class="action-btn favorite-btn" @click="handleFavorite">
                    <svg class="icon" viewBox="0 0 24 24">
                        <path d="M17,3H7C5.89,3 5,3.89 5,5V21L12,17L19,21V5C19,3.89 18.1,3 17,3Z" />
                    </svg>
                    <span>收藏</span>
                </button>

                <button class="action-btn share-btn" @click="showShareModal = true">
                    <svg class="icon" viewBox="0 0 24 24">
                        <path
                            d="M18,16.08C17.69,16.08 17.42,16.19 17.2,16.38L12.45,19.7C12.32,19.79 12.2,19.84 12,19.84C11.8,19.84 11.68,19.79 11.55,19.7L6.8,16.38C6.58,16.19 6.31,16.08 6,16.08C5.69,16.08 5.42,16.19 5.2,16.38C4.79,16.65 4.79,17.23 5.2,17.5L10.55,21.08C11.19,21.5 11.82,21.5 12.45,21.08L17.8,17.5C18.21,17.23 18.21,16.65 17.8,16.38C17.58,16.19 17.31,16.08 17,16.08M18,9.92C17.69,9.92 17.42,9.81 17.2,9.62L12.45,6.3C11.81,5.89 11.18,5.89 10.55,6.3L5.8,9.62C5.58,9.81 5.31,9.92 5,9.92C4.69,9.92 4.42,9.81 4.2,9.62C3.79,9.35 3.79,8.77 4.2,8.5L9.55,5C10.19,4.5 10.82,4.5 11.45,5L16.8,8.5C17.21,8.77 17.21,9.35 16.8,9.62C16.58,9.81 16.31,9.92 16,9.92M18,4C19.1,4 20,4.9 20,6V18C20,19.1 19.1,20 18,20H6C4.9,20 4,19.1 4,18V6C4,4.9 4.9,4 6,4H18Z" />
                    </svg>
                    <span>分享</span>
                </button>
            </div>
        </div>

        <!-- 分享模态框 -->
        <div v-if="showShareModal" class="share-modal-overlay" @click="showShareModal = false">
            <div class="share-modal" @click.stop>
                <div class="share-header">
                    <h3>分享文章</h3>
                    <button class="close-btn" @click="showShareModal = false">
                        <svg class="icon" viewBox="0 0 24 24">
                            <path
                                d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" />
                        </svg>
                    </button>
                </div>

                <div class="share-content">
                    <div class="share-url">
                        <input type="text" :value="currentUrl" readonly ref="shareInput" />
                        <button class="copy-btn" @click="copyToClipboard(currentUrl)">复制链接</button>
                    </div>

                    <div class="share-platforms">
                        <button v-for="platform in sharePlatforms" :key="platform.name" class="platform-btn"
                            @click="shareToPlatform(platform)">
                            <svg class="icon" viewBox="0 0 24 24">
                                <path :d="platform.iconPath" />
                            </svg>
                            <span>{{ platform.name }}</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { formatDate, formatNumber, calculateReadingTime, copyToClipboard } from '../../utils/common';
import { mockData } from '../../api/mockData';
import type { Article } from '@/types';
// api 导入已移除，暂时不需要使用

// Props
const props = defineProps<{
    article: Article;
}>();

// 响应式数据 - 现在直接使用props.article
const prevArticle = ref<any>(null);
const nextArticle = ref<any>(null);
const likeCount = ref(0);
const isLiked = ref(false);
const showShareModal = ref(false);
const shareInput = ref<HTMLInputElement>();

// 分享平台
const sharePlatforms = [
    {
        name: '微信',
        iconPath: 'M12,2C6.47,2 2,6.5 2,12c0,1.85 0.63,3.55 1.69,4.9L12,22l8.31-5.1C21.37,15.55 22,13.85 22,12C22,6.5 17.53,2 12,2M14,17l-5-3l5-3V17Z',
        shareUrl: 'https://servicewechat.com/share'
    },
    {
        name: '微博',
        iconPath: 'M9.2,8.7C8.9,8.7 8.7,8.5 8.7,8.2C8.7,7.9 8.9,7.7 9.2,7.7C11.6,7.7 13.7,9.7 13.7,12.1C13.7,14.5 11.6,16.5 9.2,16.5C8.9,16.5 8.7,16.3 8.7,16C8.7,15.7 8.9,15.5 9.2,15.5C10.8,15.5 12.1,14.3 12.1,12.6C12.1,10.9 10.8,9.7 9.2,9.7C8.9,9.7 8.7,9.5 8.7,9.2C8.7,8.9 8.9,8.7 9.2,8.7M14.8,8.7C14.5,8.7 14.3,8.5 14.3,8.2C14.3,7.9 14.5,7.7 14.8,7.7C15.6,7.7 16.2,8.3 16.2,9.1C16.2,9.9 15.6,10.5 14.8,10.5C14.5,10.5 14.3,10.3 14.3,10C14.3,9.7 14.5,9.5 14.8,9.5C15.1,9.5 15.3,9.7 15.3,10C15.3,10.3 15.1,10.5 14.8,10.5C13.9,10.5 13.3,9.9 13.3,9.1C13.3,8.3 13.9,7.7 14.8,7.7M14.8,15.5C14.5,15.5 14.3,15.3 14.3,15C14.3,14.7 14.5,14.5 14.8,14.5C15.6,14.5 16.2,15.1 16.2,15.9C16.2,16.7 15.6,17.3 14.8,17.3C14.5,17.3 14.3,17.1 14.3,16.8C14.3,16.5 14.5,16.3 14.8,16.3C15.1,16.3 15.3,16.5 15.3,16.8C15.3,17.1 15.1,17.3 14.8,17.3C13.9,17.3 13.3,16.7 13.3,15.9C13.3,15.1 13.9,14.5 14.8,14.5M16,12c0,0.5-0.4,1-1,1s-1-0.5-1-1s0.4-1 1-1S16,11.5 16,12M19,1H5C3.9,1 3,1.9 3,3v18c0,1.1 0.9,2 2,2h14c1.1,0 2-0.9 2-2V3C21,1.9 20.1,1 19,1z',
        shareUrl: 'https://service.weibo.com/share'
    },
    {
        name: 'QQ',
        iconPath: 'M16,9H8V7h8V9M15,20H9V18h6V20M16,15H8V13h8V15M19,3H5C3.89,3 3,3.89 3,5v14A2,2 0 0,0 5,21h14a2,2 0 0,0 2-2V5C21,3.89 20.1,3 19,3Z',
        shareUrl: 'https://connect.qq.com/share'
    }
];

// 计算当前URL
const currentUrl = computed(() => {
    return `${window.location.origin}${window.location.pathname}`;
});

// 初始化数据
const initData = () => {
    try {
        // 使用模拟数据获取上一篇和下一篇文章
        const articles = mockData.articles;
        const index = articles.findIndex(a => a.id === props.article.id);

        if (index !== -1) {
            prevArticle.value = index > 0 ? articles[index - 1] : null;
            nextArticle.value = index < articles.length - 1 ? articles[index + 1] : null;
            likeCount.value = props.article.likeCount;
        }
    } catch (error) {
        console.error('初始化文章数据失败:', error);
    }
};

// 处理点赞
const handleLike = async () => {
    if (isLiked.value) return;

    try {
        // 实际项目中应该调用API
        // await api.article.like(props.article.id);

        // 模拟点赞效果
        isLiked.value = true;
        likeCount.value++;
    } catch (error) {
        console.error('点赞失败:', error);
    }
};

// 处理收藏
const handleFavorite = async () => {
    try {
        // 实际项目中应该调用API
        // await api.article.favorite(props.article.id);

        // 模拟收藏效果
        alert('收藏成功！');
    } catch (error) {
        console.error('收藏失败:', error);
    }
};

// 分享到平台
const shareToPlatform = (platform: any) => {
    const shareText = encodeURIComponent(`${props.article.title} - 二次元博客`);
    const shareUrl = encodeURIComponent(currentUrl.value);
    const url = `${platform.shareUrl}?title=${shareText}&url=${shareUrl}`;
    window.open(url, '_blank');
};

// 生命周期
onMounted(() => {
    initData();
});
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';

.article-detail {

    // 文章头部
    .article-header {
        margin-bottom: var(--spacing-xl);

        .article-cover {
            width: 100%;
            height: 400px;
            overflow: hidden;
            border-radius: var(--border-radius-large);
            margin-bottom: var(--spacing-xl);

            .cover-image {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
        }

        .article-title {
            font-size: var(--font-size-3xl);
            font-weight: bold;
            line-height: 1.4;
            margin-bottom: var(--spacing-lg);
            font-family: var(--font-family-title);
            color: var(--text-primary);
        }

        .article-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: var(--spacing-md) 0;
            border-bottom: var(--border-width) var(--border-style) var(--border-color);

            .meta-left {
                .author-info {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-sm);

                    .author-avatar {
                        width: 48px;
                        height: 48px;
                        border-radius: 50%;
                        object-fit: cover;
                        border: 2px solid var(--primary-color);
                    }

                    .author-name {
                        font-weight: 600;
                        color: var(--text-primary);
                        margin-right: var(--spacing-sm);
                    }

                    .publish-time {
                        color: var(--text-secondary);
                        font-size: var(--font-size-sm);
                    }
                }
            }

            .meta-right {
                .read-time {
                    color: var(--text-secondary);
                    font-size: var(--font-size-sm);
                }
            }
        }
    }

    // 文章主体
    .article-body {
        margin-bottom: var(--spacing-xl);
        padding: var(--spacing-xl);

        .content-area {
            line-height: 1.8;
            color: var(--text-primary);
            margin-bottom: var(--spacing-xl);

            // 内容样式
            h1,
            h2,
            h3,
            h4,
            h5,
            h6 {
                margin: var(--spacing-lg) 0 var(--spacing-md);
                color: var(--text-primary);
                font-weight: 600;
            }

            h2 {
                padding-bottom: var(--spacing-sm);
                border-bottom: 2px solid var(--primary-color);
            }

            p {
                margin-bottom: var(--spacing-md);
            }

            img {
                max-width: 100%;
                height: auto;
                border-radius: var(--border-radius-medium);
                margin: var(--spacing-md) 0;
            }

            a {
                color: var(--primary-color);
                text-decoration: underline;

                &:hover {
                    color: var(--primary-color-dark);
                }
            }

            blockquote {
                border-left: 4px solid var(--primary-color);
                padding-left: var(--spacing-md);
                margin: var(--spacing-md) 0;
                color: var(--text-secondary);
            }

            pre,
            code {
                background-color: var(--bg-secondary);
                border-radius: var(--border-radius-small);
                font-family: 'Consolas', 'Monaco', monospace;
            }

            code {
                padding: var(--spacing-xs) var(--spacing-sm);
                font-size: 0.9em;
            }

            pre {
                padding: var(--spacing-md);
                overflow-x: auto;
                margin: var(--spacing-md) 0;

                code {
                    padding: 0;
                    background: none;
                }
            }

            ul,
            ol {
                padding-left: var(--spacing-xl);
                margin: var(--spacing-md) 0;
            }

            li {
                margin-bottom: var(--spacing-xs);
            }
        }

        // 文章标签
        .article-tags {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: var(--spacing-sm);
            margin-bottom: var(--spacing-lg);
            padding-top: var(--spacing-lg);
            border-top: var(--border-width) var(--border-style) var(--border-color);

            .tags-label {
                color: var(--text-secondary);
                font-size: var(--font-size-sm);
                font-weight: 500;
            }

            .article-tag {
                padding: var(--spacing-xs) var(--spacing-sm);
                border-radius: var(--border-radius-medium);
                border: 1px solid var(--border-color);
                color: var(--text-secondary);
                font-size: var(--font-size-sm);
                transition: all var(--transition-fast);

                &:hover {
                    border-color: var(--primary-color);
                    color: var(--primary-color);
                    background-color: rgba(255, 156, 187, 0.1);
                }
            }
        }

        // 文章分类
        .article-categories {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: var(--spacing-sm);
            margin-bottom: var(--spacing-lg);

            .categories-label {
                color: var(--text-secondary);
                font-size: var(--font-size-sm);
                font-weight: 500;
            }

            .article-category {
                padding: var(--spacing-xs) var(--spacing-sm);
                background-color: var(--primary-color);
                color: white;
                border-radius: var(--border-radius-medium);
                font-size: var(--font-size-sm);
                font-weight: 500;
                transition: background-color var(--transition-fast);

                &:hover {
                    background-color: var(--primary-color-dark);
                }
            }
        }

        // 文章导航
        .article-nav {
            display: flex;
            justify-content: space-between;
            padding-top: var(--spacing-lg);
            border-top: var(--border-width) var(--border-style) var(--border-color);

            .nav-prev,
            .nav-next {
                flex: 1;

                .nav-label {
                    display: block;
                    color: var(--text-secondary);
                    font-size: var(--font-size-sm);
                    margin-bottom: var(--spacing-xs);
                }

                .nav-link {
                    color: var(--text-primary);
                    font-size: var(--font-size-sm);
                    line-height: 1.4;
                    transition: color var(--transition-fast);

                    &:hover {
                        color: var(--primary-color);
                    }
                }
            }

            .nav-prev {
                text-align: left;
            }

            .nav-next {
                text-align: right;
            }
        }
    }

    // 文章操作
    .article-actions {
        padding: var(--spacing-lg);
        display: flex;
        justify-content: center;

        .action-buttons {
            display: flex;
            gap: var(--spacing-lg);
        }

        .action-btn {
            display: flex;
            align-items: center;
            gap: var(--spacing-xs);
            padding: var(--spacing-sm) var(--spacing-lg);
            border: 1px solid var(--border-color);
            background-color: transparent;
            color: var(--text-secondary);
            border-radius: var(--border-radius-full);
            cursor: pointer;
            transition: all var(--transition-fast);

            &:hover {
                border-color: var(--primary-color);
                color: var(--primary-color);
            }

            &.liked {
                background-color: var(--primary-color);
                border-color: var(--primary-color);
                color: white;
            }

            .icon {
                width: 20px;
                height: 20px;
                fill: currentColor;
            }
        }
    }

    // 分享模态框
    .share-modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn var(--transition-medium);
    }

    .share-modal {
        background-color: var(--bg-primary);
        border-radius: var(--border-radius-large);
        width: 90%;
        max-width: 500px;
        max-height: 80vh;
        overflow: hidden;
        animation: slideIn var(--transition-medium);

        .share-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: var(--spacing-lg);
            border-bottom: var(--border-width) var(--border-style) var(--border-color);

            h3 {
                margin: 0;
                color: var(--text-primary);
            }

            .close-btn {
                background: none;
                border: none;
                color: var(--text-secondary);
                cursor: pointer;
                padding: var(--spacing-xs);

                .icon {
                    width: 24px;
                    height: 24px;
                    fill: currentColor;
                }
            }
        }

        .share-content {
            padding: var(--spacing-lg);

            .share-url {
                display: flex;
                margin-bottom: var(--spacing-lg);

                input {
                    flex: 1;
                    padding: var(--spacing-sm);
                    border: 1px solid var(--border-color);
                    border-radius: var(--border-radius-medium) 0 0 var(--border-radius-medium);
                    background-color: var(--bg-secondary);
                    color: var(--text-primary);
                    outline: none;

                    &:focus {
                        border-color: var(--primary-color);
                    }
                }

                .copy-btn {
                    padding: var(--spacing-sm) var(--spacing-md);
                    background-color: var(--primary-color);
                    color: white;
                    border: none;
                    border-radius: 0 var(--border-radius-medium) var(--border-radius-medium) 0;
                    cursor: pointer;
                    transition: background-color var(--transition-fast);

                    &:hover {
                        background-color: var(--primary-color-dark);
                    }
                }
            }

            .share-platforms {
                display: flex;
                gap: var(--spacing-md);
                justify-content: center;

                .platform-btn {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: var(--spacing-xs);
                    padding: var(--spacing-md);
                    border: 1px solid var(--border-color);
                    border-radius: var(--border-radius-medium);
                    background-color: transparent;
                    cursor: pointer;
                    transition: all var(--transition-fast);

                    &:hover {
                        border-color: var(--primary-color);
                        color: var(--primary-color);
                        transform: translateY(-3px);
                    }

                    .icon {
                        width: 24px;
                        height: 24px;
                        fill: currentColor;
                    }
                }
            }
        }
    }
}

// 动画
@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes slideIn {
    from {
        transform: translateY(-20px);
        opacity: 0;
    }

    to {
        transform: translateY(0);
        opacity: 1;
    }
}

// 响应式设计
@media (max-width: 768px) {
    .article-detail {
        .article-header {
            .article-cover {
                height: 200px;
            }

            .article-title {
                font-size: var(--font-size-2xl);
            }

            .article-meta {
                flex-direction: column;
                align-items: flex-start;
                gap: var(--spacing-md);
            }
        }

        .article-body {
            padding: var(--spacing-md);

            .article-nav {
                flex-direction: column;
                gap: var(--spacing-md);

                .nav-prev,
                .nav-next {
                    text-align: left;
                }
            }
        }

        .article-actions {
            padding: var(--spacing-md);

            .action-buttons {
                width: 100%;
                justify-content: space-around;
            }
        }
    }
}
</style>