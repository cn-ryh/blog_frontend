<template>
  <div class="tag-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1 class="page-title">标签</h1>
      <p class="page-description">通过标签发现感兴趣的内容</p>
    </div>
    
    <div class="tag-container">
      <!-- 标签云 -->
      <div class="tag-cloud" v-if="tags && tags.length > 0">
        <div 
          v-for="tag in tags" 
          :key="tag.id"
          class="tag-item"
          :class="{ active: currentTagId === tag.id }"
          @click="selectTag(tag.id)"
          :style="{ fontSize: getTagFontSize(tag.articleCount) }"
        >
          {{ tag.name || '' }}
          <span class="tag-count">{{ tag.articleCount || 0 }}</span>
        </div>
      </div>
      <!-- 加载中状态 -->
      <div v-else-if="loading" class="loading-state">
        <div class="loading-spinner"></div>
        <p>加载标签中...</p>
      </div>
      <!-- 空状态 -->
      <div v-else class="empty-state">
        <p>暂无标签数据</p>
      </div>
      
      <!-- 当前标签下的文章 -->
      <div v-if="currentTagId" class="tag-articles">
        <div v-if="loading" class="loading-state">
          <div class="loading-spinner"></div>
          <p>加载中...</p>
        </div>
        
        <div v-else-if="tagArticles.length === 0" class="empty-state">
          <p>该标签下暂无文章</p>
        </div>
        
        <div v-else class="articles-grid">
          <UnifiedArticleCard
        v-for="article in tagArticles"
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
        <div v-if="tagArticles.length > 0 && totalPages > 1" class="pagination">
          <button 
            class="pagination-btn" 
            :disabled="currentPage === 1"
            @click="changePage(currentPage - 1)"
          >
            <svg class="icon" viewBox="0 0 24 24">
              <path d="M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z"/>
            </svg>
            上一页
          </button>
          
          <div class="pagination-numbers">
            <button 
              v-for="page in visiblePages" 
              :key="page"
              class="pagination-number"
              :class="{ active: page === currentPage }"
              @click="changePage(page)"
            >
              {{ page }}
            </button>
          </div>
          
          <button 
            class="pagination-btn" 
            :disabled="currentPage === totalPages"
            @click="changePage(currentPage + 1)"
          >
            下一页
            <svg class="icon" viewBox="0 0 24 24">
              <path d="M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"/>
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
import { articleService, tagService } from '../api';
import type { Tag, Article } from '../types/article';

const route = useRoute();
const router = useRouter();

// 响应式数据
const tags = ref<Tag[]>([]);
const tagArticles = ref<Article[]>([]);
const currentTagId = ref<number>(0);
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);
const loading = ref(false);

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

// 根据文章数量计算标签字体大小
  const getTagFontSize = (articleCount: number | undefined) => {
    // 默认值处理
    if (articleCount === undefined) return '14px';
    
    // 根据文章数量确定字体大小范围，文章越多字体越大
    const minSize = 14;
    const maxSize = 22;
    
    try {
      // 添加tags.value的空值检查
      if (!tags.value || tags.value.length === 0) {
        return `${(minSize + maxSize) / 2}px`;
      }
      
      const validCounts = tags.value
        .filter((tag: Tag) => tag.articleCount !== undefined)
        .map((tag: Tag) => tag.articleCount as number);
        
      // 安全获取最小和最大值
      const minCount = validCounts.length > 0 ? Math.min(...validCounts) : 0;
      const maxCount = validCounts.length > 0 ? Math.max(...validCounts) : 1;
      
      if (maxCount === minCount) {
        return `${(minSize + maxSize) / 2}px`;
      }
      const size = minSize + ((articleCount - minCount) / (maxCount - minCount)) * (maxSize - minSize);
      return `${Math.round(size)}px`;
    } catch (error) {
      console.error('计算标签字体大小时出错:', error);
      return '16px'; // 默认值
    }
  };

// 获取标签列表
const fetchTags = async () => {
  loading.value = true;
  try {
    // 使用API获取标签列表
    const tagList = await tagService.getTags();
    tags.value = tagList;
    
    // 从路由参数获取标签ID
    const tagIdParam = route.params.id;
    if (tagIdParam) {
      const id = typeof tagIdParam === 'string' ? parseInt(tagIdParam, 10) : 0;
      if (!isNaN(id)) {
        currentTagId.value = id;
        fetchTagArticles(id);
      }
    } else if (tags.value && tags.value.length > 0) {
      // 默认选择第一个标签
      currentTagId.value = tags.value[0]?.id || 0;
      if (tags.value[0]?.id) {
        fetchTagArticles(tags.value[0].id);
      }
    }
  } catch (error) {
    console.error('获取标签列表失败:', error);
    alert('获取标签列表失败，请稍后重试');
    loading.value = false;
  }
};

// 获取标签下的文章
const fetchTagArticles = async (tagId: number, pageNum = 1) => {
  loading.value = true;
  
  try {
    // 使用API获取标签下的文章
    const res = await articleService.getArticles({ tagId, page: pageNum, pageSize: pageSize.value });
    
    tagArticles.value = res.content || [];
    total.value = res.totalElements || 0;
    currentPage.value = pageNum;
    
    // 更新路由参数
    router.replace({
      name: route.name as string,
      params: { id: tagId.toString() },
      query: { page: pageNum.toString() }
    });
  } catch (error) {
    console.error('获取标签文章失败:', error);
    alert('获取标签文章失败，请稍后重试');
  } finally {
    loading.value = false;
  }
};

// 选择标签
const selectTag = (tagId: number) => {
  if (currentTagId.value !== tagId) {
    currentTagId.value = tagId;
    fetchTagArticles(tagId);
  }
};

// 切换页面
const changePage = (pageNum: number) => {
    if (pageNum >= 1 && pageNum <= totalPages.value && currentTagId.value) {
      fetchTagArticles(currentTagId.value, pageNum);
    }
  };

// 监听路由变化
watch(() => route.params.id, (newId: string | string[] | undefined) => {
  if (newId) {
    const id = typeof newId === 'string' ? parseInt(newId, 10) : 0;
    if (!isNaN(id)) {
      currentTagId.value = id;
      // 从路由获取页码参数
      const pageParam = route.query.page;
      const pageNum = pageParam && typeof pageParam === 'string' ? parseInt(pageParam, 10) : 1;
      fetchTagArticles(id, pageNum);
    }
  }
});

// 生命周期
onMounted(() => {
  fetchTags();
});
</script>

<style lang="scss" scoped>
@use '../assets/styles/theme.scss';

.tag-page {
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
  
  // 标签容器
  .tag-container {
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 0 var(--spacing-lg);
  }
  
  // 标签云
  .tag-cloud {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-md);
    margin-bottom: var(--spacing-xl);
    padding: var(--spacing-xl);
    background-color: var(--card-background);
    border-radius: var(--border-radius-large);
    box-shadow: var(--shadow-light);
    
    .tag-item {
      display: inline-flex;
      align-items: center;
      gap: var(--spacing-xs);
      padding: var(--spacing-sm) var(--spacing-md);
      background-color: var(--background-color-light);
      border: 1px solid var(--border-color);
      border-radius: var(--border-radius-full);
      color: var(--text-primary);
      cursor: pointer;
      transition: all var(--transition-medium);
      
      &:hover {
        background-color: var(--primary-color-light);
        border-color: var(--primary-color);
        color: var(--primary-color);
        transform: translateY(-2px);
      }
      
      &.active {
        background-color: var(--primary-color);
        border-color: var(--primary-color);
        color: white;
        transform: translateY(-2px);
      }
      
      .tag-count {
        font-size: calc(0.8 * var(--font-size-sm));
        opacity: 0.8;
      }
    }
  }
  
  // 标签文章
  .tag-articles {
    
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
  .tag-page {
    .tag-container {
      padding: 0 var(--spacing-sm);
    }
    
    .tag-cloud {
      padding: var(--spacing-lg);
      
      .tag-item {
        font-size: var(--font-size-sm) !important;
      }
    }
    
    .tag-articles {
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