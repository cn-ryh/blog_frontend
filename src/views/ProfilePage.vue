<template>
  <div class="profile-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1 class="page-title">个人资料</h1>
    </div>
    
    <div class="profile-container">
      <div v-if="loading" class="loading-state">
        <div class="loading-spinner"></div>
        <p>加载中...</p>
      </div>
      
      <div v-else-if="error" class="error-state">
        <p>{{ error }}</p>
        <button @click="fetchUserInfo" class="retry-btn">重试</button>
      </div>
      
      <div v-else-if="user" class="profile-content">
        <!-- 用户基本信息 -->
        <div class="profile-header card">
          <div class="profile-avatar">
            <img :src="user.avatar || '/default-avatar.png'" :alt="user.name || '用户头像'">
          </div>
          <div class="profile-info">
            <h2 class="profile-name">{{ user.name || user.username }}</h2>
            <p class="profile-bio">{{ user.bio || '暂无个人简介' }}</p>
            <div class="profile-meta">
              <span class="meta-item">
                <svg class="icon" viewBox="0 0 24 24">
                  <path d="M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9Z"/>
                </svg>
                {{ userStats?.articleCount || 0 }} 篇文章
              </span>
              <span class="meta-item">
                <svg class="icon" viewBox="0 0 24 24">
                  <path d="M20,2H4A2,2 0 0,0 2,4V22L6,18H20A2,2 0 0,0 22,16V4C22,2.89 21.1,2 20,2Z"/>
                </svg>
                {{ userStats?.commentCount || 0 }} 条评论
              </span>
            </div>
          </div>
        </div>
        
        <!-- 用户统计数据 -->
        <div class="stats-container">
          <div class="stat-card card">
            <div class="stat-icon">
              <svg class="icon" viewBox="0 0 24 24">
                <path d="M12,3L1,9L12,15L21,10.09V17H23V9M5,13.18V17.18L12,21L19,17.18V13.18L12,17L5,13.18Z"/>
              </svg>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ userStats?.viewCount || 0 }}</div>
              <div class="stat-label">总浏览量</div>
            </div>
          </div>
          
          <div class="stat-card card">
            <div class="stat-icon">
              <svg class="icon" viewBox="0 0 24 24">
                <path d="M16,13C17.66,13 19,11.66 19,10C19,8.34 17.66,7 16,7C14.34,7 13,8.34 13,10C13,11.66 14.34,13 16,13M8,13C9.66,13 11,11.66 11,10C11,8.34 9.66,7 8,7C6.34,7 5,8.34 5,10C5,11.66 6.34,13 8,13M8,17C5.24,17 3,14.76 3,12C3,9.24 5.24,7 8,7C10.76,7 13,9.24 13,12C13,14.76 10.76,17 8,17M16,17C13.24,17 11,14.76 11,12C11,9.24 13.24,7 16,7C18.76,7 21,9.24 21,12C21,14.76 18.76,17 16,17Z"/>
              </svg>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ userStats?.likeCount || 0 }}</div>
              <div class="stat-label">总获赞数</div>
            </div>
          </div>
          
          <div class="stat-card card">
            <div class="stat-icon">
              <svg class="icon" viewBox="0 0 24 24">
                <path d="M20,2H4A2,2 0 0,0 2,4V22L6,18H20A2,2 0 0,0 22,16V4C22,2.89 21.1,2 20,2M6,9H18V11H6V9M14,14H6V12H14V14M18,8H6V6H18V8Z"/>
              </svg>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ 0 }}</div>
              <div class="stat-label">关注数</div>
            </div>
          </div>
        </div>
        
        <!-- 编辑个人资料按钮 -->
        <button class="edit-profile-btn" @click="editProfile">
          <svg class="icon" viewBox="0 0 24 24">
            <path d="M20.71,4.63L19.37,3.29C19,2.9 18.35,2.9 17.96,3.29L15.64,5.61L16.64,6.61L19.36,3.89C19.75,3.5 20.4,3.5 20.79,3.89L21.1,4.2C21.5,4.59 21.5,5.24 21.1,5.63L20.71,4.63M13.05,11.27L12.05,10.27L3,19.31V21H4.69L13.05,12.65C13.3,12.4 13.3,11.97 13.05,11.27M13,8.94L18.56,3.38L20.62,5.44L15.06,11H13V8.94Z"/>
          </svg>
          编辑个人资料
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { userService } from '../api';
import type { User, UserStats } from '../types/user';

// 响应式数据
const loading = ref(true);
const error = ref('');
const user = ref<User | null>(null);
const userStats = ref<UserStats | null>(null);

// 获取用户信息
const fetchUserInfo = async () => {
    loading.value = true;
    error.value = '';
    
    try {
      // 获取当前登录用户信息
      user.value = await userService.getCurrentUser();
      
      // 获取用户统计数据
      userStats.value = await userService.getUserStats();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '获取用户信息失败';
      error.value = errorMessage;
      console.error('获取用户信息失败:', err);
    } finally {
      loading.value = false;
    }
  };

// 编辑个人资料
const editProfile = () => {
  // 这里可以实现编辑个人资料的逻辑，比如弹出模态框
  alert('编辑个人资料功能待实现');
};

// 生命周期
onMounted(() => {
  fetchUserInfo();
});
</script>

<style lang="scss" scoped>
@use '../assets/styles/theme.scss';

.profile-page {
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
  
  // 错误状态
  .error-state {
    text-align: center;
    padding: var(--spacing-3xl) 0;
    color: var(--text-secondary);
    
    .retry-btn {
      display: inline-block;
      margin-top: var(--spacing-md);
      padding: var(--spacing-sm) var(--spacing-lg);
      background-color: var(--primary-color);
      color: white;
      border-radius: var(--border-radius-medium);
      transition: background-color var(--transition-fast);
      
      &:hover {
        background-color: var(--primary-color-dark);
      }
    }
  }
  
  // 个人资料内容
  .profile-content {
    max-width: 1000px;
    margin: 0 auto;
  }
  
  // 个人资料头部
  .profile-header {
    display: flex;
    align-items: center;
    padding: var(--spacing-xl);
    margin-bottom: var(--spacing-xl);
    
    .profile-avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      overflow: hidden;
      border: 3px solid var(--primary-color);
      margin-right: var(--spacing-xl);
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
    
    .profile-info {
      flex: 1;
      
      .profile-name {
        font-size: var(--font-size-2xl);
        color: var(--text-primary);
        margin-bottom: var(--spacing-sm);
        font-family: var(--font-family-title);
      }
      
      .profile-bio {
        color: var(--text-secondary);
        margin-bottom: var(--spacing-md);
        line-height: 1.6;
      }
      
      .profile-meta {
        display: flex;
        gap: var(--spacing-lg);
        
        .meta-item {
          display: flex;
          align-items: center;
          color: var(--text-tertiary);
          font-size: var(--font-size-sm);
          
          .icon {
            width: 16px;
            height: 16px;
            margin-right: 4px;
          }
        }
      }
    }
  }
  
  // 统计数据容器
  .stats-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: var(--spacing-lg);
    margin-bottom: var(--spacing-xl);
  }
  
  // 统计卡片
  .stat-card {
    display: flex;
    align-items: center;
    padding: var(--spacing-lg);
    
    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background-color: var(--primary-color-light);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: var(--spacing-lg);
      
      .icon {
        width: 24px;
        height: 24px;
        color: var(--primary-color);
      }
    }
    
    .stat-content {
      
      .stat-value {
        font-size: var(--font-size-2xl);
        font-weight: bold;
        color: var(--text-primary);
      }
      
      .stat-label {
        color: var(--text-secondary);
        font-size: var(--font-size-sm);
        margin-top: 2px;
      }
    }
  }
  
  // 编辑个人资料按钮
  .edit-profile-btn {
    display: block;
    margin: 0 auto;
    padding: var(--spacing-sm) var(--spacing-xl);
    background-color: var(--secondary-color);
    color: white;
    border-radius: var(--border-radius-medium);
    font-size: var(--font-size-base);
    transition: background-color var(--transition-fast);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    
    &:hover {
      background-color: var(--secondary-color-dark);
    }
    
    .icon {
      width: 18px;
      height: 18px;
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
  .profile-header {
    flex-direction: column;
    text-align: center;
    
    .profile-avatar {
      margin-right: 0;
      margin-bottom: var(--spacing-lg);
    }
  }
  
  .stats-container {
    grid-template-columns: 1fr;
  }
}
</style>