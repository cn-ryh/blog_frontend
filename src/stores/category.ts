import { defineStore } from 'pinia'
import type { Category } from '../types/article'
import categoryService from '../api/services/category.service'

export interface CategoryState {
  categories: Category[]
  currentCategory: Category | null
  loading: boolean
  error: string | null
}

export const useCategoryStore = defineStore('category', {
  state: (): CategoryState => ({
    categories: [],
    currentCategory: null,
    loading: false,
    error: null
  }),

  getters: {
    // 获取所有分类
    allCategories: (state) => state.categories,
    // 获取分类数量
    categoriesCount: (state) => state.categories.length,
    // 获取分类加载状态
    isLoading: (state) => state.loading,
    // 获取当前分类
    getCurrentCategory: (state) => state.currentCategory
  },

  actions: {
    // 获取分类列表
    async fetchCategories() {
      this.loading = true
      this.error = null
      
      try {
        const categories = await categoryService.getAllCategories()
        this.categories = categories
        return categories
      } catch (error: any) {
        this.error = error.message || '获取分类列表失败'
        throw error
      } finally {
        this.loading = false
      }
    },

    // 获取单个分类
    async fetchCategory(id: number) {
      this.loading = true
      this.error = null
      
      try {
        const category = await categoryService.getCategory(id)
        this.currentCategory = category
        return category
      } catch (error: any) {
        this.error = error.message || '获取分类详情失败'
        throw error
      } finally {
        this.loading = false
      }
    },

    // 根据slug获取分类
    async fetchCategoryBySlug(slug: string) {
      this.loading = true
      this.error = null
      
      try {
        // 先尝试从本地查找
        const localCategory = this.categories.find(c => c.slug === slug)
        if (localCategory) {
          this.currentCategory = localCategory
          this.loading = false
          return localCategory
        }
        
        // 如果本地没有，从API获取所有分类再查找
        const categories = await this.fetchCategories()
        const category = categories.find((c: Category) => c.slug === slug)
        
        if (category) {
          this.currentCategory = category
          return category
        } else {
          throw new Error('分类不存在')
        }
      } catch (error: any) {
        this.error = error.message || '获取分类失败'
        throw error
      } finally {
        this.loading = false
      }
    },

    // 创建分类（管理员功能）
    async createCategory(categoryData: {
      name: string
      slug: string
      description?: string
    }) {
      this.loading = true
      this.error = null
      
      try {
        const newCategory = await categoryService.createCategory(categoryData)
        this.categories.push(newCategory)
        return newCategory
      } catch (error: any) {
        this.error = error.message || '创建分类失败'
        throw error
      } finally {
        this.loading = false
      }
    },

    // 更新分类（管理员功能）
    async updateCategory(id: number, categoryData: {
      name?: string
      slug?: string
      description?: string
    }) {
      this.loading = true
      this.error = null
      
      try {
        // 确保categoryData包含必需的name属性
        const updatedCategory = await categoryService.updateCategory(id, { ...categoryData, name: categoryData.name || '' })
        
        // 更新本地分类列表
        const index = this.categories.findIndex(c => c.id === id)
        if (index !== -1) {
          this.categories[index] = updatedCategory
        }
        
        // 如果当前分类被更新，也更新当前分类
        if (this.currentCategory && this.currentCategory.id === id) {
          this.currentCategory = updatedCategory
        }
        
        return updatedCategory
      } catch (error: any) {
        this.error = error.message || '更新分类失败'
        throw error
      } finally {
        this.loading = false
      }
    },

    // 删除分类（管理员功能）
    async deleteCategory(id: number) {
      this.loading = true
      this.error = null
      
      try {
        await categoryService.deleteCategory(id)
        
        // 从本地分类列表中移除
        this.categories = this.categories.filter(c => c.id !== id)
        
        // 如果当前分类被删除，重置当前分类
        if (this.currentCategory && this.currentCategory.id === id) {
          this.currentCategory = null
        }
        
        return true
      } catch (error: any) {
        this.error = error.message || '删除分类失败'
        throw error
      } finally {
        this.loading = false
      }
    },

    // 获取分类统计信息（文章数量等）
    async fetchCategoryStats() {
      this.loading = true
      this.error = null
      
      try {
        // 这里可以扩展为获取分类统计信息的API
        // 目前使用模拟数据
        const stats = this.categories.map(category => ({
          id: category.id,
          name: category.name,
          articleCount: category.articleCount || 0
        }))
        
        return stats
      } catch (error: any) {
        this.error = error.message || '获取分类统计失败'
        throw error
      } finally {
        this.loading = false
      }
    },

    // 重置当前分类
    resetCurrentCategory() {
      this.currentCategory = null
    },

    // 清除错误信息
    clearError() {
      this.error = null
    },

    // 批量更新分类
    async updateCategories(categories: Category[]) {
      try {
        this.categories = categories
        return this.categories
      } catch (error: any) {
        this.error = error.message || '更新分类列表失败'
        throw error
      }
    }
  }
})