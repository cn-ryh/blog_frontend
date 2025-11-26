import apiClient from '../axios';
import type { Article, ArticleListResponse, Comment } from '../../types/article';

/**
 * 文章列表参数类型
 */
export interface ArticleListParams {
    page?: number;
    pageSize?: number;
    categoryId?: number;
    tagId?: number;
    keyword?: string;
    sortBy?: 'createdAt' | 'viewCount' | 'likeCount' | 'commentCount';
    order?: 'asc' | 'desc';
}

/**
 * 评论列表参数类型
 */
export interface CommentListParams {
    articleId: number;
    page?: number;
    pageSize?: number;
}

/**
 * 创建/更新文章参数类型
 */
export interface ArticleCreateUpdateParams {
    title: string;
    summary: string;
    content: string;
    coverImage?: string;
    categoryId: number;
    tagIds: number[];
    isPublished?: boolean;
}

/**
 * 评论参数类型
 */
export interface CommentCreateParams {
    articleId: number;
    content: string;
    parentId?: number;
    isAnonymous?: boolean;
}

/**
 * 文章API服务
 */
const articleService = {
    /**
     * 获取文章列表
     * @param params 查询参数
     */
    async getArticles(params: ArticleListParams = {}): Promise<ArticleListResponse> {
        try {
            return await apiClient({
                url: '/articles',
                method: 'get',
                params
            });
        } catch (error) {
            console.error('获取文章列表失败:', error);
            throw error;
        }
    },

    /**
     * 获取文章详情
     * @param id 文章ID
     */
    async getArticleDetail(id: number): Promise<any> {
        try {
            return await apiClient({
                url: `/articles/${id}`,
                method: 'get'
            });
        } catch (error) {
            console.error('获取文章详情失败:', error);
            throw error;
        }
    },

    /**
     * 点赞文章
     * @param id 文章ID
     */
    async likeArticle(id: number): Promise<{ success: boolean; likeCount: number }> {
        try {
            return await apiClient({
                url: `/articles/${id}/like`,
                method: 'post'
            });
        } catch (error) {
            console.error('点赞文章失败:', error);
            throw error;
        }
    },

    /**
     * 获取文章评论
     * @param params 查询参数
     */
    async getComments(params: CommentListParams): Promise<any> {
        try {
            return await apiClient({
                url: `/comments/article/${params.articleId}`,
                method: 'get',
                params
            });
        } catch (error) {
            console.error('获取评论失败:', error);
            throw error;
        }
    },

    /**
     * 发表评论
     * @param params 评论参数
     */
    async createComment(params: CommentCreateParams): Promise<Comment> {
        try {
            return await apiClient({
                url: '/comments',
                method: 'post',
                data: params
            });
        } catch (error) {
            console.error('发表评论失败:', error);
            throw error;
        }
    },

    /**
     * 获取归档文章
     */
    async getArchive(): Promise<any[]> {
        try {
            return await apiClient({
                url: '/articles/archive',
                method: 'get'
            });
        } catch (error) {
            console.error('获取归档失败:', error);
            throw error;
        }
    },

    /**
     * 收藏文章
     * @param id 文章ID
     */
    async collectArticle(id: number): Promise<{ success: boolean }> {
        try {
            return await apiClient({
                url: `/articles/${id}/collect`,
                method: 'post'
            });
        } catch (error) {
            console.error('收藏文章失败:', error);
            throw error;
        }
    },

    /**
     * 创建文章
     * @param data 文章数据
     */
    async createArticle(data: ArticleCreateUpdateParams): Promise<Article> {
        try {
            return await apiClient({
                url: '/articles',
                method: 'post',
                data
            });
        } catch (error) {
            console.error('创建文章失败:', error);
            throw error;
        }
    },

    /**
     * 更新文章
     * @param id 文章ID
     * @param data 文章数据
     */
    async updateArticle(id: number, data: ArticleCreateUpdateParams): Promise<Article> {
        try {
            return await apiClient({
                url: `/articles/${id}`,
                method: 'put',
                data
            });
        } catch (error) {
            console.error('更新文章失败:', error);
            throw error;
        }
    },

    /**
     * 删除文章
     * @param id 文章ID
     */
    async deleteArticle(id: number): Promise<{ success: boolean }> {
        try {
            return await apiClient({
                url: `/articles/${id}`,
                method: 'delete'
            });
        } catch (error) {
            console.error('删除文章失败:', error);
            throw error;
        }
    },

    /**
     * 获取热门文章
     * @param limit 数量限制
     */
    async getHotArticles(limit: number = 10): Promise<Article[]> {
        try {
            return await apiClient({
                url: '/articles/hot',
                method: 'get',
                params: { limit }
            });
        } catch (error) {
            console.error('获取热门文章失败:', error);
            throw error;
        }
    },

    /**
     * 获取推荐文章
     * @param articleId 当前文章ID
     * @param limit 数量限制
     */
    async getRecommendedArticles(articleId: number, limit: number = 5): Promise<Article[]> {
        try {
            return await apiClient({
                url: `/articles/${articleId}/recommended`,
                method: 'get',
                params: { limit }
            });
        } catch (error) {
            console.error('获取推荐文章失败:', error);
            throw error;
        }
    },

    /**
     * 获取文章统计信息
     * @param id 文章ID
     */
    async getArticleStats(id: number): Promise<{ viewCount: number; likeCount: number; commentCount: number }> {
        try {
            return await apiClient({
                url: `/articles/${id}/stats`,
                method: 'get'
            });
        } catch (error) {
            console.error('获取文章统计信息失败:', error);
            throw error;
        }
    }
};

export default articleService;
export { articleService };