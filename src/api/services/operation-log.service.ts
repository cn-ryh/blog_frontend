import apiClient from '../axios';

// 操作日志查询参数接口
export interface OperationLogQueryParams {
  page?: number;
  pageSize?: number;
  username?: string;
  operation?: string;
  startTime?: string;
  endTime?: string;
  status?: number;
}

// 操作日志接口
export interface OperationLog {
  id: number;
  username: string;
  operation: string;
  method: string;
  path: string;
  ip: string;
  userAgent: string;
  params: string;
  status: number;
  errorMessage?: string;
  executionTime: number;
  createdAt: string;
}

// 操作日志列表响应接口
export interface OperationLogListResponse {
  records: OperationLog[];
  total: number;
  size: number;
  current: number;
  pages: number;
}

/**
 * 操作日志服务类，处理操作日志相关的API操作
 */
class OperationLogService {
  /**
   * 获取操作日志列表
   * @param params 查询参数
   * @returns Promise<OperationLogListResponse>
   */
  async getOperationLogs(params: OperationLogQueryParams = {}): Promise<OperationLogListResponse> {
    try {
      return await apiClient.get('/operation-logs', { params });
    } catch (error) {
      console.error('获取操作日志列表失败:', error);
      throw error;
    }
  }

  /**
   * 根据ID获取单个操作日志
   * @param id 日志ID
   * @returns Promise<OperationLog>
   */
  async getOperationLogById(id: number): Promise<OperationLog> {
    try {
      return await apiClient.get(`/operation-logs/${id}`);
    } catch (error) {
      console.error(`获取操作日志ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 删除操作日志
   * @param id 日志ID
   * @returns Promise<void>
   */
  async deleteOperationLog(id: number): Promise<void> {
    try {
      await apiClient.delete(`/operation-logs/${id}`);
    } catch (error) {
      console.error(`删除操作日志ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 批量删除操作日志
   * @param ids 日志ID数组
   * @returns Promise<void>
   */
  async batchDeleteOperationLogs(ids: number[]): Promise<void> {
    try {
      await apiClient.post('/operation-logs/batch-delete', { ids });
    } catch (error) {
      console.error('批量删除操作日志失败:', error);
      throw error;
    }
  }

  /**
   * 清空操作日志
   * @returns Promise<void>
   */
  async clearOperationLogs(): Promise<void> {
    try {
      await apiClient.delete('/operation-logs/clear');
    } catch (error) {
      console.error('清空操作日志失败:', error);
      throw error;
    }
  }

  /**
   * 获取操作日志统计信息
   * @returns Promise<any>
   */
  async getOperationLogStats(): Promise<any> {
    try {
      return await apiClient.get('/operation-logs/stats');
    } catch (error) {
      console.error('获取操作日志统计失败:', error);
      throw error;
    }
  }
}

const operationLogService = new OperationLogService();
export default operationLogService;