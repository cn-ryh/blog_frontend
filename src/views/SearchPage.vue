<template>
  <div class="search-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1 class="page-title">搜索结果</h1>
      <p class="page-description" v-if="searchQuery">"{{ searchQuery }}" 的搜索结果</p>
    </div>
    
    <!-- 搜索框 -->
    <div class="search-container">
      <div class="search-box">
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="搜索文章、标签或分类..."
          @keyup.enter="performSearch"
          ref="searchInput"
        />
        <button class="search-btn" @click="performSearch">
          <svg class="icon" viewBox="0 0 24 24">
            <path d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z"/>
          </svg>
        </button>
      </div>
    </div>
    
    <div class="results-container">
      <!-- 搜索结果 -->
      <div v-if="searching" class="loading-state">
        <div class="loading-spinner"></div>
        <p>搜索中...</p>
      </div>
      
      <div v-else-if="searchQuery && results.length > 0" class="search-results">
        <div class="results-header">
          <p>找到 {{ results.length }} 个相关结果</p>
          <div class="filter-options">
            <label for="result-type" class="filter-label">结果类型：</label>
            <select id="result-type" v-model="resultType" @change="performSearch" class="filter-select">
              <option value="all">全部</option>
              <option value="article">文章</option>
              <option value="category">分类</option>
              <option value="tag">标签</option>
            </select>
          </div>
        </div>
        
        <div class="results-list">
          <div 
            v-for="result in results" 
            :key="result.id"
            class="result-item card"
            @click="navigateToResult(result)"
          >
            <div class="result-type">{{ getResultTypeLabel(result) }}</div>
            <h3 class="result-title">{{ highlightKeyword(result.title) }}</h3>
            <p v-if="result.content" class="result-content">{{ highlightKeyword(getExcerpt(result.content)) }}</p>
            <div class="result-meta">
              <span v-if="result.createTime">{{ formatDate(result.createTime) }}</span>
              <span v-if="result.type === 'article' && result.viewCount" class="view-count">
                <svg class="icon" viewBox="0 0 24 24">
                  <path d="M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z"/>
                </svg>
                {{ result.viewCount }} 次浏览
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else-if="searchQuery && results.length === 0" class="no-results">
        <div class="no-results-icon">
          <svg viewBox="0 0 24 24">
            <path d="M19,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M19,19H5V5H19V19M17,13H15V11H13V9H11V11H9V13H11V15H13V17H15V15H17V13Z"/>
          </svg>
        </div>
        <h3>未找到相关内容</h3>
        <p>尝试使用其他关键词进行搜索，或检查拼写是否正确</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { formatDate } from '../utils/common';
import { articleService, categoryService, tagService } from '../api';
import type { Article, Category, Tag } from '../types/article';

const router = useRouter();
const route = useRoute();
const searchInput = ref<HTMLInputElement>();

// 响应式数据
const searchQuery = ref('');
const searching = ref(false);
const results = ref<any[]>([]);
const resultType = ref<'all' | 'article' | 'category' | 'tag'>('all');
const error = ref('');

// 执行搜索
const performSearch = async () => {
  if (!searchQuery.value.trim()) return;
  
  searching.value = true;
  error.value = '';
  results.value = [];
  
  try {
    const searchResults: any[] = [];
    
    // 搜索文章
    if (resultType.value === 'all' || resultType.value === 'article') {
      const articleRes = await articleService.getArticles({ keyword: searchQuery.value, page: 1, pageSize: 20 });
      
      const articleResults = (articleRes.content || []).map((article: Article) => ({
        ...article,
        type: 'article' as const
      }));
      
      searchResults.push(...articleResults);
    }
    
    // 搜索分类
    if (resultType.value === 'all' || resultType.value === 'category') {
      const categories = await categoryService.getAllCategories();
      const categoryResults = categories
        .filter((category: Category) => 
          category.name.toLowerCase().includes(searchQuery.value.toLowerCase())
        )
        .map((category: Category) => ({
          ...category,
          type: 'category' as const
        }));
      
      searchResults.push(...categoryResults);
    }
    
    // 搜索标签
    if (resultType.value === 'all' || resultType.value === 'tag') {
      const tags = await tagService.getTags();
      const tagResults = tags
        .filter((tag: Tag) => 
          tag.name.toLowerCase().includes(searchQuery.value.toLowerCase())
        )
        .map((tag: Tag) => ({
          ...tag,
          type: 'tag' as const
        }));
      
      searchResults.push(...tagResults);
    }
    
    results.value = searchResults;
    
    // 更新路由参数
    router.replace({
      name: route.name as string,
      query: {
        q: searchQuery.value,
        type: resultType.value
      }
    });
  } catch (err) {
      console.error('搜索失败:', err);
      error.value = '搜索失败，请稍后重试';
  } finally {
    searching.value = false;
  }
};

// 导航到搜索结果
const navigateToResult = (result: any) => {
  switch (result.type) {
    case 'article':
      router.push(`/article/${result.id}`);
      break;
    case 'category':
      router.push(`/category/${result.id}`);
      break;
    case 'tag':
      router.push(`/tag/${result.id}`);
      break;
    default:
      break;
  }
};

// 获取结果类型标签
const getResultTypeLabel = (result: any) => {
  switch (result.type) {
    case 'article':
      return '文章';
    case 'category':
      return '分类';
    case 'tag':
      return '标签';
    default:
      return '其他';
  }
};

// 高亮关键词
const highlightKeyword = (text: string) => {
  if (!searchQuery.value) return text;
  
  const regex = new RegExp(`(${searchQuery.value})`, 'gi');
  const parts = text.split(regex);
  
  return parts.map(part => 
    regex.test(part) 
      ? `<mark>${part}</mark>` 
      : part
  ).join('');
};

// 获取内容摘要
const getExcerpt = (content: string) => {
  // 移除HTML标签
  const plainText = content.replace(/<[^>]+>/g, '');
  
  // 如果内容太短，直接返回
  if (plainText.length <= 150) return plainText;
  
  // 查找关键词位置
  const keyword = searchQuery.value.toLowerCase();
  const keywordIndex = plainText.toLowerCase().indexOf(keyword);
  
  // 如果找到关键词，以关键词为中心截取
  if (keywordIndex > -1) {
    const start = Math.max(0, keywordIndex - 75);
    const end = Math.min(plainText.length, keywordIndex + 75 + keyword.length);
    return (start > 0 ? '...' : '') + plainText.slice(start, end) + (end < plainText.length ? '...' : '');
  }
  
  // 如果没找到关键词，截取开头部分
  return plainText.slice(0, 150) + '...';
};

// 监听路由参数变化
watch(() => route.query, (query) => {
  if (query.q) {
    searchQuery.value = typeof query.q === 'string' ? query.q : '';
  }
  if (query.type) {
    resultType.value = (typeof query.type === 'string' && ['all', 'article', 'category', 'tag'].includes(query.type)) ? query.type as 'all' | 'article' | 'category' | 'tag' : 'all';
  }
  
  if (searchQuery.value) {
    performSearch();
  }
}, { immediate: true });

// 生命周期
onMounted(() => {
  // 自动聚焦搜索框
  if (searchInput.value) {
    setTimeout(() => searchInput.value?.focus(), 100);
  }
});
</script>

<style lang="scss" scoped>
@use '../assets/styles/theme.scss';

.search-page {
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
  
  // 搜索框容器
  .search-container {
    max-width: 600px;
    margin: 0 auto var(--spacing-xl);
    padding: 0 var(--spacing-lg);
    
    .search-box {
      display: flex;
      border-radius: var(--border-radius-full);
      overflow: hidden;
      box-shadow: var(--shadow-medium);
      
      input {
        flex: 1;
        padding: var(--spacing-md) var(--spacing-lg);
        font-size: var(--font-size-md);
        border: none;
        outline: none;
        background-color: var(--background-color);
        color: var(--text-primary);
      }
      
      .search-btn {
        padding: var(--spacing-md) var(--spacing-lg);
        background-color: var(--primary-color);
        color: white;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background-color var(--transition-fast);
        
        &:hover {
          background-color: var(--primary-color-dark);
        }
        
        .icon {
          width: 20px;
          height: 20px;
          fill: currentColor;
        }
      }
    }
  }
  
  // 结果容器
  .results-container {
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 0 var(--spacing-lg);
  }
  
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
  
  // 搜索结果
  .search-results {
    .results-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--spacing-lg);
      
      p {
        color: var(--text-secondary);
        font-size: var(--font-size-sm);
      }
      
      .filter-options {
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
        
        .filter-label {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
        }
        
        .filter-select {
          padding: var(--spacing-xs) var(--spacing-sm);
          background-color: var(--background-color);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-medium);
          color: var(--text-primary);
          font-size: var(--font-size-sm);
          cursor: pointer;
          
          &:focus {
            outline: none;
            border-color: var(--primary-color);
          }
        }
      }
    }
    
    .results-list {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-lg);
      
      .result-item {
        cursor: pointer;
        padding: var(--spacing-lg);
        background-color: var(--card-background);
        border-radius: var(--border-radius-medium);
        transition: all var(--transition-medium);
        
        &:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-medium);
        }
        
        .result-type {
          display: inline-block;
          padding: var(--spacing-xs) var(--spacing-sm);
          background-color: var(--primary-color-light);
          color: var(--primary-color);
          border-radius: var(--border-radius-full);
          font-size: var(--font-size-xs);
          font-weight: 600;
          margin-bottom: var(--spacing-sm);
        }
        
        .result-title {
          font-size: var(--font-size-lg);
          color: var(--text-primary);
          margin-bottom: var(--spacing-sm);
          font-weight: 600;
        }
        
        .result-content {
          color: var(--text-secondary);
          font-size: var(--font-size-md);
          line-height: 1.6;
          margin-bottom: var(--spacing-sm);
          
          // 高亮样式
          mark {
            background-color: var(--primary-color-light);
            color: var(--primary-color-dark);
            padding: 0 2px;
            border-radius: 2px;
          }
        }
        
        .result-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: var(--font-size-sm);
          color: var(--text-light);
          
          .view-count {
            display: flex;
            align-items: center;
            gap: var(--spacing-xs);
            
            .icon {
              width: 14px;
              height: 14px;
              fill: currentColor;
            }
          }
        }
      }
    }
  }
  
  // 无结果状态
  .no-results {
    text-align: center;
    padding: var(--spacing-3xl) 0;
    
    .no-results-icon {
      margin-bottom: var(--spacing-lg);
      
      svg {
        width: 64px;
        height: 64px;
        fill: var(--text-light);
      }
    }
    
    h3 {
      font-size: var(--font-size-xl);
      color: var(--text-primary);
      margin-bottom: var(--spacing-sm);
    }
    
    p {
      color: var(--text-secondary);
      font-size: var(--font-size-md);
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
  .search-page {
    .search-container {
      padding: 0 var(--spacing-sm);
    }
    
    .results-container {
      padding: 0 var(--spacing-sm);
    }
    
    .search-results {
      .results-header {
        flex-direction: column;
        align-items: flex-start;
        gap: var(--spacing-sm);
      }
    }
  }
}
</style>