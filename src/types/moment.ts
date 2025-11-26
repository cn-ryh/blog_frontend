import type { ApiResponse, PaginatedResponse } from './api';
import { MomentStatus, MomentVisibility } from './api';
import type { User } from './user';

// 组合创建和更新DTO
export type MomentCreateUpdateDTO = MomentCreateDTO | MomentUpdateDTO;

// 列表参数别名
export type MomentListParams = MomentSearchParams;

// 列表响应类型
export type MomentListResponse = RCustomPageMoment;

// 动态基础接口
export interface Moment {
    id: number;
    user: User;
    content: string;
    mediaUrls?: string[];
    status: MomentStatus;
    visibility: MomentVisibility;
    likeCount: number;
    commentCount: number;
    likes?: MomentLike[];
    comments?: MomentComment[];
    createdAt: string;
    updatedAt: string;

    // 兼容旧名称和扩展属性
    author: User;
    shareCount?: number;
    isPublic?: boolean;
}

// 动态创建DTO
export interface MomentCreateDTO {
    content: string;
    mediaUrls?: string[];
    visibility?: MomentVisibility;
}

// 动态更新DTO
export interface MomentUpdateDTO {
    content: string;
    mediaUrls?: string[];
    visibility?: MomentVisibility;
}

// 动态评论接口
export interface MomentComment {
    id: number;
    createdAt: string;
    updatedAt: string;
    moment: { content: string }; // 简化的moment引用
    user: User;
    content: string;
    parent?: MomentComment;
    replies?: MomentComment[];

    // 添加缺失的属性
    author: User;
    likeCount: number;
}

// 动态评论DTO
export interface MomentCommentDTO {
    content: string;
    parentId?: number;
}

// 动态点赞接口
export interface MomentLike {
    id: number;
    createdAt: string;
    updatedAt: string;
    momentId: number;
    userId: number;
    user: User;
}

// 动态点赞请求DTO
export interface MomentLikeDTO {
    momentId: number;
}

// 动态搜索参数
export interface MomentSearchParams {
    keyword?: string;
    userId?: number;
    status?: MomentStatus;
    visibility?: MomentVisibility;
    pageNumber?: number;
    pageSize?: number;
    sortBy?: string;
    sortOrder?: 'ASC' | 'DESC';
}

// 动态响应类型
export type RMoment = ApiResponse<Moment>;
export type RListMoment = ApiResponse<Moment[]>;
export type RCustomPageMoment = ApiResponse<PaginatedResponse<Moment>>;

// 动态评论响应类型
export type RMomentComment = ApiResponse<MomentComment>;
export type RListMomentComment = ApiResponse<MomentComment[]>;
export type RCustomPageMomentComment = ApiResponse<PaginatedResponse<MomentComment>>;

// 动态点赞响应类型
export type RMomentLike = ApiResponse<MomentLike>;