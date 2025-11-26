<template>
  <div class="user-management-page">
    <div class="page-header">
      <h1 class="page-title">用户管理</h1>
      <p class="page-description">管理博客系统中的所有用户</p>
      <button class="create-btn" @click="showCreateUser = true">
        <el-icon><Plus /></el-icon>
        添加用户
      </button>
    </div>

    <!-- 搜索和筛选 -->
    <div class="search-filter-section card">
      <div class="search-bar">
        <el-input
          v-model="searchQuery"
          placeholder="搜索用户名或邮箱"
          prefix-icon="Search"
          clearable
          @input="handleSearch"
        />
        <el-select
          v-model="roleFilter"
          placeholder="选择角色"
          clearable
          @change="handleFilter"
          style="width: 150px; margin-left: 10px;"
        >
          <el-option label="管理员" value="admin" />
          <el-option label="编辑" value="editor" />
          <el-option label="普通用户" value="user" />
        </el-select>
        <el-select
          v-model="statusFilter"
          placeholder="选择状态"
          clearable
          @change="handleFilter"
          style="width: 120px; margin-left: 10px;"
        >
          <el-option label="启用" value="active" />
          <el-option label="禁用" value="inactive" />
        </el-select>
      </div>
      <div class="filter-actions">
        <el-button type="primary" @click="refreshUsers">刷新</el-button>
        <el-button @click="clearFilters">清除筛选</el-button>
      </div>
    </div>

    <!-- 用户统计 -->
    <div class="user-stats card">
      <div class="stat-item">
        <div class="stat-value">{{ totalUsers }}</div>
        <div class="stat-label">总用户数</div>
      </div>
      <div class="stat-item admin">
        <div class="stat-value">{{ adminUsers }}</div>
        <div class="stat-label">管理员</div>
      </div>
      <div class="stat-item editor">
        <div class="stat-value">{{ editorUsers }}</div>
        <div class="stat-label">编辑</div>
      </div>
      <div class="stat-item user">
        <div class="stat-value">{{ normalUsers }}</div>
        <div class="stat-label">普通用户</div>
      </div>
      <div class="stat-item active">
        <div class="stat-value">{{ activeUsers }}</div>
        <div class="stat-label">活跃用户</div>
      </div>
    </div>

    <!-- 用户列表 -->
    <div class="users-section card">
      <div class="table-container">
        <el-table
          v-loading="loading"
          :data="paginatedUsers"
          style="width: 100%"
          @selection-change="handleSelectionChange"
        >
          <el-table-column type="selection" width="55" />
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="username" label="用户名" width="180">
            <template #default="scope">
              <div class="user-info">
                <img
                  :src="scope.row.avatar"
                  :alt="scope.row.username"
                  class="user-avatar-small"
                />
                <span class="username">{{ scope.row.username }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="email" label="邮箱" min-width="200" show-overflow-tooltip />
          <el-table-column prop="role" label="角色" width="120">
            <template #default="scope">
              <el-tag
                :type="getRoleType(scope.row.role)"
                size="small"
              >
                {{ getRoleLabel(scope.row.role) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="100" align="center">
            <template #default="scope">
              <el-switch
                v-model="scope.row.status"
                :active-value="'active'"
                :inactive-value="'inactive'"
                @change="toggleUserStatus(scope.row)"
                :disabled="isCurrentUser(scope.row)"
              />
            </template>
          </el-table-column>
          <el-table-column prop="lastLoginAt" label="最后登录" width="180" align="center" show-overflow-tooltip />
          <el-table-column prop="createdAt" label="创建时间" width="180" align="center" />
          <el-table-column label="操作" width="180" fixed="right">
            <template #default="scope">
              <el-button
                type="primary"
                link
                size="small"
                @click="editUser(scope.row)"
                :disabled="isCurrentUser(scope.row)"
              >
                <el-icon><Edit /></el-icon>编辑
              </el-button>
              <el-button
                type="danger"
                link
                size="small"
                @click="deleteUserConfirm(scope.row)"
                :disabled="isCurrentUser(scope.row) || scope.row.role === 'admin'"
              >
                <el-icon><Delete /></el-icon>删除
              </el-button>
              <el-button
                type="info"
                link
                size="small"
                @click="resetPassword(scope.row)"
              >
                <el-icon><Refresh /></el-icon>重置密码
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="filteredUsers.length"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </div>

    <!-- 批量操作 -->
    <div v-if="selectedUsers.length > 0" class="batch-actions">
      <span>已选择 {{ selectedUsers.length }} 个用户</span>
      <el-button
        type="success"
        @click="batchActivate"
        :disabled="!canBatchActivate"
      >
        <el-icon><Check /></el-icon>批量启用
      </el-button>
      <el-button
        type="warning"
        @click="batchDeactivate"
        :disabled="!canBatchDeactivate"
      >
        <el-icon><Close /></el-icon>批量禁用
      </el-button>
      <el-button
        type="danger"
        @click="batchDeleteConfirm"
        :disabled="canDeleteSelected"
      >
        <el-icon><Delete /></el-icon>批量删除
      </el-button>
    </div>

    <!-- 创建/编辑用户对话框 -->
    <el-dialog
      v-model="showCreateUser"
      :title="editingUser ? '编辑用户' : '创建新用户'"
      width="600px"
    >
      <el-form
        :model="userForm"
        :rules="userRules"
        ref="userFormRef"
        label-width="100px"
        style="padding-top: 20px;"
      >
        <el-form-item label="用户名" prop="username">
          <el-input
            v-model="userForm.username"
            placeholder="请输入用户名"
            maxlength="50"
            show-word-limit
          />
        </el-form-item>

        <el-form-item label="邮箱" prop="email">
          <el-input
            v-model="userForm.email"
            type="email"
            placeholder="请输入邮箱地址"
            maxlength="100"
            show-word-limit
          />
        </el-form-item>

        <el-form-item label="用户角色" prop="role">
          <el-select
            v-model="userForm.role"
            placeholder="请选择用户角色"
          >
            <el-option label="管理员" value="admin" />
            <el-option label="编辑" value="editor" />
            <el-option label="普通用户" value="user" />
          </el-select>
        </el-form-item>

        <el-form-item label="用户状态" prop="status">
          <el-radio-group v-model="userForm.status">
            <el-radio value="active">启用</el-radio>
            <el-radio value="inactive">禁用</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item
          v-if="!editingUser"
          label="密码" prop="password"
        >
          <el-input
            v-model="userForm.password"
            type="password"
            placeholder="请输入密码"
            show-password
            maxlength="50"
            show-word-limit
          />
        </el-form-item>

        <el-form-item
          v-if="!editingUser"
          label="确认密码" prop="confirmPassword"
        >
          <el-input
            v-model="userForm.confirmPassword"
            type="password"
            placeholder="请确认密码"
            show-password
            maxlength="50"
            show-word-limit
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <span class="dialog-footer">
          <el-button @click="cancelEdit">取消</el-button>
          <el-button type="primary" @click="saveUser">保存</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 确认删除对话框 -->
    <el-dialog
      v-model="showDeleteConfirm"
      title="确认删除"
      width="400px"
    >
      <p>确定要删除该用户吗？此操作不可撤销。</p>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showDeleteConfirm = false">取消</el-button>
          <el-button type="danger" @click="confirmDelete">删除</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 批量删除确认对话框 -->
    <el-dialog
      v-model="showBatchDeleteConfirm"
      title="批量删除"
      width="400px"
    >
      <p>确定要删除选中的 {{ selectedUsers.length }} 个用户吗？此操作不可撤销。</p>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showBatchDeleteConfirm = false">取消</el-button>
          <el-button type="danger" @click="confirmBatchDelete">删除</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 重置密码对话框 -->
    <el-dialog
      v-model="showResetPasswordDialog"
      title="重置密码"
      width="400px"
    >
      <el-form
        :model="resetPasswordForm"
        :rules="resetPasswordRules"
        ref="resetPasswordFormRef"
        label-width="100px"
      >
        <el-form-item label="新密码" prop="newPassword">
          <el-input
            v-model="resetPasswordForm.newPassword"
            type="password"
            placeholder="请输入新密码"
            show-password
            maxlength="50"
            show-word-limit
          />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input
            v-model="resetPasswordForm.confirmPassword"
            type="password"
            placeholder="请确认新密码"
            show-password
            maxlength="50"
            show-word-limit
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showResetPasswordDialog = false">取消</el-button>
          <el-button type="primary" @click="confirmResetPassword">重置</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { Plus, Edit, Delete, Refresh, Check, Close } from '@element-plus/icons-vue';

// 类型定义
interface User {
  id: number;
  username: string;
  email: string;
  password?: string;
  role: 'admin' | 'editor' | 'user';
  status: 'active' | 'inactive';
  avatar: string;
  lastLoginAt?: string;
  createdAt: string;
}

interface UserForm {
  id?: number;
  username: string;
  email: string;
  password?: string;
  confirmPassword?: string;
  role: 'admin' | 'editor' | 'user';
  status: 'active' | 'inactive';
}

interface ResetPasswordForm {
  newPassword: string;
  confirmPassword: string;
}

// 响应式数据
const users = ref<User[]>([]);
const loading = ref(false);
const searchQuery = ref('');
const roleFilter = ref<'admin' | 'editor' | 'user' | undefined>(undefined);
const statusFilter = ref<'active' | 'inactive' | undefined>(undefined);
const selectedUsers = ref<User[]>([]);
const showCreateUser = ref(false);
const showDeleteConfirm = ref(false);
const showBatchDeleteConfirm = ref(false);
const showResetPasswordDialog = ref(false);
const userToDelete = ref<User | null>(null);
const userToResetPassword = ref<User | null>(null);
const editingUser = ref<User | null>(null);
const userFormRef = ref();
const resetPasswordFormRef = ref();

// 分页数据
const currentPage = ref(1);
const pageSize = ref(10);

// 用户表单
const userForm = ref<UserForm>({
  username: '',
  email: '',
  role: 'user',
  status: 'active'
});

// 重置密码表单
const resetPasswordForm = ref<ResetPasswordForm>({
  newPassword: '',
  confirmPassword: ''
});

// 表单验证规则
const userRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 50, message: '用户名长度应在 3 到 50 个字符之间', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email', message: '请输入有效的邮箱地址', trigger: 'blur' }
  ],
  role: [
    { required: true, message: '请选择用户角色', trigger: 'change' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于 6 个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (_rule: any, value: string, callback: Function) => {
        if (value !== userForm.value.password) {
          callback(new Error('两次输入的密码不一致'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
};

const resetPasswordRules = {
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于 6 个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    {
      validator: (_rule: any, value: string, callback: Function) => {
        if (value !== resetPasswordForm.value.newPassword) {
          callback(new Error('两次输入的密码不一致'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
};

// 计算属性
const filteredUsers = computed(() => {
  return users.value.filter(user => {
    // 搜索筛选
    const matchesSearch = searchQuery.value === '' ||
      user.username.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.value.toLowerCase());
    
    // 角色筛选
    const matchesRole = roleFilter.value === undefined || user.role === roleFilter.value;
    
    // 状态筛选
    const matchesStatus = statusFilter.value === undefined || user.status === statusFilter.value;
    
    return matchesSearch && matchesRole && matchesStatus;
  });
});

const paginatedUsers = computed(() => {
  const startIndex = (currentPage.value - 1) * pageSize.value;
  const endIndex = startIndex + pageSize.value;
  return filteredUsers.value.slice(startIndex, endIndex);
});

const totalUsers = computed(() => users.value.length);
const adminUsers = computed(() => users.value.filter(u => u.role === 'admin').length);
const editorUsers = computed(() => users.value.filter(u => u.role === 'editor').length);
const normalUsers = computed(() => users.value.filter(u => u.role === 'user').length);
const activeUsers = computed(() => users.value.filter(u => u.status === 'active').length);

const canBatchActivate = computed(() => {
  return selectedUsers.value.length > 0 &&
    selectedUsers.value.some(user => user.status === 'inactive') &&
    !selectedUsers.value.some(user => isCurrentUser(user));
});

const canBatchDeactivate = computed(() => {
  return selectedUsers.value.length > 0 &&
    selectedUsers.value.some(user => user.status === 'active') &&
    !selectedUsers.value.some(user => isCurrentUser(user));
});

const canDeleteSelected = computed(() => {
  return selectedUsers.value.some(user => isCurrentUser(user) || user.role === 'admin');
});

// 方法
const fetchUsers = async () => {
  loading.value = true;
  try {
    // 模拟API调用
    setTimeout(() => {
      users.value = generateMockUsers();
      loading.value = false;
    }, 500);
  } catch (error) {
    ElMessage.error('获取用户列表失败');
    loading.value = false;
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
  roleFilter.value = undefined;
  statusFilter.value = undefined;
  currentPage.value = 1;
};

const refreshUsers = () => {
  fetchUsers();
  ElMessage.success('已刷新用户列表');
};

const handleSelectionChange = (selection: User[]) => {
  selectedUsers.value = selection;
};

const handleSizeChange = (size: number) => {
  pageSize.value = size;
};

const handleCurrentChange = (current: number) => {
  currentPage.value = current;
};

const getRoleType = (role: string) => {
  switch (role) {
    case 'admin':
      return 'danger';
    case 'editor':
      return 'warning';
    case 'user':
      return 'success';
    default:
      return 'info';
  }
};

const getRoleLabel = (role: string) => {
  switch (role) {
    case 'admin':
      return '管理员';
    case 'editor':
      return '编辑';
    case 'user':
      return '普通用户';
    default:
      return '未知角色';
  }
};

// 判断是否为当前用户（防止用户删除或禁用自己）
const isCurrentUser = (user: User) => {
  // 这里简单假设ID为1的是当前用户
  // 在实际项目中，应该从用户状态管理中获取当前登录用户的信息
  return user.id === 1;
};

const editUser = (user: User) => {
  editingUser.value = { ...user };
  userForm.value = {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    status: user.status
  };
  showCreateUser.value = true;
};

const deleteUserConfirm = (user: User) => {
  userToDelete.value = user;
  showDeleteConfirm.value = true;
};

const batchDeleteConfirm = () => {
  showBatchDeleteConfirm.value = true;
};

const confirmDelete = async () => {
  if (!userToDelete.value) return;
  
  try {
    // 模拟API调用
    setTimeout(() => {
      users.value = users.value.filter(user => user.id !== userToDelete.value?.id);
      showDeleteConfirm.value = false;
      userToDelete.value = null;
      ElMessage.success('用户删除成功');
    }, 300);
  } catch (error) {
    ElMessage.error('删除用户失败');
  }
};

const confirmBatchDelete = async () => {
  try {
    // 模拟API调用
    setTimeout(() => {
      const idsToDelete = selectedUsers.value.filter(
        user => !isCurrentUser(user) && user.role !== 'admin'
      ).map(user => user.id);
      
      users.value = users.value.filter(user => !idsToDelete.includes(user.id));
      showBatchDeleteConfirm.value = false;
      selectedUsers.value = [];
      ElMessage.success(`成功删除 ${idsToDelete.length} 个用户`);
    }, 300);
  } catch (error) {
    ElMessage.error('批量删除失败');
  }
};

const toggleUserStatus = async (user: User) => {
  try {
    // 模拟API调用
    setTimeout(() => {
      const statusText = user.status === 'active' ? '启用' : '禁用';
      ElMessage.success(`用户${statusText}成功`);
    }, 300);
  } catch (error) {
    // 如果失败，恢复原来的状态
    user.status = user.status === 'active' ? 'inactive' : 'active';
    ElMessage.error('更新用户状态失败');
  }
};

const batchActivate = async () => {
  try {
    // 模拟API调用
    setTimeout(() => {
      selectedUsers.value.forEach(user => {
        if (!isCurrentUser(user)) {
          user.status = 'active';
        }
      });
      selectedUsers.value = [];
      ElMessage.success('成功启用所选用户');
    }, 300);
  } catch (error) {
    ElMessage.error('批量启用失败');
  }
};

const batchDeactivate = async () => {
  try {
    // 模拟API调用
    setTimeout(() => {
      selectedUsers.value.forEach(user => {
        if (!isCurrentUser(user)) {
          user.status = 'inactive';
        }
      });
      selectedUsers.value = [];
      ElMessage.success('成功禁用所选用户');
    }, 300);
  } catch (error) {
    ElMessage.error('批量禁用失败');
  }
};

const resetPassword = (user: User) => {
  userToResetPassword.value = user;
  resetPasswordForm.value = {
    newPassword: '',
    confirmPassword: ''
  };
  showResetPasswordDialog.value = true;
};

const confirmResetPassword = async () => {
  if (!userToResetPassword.value || !resetPasswordFormRef.value) return;
  
  await resetPasswordFormRef.value.validate(async (valid: boolean) => {
    if (valid) {
      try {
        // 模拟API调用
        setTimeout(() => {
          showResetPasswordDialog.value = false;
          ElMessage.success('密码重置成功');
        }, 300);
      } catch (error) {
        ElMessage.error('密码重置失败');
      }
    }
  });
};

const resetForm = () => {
  userForm.value = {
    username: '',
    email: '',
    role: 'user',
    status: 'active'
  };
  editingUser.value = null;
};

const cancelEdit = () => {
  showCreateUser.value = false;
  resetForm();
};

const saveUser = async () => {
  if (!userFormRef.value) return;
  
  await userFormRef.value.validate(async (valid: boolean) => {
    if (valid) {
      try {
        // 模拟API调用
        setTimeout(() => {
          if (editingUser.value) {
            // 编辑现有用户
            const index = users.value.findIndex(u => u.id === editingUser.value?.id);
            if (index !== -1) {
              users.value[index] = {
                ...users.value[index]!,
                ...userForm.value,
                id: users.value[index]!.id,
                avatar: users.value[index]!.avatar // 确保avatar不为undefined
              };
              ElMessage.success('用户更新成功');
            }
          } else {
            // 创建新用户
            const newUser: User = {
              id: Date.now(),
              ...userForm.value,
              avatar: `https://api.dicebear.com/7.x/miniavs/svg?seed=${userForm.value.username}`,
              createdAt: new Date().toLocaleString()
            };
            users.value.unshift(newUser);
            ElMessage.success('用户创建成功');
          }
          
          showCreateUser.value = false;
          resetForm();
        }, 500);
      } catch (error) {
        ElMessage.error(editingUser.value ? '更新用户失败' : '创建用户失败');
      }
    }
  });
};

// 生成模拟用户数据
const generateMockUsers = (): User[] => {
  const mockUsers: User[] = [];
  const roles = ['admin', 'editor', 'user'] as const;
  const statuses = ['active', 'inactive'] as const;
  
  // 添加当前用户（管理员）
  mockUsers.push({
    id: 1,
    username: 'admin',
    email: 'admin@example.com',
    role: 'admin',
    status: 'active',
    avatar: 'https://api.dicebear.com/7.x/miniavs/svg?seed=admin',
    lastLoginAt: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toLocaleString(),
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toLocaleString()
  });
  
  // 添加其他用户
  for (let i = 2; i <= 30; i++) {
    const role = roles[Math.floor(Math.random() * roles.length)] as 'admin' | 'editor' | 'user';
    const status = statuses[Math.floor(Math.random() * statuses.length)] as 'active' | 'inactive';
    
    mockUsers.push({
      id: i,
      username: `user${i}`,
      email: `user${i}@example.com`,
      role,
      status,
      avatar: `https://api.dicebear.com/7.x/miniavs/svg?seed=user${i}`,
      lastLoginAt: Math.random() > 0.2 ? new Date(Date.now() - Math.random() * 15 * 24 * 60 * 60 * 1000).toLocaleString() : undefined,
      createdAt: new Date(Date.now() - Math.random() * 25 * 24 * 60 * 60 * 1000).toLocaleString()
    });
  }
  
  return mockUsers;
};

// 生命周期
onMounted(() => {
  fetchUsers();
});
</script>

<style lang="scss" scoped>
@use '../../assets/styles/theme.scss';

.user-management-page {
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
  
  .user-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: var(--spacing-md);
    margin-bottom: var(--spacing-lg);
    padding: var(--spacing-lg);
    background-color: var(--card-background);
    border-radius: var(--border-radius-large);
    box-shadow: var(--shadow-light);
    
    .stat-item {
      text-align: center;
      padding: var(--spacing-md);
      border-radius: var(--border-radius-medium);
      background-color: var(--background);
      
      .stat-value {
        font-size: var(--font-size-2xl);
        font-weight: 600;
        color: var(--text-primary);
        margin-bottom: var(--spacing-xs);
      }
      
      .stat-label {
        font-size: var(--font-size-sm);
        color: var(--text-secondary);
      }
      
      &.admin .stat-value {
        color: var(--danger-color);
      }
      
      &.editor .stat-value {
        color: var(--warning-color);
      }
      
      &.user .stat-value {
        color: var(--success-color);
      }
      
      &.active .stat-value {
        color: var(--primary-color);
      }
    }
  }
  
  .users-section {
    background-color: var(--card-background);
    border-radius: var(--border-radius-large);
    padding: var(--spacing-lg);
    margin-bottom: var(--spacing-lg);
    box-shadow: var(--shadow-light);
    
    .table-container {
      margin-bottom: var(--spacing-md);
      
      .user-info {
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
        
        .user-avatar-small {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          object-fit: cover;
        }
        
        .username {
          color: var(--text-primary);
          font-weight: 500;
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
}

// 响应式设计
@media (max-width: 768px) {
  .user-management-page {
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
    
    .user-stats {
      grid-template-columns: repeat(2, 1fr);
    }
    
    .batch-actions {
      flex-direction: column;
      align-items: stretch;
    }
  }
}
</style>