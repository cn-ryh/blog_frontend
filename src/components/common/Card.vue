<template>
    <div :class="['custom-card', cardClass]" :style="cardStyle">
        <!-- 卡片头部 -->
        <div v-if="title || $slots.header" class="card-header">
            <div v-if="title" class="card-title">{{ title }}</div>
            <div v-if="$slots.header" class="card-header-slot">
                <slot name="header"></slot>
            </div>
            <div v-if="closable" class="card-close" @click="onClose">
                <n-icon>
                    <Close />
                </n-icon>
            </div>
        </div>

        <!-- 卡片内容 -->
        <div class="card-content">
            <slot></slot>
        </div>

        <!-- 卡片底部 -->
        <div v-if="$slots.footer" class="card-footer">
            <slot name="footer"></slot>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
// import { useThemeStore } from '../stores/theme';
// 使用SVG图标替代vicons
import { NIcon } from 'naive-ui';
import { Close } from '@vicons/ionicons5';

// Props定义
const props = defineProps<{
    // 卡片标题
    title?: string;

    // 是否可关闭
    closable?: boolean;

    // 是否带有边框
    bordered?: boolean;

    // 是否带有阴影
    shadow?: boolean | 'hover';

    // 卡片圆角
    radius?: 'small' | 'medium' | 'large';

    // 卡片高度
    height?: string | number;

    // 卡片宽度
    width?: string | number;

    // 是否有背景
    backgrounded?: boolean;

    // 自定义类名
    class?: string;

    // 自定义样式
    style?: Record<string, string>;

    // 二次元风格装饰
    animeStyle?: boolean;
}>();

// Emits定义
const emit = defineEmits<{
    (e: 'close'): void;
}>();

// 不再使用主题store

// 计算属性
const cardClass = computed(() => {
    const classes: string[] = [];

    // 添加自定义类名
    if (props.class) {
        classes.push(props.class);
    }

    // 添加特殊样式类名
    if (props.bordered) classes.push('bordered');
    if (props.shadow) classes.push(`shadow-${props.shadow}`);
    if (props.radius) classes.push(`radius-${props.radius}`);
    if (props.animeStyle) classes.push('anime-style');
    if (!props.backgrounded) classes.push('no-background');

    return classes;
});

const cardStyle = computed(() => {
    const style: Record<string, string> = {};

    // 设置基础样式
    if (props.backgrounded) {
        style.backgroundColor = '#ffffff';
    } else {
        style.backgroundColor = 'transparent';
    }

    // 设置尺寸
    if (props.height !== undefined) {
        style.height = typeof props.height === 'number' ? `${props.height}px` : props.height;
    }

    if (props.width !== undefined) {
        style.width = typeof props.width === 'number' ? `${props.width}px` : props.width;
    }

    // 设置圆角
    const radiusMap = {
        small: '4px',
        medium: '8px',
        large: '12px'
    };

    if (props.radius && radiusMap[props.radius]) {
        style.borderRadius = radiusMap[props.radius];
    }

    // 设置边框
    if (props.bordered) {
        style.border = '1px solid #e0e0e0';
    }

    // 合并自定义样式
    if (props.style) {
        Object.assign(style, props.style);
    }

    return style;
});

// 方法
const onClose = () => {
    emit('close');
};

// 暴露方法给父组件
defineExpose({
    onClose
});
</script>

<style scoped lang="scss">
// 定义必要的SASS变量
@use "/src/assets/styles/theme.scss";
$text-sm: 14px;
$text-md: 16px;
$text-lg: 18px;
$text-xl: 24px;
$spacing-sm: 8px;
$spacing-md: 16px;
$spacing-lg: 24px;
$breakpoint-sm: 576px; // 移动端断点
$border-radius: 8px; // 默认圆角
$border-radius-sm: 4px;
$border-radius-medium: 8px;
$border-radius-large: 16px;
$border-radius-lg: $border-radius-large; // 别名，保持兼容性
$border-radius-full: 9999px;
$border-color: #EEEEEE;

.custom-card {
    display: flex;
    flex-direction: column;
    position: relative;
    overflow: hidden;
    transition: all 0.3s ease;

    // 头部样式
    .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 20px;
        border-bottom: 1px solid var(--border-color);
        gap: 12px;

        .card-title {
            font-size: $text-lg;
            font-weight: 600;
            color: var(--text-primary);
            margin: 0;
        }

        .card-header-slot {
            flex: 1;
        }

        .card-close {
            cursor: pointer;
            padding: 4px;
            border-radius: 50%;
            transition: all 0.2s ease;
            color: var(--text-secondary);

            &:hover {
                background-color: var(--hover-background);
                color: var(--text-primary);
            }
        }
    }

    // 内容样式
    .card-content {
        padding: 20px;
        flex: 1;
        min-height: 0; // 防止溢出
    }

    // 底部样式
    .card-footer {
        padding: 16px 20px;
        border-top: 1px solid var(--border-color);
        display: flex;
        justify-content: flex-end;
        gap: 12px;
    }

    // 边框样式
    &.bordered {
        border: 1px solid var(--border-color);
    }

    // 阴影样式
    &.shadow-true {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    &.shadow-hover {
        &:hover {
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
        }
    }

    // 圆角样式
    &.radius-small {
        border-radius: $border-radius-sm;
    }

    &.radius-medium {
        border-radius: $border-radius;
    }

    &.radius-large {
        border-radius: $border-radius-lg;
    }

    // 无背景样式
    &.no-background {
        background-color: transparent;

        .card-header,
        .card-footer {
            background-color: transparent;
            border-color: transparent;
        }
    }

    // 二次元风格装饰
    &.anime-style {
        position: relative;

        &::before {
            content: '';
            position: absolute;
            top: -50%;
            right: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(45deg,
                    transparent 30%,
                    rgba(255, 105, 180, 0.05) 50%,
                    transparent 70%);
            animation: animeFloat 10s infinite linear;
            pointer-events: none;
            z-index: 0;
        }

        // 头部、内容、底部提升层级，避免被装饰层覆盖
        .card-header,
        .card-content,
        .card-footer {
            position: relative;
            z-index: 1;
        }
    }

    // 暗色主题适配
    &.dark-theme {
        --border-color: var(--dark-border);
        --text-primary: var(--dark-text-primary);
        --text-secondary: var(--dark-text-secondary);
        --hover-background: var(--dark-background-3);

        &.shadow-true {
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        }

        &.shadow-hover {
            &:hover {
                box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
            }
        }
    }

    // 亮色主题适配
    &.light-theme {
        --border-color: var(--light-border);
        --text-primary: var(--light-text-primary);
        --text-secondary: var(--light-text-secondary);
        --hover-background: var(--light-background-3);
    }
}

// 二次元浮动动画
@keyframes animeFloat {
    0% {
        transform: rotate(0deg) translateY(-20%);
    }

    100% {
        transform: rotate(360deg) translateY(-20%);
    }
}

// 响应式设计
@media (max-width: $breakpoint-sm) {
    .custom-card {
        .card-header {
            padding: 12px 16px;

            .card-title {
                font-size: $text-md;
            }
        }

        .card-content {
            padding: 16px;
        }

        .card-footer {
            padding: 12px 16px;
            flex-wrap: wrap;
        }
    }
}

// 内容区域可以滚动
.card-content {
    overflow-y: auto;

    &::-webkit-scrollbar {
        width: 6px;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background: var(--scrollbar-thumb);
        border-radius: 3px;
    }

    &::-webkit-scrollbar-thumb:hover {
        background: var(--scrollbar-thumb-hover);
    }

    // 主题适配
    .dark-theme & {
        --scrollbar-thumb: var(--dark-scrollbar-thumb);
        --scrollbar-thumb-hover: var(--dark-scrollbar-thumb-hover);
    }

    .light-theme & {
        --scrollbar-thumb: var(--light-scrollbar-thumb);
        --scrollbar-thumb-hover: var(--light-scrollbar-thumb-hover);
    }
}
</style>