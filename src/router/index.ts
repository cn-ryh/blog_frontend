import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { useUserStore } from '../stores/user';
import { ElMessage } from 'element-plus';
import { commonService } from '../api';

// 导入布局组件
import MainLayout from '../components/layout/MainLayout.vue';
import AdminLayout from '../components/layout/AdminLayout.vue';

// 导入后台管理组件
import BasicSettingsPage from '../views/admin/BasicSettingsPage.vue';
import ArticleManagementPage from '../views/admin/ArticleManagementPage.vue';
import CommentManagementPage from '../views/admin/CommentManagementPage.vue';
import UserManagementPage from '../views/admin/UserManagementPage.vue';

// 路由元信息类型扩展
declare module 'vue-router' {
    interface RouteMeta {
        title: string;
        requiresAuth?: boolean;
        requiresRole?: string;
        keepAlive?: boolean;
    }
}

// 首页路由
const homeRoute: RouteRecordRaw = {
    path: '',
    name: 'Home',
    component: () => import('../views/HomePage.vue'),
    meta: {
        title: '首页',
        icon: 'icon-shouye',
        textIcon: '🏡',
        keepAlive: true,
        requiresAuth: false,
    },
};

// 认证相关路由
const authRoutes: RouteRecordRaw[] = [
    {
        path: 'login',
        name: 'Login',
        component: () => import('../views/LoginPage.vue'),
        meta: {
            title: '登录',
            textIcon: '🔐',
            requiresAuth: false,
        },
    },
    {
        path: 'register',
        name: 'Register',
        component: () => import('../views/RegisterPage.vue'),
        meta: {
            title: '注册',
            textIcon: '📝',
            requiresAuth: false,
        },
    },
];

// 文章相关路由
const articleRoutes: RouteRecordRaw[] = [
    {
        path: 'article/category',
        name: 'ArticleCategory',
        meta: {
            title: '文章分类',
            icon: 'icon-guidang',
            textIcon: '📚',
            keepAlive: true,
            requiresAuth: false,
        },
        redirect: { name: 'ArticleList' },
        children: [
            {
                path: '',
                name: 'ArticleList',
                meta: {
                    title: '全部文章',
                    textIcon: '📑',
                    keepAlive: true,
                    requiresAuth: false,
                },
                component: () => import('../views/HomePage.vue'),
            },
        ],
    },
    {
        path: 'article/:id',
        name: 'ArticleDetail',
        component: () => import('../views/ArticleDetailPage.vue'),
        props: true,
        meta: {
            title: '文章详情',
            textIcon: '📄',
            requiresAuth: false,
        },
    },
];

// 分类和标签路由
const taxonomyRoutes: RouteRecordRaw[] = [
    {
        path: 'category',
        name: 'CategoryList',
        component: () => import('../views/CategoryPage.vue'),
        props: { defaultCategory: true },
        meta: {
            title: '分类',
            icon: 'icon-fenlei',
            textIcon: '🏷️',
            keepAlive: true,
            requiresAuth: false,
        },
    },
    {
        path: 'category/:id',
        name: 'Category',
        component: () => import('../views/CategoryPage.vue'),
        props: true,
        meta: {
            title: '分类',
            icon: 'icon-fenlei',
            textIcon: '🏷️',
            keepAlive: true,
            requiresAuth: false,
        },
    },
    {
        path: 'tag',
        name: 'TagList',
        component: () => import('../views/TagPage.vue'),
        props: { defaultTag: true },
        meta: {
            title: '标签',
            icon: 'icon-biaoqian',
            textIcon: '🔖',
            keepAlive: true,
            requiresAuth: false,
        },
    },
    {
        path: 'tag/:id',
        name: 'Tag',
        component: () => import('../views/TagPage.vue'),
        props: true,
        meta: {
            title: '标签',
            icon: 'icon-biaoqian',
            textIcon: '🔖',
            keepAlive: true,
            requiresAuth: false,
        },
    },
];

// 其他公共路由
const otherPublicRoutes: RouteRecordRaw[] = [
    {
        path: 'archive',
        name: 'Archive',
        component: () => import('../views/ArchivePage.vue'),
        meta: {
            title: '归档',
            icon: 'icon-dangandaima',
            textIcon: '🗄️',
            keepAlive: true,
            requiresAuth: false,
        },
    },
    {
        path: 'about',
        name: 'About',
        meta: {
            title: '关于',
            icon: 'icon-guanyu',
            textIcon: '👨‍💻',
            requiresAuth: false,
        },
        component: () => import('../views/AboutPage.vue'),
        children: [
            {
                path: 'me',
                name: 'AboutMe',
                meta: {
                    title: '关于我',
                    textIcon: '🙋‍♂️',
                    requiresAuth: false,
                },
                component: () => import('../views/AboutPage.vue'),
            },
            {
                path: 'friendship',
                name: 'FriendshipLink',
                meta: {
                    title: '友情链接',
                    textIcon: '🔗',
                    requiresAuth: false,
                },
                component: () => import('../views/AboutPage.vue'),
            },
        ],
    },
    {
        path: 'search',
        name: 'Search',
        component: () => import('../views/SearchPage.vue'),
        meta: {
            title: '搜索',
            icon: 'icon-sousuo',
            textIcon: '🔍',
            requiresAuth: false,
        },
    },
    {
        path: 'message-board',
        name: 'MessageBoard',
        component: () => import('../views/HomePage.vue'),
        meta: {
            title: '留言板',
            icon: 'icon-liuyan',
            textIcon: '📝',
            requiresAuth: false,
        },
    },
];

// 合并所有前台公共路由
const publicChildRoutes: RouteRecordRaw[] = [
    homeRoute,
    ...authRoutes,
    ...articleRoutes,
    ...taxonomyRoutes,
    ...otherPublicRoutes,
];

// 前台需要登录的子路由
const protectedChildRoutes: RouteRecordRaw[] = [
    {
        path: 'moments',
        name: 'Moments',
        component: () => import('../views/MomentsPage.vue'),
        meta: {
            title: '动态',
            keepAlive: true,
            requiresAuth: true,
        },
    },
    {
        path: 'moments/:id',
        name: 'MomentDetail',
        component: () => import('../views/MomentDetailPage.vue'),
        props: true,
        meta: {
            title: '动态详情',
            requiresAuth: true,
        },
    },

    {
        path: 'profile',
        name: 'Profile',
        component: () => import('../views/ProfilePage.vue'),
        meta: {
            title: '个人资料',
            keepAlive: true,
            requiresAuth: true,
        },
    },
    {
        path: 'notifications',
        name: 'Notifications',
        component: () => import('../views/NotificationsPage.vue'),
        meta: {
            title: '通知中心',
            requiresAuth: true,
        },
    }
];

// 前台布局路由（包含所有前台页面）
const mainLayoutRoute: RouteRecordRaw = {
    path: '/',
    component: MainLayout,
    children: [...publicChildRoutes, ...protectedChildRoutes]
};

// 404页面路由（单独放在顶层，不使用布局）
const notFoundRoute: RouteRecordRaw = {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/404Page.vue'),
    meta: {
        title: '页面不存在',
        requiresAuth: false,
    },
};

// 后台管理路由（单独的顶层路由）
const adminRoutes: RouteRecordRaw[] = [
    {
        path: '/admin',
        name: 'admin',
        component: AdminLayout,
        meta: {
            title: '后台管理',
            requiresAuth: true,
            roles: ['admin', 'editor']
        },
        redirect: '/admin/basic-settings',
        children: [
            {
                path: 'basic-settings',
                name: 'basicSettings',
                component: BasicSettingsPage,
                meta: {
                    title: '基础设置',
                    requiresAuth: true,
                    roles: ['admin', 'editor']
                }
            },

            {
                path: 'articles',
                name: 'articleManagement',
                component: ArticleManagementPage,
                meta: {
                    title: '文章管理',
                    requiresAuth: true,
                    roles: ['admin', 'editor']
                }
            },
            {
                path: 'comments',
                name: 'commentManagement',
                component: CommentManagementPage,
                meta: {
                    title: '评论管理',
                    requiresAuth: true,
                    roles: ['admin', 'editor']
                }
            },
            {
                path: 'users',
                name: 'userManagement',
                component: UserManagementPage,
                meta: {
                    title: '用户管理',
                    requiresAuth: true,
                    roles: ['admin']
                }
            }
        ]
    }
];

// 合并所有路由
const routes: RouteRecordRaw[] = [mainLayoutRoute, ...adminRoutes, notFoundRoute];

// 添加博客访问量统计功能
const addBlogVisitFn = () => {
    // 检查是否是同一个用户在短时间内重复访问
    const lastVisitTime = localStorage.getItem('lastVisitTime');
    const currentTime = Date.now();
    
    // 只有当距离上次访问超过30分钟时才增加访问量
    if (!lastVisitTime || currentTime - parseInt(lastVisitTime) > 30 * 60 * 1000) {
        localStorage.setItem('lastVisitTime', currentTime.toString());
        
        commonService.addBlogVisit().then((res: any) => {
                console.log('Blog visit added successfully:', res);
            }).catch((error: Error) => {
                console.error('Failed to add blog visit:', error);
            });
    }
};

// 创建路由实例
const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(_to, _from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        } else {
            return { top: 0 };
        }
    },
});

// 全局前置守卫，设置页面标题和权限检查
router.beforeEach(async (to, from, next) => {
    // 添加访问量统计
    addBlogVisitFn();
    
    // 设置页面标题
    document.title = `${to.meta.title as string} - 二次元博客`;
    const userStore = useUserStore();

    // 处理外部链接
    if (to.meta.link && typeof to.meta.link === 'string') {
        window.open(to.meta.link, '_blank');
        return false;
    }

    // 检查是否需要认证
    if (to.meta.requiresAuth) {
        try {
            // 使用waitForInit确保用户状态完全初始化
            await userStore.waitForInit();
            
            if (!userStore.isAuthenticated) {
                // 需要认证但未登录，重定向到登录页
                ElMessage.warning('请先登录');
                next({ name: 'Login', query: { redirect: to.fullPath } });
                return;
            }

            // 检查是否需要特定角色权限
            if (to.meta.requiresRole && !userStore.hasPermission(to.meta.requiresRole)) {
                ElMessage.error('没有权限访问此页面');
                next(from || { name: 'Home' });
                return;
            }
            else if (userStore.isAuthenticated && (to.name === 'Login' || to.name === 'Register')) {
                // 已登录但访问登录/注册页，重定向到首页
                next({ name: 'Home' });
                return;
            }
        } catch (error) {
            console.error('用户状态初始化失败:', error);
            // 出错时默认允许访问公共页面
        }
    }

    // 继续导航
    next();
});

// 全局后置守卫
router.afterEach(() => {
    // 可以在这里添加页面加载完成后的操作
});

// 路由错误处理
router.onError((error) => {
    console.error('路由错误:', error);
    ElMessage.error('页面加载失败，请稍后重试');
});

export default router;

// 导出路由配置供其他模块使用
export { routes };