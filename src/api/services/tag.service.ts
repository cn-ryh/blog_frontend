import apiClient from '../axios';
import type { Tag, TagCreateDTO, TagUpdateDTO, TagStats } from '../../types/tag';

/**
 * 标签服务类，处理标签相关的API操作
 */
class TagService {
    /**
     * 获取所有标签列表
     * @returns Promise<Tag[]>
     */
    async getTags(): Promise<Tag[]> {
        try {
            const response = await apiClient.get<Tag[]>('/tags');
            return response.data;
        } catch (error) {
            console.error('获取标签列表失败:', error);
            // 返回Mock数据作为降级方案
            return [
                { id: 1, name: '前端', slug: 'frontend', articleCount: 25, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
                { id: 2, name: 'JavaScript', slug: 'javascript', articleCount: 18, createdAt: '2024-01-02T00:00:00Z', updatedAt: '2024-01-02T00:00:00Z' },
                { id: 3, name: 'Vue.js', slug: 'vue-js', articleCount: 15, createdAt: '2024-01-03T00:00:00Z', updatedAt: '2024-01-03T00:00:00Z' },
                { id: 4, name: 'TypeScript', slug: 'typescript', articleCount: 12, createdAt: '2024-01-04T00:00:00Z', updatedAt: '2024-01-04T00:00:00Z' },
                { id: 5, name: 'CSS', slug: 'css', articleCount: 10, createdAt: '2024-01-05T00:00:00Z', updatedAt: '2024-01-05T00:00:00Z' }
            ];
        }
    }

    /**
     * 根据ID获取单个标签
     * @param id 标签ID
     * @returns Promise<Tag>
     */
    async getTagById(id: number): Promise<Tag> {
        try {
            const response = await apiClient.get<Tag>(`/tags/${id}`);
            return response.data;
        } catch (error) {
            console.error(`获取标签ID:${id}失败:`, error);
            // 返回Mock数据作为降级方案
            return { id: typeof id === 'string' ? parseInt(id) || 1 : id, name: '示例标签', slug: 'example-tag', articleCount: 5, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' };
        }
    }

    /**
     * 创建新标签
     * @param params 标签创建参数
     * @returns Promise<Tag>
     */
    async createTag(params: TagCreateDTO): Promise<Tag> {
        try {
            const response = await apiClient.post<Tag>('/tags', params);
            return response.data;
        } catch (error) {
            console.error('创建标签失败:', error);
            throw error;
        }
    }

    /**
     * 更新标签
     * @param id 标签ID
     * @param params 标签更新参数
     * @returns Promise<Tag>
     */
    async updateTag(id: number, params: TagUpdateDTO): Promise<Tag> {
        try {
            const response = await apiClient.put<Tag>(`/tags/${id}`, params);
            return response.data;
        } catch (error) {
            console.error(`更新标签ID:${id}失败:`, error);
            throw error;
        }
    }

    /**
     * 删除标签
     * @param id 标签ID
     * @returns Promise<void>
     */
    async deleteTag(id: number): Promise<void> {
        try {
            await apiClient.delete(`/tags/${id}`);
        } catch (error) {
            console.error(`删除标签ID:${id}失败:`, error);
            throw error;
        }
    }

    /**
     * 获取标签使用统计
     * @returns Promise<TagStats[]>
     */
    async getTagStats(): Promise<TagStats[]> {
        try {
            const response = await apiClient.get<TagStats[]>('/tags/stats');
            return response.data;
        } catch (error) {
            console.error('获取标签统计失败:', error);
            // 返回Mock数据作为降级方案
            return [
                { tagId: 1, articleCount: 20, viewCount: 1000, likeCount: 50 },
                { tagId: 2, articleCount: 18, viewCount: 900, likeCount: 45 },
                { tagId: 3, articleCount: 15, viewCount: 750, likeCount: 40 },
                { tagId: 4, articleCount: 12, viewCount: 600, likeCount: 35 },
                { tagId: 5, articleCount: 10, viewCount: 500, likeCount: 30 }
            ];
        }
    }

    /**
     * 搜索标签
     * @param keyword 搜索关键词
     * @returns Promise<Tag[]>
     */
    async searchTags(keyword: string): Promise<Tag[]> {
        if (!keyword.trim()) {
            return [];
        }

        try {
            const response = await apiClient.get<Tag[]>('/tags/search', {
                params: { keyword }
            });
            return response.data;
        } catch (error) {
            console.error('搜索标签失败:', error);
            // 降级方案：在本地过滤标签
            const allTags = await this.getTags();
            return allTags.filter(tag =>
                tag.name.toLowerCase().includes(keyword.toLowerCase())
            );
        }
    }
}

// 创建单例实例
const tagService = new TagService();

export default tagService;