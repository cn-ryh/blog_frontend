import apiClient from '../axios';
import type { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse, User, UpdateProfileRequest, UserStats } from '../../types/user';
import { useUserStore } from '../../stores/user';

/**
 * 用户API服务
 */
const userService = {
    /**
     * 获取当前登录用户信息
     */
    async getCurrentUser(): Promise<User> {
        try {
            return await apiClient({
                url: '/users/current',
                method: 'get'
            });
        } catch (error) {
            console.error('获取用户信息失败:', error);
            throw error;
        }
    },

    /**
     * 获取用户统计数据
     */
    async getUserStats(): Promise<UserStats> {
        try {
            const response = await apiClient({
                url: '/users/stats',
                method: 'get'
            });
            return response.data;
        } catch (error) {
            console.error('获取用户统计数据失败:', error);
            throw error;
        }
    },

    /**
     * 更新用户信息
     * @param updateData 更新数据
     */
    async updateProfile(updateData: UpdateProfileRequest): Promise<User> {
        try {
            const response = await apiClient({
                url: '/users/update',
                method: 'put',
                data: updateData
            });
            return response.data;
        } catch (error) {
            console.error('更新用户信息失败:', error);
            throw error;
        }
    },

    /**
     * 用户登录
     * @param loginData 登录数据
     */
    async login(loginData: LoginRequest): Promise<LoginResponse> {
        try {
            const response = await apiClient({
                url: '/users/login',
                method: 'post',
                data: loginData
            });

            // 统一使用userStore管理token，避免localStorage和store混合使用
            const userStore = useUserStore();
            if (response && response.data && (response.data.token || response.data.accessToken)) {
                const token = response.data.token || response.data.accessToken;
                userStore.setToken(token);
            }
            return response.data;

        } catch (error) {
            console.error('登录失败:', error);
            throw error;
        }
    },

    /**
     * 用户注册
     * @param registerData 注册数据
     */
    async register(registerData: RegisterRequest): Promise<RegisterResponse> {
        try {
            return await apiClient({
                url: '/users/register',
                method: 'post',
                data: registerData
            });
        } catch (error) {
            console.error('注册失败:', error);
            throw error;
        }
    },

    /**
     * 修改密码
     * @param data 密码修改数据
     */
    async changePassword(data: { oldPassword: string; newPassword: string }): Promise<{ success: boolean; message: string }> {
        try {
            return await apiClient({
                url: '/users/change-password',
                method: 'post',
                data
            });
        } catch (error) {
            console.error('修改密码失败:', error);
            throw error;
        }
    },

    /**
     * 获取用户通知列表
     * @param params 查询参数
     */
    async getNotifications(params: Record<string, any> = {}): Promise<any> {
        try {
            return await apiClient({
                url: '/users/me/notifications',
                method: 'get',
                params
            });
        } catch (error) {
            console.error('获取通知列表失败:', error);
            throw error;
        }
    },

    /**
     * 标记通知为已读
     * @param id 通知ID
     */
    async markNotificationAsRead(id: number): Promise<{ success: boolean }> {
        try {
            return await apiClient({
                url: `/users/me/notifications/${id}/read`,
                method: 'put'
            });
        } catch (error) {
            console.error('标记通知已读失败:', error);
            throw error;
        }
    },

    /**
     * 标记所有通知为已读
     */
    async markAllNotificationsAsRead(): Promise<{ success: boolean; markedCount: number }> {
        try {
            return await apiClient({
                url: '/users/me/notifications/read-all',
                method: 'put'
            });
        } catch (error) {
            console.error('标记所有通知已读失败:', error);
            throw error;
        }
    },

    /**
     * 删除通知
     * @param id 通知ID
     */
    async deleteNotification(id: number): Promise<{ success: boolean }> {
        try {
            return await apiClient({
                url: `/users/me/notifications/${id}`,
                method: 'delete'
            });
        } catch (error) {
            console.error('删除通知失败:', error);
            throw error;
        }
    },

    /**
     * 获取用户收藏的文章列表
     * @param params 分页参数
     */
    async getCollectedArticles(params: { page?: number; pageSize?: number } = {}): Promise<any> {
        try {
            return await apiClient({
                url: '/users/me/collections',
                method: 'get',
                params
            });
        } catch (error) {
            console.error('获取收藏文章失败:', error);
            throw error;
        }
    },

    /**
     * 刷新token
     * @param refreshToken 刷新令牌
     */
    async refreshToken(refreshToken: string): Promise<{ token: string; refreshToken: string }> {
        try {
            if (!refreshToken) {
                throw new Error('没有可用的refreshToken');
            }

            const response = await apiClient({
                url: '/users/refresh',
                method: 'post',
                data: { refreshToken }
            });

            // 转换响应格式以匹配LoginResponse
            const formattedResponse = {
                token: response.data.accessToken || response.data.token,
                refreshToken: response.data.refreshToken
            };

            return formattedResponse;
        } catch (error) {
            console.error('刷新token失败:', error);
            // 刷新失败时清除本地token
            const userStore = useUserStore();
            userStore.logout();
            throw error;
        }
    },

    /**
     * 退出登录
     */
    async logout(): Promise<void> {
        try {
            await apiClient({
                url: '/users/logout',
                method: 'post'
            });

            // 使用store统一管理退出登录
            const userStore = useUserStore();
            userStore.logout();
        } catch (error) {
            console.error('退出登录失败:', error);
            // 即使API调用失败，也尝试清除本地token
            const userStore = useUserStore();
            userStore.logout();
            throw error;
        }
    }
};

export default userService;
export { userService };