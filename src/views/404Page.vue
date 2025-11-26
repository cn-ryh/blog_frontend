<template>
  <div class="not-found-page">
    <div class="not-found-content">
      <div class="error-code">404</div>
      <h1>页面未找到</h1>
      <p class="error-message">抱歉，您访问的页面不存在或已被移除</p>
      <div class="not-found-actions">
        <button class="back-btn" @click="goToHome">返回首页</button>
        <button class="search-btn" @click="goToSearch">搜索内容</button>
      </div>
      <div class="quick-links">
        <h3>快速导航</h3>
        <nav class="quick-nav">
          <router-link to="/" class="nav-link">首页</router-link>
          <router-link to="/archive" class="nav-link">归档</router-link>
          <router-link to="/category" class="nav-link">分类</router-link>
          <router-link to="/tag" class="nav-link">标签</router-link>
          <router-link to="/about" class="nav-link">关于我</router-link>
        </nav>
      </div>
    </div>
    
    <!-- 装饰元素 -->
    <div class="decorative-shapes">
      <div class="shape shape-1"></div>
      <div class="shape shape-2"></div>
      <div class="shape shape-3"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

// 返回首页
const goToHome = () => {
  router.push('/');
};

// 跳转到搜索页面
const goToSearch = () => {
  router.push('/search');
};
</script>

<style lang="scss" scoped>
@use '../assets/styles/theme.scss';

.not-found-page {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: var(--spacing-xl) 0;
  overflow: hidden;
  
  .not-found-content {
    text-align: center;
    max-width: 600px;
    padding: var(--spacing-2xl);
    background-color: var(--card-background);
    border-radius: var(--border-radius-large);
    box-shadow: var(--shadow-medium);
    position: relative;
    z-index: 10;
    
    // 错误代码
    .error-code {
      font-size: 8rem;
      font-weight: 900;
      color: var(--primary-color-light);
      line-height: 1;
      margin-bottom: var(--spacing-lg);
      font-family: var(--font-family-title);
      text-shadow: 2px 2px 0 rgba(0, 0, 0, 0.05);
    }
    
    h1 {
      font-size: var(--font-size-2xl);
      color: var(--text-primary);
      margin-bottom: var(--spacing-md);
      font-family: var(--font-family-title);
    }
    
    .error-message {
      font-size: var(--font-size-md);
      color: var(--text-secondary);
      margin-bottom: var(--spacing-xl);
      line-height: 1.6;
    }
    
    // 操作按钮
    .not-found-actions {
      display: flex;
      gap: var(--spacing-md);
      justify-content: center;
      margin-bottom: var(--spacing-xl);
      
      button {
        padding: var(--spacing-md) var(--spacing-lg);
        border-radius: var(--border-radius-medium);
        font-size: var(--font-size-md);
        font-weight: 600;
        cursor: pointer;
        transition: all var(--transition-fast);
        border: none;
      }
      
      .back-btn {
        background-color: var(--primary-color);
        color: white;
        
        &:hover {
          background-color: var(--primary-color-dark);
          transform: translateY(-2px);
          box-shadow: var(--shadow-medium);
        }
      }
      
      .search-btn {
        background-color: transparent;
        color: var(--text-primary);
        border: 1px solid var(--border-color);
        
        &:hover {
          background-color: var(--background-color-light);
          border-color: var(--text-secondary);
        }
      }
    }
    
    // 快速链接
    .quick-links {
      border-top: 1px solid var(--border-color);
      padding-top: var(--spacing-lg);
      
      h3 {
        font-size: var(--font-size-md);
        color: var(--text-secondary);
        margin-bottom: var(--spacing-md);
        font-weight: 500;
      }
      
      .quick-nav {
        display: flex;
        flex-wrap: wrap;
        gap: var(--spacing-sm);
        justify-content: center;
        
        .nav-link {
          padding: var(--spacing-xs) var(--spacing-sm);
          color: var(--text-primary);
          text-decoration: none;
          border-radius: var(--border-radius-medium);
          transition: all var(--transition-fast);
          font-size: var(--font-size-sm);
          
          &:hover {
            background-color: var(--primary-color-light);
            color: var(--primary-color);
          }
        }
      }
    }
  }
  
  // 装饰元素
  .decorative-shapes {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1;
    pointer-events: none;
    
    .shape {
      position: absolute;
      border-radius: 50%;
      opacity: 0.2;
      background-color: var(--primary-color);
      animation: float 15s ease-in-out infinite;
    }
    
    .shape-1 {
      width: 200px;
      height: 200px;
      top: 10%;
      left: 10%;
      animation-delay: 0s;
    }
    
    .shape-2 {
      width: 150px;
      height: 150px;
      bottom: 10%;
      right: 15%;
      animation-delay: -5s;
    }
    
    .shape-3 {
      width: 100px;
      height: 100px;
      top: 50%;
      right: 25%;
      animation-delay: -10s;
    }
  }
}

// 浮动动画
@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-30px) rotate(15deg);
  }
}

// 响应式设计
@media (max-width: 768px) {
  .not-found-page {
    padding: var(--spacing-lg) var(--spacing-sm);
    
    .not-found-content {
      padding: var(--spacing-xl) var(--spacing-lg);
      
      .error-code {
        font-size: 5rem;
      }
      
      .not-found-actions {
        flex-direction: column;
        gap: var(--spacing-sm);
      }
    }
    
    .decorative-shapes {
      .shape-1 {
        width: 120px;
        height: 120px;
        top: 5%;
        left: 5%;
      }
      
      .shape-2 {
        width: 80px;
        height: 80px;
        bottom: 5%;
        right: 5%;
      }
      
      .shape-3 {
        display: none;
      }
    }
  }
}
</style>