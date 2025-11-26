import apiClient from '../axios';
import type { Role, RoleUpdateDTO, RRole, RListRole } from '../../types/role';

/**
 * 角色服务类，处理角色相关的API操作
 */
class RoleService {
  /**
   * 获取所有角色列表
   * @returns Promise<Role[]>
   */
  async getRoles(): Promise<Role[]> {
    try {
      const response = await apiClient.get<RListRole>('/roles');
      return response.data.data || [];
    } catch (error) {
      console.error('获取角色列表失败:', error);
      throw error;
    }
  }

  /**
   * 根据ID获取单个角色
   * @param id 角色ID
   * @returns Promise<Role>
   */
  async getRoleById(id: number): Promise<Role> {
    try {
      const response = await apiClient.get<RRole>(`/roles/${id}`);
      return response.data.data;
    } catch (error) {
      console.error(`获取角色ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 创建新角色
   * @param role 角色创建参数
   * @returns Promise<Role>
   */
  async createRole(role: Omit<Role, 'id' | 'createdAt' | 'updatedAt'>): Promise<Role> {
    try {
      const response = await apiClient.post<RRole>('/roles', role);
      return response.data.data;
    } catch (error) {
      console.error('创建角色失败:', error);
      throw error;
    }
  }

  /**
   * 更新角色
   * @param id 角色ID
   * @param params 角色更新参数
   * @returns Promise<Role>
   */
  async updateRole(id: number, params: RoleUpdateDTO): Promise<Role> {
    try {
      const response = await apiClient.put<RRole>(`/roles/${id}`, params);
      return response.data.data;
    } catch (error) {
      console.error(`更新角色ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 删除角色
   * @param id 角色ID
   * @returns Promise<void>
   */
  async deleteRole(id: number): Promise<void> {
    try {
      await apiClient.delete(`/roles/${id}`);
    } catch (error) {
      console.error(`删除角色ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 为角色分配权限
   * @param roleId 角色ID
   * @param permissionIds 权限ID数组
   * @returns Promise<Role>
   */
  async assignPermissions(roleId: number, permissionIds: number[]): Promise<Role> {
    try {
      const response = await apiClient.put<RRole>(`/roles/${roleId}/permissions`, { permissionIds });
      return response.data.data;
    } catch (error) {
      console.error(`为角色ID:${roleId}分配权限失败:`, error);
      throw error;
    }
  }

  /**
   * 获取角色的权限列表
   * @param roleId 角色ID
   * @returns Promise<any[]>
   */
  async getRolePermissions(roleId: number): Promise<any[]> {
    try {
      const response = await apiClient.get<any>(`/roles/${roleId}/permissions`);
      return response.data.data || [];
    } catch (error) {
      console.error(`获取角色ID:${roleId}的权限失败:`, error);
      throw error;
    }
  }
}

const roleService = new RoleService();
export default roleService;