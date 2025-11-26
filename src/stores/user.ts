import { defineStore } from 'pinia';
import type { User, LoginRequest, RegisterRequest } from '../types/user';
import userService from '../api/services/user.service';
import { useErrorStore } from './error';

// 创建store
export const useUserStore = defineStore('user', {
    state: () => ({
        // 内部状态管理
        _token: '',
        _refreshToken: '',
        _user: null as User | null,
        isAuthenticated: false,
        loading: false,
        error: null as string | null,
        // 初始化状态标志
        _isInitialized: false,
        // 初始化Promise，用于防止并发初始化
        _initPromise: null as Promise<boolean> | null,
        // 验证token的Promise，用于防止并发验证请求
        _validatePromise: null as Promise<boolean> | null,
    }),

    getters: {
        // 计算属性
        token(): string {
            return this._token;
        },

        refreshToken(): string {
            return this._refreshToken;
        },

        user(): User | null {
            return this._user;
        },

        // 获取用户角色
        role(): string {
            console.log(this._user)
            return this._user?.roles?.[0]?.name || 'user';
        },
        
        // 是否已经初始化
        isInitialized(): boolean {
            return this._isInitialized;
        },
    },

    actions: {
        // 设置用户信息
        setUser(user: User | null) {
            this._user = user;
        },

        // 设置token
        setToken(token: string) {
            this._token = token;
        },

        // 设置refreshToken
        setRefreshToken(token: string) {
            this._refreshToken = token;
        },

        // 确保用户状态已初始化（非阻塞）
        ensureInitialized() {
            if (!this._isInitialized && !this._initPromise) {
                // 开始初始化，但不等待完成
                this._initPromise = this.init().finally(() => {
                    this._initPromise = null;
                });
            }
        },
        
        // 等待用户状态初始化完成（阻塞）
        async waitForInit() {
            if (!this._isInitialized) {
                if (!this._initPromise) {
                    this._initPromise = this.init().finally(() => {
                        this._initPromise = null;
                    });
                }
                await this._initPromise;
            }
            return this._isInitialized;
        },
        
        // 初始化用户状态 - 现在返回Promise以便路由守卫可以等待
        async init() {
            // 如果已经初始化，直接返回
            if (this._isInitialized) {
                return true;
            }
            
            try {
                // 从存储中恢复token和用户信息 - 使用一致的键名
                const token = localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken');
                const refreshToken = localStorage.getItem('refreshToken') || sessionStorage.getItem('refreshToken');

                if (token) {
                    this.setToken(token);
                    if (refreshToken) {
                        this.setRefreshToken(refreshToken);
                    }

                    // 验证token并获取用户信息 - 现在会等待验证完成
                    const result = await this.validateToken();
                    this._isInitialized = true;
                    return result;
                }
                this._isInitialized = true;
                return false;
            } catch (error) {
                console.error('初始化用户状态失败:', error);
                this.clearUserData();
                this._isInitialized = true;
                return false;
            }
        },

        // 验证token有效性
        async validateToken() {
            // 防止并发验证请求
            if (this._validatePromise) {
                return this._validatePromise;
            }
            
            this._validatePromise = this._doValidateToken().finally(() => {
                this._validatePromise = null;
            });
            
            return this._validatePromise;
        },
        
        // 实际执行token验证的方法
        async _doValidateToken() {
            try {
                const user = await userService.getCurrentUser();
                this.setUser(user);
                this.isAuthenticated = true;
                return true;
            } catch (error) {
                console.error('Token验证失败:', error);
                this.clearUserData();
                return false;
            }
        },

        // 登录
        async login(credentials: LoginRequest) {
            const errorStore = useErrorStore();
            try {
                this.loading = true;
                this.clearError();

                // 使用userService调用登录API
                const response = await userService.login(credentials);

                // 保存token信息
                this.setToken(response.token);
                
                // 由于LoginResponse类型中没有refreshToken，我们将token同时用作refreshToken
                this.setRefreshToken(response.token);
                
                // 同时存储到localStorage和sessionStorage以确保安全性和持久化
                localStorage.setItem('accessToken', response.token);
                localStorage.setItem('refreshToken', response.token);
                sessionStorage.setItem('accessToken', response.token);
                sessionStorage.setItem('refreshToken', response.token);
                
                // 登录成功后，主动获取一次完整的用户信息，确保包含完整的角色信息
                const fullUserInfo = await userService.getCurrentUser();
                this.setUser(fullUserInfo);

                this.isAuthenticated = true;
                errorStore.addToast('登录成功', 'success');

                return { ...response, user: fullUserInfo };
            } catch (error: any) {
                this.error = error.message || '登录失败，请检查用户名和密码';
                errorStore.addToast(this.error || '登录失败', 'error');
                throw error;
            } finally {
                this.loading = false;
            }
        },

        // 注册
        async register(data: RegisterRequest) {
            const errorStore = useErrorStore();
            try {
                this.loading = true;
                this.clearError();

                const response = await userService.register(data);

                // 自动登录 - 使用注册时的用户名
                await this.login({
                    username: data.username,
                    password: data.password
                });

                errorStore.addToast('注册成功', 'success');
                return response;
            } catch (error: any) {
                this.error = error.message || '注册失败，请稍后重试';
                errorStore.addToast(this.error || '注册失败', 'error');
                throw error;
            } finally {
                this.loading = false;
            }
        },

        // 更新用户信息
        async updateProfile(data: Partial<User>) {
            const errorStore = useErrorStore();
            try {
                this.loading = true;
                this.clearError();

                const updatedUser = await userService.updateProfile(data);
                this.setUser(updatedUser);

                errorStore.addToast('个人信息更新成功', 'success');
                return updatedUser;
            } catch (error: any) {
                this.error = error.message || '更新失败，请稍后重试';
                errorStore.addToast(this.error || '更新失败', 'error');
                throw error;
            } finally {
                this.loading = false;
            }
        },

        // 修改密码
        async changePassword(data: { currentPassword: string; newPassword: string; confirmPassword: string }) {
            const errorStore = useErrorStore();
            try {
                this.loading = true;
                this.clearError();

                // 验证密码一致性
                if (data.newPassword !== data.confirmPassword) {
                    throw new Error('两次输入的新密码不一致');
                }

                // 调用服务，注意参数映射
                const result = await userService.changePassword({
                    oldPassword: data.currentPassword,
                    newPassword: data.newPassword
                });

                errorStore.addToast(result.message || '密码修改成功', 'success');
                return result;
            } catch (error: any) {
                this.error = error.message || '密码修改失败';
                errorStore.addToast(this.error || '密码修改失败', 'error');
                throw error;
            } finally {
                this.loading = false;
            }
        },

        // 退出登录
        async logout() {
            const errorStore = useErrorStore();
            try {
                // 清除用户状态
                this.setToken('');
                this.setRefreshToken('');
                this.setUser(null);
                this.isAuthenticated = false;

                // 清除所有相关的存储项 - 使用一致的键名
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
                sessionStorage.removeItem('accessToken');
                sessionStorage.removeItem('refreshToken');
                localStorage.removeItem('userData');
                localStorage.removeItem('authToken');
                localStorage.removeItem('authExpiry');
                
                // 重置初始化状态，以便下次访问时重新初始化
                this._isInitialized = false;

                errorStore.addToast('已退出登录', 'success');
            } catch (error) {
                console.error('退出登录时发生错误:', error);
                // 即使出错也继续清除状态
                this.clearUserData();
                // 即使出错也要重置初始化状态
                this._isInitialized = false;
            }
        },

        // 刷新token
        async refreshAuthToken() {
            // 获取存储的refreshToken
            const storedRefreshToken = localStorage.getItem('refreshToken') || sessionStorage.getItem('refreshToken');
            if (!storedRefreshToken) return false;

            try {
                const response = await userService.refreshToken(storedRefreshToken);
                this.setToken(response.token);
                if (response.refreshToken) {
                    this.setRefreshToken(response.refreshToken);
                }

                // 根据原有存储位置更新token
                const wasPersisted = localStorage.getItem('accessToken') !== null;
                if (wasPersisted) {
                    localStorage.setItem('accessToken', response.token);
                    if (response.refreshToken) {
                        localStorage.setItem('refreshToken', response.refreshToken);
                    }
                } else {
                    sessionStorage.setItem('accessToken', response.token);
                    if (response.refreshToken) {
                        sessionStorage.setItem('refreshToken', response.refreshToken);
                    }
                }

                return true;
            } catch (error) {
                console.error('刷新token失败:', error);
                this.logout();
                return false;
            }
        },

        // 检查权限
        hasPermission(requiredRole: string): boolean {
            if (!this._user) return false;

            // 角色权限映射
            const rolePermissions: Record<string, string[]> = {
                admin: ['admin', 'editor', 'user'],
                editor: ['editor', 'user'],
                user: ['user']
            };

            // 获取用户角色拥有的权限列表
            const userRole = this._user.roles?.[0]?.name || 'user';
            const userPermissions = rolePermissions[userRole] || rolePermissions.user;

            // 检查是否拥有所需权限
            return userPermissions ? userPermissions.includes(requiredRole) : false;
        },

        // 清除错误信息
        clearError() {
            this.error = null;
        },

        // 清除用户数据（内部使用）
        clearUserData() {
            this.setToken('');
            this.setRefreshToken('');
            this.setUser(null);
            this.isAuthenticated = false;
            this.error = null;
            
            // 清除存储中的token
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
            sessionStorage.removeItem('accessToken');
            sessionStorage.removeItem('refreshToken');
        },
        
        // 重置初始化状态（在需要重新初始化时使用）
        resetInit() {
            this._isInitialized = false;
        }
    }
});

// 导出一个辅助函数，用于创建并自动初始化userStore
export function createInitializedUserStore() {
    const store = useUserStore();
    // 自动触发初始化，但不等待完成
    store.ensureInitialized();
    return store;
}