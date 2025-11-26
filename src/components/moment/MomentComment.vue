<template>
    <div class="moment-comment">
        <!-- 评论输入框 -->
        <div class="comment-input-section" id="comment-section">
            <n-avatar :src="currentUser?.avatar" :size="40" class="comment-avatar" />
            <div class="comment-input-wrapper">
                <n-input type="textarea" placeholder="写下你的评论..." :rows="3" v-model:value="commentContent"
                    :disabled="!isAuthenticated" @keyup.enter.ctrl="submitComment" />
                <div class="comment-actions">
                    <span class="comment-hint">Ctrl + Enter 快速评论</span>
                    <n-button type="primary" :disabled="!commentContent.trim() || !isAuthenticated"
                        @click="submitComment">
                        发表评论
                    </n-button>
                </div>
            </div>
        </div>

        <!-- 评论统计 -->
        <div class="comments-header" v-if="comments.length > 0">
            <h3>{{ comments.length }} 条评论</h3>
            <n-select v-model:value="sortBy" :options="sortOptions" size="small" @update:value="handleSort" />
        </div>

        <!-- 评论列表 -->
        <div class="comments-list">
            <div v-for="comment in sortedComments" :key="comment.id" class="comment-item">
                <n-avatar :src="comment.author.avatar" :size="32" class="comment-avatar" />
                <div class="comment-content-wrapper">
                    <div class="comment-header">
                        <span class="comment-author">{{ comment.author.name }}</span>
                        <span class="comment-time">{{ formatTime(comment.createdAt) }}</span>
                        <div class="comment-actions-small" v-if="isCommentOwner(comment.author.id)">
                            <n-dropdown :options="commentDropdownOptions"
                                @select="(key) => handleCommentAction(key, comment.id)" size="small">
                                <n-button circle size="small" text>
                                    <n-icon>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                            viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                            stroke-linecap="round" stroke-linejoin="round">
                                            <circle cx="12" cy="12" r="1"></circle>
                                            <circle cx="12" cy="5" r="1"></circle>
                                            <circle cx="12" cy="19" r="1"></circle>
                                        </svg>
                                    </n-icon>
                                </n-button>
                            </n-dropdown>
                        </div>
                    </div>
                    <div class="comment-text">{{ comment.content }}</div>
                    <div class="comment-interactions">
                        <span class="comment-like" @click="handleLike(comment)">
                            <n-icon :size="16">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round">
                                    <path
                                        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z">
                                    </path>
                                </svg>
                            </n-icon>
                            <span>{{ comment.likeCount || 0 }}</span>
                        </span>
                        <span class="comment-reply" @click="replyToComment(comment)">
                            <n-icon :size="16">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                    stroke-linejoin="round">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                                </svg>
                            </n-icon>
                            <span>回复</span>
                        </span>
                    </div>

                    <!-- 回复列表 -->
                    <div v-if="comment.replies && comment.replies.length > 0" class="replies-list">
                        <div v-for="reply in comment.replies" :key="reply.id" class="reply-item">
                            <n-avatar :src="reply.author.avatar" :size="24" class="reply-avatar" />
                            <div class="reply-content-wrapper">
                                <div class="reply-header">
                                    <span class="reply-author">{{ reply.author.username }}</span>
                                    <span class="reply-time">{{ formatTime(reply.createdAt) }}</span>
                                    <div class="comment-actions-small" v-if="isCommentOwner(reply.author.id)">
                                        <n-dropdown :options="commentDropdownOptions"
                                            @select="(key) => handleCommentAction(key, reply.id)" size="small">
                                            <n-button circle size="small" text>
                                                <n-icon><more-vertical /></n-icon>
                                            </n-button>
                                        </n-dropdown>
                                    </div>
                                </div>
                                <div class="reply-text">
                                    <span v-if="reply.parentId && reply.replyToUser">
                                        <span class="reply-to">@{{ reply.replyToUser.username }} </span>
                                    </span>
                                    {{ reply.content }}
                                </div>
                                <div class="comment-interactions">
                                    <span class="comment-like" @click="handleLike(reply)">
                                        <n-icon :size="16">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"
                                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                                stroke-linecap="round" stroke-linejoin="round">
                                                <path
                                                    d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z">
                                                </path>
                                            </svg>
                                        </n-icon>
                                        <span>{{ reply.likeCount || 0 }}</span>
                                    </span>
                                    <span class="comment-reply" @click="replyToComment(reply)">
                                        <n-icon :size="14">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"
                                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                                stroke-linecap="round" stroke-linejoin="round">
                                                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z">
                                                </path>
                                            </svg>
                                        </n-icon>
                                        <span>回复</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- 回复输入框 -->
                    <div v-if="replyingToCommentId === comment.id" class="reply-input-wrapper">
                        <n-input type="textarea"
                            :placeholder="replyingToReplyId ? '回复评论...' : `回复 ${comment.author.name}...`" :rows="2"
                            v-model:value="replyContent" @keyup.enter.ctrl="submitReply" />
                        <div class="reply-actions">
                            <n-button text variant="ghost" @click="cancelReply">取消</n-button>
                            <n-button type="primary" :disabled="!replyContent.trim()" size="small" @click="submitReply">
                                回复
                            </n-button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 加载更多评论 -->
            <div class="load-more-comments" v-if="hasMoreComments">
                <n-button variant="ghost" @click="loadMoreComments" :loading="loadingComments">
                    {{ loadingComments ? '加载中...' : '加载更多评论' }}
                </n-button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { NInput, NButton, NAvatar, NDropdown, NIcon, NSelect } from 'naive-ui';
import { useUserStore } from '../../stores/user';
import { useMomentStore } from '../../stores/moment';
import type { MomentComment } from '../../types/moment';

// Props
interface Props {
    momentId: number;
    comments: (MomentComment & { replies?: any[] })[];
    hasMoreComments?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    hasMoreComments: false
});

// Emits
const emit = defineEmits<{
    'update:comments': [comments: (MomentComment & { replies?: any[] })[]];
    'comment-count-change': [count: number];
}>();

// Stores
const userStore = useUserStore();
const momentStore = useMomentStore();

// 响应式数据
const commentContent = ref('');
const replyContent = ref('');
const replyingToCommentId = ref<number | null>(null);
const replyingToReplyId = ref<number | null>(null);
const replyingToUser = ref<{ id: number; username: string } | null>(null);
const loadingComments = ref(false);
const sortBy = ref('time-desc');

// 计算属性
const isAuthenticated = computed(() => userStore.isAuthenticated);
const currentUser = computed(() => userStore.user);

const sortedComments = computed(() => {
    const comments = [...props.comments];

    switch (sortBy.value) {
        case 'time-desc':
            return comments.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        case 'time-asc':
            return comments.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        case 'likes-desc':
            return comments.sort((a, b) => (b.likeCount || 0) - (a.likeCount || 0));
        default:
            return comments;
    }
});

const sortOptions = [
    { label: '最新', value: 'time-desc' },
    { label: '最早', value: 'time-asc' },
    { label: '热门', value: 'likes-desc' }
];

const commentDropdownOptions = [
    { key: 'delete', label: '删除', type: 'negative' as const }
];

// 方法
const formatTime = (timeString: string) => {
    const now = new Date();
    const past = new Date(timeString);
    const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

    if (diffInSeconds < 60) {
        return `${diffInSeconds}秒前`;
    } else if (diffInSeconds < 3600) {
        return `${Math.floor(diffInSeconds / 60)}分钟前`;
    } else if (diffInSeconds < 86400) {
        return `${Math.floor(diffInSeconds / 3600)}小时前`;
    } else if (diffInSeconds < 604800) {
        return `${Math.floor(diffInSeconds / 86400)}天前`;
    } else {
        return past.toLocaleDateString('zh-CN');
    }
};

const isCommentOwner = (authorId: number) => {
    return currentUser.value?.id === authorId;
};

const submitComment = async () => {
    if (!commentContent.value.trim() || !isAuthenticated.value) return;

    try {
        // 使用store中存在的addComment方法
        await momentStore.addComment(props.momentId, {
            content: commentContent.value.trim()
        });

        // 模拟成功后刷新评论列表
        // 实际项目中应该由后端返回新评论数据
        emit('comment-count-change', props.comments.length + 1);

        // 清空输入框
        commentContent.value = '';
    } catch (error) {
        console.error('发表评论失败:', error);
    }
};

const replyToComment = (comment: MomentComment | any) => {
    if (!isAuthenticated.value) return;

    replyingToCommentId.value = comment.parentId || comment.id;
    replyingToReplyId.value = 'parentId' in comment ? comment.id : null;
    replyingToUser.value = {
        id: comment.author.id,
        username: comment.author.username
    };
    replyContent.value = '';
};

const cancelReply = () => {
    replyingToCommentId.value = null;
    replyingToReplyId.value = null;
    replyingToUser.value = null;
    replyContent.value = '';
};

const submitReply = async () => {
    if (!replyContent.value.trim() || !replyingToCommentId.value) return;

    try {
        const replyData = {
            content: replyContent.value.trim(),
            momentId: props.momentId,
            parentId: replyingToReplyId.value || replyingToCommentId.value,
            replyToUserId: replyingToUser.value?.id
        };

        // 使用store中存在的addComment方法
        await momentStore.addComment(props.momentId, replyData);

        // 模拟成功后刷新评论列表
        // 实际项目中应该由后端返回新回复数据
        emit('comment-count-change', props.comments.length + 1);

        // 清空回复框
        cancelReply();
    } catch (error) {
        console.error('回复评论失败:', error);
    }
};

const handleLike = async (comment: MomentComment | any) => {
    try {
        if (comment.isLiked) {
            // 正确调用unlikeComment方法，传入momentId和commentId
            await momentStore.unlikeComment(props.momentId, comment.id);
            comment.likeCount = (comment.likeCount || 0) - 1;
        } else {
            // 正确调用likeComment方法，传入momentId和commentId
            await momentStore.likeComment(props.momentId, comment.id);
            comment.likeCount = (comment.likeCount || 0) + 1;
        }
        comment.isLiked = !comment.isLiked;
    } catch (error) {
        console.error('点赞/取消点赞评论失败:', error);
    }
};

const handleCommentAction = async (key: string, commentId: number) => {
    if (key === 'delete') {
        try {
            // 调用正确的deleteComment方法，传入momentId和commentId
            await momentStore.deleteComment(props.momentId, commentId);

            // 更新评论列表
            const updatedComments = props.comments.filter(c => c.id !== commentId);
            emit('update:comments', updatedComments);
            emit('comment-count-change', updatedComments.length);
        } catch (error) {
            console.error('删除评论失败:', error);
        }
    }
};

const loadMoreComments = async () => {
    if (loadingComments.value) return;

    loadingComments.value = true;
    try {
        // 使用store中存在的fetchComments方法，暂时返回空数组
        const moreComments = await momentStore.fetchComments(props.momentId);
        // 模拟分页，实际上应该由后端处理

        if (moreComments.length > 0) {
            emit('update:comments', [...props.comments, ...moreComments]);
        }
    } catch (error) {
        console.error('加载更多评论失败:', error);
    } finally {
        loadingComments.value = false;
    }
};

const handleSort = () => {
    // 排序逻辑已在computed属性中处理
};
</script>

<style scoped>
.moment-comment {
    margin-top: 20px;
}

.comment-input-section {
    display: flex;
    gap: 12px;
    margin-bottom: 24px;
    padding: 16px;
    background-color: var(--background-color);
    border-radius: 8px;
}

.comment-avatar {
    flex-shrink: 0;
}

.comment-input-wrapper {
    flex: 1;
}

.comment-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 8px;
}

.comment-hint {
    font-size: 12px;
    color: var(--text-secondary-color);
}

.comments-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--border-color);
}

.comments-header h3 {
    font-size: 18px;
    font-weight: 600;
    margin: 0;
}

.comments-list {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.comment-item {
    display: flex;
    gap: 12px;
}

.comment-content-wrapper {
    flex: 1;
}

.comment-header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;
}

.comment-author {
    font-weight: 600;
    font-size: 14px;
}

.comment-time {
    font-size: 12px;
    color: var(--text-secondary-color);
}

.comment-actions-small {
    margin-left: auto;
}

.comment-text {
    font-size: 14px;
    line-height: 1.6;
    margin-bottom: 8px;
    word-break: break-word;
}

.comment-interactions {
    display: flex;
    gap: 16px;
}

.comment-like,
.comment-reply {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    color: var(--text-secondary-color);
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 4px;
    transition: all 0.2s;
}

.comment-like:hover,
.comment-reply:hover {
    background-color: var(--hover-color);
}

.comment-like.liked {
    color: var(--error-color);
}

.comment-like.liked .n-icon {
    fill: var(--error-color);
    color: var(--error-color);
}

/* 回复样式 */
.replies-list {
    margin-top: 16px;
    margin-left: 44px;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.reply-item {
    display: flex;
    gap: 8px;
}

.reply-avatar {
    flex-shrink: 0;
}

.reply-content-wrapper {
    flex: 1;
}

.reply-header {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 4px;
}

.reply-author {
    font-weight: 600;
    font-size: 13px;
}

.reply-time {
    font-size: 11px;
    color: var(--text-secondary-color);
}

.reply-text {
    font-size: 13px;
    line-height: 1.5;
    margin-bottom: 6px;
    word-break: break-word;
}

.reply-to {
    color: var(--primary-color);
}

.reply-input-wrapper {
    margin-top: 12px;
    margin-left: 44px;
}

.reply-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 8px;
}

.load-more-comments {
    display: flex;
    justify-content: center;
    margin-top: 20px;
    padding: 16px;
}

/* 响应式设计 */
@media (max-width: 768px) {
    .replies-list {
        margin-left: 0;
    }

    .reply-input-wrapper {
        margin-left: 0;
    }
}
</style>