import apiClient from '../axios';

// 会员查询参数接口
export interface MemberQueryParams {
  page?: number;
  pageSize?: number;
  username?: string;
  email?: string;
  status?: number;
  startTime?: string;
  endTime?: string;
}

// 会员接口
export interface Member {
  id: number;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  memberLevel: string;
  points: number;
  lastLoginTime?: string;
  lastLoginIp?: string;
  status: number;
  createdAt: string;
  updatedAt: string;
}

// 会员列表响应接口
export interface MemberListResponse {
  records: Member[];
  total: number;
  size: number;
  current: number;
  pages: number;
}

// 会员更新参数接口
export interface MemberUpdateDTO {
  username?: string;
  email?: string;
  avatar?: string;
  bio?: string;
  memberLevel?: string;
  points?: number;
  status?: number;
}

/**
 * 会员服务类，处理会员相关的API操作
 */
class MemberService {
  /**
   * 获取会员列表
   * @param params 查询参数
   * @returns Promise<MemberListResponse>
   */
  async getMembers(params: MemberQueryParams = {}): Promise<MemberListResponse> {
    try {
      return await apiClient.get('/member', { params });
    } catch (error) {
      console.error('获取会员列表失败:', error);
      throw error;
    }
  }

  /**
   * 根据ID获取单个会员
   * @param id 会员ID
   * @returns Promise<Member>
   */
  async getMemberById(id: number): Promise<Member> {
    try {
      return await apiClient.get(`/member/${id}`);
    } catch (error) {
      console.error(`获取会员ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 更新会员信息
   * @param id 会员ID
   * @param params 会员更新参数
   * @returns Promise<Member>
   */
  async updateMember(id: number, params: MemberUpdateDTO): Promise<Member> {
    try {
      return await apiClient.put(`/member/${id}`, params);
    } catch (error) {
      console.error(`更新会员ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 删除会员
   * @param id 会员ID
   * @returns Promise<void>
   */
  async deleteMember(id: number): Promise<void> {
    try {
      await apiClient.delete(`/member/${id}`);
    } catch (error) {
      console.error(`删除会员ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 批量删除会员
   * @param ids 会员ID数组
   * @returns Promise<void>
   */
  async batchDeleteMembers(ids: number[]): Promise<void> {
    try {
      await apiClient.post('/member/batch-delete', { ids });
    } catch (error) {
      console.error('批量删除会员失败:', error);
      throw error;
    }
  }

  /**
   * 更新会员状态
   * @param id 会员ID
   * @param status 状态值
   * @returns Promise<Member>
   */
  async updateMemberStatus(id: number, status: number): Promise<Member> {
    try {
      return await apiClient.put(`/member/${id}/status`, { status });
    } catch (error) {
      console.error(`更新会员ID:${id}状态失败:`, error);
      throw error;
    }
  }

  /**
   * 获取会员统计信息
   * @returns Promise<any>
   */
  async getMemberStats(): Promise<any> {
    try {
      return await apiClient.get('/member/stats');
    } catch (error) {
      console.error('获取会员统计失败:', error);
      throw error;
    }
  }
}

const memberService = new MemberService();
export default memberService;