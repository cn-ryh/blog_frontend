import type { ApiResponse, PaginatedResponse } from './api';
import type { Permission } from './permission';

// 角色基础接口
export interface Role {
  id: number;
  name: string;
  code: string;
  description?: string;
  status: boolean;
  permissions?: Permission[];
  permissionIds?: number[];
  createdAt: string;
  updatedAt: string;
}

// 角色更新DTO
export interface RoleUpdateDTO {
  name?: string;
  code?: string;
  description?: string;
  status?: boolean;
  permissionIds?: number[];
}

// 角色搜索参数
export interface RoleSearchParams {
  keyword?: string;
  status?: boolean;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

// 角色响应类型
export type RRole = ApiResponse<Role>;
export type RListRole = ApiResponse<Role[]>;
export type RCustomPageRole = ApiResponse<PaginatedResponse<Role>>;