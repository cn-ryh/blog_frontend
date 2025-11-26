<template>
  <div class="comment-section" v-if="showComment">
    <div class="comment-header">
      <h3 class="comment-title">{{ commentCount }} 条评论</h3>
    </div>
    
    <!-- 发表评论 -->
    <div class="comment-form card">
      <div class="comment-form-header">
        <img :src="currentUser.avatar" :alt="currentUser.name" class="user-avatar" />
        <span class="form-title">发表评论</span>
      </div>
      
      <div class="comment-form-body">
        <textarea 
          v-model="commentContent" 
          class="comment-textarea"
          placeholder="写下你的评论..."
          rows="4"
        ></textarea>
        
        <div class="comment-form-footer">
          <div class="comment-form-tips">
            <span>{{ commentContent.length }}/500</span>
          </div>
          
          <button 
            class="submit-btn" 
            :disabled="!commentContent.trim() || submitting"
            @click="submitComment"
          >
            {{ submitting ? '提交中...' : '发表评论' }}
          </button>
        </div>
      </div>
    </div>
    
    <!-- 评论列表 -->
    <div class="comment-list" v-if="comments.length > 0">
      <div 
        v-for="comment in comments" 
        :key="comment.id" 
        class="comment-item"
      >
        <div class="comment-avatar">
          <img :src="comment.author.avatar" :alt="comment.author.name" />
        </div>
        
        <div class="comment-content">
          <div class="comment-author-info">
            <span class="comment-author-name">{{ comment.author.name }}</span>
            <span class="comment-time">{{ formatDate(comment.createdAt) }}</span>
          </div>
          
          <div class="comment-text">{{ comment.content }}</div>
          
          <div class="comment-actions">
            <button class="action-btn like-btn" :class="{ liked: isLiked(comment.id) }" @click="likeComment(comment.id)">
              <svg class="icon" viewBox="0 0 24 24">
                <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"/>
              </svg>
              <span>{{ formatNumber(comment.likeCount) }}</span>
            </button>
            
            <button class="action-btn reply-btn" @click="replyToComment(comment)">
              <svg class="icon" viewBox="0 0 24 24">
                <path d="M20,2H4C2.9,2 2,2.9 2,4V18L6,14H20C21.1,14 22,13.1 22,12V4C22,2.9 21.1,2 20,2M20,12H6L4,14V4H20V12Z"/>
              </svg>
              <span>回复</span>
            </button>
          </div>
          
          <!-- 回复表单 -->
          <div v-if="replyingTo === comment.id" class="reply-form">
            <textarea 
              v-model="replyContent" 
              class="reply-textarea"
              :placeholder="`回复 ${comment.author.name}...`"
              rows="3"
            ></textarea>
            
            <div class="reply-form-actions">
              <button class="cancel-btn" @click="cancelReply">取消</button>
              <button 
                class="submit-reply-btn" 
                :disabled="!replyContent.trim() || submittingReply"
                @click="submitReply(comment.id)"
              >
                {{ submittingReply ? '提交中...' : '回复' }}
              </button>
            </div>
          </div>
          
          <!-- 回复列表 -->
          <div v-if="comment.replies && comment.replies.length > 0" class="replies-list">
            <div 
              v-for="reply in comment.replies" 
              :key="reply.id" 
              class="reply-item"
            >
              <div class="reply-avatar">
                <img :src="reply.author.avatar" :alt="reply.author.name" />
              </div>
              
              <div class="reply-content">
                <div class="reply-author-info">
                  <span class="reply-author-name">{{ reply.author.name }}</span>
                  <span class="reply-to">回复</span>
                  <span class="reply-target">{{ reply.author.name }}</span>
                  <span class="reply-time">{{ formatDate(reply.createdAt) }}</span>
                </div>
                
                <div class="reply-text">{{ reply.content }}</div>
                
                <div class="reply-actions">
                  <button class="action-btn like-btn" :class="{ liked: isLiked(reply.id) }" @click="likeReply(reply.id)">
                    <svg class="icon" viewBox="0 0 24 24">
                      <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z"/>
                    </svg>
                    <span>{{ formatNumber(reply.likeCount) }}</span>
                  </button>
                  
                  <button class="action-btn reply-btn" @click="replyToComment(comment, reply)">
                    <svg class="icon" viewBox="0 0 24 24">
                      <path d="M20,2H4C2.9,2 2,2.9 2,4V18L6,14H20C21.1,14 22,13.1 22,12V4C22,2.9 21.1,2 20,2M20,12H6L4,14V4H20V12Z"/>
                    </svg>
                    <span>回复</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 暂无评论 -->
    <div v-else class="no-comments card">
      <p>暂无评论，快来发表第一条评论吧！</p>
    </div>
    
    <!-- 加载更多 -->
    <div v-if="hasMore" class="load-more">
      <button class="load-more-btn" :disabled="loading" @click="loadMoreComments">
        {{ loading ? '加载中...' : '加载更多评论' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { formatDate, formatNumber } from '../../utils/common';
import axios from 'axios';
import type { Comment } from '../../types/article';
// import { useThemeStore } from '../../stores/theme'; // 暂时未使用

// const themeStore = useThemeStore(); // 暂时未使用

// Props
const props = defineProps<{
  articleId: number;
}>();

// Emits
const emit = defineEmits<{
  (e: 'commentAdded'): void;
}>();

// 响应式数据
const comments = ref<Comment[]>([]);
const commentCount = ref(0);
const commentContent = ref('');
const replyContent = ref('');
const replyingTo = ref<number | null>(null);
const replyingToReply = ref<Comment | null>(null);
const loading = ref(false);
const submitting = ref(false);
const submittingReply = ref(false);
const hasMore = ref(true);
const page = ref(1);
const pageSize = ref(10);
const likedComments = ref<Set<number>>(new Set());

// 当前用户信息
const currentUser = ref({
  id: 1,
  name: '当前用户',
  avatar: 'https://picsum.photos/seed/user1/200/200',
});

// 计算属性
const showComment = computed(() => true); // 暂时硬编码为true

// 方法
const isLiked = (id: number) => {
  return likedComments.value.has(id);
};

// 获取评论列表
const fetchComments = async (pageNum = 1, loadMore = false) => {
  if (loading.value) return;
  
  loading.value = true;
  
  try {
    // 使用API获取评论列表
    // 使用axios代替不存在的API方法
    const res = await axios.get('/api/comments', {
      params: {
        articleId: props.articleId,
        page: pageNum,
        pageSize: pageSize.value
      }
    });
    
    const newComments = res.data.comments || [];
    const total = newComments.length;
    
    if (loadMore) {
      comments.value = [...comments.value, ...newComments];
    } else {
      comments.value = newComments;
    }
    
    commentCount.value = total;
    hasMore.value = comments.value.length < total;
    page.value = pageNum;
  } catch (error) {
    console.error('获取评论失败:', error);
    // 显示错误提示
    alert('获取评论失败，请稍后重试');
  } finally {
    loading.value = false;
  }
};

// 提交评论
const submitComment = async () => {
  if (!commentContent.value.trim() || submitting.value) return;
  
  submitting.value = true;
  
  try {
    // 使用API提交评论
    // 使用axios代替不存在的API方法
    const response = await axios.post('/api/comments', {
      articleId: props.articleId,
      content: commentContent.value.trim()
    });
    const newComment = response.data;
    
    comments.value.unshift(newComment);
    commentCount.value++;
    commentContent.value = '';
    
    emit('commentAdded');
  } catch (error) {
    console.error('提交评论失败:', error);
    // 显示错误提示
    alert('评论提交失败，请稍后重试');
  } finally {
    submitting.value = false;
  }
};

// 回复评论
const replyToComment = (comment: any, reply?: any) => {
  replyingTo.value = comment.id;
  replyingToReply.value = reply || null;
  replyContent.value = '';
  
  // 滚动到回复表单
  setTimeout(() => {
    const formElement = document.querySelector(`.reply-form`);
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, 100);
};

// 取消回复
const cancelReply = () => {
  replyingTo.value = null;
  replyingToReply.value = null;
  replyContent.value = '';
};

// 提交回复
const submitReply = async (commentId: number) => {
  if (!replyContent.value.trim() || submittingReply.value) return;
  
  submittingReply.value = true;
  
  try {
    // 使用API提交回复
    // 使用axios代替不存在的API方法
    const response = await axios.post('/api/comments', {
      articleId: props.articleId,
      content: replyContent.value.trim(),
      parentId: commentId
    });
    const newReply = response.data;
    
    // 更新本地评论列表
    const comment = comments.value.find(c => c.id === commentId);
    if (comment) {
      if (!comment.replies) {
        comment.replies = [];
      }
      comment.replies.push(newReply);
    }
    
    cancelReply();
  } catch (error) {
    console.error('提交回复失败:', error);
    // 显示错误提示
    alert('回复提交失败，请稍后重试');
  } finally {
    submittingReply.value = false;
  }
};

// 点赞评论
const likeComment = async (commentId: number) => {
  if (likedComments.value.has(commentId)) return;
  
  try {
    // 使用API点赞评论
    // 使用axios代替不存在的API方法
    await axios.post(`/api/comments/${commentId}/like`);
    
    // 更新本地状态
    const comment = comments.value.find(c => c.id === commentId);
    if (comment) {
      comment.likeCount++;
      likedComments.value.add(commentId);
    }
  } catch (error) {
    console.error('点赞评论失败:', error);
  }
};

// 点赞回复
const likeReply = async (replyId: number) => {
  if (likedComments.value.has(replyId)) return;
  
  try {
    // 使用API点赞回复
    // likeReply方法暂未实现
    
    // 更新本地状态
    for (const comment of comments.value) {
      if (comment.replies) {
        const reply = comment.replies.find((r: Comment) => r.id === replyId);
        if (reply) {
          reply.likeCount++;
          likedComments.value.add(replyId);
          break;
        }
      }
    }
  } catch (error) {
    console.error('点赞回复失败:', error);
  }
};

// 加载更多评论
const loadMoreComments = () => {
  if (hasMore.value && !loading.value) {
    fetchComments(page.value + 1, true);
  }
};

// 生命周期
onMounted(() => {
  fetchComments();
});
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';

.comment-section {
  margin-top: var(--spacing-xl);
  
  .comment-header {
    margin-bottom: var(--spacing-lg);
    
    .comment-title {
      font-size: var(--font-size-xl);
      color: var(--text-primary);
      font-weight: 600;
    }
  }
  
  // 评论表单
  .comment-form {
    margin-bottom: var(--spacing-lg);
    padding: var(--spacing-lg);
    
    .comment-form-header {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      margin-bottom: var(--spacing-md);
      
      .user-avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        object-fit: cover;
      }
      
      .form-title {
        font-size: var(--font-size-md);
        color: var(--text-primary);
        font-weight: 500;
      }
    }
    
    .comment-form-body {
      
      .comment-textarea {
        width: 100%;
        padding: var(--spacing-md);
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius-medium);
        background-color: var(--bg-secondary);
        color: var(--text-primary);
        font-size: var(--font-size-md);
        line-height: 1.6;
        resize: vertical;
        outline: none;
        min-height: 100px;
        
        &:focus {
          border-color: var(--primary-color);
        }
        
        &::placeholder {
          color: var(--text-light);
        }
      }
      
      .comment-form-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: var(--spacing-md);
        
        .comment-form-tips {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
        }
        
        .submit-btn {
          padding: var(--spacing-sm) var(--spacing-lg);
          background-color: var(--primary-color);
          color: white;
          border: none;
          border-radius: var(--border-radius-medium);
          cursor: pointer;
          font-size: var(--font-size-md);
          transition: background-color var(--transition-fast);
          
          &:hover:not(:disabled) {
            background-color: var(--primary-color-dark);
          }
          
          &:disabled {
            background-color: var(--bg-secondary);
            color: var(--text-light);
            cursor: not-allowed;
          }
        }
      }
    }
  }
  
  // 评论列表
  .comment-list {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-lg);
  }
  
  .comment-item {
    display: flex;
    gap: var(--spacing-md);
    
    .comment-avatar {
      width: 48px;
      height: 48px;
      flex-shrink: 0;
      border-radius: 50%;
      overflow: hidden;
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
    
    .comment-content {
      flex: 1;
    }
    
    .comment-author-info {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      margin-bottom: var(--spacing-xs);
      
      .comment-author-name {
        font-weight: 600;
        color: var(--text-primary);
      }
      
      .comment-time {
        font-size: var(--font-size-xs);
        color: var(--text-secondary);
      }
    }
    
    .comment-text {
      line-height: 1.6;
      color: var(--text-primary);
      margin-bottom: var(--spacing-sm);
      word-break: break-word;
    }
    
    .comment-actions {
      display: flex;
      gap: var(--spacing-lg);
      
      .action-btn {
        display: flex;
        align-items: center;
        gap: var(--spacing-xs);
        padding: var(--spacing-xs) 0;
        background: none;
        border: none;
        color: var(--text-secondary);
        font-size: var(--font-size-sm);
        cursor: pointer;
        transition: color var(--transition-fast);
        
        &:hover {
          color: var(--primary-color);
        }
        
        &.liked {
          color: var(--primary-color);
        }
        
        .icon {
          width: 16px;
          height: 16px;
          fill: currentColor;
        }
      }
    }
    
    // 回复表单
    .reply-form {
      margin-top: var(--spacing-md);
      padding: var(--spacing-md);
      background-color: var(--bg-secondary);
      border-radius: var(--border-radius-medium);
      
      .reply-textarea {
        width: 100%;
        padding: var(--spacing-sm);
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius-medium);
        background-color: var(--bg-primary);
        color: var(--text-primary);
        font-size: var(--font-size-sm);
        line-height: 1.6;
        resize: vertical;
        outline: none;
        min-height: 80px;
        
        &:focus {
          border-color: var(--primary-color);
        }
      }
      
      .reply-form-actions {
        display: flex;
        justify-content: flex-end;
        gap: var(--spacing-sm);
        margin-top: var(--spacing-sm);
        
        .cancel-btn {
          padding: var(--spacing-xs) var(--spacing-md);
          background-color: transparent;
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--border-radius-medium);
          cursor: pointer;
          font-size: var(--font-size-sm);
          transition: all var(--transition-fast);
          
          &:hover {
            border-color: var(--text-secondary);
          }
        }
        
        .submit-reply-btn {
          padding: var(--spacing-xs) var(--spacing-md);
          background-color: var(--primary-color);
          color: white;
          border: none;
          border-radius: var(--border-radius-medium);
          cursor: pointer;
          font-size: var(--font-size-sm);
          transition: background-color var(--transition-fast);
          
          &:hover:not(:disabled) {
            background-color: var(--primary-color-dark);
          }
          
          &:disabled {
            background-color: var(--bg-secondary);
            color: var(--text-light);
            cursor: not-allowed;
          }
        }
      }
    }
    
    // 回复列表
    .replies-list {
      margin-top: var(--spacing-md);
      padding-left: var(--spacing-md);
      border-left: 2px solid var(--border-color);
      display: flex;
      flex-direction: column;
      gap: var(--spacing-md);
    }
  }
  
  // 回复项
  .reply-item {
    display: flex;
    gap: var(--spacing-sm);
    
    .reply-avatar {
      width: 32px;
      height: 32px;
      flex-shrink: 0;
      border-radius: 50%;
      overflow: hidden;
      
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
    
    .reply-content {
      flex: 1;
    }
    
    .reply-author-info {
      display: flex;
      align-items: center;
      gap: var(--spacing-xs);
      margin-bottom: var(--spacing-xs);
      font-size: var(--font-size-sm);
      
      .reply-author-name {
        font-weight: 600;
        color: var(--primary-color);
      }
      
      .reply-to {
        color: var(--text-secondary);
      }
      
      .reply-target {
        color: var(--text-primary);
        font-weight: 500;
      }
      
      .reply-time {
        color: var(--text-secondary);
        font-size: var(--font-size-xs);
      }
    }
    
    .reply-text {
      line-height: 1.6;
      color: var(--text-primary);
      margin-bottom: var(--spacing-xs);
      font-size: var(--font-size-sm);
      word-break: break-word;
    }
    
    .reply-actions {
      display: flex;
      gap: var(--spacing-md);
      
      .action-btn {
        display: flex;
        align-items: center;
        gap: var(--spacing-xs);
        padding: var(--spacing-xs) 0;
        background: none;
        border: none;
        color: var(--text-secondary);
        font-size: var(--font-size-xs);
        cursor: pointer;
        transition: color var(--transition-fast);
        
        &:hover {
          color: var(--primary-color);
        }
        
        &.liked {
          color: var(--primary-color);
        }
        
        .icon {
          width: 14px;
          height: 14px;
          fill: currentColor;
        }
      }
    }
  }
  
  // 暂无评论
  .no-comments {
    padding: var(--spacing-xl);
    text-align: center;
    color: var(--text-secondary);
  }
  
  // 加载更多
  .load-more {
    text-align: center;
    margin-top: var(--spacing-lg);
    
    .load-more-btn {
      padding: var(--spacing-sm) var(--spacing-lg);
      background-color: transparent;
      color: var(--primary-color);
      border: 1px solid var(--primary-color);
      border-radius: var(--border-radius-medium);
      cursor: pointer;
      font-size: var(--font-size-md);
      transition: all var(--transition-fast);
      
      &:hover:not(:disabled) {
        background-color: var(--primary-color);
        color: white;
      }
      
      &:disabled {
        border-color: var(--text-light);
        color: var(--text-light);
        cursor: not-allowed;
      }
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .comment-section {
    .comment-form {
      padding: var(--spacing-md);
    }
    
    .comment-item {
      .comment-avatar {
        width: 40px;
        height: 40px;
      }
    }
  }
}
</style>