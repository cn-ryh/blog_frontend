<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-header">
        <h1>欢迎回来</h1>
        <p>登录后继续浏览二次元博客</p>
      </div>
      
      <div class="login-form">
        <form ref="loginForm" @submit.prevent="handleLogin">
          <div class="form-item">
            <label class="form-label">用户名</label>
            <input
              v-model="formData.username"
              type="text"
              placeholder="请输入用户名"
              class="form-input"
              required
            />
          </div>
          
          <div class="form-item">
            <label class="form-label">密码</label>
            <input
              v-model="formData.password"
              type="password"
              placeholder="请输入密码"
              class="form-input"
              required
            />
          </div>
          
          <div class="form-options">
            <label class="checkbox-label">
              <input
                v-model="formData.remember"
                type="checkbox"
                class="form-checkbox"
              />
              <span>记住我</span>
            </label>
            <router-link to="/register" class="register-link">立即注册</router-link>
          </div>
          
          <button
            type="submit"
            class="login-button"
            :disabled="loading"
          >
            {{ loading ? '登录中...' : '登录' }}
          </button>
        </form>
        
        <div class="login-footer">
          <p>还没有账号？<router-link to="/register" class="register-link">立即注册</router-link></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '../stores/user';
import { ElMessage } from 'element-plus';

const userStore = useUserStore();
const router = useRouter();
const loading = ref(false);
const loginForm = ref();
const message = ElMessage;

const formData = reactive({
  username: '',
  password: '',
  remember: false
});

// 表单验证逻辑已移至handleLogin函数中

const handleLogin = async () => {
  if (!formData.username || !formData.password) {
    message.warning('请填写用户名和密码');
    return;
  }
  
  try {
    loading.value = true;
    
    await userStore.login({
      username: formData.username,
      password: formData.password
    });
    
    message.success('登录成功');
    router.push('/');
  } catch (error: any) {
    message.error(error.message || '登录失败，请重试');
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.login-container {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  padding: 40px;
  width: 100%;
  max-width: 420px;
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-header h1 {
  font-size: 32px;
  margin-bottom: 10px;
  color: #333;
}

.login-header p {
  color: #666;
  font-size: 16px;
}

.form-item {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
  font-size: 14px;
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  font-size: 14px;
  color: #666;
}

.form-checkbox {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.login-button {
  width: 100%;
  padding: 12px 24px;
  background-color: #667eea;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
}

.login-button:hover:not(:disabled) {
  background-color: #5a67d8;
}

.login-button:disabled {
  background-color: #a0aec0;
  cursor: not-allowed;
}

.login-footer {
  text-align: center;
  margin-top: 20px;
  color: #666;
  font-size: 14px;
}

.register-link {
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
}

.register-link:hover {
  text-decoration: underline;
}

@media (max-width: 480px) {
  .login-container {
    padding: 30px 20px;
  }
  
  .login-header h1 {
    font-size: 24px;
  }
  
  .form-input {
    padding: 10px 14px;
    font-size: 14px;
  }
}
</style>