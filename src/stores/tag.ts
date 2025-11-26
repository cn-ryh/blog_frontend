import { defineStore } from 'pinia'
import type { Tag } from '../types/article'
import tagService from '../api/services/tag.service'

export interface TagState {
    tags: Tag[]
    currentTag: Tag | null
    loading: boolean
    error: string | null
}

export const useTagStore = defineStore('tag', {
    state: (): TagState => ({
        tags: [],
        currentTag: null,
        loading: false,
        error: null
    }),

    getters: {
        // 获取所有标签
        allTags: (state) => state.tags,
        // 获取标签数量
        tagsCount: (state) => state.tags.length,
        // 获取标签加载状态
        isLoading: (state) => state.loading,
        // 获取当前标签
        getCurrentTag: (state) => state.currentTag,
        // 按文章数量排序标签
        sortedTagsByArticleCount: (state) => [...state.tags].sort((a, b) =>
            (b.articleCount || 0) - (a.articleCount || 0)
        ),
        // 获取热门标签（文章数最多的前N个）
        getPopularTags: (state) => (limit = 10) =>
            [...state.tags]
                .sort((a, b) => (b.articleCount || 0) - (a.articleCount || 0))
                .slice(0, limit)
    },

    actions: {
        // 获取标签列表
        async fetchTags() {
            this.loading = true
            this.error = null

            try {
                const tags = await tagService.getTags()
                this.tags = tags
                return tags
            } catch (error: any) {
                this.error = error.message || '获取标签列表失败'
                throw error
            } finally {
                this.loading = false
            }
        },

        // 获取单个标签
        async fetchTag(id: string | number) {
            this.loading = true
            this.error = null

            try {
                const tag = await tagService.getTagById(typeof id === 'string' ? parseInt(id) : id)
                this.currentTag = tag
                return tag
            } catch (error: any) {
                this.error = error.message || '获取标签详情失败'
                throw error
            } finally {
                this.loading = false
            }
        },

        // 根据slug获取标签
        async fetchTagBySlug(slug: string) {
            this.loading = true
            this.error = null

            try {
                // 先尝试从本地查找
                const localTag = this.tags.find(t => t.slug === slug)
                if (localTag) {
                    this.currentTag = localTag
                    this.loading = false
                    return localTag
                }

                // 如果本地没有，从API获取所有标签再查找
                const tags = await this.fetchTags()
                const tag = tags.find(t => t.slug === slug)

                if (tag) {
                    this.currentTag = tag
                    return tag
                } else {
                    throw new Error('标签不存在')
                }
            } catch (error: any) {
                this.error = error.message || '获取标签失败'
                throw error
            } finally {
                this.loading = false
            }
        },

        // 创建标签（管理员功能）
        async createTag(tagData: {
            name: string
            slug: string
            description?: string
        }) {
            this.loading = true
            this.error = null

            try {
                const newTag = await tagService.createTag(tagData)
                this.tags.push(newTag)
                return newTag
            } catch (error: any) {
                this.error = error.message || '创建标签失败'
                throw error
            } finally {
                this.loading = false
            }
        },

        // 更新标签（管理员功能）
        async updateTag(id: string | number, tagData: {
            name: string
            slug?: string
            description?: string
        }) {
            this.loading = true
            this.error = null

            try {
                const updatedTag = await tagService.updateTag(typeof id === 'string' ? parseInt(id) : id, tagData)

                // 更新本地标签列表
                const index = this.tags.findIndex(t => t.id === id)
                if (index !== -1) {
                    this.tags[index] = updatedTag
                }

                // 如果当前标签被更新，也更新当前标签
                if (this.currentTag && this.currentTag.id === id) {
                    this.currentTag = updatedTag
                }

                return updatedTag
            } catch (error: any) {
                this.error = error.message || '更新标签失败'
                throw error
            } finally {
                this.loading = false
            }
        },

        // 删除标签（管理员功能）
        async deleteTag(id: string | number) {
            this.loading = true
            this.error = null

            try {
                await tagService.deleteTag(typeof id === 'string' ? parseInt(id) : id)

                // 从本地标签列表中移除
                this.tags = this.tags.filter(t => t.id !== id)

                // 如果当前标签被删除，重置当前标签
                if (this.currentTag && this.currentTag.id === id) {
                    this.currentTag = null
                }

                return true
            } catch (error: any) {
                this.error = error.message || '删除标签失败'
                throw error
            } finally {
                this.loading = false
            }
        },

        // 批量获取标签
        async fetchTagsByIds(ids: number[]) {
            this.loading = true
            this.error = null

            try {
                // 先检查本地是否有所有需要的标签
                const localTags = this.tags.filter(tag => ids.includes(tag.id))
                const missingIds = ids.filter(id => !localTags.some(tag => tag.id === id))

                if (missingIds.length > 0) {
                    // 如果有缺失的标签，从API获取所有标签
                    await this.fetchTags()
                }

                // 从更新后的本地列表中筛选出所需的标签
                const resultTags = this.tags.filter(tag => ids.includes(tag.id))
                return resultTags
            } catch (error: any) {
                this.error = error.message || '批量获取标签失败'
                throw error
            } finally {
                this.loading = false
            }
        },

        // 搜索标签
        async searchTags(keyword: string) {
            if (!keyword.trim()) {
                return this.tags
            }

            const lowerKeyword = keyword.toLowerCase()
            return this.tags.filter(tag =>
                  tag.name.toLowerCase().includes(lowerKeyword)
              )
        },

        // 获取标签云数据（包含大小权重）
        async getTagCloud() {
            // 计算文章数量的最大值和最小值
            const articleCounts = this.tags.map(tag => tag.articleCount || 0)
            const maxCount = Math.max(...articleCounts, 1)
            const minCount = Math.min(...articleCounts, 1)
            const countRange = maxCount - minCount

            // 计算权重（1-5）
            return this.tags.map(tag => ({
                ...tag,
                weight: countRange > 0
                    ? Math.floor(((tag.articleCount || 0) - minCount) / countRange * 4) + 1
                    : 3 // 默认权重
            }))
        },

        // 重置当前标签
        resetCurrentTag() {
            this.currentTag = null
        },

        // 清除错误信息
        clearError() {
            this.error = null
        },

        // 批量更新标签
        async updateTags(tags: Tag[]) {
            try {
                this.tags = tags
                return this.tags
            } catch (error: any) {
                this.error = error.message || '更新标签列表失败'
                throw error
            }
        }
    }
})