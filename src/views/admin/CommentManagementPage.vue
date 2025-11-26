<template>
  <div class="comment-management-page">
    <div class="page-header">
      <h1 class="page-title">评论管理</h1>
      <p class="page-description">管理博客中的所有评论内容</p>
      <el-button type="danger" @click="clearAllComments">
        <el-icon><Delete /></el-icon>
        清空评论
      </el-button>
    </div>

    <!-- 搜索和筛选 -->
    <div class="search-filter-section card">
      <div class="search-bar">
        <el-input
          v-model="searchQuery"
          placeholder="搜索评论内容或用户名"
          prefix-icon="Search"
          clearable
          @input="handleSearch"
        />
        <el-select
          v-model="articleFilter"
          placeholder="选择文章"
          clearable
          @change="handleFilter"
          style="width: 200px; margin-left: 10px;"
        >
          <el-option
            v-for="article in articles"
            :key="article.id"
            :label="article.title"
            :value="article.id"
          />
        </el-select>
        <el-select
          v-model="statusFilter"
          placeholder="选择状态"
          clearable
          @change="handleFilter"
          style="width: 120px; margin-left: 10px;"
        >
          <el-option label="已批准" value="approved" />
          <el-option label="待审核" value="pending" />
          <el-option label="已拒绝" value="rejected" />
        </el-select>
      </div>
      <div class="filter-actions">
        <el-button type="primary" @click="refreshComments">刷新</el-button>
        <el-button @click="clearFilters">清除筛选</el-button>
      </div>
    </div>

    <!-- 评论列表 -->
    <div class="comments-section card">
      <div class="comment-stats">
        <div class="stat-item">
          <div class="stat-value">{{ totalComments }}</div>
          <div class="stat-label">总评论数</div>
        </div>
        <div class="stat-item approved">
          <div class="stat-value">{{ approvedComments }}</div>
          <div class="stat-label">已批准</div>
        </div>
        <div class="stat-item pending">
          <div class="stat-value">{{ pendingComments }}</div>
          <div class="stat-label">待审核</div>
        </div>
        <div class="stat-item rejected">
          <div class="stat-value">{{ rejectedComments }}</div>
          <div class="stat-label">已拒绝</div>
        </div>
      </div>

      <div class="comment-list">
        <div v-if="loading" class="loading-container">
          <el-skeleton :rows="3" animated />
        </div>
        
        <div v-else-if="paginatedComments.length === 0" class="empty-state">
          <el-empty description="暂无评论数据" />
        </div>
        
        <div v-else class="comment-items">
          <div
            v-for="comment in paginatedComments"
            :key="comment.id"
            class="comment-item"
            :class="['status-' + comment.status]"
          >
            <div class="comment-header">
              <div class="comment-author-info">
                <img
                  :src="comment.avatar"
                  :alt="comment.username"
                  class="user-avatar"
                />
                <div class="author-details">
                  <div class="username">{{ comment.username }}</div>
                  <div class="comment-meta">
                    <span class="comment-time">{{ comment.createdAt }}</span>
                    <span class="article-title">
                      文章：
                      <router-link
                        :to="`/article/${comment.articleId}`"
                        target="_blank"
                        class="article-link"
                      >
                        {{ getArticleTitle(comment.articleId) }}
                      </router-link>
                    </span>
                  </div>
                </div>
              </div>
              
              <div class="comment-status">
                <el-tag
                  :type="getStatusType(comment.status)"
                  size="small"
                >
                  {{ getStatusLabel(comment.status) }}
                </el-tag>
              </div>
            </div>
            
            <div class="comment-content">
              <p>{{ comment.content }}</p>
              
              <!-- 嵌套回复 -->
              <div v-if="comment.replies && comment.replies.length > 0" class="comment-replies">
                <div
                  v-for="reply in comment.replies"
                  :key="reply.id"
                  class="reply-item"
                >
                  <div class="reply-header">
                    <div class="reply-author-info">
                      <img
                        :src="reply.avatar"
                        :alt="reply.username"
                        class="reply-avatar"
                      />
                      <div class="reply-author-name">{{ reply.username }}</div>
                      <div v-if="reply.isAdmin" class="admin-badge">管理员</div>
                    </div>
                    <div class="reply-time">{{ reply.createdAt }}</div>
                  </div>
                  <div class="reply-content">
                    <p>{{ reply.content }}</p>
                  </div>
                  <div class="reply-actions">
                    <el-button
                      type="danger"
                      link
                      size="small"
                      @click="deleteReplyConfirm(reply)"
                    >
                      <el-icon><Delete /></el-icon>删除
                    </el-button>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="comment-actions">
              <div class="comment-action-buttons">
                <el-button
                  v-if="comment.status === 'pending'"
                  type="success"
                  size="small"
                  @click="approveComment(comment)"
                >
                  <el-icon><Check /></el-icon>批准
                </el-button>
                <el-button
                  v-if="comment.status === 'pending'"
                  type="warning"
                  size="small"
                  @click="rejectComment(comment)"
                >
                  <el-icon><Close /></el-icon>拒绝
                </el-button>
                <el-button
                  type="primary"
                  size="small"
                  @click="showReplyForm(comment)"
                >
                  <el-icon><ChatDotRound /></el-icon>回复
                </el-button>
                <el-button
                  type="danger"
                  size="small"
                  @click="deleteCommentConfirm(comment)"
                >
                  <el-icon><Delete /></el-icon>删除
                </el-button>
              </div>
              
              <!-- 回复表单 -->
              <div v-if="replyingToComment === comment.id" class="reply-form">
                <el-input
                  v-model="replyContent"
                  type="textarea"
                  :rows="3"
                  placeholder="请输入回复内容"
                  maxlength="500"
                  show-word-limit
                />
                <div class="reply-form-actions">
                  <el-button @click="cancelReply">取消</el-button>
                  <el-button type="primary" @click="submitReply(comment)">发送回复</el-button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="filteredComments.length"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <!-- 确认删除对话框 -->
    <el-dialog
      v-model="showDeleteConfirm"
      title="确认删除"
      width="400px"
    >
      <p>确定要删除这条评论吗？此操作不可撤销。</p>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showDeleteConfirm = false">取消</el-button>
          <el-button type="danger" @click="confirmDelete">删除</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 确认删除回复对话框 -->
    <el-dialog
      v-model="showDeleteReplyConfirm"
      title="确认删除回复"
      width="400px"
    >
      <p>确定要删除这条回复吗？此操作不可撤销。</p>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showDeleteReplyConfirm = false">取消</el-button>
          <el-button type="danger" @click="confirmDeleteReply">删除</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 清空评论确认对话框 -->
    <el-dialog
      v-model="showClearAllConfirm"
      title="确认清空"
      width="400px"
    >
      <p>确定要清空所有评论吗？此操作不可撤销！</p>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showClearAllConfirm = false">取消</el-button>
          <el-button type="danger" @click="confirmClearAll">清空</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { Delete, Check, Close, ChatDotRound } from '@element-plus/icons-vue';

// 类型定义
interface Article {
  id: number;
  title: string;
}

interface Reply {
  id: number;
  content: string;
  username: string;
  avatar: string;
  isAdmin: boolean;
  createdAt: string;
}

interface Comment {
  id: number;
  content: string;
  username: string;
  email?: string;
  avatar: string;
  articleId: number;
  status: 'approved' | 'pending' | 'rejected';
  createdAt: string;
  replies?: Reply[];
}

// 响应式数据
const comments = ref<Comment[]>([]);
const articles = ref<Article[]>([]);
const loading = ref(false);
const searchQuery = ref('');
const articleFilter = ref<number | undefined>(undefined);
const statusFilter = ref<string | undefined>(undefined);
const showDeleteConfirm = ref(false);
const showDeleteReplyConfirm = ref(false);
const showClearAllConfirm = ref(false);
const commentToDelete = ref<Comment | null>(null);
const replyToDelete = ref<Reply | null>(null);
const replyingToComment = ref<number | null>(null);
const replyContent = ref('');

// 分页数据
const currentPage = ref(1);
const pageSize = ref(10);

// 计算属性
const filteredComments = computed(() => {
  return comments.value.filter(comment => {
    // 搜索筛选
    const matchesSearch = searchQuery.value === '' ||
      comment.content.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      comment.username.toLowerCase().includes(searchQuery.value.toLowerCase());
    
    // 文章筛选
    const matchesArticle = articleFilter.value === undefined || comment.articleId === articleFilter.value;
    
    // 状态筛选
    const matchesStatus = statusFilter.value === undefined || comment.status === statusFilter.value;
    
    return matchesSearch && matchesArticle && matchesStatus;
  });
});

const paginatedComments = computed(() => {
  const startIndex = (currentPage.value - 1) * pageSize.value;
  const endIndex = startIndex + pageSize.value;
  return filteredComments.value.slice(startIndex, endIndex);
});

const totalComments = computed(() => comments.value.length);
const approvedComments = computed(() => comments.value.filter(c => c.status === 'approved').length);
const pendingComments = computed(() => comments.value.filter(c => c.status === 'pending').length);
const rejectedComments = computed(() => comments.value.filter(c => c.status === 'rejected').length);

// 方法
const fetchComments = async () => {
  loading.value = true;
  try {
    // 模拟API调用
    setTimeout(() => {
      comments.value = generateMockComments();
      loading.value = false;
    }, 500);
  } catch (error) {
    ElMessage.error('获取评论列表失败');
    loading.value = false;
  }
};

const fetchArticles = async () => {
  try {
    // 模拟API调用
    setTimeout(() => {
      articles.value = generateMockArticles();
    }, 300);
  } catch (error) {
    ElMessage.error('获取文章列表失败');
  }
};

const handleSearch = () => {
  currentPage.value = 1; // 搜索时重置到第一页
};

const handleFilter = () => {
  currentPage.value = 1; // 筛选时重置到第一页
};

const clearFilters = () => {
  searchQuery.value = '';
  articleFilter.value = undefined;
  statusFilter.value = undefined;
  currentPage.value = 1;
};

const refreshComments = () => {
  fetchComments();
  ElMessage.success('已刷新评论列表');
};

const handleSizeChange = (size: number) => {
  pageSize.value = size;
};

const handleCurrentChange = (current: number) => {
  currentPage.value = current;
};

const getStatusType = (status: string) => {
  switch (status) {
    case 'approved':
      return 'success';
    case 'pending':
      return 'warning';
    case 'rejected':
      return 'danger';
    default:
      return 'info';
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'approved':
      return '已批准';
    case 'pending':
      return '待审核';
    case 'rejected':
      return '已拒绝';
    default:
      return '未知';
  }
};

const getArticleTitle = (articleId: number) => {
  const article = articles.value.find(a => a.id === articleId);
  return article ? article.title : '未知文章';
};

const approveComment = async (comment: Comment) => {
  try {
    // 模拟API调用
    setTimeout(() => {
      const index = comments.value.findIndex(c => c.id === comment.id);
      if (index !== -1) {
        comments.value[index]!.status = 'approved';
      }
      ElMessage.success('评论已批准');
    }, 300);
  } catch (error) {
    ElMessage.error('批准评论失败');
  }
};

const rejectComment = async (comment: Comment) => {
  try {
    // 模拟API调用
    setTimeout(() => {
      const index = comments.value.findIndex(c => c.id === comment.id);
      if (index !== -1) {
        comments.value[index]!.status = 'rejected';
      }
      ElMessage.success('评论已拒绝');
    }, 300);
  } catch (error) {
    ElMessage.error('拒绝评论失败');
  }
};

const showReplyForm = (comment: Comment) => {
  replyingToComment.value = comment.id;
  replyContent.value = '';
};

const cancelReply = () => {
  replyingToComment.value = null;
  replyContent.value = '';
};

const submitReply = async (comment: Comment) => {
  if (!replyContent.value.trim()) {
    ElMessage.warning('请输入回复内容');
    return;
  }
  
  try {
    // 模拟API调用
    setTimeout(() => {
      const index = comments.value.findIndex(c => c.id === comment.id);
      if (index !== -1) {
        const comment = comments.value[index];
        if (comment) {
          if (!comment.replies) {
            comment.replies = [];
          }
          
          const newReply: Reply = {
            id: Date.now(),
            content: replyContent.value,
            username: '管理员',
            avatar: 'https://api.dicebear.com/7.x/miniavs/svg?seed=admin',
            isAdmin: true,
            createdAt: new Date().toLocaleString()
          };
          
          comment.replies.push(newReply);
          
          // 自动批准被回复的评论
          if (comment.status === 'pending') {
            comment.status = 'approved';
          }
        }
        
        ElMessage.success('回复已发送');
        replyingToComment.value = null;
        replyContent.value = '';
      }
    }, 300);
  } catch (error) {
    ElMessage.error('发送回复失败');
  }
};

const deleteCommentConfirm = (comment: Comment) => {
  commentToDelete.value = comment;
  showDeleteConfirm.value = true;
};

const deleteReplyConfirm = (reply: Reply) => {
  replyToDelete.value = reply;
  showDeleteReplyConfirm.value = true;
};

const confirmDelete = async () => {
  if (!commentToDelete.value) return;
  
  try {
    // 模拟API调用
    setTimeout(() => {
      comments.value = comments.value.filter(comment => comment.id !== commentToDelete.value?.id);
      showDeleteConfirm.value = false;
      commentToDelete.value = null;
      ElMessage.success('评论已删除');
    }, 300);
  } catch (error) {
    ElMessage.error('删除评论失败');
  }
};

const confirmDeleteReply = async () => {
  if (!replyToDelete.value) return;
  
  try {
    // 模拟API调用
    setTimeout(() => {
      // 找到包含该回复的评论
      for (const comment of comments.value) {
        if (comment.replies) {
          const replyIndex = comment.replies.findIndex(r => r.id === replyToDelete.value?.id);
          if (replyIndex !== -1) {
            comment.replies.splice(replyIndex, 1);
            break;
          }
        }
      }
      
      showDeleteReplyConfirm.value = false;
      replyToDelete.value = null;
      ElMessage.success('回复已删除');
    }, 300);
  } catch (error) {
    ElMessage.error('删除回复失败');
  }
};

const clearAllComments = () => {
  showClearAllConfirm.value = true;
};

const confirmClearAll = async () => {
  try {
    // 模拟API调用
    setTimeout(() => {
      comments.value = [];
      showClearAllConfirm.value = false;
      ElMessage.success('所有评论已清空');
    }, 300);
  } catch (error) {
    ElMessage.error('清空评论失败');
  }
};

// 生成模拟文章数据
const generateMockArticles = (): Article[] => {
  return [
    { id: 1, title: 'Vue.js入门教程' },
    { id: 2, title: 'React最佳实践' },
    { id: 3, title: '前端性能优化' },
    { id: 4, title: 'TypeScript高级用法' },
    { id: 5, title: 'CSS新特性' }
  ];
};

// 生成模拟评论数据
const generateMockComments = (): Comment[] => {
  const mockComments: Comment[] = [];
  const statuses: Array<'approved' | 'pending' | 'rejected'> = ['approved', 'pending', 'rejected'];
  const contentTemplates = [
    '这篇文章写得真好，学到了很多新知识！',
    '感谢分享，有几个问题想请教一下...',
    '内容很实用，期待更多优质文章。',
    '我有不同的看法，我认为...',
    '文章排版很清晰，阅读体验很好。',
    '能详细解释一下这部分内容吗？不太理解。',
    '太棒了，正好解决了我遇到的问题！',
    '请问有相关的代码示例吗？',
    '已收藏，谢谢分享！',
    '这个观点很有启发性。'
  ];
  
  for (let i = 1; i <= 50; i++) {
    const articleId = Math.floor(Math.random() * 5) + 1;
    const hasReplies = Math.random() > 0.5;
    const comment: Comment = {
      id: i,
      content: contentTemplates[Math.floor(Math.random() * contentTemplates.length)] as string,
      username: `用户${i}`,
      avatar: `https://api.dicebear.com/7.x/miniavs/svg?seed=user${i}`,
      articleId,
      status: statuses[Math.floor(Math.random() * 3)] as 'approved' | 'pending' | 'rejected',
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleString(),
      replies: hasReplies ? generateMockReplies(i) : undefined
    };
    mockComments.push(comment);
  }
  
  return mockComments;
};

// 生成模拟回复数据
const generateMockReplies = (_commentId: number): Reply[] => {
  const mockReplies: Reply[] = [];
  const replyCount = Math.floor(Math.random() * 3) + 1;
  const replyTemplates = [
    '感谢您的反馈！',
    '您提出的问题很好，我会在下一篇文章中详细说明。',
    '很高兴对您有所帮助！',
    '关于这个问题，您可以参考...',
    '谢谢支持，我会继续努力创作！'
  ];
  
  for (let i = 1; i <= replyCount; i++) {
    mockReplies.push({
      id: Date.now() + i,
      content: replyTemplates[Math.floor(Math.random() * replyTemplates.length)] as string,
      username: '管理员',
      avatar: 'https://api.dicebear.com/7.x/miniavs/svg?seed=admin',
      isAdmin: true,
      createdAt: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000).toLocaleString()
    });
  }
  
  return mockReplies;
};

// 生命周期
onMounted(() => {
  fetchComments();
  fetchArticles();
});
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';

.comment-management-page {
  .page-header {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--spacing-md);
    margin-bottom: var(--spacing-xl);
    
    .page-title {
      font-size: var(--font-size-2xl);
      color: var(--text-primary);
      margin: 0;
    }
    
    .page-description {
      color: var(--text-secondary);
      margin: 0;
      flex: 1;
    }
  }
  
  .search-filter-section {
    background-color: var(--card-background);
    border-radius: var(--border-radius-large);
    padding: var(--spacing-lg);
    margin-bottom: var(--spacing-lg);
    box-shadow: var(--shadow-light);
    
    .search-bar {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
      margin-bottom: var(--spacing-md);
      
      .el-input {
        flex: 1;
      }
    }
    
    .filter-actions {
      display: flex;
      gap: var(--spacing-md);
    }
  }
  
  .comments-section {
    background-color: var(--card-background);
    border-radius: var(--border-radius-large);
    padding: var(--spacing-lg);
    margin-bottom: var(--spacing-lg);
    box-shadow: var(--shadow-light);
    
    .comment-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: var(--spacing-md);
      margin-bottom: var(--spacing-lg);
      padding: var(--spacing-md);
      background-color: var(--background);
      border-radius: var(--border-radius-medium);
      
      .stat-item {
        text-align: center;
        padding: var(--spacing-md);
        border-radius: var(--border-radius-medium);
        background-color: var(--card-background);
        
        .stat-value {
          font-size: var(--font-size-2xl);
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: var(--spacing-xs);
        }
        
        .stat-label {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
        }
        
        &.approved .stat-value {
          color: var(--success-color);
        }
        
        &.pending .stat-value {
          color: var(--warning-color);
        }
        
        &.rejected .stat-value {
          color: var(--danger-color);
        }
      }
    }
    
    .comment-list {
      .loading-container {
        margin-bottom: var(--spacing-md);
      }
      
      .empty-state {
        padding: var(--spacing-xl) 0;
      }
      
      .comment-items {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-lg);
        
        .comment-item {
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-medium);
          padding: var(--spacing-lg);
          transition: all 0.3s ease;
          
          &:hover {
            box-shadow: var(--shadow-medium);
            transform: translateY(-2px);
          }
          
          &.status-approved {
            border-left: 4px solid var(--success-color);
          }
          
          &.status-pending {
            border-left: 4px solid var(--warning-color);
          }
          
          &.status-rejected {
            border-left: 4px solid var(--danger-color);
          }
          
          .comment-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: var(--spacing-md);
            
            .comment-author-info {
              display: flex;
              align-items: flex-start;
              gap: var(--spacing-md);
              
              .user-avatar {
                width: 48px;
                height: 48px;
                border-radius: 50%;
                object-fit: cover;
              }
              
              .author-details {
                .username {
                  font-size: var(--font-size-md);
                  font-weight: 500;
                  color: var(--text-primary);
                  margin-bottom: var(--spacing-xs);
                }
                
                .comment-meta {
                  display: flex;
                  flex-wrap: wrap;
                  gap: var(--spacing-md);
                  
                  .comment-time,
                  .article-title {
                    font-size: var(--font-size-sm);
                    color: var(--text-secondary);
                  }
                  
                  .article-link {
                    color: var(--primary-color);
                    text-decoration: none;
                    transition: color 0.3s ease;
                    
                    &:hover {
                      text-decoration: underline;
                    }
                  }
                }
              }
            }
          }
          
          .comment-content {
            margin-bottom: var(--spacing-md);
            
            p {
              color: var(--text-primary);
              line-height: 1.6;
              margin: 0;
            }
            
            .comment-replies {
              margin-top: var(--spacing-md);
              padding-top: var(--spacing-md);
              border-top: 1px solid var(--border-color);
              
              .reply-item {
                margin-bottom: var(--spacing-md);
                padding: var(--spacing-md);
                background-color: var(--background);
                border-radius: var(--border-radius-small);
                
                &:last-child {
                  margin-bottom: 0;
                }
                
                .reply-header {
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  margin-bottom: var(--spacing-sm);
                  
                  .reply-author-info {
                    display: flex;
                    align-items: center;
                    gap: var(--spacing-sm);
                    
                    .reply-avatar {
                      width: 32px;
                      height: 32px;
                      border-radius: 50%;
                      object-fit: cover;
                    }
                    
                    .reply-author-name {
                      font-size: var(--font-size-sm);
                      font-weight: 500;
                      color: var(--text-primary);
                    }
                    
                    .admin-badge {
                      font-size: var(--font-size-xs);
                      padding: 2px 6px;
                      background-color: var(--primary-color);
                      color: white;
                      border-radius: var(--border-radius-small);
                    }
                  }
                  
                  .reply-time {
                    font-size: var(--font-size-xs);
                    color: var(--text-secondary);
                  }
                }
                
                .reply-content {
                  margin-bottom: var(--spacing-sm);
                  
                  p {
                    font-size: var(--font-size-sm);
                    color: var(--text-primary);
                    line-height: 1.5;
                    margin: 0;
                  }
                }
              }
            }
          }
          
          .comment-actions {
            .comment-action-buttons {
              display: flex;
              gap: var(--spacing-sm);
              margin-bottom: var(--spacing-md);
              flex-wrap: wrap;
            }
            
            .reply-form {
              background-color: var(--background);
              padding: var(--spacing-md);
              border-radius: var(--border-radius-medium);
              
              .reply-form-actions {
                display: flex;
                justify-content: flex-end;
                gap: var(--spacing-sm);
                margin-top: var(--spacing-sm);
              }
            }
          }
        }
      }
    }
    
    .pagination-container {
      display: flex;
      justify-content: flex-end;
      margin-top: var(--spacing-xl);
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .comment-management-page {
    .page-header {
      flex-direction: column;
      align-items: flex-start;
      gap: var(--spacing-sm);
      
      .page-description {
        flex: none;
      }
    }
    
    .search-filter-section {
      .search-bar {
        flex-direction: column;
        
        .el-input,
        .el-select {
          width: 100% !important;
          margin-left: 0 !important;
        }
      }
      
      .filter-actions {
        flex-direction: column;
      }
    }
    
    .comments-section {
      .comment-stats {
        grid-template-columns: repeat(2, 1fr);
      }
      
      .comment-item {
        .comment-header {
          flex-direction: column;
          align-items: flex-start;
          gap: var(--spacing-sm);
        }
        
        .comment-action-buttons {
          justify-content: space-between;
          
          .el-button {
            flex: 1;
            min-width: auto;
          }
        }
      }
    }
  }
}
</style>