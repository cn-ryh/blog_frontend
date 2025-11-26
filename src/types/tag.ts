import type { ApiResponse, PaginatedResponse } from './api';
import type { Article } from './article';

// 组合创建和更新DTO
export type TagCreateUpdateDTO = TagCreateDTO | TagUpdateDTO;

// 标签基础接口
export interface Tag {
  id: number;
  name: string;
  slug: string;
  articles?: Article[];
  articleCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

// 标签创建DTO
export interface TagCreateDTO {
  name: string;
  slug: string;
}

// 标签更新DTO
export interface TagUpdateDTO {
  name: string;
  slug?: string;
}

// 标签搜索参数
export interface TagSearchParams {
  keyword?: string;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

// 标签统计信息
export interface TagStats {
  tagId: number;
  articleCount: number;
  viewCount: number;
  likeCount: number;
}

// 标签响应
export type RTag = ApiResponse<Tag>;
// 标签列表响应
export type RListTag = ApiResponse<Tag[]>;
// 标签分页响应
export type RCustomPageTag = ApiResponse<PaginatedResponse<Tag>>;