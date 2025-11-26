<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useUserStore } from './stores/user';
import ToastComponent from './components/common/ToastComponent.vue';

const route = useRoute();
const userStore = useUserStore();
const isAppReady = ref(false);

// 监听路由变化，确保应用准备就绪
watch(() => route.path, async () => {
    // 如果是首次加载或用户状态未初始化，等待初始化完成
    if (!userStore.isInitialized) {
        await userStore.waitForInit();
    }
    isAppReady.value = true;
}, { immediate: true });

// 组件挂载时初始化
onMounted(async () => {
    // 确保用户状态初始化
    await userStore.waitForInit();
    isAppReady.value = true;
});
</script>

<template>
    <template v-if="isAppReady">
        <router-view v-slot="{ Component }">
            <transition name="page" mode="out-in">
                <component :is="Component" />
            </transition>
        </router-view>
    </template>
    <ToastComponent />
</template>

<style>
.page-enter-active,
.page-leave-active {
    transition: opacity 0.3s ease;
}

.page-enter-from,
.page-leave-to {
    opacity: 0;
}
</style>
