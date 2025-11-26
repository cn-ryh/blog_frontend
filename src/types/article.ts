import type { ApiResponse, PaginatedResponse, ArticleStatus, CommentStatus, OperationType, RequestMethod, OperationStatus } from './api';
import type { User } from './index';
import type { Category } from './category';
import type { Tag } from './tag';

// 简化的Category类型用于Article接口中的category属性
export interface ArticleCategory {
    id: number;
    name: string;
    slug?: string;
}

// 重新导出Category和Tag类型，保持向后兼容
export type { Category, Tag };

// 文章基础接口
export interface Article {
    id: number;
    createdAt: string;
    updatedAt: string;
    title: string;
    content: string;
    summary: string;
    author: User;
    status?: ArticleStatus;
    viewCount: number;
    likeCount: number;
    commentCount: number;
    publishedAt?: string;
    scheduledPublishAt?: string;
    category: ArticleCategory;
    coverImage?: string;
    minMemberLevel?: number;
    seoTitle?: string;
    seoKeywords?: string;
    seoDescription?: string;
    categories?: Category[];
    tags?: Tag[];
    comments?: Comment[];
    drafts?: ArticleDraft[];
    versions?: ArticleVersion[];
    premium?: boolean;
}

// 文章创建DTO
export interface ArticleCreateDTO {
    title: string;
    content: string;
    summary?: string;
    status?: ArticleStatus;
    categories?: number[];
    tags?: number[];
    seoTitle?: string;
    seoKeywords?: string;
    seoDescription?: string;
}

// 文章更新DTO
export interface ArticleUpdateDTO {
    title: string;
    content: string;
    summary?: string;
    status?: ArticleStatus;
    publishedAt?: string;
    seoTitle?: string;
    seoKeywords?: string;
    seoDescription?: string;
    categories?: Category[];
    tags?: Tag[];
}

// 文章草稿接口
export interface ArticleDraft {
    id: number;
    article?: Article;
    title: string;
    content: string;
    version: number;
    createdAt: string;
    updatedAt: string;
}

// 文章版本接口
export interface ArticleVersion {
    id: number;
    article?: Partial<Article>;
    title: string;
    content: string;
    createdBy: User;
    versionNumber: number;
    createdAt: string;
    updatedAt: string;
}

// 文章搜索参数
export interface ArticleSearchParams {
    keyword?: string;
    categoryId?: number;
    tagId?: number;
    status?: ArticleStatus;
    authorId?: number;
    startDate?: string;
    endDate?: string;
    pageNumber?: number;
    pageSize?: number;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
}

// 文章列表项（简化版）
export interface ArticleListItem {
    id: number;
    title: string;
    summary?: string;
    author: { id: number; username: string; avatar?: string };
    categories?: { id: number; name: string; slug: string }[];
    tags?: { id: number; name: string; slug: string }[];
    viewCount: number;
    commentCount: number;
    likeCount: number;
    createdAt: string;
    publishedAt?: string;
}

// 操作日志接口
export interface OperationLog {
    id: number;
    createdAt: string;
    updatedAt: string;
    user?: User;
    username: string;
    operationType: OperationType;
    operationDesc: string;
    requestUrl: string;
    requestMethod: RequestMethod;
    requestParams: string;
    ipAddress: string;
    userAgent: string;
    status: OperationStatus;
    errorMsg?: string;
}

// 操作日志批量删除DTO
export interface OperationLogBatchDeleteDTO {
    ids: number[];
}

// 文章响应
export type RArticle = ApiResponse<Article>;
// 文章列表响应
export type RListArticle = ApiResponse<Article[]>;
// 文章分页响应
export type RCustomPageArticle = ApiResponse<PaginatedResponse<Article>>;

// 文章列表响应类型
export type ArticleListParams = ArticleSearchParams
export type ArticleListResponse = PaginatedResponse<Article>
// 文章草稿响应
export type RArticleDraft = ApiResponse<ArticleDraft>;
// 文章版本响应
export type RArticleVersion = ApiResponse<ArticleVersion>;
// 操作日志列表响应
export type RListOperationLog = ApiResponse<OperationLog[]>;
// 操作日志批量删除DTO
export interface OperationLogBatchDeleteDTO {
    ids: number[];
}

// 操作日志响应
export type ROperationLog = ApiResponse<OperationLog>;
export type RCustomPageOperationLog = ApiResponse<PaginatedResponse<OperationLog>>;


// 文章草稿保存DTO
export interface ArticleDraftSaveDTO {
    title: string;
    content: string;
    summary?: string;
    categories?: number[];
    tags?: number[];
}

// 文章发布DTO
export interface ArticlePublishDTO {
    id: number;
    title: string;
    content: string;
    summary?: string;
    status?: ArticleStatus.PUBLISHED;
    publishedAt?: string;
    categories?: number[];
    tags?: number[];
    seoTitle?: string;
    seoKeywords?: string;
    seoDescription?: string;
}

// 文章封面图更新DTO
export interface ArticleCoverUpdateDTO {
    coverImage: string;
}

// 文章统计信息接口
export interface ArticleStats {
    totalCount: number;
    publishedCount: number;
    draftCount: number;
    viewCount: number;
    commentCount: number;
    likeCount: number;
}

// 文章趋势数据
export interface ArticleTrendData {
    date: string;
    viewCount: number;
    likeCount: number;
    commentCount: number;
}

// 归档文章分组
export interface ArchiveGroup {
    year: string
    months: Array<{
        month: string
        articles: ArticleListItem[]
    }>
}

// 搜索结果类型
export interface SearchResult {
    type: 'article' | 'category' | 'tag' | 'moment' | 'user'
    id: number
    title: string
    summary?: string
    slug?: string
    date?: string
    avatar?: string
}

// 评论相关类型
export interface Comment {
    id: number;
    createdAt: string;
    updatedAt: string;
    article: Article;
    user: User;
    content: string;
    parent?: Comment;
    replies?: Comment[];
    likeCount: number;
    status: CommentStatus;
    likes?: CommentLike[];
    author: User;
}

// 评论点赞接口
export interface CommentLike {
    id: number;
    createdAt: string;
    updatedAt: string;
    comment: Comment;
    user: User;
}

// 评论创建DTO
export interface CommentCreateDTO {
    articleId: number;
    content: string;
    parentId?: number;
    isAnonymous?: boolean;
}

// 评论更新DTO
export interface CommentUpdateDTO {
    content: string;
}

// 评论搜索参数
export interface CommentSearchParams {
    articleId?: number;
    userId?: number;
    status?: CommentStatus;
    startDate?: string;
    endDate?: string;
    pageNumber?: number;
    pageSize?: number;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
}

// 评论响应类型
export type RComment = ApiResponse<Comment>;
export type RListComment = ApiResponse<Comment[]>;
export type RCustomPageComment = ApiResponse<PaginatedResponse<Comment>>;