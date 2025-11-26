<template>
    <n-card :bordered="false" class="moment-card">
        <!-- 作者信息 -->
        <div class="moment-header">
            <n-avatar :src="moment.author.avatar" :size="40" class="author-avatar" />
            <div class="author-info">
                <div class="author-name">{{ moment.author.name }}</div>
                <div class="moment-time">{{ formatTime(moment.createdAt) }}</div>
            </div>
            <div class="header-actions">
                <n-dropdown v-if="isCurrentUser" :options="dropdownOptions" placement="top-end"
                    @select="handleDropdownSelect">
                    <n-button circle size="small" type="primary">
                        <n-icon>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="1"></circle>
                        <circle cx="12" cy="5" r="1"></circle>
                        <circle cx="12" cy="19" r="1"></circle>
                    </svg>
                </n-icon>
                    </n-button>
                </n-dropdown>
            </div>
        </div>

        <!-- 动态内容 -->
        <div class="moment-content">
            <div class="moment-text">{{ moment.content }}</div>
        </div>

        <!-- 互动栏 -->
        <div class="moment-actions">
            <div class="action-item" @click="handleLike">
                <n-icon :size="18" class="action-icon" :class="{ 'liked': isLiked }">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </n-icon>
                <span class="action-text">{{ moment.likeCount }}</span>
            </div>
            <div class="action-item" @click="handleComment">
                <n-icon :size="18" class="action-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                </n-icon>
                <span class="action-text">{{ moment.commentCount }}</span>
            </div>
            <MomentShare :moment-id="moment.id" :share-count="moment.shareCount || 0" />
        </div>
    </n-card>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { NCard, NAvatar, NButton, NIcon, NDropdown } from 'naive-ui';
// 使用SVG图标替代vicons
import type { Moment } from '../../types/moment';
import { useUserStore } from '../../stores/user';
import { useMomentStore } from '../../stores/moment';
import MomentShare from './MomentShare.vue';

// Props
interface Props {
    moment: Moment;
}

const props = defineProps<Props>();

// Emits
const emit = defineEmits<{
    comment: [momentId: number];
    edit: [moment: Moment];
    delete: [momentId: number];
    view: [momentId: number];
}>();

// Stores
const userStore = useUserStore();
const momentStore = useMomentStore();

// 响应式数据
const isLiked = ref(false); // moment类型中没有isLiked属性，暂时设为false

// 计算属性
const isCurrentUser = computed(() => {
    return userStore.user?.id === props.moment.author.id;
});

// 由于moment类型中没有media属性，暂时移除相关计算属性
// const mediaUrls = computed(() => {
//     return props.moment.media?.map(m => m.url) || [];
// });

// const displayMedia = computed(() => {
//     // 最多显示9张图片
//     return props.moment.media?.slice(0, 9) || [];
// });

// const hasMoreMedia = computed(() => {
//     return props.moment.media && props.moment.media.length > 9;
// });

const dropdownOptions = [
    { key: 'edit', label: '编辑' },
    { key: 'delete', label: '删除', type: 'negative' as const }
];

// 移除未使用的变量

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

const handleLike = async () => {
    try {
        // 使用store中存在的toggleLikeMoment方法
        await momentStore.toggleLikeMoment(props.moment.id);
        // 由于toggleLikeMoment方法已经更新了likeCount，我们只需要更新本地的isLiked状态
        isLiked.value = !isLiked.value;
    } catch (error) {
        console.error('点赞/取消点赞失败:', error);
    }
};

const handleComment = () => {
    emit('comment', props.moment.id);
};

// 移除未使用的handleShare函数

const handleDropdownSelect = (key: string) => {
    if (key === 'edit') {
        emit('edit', props.moment);
    } else if (key === 'delete') {
        emit('delete', props.moment.id);
    }
};

// 移除对不存在属性的监听
// watch(() => props.moment.isLiked, (newVal) => {
//     isLiked.value = newVal || false;
// });
</script>

<style scoped>
.moment-card {
    margin-bottom: 20px;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    transition: box-shadow 0.3s ease;
}

.moment-card:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.moment-header {
    display: flex;
    align-items: center;
    padding-bottom: 12px;
    cursor: pointer;
}

.moment-header:hover .author-name {
    color: var(--primary-color);
}

.author-avatar {
    margin-right: 12px;
}

.author-info {
    flex: 1;
}

.author-name {
    font-weight: 600;
    font-size: 16px;
    margin-bottom: 4px;
    transition: color 0.2s;
}

.moment-time {
    font-size: 13px;
    color: var(--text-secondary-color);
}

.moment-content {
    margin-bottom: 16px;
}

.moment-text {
    font-size: 16px;
    line-height: 1.6;
    margin-bottom: 12px;
    white-space: pre-wrap;
    word-break: break-word;
}

.moment-media {
    margin-bottom: 12px;
}

.single-media {
    width: 100%;
    border-radius: 8px;
    overflow: hidden;
}

.media-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
    border-radius: 8px;
    overflow: hidden;
}

.media-item {
    position: relative;
    padding-bottom: 100%;
    overflow: hidden;
    cursor: pointer;
}

.media-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.media-item:hover .media-image {
    transform: scale(1.05);
}

.more-overlay {
    position: relative;
}

.more-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: rgba(0, 0, 0, 0.6);
    color: white;
    font-size: 24px;
    font-weight: bold;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.moment-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 8px;
}

.moment-tag {
    cursor: pointer;
    transition: all 0.2s;
}

.moment-tag:hover {
    background-color: var(--primary-color);
    color: white;
}

.moment-actions {
    display: flex;
    border-top: 1px solid var(--border-color);
    padding-top: 12px;
}

.action-item {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 8px;
    border-radius: 4px;
    transition: background-color 0.2s;
}

.action-item:hover {
    background-color: var(--hover-color);
}

.action-icon {
    margin-right: 6px;
}

.action-text {
    font-size: 14px;
    color: var(--text-secondary-color);
}

.liked {
    fill: var(--error-color);
    color: var(--error-color);
}

.liked+.action-text {
    color: var(--error-color);
}

:deep(.n-dropdown-menu__item_type_negative) {
    color: var(--error-color);
}

:deep(.n-dropdown-menu__item_type_negative:hover) {
    background-color: var(--error-color-light);
}
</style>