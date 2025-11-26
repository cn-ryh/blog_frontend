<template>
    <n-button v-if="renderAsNaiveButton" :type="type" :size="size" :round="round" :circle="circle" :ghost="ghost"
        :disabled="disabled" :loading="loading" :icon-placement="iconPlacement" @click="onClick"
        :class="['custom-button', buttonClass]" :style="buttonStyle">
        <template v-if="icon && !loading" #icon>
            <component :is="icon"></component>
        </template>
        <slot></slot>
    </n-button>

    <button v-else :disabled="disabled || loading" :class="['custom-button', buttonClass]" :style="buttonStyle"
        @click="onClick" :type="btnType">
        <!-- <n-loadingNLoading v-if="loading" :circle="size === 'small'" :stroke-width="loadingStrokeWidth" /> -->
        <component :is="icon" :class="['btn-icon', iconPlacement]"></component>
        <span v-if="$slots.default" class="btn-content">
            <slot></slot>
        </span>
    </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
// import { useThemeStore } from '../stores/theme';
import { NButton } from 'naive-ui';

// Props定义
const props = defineProps<{
    // 按钮类型
    type?: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'default';

    // 按钮尺寸
    size?: 'small' | 'medium' | 'large';

    // 是否圆角
    round?: boolean;

    // 是否圆形
    circle?: boolean;

    // 是否幽灵按钮
    ghost?: boolean;

    // 是否禁用
    disabled?: boolean;

    // 加载状态
    loading?: boolean;

    // 图标
    icon?: any;

    // 图标位置
    iconPlacement?: 'left' | 'right';

    // 按钮类型
    btnType?: 'button' | 'submit' | 'reset';

    // 自定义类名
    class?: string;

    // 自定义样式
    style?: Record<string, string>;

    // 是否使用Naive UI的按钮组件
    naive?: boolean;

    // 动画效果
    animated?: boolean;

    // 二次元风格（特殊动画效果）
    animeStyle?: boolean;
}>();

// Emits定义
const emit = defineEmits<{
    (e: 'click', event: MouseEvent): void;
}>();

// 不再使用主题store

// 计算属性
const renderAsNaiveButton = computed(() => props.naive);

const buttonClass = computed(() => {
    const classes: string[] = [];

    // 添加自定义类名
    if (props.class) {
        classes.push(props.class);
    }

    // 添加类型类名
    if (props.type) {
        classes.push(`type-${props.type}`);
    }

    // 添加尺寸类名
    if (props.size) {
        classes.push(`size-${props.size}`);
    }

    // 添加特殊样式类名
    if (props.ghost) classes.push('ghost');
    if (props.round) classes.push('round');
    if (props.circle) classes.push('circle');
    if (props.disabled) classes.push('disabled');
    if (props.loading) classes.push('loading');
    if (props.animated) classes.push('animated');
    if (props.animeStyle) classes.push('anime-style');

    return classes;
});

const buttonStyle = computed(() => {
    const style: Record<string, string> = {};

    // 如果不是Naive UI按钮，应用自定义样式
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
        primary: '#0066cc',
        success: '#67C23A',
        warning: '#E6A23C',
        error: '#F56C6C',
        info: '#909399',
        default: 'transparent'
    };

    const borderColors = {
        primary: '#0066cc',
        success: '#67C23A',
        warning: '#E6A23C',
        error: '#F56C6C',
        info: '#909399',
        default: '#e0e0e0'
    };

        const type = props.type || 'default';

        if (props.ghost) {
            style.backgroundColor = 'transparent';
            style.color = colors[type];
            style.borderColor = colors[type];
        } else {
            if (type !== 'default') {
                style.backgroundColor = bgColors[type];
                style.color = '#FFFFFF';
                style.borderColor = bgColors[type];
            } else {
                style.backgroundColor = bgColors[type];
                style.color = colors[type];
                style.borderColor = borderColors[type];
            }
        }

        // 圆角设置
        if (props.circle) {
            style.borderRadius = '50%';
            style.width = props.size === 'small' ? '32px' : props.size === 'large' ? '48px' : '40px';
            style.height = props.size === 'small' ? '32px' : props.size === 'large' ? '48px' : '40px';
            style.minWidth = 'auto';
            style.padding = '0';
            style.display = 'flex';
            style.alignItems = 'center';
            style.justifyContent = 'center';
        } else if (props.round) {
            style.borderRadius = '20px';
        }

        // 尺寸设置
        switch (props.size) {
            case 'small':
                style.fontSize = '12px';
                style.padding = '6px 12px';
                break;
            case 'large':
                style.fontSize = '16px';
                style.padding = '12px 24px';
                break;
            default:
                style.fontSize = '14px';
                style.padding = '8px 16px';
        }

        // 基础样式
        style.border = '1px solid';
        style.fontWeight = '500';
        style.cursor = props.disabled || props.loading ? 'not-allowed' : 'pointer';
        style.transition = 'all 0.3s ease';
        style.position = 'relative';
        style.overflow = 'hidden';
    }

    // 合并自定义样式
    if (props.style) {
        Object.assign(style, props.style);
    }

    return style;
});

// 移除未使用的计算属性

// 方法
const onClick = (event: MouseEvent) => {
    if (!props.disabled && !props.loading) {
        emit('click', event);
    }
};

// 暴露方法给父组件
defineExpose({
    onClick
});
</script>

<style scoped lang="scss">
// 定义断点变量
$breakpoint-sm: 576px;
$breakpoint-md: 768px;
$breakpoint-lg: 992px;
$breakpoint-xl: 1200px;
$text-sm: 14px;
$text-xs: 12px;
$text-md: 16px;

.custom-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-family: inherit;
    outline: none;
    user-select: none;
    vertical-align: middle;

    // 图标样式
    .btn-icon {
        display: flex;
        align-items: center;
        justify-content: center;

        &.left {
            margin-right: 4px;
        }

        &.right {
            margin-left: 4px;
        }
    }

    // 内容样式
    .btn-content {
        display: inline-block;
    }

    // 禁用状态
    &.disabled {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
    }

    // 加载状态
    &.loading {
        cursor: not-allowed;
    }

    // 普通按钮的交互
    &:not(.naive-ui-button) {
        &:hover:not(.disabled):not(.loading) {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        &:active:not(.disabled):not(.loading) {
            transform: translateY(0);
        }
    }

    // 动画效果
    &.animated {
        position: relative;
        overflow: hidden;

        &::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background-color: rgba(255, 255, 255, 0.3);
            transform: translate(-50%, -50%);
            transition: width 0.6s, height 0.6s;
        }

        &:active::before {
            width: 300px;
            height: 300px;
        }
    }

    // 二次元风格特效
    &.anime-style {
        position: relative;

        &::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(45deg, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%);
            background-size: 200% 100%;
            animation: animeShine 3s infinite;
            pointer-events: none;
            opacity: 0.7;
        }

        &.type-primary::after {
            background: linear-gradient(45deg, transparent 0%, rgba(255, 255, 255, 0.4) 50%, transparent 100%);
        }
    }

    // 幽灵按钮特殊样式
    &.ghost {
        &:hover:not(.disabled):not(.loading) {
            background-color: #e6e6e6;
        }
    }
}

// 二次元风格动画
@keyframes animeShine {
    0% {
        background-position: -200% 0;
    }

    100% {
        background-position: 200% 0;
    }
}

// 响应式设计
@media (max-width: $breakpoint-sm) {
    .custom-button {
        padding: 6px 12px;
        font-size: $text-sm;
        gap: 4px;

        &.size-small {
            padding: 4px 8px;
            font-size: $text-xs;
        }

        &.size-large {
            padding: 10px 20px;
            font-size: $text-md;
        }
    }
}
</style>