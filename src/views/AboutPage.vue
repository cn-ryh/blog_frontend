<template>
  <div class="about-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1 class="page-title">关于我</h1>
    </div>
    
    <div class="about-container">
      <!-- 个人信息卡片 -->
      <div class="profile-card card">
        <div class="profile-header">
          <div class="avatar">
            <img :src="blogInfo.authorAvatar" :alt="blogInfo.authorName" />
          </div>
          <div class="profile-info">
            <h2 class="author-name">{{ blogInfo.authorName }}</h2>
            <p class="author-title">{{ blogInfo.authorTitle }}</p>
            <p class="author-bio">{{ blogInfo.authorBio }}</p>
          </div>
        </div>
        
        <!-- 社交链接 -->
        <div class="social-links" v-if="blogInfo.socialLinks && blogInfo.socialLinks.length > 0">
          <a 
            v-for="link in blogInfo.socialLinks" 
            :key="link.name"
            :href="link.url" 
            :target="'_blank'"
            rel="noopener noreferrer"
            class="social-link"
            :title="link.name"
          >
            <svg class="icon" viewBox="0 0 24 24">
              <path d="M16,13C15.71,13 15.38,13 15.03,13.05C16.19,13.89 17,15 17,16.5V19H23V16.5C23,14.17 18.33,13 16,13M8,13C5.67,13 1,14.17 1,16.5V19H15V16.5C15,15 15.81,13.89 16.97,13.05C16.62,13 16.29,13 16,13M8,11A3,3 0 0,1 11,8A3,3 0 0,1 14,11A3,3 0 0,1 11,14A3,3 0 0,1 8,11M16,11A3,3 0 0,1 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14A3,3 0 0,1 16,11Z"/>
            </svg>
            {{ link.name }}
          </a>
        </div>
      </div>
      
      <!-- 博客介绍 -->
      <div class="blog-info card">
        <h2 class="section-title">博客介绍</h2>
        <div class="content">
          <p>{{ blogInfo.description }}</p>
        </div>
      </div>
      
      <!-- 技术栈 -->
      <div class="tech-stack card">
        <h2 class="section-title">技术栈</h2>
        <div class="tech-list">
          <div 
            v-for="tech in blogInfo.techStack" 
            :key="tech.name"
            class="tech-item"
          >
            <div class="tech-name">{{ tech.name }}</div>
            <div class="tech-desc">{{ tech.description }}</div>
          </div>
        </div>
      </div>
      
      <!-- 统计信息 -->
      <div class="stats card">
        <h2 class="section-title">博客统计</h2>
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-value">{{ blogStats.articleCount }}</div>
            <div class="stat-label">文章总数</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ blogStats.categoryCount }}</div>
            <div class="stat-label">分类总数</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ blogStats.tagCount }}</div>
            <div class="stat-label">标签总数</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ blogStats.totalViewCount }}</div>
            <div class="stat-label">总浏览量</div>
          </div>
        </div>
      </div>
      
      <!-- 支持 -->
      <div class="support card">
        <h2 class="section-title">支持我</h2>
        <div class="content">
          <p>如果我的博客内容对你有帮助，欢迎通过以下方式支持我继续创作！</p>
          <div class="donate-options">
            <button class="donate-btn" @click="showDonateModal = true">
              <svg class="icon" viewBox="0 0 24 24">
                <path d="M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4M20,8H13V10H20V12H13V14H20V16H4V8H20M10,12A2,2 0 0,1 12,14A2,2 0 0,1 10,16A2,2 0 0,1 8,14A2,2 0 0,1 10,12M7,9A2,2 0 0,1 9,11A2,2 0 0,1 7,13A2,2 0 0,1 5,11A2,2 0 0,1 7,9M17,9A2,2 0 0,1 19,11A2,2 0 0,1 17,13A2,2 0 0,1 15,11A2,2 0 0,1 17,9Z"/>
              </svg>
              打赏支持
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 打赏模态框 -->
    <div v-if="showDonateModal" class="modal-overlay" @click="showDonateModal = false">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>支持创作</h3>
          <button class="close-btn" @click="showDonateModal = false">
            <svg class="icon" viewBox="0 0 24 24">
              <path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
            </svg>
          </button>
        </div>
        <div class="modal-body">
          <p>感谢你的支持！</p>
          <div class="qr-code">
            <img :src="donateQRCode" alt="打赏二维码" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
// 暂时移除未使用的导入

// 响应式数据
const blogInfo = ref<any>({});
const blogStats = ref<any>({});
const donateQRCode = ref('');
const showDonateModal = ref(false);

// 获取博客信息
const fetchBlogInfo = async () => {
  try {
    // 使用默认数据初始化，同时可以添加通过API获取的逻辑
    blogInfo.value = {
      authorName: '二次元博主',
      authorTitle: '前端开发者 & 二次元爱好者',
      authorBio: '热爱动漫、游戏和前端技术，致力于分享有趣的内容',
      authorAvatar: 'https://via.placeholder.com/150',
      description: '这是一个关于二次元文化和前端技术的个人博客，希望能为大家带来有趣的内容和有用的知识。',
      techStack: [
        { name: 'Vue 3', description: '渐进式JavaScript框架' },
        { name: 'TypeScript', description: 'JavaScript的超集' },
        { name: 'SCSS', description: 'CSS预处理器' },
        { name: 'Vite', description: '下一代前端构建工具' }
      ],
      socialLinks: [
        { name: 'GitHub', url: 'https://github.com' },
        { name: '掘金', url: 'https://juejin.cn' },
        { name: 'B站', url: 'https://bilibili.com' }
      ]
    };
    donateQRCode.value = 'https://via.placeholder.com/200';
  } catch (error) {
    console.error('获取博客信息失败:', error);
  }
};

// 获取博客统计
const fetchBlogStats = async () => {
  try {
    // 使用mock数据代替不存在的API调用
    blogStats.value = {
      articleCount: 42,
      categoryCount: 8,
      tagCount: 15,
      totalViewCount: 128
    };
  } catch (error) {
    console.error('获取博客统计失败:', error);
    // 使用默认值
    blogStats.value = {
      articleCount: 0,
      categoryCount: 0,
      tagCount: 0,
      totalViewCount: 0
    };
  }
};

// 生命周期
onMounted(() => {
  fetchBlogInfo();
  fetchBlogStats();
});
</script>

<style lang="scss" scoped>
@use '../assets/styles/theme.scss';

.about-page {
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
  
  // 内容容器
  .about-container {
    max-width: var(--max-width);
    margin: 0 auto;
    padding: 0 var(--spacing-lg);
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xl);
  }
  
  // 卡片通用样式
  .card {
    background-color: var(--card-background);
    border-radius: var(--border-radius-large);
    padding: var(--spacing-xl);
    box-shadow: var(--shadow-light);
    transition: all var(--transition-medium);
    
    &:hover {
      box-shadow: var(--shadow-medium);
    }
  }
  
  // 个人信息卡片
  .profile-card {
    .profile-header {
      display: flex;
      align-items: center;
      gap: var(--spacing-xl);
      margin-bottom: var(--spacing-xl);
      
      .avatar {
        width: 120px;
        height: 120px;
        border-radius: 50%;
        overflow: hidden;
        border: 3px solid var(--primary-color-light);
        box-shadow: var(--shadow-medium);
        
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }
      
      .profile-info {
        .author-name {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--spacing-xs);
          font-family: var(--font-family-title);
        }
        
        .author-title {
          font-size: var(--font-size-md);
          color: var(--primary-color);
          margin-bottom: var(--spacing-sm);
        }
        
        .author-bio {
          font-size: var(--font-size-md);
          color: var(--text-secondary);
          line-height: 1.6;
        }
      }
    }
    
    // 社交链接
    .social-links {
      display: flex;
      flex-wrap: wrap;
      gap: var(--spacing-md);
      
      .social-link {
        display: inline-flex;
        align-items: center;
        gap: var(--spacing-xs);
        padding: var(--spacing-sm) var(--spacing-md);
        background-color: var(--background-color-light);
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius-medium);
        color: var(--text-primary);
        text-decoration: none;
        transition: all var(--transition-fast);
        
        &:hover {
          background-color: var(--primary-color-light);
          border-color: var(--primary-color);
          color: var(--primary-color);
          transform: translateY(-2px);
        }
        
        .icon {
          width: 16px;
          height: 16px;
          fill: currentColor;
        }
      }
    }
  }
  
  // 通用区块样式
  .blog-info, .tech-stack, .stats, .support {
    .section-title {
      font-size: var(--font-size-xl);
      color: var(--text-primary);
      margin-bottom: var(--spacing-lg);
      padding-bottom: var(--spacing-sm);
      border-bottom: 2px solid var(--primary-color);
      font-family: var(--font-family-title);
    }
  }
  
  // 博客介绍
  .blog-info {
    .content {
      line-height: 1.8;
      color: var(--text-primary);
      font-size: var(--font-size-md);
    }
  }
  
  // 技术栈
  .tech-stack {
    .tech-list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: var(--spacing-lg);
      
      .tech-item {
        padding: var(--spacing-md);
        background-color: var(--background-color-light);
        border-radius: var(--border-radius-medium);
        border-left: 3px solid var(--primary-color);
        
        .tech-name {
          font-size: var(--font-size-lg);
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: var(--spacing-xs);
        }
        
        .tech-desc {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
        }
      }
    }
  }
  
  // 统计信息
  .stats {
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: var(--spacing-lg);
      
      .stat-item {
        text-align: center;
        padding: var(--spacing-md);
        background-color: var(--background-color-light);
        border-radius: var(--border-radius-medium);
        
        .stat-value {
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--primary-color);
          margin-bottom: var(--spacing-xs);
          font-family: var(--font-family-title);
        }
        
        .stat-label {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
        }
      }
    }
  }
  
  // 支持
  .support {
    .content {
      line-height: 1.8;
      color: var(--text-primary);
      font-size: var(--font-size-md);
      margin-bottom: var(--spacing-lg);
    }
    
    .donate-options {
      display: flex;
      justify-content: center;
      
      .donate-btn {
        display: inline-flex;
        align-items: center;
        gap: var(--spacing-xs);
        padding: var(--spacing-md) var(--spacing-lg);
        background-color: var(--primary-color);
        color: white;
        border: none;
        border-radius: var(--border-radius-full);
        cursor: pointer;
        font-size: var(--font-size-md);
        font-weight: 600;
        transition: all var(--transition-fast);
        
        &:hover {
          background-color: var(--primary-color-dark);
          transform: translateY(-2px);
          box-shadow: var(--shadow-medium);
        }
        
        .icon {
          width: 18px;
          height: 18px;
          fill: currentColor;
        }
      }
    }
  }
  
  // 模态框
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }
  
  .modal-content {
    background-color: var(--background-color);
    border-radius: var(--border-radius-large);
    padding: var(--spacing-xl);
    max-width: 90%;
    max-height: 90vh;
    overflow-y: auto;
    box-shadow: var(--shadow-xl);
    
    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--spacing-lg);
      
      h3 {
        font-size: var(--font-size-xl);
        color: var(--text-primary);
        margin: 0;
      }
      
      .close-btn {
        width: 32px;
        height: 32px;
        border: none;
        background-color: transparent;
        color: var(--text-secondary);
        cursor: pointer;
        border-radius: var(--border-radius-full);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all var(--transition-fast);
        
        &:hover {
          background-color: var(--background-color-light);
          color: var(--text-primary);
        }
        
        .icon {
          width: 20px;
          height: 20px;
          fill: currentColor;
        }
      }
    }
    
    .modal-body {
      text-align: center;
      
      p {
        color: var(--text-primary);
        margin-bottom: var(--spacing-lg);
      }
      
      .qr-code {
        max-width: 200px;
        margin: 0 auto;
        
        img {
          width: 100%;
          border-radius: var(--border-radius-medium);
          border: 2px solid var(--border-color);
        }
      }
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .about-page {
    .about-container {
      padding: 0 var(--spacing-sm);
    }
    
    .profile-card {
      .profile-header {
        flex-direction: column;
        text-align: center;
        
        .avatar {
          width: 100px;
          height: 100px;
        }
        
        .profile-info {
          .author-name {
            font-size: var(--font-size-xl);
          }
        }
      }
    }
    
    .tech-stack {
      .tech-list {
        grid-template-columns: 1fr;
      }
    }
    
    .stats {
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  }
}
</style>