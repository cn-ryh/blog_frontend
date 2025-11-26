import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import momentService from '../api/services/moment.service'
import commentService from '../api/services/comment.service'
import { ElMessage } from 'element-plus'
import type {
    Moment,
    MomentCreateDTO,
    MomentUpdateDTO,
    MomentComment,
    MomentCommentDTO
} from '../types/moment'

export const useMomentStore = defineStore('moment', () => {
    // 状态
    const moments = ref<Moment[]>([])
    const currentMoment = ref<Moment | null>(null)
    const loading = ref(false)
    const error = ref<string | null>(null)
    const pagination = ref({
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
        pageSize: 10
    })

    // 计算属性
    const isLoading = computed(() => loading.value)
    const hasError = computed(() => error.value !== null)
    const momentList = computed(() => moments.value)

    // 动作
    async function fetchMoments(params?: Record<string, any>, append = false) {
        loading.value = true
        error.value = null
        try {
            const response = await momentService.getMoments(params)
            const pageData = response.data.data;
            if (append) {
                moments.value.push(...(pageData.content || []))
            } else {
                moments.value = pageData.content || []
            }
            pagination.value = {
                currentPage: pageData.pageNumber || 1,
                totalPages: pageData.totalPages || 1,
                totalItems: pageData.totalElements || 0,
                pageSize: pageData.pageSize || 10
            }
        } catch (err) {
            error.value = '获取动态列表失败'
            console.error(err)
        } finally {
            loading.value = false
        }
    }

    async function fetchMomentById(id: number) {
        loading.value = true
        error.value = null
        try {
            const response = await momentService.getMomentById(id)
            currentMoment.value = response.data.data
            return response
        } catch (err) {
            error.value = '获取动态详情失败'
            ElMessage.error('获取动态详情失败')
            console.error(err)
            throw err
        } finally {
            loading.value = false
        }
    }

    async function createMoment(data: MomentCreateDTO) {
        loading.value = true
        error.value = null
        try {
            const response = await momentService.createMoment(data)
            moments.value.unshift(response.data.data)
            pagination.value.totalItems++
            ElMessage.success('发布动态成功')
            return response
        } catch (err) {
            error.value = '创建动态失败'
            ElMessage.error('发布动态失败')
            console.error(err)
            throw err
        } finally {
            loading.value = false
        }
    }

    async function updateMoment(id: number, data: MomentUpdateDTO) {
        loading.value = true
        error.value = null
        try {
            const response = await momentService.updateMoment(id, data)
            const index = moments.value.findIndex(m => m.id === id)
            if (index !== -1) {
                moments.value[index] = response.data.data
            }
            if (currentMoment.value?.id === id) {
                currentMoment.value = response.data.data
            }
            ElMessage.success('更新动态成功')
            return response
        } catch (err) {
            error.value = '更新动态失败'
            ElMessage.error('更新动态失败')
            console.error(err)
            throw err
        } finally {
            loading.value = false
        }
    }

    async function deleteMoment(id: number) {
        loading.value = true
        error.value = null
        try {
            await momentService.deleteMoment(id)
            moments.value = moments.value.filter(m => m.id !== id)
            if (currentMoment.value?.id === id) {
                currentMoment.value = null
            }
            pagination.value.totalItems = Math.max(0, pagination.value.totalItems - 1)
            ElMessage.success('删除动态成功')
        } catch (err) {
            error.value = '删除动态失败'
            ElMessage.error('删除动态失败')
            console.error(err)
            throw err
        } finally {
            loading.value = false
        }
    }

    async function toggleLikeMoment(id: number) {
        try {
            const moment = moments.value.find(m => m.id === id)
            const current = currentMoment.value
            
            // 检查是否已经点赞（这里使用一个临时的方式判断）
            const isCurrentlyLiked = moment?.likes?.some(like => like.momentId === id) || 
                                    current?.likes?.some(like => like.momentId === id)
            
            let response;
            if (isCurrentlyLiked) {
                response = await momentService.unlikeMoment(id)
            } else {
                response = await momentService.likeMoment(id)
            }
            
            if (moment) {
                moment.likeCount = response.data.likeCount
                // 如果需要更新点赞状态，可以根据实际情况处理
                // 可能需要刷新整个点赞列表
            }
            
            if (current?.id === id) {
                current.likeCount = response.data.likeCount
                // 同样更新当前动态的点赞状态
            }
            
            ElMessage.success(isCurrentlyLiked ? '取消点赞成功' : '点赞成功')
        } catch (err) {
            console.error('点赞操作失败', err)
            ElMessage.error('操作失败，请重试')
        }
    }

    // 获取评论列表
    async function fetchComments(momentId: number) {
        try {
            // 使用正确的API调用获取评论
            const response = await momentService.getMomentComments(momentId)
            
            // 更新动态的评论列表
            const moment = moments.value.find(m => m.id === momentId)
            if (moment) {
                if (!moment.comments) moment.comments = []
                moment.comments = response.data.comments
                moment.commentCount = response.data.comments.length
            }
            
            // 更新当前查看的动态的评论列表
            if (currentMoment.value?.id === momentId) {
                if (!currentMoment.value.comments) currentMoment.value.comments = []
                currentMoment.value.comments = response.data.comments
                currentMoment.value.commentCount = response.data.comments.length
            }
            
            return response.data.comments
        } catch (err) {
            console.error('获取评论失败', err)
            ElMessage.error('获取评论失败')
            throw err
        }
    }

    // 添加评论
    async function addComment(momentId: number, commentData: MomentCommentDTO) {
        try {
            // 使用正确的API调用创建评论
            const response = await commentService.createComment({
                momentId,
                content: commentData.content,
                parentId: commentData.parentId
            })

            // 更新评论列表
            const moment = moments.value.find(m => m.id === momentId)
            if (moment) {
                if (!moment.comments) moment.comments = []
                
                // 如果是回复，添加到父评论的回复列表
                if (commentData.parentId) {
                    const findAndAddReply = (comments: MomentComment[]): boolean => {
                        for (const comment of comments) {
                            if (comment.id === commentData.parentId) {
                                if (!comment.replies) comment.replies = []
                                comment.replies.push(response as unknown as MomentComment)
                                return true
                            }
                            if (comment.replies && comment.replies.length > 0) {
                                if (findAndAddReply(comment.replies)) return true
                            }
                        }
                        return false
                    }
                    findAndAddReply(moment.comments)
                } else {
                    // 如果是顶级评论，直接添加到评论列表
                    moment.comments.push(response as unknown as MomentComment)
                }
                
                moment.commentCount++
            }

            // 更新当前查看的动态的评论
            if (currentMoment.value?.id === momentId) {
                if (!currentMoment.value.comments) currentMoment.value.comments = []
                
                // 同样的逻辑更新当前动态的评论
                if (commentData.parentId) {
                    const findAndAddReply = (comments: MomentComment[]): boolean => {
                        for (const comment of comments) {
                            if (comment.id === commentData.parentId) {
                                if (!comment.replies) comment.replies = []
                                comment.replies.push(response as unknown as MomentComment)
                                return true
                            }
                            if (comment.replies && comment.replies.length > 0) {
                                if (findAndAddReply(comment.replies)) return true
                            }
                        }
                        return false
                    }
                    findAndAddReply(currentMoment.value.comments)
                } else {
                    currentMoment.value.comments.push(response as unknown as MomentComment)
                }
                
                currentMoment.value.commentCount++
            }

            ElMessage.success('发表评论成功')
            return response
        } catch (err) {
            ElMessage.error('评论失败')
            console.error('添加评论失败', err)
            throw err
        }
    }

    // 删除评论
    async function deleteComment(momentId: number, commentId: number) {
        try {
            // 使用正确的API调用删除评论
            await commentService.deleteComment(commentId)

            // 更新评论列表
            const updateComments = (comments: MomentComment[]): MomentComment[] => {
                return comments.filter(c => {
                    if (c.id === commentId) {
                        return false
                    }
                    if (c.replies && c.replies.length > 0) {
                        c.replies = updateComments(c.replies)
                    }
                    return true
                })
            }

            // 更新动态的评论列表
            const moment = moments.value.find(m => m.id === momentId)
            if (moment && moment.comments) {
                moment.comments = updateComments(moment.comments)
                moment.commentCount = Math.max(0, moment.commentCount - 1)
            }

            // 更新当前查看的动态的评论
            if (currentMoment.value?.id === momentId && currentMoment.value.comments) {
                currentMoment.value.comments = updateComments(currentMoment.value.comments)
                currentMoment.value.commentCount = Math.max(0, currentMoment.value.commentCount - 1)
            }

            ElMessage.success('删除评论成功')
            return true
        } catch (err) {
            ElMessage.error('删除评论失败')
            console.error('删除评论失败', err)
            throw err
        }
    }

    // 点赞评论
    async function likeComment(momentId: number, commentId: number) {
        try {
            const response = await commentService.likeComment(commentId)

            // 查找并更新评论的点赞状态
            const updateCommentLike = (comments: MomentComment[]): boolean => {
                for (const comment of comments) {
                    if (comment.id === commentId) {
                        // 移除对不存在属性的访问
                        comment.likeCount = response.likeCount
                        return true
                    }
                    if (comment.replies && comment.replies.length > 0) {
                        if (updateCommentLike(comment.replies)) return true
                    }
                }
                return false
            }

            // 更新动态的评论点赞状态
            const moment = moments.value.find(m => m.id === momentId)
            if (moment && moment.comments) {
                updateCommentLike(moment.comments)
            }

            // 更新当前查看的动态的评论点赞状态
            if (currentMoment.value?.id === momentId && currentMoment.value.comments) {
                updateCommentLike(currentMoment.value.comments)
            }

            ElMessage.success('点赞成功')
            return true
        } catch (err) {
            console.error('点赞评论失败', err)
            ElMessage.error('点赞失败，请重试')
            throw err
        }
    }

    // 取消点赞评论
    async function unlikeComment(momentId: number, commentId: number) {
        try {
            const response = await commentService.unlikeComment(commentId)

            // 查找并更新评论的点赞状态
            const updateCommentUnlike = (comments: MomentComment[]): boolean => {
                for (const comment of comments) {
                    if (comment.id === commentId) {
                        // 移除对不存在属性的访问
                        comment.likeCount = response.likeCount
                        return true
                    }
                    if (comment.replies && comment.replies.length > 0) {
                        if (updateCommentUnlike(comment.replies)) return true
                    }
                }
                return false
            }

            // 更新动态的评论取消点赞状态
            const moment = moments.value.find(m => m.id === momentId)
            if (moment && moment.comments) {
                updateCommentUnlike(moment.comments)
            }

            // 更新当前查看的动态的评论取消点赞状态
            if (currentMoment.value?.id === momentId && currentMoment.value.comments) {
                updateCommentUnlike(currentMoment.value.comments)
            }

            ElMessage.success('取消点赞成功')
            return true
        } catch (err) {
            console.error('取消点赞评论失败', err)
            ElMessage.error('取消点赞失败，请重试')
            throw err
        }
    }

    function clearError() {
        error.value = null
    }

    function resetCurrentMoment() {
        currentMoment.value = null
    }

    function reset() {
        moments.value = []
        currentMoment.value = null
        error.value = null
        pagination.value = {
            currentPage: 1,
            totalPages: 1,
            totalItems: 0,
            pageSize: 10
        }
    }

    return {
        // 状态
        moments,
        loading,
        error,
        pagination,
        currentMoment,

        // 计算属性
        isLoading,
        hasError,
        momentList,

        // 动作
        fetchMoments,
        fetchMomentById,
        createMoment,
        updateMoment,
        deleteMoment,
        toggleLikeMoment,
        fetchComments,
        addComment,
        deleteComment,
        likeComment,
        unlikeComment,
        clearError,
        resetCurrentMoment,
        reset
    }
})