<template>
    <div class="article-management-page">
        <div class="page-header">
            <h1 class="page-title">文章管理</h1>
            <p class="page-description">管理博客中的所有文章内容</p>
            <button class="create-btn" @click="showCreateArticle = true">
                <el-icon>
                    <Plus />
                </el-icon>
                新建文章
            </button>
        </div>

        <!-- 搜索和筛选 -->
        <div class="search-filter-section card">
            <div class="search-bar">
                <el-input v-model="searchQuery" placeholder="搜索文章标题、内容或作者" prefix-icon="Search" clearable
                    @input="handleSearch" />
                <el-select v-model="categoryFilter" placeholder="选择分类" clearable @change="handleFilter"
                    style="width: 180px; margin-left: 10px;">
                    <el-option v-for="category in categories" :key="category.id" :label="category.name"
                        :value="category.id" />
                </el-select>
                <el-select v-model="statusFilter" placeholder="选择状态" clearable @change="handleFilter"
                    style="width: 120px; margin-left: 10px;">
                    <el-option label="已发布" value="published" />
                    <el-option label="草稿" value="draft" />
                </el-select>
            </div>
            <div class="filter-actions">
                <el-button type="primary" @click="refreshArticles">刷新</el-button>
                <el-button @click="clearFilters">清除筛选</el-button>
            </div>
        </div>

        <!-- 文章列表 -->
        <div class="articles-section card">
            <div class="table-container">
                <el-table v-loading="loading" :data="paginatedArticles" style="width: 100%"
                    @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column prop="id" label="ID" width="80" />
                    <el-table-column prop="title" label="标题" min-width="280" show-overflow-tooltip>
                        <template #default="scope">
                            <router-link :to="`/article/${scope.row.id}`" target="_blank" class="article-title-link">
                                {{ scope.row.title }}
                            </router-link>
                        </template>
                    </el-table-column>
                    <el-table-column prop="category" label="分类" width="120" show-overflow-tooltip />
                    <el-table-column prop="viewCount" label="浏览量" width="100" align="center" />
                    <el-table-column prop="commentCount" label="评论数" width="100" align="center" />
                    <el-table-column prop="status" label="状态" width="100" align="center">
                        <template #default="scope">
                            <el-tag :type="scope.row.status === 'published' ? 'success' : 'info'" size="small">
                                {{ scope.row.status === 'published' ? '已发布' : '草稿' }}
                            </el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column prop="createdAt" label="创建时间" width="180" align="center" />
                    <el-table-column prop="updatedAt" label="更新时间" width="180" align="center" />
                    <el-table-column label="操作" width="180" fixed="right">
                        <template #default="scope">
                            <el-button type="primary" link size="small" @click="editArticle(scope.row)">
                                <el-icon>
                                    <Edit />
                                </el-icon>编辑
                            </el-button>
                            <el-button type="danger" link size="small" @click="deleteArticleConfirm(scope.row)">
                                <el-icon>
                                    <Delete />
                                </el-icon>删除
                            </el-button>
                            <el-button v-if="scope.row.status === 'draft'" type="success" link size="small"
                                @click="publishArticle(scope.row)">
                                <el-icon>
                                    <Upload />
                                </el-icon>发布
                            </el-button>
                            <el-button v-if="scope.row.status === 'published'" type="warning" link size="small"
                                @click="unpublishArticle(scope.row)">
                                <el-icon>
                                    <Close />
                                </el-icon>下架
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>

            <!-- 分页 -->
            <div class="pagination-container">
                <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize"
                    :page-sizes="[10, 20, 50, 100]" layout="total, sizes, prev, pager, next, jumper"
                    :total="filteredArticles.length" @size-change="handleSizeChange"
                    @current-change="handleCurrentChange" />
            </div>
        </div>

        <!-- 批量操作 -->
        <div v-if="selectedArticles.length > 0" class="batch-actions">
            <span>已选择 {{ selectedArticles.length }} 篇文章</span>
            <el-button type="danger" @click="batchDeleteConfirm">
                <el-icon>
                    <Delete />
                </el-icon>批量删除
            </el-button>
            <el-button v-if="canBatchPublish" type="success" @click="batchPublish">
                <el-icon>
                    <Upload />
                </el-icon>批量发布
            </el-button>
            <el-button v-if="canBatchUnpublish" type="warning" @click="batchUnpublish">
                <el-icon>
                    <Close />
                </el-icon>批量下架
            </el-button>
        </div>

        <!-- 创建/编辑文章对话框 -->
        <el-dialog v-model="showCreateArticle" :title="editingArticle ? '编辑文章' : '创建新文章'" width="90%"
            :fullscreen="isMobile">
            <el-form :model="articleForm" :rules="articleRules" ref="articleFormRef" label-width="100px"
                style="padding-top: 20px;">
                <el-form-item label="文章标题" prop="title">
                    <el-input v-model="articleForm.title" placeholder="请输入文章标题" maxlength="200" show-word-limit />
                </el-form-item>

                <el-form-item label="文章分类" prop="categoryId">
                    <el-select v-model="articleForm.categoryId" placeholder="请选择文章分类" filterable>
                        <el-option v-for="category in categories" :key="category.id" :label="category.name"
                            :value="category.id" />
                    </el-select>
                </el-form-item>

                <el-form-item label="文章标签" prop="tags">
                    <el-input v-model="articleForm.tags" placeholder="请输入文章标签，用逗号分隔" maxlength="100" show-word-limit />
                </el-form-item>

                <el-form-item label="文章封面" prop="coverImage">
                    <el-upload v-model:file-list="fileList" class="avatar-uploader" action="" :show-file-list="false"
                        :on-change="handleCoverUpload" accept="image/*">
                        <img v-if="articleForm.coverImage" :src="articleForm.coverImage" class="avatar" alt="封面" />
                        <el-icon v-else class="avatar-uploader-icon">
                            <Plus />
                        </el-icon>
                    </el-upload>
                </el-form-item>

                <el-form-item label="文章摘要" prop="summary">
                    <el-input v-model="articleForm.summary" type="textarea" :rows="4" placeholder="请输入文章摘要"
                        maxlength="500" show-word-limit />
                </el-form-item>

                <el-form-item label="文章内容" prop="content">
                    <div class="editor-container">
                        <!-- 这里会使用富文本编辑器 -->
                        <!-- 简化版本，实际项目中可以使用如 TinyMCE 或 Quill 等 -->
                        <el-input v-model="articleForm.content" type="textarea" :rows="15" placeholder="请输入文章内容" />
                    </div>
                </el-form-item>

                <el-form-item label="文章状态" prop="status">
                    <el-radio-group v-model="articleForm.status">
                        <el-radio value="published">已发布</el-radio>
                        <el-radio value="draft">草稿</el-radio>
                    </el-radio-group>
                </el-form-item>
            </el-form>

            <template #footer>
                <span class="dialog-footer">
                    <el-button @click="cancelEdit">取消</el-button>
                    <el-button type="primary" @click="saveArticle">保存</el-button>
                </span>
            </template>
        </el-dialog>

        <!-- 确认删除对话框 -->
        <el-dialog v-model="showDeleteConfirm" title="确认删除" width="400px">
            <p>确定要删除这篇文章吗？此操作不可撤销。</p>
            <template #footer>
                <span class="dialog-footer">
                    <el-button @click="showDeleteConfirm = false">取消</el-button>
                    <el-button type="danger" @click="confirmDelete">删除</el-button>
                </span>
            </template>
        </el-dialog>

        <!-- 批量删除确认对话框 -->
        <el-dialog v-model="showBatchDeleteConfirm" title="批量删除" width="400px">
            <p>确定要删除选中的 {{ selectedArticles.length }} 篇文章吗？此操作不可撤销。</p>
            <template #footer>
                <span class="dialog-footer">
                    <el-button @click="showBatchDeleteConfirm = false">取消</el-button>
                    <el-button type="danger" @click="confirmBatchDelete">删除</el-button>
                </span>
            </template>
        </el-dialog>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { ElMessage } from 'element-plus';
import { Plus, Edit, Delete, Upload, Close } from '@element-plus/icons-vue';

// 类型定义
interface Article {
    id: number;
    title: string;
    category: string;
    categoryId: number;
    viewCount: number;
    commentCount: number;
    status: string;
    createdAt: string;
    updatedAt: string;
    coverImage?: string;
    summary?: string;
    content?: string;
    tags?: string;
}

interface Category {
    id: number;
    name: string;
}

interface ArticleForm {
    id?: number;
    title: string;
    categoryId: number;
    tags: string;
    coverImage: string;
    summary: string;
    content: string;
    status: string;
}

// 响应式数据
const articles = ref<Article[]>([]);
const categories = ref<Category[]>([]);
const loading = ref(false);
const searchQuery = ref('');
const categoryFilter = ref<number | undefined>(undefined);
const statusFilter = ref<string | undefined>(undefined);
const selectedArticles = ref<Article[]>([]);
const showCreateArticle = ref(false);
const showDeleteConfirm = ref(false);
const showBatchDeleteConfirm = ref(false);
const articleToDelete = ref<Article | null>(null);
const editingArticle = ref<Article | null>(null);
const articleFormRef = ref();
const fileList = ref<any[]>([]);
const isMobile = ref(window.innerWidth < 768);

// 分页数据
const currentPage = ref(1);
const pageSize = ref(10);

// 文章表单
const articleForm = ref<ArticleForm>({
    title: '',
    categoryId: 0,
    tags: '',
    coverImage: '',
    summary: '',
    content: '',
    status: 'draft'
});

// 表单验证规则
const articleRules = {
    title: [
        { required: true, message: '请输入文章标题', trigger: 'blur' },
        { min: 2, max: 200, message: '标题长度应在 2 到 200 个字符之间', trigger: 'blur' }
    ],
    categoryId: [
        { required: true, message: '请选择文章分类', trigger: 'change' }
    ],
    content: [
        { required: true, message: '请输入文章内容', trigger: 'blur' }
    ]
};

// 计算属性
const filteredArticles = computed(() => {
    return articles.value.filter(article => {
        // 搜索筛选
        const matchesSearch = searchQuery.value === '' ||
            article.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
            (article.content && article.content.toLowerCase().includes(searchQuery.value.toLowerCase()));

        // 分类筛选
        const matchesCategory = categoryFilter.value === undefined || article.categoryId === categoryFilter.value;

        // 状态筛选
        const matchesStatus = statusFilter.value === undefined || article.status === statusFilter.value;

        return matchesSearch && matchesCategory && matchesStatus;
    });
});

const paginatedArticles = computed(() => {
    const startIndex = (currentPage.value - 1) * pageSize.value;
    const endIndex = startIndex + pageSize.value;
    return filteredArticles.value.slice(startIndex, endIndex);
});

const canBatchPublish = computed(() => {
    return selectedArticles.value.length > 0 &&
        selectedArticles.value.every(article => article.status === 'draft');
});

const canBatchUnpublish = computed(() => {
    return selectedArticles.value.length > 0 &&
        selectedArticles.value.every(article => article.status === 'published');
});

// 方法
const fetchArticles = async () => {
    loading.value = true;
    try {
        // 模拟API调用
        // 在实际项目中，这里应该调用真实的API
        setTimeout(() => {
            articles.value = generateMockArticles();
            loading.value = false;
        }, 500);
    } catch (error) {
        ElMessage.error('获取文章列表失败');
        loading.value = false;
    }
};

const fetchCategories = async () => {
    try {
        // 模拟API调用
        setTimeout(() => {
            categories.value = [
                { id: 1, name: '技术' },
                { id: 2, name: '生活' },
                { id: 3, name: '旅行' },
                { id: 4, name: '美食' },
                { id: 5, name: '读书笔记' },
                { id: 6, name: '其他' }
            ];
        }, 300);
    } catch (error) {
        ElMessage.error('获取分类列表失败');
    }
};

const handleSearch = () => {
    currentPage.value = 1; // 搜索时重置到第一页
};

const handleFilter = () => {
    currentPage.value = 1; // 筛选时重置到第一页
};

const clearFilters = () => {
    searchQuery.value = '';
    categoryFilter.value = undefined;
    statusFilter.value = undefined;
    currentPage.value = 1;
};

const refreshArticles = () => {
    fetchArticles();
    ElMessage.success('已刷新文章列表');
};

const handleSelectionChange = (selection: Article[]) => {
    selectedArticles.value = selection;
};

const handleSizeChange = (size: number) => {
    pageSize.value = size;
};

const handleCurrentChange = (current: number) => {
    currentPage.value = current;
};

const editArticle = (article: Article) => {
    editingArticle.value = { ...article };
    articleForm.value = {
        id: article.id,
        title: article.title,
        categoryId: article.categoryId,
        tags: article.tags || '',
        coverImage: article.coverImage || '',
        summary: article.summary || '',
        content: article.content || '',
        status: article.status
    };

    // 设置文件列表
    if (article.coverImage) {
        fileList.value = [{ url: article.coverImage }];
    } else {
        fileList.value = [];
    }

    showCreateArticle.value = true;
};

const deleteArticleConfirm = (article: Article) => {
    articleToDelete.value = article;
    showDeleteConfirm.value = true;
};

const batchDeleteConfirm = () => {
    showBatchDeleteConfirm.value = true;
};

const confirmDelete = async () => {
    if (!articleToDelete.value) return;

    try {
        // 模拟API调用
        setTimeout(() => {
            articles.value = articles.value.filter(article => article.id !== articleToDelete.value?.id);
            showDeleteConfirm.value = false;
            articleToDelete.value = null;
            ElMessage.success('文章删除成功');
        }, 300);
    } catch (error) {
        ElMessage.error('删除文章失败');
    }
};

const confirmBatchDelete = async () => {
    try {
        // 模拟API调用
        setTimeout(() => {
            const idsToDelete = selectedArticles.value.map(article => article.id);
            articles.value = articles.value.filter(article => !idsToDelete.includes(article.id));
            showBatchDeleteConfirm.value = false;
            selectedArticles.value = [];
            ElMessage.success(`成功删除 ${selectedArticles.value.length} 篇文章`);
        }, 300);
    } catch (error) {
        ElMessage.error('批量删除失败');
    }
};

const publishArticle = async (article: Article) => {
    try {
        // 模拟API调用
        setTimeout(() => {
            const index = articles.value.findIndex(a => a.id === article.id);
            if (index !== -1) {
                articles.value[index]!.status = 'published';
            }
            ElMessage.success('文章发布成功');
        }, 300);
    } catch (error) {
        ElMessage.error('发布文章失败');
    }
};

const unpublishArticle = async (article: Article) => {
    try {
        // 模拟API调用
        setTimeout(() => {
            const index = articles.value.findIndex(a => a.id === article.id);
            if (index !== -1) {
                articles.value[index]!.status = 'draft';
            }
            ElMessage.success('文章下架成功');
        }, 300);
    } catch (error) {
        ElMessage.error('下架文章失败');
    }
};

const batchPublish = async () => {
    try {
        // 模拟API调用
        setTimeout(() => {
            const idsToPublish = selectedArticles.value.map(article => article.id);
            articles.value.forEach(article => {
                if (idsToPublish.includes(article.id)) {
                    article.status = 'published';
                }
            });
            selectedArticles.value = [];
            ElMessage.success(`成功发布 ${selectedArticles.value.length} 篇文章`);
        }, 300);
    } catch (error) {
        ElMessage.error('批量发布失败');
    }
};

const batchUnpublish = async () => {
    try {
        // 模拟API调用
        setTimeout(() => {
            const idsToUnpublish = selectedArticles.value.map(article => article.id);
            articles.value.forEach(article => {
                if (idsToUnpublish.includes(article.id)) {
                    article.status = 'draft';
                }
            });
            selectedArticles.value = [];
            ElMessage.success(`成功下架 ${selectedArticles.value.length} 篇文章`);
        }, 300);
    } catch (error) {
        ElMessage.error('批量下架失败');
    }
};

const handleCoverUpload = (file: any) => {
    // 模拟图片上传，实际项目中需要调用上传API
    const reader = new FileReader();
    reader.onload = (e) => {
        articleForm.value.coverImage = e.target?.result as string;
    };
    reader.readAsDataURL(file.raw);
    return false; // 阻止默认上传
};

const resetForm = () => {
    articleForm.value = {
        title: '',
        categoryId: 0,
        tags: '',
        coverImage: '',
        summary: '',
        content: '',
        status: 'draft'
    };
    fileList.value = [];
    editingArticle.value = null;
};

const cancelEdit = () => {
    showCreateArticle.value = false;
    resetForm();
};

const saveArticle = async () => {
    if (!articleFormRef.value) return;

    await articleFormRef.value.validate(async (valid: boolean) => {
        if (valid) {
            try {
                // 模拟API调用
                setTimeout(() => {
                    if (editingArticle.value) {
                        // 编辑现有文章
                        const index = articles.value.findIndex(a => a.id === editingArticle.value?.id);
                        if (index !== -1) {
                            const article = articles.value[index];
                            if (article) {
                                articles.value[index] = {
                                    ...article,
                                    ...articleForm.value,
                                    id: article.id, // 确保id存在
                                    category: categories.value.find(c => c.id === articleForm.value.categoryId)?.name || ''
                                };
                            }
                            ElMessage.success('文章更新成功');
                        }
                    } else {
                        // 创建新文章
                        const newArticle: Article = {
                            id: Date.now(),
                            ...articleForm.value,
                            category: categories.value.find(c => c.id === articleForm.value.categoryId)?.name || '',
                            viewCount: 0,
                            commentCount: 0,
                            createdAt: new Date().toLocaleString(),
                            updatedAt: new Date().toLocaleString()
                        };
                        articles.value.unshift(newArticle);
                        ElMessage.success('文章创建成功');
                    }

                    showCreateArticle.value = false;
                    resetForm();
                }, 500);
            } catch (error) {
                ElMessage.error(editingArticle.value ? '更新文章失败' : '创建文章失败');
            }
        }
    });
};

// 生成模拟文章数据
const generateMockArticles = (): Article[] => {
    const mockArticles: Article[] = [];
    const statuses = ['published', 'draft'];
    const categoryNames = ['技术', '生活', '旅行', '美食', '读书笔记', '其他'];

    for (let i = 1; i <= 50; i++) {
        const categoryId = Math.floor(Math.random() * 6) + 1;
        mockArticles.push({
            id: i,
            title: `示例文章 ${i} - ${['Vue.js入门教程', 'React最佳实践', '前端性能优化', 'TypeScript高级用法', 'CSS新特性'][Math.floor(Math.random() * 5)]}`,
            category: categoryNames[categoryId - 1] || '未分类',
            categoryId,
            viewCount: Math.floor(Math.random() * 1000),
            commentCount: Math.floor(Math.random() * 100),
            status: statuses[Math.floor(Math.random() * 2)] || 'draft',
            createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleString(),
            updatedAt: new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000).toLocaleString()
        });
    }

    return mockArticles;
};

// 监听窗口大小变化
const handleResize = () => {
    isMobile.value = window.innerWidth < 768;
};

// 生命周期
onMounted(() => {
    fetchArticles();
    fetchCategories();
    window.addEventListener('resize', handleResize);
});

// 注意：resize事件监听器在组件卸载时需要清理
watch(
    () => showCreateArticle.value,
    (newVal) => {
        if (!newVal) {
            resetForm();
        }
    }
);
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';

.article-management-page {
    .page-header {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-xl);

        .page-title {
            font-size: var(--font-size-2xl);
            color: var(--text-primary);
            margin: 0;
        }

        .page-description {
            color: var(--text-secondary);
            margin: 0;
            flex: 1;
        }

        .create-btn {
            display: flex;
            align-items: center;
            gap: var(--spacing-xs);
            background-color: var(--primary-color);
            color: white;
            border: none;
            padding: var(--spacing-sm) var(--spacing-lg);
            border-radius: var(--border-radius-medium);
            font-size: var(--font-size-md);
            cursor: pointer;
            transition: all 0.3s ease;

            &:hover {
                background-color: var(--primary-color-dark);
                transform: translateY(-2px);
                box-shadow: var(--shadow-medium);
            }
        }
    }

    .search-filter-section {
        background-color: var(--card-background);
        border-radius: var(--border-radius-large);
        padding: var(--spacing-lg);
        margin-bottom: var(--spacing-lg);
        box-shadow: var(--shadow-light);

        .search-bar {
            display: flex;
            align-items: center;
            gap: var(--spacing-md);
            margin-bottom: var(--spacing-md);

            .el-input {
                flex: 1;
            }
        }

        .filter-actions {
            display: flex;
            gap: var(--spacing-md);
        }
    }

    .articles-section {
        background-color: var(--card-background);
        border-radius: var(--border-radius-large);
        padding: var(--spacing-lg);
        margin-bottom: var(--spacing-lg);
        box-shadow: var(--shadow-light);

        .table-container {
            margin-bottom: var(--spacing-md);

            .article-title-link {
                color: var(--text-primary);
                text-decoration: none;
                transition: color 0.3s ease;

                &:hover {
                    color: var(--primary-color);
                    text-decoration: underline;
                }
            }
        }

        .pagination-container {
            display: flex;
            justify-content: flex-end;
            margin-top: var(--spacing-md);
        }
    }

    .batch-actions {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        padding: var(--spacing-md);
        background-color: var(--background);
        border-radius: var(--border-radius-medium);
        border: 1px solid var(--border-color);

        span {
            color: var(--text-primary);
            font-weight: 500;
        }
    }

    .editor-container {
        min-height: 400px;
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius-small);
        overflow: hidden;

        .el-textarea {
            border: none;

            .el-textarea__inner {
                border: none;
                resize: vertical;
            }
        }
    }

    .avatar-uploader .el-upload {
        border: 1px dashed var(--border-color);
        border-radius: var(--border-radius-medium);
        cursor: pointer;
        position: relative;
        overflow: hidden;
        transition: all 0.3s;
    }

    .avatar-uploader .el-upload:hover {
        border-color: var(--primary-color);
    }

    .avatar-uploader-icon {
        font-size: 28px;
        color: #8c939d;
        width: 178px;
        height: 178px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .avatar {
        width: 178px;
        height: 178px;
        display: block;
        object-fit: cover;
    }
}

// 响应式设计
@media (max-width: 768px) {
    .article-management-page {
        .page-header {
            flex-direction: column;
            align-items: flex-start;
            gap: var(--spacing-sm);

            .page-description {
                flex: none;
            }

            .create-btn {
                width: 100%;
                justify-content: center;
            }
        }

        .search-filter-section {
            .search-bar {
                flex-direction: column;

                .el-input,
                .el-select {
                    width: 100% !important;
                    margin-left: 0 !important;
                }
            }

            .filter-actions {
                flex-direction: column;
            }
        }

        .batch-actions {
            flex-direction: column;
            align-items: stretch;
        }
    }
}
</style>