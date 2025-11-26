import type { ApiResponse } from './api';
import { UserStatus, MemberStatus, ResourceType } from './api';
import type { PaginatedResponse } from './api';

// 用户基础接口
export interface User {
    id: number;
    username?: string;
    email?: string;
    password?: string;
    nickname?: string;
    avatarUrl?: string;
    bio?: string;
    createdAt?: string;
    updatedAt?: string;
    lastLoginAt?: string;
    status?: UserStatus;
    emailVerified?: boolean;
    phoneVerified?: boolean;
    phone?: string;
    twoFactorEnabled?: boolean;
    roles?: Role[];
    member?: Member;
    followingCount?: number;
    followerCount?: number;
    articleCount?: number;
    momentCount?: number;
    website?: string;
    location?: string;

    // 兼容旧名称
    avatar?: string;
    name?: string;
}

// 用户更新DTO
export interface UserUpdateDTO {
    email?: string;
    nickname?: string;
    avatarUrl?: string;
    bio?: string;
}

// 用户统计信息接口
export interface UserStats {
    articleCount: number;
    momentCount: number;
    followingCount: number;
    followerCount: number;
    likeCount?: number;
    commentCount?: number;
    viewCount?: number;
}

// 用户注册DTO
export interface UserRegisterDTO {
    username: string;
    email: string;
    password: string;
}

// 登录请求DTO
export interface LoginRequestDTO {
    username: string;
    password: string;
}

// 兼容旧的类型名称
export type LoginRequest = LoginRequestDTO;
export type RegisterRequest = UserRegisterDTO;
export type UpdateProfileRequest = UserUpdateDTO;

// 登录响应
export interface LoginResponse {
    user: User;
    token: string;
}

// 注册响应
export interface RegisterResponse {
    user: User;
    token?: string;
}

// 通知类型
export type NotificationType = 'system' | 'comment' | 'like' | 'collect' | 'follow';

// 通知参数类型
export interface NotificationListParams {
    type?: NotificationType;
    page?: number;
    pageSize?: number;
    isRead?: boolean;
}

// 通知响应接口
export interface Notification {
    id: number;
    type: NotificationType;
    title: string;
    content: string;
    isRead: boolean;
    link?: string;
    createdAt: string;
}

// 通知列表响应接口
export interface NotificationListResponse {
    notifications: Notification[];
    pagination: {
        currentPage: number;
        totalPages: number;
        totalItems: number;
        pageSize: number;
    };
}

// 密码修改请求DTO
export interface ChangePasswordRequestDTO {
    oldPassword: string;
    newPassword: string;
}

// 角色接口
export interface Role {
    id: number;
    name: string;
    description?: string;
    createdAt: string;
    updatedAt: string;
    permissions?: Permission[];
}

// 角色创建DTO
export interface RoleCreateDTO {
    name: string;
    description?: string;
}

// 角色更新DTO
export interface RoleUpdateDTO {
    name: string;
    description?: string;
}

// 权限接口
export interface Permission {
    id: number;
    name: string;
    description?: string;
    resourceType?: ResourceType;
    action: string;
    createdAt: string;
    updatedAt: string;
}

// 权限创建DTO
export interface PermissionCreateDTO {
    name: string;
    description?: string;
    resourceType?: ResourceType;
    action: string;
}

// 权限更新DTO
export interface PermissionUpdateDTO {
    name: string;
    description?: string;
    resourceType?: ResourceType;
    action: string;
}

// 会员接口
export interface Member {
    id: number;
    createdAt: string;
    updatedAt: string;
    user: User;
    memberLevel: MemberLevelInfo;
    startDate: string;
    endDate: string;
    status: MemberStatus;
}

// 会员等级信息接口
export interface MemberLevelInfo {
    id: number;
    createdAt: string;
    updatedAt: string;
    name: string;
    level: number;
    description?: string;
    price?: number;
    durationDays?: number;
    permissions?: Permission[];
}

// 会员升级请求DTO
export interface UpgradeMemberRequestDTO {
    level: number;
}

// 用户响应
export type RUser = ApiResponse<User>;
// 角色响应
export type RRole = ApiResponse<Role>;
// 角色列表响应
export type RListRole = ApiResponse<Role[]>;
// 角色分页响应
export type RCustomPageRole = ApiResponse<PaginatedResponse<Role>>;
// 权限响应
export type RPermission = ApiResponse<Permission>;
// 权限列表响应
export type RListPermission = ApiResponse<Permission[]>;
// 权限分页响应
export type RCustomPagePermission = ApiResponse<PaginatedResponse<Permission>>;
// 会员响应
export type RMember = ApiResponse<Member>;
// 令牌响应
export type RToken = ApiResponse<{ access_token: string; token_type: string; expires_in: number }>;
// 布尔响应
export type RBoolean = ApiResponse<boolean>;
// 字符串响应
export type RString = ApiResponse<string>;
// Map响应
export type RMapStringString = ApiResponse<Record<string, string>>;
export type RMapStringBoolean = ApiResponse<Record<string, boolean>>;
export type RMapStringObject = ApiResponse<Record<string, any>>;
export type RMapStringLong = ApiResponse<Record<string, number>>;
// 空响应
export type RVoid = ApiResponse<{}>;

// 用户角色类型
export type UserRole = 'admin' | 'editor' | 'user' | 'guest';

// 关注关系接口
export interface Follow {
    id: number;
    followerId: number;
    followingId: number;
    createdAt: string;
    updatedAt: string;
}

// 会员激活请求DTO
export interface ActivateMemberRequestDTO {
    months: number;
    level: number;
}

// 会员续费请求DTO
export interface RenewMemberRequestDTO {
    months: number;
}