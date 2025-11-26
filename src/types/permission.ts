import type { ApiResponse, PaginatedResponse } from './api';

// 权限基础接口
export interface Permission {
  id: number;
  name: string;
  code: string;
  description?: string;
  parentId?: number;
  level: number;
  sort: number;
  status: boolean;
  createdAt: string;
  updatedAt: string;
  children?: Permission[];
}

// 权限更新DTO
export interface PermissionUpdateDTO {
  name?: string;
  code?: string;
  description?: string;
  parentId?: number;
  sort?: number;
  status?: boolean;
}

// 权限搜索参数
export interface PermissionSearchParams {
  keyword?: string;
  parentId?: number;
  status?: boolean;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

// 权限响应类型
export type RPermission = ApiResponse<Permission>;
export type RListPermission = ApiResponse<Permission[]>;
export type RCustomPagePermission = ApiResponse<PaginatedResponse<Permission>>;