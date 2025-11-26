// 通用响应类型
export interface ApiResponse<T = any> {
    code: number;
    message: string;
    data: T;
}

// 统一响应类型别名
export type R<T = any> = ApiResponse<T>;

// 分页响应基础类型
export interface PageInfo {
    pageNumber: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
    first: boolean;
    last: boolean;
}

// 通用分页响应类型
export interface PaginatedResponse<T> extends PageInfo {
    content: T[];
}

// 操作类型枚举
export enum OperationType {
    USER_LOGIN = 'USER_LOGIN',
    USER_REGISTER = 'USER_REGISTER',
    USER_UPDATE = 'USER_UPDATE',
    ARTICLE_CREATE = 'ARTICLE_CREATE',
    ARTICLE_UPDATE = 'ARTICLE_UPDATE',
    ARTICLE_DELETE = 'ARTICLE_DELETE',
    MOMENT_CREATE = 'MOMENT_CREATE',
    MOMENT_DELETE = 'MOMENT_DELETE',
    COMMENT_CREATE = 'COMMENT_CREATE',
    COMMENT_DELETE = 'COMMENT_DELETE',
    LIKE = 'LIKE',
    SYSTEM_ADMIN = 'SYSTEM_ADMIN'
}

// 请求方法枚举
export enum RequestMethod {
    GET = 'GET',
    POST = 'POST',
    PUT = 'PUT',
    DELETE = 'DELETE',
    PATCH = 'PATCH',
    HEAD = 'HEAD',
    OPTIONS = 'OPTIONS',
    TRACE = 'TRACE'
}

// 操作状态枚举
export enum OperationStatus {
    SUCCESS = 'SUCCESS',
    FAILED = 'FAILED',
    PROCESSING = 'PROCESSING',
    PARTIAL_SUCCESS = 'PARTIAL_SUCCESS'
}

// 通用ID参数
export interface IdParams {
    id: number;
}

// 通用分页参数
export interface PaginationParams {
    pageNumber?: number;
    pageSize?: number;
}

// 通用搜索参数
export interface SearchParams extends PaginationParams {
    keyword?: string;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
}

// 权限资源类型枚举
export enum ResourceType {
    ARTICLE = 'ARTICLE',
    MOMENT = 'MOMENT',
    COMMENT = 'COMMENT',
    USER = 'USER',
    ROLE = 'ROLE',
    PERMISSION = 'PERMISSION',
    CATEGORY = 'CATEGORY',
    TAG = 'TAG',
    PAYMENT = 'PAYMENT',
    MEMBER = 'MEMBER',
    LOG = 'LOG',
    CONFIG = 'CONFIG'
}

// 文章状态枚举
export enum ArticleStatus {
    DRAFT = 'DRAFT',
    PUBLISHED = 'PUBLISHED',
    OFFLINE = 'OFFLINE',
    REVIEWING = 'REVIEWING'
}

// 评论状态枚举
export enum CommentStatus {
    PENDING = 'PENDING',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED',
    DELETED = 'DELETED'
}

// 动态状态枚举
export enum MomentStatus {
    PUBLISHED = 'PUBLISHED',
    REVIEWING = 'REVIEWING',
    REJECTED = 'REJECTED',
    DELETED = 'DELETED'
}

// 动态可见性枚举
export enum MomentVisibility {
    PUBLIC = 'PUBLIC',
    FOLLOWERS_ONLY = 'FOLLOWERS_ONLY',
    PRIVATE = 'PRIVATE'
}

// 通知类型枚举
export enum NotificationType {
    COMMENT = 'comment',
    LIKE = 'like',
    SYSTEM = 'system',
    MENTION = 'mention',
    FOLLOW = 'follow',
    PAYMENT = 'payment',
    RENEWAL = 'renewal',
    UPGRADE = 'upgrade'
}

// 通知状态枚举
export enum NotificationStatus {
    UNREAD = 'unread',
    READ = 'read'
}

// 用户状态枚举
export enum UserStatus {
    NORMAL = 'NORMAL',
    DISABLED = 'DISABLED',
    PENDING_ACTIVATION = 'PENDING_ACTIVATION',
    LOCKED = 'LOCKED'
}

// 会员状态枚举
export enum MemberStatus {
    ACTIVE = 'ACTIVE',
    EXPIRED = 'EXPIRED',
    PAUSED = 'PAUSED',
    CANCELLED = 'CANCELLED'
}

// 会员等级枚举
export enum MemberLevel {
    FREE = 0,
    BRONZE = 1,
    SILVER = 2,
    GOLD = 3,
    PLATINUM = 4
}

// 响应状态码枚举
export enum ResponseCode {
    SUCCESS = 200,
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
    FORBIDDEN = 403,
    NOT_FOUND = 404,
    INTERNAL_ERROR = 500
}