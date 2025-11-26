<template>
  <div class="archive-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1 class="page-title">归档</h1>
      <p class="page-description">浏览历史文章</p>
    </div>
    
    <div class="archive-container">
      <!-- 时间轴 -->
      <div v-if="!loading && archiveData.length > 0" class="timeline">
        <div 
          v-for="item in archiveData" 
          :key="item.year"
          class="timeline-item"
        >
          <!-- 年份 -->
          <div class="timeline-year">
            <h2>{{ item.year }}</h2>
          </div>
          
          <!-- 月度分组 -->
          <div v-for="monthGroup in item.monthGroups" :key="monthGroup.month" class="month-group">
            <div class="month-header">
              <h3>{{ monthGroup.month }}月</h3>
              <span class="article-count">{{ monthGroup.articles.length }} 篇文章</span>
            </div>
            
            <div class="article-list">
              <div 
                v-for="article in monthGroup.articles" 
                :key="article.id"
                class="archive-article-item"
                @click="goToArticle(article.id)"
              >
                <div class="article-title">{{ article.title }}</div>
                <div class="article-meta">
                  <span class="article-date">{{ formatDate(article.createTime) }}</span>
                  <div class="article-stats">
                    <span class="stat-item">
                      <svg class="icon" viewBox="0 0 24 24">
                        <path d="M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z"/>
                      </svg>
                      {{ article.viewCount }}
                    </span>
                    <span class="stat-item">
                      <svg class="icon" viewBox="0 0 24 24">
                        <path d="M9,22A1,1 0 0,1 8,21V18H4A2,2 0 0,1 2,16V4C2,2.89 2.9,2 4,2H20A2,2 0 0,1 22,4V16A2,2 0 0,1 20,18H13.9L10.2,21.71C10,21.9 9.75,22 9.5,22V22H9Z"/>
                      </svg>
                      {{ article.commentCount }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 加载状态 -->
      <div v-if="loading" class="loading-state">
        <div class="loading-spinner"></div>
        <p>加载中...</p>
      </div>
      
      <!-- 空状态 -->
      <div v-if="!loading && archiveData.length === 0" class="empty-state">
        <p>暂无文章</p>
      </div>
    </div>
    
    <!-- 年份导航 -->
    <div v-if="years.length > 1" class="year-nav">
      <div class="year-nav-container">
        <button 
          v-for="year in years" 
          :key="year"
          class="year-btn"
          :class="{ active: selectedYear === year }"
          @click="filterByYear(year)"
        >
          {{ year }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
// 暂时移除未使用的导入
import { formatDate } from '../utils/common';

const router = useRouter();

// 响应式数据
const loading = ref(false);
const allArticles = ref<any[]>([]);
const selectedYear = ref<string>('all');

// 计算属性
const years = computed(() => {
  const yearSet = new Set<string>();
  allArticles.value.forEach(article => {
    const year = new Date(article.createTime).getFullYear().toString();
    yearSet.add(year);
  });
  return ['all', ...Array.from(yearSet).sort((a, b) => parseInt(b) - parseInt(a))];
});

// 按年份和月份分组的归档数据
const archiveData = computed(() => {
  // 根据选择的年份过滤文章
  const filteredArticles = selectedYear.value === 'all' 
    ? allArticles.value 
    : allArticles.value.filter(article => 
        new Date(article.createTime).getFullYear().toString() === selectedYear.value
      );
  
  // 按年份和月份分组
  const yearGroups: {[key: string]: {[key: string]: any[]}} = {};
  
  filteredArticles.forEach(article => {
    const date = new Date(article.createTime);
    const year = date.getFullYear().toString();
    const month = (date.getMonth() + 1).toString();
    
    if (!yearGroups[year]) {
      yearGroups[year] = {};
    }
    
    if (!yearGroups[year][month]) {
      yearGroups[year][month] = [];
    }
    
    yearGroups[year][month].push(article);
  });
  
  // 转换为展示格式
  const result = Object.entries(yearGroups)
    .sort(([yearA], [yearB]) => parseInt(yearB) - parseInt(yearA))
    .map(([year, months]) => ({
      year,
      monthGroups: Object.entries(months)
        .sort(([monthA], [monthB]) => parseInt(monthB) - parseInt(monthA))
        .map(([month, articles]) => ({
          month,
          articles: articles.sort((a: any, b: any) => 
            new Date(b.createTime).getTime() - new Date(a.createTime).getTime()
          )
        }))
    }));
  
  return result;
});

// 获取所有文章
const fetchArticles = async () => {
  loading.value = true;
  
  try {
    // 调用API获取文章列表，设置较大的pageSize以获取足够多的文章用于归档
    // 使用mock数据代替不存在的API调用
    const mockArticles = [
      {
        id: 1,
        title: 'Vue 3 Composition API 实战指南',
        createTime: '2024-01-15T10:30:00Z',
        category: { id: 1, name: '前端开发' },
        viewCount: 123,
        commentCount: 24
      },
      {
        id: 2,
        title: 'React Hooks 最佳实践',
        createTime: '2024-01-14T15:20:00Z',
        category: { id: 1, name: '前端开发' },
        viewCount: 89,
        commentCount: 16
      },
      {
        id: 3,
        title: 'TypeScript 高级类型使用技巧',
        createTime: '2024-02-20T09:15:00Z',
        category: { id: 1, name: '前端开发' },
        viewCount: 205,
        commentCount: 32
      }
    ];
    const res = { articles: mockArticles };
    allArticles.value = res.articles || [];
  } catch (error) {
    console.error('获取归档文章失败:', error);
    alert('获取归档文章失败，请稍后重试');
  } finally {
    loading.value = false;
  }
};

// 跳转到文章详情页
const goToArticle = (articleId: number) => {
  router.push(`/article/${articleId}`);
};

// 按年份过滤
const filterByYear = (year: string) => {
  selectedYear.value = year;
};

// 生命周期
onMounted(() => {
  fetchArticles();
});
</script>

<style lang="scss" scoped>
@use '../assets/styles/theme.scss';

.archive-page {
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
  
  // 归档容器
  .archive-container {
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 0 var(--spacing-lg);
    
    // 时间轴
    .timeline {
      .timeline-item {
        margin-bottom: var(--spacing-2xl);
        
        // 年份
        .timeline-year {
          position: relative;
          margin-bottom: var(--spacing-xl);
          
          h2 {
            font-size: var(--font-size-2xl);
            color: var(--primary-color);
            font-weight: 700;
            font-family: var(--font-family-title);
            text-align: center;
          }
          
          h2::after {
            content: '';
            display: block;
            width: 50px;
            height: 3px;
            background-color: var(--primary-color);
            margin: var(--spacing-md) auto 0;
            border-radius: 3px;
          }
        }
        
        // 月度分组
        .month-group {
          margin-bottom: var(--spacing-xl);
          
          .month-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: var(--spacing-md);
            padding-bottom: var(--spacing-sm);
            border-bottom: 1px solid var(--border-color);
            
            h3 {
              font-size: var(--font-size-lg);
              color: var(--text-primary);
              font-weight: 600;
            }
            
            .article-count {
              font-size: var(--font-size-sm);
              color: var(--text-secondary);
            }
          }
          
          // 文章列表
          .article-list {
            .archive-article-item {
              padding: var(--spacing-md) 0;
              border-bottom: 1px solid var(--border-color-light);
              cursor: pointer;
              transition: all var(--transition-fast);
              
              &:last-child {
                border-bottom: none;
              }
              
              &:hover {
                padding-left: var(--spacing-sm);
                color: var(--primary-color);
              }
              
              .article-title {
                font-size: var(--font-size-md);
                color: var(--text-primary);
                margin-bottom: var(--spacing-xs);
                transition: color var(--transition-fast);
              }
              
              &:hover .article-title {
                color: var(--primary-color);
              }
              
              .article-meta {
                display: flex;
                justify-content: space-between;
                align-items: center;
                
                .article-date {
                  font-size: var(--font-size-sm);
                  color: var(--text-secondary);
                }
                
                .article-stats {
                  display: flex;
                  gap: var(--spacing-md);
                  
                  .stat-item {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-xs);
                    font-size: var(--font-size-xs);
                    color: var(--text-light);
                    
                    .icon {
                      width: 12px;
                      height: 12px;
                      fill: currentColor;
                    }
                  }
                }
              }
            }
          }
        }
      }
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
    
    // 空状态
    .empty-state {
      text-align: center;
      padding: var(--spacing-3xl) 0;
      color: var(--text-secondary);
    }
  }
  
  // 年份导航
  .year-nav {
    position: sticky;
    top: calc(var(--header-height) + var(--spacing-lg));
    z-index: 10;
    background-color: var(--background-color);
    padding: var(--spacing-md) 0;
    margin-top: var(--spacing-xl);
    border-top: 1px solid var(--border-color);
    border-bottom: 1px solid var(--border-color);
    
    .year-nav-container {
      max-width: var(--max-width);
      margin: 0 auto;
      padding: 0 var(--spacing-lg);
      display: flex;
      gap: var(--spacing-md);
      overflow-x: auto;
      white-space: nowrap;
      
      &::-webkit-scrollbar {
        height: 4px;
      }
      
      &::-webkit-scrollbar-track {
        background: var(--background-color-light);
      }
      
      &::-webkit-scrollbar-thumb {
        background: var(--border-color);
        border-radius: 2px;
      }
      
      .year-btn {
        padding: var(--spacing-sm) var(--spacing-md);
        background-color: transparent;
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius-full);
        color: var(--text-primary);
        cursor: pointer;
        transition: all var(--transition-fast);
        font-size: var(--font-size-sm);
        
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
  .archive-page {
    .archive-container {
      padding: 0 var(--spacing-sm);
    }
    
    .year-nav {
      top: calc(var(--header-height-mobile) + var(--spacing-md));
      
      .year-nav-container {
        padding: 0 var(--spacing-sm);
      }
    }
  }
}
</style>