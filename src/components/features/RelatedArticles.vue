<template>
  <div class="related-articles card">
    <h3 class="section-title">相关推荐</h3>
    
    <div v-if="loading" class="loading">
      <div class="loading-spinner"></div>
      <p>加载中...</p>
    </div>
    
    <div v-else-if="relatedArticles.length === 0" class="empty">
      <p>暂无相关文章推荐</p>
    </div>
    
    <div v-else class="related-articles-list">
      <router-link 
        v-for="article in relatedArticles" 
        :key="article.id"
        :to="`/article/${article.id}`"
        class="related-article-item"
      >
        <div class="article-preview">
          <h4 class="article-title">{{ article.title }}</h4>
          <p class="article-excerpt">{{ truncateText(article.summary, 80) }}</p>
          <div class="article-meta">
            <span class="publish-time">{{ formatDate(article.createdAt) }}</span>
            <span class="read-count">{{ formatNumber(article.viewCount) }} 阅读</span>
          </div>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { formatDate, formatNumber } from '../../utils/common';
import type { Article, Category } from '../../types/article';

// Props
const props = defineProps<{
  currentArticleId: number;
  categories: Category[];
}>();

// 响应式数据
const relatedArticles = ref<Article[]>([]);
const loading = ref(true);

// 工具函数：截断文本
const truncateText = (text: string, maxLength: number): string => {
  if (!text) return '';
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};

// 获取相关文章
const fetchRelatedArticles = async () => {
  loading.value = true;
  
  try {
    // 获取相关文章的逻辑
    // 1. 如果有分类，根据分类获取相关文章
    if (props.categories && props.categories.length > 0) {
      const categoryIds = props.categories.map(cat => cat.id);
      // 这里可以根据实际API进行调整
      // 暂时使用模拟方法：获取最新文章，然后过滤掉当前文章和不相关分类的文章
      // 使用axios代替不存在的API方法
      const res = await axios.get('/api/articles', {
        params: {
          page: 1,
          pageSize: 5
        }
      });
      relatedArticles.value = (res.data.articles || []).filter((article: Article) => 
        article.id !== props.currentArticleId &&
        article.category && categoryIds.includes(article.category.id)
      ).slice(0, 3); // 最多显示3篇相关文章
    } else {
      // 如果没有分类，获取最新文章（排除当前文章）
      // 使用axios代替不存在的API方法
      const res = await axios.get('/api/articles', {
        params: {
          page: 1,
          pageSize: 5,
          categoryId: props.categories?.[0]?.id || null
        }
      });
      relatedArticles.value = (res.data.articles || [])
          .filter((article: Article) => article.id !== props.currentArticleId)
        .slice(0, 3);
    }
  } catch (error) {
    console.error('获取相关文章失败:', error);
  } finally {
    loading.value = false;
  }
};

// 生命周期
onMounted(() => {
  fetchRelatedArticles();
});
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';

.related-articles {
  margin-top: var(--spacing-xl);
  padding: var(--spacing-xl);
  
  .section-title {
    font-size: var(--font-size-xl);
    font-weight: 600;
    margin-bottom: var(--spacing-lg);
    color: var(--text-primary);
    position: relative;
    padding-bottom: var(--spacing-sm);
    
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 60px;
      height: 3px;
      background-color: var(--primary-color);
      border-radius: var(--border-radius-small);
    }
  }
  
  .loading,
  .empty {
    text-align: center;
    padding: var(--spacing-xl) 0;
    color: var(--text-secondary);
    
    .loading-spinner {
      width: 30px;
      height: 30px;
      border: 2px solid var(--border-color);
      border-top-color: var(--primary-color);
      border-radius: 50%;
      margin: 0 auto var(--spacing-md);
      animation: spin 1s linear infinite;
    }
  }
  
  .related-articles-list {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-lg);
  }
  
  .related-article-item {
    display: block;
    padding: var(--spacing-md);
    border-radius: var(--border-radius-medium);
    transition: all var(--transition-medium);
    border: var(--border-width) var(--border-style) transparent;
    
    &:hover {
      background-color: var(--bg-hover);
      border-color: var(--primary-color);
      transform: translateY(-2px);
    }
    
    .article-preview {
      .article-title {
        font-size: var(--font-size-md);
        font-weight: 600;
        color: var(--text-primary);
        margin-bottom: var(--spacing-sm);
        line-height: 1.4;
      }
      
      .article-excerpt {
        font-size: var(--font-size-sm);
        color: var(--text-secondary);
        line-height: 1.6;
        margin-bottom: var(--spacing-sm);
      }
      
      .article-meta {
        display: flex;
        gap: var(--spacing-md);
        font-size: var(--font-size-xs);
        color: var(--text-tertiary);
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
</style>