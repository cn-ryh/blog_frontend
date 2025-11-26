// Mock数据，用于开发环境

export const mockData = {
  // 文章列表
  articles: [
    {
      id: 1,
      title: 'Vue3 + TypeScript 开发二次元风格博客',
      summary: '分享如何使用Vue3和TypeScript开发一个具有二次元风格的博客前端系统，包含主题配置、动画效果等功能。',
      cover: 'https://picsum.photos/800/450?random=1',
      categoryId: 1,
      categoryName: '技术',
      tagIds: [1, 2],
      tagNames: ['Vue3', 'TypeScript'],
      author: '博主大大',
      publishTime: '2024-10-15 10:30:00',
      viewCount: 1234,
      likeCount: 89,
      commentCount: 23,
    },
    {
      id: 2,
      title: '二次元文化与前端设计的完美结合',
      summary: '探讨如何将二次元美学元素融入现代网页设计，创造出独特而吸引人的用户界面。',
      cover: 'https://picsum.photos/800/450?random=2',
      categoryId: 2,
      categoryName: '设计',
      tagIds: [3, 4],
      tagNames: ['UI设计', '二次元'],
      author: '设计达人',
      publishTime: '2024-10-12 14:20:00',
      viewCount: 2345,
      likeCount: 156,
      commentCount: 45,
    },
    {
      id: 3,
      title: 'SCSS高级技巧实现动画效果',
      summary: '深入学习SCSS的动画功能，实现流畅、美观的二次元风格动画效果。',
      cover: 'https://picsum.photos/800/450?random=3',
      categoryId: 1,
      categoryName: '技术',
      tagIds: [5, 1],
      tagNames: ['SCSS', '动画'],
      author: '技术宅',
      publishTime: '2024-10-10 09:45:00',
      viewCount: 1876,
      likeCount: 123,
      commentCount: 34,
    },
    {
      id: 4,
      title: 'Pinia状态管理最佳实践',
      summary: '分享如何使用Pinia进行高效的状态管理，特别是在主题配置系统中的应用。',
      cover: 'https://picsum.photos/800/450?random=4',
      categoryId: 1,
      categoryName: '技术',
      tagIds: [6, 2],
      tagNames: ['Pinia', '状态管理'],
      author: '架构师',
      publishTime: '2024-10-08 16:15:00',
      viewCount: 3456,
      likeCount: 234,
      commentCount: 67,
    },
    {
      id: 5,
      title: '响应式设计与移动端适配',
      summary: '如何让二次元风格博客在各种设备上都能完美展示，提供最佳的用户体验。',
      cover: 'https://picsum.photos/800/450?random=5',
      categoryId: 2,
      categoryName: '设计',
      tagIds: [7, 3],
      tagNames: ['响应式', '移动端'],
      author: '全栈开发',
      publishTime: '2024-10-05 11:50:00',
      viewCount: 2109,
      likeCount: 178,
      commentCount: 56,
    },
  ],
  
  // 文章详情
  articleDetail: {
    id: 1,
    title: 'Vue3 + TypeScript 开发二次元风格博客',
    content: `
      <h2>前言</h2>
      <p>在当今的Web开发领域，用户对于网站的视觉体验要求越来越高。二次元风格作为一种独特的美学风格，受到了广泛的喜爱。本文将详细介绍如何使用Vue3和TypeScript开发一个具有二次元风格的博客前端系统。</p>
      
      <h2>技术栈选择</h2>
      <p>为什么选择Vue3 + TypeScript呢？Vue3带来了更好的性能和更灵活的组合式API，而TypeScript则提供了类型安全，让代码更加健壮。</p>
      
      <pre><code>import { defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'AnimeBlog',
  setup() {
    const message = ref('欢迎来到二次元博客！');
    
    return {
      message,
    };
  },
});</code></pre>
      
      <h2>主题配置系统</h2>
      <p>主题配置是本博客的核心功能之一，用户可以自定义各种视觉元素，包括颜色、字体、布局等。</p>
      
      <h3>颜色配置</h3>
      <p>我们使用CSS变量来管理颜色主题，这样可以实现在运行时动态切换主题。</p>
      
      <h3>动画效果</h3>
      <p>二次元风格的动画效果需要更加活泼和有趣，我们可以使用CSS动画和JavaScript动画相结合的方式。</p>
      
      <h2>响应式设计</h2>
      <p>确保博客在各种设备上都能完美展示是非常重要的。我们使用媒体查询和弹性布局来实现响应式设计。</p>
      
      <h2>性能优化</h2>
      <p>性能优化是前端开发中不可忽视的部分。我们采用了多种优化策略，包括：</p>
      <ul>
        <li>组件懒加载</li>
        <li>图片懒加载</li>
        <li>缓存策略</li>
        <li>减少不必要的重渲染</li>
      </ul>
      
      <h2>总结</h2>
      <p>开发一个二次元风格的博客不仅需要技术能力，还需要对二次元文化有一定的理解。希望本文能够对你有所帮助！</p>
    `,
    cover: 'https://picsum.photos/1200/600?random=1',
    categoryId: 1,
    categoryName: '技术',
    tagIds: [1, 2],
    tagNames: ['Vue3', 'TypeScript'],
    author: {
      id: 1,
      name: '博主大大',
      avatar: 'https://picsum.photos/200/200?random=10',
      bio: '热爱二次元的前端开发者',
    },
    publishTime: '2024-10-15 10:30:00',
    updateTime: '2024-10-16 14:20:00',
    viewCount: 1234,
    likeCount: 89,
    commentCount: 23,
    toc: [
      { id: 'h2-1', text: '前言', level: 2 },
      { id: 'h2-2', text: '技术栈选择', level: 2 },
      { id: 'h2-3', text: '主题配置系统', level: 2 },
      { id: 'h3-1', text: '颜色配置', level: 3 },
      { id: 'h3-2', text: '动画效果', level: 3 },
      { id: 'h2-4', text: '响应式设计', level: 2 },
      { id: 'h2-5', text: '性能优化', level: 2 },
      { id: 'h2-6', text: '总结', level: 2 },
    ],
  },
  
  // 分类列表
  categories: [
    { id: 1, name: '技术', count: 12 },
    { id: 2, name: '设计', count: 8 },
    { id: 3, name: '二次元文化', count: 15 },
    { id: 4, name: '生活', count: 6 },
    { id: 5, name: '游戏', count: 10 },
  ],
  
  // 标签列表
  tags: [
    { id: 1, name: 'Vue3', count: 8 },
    { id: 2, name: 'TypeScript', count: 6 },
    { id: 3, name: 'UI设计', count: 5 },
    { id: 4, name: '二次元', count: 12 },
    { id: 5, name: 'SCSS', count: 4 },
    { id: 6, name: 'Pinia', count: 3 },
    { id: 7, name: '响应式', count: 7 },
    { id: 8, name: '动画', count: 9 },
    { id: 9, name: '前端', count: 14 },
    { id: 10, name: '性能优化', count: 5 },
  ],
  
  // 评论列表
  comments: [
    {
      id: 1,
      articleId: 1,
      content: '写得真好！学到了很多东西。',
      author: {
        name: '小明',
        avatar: 'https://picsum.photos/100/100?random=20',
      },
      createTime: '2024-10-15 11:30:00',
      likeCount: 12,
      replyTo: null,
    },
    {
      id: 2,
      articleId: 1,
      content: '感谢分享，期待更多优质内容！',
      author: {
        name: '小红',
        avatar: 'https://picsum.photos/100/100?random=21',
      },
      createTime: '2024-10-15 12:45:00',
      likeCount: 8,
      replyTo: null,
    },
    {
      id: 3,
      articleId: 1,
      content: '请问如何实现主题切换功能？',
      author: {
        name: '小白',
        avatar: 'https://picsum.photos/100/100?random=22',
      },
      createTime: '2024-10-15 14:20:00',
      likeCount: 5,
      replyTo: null,
    },
  ],
  
  // 博主信息
  bloggerInfo: {
    id: 1,
    name: '博主大大',
    avatar: 'https://picsum.photos/200/200?random=10',
    bio: '热爱二次元的前端开发者，喜欢分享技术和生活。',
    introduction: '大家好！我是一名热爱二次元的前端开发者，目前专注于Vue3和TypeScript技术栈。除了编程，我还喜欢动漫、游戏和音乐。希望通过这个博客与大家分享我的所学所得！',
    skills: [
      { name: 'Vue3', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'SCSS', level: 80 },
      { name: 'JavaScript', level: 95 },
      { name: 'UI设计', level: 75 },
    ],
    socialLinks: [
      { type: 'github', url: 'https://github.com', name: 'GitHub' },
      { type: 'twitter', url: 'https://twitter.com', name: 'Twitter' },
      { type: 'weibo', url: 'https://weibo.com', name: '微博' },
    ],
  },
  
  // 归档数据
  archive: [
    {
      year: '2024',
      months: [
        {
          month: '10月',
          articles: [
            { id: 1, title: 'Vue3 + TypeScript 开发二次元风格博客', date: '2024-10-15' },
            { id: 2, title: '二次元文化与前端设计的完美结合', date: '2024-10-12' },
          ],
        },
        {
          month: '09月',
          articles: [
            { id: 3, title: 'SCSS高级技巧实现动画效果', date: '2024-09-28' },
          ],
        },
      ],
    },
    {
      year: '2023',
      months: [
        {
          month: '12月',
          articles: [
            { id: 4, title: 'Pinia状态管理最佳实践', date: '2023-12-25' },
          ],
        },
      ],
    },
  ],
  
  // 网站统计
  siteStats: {
    articleCount: 45,
    categoryCount: 5,
    tagCount: 20,
    commentCount: 326,
    totalViewCount: 25678,
  },
};

// Mock API响应格式
export const createMockResponse = <T = any>(data: T): { code: number; message: string; data: T } => {
  return {
    code: 200,
    message: 'success',
    data,
  };
};