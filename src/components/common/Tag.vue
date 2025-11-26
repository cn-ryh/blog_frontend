<template>
    <router-link v-if="to" :to="to" class="custom-tag" :class="['tag-link', tagClass]" :style="tagStyle"
        @click="onClick">
        <span v-if="content">{{ content }}</span>
        <slot v-else></slot>
        <span v-if="count" class="tag-count">{{ count }}</span>
    </router-link>

    <span v-else class="custom-tag" :class="['tag-span', tagClass]" :style="tagStyle" @click="onClick">
        <span v-if="content">{{ content }}</span>
        <slot v-else></slot>
        <span v-if="count" class="tag-count">{{ count }}</span>
        <span v-if="closable && !disabled" class="tag-close" @click.stop="onClose">&times;</span>
    </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

// Props定义
const props = defineProps<{
    // 标签内容
    content?: string;

    // 标签类型
    type?: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'default';

    // 是否可关闭
    closable?: boolean;

    // 是否禁用
    disabled?: boolean;

    // 是否圆角
    round?: boolean;

    // 标签大小
    size?: 'small' | 'medium' | 'large';

    // 路由链接
    to?: string;

    // 文章数量（可选，用于标签统计）
    count?: number;

    // 自定义类名
    class?: string;

    // 自定义样式
    style?: Record<string, string>;

    // 是否使用Naive UI的标签组件
    naive?: boolean;

    // 标签对象（直接传入标签数据）
    tag?: string;
}>();

// Emits定义
const emit = defineEmits<{
    (e: 'close', event: MouseEvent): void;
    (e: 'click', event: MouseEvent): void;
}>();

// 不再使用主题store

// 移除对Naive UI的支持，简化计算属性

const tagClass = computed(() => {
    const classes: string[] = [];

    // 添加自定义类名
    if (props.class) {
        classes.push(props.class);
    }

    // 添加尺寸类名
    if (props.size) {
        classes.push(`size-${props.size}`);
    }

    return classes;
});

const tagStyle = computed(() => {
    const style: Record<string, string> = {};

    // 如果是自定义标签样式且不是Naive UI标签
    if (!props.naive) {
        // 根据类型设置颜色
        const colors = {
            primary: '#0066cc',
            success: '#67C23A',
            warning: '#E6A23C',
            error: '#F56C6C',
            info: '#909399',
            default: '#666666'
        };

        const bgColors = {
            primary: '#e6f0ff',
            success: 'rgba(103, 194, 58, 0.1)',
            warning: 'rgba(230, 162, 60, 0.1)',
            error: 'rgba(245, 108, 108, 0.1)',
            info: 'rgba(144, 147, 153, 0.1)',
            default: '#f0f0f0'
        };

        const color = colors[props.type || 'primary'];
        const bgColor = bgColors[props.type || 'primary'];

        style.color = color;
        style.backgroundColor = bgColor;
        style.borderColor = color;

        // 圆角设置
        if (props.round) {
            style.borderRadius = '16px';
        }

        // 尺寸设置
        switch (props.size) {
            case 'small':
                style.padding = '2px 8px';
                style.fontSize = '12px';
                break;
            case 'large':
                style.padding = '6px 12px';
                style.fontSize = '16px';
                break;
            default:
                style.padding = '4px 10px';
                style.fontSize = '14px';
        }
    }

    // 合并自定义样式
    if (props.style) {
        Object.assign(style, props.style);
    }

    return style;
});

// 方法
const onClose = (event: MouseEvent) => {
    emit('close', event);
};

const onClick = (event: MouseEvent) => {
    emit('click', event);
};

// 暴露方法给父组件
defineExpose({
    onClick,
    onClose
});
</script>

<style scoped lang="scss">
// 定义必要的SASS变量
$border-radius: 8px;
$breakpoint-sm: 576px; // 移动端断点
$text-xs: 12px; // 超小字体
$text-md: 14px; // 中等字体

// 直接使用CSS变量，避免@import警告

.custom-tag {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    border: 1px solid;
    border-radius: $border-radius;
    transition: all 0.2s ease;
    text-decoration: none;
    font-weight: 500;
    cursor: pointer;
    user-select: none;

    &:hover:not(.disabled) {
        transform: translateY(-1px);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    &.disabled {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
    }

    &.tag-link {

        // 路由标签特有样式
        &:hover {
            text-decoration: none;
        }
    }

    &.tag-span {
        // 普通标签特有样式
        cursor: default;
    }

    // 尺寸变体
    &.size-small {
        font-size: $text-xs;
    }

    &.size-large {
        font-size: $text-md;
    }

    // 主题变体
    &.dark-theme {
        &:hover:not(.disabled) {
            background-color: var(--dark-primary-light-hover);
        }
    }

    &.light-theme {
        &:hover:not(.disabled) {
            background-color: var(--light-primary-light-hover);
        }
    }
}

// 统计数量样式
.count-badge {
    background-color: #f0f0f0;
    color: #666;
    font-size: $text-xs;
    padding: 0 6px;
    border-radius: 10px;
    margin-left: 4px;
    font-weight: 400;
}

// 响应式设计
@media (max-width: $breakpoint-sm) {
    .custom-tag {
        font-size: $text-xs;
        padding: 2px 8px;
    }
}
</style>