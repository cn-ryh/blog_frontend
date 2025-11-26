import apiClient from '../axios';
import type { Permission, PermissionUpdateDTO, RPermission, RListPermission } from '../../types/permission';

/**
 * 权限服务类，处理权限相关的API操作
 */
class PermissionService {
  /**
   * 获取所有权限列表
   * @returns Promise<Permission[]>
   */
  async getPermissions(): Promise<Permission[]> {
    try {
      const response = await apiClient.get<RListPermission>('/permissions');
      return response.data.data || [];
    } catch (error) {
      console.error('获取权限列表失败:', error);
      throw error;
    }
  }

  /**
   * 根据ID获取单个权限
   * @param id 权限ID
   * @returns Promise<Permission>
   */
  async getPermissionById(id: number): Promise<Permission> {
    try {
      const response = await apiClient.get<RPermission>(`/permissions/${id}`);
      return response.data.data;
    } catch (error) {
      console.error(`获取权限ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 创建新权限
   * @param permission 权限创建参数
   * @returns Promise<Permission>
   */
  async createPermission(permission: Omit<Permission, 'id' | 'createdAt' | 'updatedAt'>): Promise<Permission> {
    try {
      const response = await apiClient.post<RPermission>('/permissions', permission);
      return response.data.data;
    } catch (error) {
      console.error('创建权限失败:', error);
      throw error;
    }
  }

  /**
   * 更新权限
   * @param id 权限ID
   * @param params 权限更新参数
   * @returns Promise<Permission>
   */
  async updatePermission(id: number, params: PermissionUpdateDTO): Promise<Permission> {
    try {
      const response = await apiClient.put<RPermission>(`/permissions/${id}`, params);
      return response.data.data;
    } catch (error) {
      console.error(`更新权限ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 删除权限
   * @param id 权限ID
   * @returns Promise<void>
   */
  async deletePermission(id: number): Promise<void> {
    try {
      await apiClient.delete(`/permissions/${id}`);
    } catch (error) {
      console.error(`删除权限ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 获取权限树结构
   * @returns Promise<any[]>
   */
  async getPermissionTree(): Promise<any[]> {
    try {
      const response = await apiClient.get<any>('/permissions/tree');
      return response.data.data || [];
    } catch (error) {
      console.error('获取权限树失败:', error);
      throw error;
    }
  }

  /**
   * 获取当前用户的权限列表
   * @returns Promise<string[]>
   */
  async getCurrentUserPermissions(): Promise<string[]> {
    try {
      const response = await apiClient.get<any>('/permissions/current');
      return response.data.data || [];
    } catch (error) {
      console.error('获取当前用户权限失败:', error);
      throw error;
    }
  }
}

const permissionService = new PermissionService();
export default permissionService;