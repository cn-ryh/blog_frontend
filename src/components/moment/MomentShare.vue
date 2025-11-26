<template>
    <div class="moment-share">
        <n-popover placement="top" trigger="click" :show="showShareMenu" @show-change="handleShowChange">
            <template #trigger>
                <div class="share-btn action-item" @click.stop>
                    <n-icon :size="18" class="action-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="18" cy="5" r="3"></circle>
                        <circle cx="6" cy="12" r="3"></circle>
                        <circle cx="18" cy="19" r="3"></circle>
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                    </svg>
                </n-icon>
                    <span class="action-text">{{ shareText }}</span>
                </div>
            </template>

            <div class="share-menu">
                <h4 class="share-title">分享到</h4>
                <div class="share-options">
                    <div class="share-option" @click="shareToWeibo" title="分享到微博">
                        <n-icon class="share-icon weibo">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </n-icon>
                        <span>微博</span>
                    </div>
                    <div class="share-option" @click="shareToWechat" title="分享到微信">
                        <n-icon class="share-icon wechat">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </n-icon>
                        <span>微信</span>
                    </div>
                    <div class="share-option" @click="copyLink" title="复制链接">
                        <n-icon class="share-icon link">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                        </svg>
                    </n-icon>
                        <span>复制链接</span>
                    </div>
                    <div class="share-option" @click="shareToQQ" title="分享到QQ">
                        <n-icon class="share-icon qq">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </n-icon>
                        <span>QQ</span>
                    </div>
                </div>

                <!-- 微信分享二维码 -->
                <n-modal v-model:show="showWechatQR" title="微信扫一扫分享" :width="300" preset="dialog">
                    <div class="qrcode-container">
                        <div ref="qrcodeRef" class="qrcode"></div>
                        <p class="qrcode-tip">请使用微信扫码分享</p>
                    </div>
                </n-modal>
            </div>
        </n-popover>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick } from 'vue';
// 使用SVG图标替代vicons
import { NIcon, NPopover, NModal, useMessage } from 'naive-ui';
import qrcode from 'qrcode';

// Props
const props = defineProps<{
    momentId: number;
    shareCount?: number;
}>();

// 使用naive-ui的message组件
const message = useMessage();

// Emits
const emit = defineEmits<{
    share: [];
    update: [count: number];
}>();

// State
const showShareMenu = ref(false);
const showWechatQR = ref(false);
const qrcodeRef = ref<HTMLElement>();

const handleShowChange = (value: boolean) => {
    showShareMenu.value = value;
};
const shareLink = computed(() => {
    const baseUrl = window.location.origin;
    return `${baseUrl}/moments/${props.momentId}`;
});

const shareText = computed(() => {
    return props.shareCount ? `分享(${props.shareCount})` : '分享';
});

// Methods
const createShareRecord = async () => {
    try {
        // 暂时注释掉对不存在服务的调用
        // await momentService.shareMoment(props.momentId);
        emit('share');
        // 这里可以根据后端返回的新分享数更新
        if (props.shareCount !== undefined) {
            emit('update', props.shareCount + 1);
        }
    } catch (error) {
        console.error('创建分享记录失败:', error);
    }
};

const shareToWeibo = () => {
    createShareRecord();
    const text = encodeURIComponent('我在博客分享了一条动态，快来看看吧！');
    const url = encodeURIComponent(shareLink.value);
    const weiboUrl = `http://service.weibo.com/share/share.php?url=${url}&title=${text}`;
    window.open(weiboUrl, '_blank');
    showShareMenu.value = false;
};

const generateWechatQR = async () => {
    if (qrcodeRef.value) {
        try {
            await qrcode.toCanvas(qrcodeRef.value, shareLink.value, {
                width: 200,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#ffffff'
                }
            });
        } catch (error) {
            console.error('生成二维码失败:', error);
        }
    }
};

const shareToWechat = async () => {
    createShareRecord();
    showShareMenu.value = false;
    await nextTick();
    generateWechatQR();
    showWechatQR.value = true;
};

const copyLink = async () => {
    createShareRecord();
    try {
        await navigator.clipboard.writeText(shareLink.value);
        message.success('链接已复制到剪贴板');
    } catch (error) {
        // 降级方案：创建临时输入框
        const textArea = document.createElement('textarea');
        textArea.value = shareLink.value;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            message.success('链接已复制到剪贴板');
        } catch (err) {
            message.error('复制失败，请手动复制');
            console.error('复制失败:', err);
        }
        document.body.removeChild(textArea);
    }
    showShareMenu.value = false;
};

const shareToQQ = () => {
    createShareRecord();
    const text = encodeURIComponent('我在博客分享了一条动态，快来看看吧！');
    const url = encodeURIComponent(shareLink.value);
    const qqUrl = `https://connect.qq.com/widget/shareqq/index.html?url=${url}&title=${text}`;
    window.open(qqUrl, '_blank');
    showShareMenu.value = false;
};

onMounted(() => {
    // 组件挂载时的初始化逻辑
});
</script>

<style scoped>
.moment-share {
    display: inline-block;
}

.share-btn {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 12px;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 14px;
    color: #606266;
}

.share-btn:hover {
    background-color: #f5f7fa;
    color: #409eff;
}

.share-menu {
    padding: 10px 0;
}

.share-title {
    margin: 0 0 10px 15px;
    font-size: 14px;
    font-weight: 500;
    color: #303133;
}

.share-options {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    padding: 0 10px;
}

.share-option {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 12px;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 13px;
    color: #606266;
    flex: 1;
    min-width: calc(50% - 5px);
    justify-content: center;
}

.share-option:hover {
    background-color: #f5f7fa;
}

.share-icon {
    font-size: 16px;
}

.share-icon.weibo {
    color: #e6162d;
}

.share-icon.wechat {
    color: #07c160;
}

.share-icon.link {
    color: #409eff;
}

.share-icon.qq {
    color: #12b7f5;
}

.qrcode-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px 0;
}

.qrcode {
    margin-bottom: 15px;
}

.qrcode-tip {
    margin: 0;
    font-size: 14px;
    color: #606266;
}
</style>