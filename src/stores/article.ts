import { defineStore } from 'pinia'
import type { Article, Comment } from '../types/article'
import articleService, { type ArticleListParams } from '../api/services/article.service'
import { useErrorStore } from './error'

export interface ArticleState {
    articles: Article[]
    currentArticle: Article | null
    comments: Comment[]
    loading: boolean
    error: string | null
    pagination: {
        currentPage: number
        totalPages: number
        totalItems: number
        pageSize: number
    }
    lastParams: ArticleListParams | null
}

export const useArticleStore = defineStore('article', {
    state: (): ArticleState => ({
        articles: [],
        currentArticle: null,
        comments: [],
        loading: false,
        error: null,
        pagination: {
            currentPage: 1,
            totalPages: 1,
            totalItems: 0,
            pageSize: 10
        },
        lastParams: null
    }),

    getters: {
        hasMoreArticles: (state) => state.pagination.currentPage < state.pagination.totalPages,
        isLoadingArticles: (state) => state.loading,
        getCurrentArticle: (state) => state.currentArticle,
        getArticleComments: (state) => state.comments
    },

    actions: {
        // 获取文章列表
        async fetchArticles(params: ArticleListParams = {}, append = false) {
            const errorStore = useErrorStore();
            this.lastParams = params;

            return errorStore.wrapAsyncOperation(async () => {
                const response = await articleService.getArticles(params)

                if (append) {
                    this.articles = [...this.articles, ...(response.content || [])]
                } else {
                    this.articles = response.content || []
                }
                this.pagination = {
                    currentPage: response.pageNumber || 1,
                    totalPages: response.totalPages || 1,
                    totalItems: response.totalElements || 0,
                    pageSize: response.pageSize || 10
                }
                return response;
            });
        },

        // 加载更多文章
        async loadMoreArticles() {
            if (!this.hasMoreArticles || this.loading) return

            const nextPage = this.pagination.currentPage + 1
            const params = {
                ...this.lastParams,
                page: nextPage
            }

            return this.fetchArticles(params, true)
        },

        // 获取文章详情
        async fetchArticleDetail(id: number) {
            const errorStore = useErrorStore();

            return errorStore.wrapAsyncOperation(async () => {
                // 直接调用获取文章详情的API
                const article = await articleService.getArticleDetail(id)
                this.currentArticle = article
                return article;
            });
        },

        // 点赞文章
        async likeArticle(id: number) {
            const errorStore = useErrorStore();

            return errorStore.wrapAsyncOperation(async () => {
                // 调用点赞API
                const result = await articleService.likeArticle(id)

                // 更新当前文章的点赞数
                if (this.currentArticle && this.currentArticle.id === id) {
                    this.currentArticle.likeCount = result.likeCount
                }

                // 更新文章列表中的点赞数
                const articleIndex = this.articles.findIndex(a => a.id === id)
                if (articleIndex !== -1) {
                    if (this.articles[articleIndex]) {
                        this.articles[articleIndex].likeCount = result.likeCount
                    }
                }

                return result;
            }, { showSuccess: true, successMessage: '点赞成功' });
        },

        // 获取文章评论
        async fetchComments(articleId: number, params = {}) {
            const errorStore = useErrorStore();

            return errorStore.wrapAsyncOperation(async () => {
                // 调用获取评论API
                const response = await articleService.getComments({ articleId, ...params })
                this.comments = response.comments || []
                return response;
            });
        },

        // 发表评论
        async createComment(articleId: number, content: string, parentId?: number) {
            const errorStore = useErrorStore();

            return errorStore.wrapAsyncOperation(async () => {
                // 调用创建评论API
                const newComment = await articleService.createComment({
                    articleId,
                    content,
                    parentId
                })

                if (parentId) {
                    // 如果是回复评论，需要更新评论树结构
                    // 这里可以根据实际的评论结构进行处理
                } else {
                    // 如果是顶级评论，直接添加到comments数组
                    this.comments.push(newComment)
                }

                // 更新文章评论数
                if (this.currentArticle && this.currentArticle.id === articleId && this.currentArticle.commentCount !== undefined) {
                    this.currentArticle.commentCount += 1
                }

                const articleIndex = this.articles.findIndex(a => a.id === articleId)
                if (articleIndex !== -1 && this.articles[articleIndex] && this.articles[articleIndex].commentCount !== undefined) {
                    this.articles[articleIndex].commentCount += 1
                }

                return newComment;
            }, { showSuccess: true, successMessage: '评论发表成功' });
        },

        // 获取归档
        async fetchArchive() {
            const errorStore = useErrorStore();

            return errorStore.wrapAsyncOperation(async () => {
                // 归档相关API可能不存在，暂时注释掉
                // const archive = await articleService.getArchive()
                return []; // 暂时返回空数组
            });
        },

        // 辅助方法：递归查找评论
        findCommentById(commentId: number, comments: Comment[]): Comment | null {
            for (const comment of comments) {
                if (comment.id === commentId) {
                    return comment
                }
                if (comment.replies) {
                    const found = this.findCommentById(commentId, comment.replies)
                    if (found) return found
                }
            }
            return null
        },

        // 清除错误
        clearError() {
            this.error = null
        },

        // 重置当前文章
        resetCurrentArticle() {
            this.currentArticle = null
            this.comments = []
        },

        // 重置文章列表
        resetArticles() {
            this.articles = []
            this.pagination = {
                currentPage: 1,
                totalPages: 1,
                totalItems: 0,
                pageSize: 10
            }
            this.lastParams = null
        }
    }
})