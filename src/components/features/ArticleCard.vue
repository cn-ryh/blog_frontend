<template>
  <div class="article-card card">
    <!-- 文章封面 -->
    <div v-if="article.coverImage" class="article-cover">
      <router-link :to="`/article/${article.id}`" class="cover-link">
        <img :src="article.coverImage" :alt="article.title" class="cover-image" />
      </router-link>
    </div>
    
    <!-- 文章内容 -->
    <div class="article-content">
      <!-- 文章分类 -->
      <div class="article-meta">
        <router-link 
          v-if="article.category" 
          :to="`/category/${article.category.id}`" 
          class="article-category"
        >
          {{ article.category.name }}
        </router-link>
        <span class="article-date">{{ formatDate(article.createdAt) }}</span>
      </div>
      
      <!-- 文章标题 -->
      <h2 class="article-title">
        <router-link :to="`/article/${article.id}`" class="title-link">
          {{ article.title }}
        </router-link>
      </h2>
      
      <!-- 文章摘要 -->
      <p class="article-excerpt">{{ article.summary }}</p>
      
      <!-- 文章标签 -->
      <div class="article-tags" v-if="article.tags && article.tags.length > 0">
        <router-link 
          v-for="tag in article.tags" 
          :key="tag.id"
          :to="`/tag/${tag.id}`" 
          class="article-tag"
        >
          # {{ tag.name }}
        </router-link>
      </div>
      
      <!-- 文章信息 -->
      <div class="article-info">
        <div class="article-author">
          <img 
            :src="article.author.avatar" 
            :alt="article.author.name" 
            class="author-avatar"
          />
          <span class="author-name">{{ article.author.name }}</span>
        </div>
        
        <div class="article-stats">
          <span class="stat-item">
            <svg class="icon" viewBox="0 0 24 24">
              <path d="M12,4.5C7,4.5,2.73,7.61,1,12C2.73,16.39,7,19.5,12,19.5C17,19.5,21.27,16.39,23,12C21.27,7.61,17,4.5,12,4.5M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z"/>
            </svg>
            {{ formatNumber(article.viewCount) }}
          </span>
          <span class="stat-item">
            <svg class="icon" viewBox="0 0 24 24">
              <path d="M9,22A1,1 0 0,1 8,21V18H4A2,2 0 0,1 2,16V4C2,2.89 2.9,2 4,2H20A2,2 0 0,1 22,4V16A2,2 0 0,1 20,18H13.9L10.2,21.71C10,21.9 9.75,22 9.5,22V22H9Z"/>
            </svg>
            {{ formatNumber(article.commentCount) }}
          </span>
          <span class="stat-item">
            <svg class="icon" viewBox="0 0 24 24">
              <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"/>
            </svg>
            {{ formatNumber(article.likeCount) }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatDate, formatNumber } from '../../utils/common';

// 导入类型定义
import type { Article } from '../../types/article';

// Props
defineProps<{
  article: Article
}>();
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';

.article-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: all var(--transition-medium);
  position: relative;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-heavy);
  }
  
  // 封面图片
  .article-cover {
    width: 100%;
    height: 200px;
    overflow: hidden;
    
    .cover-link {
      display: block;
      width: 100%;
      height: 100%;
      
      .cover-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform var(--transition-medium);
      }
      
      &:hover .cover-image {
        transform: scale(1.05);
      }
    }
  }
  
  // 内容区域
  .article-content {
    padding: var(--spacing-lg);
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  
  // 元信息
  .article-meta {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    margin-bottom: var(--spacing-md);
    
    .article-category {
      padding: var(--spacing-xs) var(--spacing-sm);
      background-color: var(--primary-color);
      color: white;
      border-radius: var(--border-radius-medium);
      font-size: var(--font-size-xs);
      font-weight: 500;
      transition: background-color var(--transition-fast);
      
      &:hover {
        background-color: var(--primary-color-dark);
      }
    }
    
    .article-date {
      color: var(--text-secondary);
      font-size: var(--font-size-sm);
    }
  }
  
  // 标题
  .article-title {
    font-size: var(--font-size-xl);
    font-weight: bold;
    line-height: 1.4;
    margin-bottom: var(--spacing-md);
    font-family: var(--font-family-title);
    
    .title-link {
      color: var(--text-primary);
      transition: color var(--transition-fast);
      text-decoration: none;
      
      &:hover {
        color: var(--primary-color);
      }
    }
  }
  
  // 摘要
  .article-excerpt {
    color: var(--text-secondary);
    line-height: 1.6;
    margin-bottom: var(--spacing-md);
    flex: 1;
  }
  
  // 标签
  .article-tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-xs);
    margin-bottom: var(--spacing-md);
    
    .article-tag {
      padding: var(--spacing-xs) var(--spacing-sm);
      border-radius: var(--border-radius-medium);
      border: 1px solid var(--border-color);
      color: var(--text-secondary);
      font-size: var(--font-size-xs);
      transition: all var(--transition-fast);
      
      &:hover {
        border-color: var(--primary-color);
        color: var(--primary-color);
        background-color: rgba(255, 156, 187, 0.1);
      }
    }
  }
  
  // 文章信息
  .article-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: var(--spacing-md);
    border-top: var(--border-width) var(--border-style) var(--border-color);
  }
  
  // 作者信息
  .article-author {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    
    .author-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      object-fit: cover;
    }
    
    .author-name {
      font-size: var(--font-size-sm);
      color: var(--text-primary);
      font-weight: 500;
    }
  }
  
  // 统计信息
  .article-stats {
    display: flex;
    align-items: center;
    gap: var(--spacing-md);
    
    .stat-item {
      display: flex;
      align-items: center;
      gap: var(--spacing-xs);
      color: var(--text-secondary);
      font-size: var(--font-size-sm);
      
      .icon {
        width: 16px;
        height: 16px;
        fill: var(--text-secondary);
      }
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .article-card {
    
    .article-cover {
      height: 160px;
    }
    
    .article-content {
      padding: var(--spacing-md);
    }
    
    .article-title {
      font-size: var(--font-size-lg);
    }
    
    .article-info {
      flex-direction: column;
      align-items: flex-start;
      gap: var(--spacing-sm);
    }
  }
}
</style>