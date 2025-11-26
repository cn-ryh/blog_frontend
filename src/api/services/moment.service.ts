import apiClient from '../axios'
import type {
    MomentCreateUpdateDTO,
    MomentListParams,
    MomentListResponse,
    RMoment,
    MomentComment
} from '../../types/moment'

const momentService = {
    /**
     * 获取动态列表
     * @param params 查询参数
     * @returns 动态列表响应
     */
    getMoments(params?: MomentListParams) {
        return apiClient.get<MomentListResponse>('/moments', { params })
    },

    /**
     * 获取动态详情
     * @param id 动态ID
     * @returns 动态详情
     */
    getMomentById(id: number) {
        return apiClient.get<RMoment>(`/moments/${id}`)
    },

    /**
     * 创建动态
     * @param data 动态数据
     * @returns 创建的动态
     */
    createMoment(data: MomentCreateUpdateDTO) {
        return apiClient.post<RMoment>('/moments', data)
    },

    /**
     * 更新动态
     * @param id 动态ID
     * @param data 更新数据
     * @returns 更新后的动态
     */
    updateMoment(id: number, data: MomentCreateUpdateDTO) {
        return apiClient.put<RMoment>(`/moments/${id}`, data)
    },

    /**
     * 删除动态
     * @param id 动态ID
     * @returns 操作结果
     */
    deleteMoment(id: number) {
        return apiClient.delete<{ message: string }>(`/moments/${id}`)
    },

    /**
     * 点赞动态
     * @param id 动态ID
     * @returns 操作结果
     */
    likeMoment(id: number) {
        return apiClient.post<{ liked: boolean; likeCount: number }>(`/moments/${id}/like`)
    },

    /**
     * 取消点赞动态
     * @param id 动态ID
     * @returns 操作结果
     */
    unlikeMoment(id: number) {
        return apiClient.delete<{ liked: boolean; likeCount: number }>(`/moments/${id}/like`)
    },

    /**
     * 分享动态
     * @param id 动态ID
     * @returns 操作结果
     */
    shareMoment(id: number) {
        return apiClient.post<{ shareCount: number }>(`/moments/${id}/share`)
    },

    /**
     * 获取动态评论
     * @param id 动态ID
     * @param params 分页参数
     * @returns 评论列表
     */
    getMomentComments(id: number, params?: { page?: number; pageSize?: number }) {
        return apiClient.get<{
            comments: MomentComment[]
            pagination: {
                currentPage: number
                totalPages: number
                totalItems: number
                pageSize: number
            }
        }>(`/moments/${id}/comments`, { params })
    },

    /**
     * 发表动态评论
     * @param id 动态ID
     * @param data 评论数据
     * @returns 创建的评论
     */
    createMomentComment(id: number, data: { content: string; parentId?: number }) {
        return apiClient.post<MomentComment>(`/moments/${id}/comments`, data)
    },

    /**
     * 删除评论
     * @param momentId 动态ID
     * @param commentId 评论ID
     * @returns 操作结果
     */
    deleteMomentComment(momentId: number, commentId: number) {
        return apiClient.delete<{ message: string }>(`/moments/${momentId}/comments/${commentId}`)
    },

    /**
     * 点赞评论
     * @param momentId 动态ID
     * @param commentId 评论ID
     * @returns 操作结果
     */
    likeComment(momentId: number, commentId: number) {
        return apiClient.post<{ liked: boolean; likeCount: number }>(`/moments/${momentId}/comments/${commentId}/like`)
    },

    /**
     * 取消点赞评论
     * @param momentId 动态ID
     * @param commentId 评论ID
     * @returns 操作结果
     */
    unlikeComment(momentId: number, commentId: number) {
        return apiClient.delete<{ liked: boolean; likeCount: number }>(`/moments/${momentId}/comments/${commentId}/like`)
    },

    /**
     * 获取热门动态
     * @param limit 数量限制
     * @returns 热门动态列表
     */
    getHotMoments(limit: number = 10) {
        return apiClient.get<RMoment[]>('/moments/hot', { params: { limit } })
    },

    /**
     * 获取用户的动态列表
     * @param userId 用户ID
     * @param params 查询参数
     * @returns 用户动态列表
     */
    getUserMoments(userId: number, params?: MomentListParams) {
        return apiClient.get<MomentListResponse>(`/users/${userId}/moments`, { params })
    },

    /**
     * 收藏动态
     * @param id 动态ID
     * @returns 操作结果
     */
    collectMoment(id: number) {
        return apiClient.post<{ collected: boolean }>(`/moments/${id}/collect`)
    },

    /**
     * 取消收藏动态
     * @param id 动态ID
     * @returns 操作结果
     */
    uncollectMoment(id: number) {
        return apiClient.delete<{ collected: boolean }>(`/moments/${id}/collect`)
    },

    /**
     * 举报动态
     * @param id 动态ID
     * @param reason 举报原因
     * @returns 操作结果
     */
    reportMoment(id: number, reason: string) {
        return apiClient.post<{ message: string }>(`/moments/${id}/report`, { reason })
    }
}

export default momentService