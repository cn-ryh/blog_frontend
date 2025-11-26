<template>
    <footer class="footer">
        <div class="footer-container">
            <!-- 网站信息 -->
            <div class="footer-info">
                <h2 class="footer-logo">{{ siteInfo.title }}</h2>
                <p class="footer-description">{{ siteInfo.description }}</p>
                <div class="footer-info-social">
                    <a v-for="link in siteInfo.socialLinks" :key="link.type" :href="link.url" :title="link.name"
                        target="_blank" rel="noopener noreferrer" class="social-link">
                        <svg class="icon" viewBox="0 0 24 24">
                            <path
                                d="M16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.31c.08.66.16 1.32.16 2s-.08 1.34-.16 2h-3.31zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77zM1.39 9l1.66 1.32c-.15.28-.25.59-.25.93 0 .34.1.65.25.93L1.39 15h1.75c.08-.66.16-1.32.16-2s-.08-1.34-.16-2H1.39zm10.24 5.31c-.37-.21-.76-.31-1.16-.31-.37 0-.76.1-.11.31l2.89 1.66c.37.21.59.6.59 1.02 0 .43-.22.82-.59 1.02l-2.89 1.66c-.65.37-1.47.37-2.12 0l-2.89-1.66c-.37-.21-.59-.6-.59-1.02 0-.43.22-.82.59-1.02l2.89-1.66c.65-.37.12-.31.11-.31-.37 0-.76.1-.11.31l-2.89 1.66c-.1.06-.16.16-.16.27 0 .11.06.21.16.27l2.89 1.66c.28.16.61.25 1.02.25s.74-.09 1.02-.25l2.89-1.66c.1-.06.16-.16.16-.27 0-.11-.06-.21-.16-.27l-2.89-1.66zM7.5 8.31c.37-.21.76-.31 1.16-.31.37 0 .76.1.11.31L5.88 9.97c-.37.21-.59.6-.59 1.02 0 .43.22.82.59 1.02l2.89 1.66c.65.37 1.47.37 2.12 0l2.89-1.66c.37-.21.59-.6.59-1.02 0-.43-.22-.82-.59-1.02l-2.89-1.66c-.65-.37-.12-.31-.11-.31.37 0 .76.1.11.31l2.89 1.66c.1.06.16.16.16.27 0 .11-.06.21-.16.27l-2.89 1.66c-.28.16-.61.25-1.02.25s-.74.09-1.02-.25L5.67 11.5c-.1-.06-.16-.16-.16-.27 0-.11.06-.21.16-.27l2.89-1.66c.28-.16.61-.25 1.02-.25s.74.09 1.02.25l2.89 1.66c.1.06.16.16.16.27 0 .11-.06.21-.16.27l-2.89 1.66c-.37.21-.76.31-1.16.31-.37 0-.76-.1-1.16-.31l-2.89-1.66c-.21-.12-.34-.37-.34-.64s.13-.52.34-.64L7.5 8.31zM14 14.77v-2.06c-2.89-.86-5-3.54-5-6.71s2.11-5.85 5-6.71V3.23c-4.01.91-7 4.49-7 8.77s2.99 7.86 7 8.77z" />
                        </svg>
                    </a>
                </div>
            </div>

            <!-- 快速链接 -->
            <div class="footer-links">
                <h3 class="footer-links-title">快速链接</h3>
                <ul class="footer-links-list">
                    <li>
                        <router-link to="/" class="footer-link">首页</router-link>
                    </li>
                    <li>
                        <router-link to="/category" class="footer-link">分类</router-link>
                    </li>
                    <li>
                        <router-link to="/tag" class="footer-link">标签</router-link>
                    </li>
                    <li>
                        <router-link to="/archive" class="footer-link">归档</router-link>
                    </li>
                    <li>
                        <router-link to="/about" class="footer-link">关于我</router-link>
                    </li>
                </ul>
            </div>

            <!-- 联系方式 -->
            <div class="footer-contact">
                <h3 class="footer-contact-title">联系方式</h3>
                <ul class="footer-contact-list">
                    <li class="footer-contact-item">
                        <svg class="icon" viewBox="0 0 24 24">
                            <path
                                d="M20.2,4H3.8C3.3,4,3,4.3,3,4.8v14.4C3,19.7,3.3,20,3.8,20h16.4c0.5,0,0.8-0.3,0.8-0.8V4.8C21,4.3,20.7,4,20.2,4z M8.5,16.5h-2v-6 h2V16.5z M12,16.5h-2v-6h2V16.5z M15.5,16.5h-2v-6h2V16.5z M19,14.8l-0.3-2.2l-1.9,0.3l-0.3-2.2l-1.4,1.1l-2.2-0.3l-0.3,2.2l-2.2-0.3 l0.3,2.2L7,15l0.3,2.2l1.9-0.3l0.3,2.2l1.4-1.1l2.2,0.3l0.3-2.2l2.2,0.3l-0.3-2.2L19,14.8z" />
                        </svg>
                        <span>{{ siteInfo.email }}</span>
                    </li>
                    <li class="footer-contact-item">
                        <svg class="icon" viewBox="0 0 24 24">
                            <path
                                d="M12,2C6.5,2,2,6.5,2,12s4.5,10,10,10s10-4.5,10-10S17.5,2,12,2z M12,4c4.4,0,8,3.6,8,8s-3.6,8-8,8s-8-3.6-8-8S7.6,4,12,4z M12,6c-3.3,0-6,2.7-6,6s2.7,6,6,6s6-2.7,6-6S15.3,6,12,6z" />
                        </svg>
                        <span>{{ siteInfo.location }}</span>
                    </li>
                </ul>
            </div>
        </div>

        <!-- 版权信息 -->
        <div class="footer-bottom">
            <div class="footer-copyright">
                <p>© {{ currentYear }} {{ siteInfo.title }}. All Rights Reserved.</p>
                <p class="footer-powered">由 <a href="https://vuejs.org/" target="_blank">Vue.js</a> 驱动 | 二次元风格博客</p>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { mockData } from '../../api/mockData';

// 响应式数据
const siteInfo = ref({
    ...mockData.bloggerInfo,
    title: '二次元博客',
    description: '一个充满活力的二次元主题博客，分享动漫、游戏和前端技术。',
    email: 'contact@example.com',
    location: '虚拟世界',
    socialLinks: [
        { type: 'twitter', name: 'Twitter', url: 'https://twitter.com' },
        { type: 'github', name: 'GitHub', url: 'https://github.com' },
        { type: 'instagram', name: 'Instagram', url: 'https://instagram.com' },
        { type: 'youtube', name: 'YouTube', url: 'https://youtube.com' },
    ],
});

// 计算属性
const currentYear = computed(() => new Date().getFullYear());
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';

.footer {
    // 使用渐变背景代替单调的纯色
    background: linear-gradient(135deg, var(--bg-secondary) 0%, rgba(255, 156, 187, 0.05) 100%);
    // 添加彩色边框
    border-top: 3px solid var(--primary-color);
    padding: var(--spacing-xxl);
    padding-bottom: 2px !important;
    margin-top: var(--spacing-xxl);
    // 添加轻微的阴影增加层次感
    box-shadow: 0 -5px 20px rgba(0, 0, 0, 0.05);

    &-container {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: var(--spacing-xl);
        margin-bottom: var(--spacing-xl);
    }

    &-info {
        position: relative;

        // 添加装饰元素
        &:after {
            content: '';
            position: absolute;
            top: 20px;
            right: -30px;
            width: 2px;
            height: calc(100% - 40px);
            background: linear-gradient(to bottom, transparent, var(--primary-color-light), transparent);
            display: none;

            @media (min-width: 1024px) {
                display: block;
            }
        }

        &-logo {
            font-family: var(--font-family-title);
            font-size: var(--font-size-2xl);
            color: var(--primary-color);
            margin-bottom: var(--spacing-sm);
            // 添加文字阴影
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
        }

        &-description {
            color: var(--text-secondary);
            margin-bottom: var(--spacing-md);
            line-height: 1.6;
        }

        &-social {
            display: flex;
            gap: var(--spacing-md);

            .social-link {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                // 使用更明显的颜色
                background-color: rgba(255, 156, 187, 0.15);
                color: var(--primary-color);
                transition: all var(--transition-fast);
                border: 1px solid transparent;

                &:hover {
                    background-color: var(--primary-color);
                    color: white;
                    transform: translateY(-3px) scale(1.05);
                    box-shadow: 0 5px 15px rgba(255, 156, 187, 0.4);
                    border-color: var(--primary-color-light);
                }

                .icon {
                    width: 20px;
                    height: 20px;
                    fill: currentColor;
                }
            }
        }
    }

    &-links {
        position: relative;

        // 添加装饰元素
        &:after {
            content: '';
            position: absolute;
            top: 20px;
            right: -30px;
            width: 2px;
            height: calc(100% - 40px);
            background: linear-gradient(to bottom, transparent, var(--primary-color-light), transparent);
            display: none;

            @media (min-width: 1024px) {
                display: block;
            }
        }

        &-title {
            font-size: var(--font-size-lg);
            color: var(--text-primary);
            margin-bottom: var(--spacing-md);
            padding-bottom: var(--spacing-sm);
            // 使用渐变色边框
            border-bottom: 2px solid var(--primary-color);
            display: inline-block;
            font-weight: 600;
        }

        &-list {
            list-style: none;

            li {
                margin-bottom: var(--spacing-sm);

                &:last-child {
                    margin-bottom: 0;
                }
            }
        }

        .footer-link {
            color: var(--text-secondary);
            transition: all var(--transition-fast);
            position: relative;
            padding-left: var(--spacing-md);

            &:before {
                content: '→';
                position: absolute;
                left: 0;
                color: var(--primary-color);
                transition: transform var(--transition-fast);
            }

            &:hover {
                color: var(--primary-color);

                &:before {
                    transform: translateX(5px);
                }
            }
        }
    }

    &-contact {

        &-title {
            font-size: var(--font-size-lg);
            color: var(--text-primary);
            margin-bottom: var(--spacing-md);
            padding-bottom: var(--spacing-sm);
            // 使用渐变色边框
            border-bottom: 2px solid var(--primary-color);
            display: inline-block;
            font-weight: 600;
        }

        &-list {
            list-style: none;
        }

        &-item {
            display: flex;
            align-items: center;
            gap: var(--spacing-sm);
            margin-bottom: var(--spacing-md);
            transition: all var(--transition-fast);

            &:hover {
                transform: translateX(5px);
            }

            .icon {
                width: 20px;
                height: 20px;
                fill: var(--primary-color);
                flex-shrink: 0;
            }

            span {
                color: var(--text-secondary);
            }
        }
    }

    &-bottom {
        // 使用彩色边框
        border-top: 1px solid var(--border-color);
        padding-top: var(--spacing-xl);
        // 添加背景渐变
        background: linear-gradient(to bottom, transparent, rgba(255, 156, 187, 0.05));

        &-copyright {
            text-align: center;

            p {
                color: var(--text-secondary);
                margin-bottom: var(--spacing-xs);
                font-size: var(--font-size-sm);

                &:last-child {
                    margin-bottom: 0;
                }
            }

            .footer-powered {
                color: var(--text-light);
                font-size: var(--font-size-xs);

                a {
                    color: var(--primary-color);
                    transition: all var(--transition-fast);
                    position: relative;

                    &:hover {
                        text-decoration: none;

                        // 添加下划线动画
                        &:after {
                            content: '';
                            position: absolute;
                            bottom: -2px;
                            left: 0;
                            width: 100%;
                            height: 1px;
                            background-color: var(--primary-color);
                            animation: underlineSlide 0.3s ease;
                        }
                    }
                }
            }
        }
    }
}

// 下划线滑动动画
@keyframes underlineSlide {
    from {
        width: 0;
        left: 50%;
    }

    to {
        width: 100%;
        left: 0;
    }
}

// 响应式设计
@media (max-width: 1024px) {
    .footer {
        &-container {
            grid-template-columns: 1fr 1fr;
        }
    }
}

@media (max-width: 768px) {
    .footer {
        padding: var(--spacing-xl) 0;

        &-container {
            grid-template-columns: 1fr;
            gap: var(--spacing-lg);
        }

        &-info {
            text-align: center;

            &-social {
                justify-content: center;
            }
        }

        &-links,
        &-contact {
            text-align: center;

            &-title {
                display: block;
                text-align: center;
            }
        }

        &-contact {

            &-item {
                justify-content: center;
            }
        }
    }
}
</style>