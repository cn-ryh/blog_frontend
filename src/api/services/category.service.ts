import apiClient from '../axios';
import type { Category } from '../../types/article';

// 分类统计接口
export interface CategoryStats {
  id: number;
  name: string;
  slug: string;
  articleCount: number;
}

// 创建/更新分类参数类型
export interface CategoryCreateUpdateParams {
  name: string;
  slug?: string;
  description?: string;
}

export const categoryService = {
  // 获取所有分类
  async getAllCategories(): Promise<Category[]> {
    try {
       
      return await apiClient.get('/categories');
      
      // Mock数据实现（保留作为备用）
      /*
      const mockCategories: Category[] = [
        { id: 1, name: '前端开发', slug: 'frontend' },
        { id: 2, name: '后端开发', slug: 'backend' },
        { id: 3, name: '运维部署', slug: 'devops' },
        { id: 4, name: '数据库', slug: 'database' },
        { id: 5, name: '工具使用', slug: 'tools' },
        { id: 6, name: '学习笔记', slug: 'notes' },
        { id: 7, name: '生活随笔', slug: 'lifestyle' },
        { id: 8, name: '二次元', slug: 'anime' }
      ];
      
      return mockCategories;
      */
    } catch (error) {
      console.error('获取分类列表失败:', error);
      throw error;
    }
  },

  // 获取单个分类
  async getCategory(id: number): Promise<Category> {
    try {
       
      return await apiClient.get(`/categories/${id}`);
      
      // Mock数据实现（保留作为备用）
      /*
      const mockCategories: Category[] = [
        { id: 1, name: '前端开发', slug: 'frontend' },
        { id: 2, name: '后端开发', slug: 'backend' },
        { id: 3, name: '运维部署', slug: 'devops' },
        { id: 4, name: '数据库', slug: 'database' },
        { id: 5, name: '工具使用', slug: 'tools' },
        { id: 6, name: '学习笔记', slug: 'notes' },
        { id: 7, name: '生活随笔', slug: 'lifestyle' },
        { id: 8, name: '二次元', slug: 'anime' }
      ];
      
      const category = mockCategories.find(cat => cat.id === id);
      if (!category) {
        throw new Error('分类不存在');
      }
      
      return category;
      */
    } catch (error) {
      console.error(`获取分类ID:${id}失败:`, error);
      throw error;
    }
  },

  // 获取分类统计信息
  async getCategoriesWithStats(): Promise<CategoryStats[]> {
    try {
       
      return await apiClient.get('/categories/stats');
      
      // Mock数据实现（保留作为备用）
      /*
      const mockCategoryStats: CategoryStats[] = [
        { id: 1, name: '前端开发', slug: 'frontend', articleCount: 25 },
        { id: 2, name: '后端开发', slug: 'backend', articleCount: 18 },
        { id: 3, name: '运维部署', slug: 'devops', articleCount: 5 },
        { id: 4, name: '数据库', slug: 'database', articleCount: 12 },
        { id: 5, name: '工具使用', slug: 'tools', articleCount: 8 },
        { id: 6, name: '学习笔记', slug: 'notes', articleCount: 30 },
        { id: 7, name: '生活随笔', slug: 'lifestyle', articleCount: 15 },
        { id: 8, name: '二次元', slug: 'anime', articleCount: 42 }
      ];
      
      return mockCategoryStats;
      */
    } catch (error) {
      console.error('获取分类统计信息失败:', error);
      throw error;
    }
  },

  // 创建分类（管理员功能）
  async createCategory(data: CategoryCreateUpdateParams): Promise<Category> {
    try {
       
      return await apiClient.post('/categories', data);
      
      // Mock数据实现（保留作为备用）
      /*
      const newCategory: Category = {
        id: Date.now(),
        name: data.name,
        slug: data.slug || data.name.toLowerCase().replace(/\s+/g, '-')
      };
      return newCategory;
      */
    } catch (error) {
      console.error('创建分类失败:', error);
      throw error;
    }
  },

  // 更新分类（管理员功能）
  async updateCategory(id: number, data: CategoryCreateUpdateParams): Promise<Category> {
    try {
       
      return await apiClient.put(`/categories/${id}`, data);
      
      // Mock数据实现（保留作为备用）
      /*
      return {
        id,
        name: data.name,
        slug: data.slug || data.name.toLowerCase().replace(/\s+/g, '-')
      };
      */
    } catch (error) {
      console.error(`更新分类ID:${id}失败:`, error);
      throw error;
    }
  },

  // 删除分类（管理员功能）
  async deleteCategory(id: number): Promise<{ success: boolean }> {
    try {
       
      return await apiClient.delete(`/categories/${id}`);
      
      // Mock数据实现（保留作为备用）
      /*
      return { success: true };
      */
    } catch (error) {
      console.error(`删除分类ID:${id}失败:`, error);
      throw error;
    }
  }
};

export default categoryService;