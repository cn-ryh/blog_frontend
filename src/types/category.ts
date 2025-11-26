import type { ApiResponse, PaginatedResponse } from './api';
import type { Article } from './article';

// 分类基础接口
export interface Category {
  id: number;
  name: string;
  slug: string;
  parent?: Category;
  children?: Category[];
  description?: string;
  sortOrder?: number;
  articles?: Article[];
  articleCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

// 分类创建DTO
export interface CategoryCreateDTO {
  name: string;
  slug: string;
  description?: string;
  sortOrder?: number;
  parentId?: number;
}

// 分类更新DTO
export interface CategoryUpdateDTO {
  name: string;
  slug: string;
  description?: string;
  sortOrder?: number;
  parentId?: number;
}

// 分类搜索参数
export interface CategorySearchParams {
  keyword?: string;
  parentId?: number;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

// 分类统计信息
export interface CategoryStats {
  categoryId: number;
  articleCount: number;
  viewCount?: number;
  likeCount?: number;
}

// 分类响应类型
export type RCategory = ApiResponse<Category>;
export type RListCategory = ApiResponse<Category[]>;
export type RCustomPageCategory = ApiResponse<PaginatedResponse<Category>>;

// 分类树节点接口
export interface CategoryTreeNode extends Category {
  children?: CategoryTreeNode[];
}