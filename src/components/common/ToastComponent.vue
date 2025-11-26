<template>
    <TransitionGroup name="toast" tag="div" class="toast-container">
        <div v-for="(toast, index) in toastQueue" :key="`${toast.message}-${index}`"
            :class="['toast', `toast-${toast.type}`]">
            <div class="toast-content">
                <i v-if="toast.type === 'success'" class="toast-icon success-icon">✓</i>
                <i v-else-if="toast.type === 'error'" class="toast-icon error-icon">✗</i>
                <i v-else-if="toast.type === 'warning'" class="toast-icon warning-icon">!</i>
                <i v-else class="toast-icon info-icon">ℹ</i>
                <span>{{ toast.message }}</span>
            </div>
        </div>
    </TransitionGroup>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { useErrorStore } from '@/stores/error';

const errorStore = useErrorStore();
const toastQueue = ref<Array<{
    message: string;
    type: 'success' | 'error' | 'warning' | 'info';
    duration?: number;
}>>([]);

// 定时器引用
const timers = ref<Map<string, number>>(new Map());

// 同步错误store中的toast队列
const syncToastQueue = () => {
    toastQueue.value = [...errorStore.toastQueue];
};

// 移除指定索引的toast
const removeToast = (index: number) => {
    // 清除对应的定时器
    const toast = toastQueue.value[index];
    if (toast) {
        const timerKey = `${toast.message}-${index}`;
        if (timers.value.has(timerKey)) {
            clearTimeout(timers.value.get(timerKey)!);
            timers.value.delete(timerKey);
        }
    }

    // 从本地队列中移除
    toastQueue.value.splice(index, 1);
    // 从store中移除
    errorStore.removeToast();
};

// 设置toast自动消失的定时器
const setupToastTimer = (toast: any, index: number) => {
    const duration = toast.duration || 3000;
    const timerKey = `${toast.message}-${index}`;

    // 清除可能存在的旧定时器
    if (timers.value.has(timerKey)) {
        clearTimeout(timers.value.get(timerKey)!);
    }

    // 设置新定时器
    const timerId = window.setTimeout(() => {
        removeToast(index);
    }, duration);

    timers.value.set(timerKey, timerId);
};

// 监听toast队列变化
watch(
    () => errorStore.toastQueue,
    () => {
        // 清除所有旧的定时器
        timers.value.forEach((timerId) => {
            clearTimeout(timerId);
        });
        timers.value.clear();

        // 同步队列
        syncToastQueue();

        // 为每个toast设置新的定时器
        toastQueue.value.forEach((toast, index) => {
            setupToastTimer(toast, index);
        });
    },
    { deep: true }
);

onMounted(() => {
    syncToastQueue();
});

onUnmounted(() => {
    // 清除所有定时器
    timers.value.forEach((timerId) => {
        clearTimeout(timerId);
    });
    timers.value.clear();
});
</script>

<style scoped lang="scss">
.toast-container {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 9999;
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: flex-end;
}

.toast {
    min-width: 280px;
    max-width: 400px;
    padding: 12px 16px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
    word-break: break-word;
}

.toast-content {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    line-height: 1.5;
}

.toast-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    font-weight: bold;
    font-size: 12px;
}

.toast-success {
    background-color: #f0f9ff;
    color: #1677ff;
    border-left: 4px solid #1677ff;
}

.toast-error {
    background-color: #fff2f0;
    color: #ff4d4f;
    border-left: 4px solid #ff4d4f;
}

.toast-warning {
    background-color: #fffbe6;
    color: #faad14;
    border-left: 4px solid #faad14;
}

.toast-info {
    background-color: #f0f2f5;
    color: #606266;
    border-left: 4px solid #606266;
}

.success-icon {
    background-color: #1677ff;
    color: #ffffff;
    border-radius: 50%;
}

.error-icon {
    background-color: #ff4d4f;
    color: #ffffff;
    border-radius: 50%;
}

.warning-icon {
    background-color: #faad14;
    color: #ffffff;
    border-radius: 50%;
}

.info-icon {
    background-color: #606266;
    color: #ffffff;
    border-radius: 50%;
}

// 过渡动画
.toast-enter-active,
.toast-leave-active {
    transition: all 0.3s ease;
}

.toast-enter-from {
    opacity: 0;
    transform: translateX(100%);
}

.toast-leave-to {
    opacity: 0;
    transform: translateX(100%);
}

.toast-move {
    transition: transform 0.3s ease;
}

@media (max-width: 768px) {
    .toast-container {
        top: 10px;
        right: 10px;
        left: 10px;
        align-items: center;
    }

    .toast {
        width: 100%;
        min-width: auto;
    }
}
</style>
