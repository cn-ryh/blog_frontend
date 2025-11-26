<template>
    <div class="basic-settings-page">
        <div class="page-header">
            <h1 class="page-title">基础设置</h1>
            <p class="page-description">配置网站的基本信息</p>
        </div>

        <div class="settings-container">
            <!-- 网站信息 -->
            <div class="settings-section card">
                <h2 class="section-title">网站信息</h2>
                <div class="form-group">
                    <label class="form-label">网站名称</label>
                    <input type="text" v-model="siteInfo.siteName" class="form-input" placeholder="请输入网站名称" />
                </div>
                <div class="form-group">
                    <label class="form-label">网站描述</label>
                    <textarea v-model="siteInfo.siteDescription" class="form-textarea" placeholder="请输入网站描述"
                        rows="3"></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">网站Logo</label>
                    <div class="file-uploader">
                        <input type="file" id="logo-upload" @change="handleLogoUpload" class="file-input" />
                        <label for="logo-upload" class="file-label">
                            上传Logo
                        </label>
                        <div v-if="siteInfo.logoUrl" class="logo-preview">
                            <img :src="siteInfo.logoUrl" alt="网站Logo" />
                            <button @click="removeLogo" class="remove-logo-btn">
                                <svg class="icon" viewBox="0 0 24 24">
                                    <path
                                        d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 博主信息 -->
            <div class="settings-section card">
                <h2 class="section-title">博主信息</h2>
                <div class="form-group">
                    <label class="form-label">博主昵称</label>
                    <input type="text" v-model="bloggerInfo.nickname" class="form-input" placeholder="请输入博主昵称" />
                </div>
                <div class="form-group">
                    <label class="form-label">博主介绍</label>
                    <textarea v-model="bloggerInfo.bio" class="form-textarea" placeholder="请输入博主介绍" rows="4"></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">头像</label>
                    <div class="file-uploader">
                        <input type="file" id="avatar-upload" @change="handleAvatarUpload" class="file-input" />
                        <label for="avatar-upload" class="file-label">
                            上传头像
                        </label>
                        <div v-if="bloggerInfo.avatarUrl" class="avatar-preview">
                            <img :src="bloggerInfo.avatarUrl" alt="博主头像" />
                            <button @click="removeAvatar" class="remove-avatar-btn">
                                <svg class="icon" viewBox="0 0 24 24">
                                    <path
                                        d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 联系方式 -->
            <div class="settings-section card">
                <h2 class="section-title">联系方式</h2>
                <div class="social-links">
                    <div v-for="(link, index) in socialLinks" :key="index" class="social-link-item">
                        <div class="form-group">
                            <label class="form-label">平台名称</label>
                            <input type="text" v-model="link.name" class="form-input" placeholder="如：GitHub" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">平台图标</label>
                            <input type="text" v-model="link.icon" class="form-input" placeholder="如：github" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">平台链接</label>
                            <input type="url" v-model="link.url" class="form-input" placeholder="请输入完整的URL" />
                        </div>
                        <button @click="removeSocialLink(index)" class="remove-social-btn"
                            v-if="socialLinks.length > 1">
                            删除
                        </button>
                    </div>
                    <button @click="addSocialLink" class="add-social-btn">
                        <svg class="icon" viewBox="0 0 24 24">
                            <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" />
                        </svg>
                        添加社交平台
                    </button>
                </div>
            </div>

            <!-- 操作按钮 -->
            <div class="settings-actions">
                <button class="save-btn" @click="saveSettings">保存设置</button>
                <button class="cancel-btn" @click="cancel">取消</button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { mockData } from '../../api/mockData';

// 网站信息
interface SiteInfo {
    siteName: string;
    siteDescription: string;
    logoUrl: string;
}

// 博主信息
interface BloggerInfo {
    nickname: string;
    bio: string;
    avatarUrl: string;
}

// 社交链接
interface SocialLink {
    name: string;
    icon: string;
    url: string;
}

// 响应式数据
const siteInfo = ref<SiteInfo>({
    siteName: '',
    siteDescription: '',
    logoUrl: ''
});

const bloggerInfo = ref<BloggerInfo>({
    nickname: '',
    bio: '',
    avatarUrl: ''
});

const socialLinks = ref<SocialLink[]>([
    { name: '', icon: '', url: '' }
]);

// 处理Logo上传
const handleLogoUpload = (event: Event) => {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files[0]) {
        const file = target.files[0];
        const reader = new FileReader();

        reader.onload = (e) => {
            // 这里应该上传文件到服务器，现在只是前端预览
            siteInfo.value.logoUrl = e.target?.result as string;
        };

        reader.readAsDataURL(file);
    }
};

// 移除Logo
const removeLogo = () => {
    siteInfo.value.logoUrl = '';
};

// 处理头像上传
const handleAvatarUpload = (event: Event) => {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files[0]) {
        const file = target.files[0];
        const reader = new FileReader();

        reader.onload = (e) => {
            // 这里应该上传文件到服务器，现在只是前端预览
            bloggerInfo.value.avatarUrl = e.target?.result as string;
        };

        reader.readAsDataURL(file);
    }
};

// 移除头像
const removeAvatar = () => {
    bloggerInfo.value.avatarUrl = '';
};

// 添加社交链接
const addSocialLink = () => {
    socialLinks.value.push({ name: '', icon: '', url: '' });
};

// 移除社交链接
const removeSocialLink = (index: number) => {
    socialLinks.value.splice(index, 1);
};

// 保存设置
const saveSettings = () => {
    // 这里应该调用API保存设置
    console.log('保存设置:', { siteInfo: siteInfo.value, bloggerInfo: bloggerInfo.value, socialLinks: socialLinks.value });

    // 显示成功消息
    ElMessage.success('设置保存成功');

    // 保存到localStorage（模拟）
    localStorage.setItem('siteInfo', JSON.stringify(siteInfo.value));
    localStorage.setItem('bloggerInfo', JSON.stringify(bloggerInfo.value));
    localStorage.setItem('socialLinks', JSON.stringify(socialLinks.value));
};

// 取消操作
const cancel = () => {
    // 重置表单数据
    loadSettings();
    ElMessage.info('已取消操作');
};

// 加载设置
const loadSettings = () => {
    // 从localStorage加载（模拟）
    const savedSiteInfo = localStorage.getItem('siteInfo');
    const savedBloggerInfo = localStorage.getItem('bloggerInfo');
    const savedSocialLinks = localStorage.getItem('socialLinks');

    if (savedSiteInfo) {
        siteInfo.value = JSON.parse(savedSiteInfo);
    } else {
        // 使用mock数据
        if (mockData.bloggerInfo) {
            bloggerInfo.value = {
                nickname: mockData.bloggerInfo.name || '',
                bio: mockData.bloggerInfo.bio || '',
                avatarUrl: mockData.bloggerInfo.avatar || ''
            };
        }
    }

    if (savedBloggerInfo) {
        bloggerInfo.value = JSON.parse(savedBloggerInfo);
    }

    if (savedSocialLinks) {
        socialLinks.value = JSON.parse(savedSocialLinks);
    } else {
        // 提供默认社交链接数据
        socialLinks.value = [
            { name: 'GitHub', icon: 'github', url: 'https://github.com' },
            { name: 'Twitter', icon: 'twitter', url: 'https://twitter.com' },
            { name: 'LinkedIn', icon: 'linkedin', url: 'https://linkedin.com' }
        ];
    }
};

// 生命周期
onMounted(() => {
    loadSettings();
});
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';

.basic-settings-page {
    .page-header {
        margin-bottom: var(--spacing-xl);

        .page-title {
            font-size: var(--font-size-2xl);
            color: var(--text-primary);
            margin-bottom: var(--spacing-sm);
        }

        .page-description {
            color: var(--text-secondary);
            font-size: var(--font-size-md);
        }
    }

    .settings-container {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-xl);
    }

    .settings-section {
        background-color: var(--card-background);
        border-radius: var(--border-radius-large);
        padding: var(--spacing-xl);
        box-shadow: var(--shadow-light);

        .section-title {
            font-size: var(--font-size-xl);
            color: var(--text-primary);
            margin-bottom: var(--spacing-lg);
            padding-bottom: var(--spacing-sm);
            border-bottom: 2px solid var(--primary-color);
        }

        .form-group {
            margin-bottom: var(--spacing-lg);

            .form-label {
                display: block;
                font-size: var(--font-size-md);
                color: var(--text-primary);
                margin-bottom: var(--spacing-sm);
                font-weight: 500;
            }

            .form-input,
            .form-textarea {
                width: 100%;
                padding: var(--spacing-md);
                border: 1px solid var(--border-color);
                border-radius: var(--border-radius-medium);
                font-size: var(--font-size-md);
                color: var(--text-primary);
                background-color: var(--background);
                transition: all 0.3s ease;

                &:focus {
                    outline: none;
                    border-color: var(--primary-color);
                    box-shadow: 0 0 0 3px rgba(255, 156, 187, 0.1);
                }
            }

            .form-textarea {
                resize: vertical;
                min-height: 100px;
            }
        }

        .file-uploader {
            position: relative;

            .file-input {
                display: none;
            }

            .file-label {
                display: inline-block;
                padding: var(--spacing-md) var(--spacing-lg);
                background-color: var(--primary-color);
                color: white;
                border-radius: var(--border-radius-medium);
                cursor: pointer;
                transition: all 0.3s ease;

                &:hover {
                    background-color: var(--primary-color-dark);
                    transform: translateY(-2px);
                    box-shadow: var(--shadow-medium);
                }
            }

            .logo-preview,
            .avatar-preview {
                margin-top: var(--spacing-md);
                position: relative;
                display: inline-block;

                img {
                    max-width: 200px;
                    max-height: 200px;
                    border-radius: var(--border-radius-medium);
                    border: 2px solid var(--border-color);
                }

                button {
                    position: absolute;
                    top: -10px;
                    right: -10px;
                    width: 30px;
                    height: 30px;
                    border-radius: 50%;
                    background-color: #f44336;
                    color: white;
                    border: none;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s ease;

                    &:hover {
                        background-color: #d32f2f;
                    }

                    .icon {
                        width: 16px;
                        height: 16px;
                        fill: currentColor;
                    }
                }
            }
        }
    }

    .social-links {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-lg);

        .social-link-item {
            background-color: var(--background);
            padding: var(--spacing-lg);
            border-radius: var(--border-radius-medium);
            border: 1px solid var(--border-color);
            position: relative;

            .remove-social-btn {
                position: absolute;
                top: var(--spacing-md);
                right: var(--spacing-md);
                padding: var(--spacing-xs) var(--spacing-sm);
                background-color: #f44336;
                color: white;
                border: none;
                border-radius: var(--border-radius-medium);
                cursor: pointer;
                font-size: var(--font-size-sm);
                transition: all 0.3s ease;

                &:hover {
                    background-color: #d32f2f;
                }
            }
        }

        .add-social-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--spacing-sm);
            padding: var(--spacing-md);
            background-color: transparent;
            border: 2px dashed var(--border-color);
            color: var(--text-secondary);
            border-radius: var(--border-radius-medium);
            cursor: pointer;
            transition: all 0.3s ease;

            &:hover {
                border-color: var(--primary-color);
                color: var(--primary-color);
                background-color: rgba(255, 156, 187, 0.05);
            }

            .icon {
                width: 20px;
                height: 20px;
                fill: currentColor;
            }
        }
    }

    .settings-actions {
        display: flex;
        gap: var(--spacing-md);
        margin-top: var(--spacing-lg);

        .save-btn {
            padding: var(--spacing-md) var(--spacing-xl);
            background-color: var(--primary-color);
            color: white;
            border: none;
            border-radius: var(--border-radius-medium);
            font-size: var(--font-size-md);
            cursor: pointer;
            transition: all 0.3s ease;

            &:hover {
                background-color: var(--primary-color-dark);
                transform: translateY(-2px);
                box-shadow: var(--shadow-medium);
            }
        }

        .cancel-btn {
            padding: var(--spacing-md) var(--spacing-xl);
            background-color: transparent;
            color: var(--text-secondary);
            border: 1px solid var(--border-color);
            border-radius: var(--border-radius-medium);
            font-size: var(--font-size-md);
            cursor: pointer;
            transition: all 0.3s ease;

            &:hover {
                background-color: var(--background);
                color: var(--text-primary);
            }
        }
    }
}

// 响应式设计
@media (max-width: 768px) {
    .basic-settings-page {
        .settings-section {
            padding: var(--spacing-lg);
        }

        .settings-actions {
            flex-direction: column;
        }
    }
}
</style>