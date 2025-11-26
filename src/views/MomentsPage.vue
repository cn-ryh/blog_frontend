<template>
    <div class="moments-page">
        <!-- 页面头部 -->
        <div class="page-header">
            <h1>动态广场</h1>
            <p>发现二次元爱好者的日常分享</p>
        </div>

        <!-- 动态发布框 -->
        <div class="publish-card">
            <div class="user-avatar">
                <img :src="currentUser?.avatar || defaultAvatar" alt="用户头像" />
            </div>
            <div class="publish-content">
                <n-input v-model:value="newMoment.content" type="textarea" placeholder="分享你的想法..." autosize
                    class="publish-input" />
                <div class="publish-actions">
                    <div class="publish-tools">
                        <n-button text circle @click="uploadImage">
                            <!-- ImageIcon 不存在 -->
                        </n-button>
                        <!-- 移除addVideo按钮 -->
                        <!-- 移除addTag按钮 -->
                    </div>
                    <n-button type="primary" @click="publishMoment" :loading="publishing"
                        :disabled="!newMoment.content.trim() || publishing">
                        发布
                    </n-button>
                </div>
            </div>
        </div>

        <!-- 动态列表 -->
        <div class="moments-list">
            <MomentCard v-for="moment in moments" :key="moment.id" :moment="moment" @comment="showCommentInput"
                @edit="editMoment" @delete="deleteMoment" @view="goToDetail" @like="toggleLike" @share="shareMoment" />
        </div>

        <!-- 加载更多 -->
        <div class="load-more">
            <n-button v-if="hasMore" @click="loadMore" :loading="loading" :disabled="loading">
                {{ loading ? '加载中...' : '加载更多' }}
            </n-button>
            <div v-else-if="!loading" class="no-more">没有更多动态了</div>
        </div>

        <!-- 编辑动态弹窗 -->
        <n-modal v-model:show="editing" title="编辑动态">
            <n-input v-model:value="editingMoment.content" type="textarea" placeholder="编辑你的想法..." autosize
                class="edit-input" />
            <template #footer>
                <n-button @click="cancelEdit">取消</n-button>
                <n-button type="primary" @click="saveEdit" :loading="saving"
                    :disabled="!editingMoment.content.trim() || saving">
                    保存
                </n-button>
            </template>
        </n-modal>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { NInput, NButton, NModal } from 'naive-ui'
import { useMomentStore } from '../stores/moment'
import { useUserStore } from '../stores/user'
import type { Moment } from '../types/moment'
import MomentCard from '../components/moment/MomentCard.vue'

const router = useRouter()
const momentStore = useMomentStore()
const userStore = useUserStore()

// 状态管理
const loading = ref(false)
const publishing = ref(false)
const saving = ref(false)
const editing = ref(false)
const hasMore = ref(true)
const commentMomentId = ref<string>('')
// const commentContent = ref('')
const page = ref(1)

// 默认头像
const defaultAvatar = '/avatar/default.png'

// 当前用户
const currentUser = computed(() => userStore.user)

// 动态列表
const moments = computed(() => momentStore.moments)

// 新动态数据
const newMoment = reactive({
    content: '',
    media: null as any,
    tags: []
})

// 编辑中的动态
const editingMoment = reactive({
    id: '',
    content: '',
    media: null as any,
    tags: []
})

// 初始化加载动态
onMounted(() => {
    loadMoments()
})

// 加载动态列表
const loadMoments = async (reset = true) => {
    if (reset) {
      page.value = 1
      hasMore.value = true
    }

    if (!hasMore.value || loading.value) return

    loading.value = true
    try {
      // 使用mock数据加载动态列表
      await momentStore.fetchMoments({ page: page.value, pageSize: 10 })
      
      // 模拟分页，加载5页后停止
      hasMore.value = page.value < 5
      page.value++
    } catch (error) {
      console.error('加载动态失败:', error)
    } finally {
      loading.value = false
    }
  }

// 加载更多
const loadMore = () => {
    if (!loading.value && hasMore.value) {
        loadMoments(false)
    }
}

// 发布动态
const publishMoment = async () => {
    if (!newMoment.content.trim()) return

    publishing.value = true
    try {
        // 使用mock数据模拟发布成功
        // await momentStore.createMoment({
        //       content: newMoment.content
        //   })

        // 清空输入
        newMoment.content = ''
        newMoment.media = null
        newMoment.tags = []

        // 重新加载列表
        loadMoments()
    } catch (error) {
        console.error('发布动态失败:', error)
    } finally {
        publishing.value = false
    }
}

// 编辑动态
const editMoment = (moment: Moment) => {
    editing.value = true
    editingMoment.id = String(moment.id)
    editingMoment.content = moment.content
    // 移除images属性赋值，因为editingMoment对象没有此属性
  }

// 保存编辑
const saveEdit = async () => {
    if (!editingMoment.content.trim()) return

    saving.value = true
    try {
        // 使用mock数据模拟更新成功
        // await momentStore.updateMoment(Number(editingMoment.id), {
        //      content: editingMoment.content
        //  })
        editing.value = false
        loadMoments()
    } catch (error) {
        console.error('更新动态失败:', error)
    } finally {
        saving.value = false
    }
}

// 取消编辑
const cancelEdit = () => {
    editing.value = false
    editingMoment.id = ''
    editingMoment.content = ''
    editingMoment.media = null
    editingMoment.tags = []
}

// 删除动态
const deleteMoment = async (_id: number) => {
    try {
        // 使用mock数据模拟删除成功
        // await momentStore.deleteMoment(_id)
        loadMoments()
    } catch (error) {
        console.error('删除动态失败:', error)
    }
}

// 切换点赞
const toggleLike = async (momentId: number) => {
    try {
        // 使用toggleLikeMoment方法
        await momentStore.toggleLikeMoment(momentId)
    } catch (error) {
        console.error('点赞失败:', error)
    }
}

// 前往详情页
const goToDetail = (id: number) => {
    router.push(`/moments/${Number(id)}`)
}

// 分享动态
const shareMoment = (id: number) => {
      // 分享功能实现
      console.log('分享动态:', id)
  }

// 显示评论输入框
const showCommentInput = (momentId: number) => {
    commentMomentId.value = String(momentId)
}

// submitComment函数已移除，因为模板中使用的是handleComment

// 未使用的函数已移除


// 上传图片
const uploadImage = () => {
    // 图片上传功能实现
    console.log('上传图片')
}

// 移除未使用的uploadVideo函数

// 移除未使用的addTag函数

// 编辑和删除动态的函数暂时移除，因为当前不需要使用
</script>

<style scoped lang="scss">
.moments-page {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
}

.page-header {
    text-align: center;
    margin-bottom: 30px;

    h1 {
        color: var(--primary-color);
        font-size: 32px;
        margin-bottom: 10px;
    }

    p {
        color: var(--text-secondary);
        font-size: 16px;
    }
}

.publish-card {
    background: var(--card-background);
    border-radius: 16px;
    padding: 20px;
    margin-bottom: 20px;
    display: flex;
    gap: 15px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.user-avatar {
    flex-shrink: 0;

    img {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        object-fit: cover;
    }
}

.publish-content {
    flex: 1;
}

.publish-input {
    border-radius: 12px;
    margin-bottom: 10px;

    :deep(.n-input__textarea-el) {
        min-height: 80px;
        resize: none;
    }
}

.publish-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.publish-tools {
    display: flex;
    gap: 10px;

    :deep(.n-button) {
        color: var(--text-secondary);
        font-size: 20px;

        &:hover {
            color: var(--primary-color);
        }
    }
}

.moments-list {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.moment-card {
    background: var(--card-background);
    border-radius: 16px;
    padding: 20px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    transition: transform 0.2s ease;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
    }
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
        width: 40px;
        height: 40px;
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
    margin-bottom: 15px;

    p {
        line-height: 1.6;
        color: var(--text-primary);
        word-break: break-word;
    }
}

.moment-media {
    margin: 15px 0;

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
    margin-top: 10px;
}

.tag {
    background: var(--primary-light);
    color: var(--primary-color);

    &:hover {
        background: var(--primary-hover);
    }
}

.moment-stats {
    display: flex;
    gap: 20px;
    padding: 10px 0;
    border-top: 1px solid var(--border-color);
    border-bottom: 1px solid var(--border-color);
}

.stat-item {
    display: flex;
    align-items: center;
    gap: 5px;
    cursor: pointer;

    :deep(.n-button) {
        font-size: 18px;
    }

    span {
        font-size: 14px;
        color: var(--text-secondary);
    }
}

.moment-comments {
    margin-top: 15px;
}

.comment-item {
    padding: 8px 0;
    font-size: 14px;

    .comment-author {
        font-weight: 500;
        color: var(--text-primary);
    }

    .comment-content {
        color: var(--text-secondary);
    }
}

.comment-input {
    display: flex;
    gap: 10px;
    margin-top: 10px;
}

.comment-toggle {
    width: 100%;
    text-align: center;
    color: var(--primary-color);
}

.load-more {
    text-align: center;
    margin: 30px 0;
}

.no-more {
    color: var(--text-muted);
    font-size: 14px;
}

.edit-input {
    :deep(.n-input__textarea-el) {
        min-height: 100px;
    }
}

@media (max-width: 600px) {
    .moments-page {
        padding: 15px;
    }

    .publish-card,
    .moment-card {
        padding: 15px;
    }

    .moment-stats {
        gap: 15px;
    }
}
</style>