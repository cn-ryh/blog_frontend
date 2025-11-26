<template>
    <div :class="['user-avatar', avatarClass]" :style="avatarStyle" @click="onClick">
        <img v-if="src" :src="src" :alt="alt || name || 'User Avatar'"
            :class="['avatar-img', { 'avatar-loading': loading }]" @error="onError" @load="onLoad" />

        <div v-else :class="['avatar-placeholder', placeholderClass]">
            <!-- 显示用户名称的首字母 -->
            <span v-if="name" class="avatar-letter">{{ getInitials(name) }}</span>

            <!-- 显示默认图标 -->
            <n-icon v-else :size="placeholderIconSize">
                <Person />
            </n-icon>
        </div>

        <!-- 在线状态指示器 -->
        <div v-if="showStatus" :class="['status-indicator', `status-${status}`]"></div>

        <!-- 编辑按钮 -->
        <div v-if="editable" class="edit-indicator" @click.stop="onEdit">
            <n-icon :size="16">
                <Create />
            </n-icon>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
// 不再使用主题store
// import { useThemeStore } from '../stores/theme';
// 使用SVG图标替代vicons
import { NIcon } from 'naive-ui';
import { Person, Create } from '@vicons/ionicons5';

// Props定义
const props = defineProps<{
    // 头像图片地址
    src?: string;

    // 用户名称
    name?: string;

    // 头像大小
    size?: number | 'small' | 'medium' | 'large' | 'xlarge';

    // 头像形状
    shape?: 'circle' | 'square' | 'rounded';

    // 是否可点击
    clickable?: boolean;

    // 是否可编辑
    editable?: boolean;

    // 是否显示在线状态
    showStatus?: boolean;

    // 在线状态
    status?: 'online' | 'offline' | 'busy' | 'away';

    // 自定义类名
    class?: string;

    // 自定义样式
    style?: Record<string, string>;

    // 替代文本
    alt?: string;

    // 二次元风格（特殊边框效果）
    animeStyle?: boolean;
}>();

// Emits定义
const emit = defineEmits<{
    (e: 'click'): void;
    (e: 'edit'): void;
    (e: 'error'): void;
    (e: 'load'): void;
}>();

// 响应式数据
const loading = ref(false);
const imageError = ref(false);

// 不再使用主题store

// 计算属性
const avatarClass = computed(() => {
    const classes: string[] = [];

    // 添加自定义类名
    if (props.class) {
        classes.push(props.class);
    }

    // 添加形状类名
    if (props.shape) {
        classes.push(`shape-${props.shape}`);
    }

    // 添加尺寸类名
    if (typeof props.size === 'string') {
        classes.push(`size-${props.size}`);
    }

    // 添加可点击类名
    if (props.clickable) {
        classes.push('clickable');
    }

    // 添加二次元风格类名
    if (props.animeStyle) {
        classes.push('anime-style');
    }

    return classes;
});

const avatarStyle = computed(() => {
    const style: Record<string, string> = {};

    // 设置尺寸
    const sizeMap = {
        small: '32px',
        medium: '48px',
        large: '64px',
        xlarge: '96px'
    };

    let sizeValue = '48px'; // 默认中等大小

    if (typeof props.size === 'number') {
        sizeValue = `${props.size}px`;
    } else if (props.size && sizeMap[props.size]) {
        sizeValue = sizeMap[props.size];
    }

    style.width = sizeValue;
    style.height = sizeValue;

    // 设置形状
    if (props.shape === 'circle') {
        style.borderRadius = '50%';
    } else if (props.shape === 'rounded') {
        style.borderRadius = '8px';
    } else {
        style.borderRadius = '0';
    }

    // 合并自定义样式
    if (props.style) {
        Object.assign(style, props.style);
    }

    return style;
});

const placeholderClass = computed(() => {
    const classes: string[] = [];

    // 根据名称生成颜色类名（确保同一用户始终使用相同颜色）
    if (props.name) {
        const colorIndex = generateColorIndex(props.name);
        classes.push(`color-${colorIndex}`);
    }

    return classes;
});

const placeholderIconSize = computed(() => {
    const sizeMap = {
        small: 16,
        medium: 24,
        large: 32,
        xlarge: 48
    };

    if (typeof props.size === 'number') {
        return props.size * 0.5; // 图标大小为头像的一半
    } else if (props.size && sizeMap[props.size]) {
        return sizeMap[props.size];
    }

    return 24; // 默认大小
});

// 方法
const getInitials = (name: string): string => {
    if (!name) return '';

    // 处理中文名称（取最后一个字）
    if (/^[\u4e00-\u9fa5]+$/.test(name)) {
        return name.slice(-1);
    }

    // 处理英文名称（取首字母）
    const words = name.trim().split(' ');
    if (words.length > 1) {
        return (words[0]?.[0] || '') + (words[words.length - 1]?.[0] || '');
    }

    return name.charAt(0).toUpperCase();
};

const generateColorIndex = (name: string): number => {
    if (!name) return 0;

    // 简单的哈希函数生成颜色索引
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }

    // 返回0-7之间的索引
    return Math.abs(hash % 8);
};

const onError = () => {
    loading.value = false;
    imageError.value = true;
    emit('error');
};

const onLoad = () => {
    loading.value = false;
    imageError.value = false;
    emit('load');
};

const onClick = () => {
    if (props.clickable) {
        emit('click');
    }
};

const onEdit = () => {
    emit('edit');
};

// 暴露方法给父组件
defineExpose({
    onClick,
    onEdit,
    getInitials
});
</script>

<style scoped lang="scss">
// 定义必要的SASS变量
$border-radius: 8px;
$border-radius-full: 9999px;
$border-width: 1px;
$border-color: #EEEEEE;
$shadow-light: 0 2px 4px rgba(0, 0, 0, 0.1);
$breakpoint-sm: 576px; // 移动端断点

.user-avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    background-color: var(--background-placeholder);
    transition: all 0.3s ease;

    // 图片样式
    .avatar-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: opacity 0.3s ease;

        &.avatar-loading {
            opacity: 0.5;
        }
    }

    // 占位符样式
    .avatar-placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff;
        font-weight: 600;
        font-size: 16px;

        .avatar-letter {
            font-size: 14px;
            /* 固定字体大小 */
            user-select: none;
        }
    }

    // 状态指示器
    .status-indicator {
        position: absolute;
        bottom: 0;
        right: 0;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        border: 2px solid var(--status-border);
        transition: all 0.2s ease;

        &.status-online {
            background-color: #67C23A;
        }

        &.status-offline {
            background-color: #909399;
        }

        &.status-busy {
            background-color: #F56C6C;
        }

        &.status-away {
            background-color: #E6A23C;
        }
    }

    // 编辑指示器
    .edit-indicator {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background-color: rgba(0, 0, 0, 0.6);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 4px;
        font-size: 12px;
        cursor: pointer;
        opacity: 0;
        transition: opacity 0.2s ease;
    }

    // 可点击样式
    &.clickable {
        cursor: pointer;

        &:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);

            .edit-indicator {
                opacity: 1;
            }
        }
    }

    // 形状样式
    &.shape-circle {
        border-radius: 50%;
    }

    &.shape-rounded {
        border-radius: $border-radius;
    }

    &.shape-square {
        border-radius: 0;
    }

    // 尺寸样式
    &.size-small {
        width: 32px;
        height: 32px;

        .avatar-placeholder {
            font-size: 14px;
        }
    }

    &.size-medium {
        width: 48px;
        height: 48px;

        .avatar-placeholder {
            font-size: 20px;
        }
    }

    &.size-large {
        width: 64px;
        height: 64px;

        .avatar-placeholder {
            font-size: 24px;
        }
    }

    &.size-xlarge {
        width: 96px;
        height: 96px;

        .avatar-placeholder {
            font-size: 36px;
        }
    }

    // 二次元风格
    &.anime-style {
        border: 2px solid var(--primary-color);
        box-shadow: 0 0 8px var(--primary-light);

        &:hover {
            box-shadow: 0 0 16px var(--primary-light);
        }
    }

    // 占位符颜色
    .avatar-placeholder {
        &.color-0 {
            background-color: #FF6B6B;
        }

        &.color-1 {
            background-color: #4ECDC4;
        }

        &.color-2 {
            background-color: #45B7D1;
        }

        &.color-3 {
            background-color: #F8B195;
        }

        &.color-4 {
            background-color: #C06C84;
        }

        &.color-5 {
            background-color: #6C5CE7;
        }

        &.color-6 {
            background-color: #A29BFE;
        }

        &.color-7 {
            background-color: #00B894;
        }
    }

    // 主题适配
    &.dark-theme {
        --background-placeholder: var(--dark-background-3);
        --status-border: var(--dark-background-2);
        --primary-color: var(--dark-primary);
        --primary-light: var(--dark-primary-light);
    }

    &.light-theme {
        --background-placeholder: var(--light-background-3);
        --status-border: var(--light-background-2);
        --primary-color: var(--light-primary);
        --primary-light: var(--light-primary-light);
    }
}

// 计算字体大小的辅助样式
:deep(.avatar-letter) {
    font-size: 16px;
    /* 固定字体大小 */
}

// 响应式设计
@media (max-width: $breakpoint-sm) {
    .user-avatar {
        .status-indicator {
            width: 10px;
            height: 10px;
            border-width: 1.5px;
        }

        .edit-indicator {
            padding: 2px;

            :deep(.n-icon) {
                font-size: 12px;
            }
        }
    }
}
</style>