import type { ApiResponse, PaginatedResponse } from './api';
import { NotificationType, NotificationStatus } from './api';
import type { User } from './user';

// 列表参数别名
export type NotificationListParams = NotificationSearchParams;

// 列表响应类型
export type NotificationListResponse = RCustomPageNotification;

// 通知基础接口
export interface Notification {
  id: number;
  createdAt: string;
  updatedAt: string;
  sender?: User;
  receiver: User;
  type: NotificationType;
  content: string;
  relatedUrl?: string;
  readStatus: NotificationStatus;
  extraData?: string;
  
  // 兼容性属性
  isRead: boolean;
  title?: string;
  link?: string;
}

// 通知搜索参数
export interface NotificationSearchParams {
  type?: NotificationType;
  readStatus?: NotificationStatus;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
}

// 通知响应
export type RNotification = ApiResponse<Notification>;
// 通知列表响应
export type RListNotification = ApiResponse<Notification[]>;
// 通知分页响应
export type RCustomPageNotification = ApiResponse<PaginatedResponse<Notification>>;