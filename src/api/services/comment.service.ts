import apiClient from '../axios';

// 评论查询参数接口
export interface CommentQueryParams {
  page?: number;
  pageSize?: number;
  articleId?: number;
  momentId?: number;
  username?: string;
  content?: string;
  status?: number;
  startTime?: string;
  endTime?: string;
}

// 评论接口
export interface Comment {
  id: number;
  articleId?: number;
  momentId?: number;
  content: string;
  author: {
    id: number;
    name: string;
    avatar: string;
  };
  parentId?: number;
  likeCount: number;
  status: number;
  isAnonymous: boolean;
  createdAt: string;
  updatedAt: string;
  replies?: Comment[];
}

// 评论列表响应接口
export interface CommentListResponse {
  comments: Comment[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    pageSize: number;
  };
}

// 评论更新参数接口
export interface CommentUpdateDTO {
  content?: string;
  status?: number;
}

/**
 * 评论服务类，处理评论相关的API操作
 */
class CommentService {
  /**
   * 获取评论列表
   * @param params 查询参数
   * @returns Promise<CommentListResponse>
   */
  async getComments(params: CommentQueryParams = {}): Promise<CommentListResponse> {
    try {
      return await apiClient.get('/comments', { params });
    } catch (error) {
      console.error('获取评论列表失败:', error);
      throw error;
    }
  }

  /**
   * 根据ID获取单个评论
   * @param id 评论ID
   * @returns Promise<Comment>
   */
  async getCommentById(id: number): Promise<Comment> {
    try {
      return await apiClient.get(`/comments/${id}`);
    } catch (error) {
      console.error(`获取评论ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 获取文章评论
   * @param articleId 文章ID
   * @param params 查询参数
   * @returns Promise<CommentListResponse>
   */
  async getArticleComments(articleId: number, params?: Omit<CommentQueryParams, 'articleId'>): Promise<CommentListResponse> {
    try {
      return await apiClient.get(`/comments/article/${articleId}`, { params });
    } catch (error) {
      console.error(`获取文章ID:${articleId}的评论失败:`, error);
      throw error;
    }
  }

  /**
   * 创建评论
   * @param data 评论数据
   * @returns Promise<Comment>
   */
  async createComment(data: {
    articleId?: number;
    momentId?: number;
    content: string;
    parentId?: number;
    isAnonymous?: boolean;
  }): Promise<Comment> {
    try {
      return await apiClient.post('/comments', data);
    } catch (error) {
      console.error('创建评论失败:', error);
      throw error;
    }
  }

  /**
   * 更新评论
   * @param id 评论ID
   * @param params 评论更新参数
   * @returns Promise<Comment>
   */
  async updateComment(id: number, params: CommentUpdateDTO): Promise<Comment> {
    try {
      return await apiClient.put(`/comments/${id}`, params);
    } catch (error) {
      console.error(`更新评论ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 删除评论
   * @param id 评论ID
   * @returns Promise<void>
   */
  async deleteComment(id: number): Promise<void> {
    try {
      await apiClient.delete(`/comments/${id}`);
    } catch (error) {
      console.error(`删除评论ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 审核评论
   * @param id 评论ID
   * @param status 审核状态（1通过，2拒绝）
   * @returns Promise<Comment>
   */
  async auditComment(id: number, status: number): Promise<Comment> {
    try {
      return await apiClient.put(`/comments/${id}/audit`, { status });
    } catch (error) {
      console.error(`审核评论ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 点赞评论
   * @param id 评论ID
   * @returns Promise<{ liked: boolean; likeCount: number }>
   */
  async likeComment(id: number): Promise<{ liked: boolean; likeCount: number }> {
    try {
      return await apiClient.post(`/comments/${id}/like`);
    } catch (error) {
      console.error(`点赞评论ID:${id}失败:`, error);
      throw error;
    }
  }

  /**
   * 取消点赞评论
   * @param id 评论ID
   * @returns Promise<{ liked: boolean; likeCount: number }>
   */
  async unlikeComment(id: number): Promise<{ liked: boolean; likeCount: number }> {
    try {
      return await apiClient.delete(`/comments/${id}/like`);
    } catch (error) {
      console.error(`取消点赞评论ID:${id}失败:`, error);
      throw error;
    }
  }
}

const commentService = new CommentService();
export default commentService;