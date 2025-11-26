import type { ApiResponse, PaginatedResponse } from './api';

// 主题基础接口
export interface Theme {
  id: number;
  name: string;
  slug: string;
  description?: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  accentColor?: string;
  isDefault?: boolean;
  createdAt: string;
  updatedAt: string;
}

// 主题创建DTO
export interface ThemeCreateDTO {
  name: string;
  slug: string;
  description?: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  accentColor?: string;
  isDefault?: boolean;
}

// 主题更新DTO
export interface ThemeUpdateDTO {
  name?: string;
  description?: string;
  primaryColor?: string;
  secondaryColor?: string;
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
  isDefault?: boolean;
}

// 主题搜索参数
export interface ThemeSearchParams {
  keyword?: string;
  isDefault?: boolean;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

// 主题响应
export type RTheme = ApiResponse<Theme>;
// 主题列表响应
export type RListTheme = ApiResponse<Theme[]>;
// 主题分页响应
export type RCustomPageTheme = ApiResponse<PaginatedResponse<Theme>>;