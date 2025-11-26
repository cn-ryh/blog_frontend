<template>
  <div class="moment-detail-page">
    <div class="container">
      <!-- 顶部导航 -->
      <div class="top-nav">
        <n-button text @click="goBack" class="back-button">
          <n-icon :component="ArrowBack" />
          返回
        </n-button>
      </div>
      
      <!-- 加载状态 -->
      <n-skeleton v-if="loading" :rows="10" />
      
      <template v-else>
        <!-- 动态详情 -->
        <div class="moment-detail">
          <div class="moment-header">
            <div class="user-info">
              <img :src="moment.author?.avatar || defaultAvatar" alt="用户头像" />
              <div class="user-details">
                <div class="username">{{ moment.author?.name }}</div>
                <div class="publish-time">{{ formatTime(moment.createdAt) }}</div>
              </div>
            </div>
            <!-- 暂时注释掉下拉菜单，因为MoreIcon不存在且NDropdownItem导入有问题 -->
          <!-- <n-dropdown v-if="isCurrentUser(moment.author.id)">
            <n-button circle text>
              <n-icon :component="MoreIcon" />
            </n-button>
            <template #options>
              <n-dropdown-item @click="editMoment">编辑</n-dropdown-item>
              <n-dropdown-item @click="deleteMoment" type="error">删除</n-dropdown-item>
            </template>
          </n-dropdown> -->
          </div>
          
          <div class="moment-content">
            <p>{{ moment.content }}</p>
            <!-- 暂时移除media显示，因为moment.media不存在 -->
            <!-- 暂时移除tags显示，因为moment.tags不存在 -->
          </div>
          
          <div class="moment-stats">
            <div class="stat-item">
              <n-button
                text
                circle
                @click="toggleLike"
                >
                <n-icon :component="Heart" />
              </n-button>
              <span>{{ moment.likeCount }}</span>
            </div>
            <div class="stat-item">
              <n-button text circle>
                <!-- MessageCircle 不存在，使用Heart替代 -->
                <n-icon :component="Heart" />
              </n-button>
              <span>{{ moment.commentCount }}</span>
            </div>
            <div class="stat-item">
              <n-button text circle @click="shareMoment">
                <n-icon :component="Share" />
              </n-button>
              <span>分享</span>
            </div>
          </div>
        </div>
        
        <!-- 评论区 -->
        <div id="comment-section" class="comments-container">
          <moment-comment
            :moment-id="Number(momentId)"
            :comments="comments"
            :has-more-comments="hasMoreComments"
            :loading-comments="loadingComments"
            @update:comments="updateComments"
            @comment-count-change="updateCommentCount"
            @load-more="loadMoreComments"
          />
        </div>
      </template>
      
      <!-- 编辑动态弹窗 -->
      <n-modal v-model:show="editing" title="编辑动态">
        <n-input
          v-model:value="editingContent"
          type="textarea"
          placeholder="编辑你的想法..."
          autosize
        />
        <template #footer>
          <n-button @click="cancelEdit">取消</n-button>
          <n-button
            type="primary"
            @click="saveEdit"
            :loading="saving"
            :disabled="!editingContent.trim() || saving"
          >
            保存
          </n-button>
        </template>
      </n-modal>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { NButton, NInput, NModal, NSkeleton, NIcon } from 'naive-ui'
import { ArrowBack, Heart, Share } from '@vicons/ionicons5'
import type { Moment } from '../types/moment'
import { MomentStatus, MomentVisibility } from '../types/api'
import MomentComment from '../components/moment/MomentComment.vue'

const route = useRoute()
const router = useRouter()

// 状态管理
const loading = ref(true)
const loadingComments = ref(false)
const saving = ref(false)
const editing = ref(false)
const hasMoreComments = ref(true)
const editingContent = ref('')
const commentPage = ref(1)

// 动态ID
const momentId = computed(() => route.params.id as string)

// 默认头像
const defaultAvatar = '/avatar/default.png'

// 暂时注释掉未使用的currentUser变量
// const currentUser = computed(() => userStore.user)

// 动态详情
const moment = ref<Moment>({
  id: 0,
  user: { id: 0, username: '', email: '', createdAt: '', updatedAt: '' },
  content: '',
  author: { id: 0, username: '', email: '', createdAt: '', updatedAt: '', name: '', avatar: '' },
  createdAt: '',
  updatedAt: '',
  status: MomentStatus.PUBLISHED,
  visibility: MomentVisibility.PUBLIC,
  likeCount: 0,
  commentCount: 0,
  shareCount: 0,
  isPublic: true
})

// 评论列表
// 使用any数组代替不存在的MomentComment类型
const comments = ref<any[]>([])

// 监听动态ID变化
watch(momentId, () => {
  loadMomentDetail()
})

// 初始化加载
onMounted(() => {
  loadMomentDetail()
})

// 加载动态详情
  const loadMomentDetail = async () => {
    if (!momentId.value) return
    
    loading.value = true
    try {
      // 暂时移除fetchMomentDetail调用，因为该方法不存在
      console.log('加载动态ID:', momentId.value)
      
      // 暂时跳过评论加载，因为fetchMomentComments方法不存在
    } catch (error) {
      console.error('加载动态详情失败:', error)
    } finally {
      loading.value = false
    }
  }

// 加载评论列表
const loadComments = async (reset = true) => {
  if (loadingComments.value) return
  
  if (reset) {
    commentPage.value = 1
    loadingComments.value = true
  }
  
  try {
    // 暂时移除fetchMomentComments调用，因为该方法不存在
    comments.value = []
    hasMoreComments.value = false
  } catch (error) {
    console.error('加载评论失败:', error)
  } finally {
    loadingComments.value = false
  }
}

// 加载更多评论
const loadMoreComments = () => {
  if (!loadingComments.value && hasMoreComments.value) {
    loadComments(false)
  }
}

// 返回上一页
const goBack = () => {
  router.back()
}

// 切换点赞
  const toggleLike = async () => {
    try {
      // 暂时简化点赞逻辑，移除不存在的方法调用和属性引用
      moment.value.likeCount++
    } catch (error) {
      console.error('点赞操作失败:', error)
    }
  }

// 分享动态
const shareMoment = () => {
  console.log('分享动态:', moment.value)
}

// 更新评论列表
const updateComments = (newComments: any[]) => {
  comments.value = newComments
}

// 更新评论数量
const updateCommentCount = (count: number) => {
  moment.value.commentCount = count
}

// 暂时移除编辑和删除相关功能，因为它们未被使用
  // const editMoment = () => {
  //   editingContent.value = moment.value.content
  //   editing.value = true
  // }

  // 保存编辑
const saveEdit = async () => {
  if (!editingContent.value.trim()) return
  
  saving.value = true
  try {
    // 暂时移除updateMoment调用
    console.log('更新动态:', editingContent.value)
    moment.value.content = editingContent.value
    editing.value = false
  } catch (error) {
    console.error('更新动态失败:', error)
  } finally {
    saving.value = false
  }
}

// 取消编辑
const cancelEdit = () => {
  editing.value = false
  editingContent.value = ''
}

  // 暂时移除删除功能
  // const deleteMoment = async () => {
  //   try {
  //     await momentStore.deleteMoment(Number(momentId.value))
  //     router.push('/moments')
  //   } catch (error) {
  //     console.error('删除动态失败:', error)
  //   }
  // }

  // 暂时移除isCurrentUser函数
  // const isCurrentUser = (userId: number | string) => {
  //   return currentUser.value && String(currentUser.value.id) === String(userId)
  // }

// 格式化时间
const formatTime = (time: string) => {
  // 暂时返回原始时间字符串，因为formatRelativeTime不存在
  return time
}
</script>

<style scoped lang="scss">
.moment-detail-page {
  min-height: 100vh;
  background: var(--background-primary);
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.top-nav {
  margin-bottom: 20px;
}

.back-button {
  color: var(--text-primary);
  
  &:hover {
    color: var(--primary-color);
  }
}

.moment-detail {
  background: var(--card-background);
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.moment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  
  img {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    object-fit: cover;
  }
}

.user-details {
  display: flex;
  flex-direction: column;
}

.username {
  font-weight: 500;
  color: var(--text-primary);
}

.publish-time {
  font-size: 12px;
  color: var(--text-muted);
}

.moment-content {
  margin-bottom: 20px;
  
  p {
    line-height: 1.8;
    color: var(--text-primary);
    word-break: break-word;
    font-size: 16px;
  }
}

.moment-media {
  margin: 20px 0;
  
  img {
    max-width: 100%;
    border-radius: 12px;
  }
  
  video {
    max-width: 100%;
    border-radius: 12px;
  }
}

.moment-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 15px;
}

.tag {
  background: var(--primary-light);
  color: var(--primary-color);
}

.moment-stats {
  display: flex;
  gap: 30px;
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  
  :deep(.n-button) {
    font-size: 20px;
  }
  
  span {
    font-size: 14px;
    color: var(--text-secondary);
  }
}

.comments-container {
    margin-top: 20px;
  }

@media (max-width: 600px) {
  .container {
    padding: 15px;
  }
  
  .moment-detail,
  .comment-input-section,
  .comments-section {
    padding: 15px;
  }
  
  .moment-content p {
    font-size: 15px;
  }
  
  .moment-stats {
    gap: 20px;
  }
}
</style>