<template>
  <div class="register-page">
    <div class="register-container">
      <div class="register-header">
        <h1>创建新账号</h1>
        <p>加入二次元博客，分享你的兴趣爱好</p>
      </div>
      
      <div class="register-form">
        <n-form ref="registerForm" :model="formData" :rules="rules" label-placement="top">
          <n-form-item label="用户名" path="username">
            <n-input
              v-model:value="formData.username"
              placeholder="请输入用户名（3-20个字符）"
              size="large"
              :prefix-icon="Person"
              class="form-input"
            />
          </n-form-item>
          
          <n-form-item label="邮箱" path="email">
            <n-input
              v-model:value="formData.email"
              placeholder="请输入邮箱地址"
              size="large"
              :prefix-icon="Mail"
              class="form-input"
            />
          </n-form-item>
          
          <n-form-item label="密码" path="password">
            <n-input
              v-model:value="formData.password"
              type="password"
              placeholder="请设置密码（至少8位）"
              size="large"
              :prefix-icon="LockClosed"
              class="form-input"
            />
          </n-form-item>
          
          <n-form-item label="确认密码" path="confirmPassword">
            <n-input
              v-model:value="formData.confirmPassword"
              type="password"
              placeholder="请再次输入密码"
              size="large"
              :prefix-icon="LockClosed"
              class="form-input"
            />
          </n-form-item>
          
          <n-form-item>
            <div class="agreement">
              <n-checkbox v-model:checked="formData.agreed" />
              <span>我已阅读并同意</span>
              <a href="#" class="agreement-link">用户协议</a>
              <span>和</span>
              <a href="#" class="agreement-link">隐私政策</a>
            </div>
          </n-form-item>
          
          <n-form-item>
            <n-button
              type="primary"
              size="large"
              class="register-button"
              :loading="loading"
              @click="handleRegister"
              :disabled="loading"
            >
              注册
            </n-button>
          </n-form-item>
          
          <div class="login-link">
            已有账号？<router-link to="/login">立即登录</router-link>
          </div>
        </n-form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { NForm, NFormItem, NInput, NButton, NCheckbox } from 'naive-ui'
import { useMessage } from 'naive-ui'
import { Person, Mail, LockClosed } from '@vicons/ionicons5'
import api from '../api'

const router = useRouter()
const registerForm = ref()
const loading = ref(false)
const message = useMessage()

// 表单数据
const formData = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  agreed: false
})

// 表单规则
const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度应为3-20个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email' as const, message: '请输入有效的邮箱地址', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请设置密码', trigger: 'blur' },
    { min: 8, message: '密码长度至少为8位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (_rule: any, value: string) => {
        if (!value) return new Error('请确认密码')
        if (value !== formData.password) return new Error('两次输入的密码不一致')
        return true
      },
      trigger: 'blur'
    }
  ],
  agreed: [
    { required: true, message: '请阅读并同意用户协议和隐私政策', trigger: 'change' }
  ]
}

// 处理注册
const handleRegister = async () => {
  if (!registerForm.value?.validate()) return
  
  loading.value = true
  try {
    const { confirmPassword, agreed, ...registerData } = formData
    await api.user.register(registerData)
    
    message.success('注册成功，请登录')
    router.push('/login')
  } catch (error: any) {
    console.error('注册失败:', error)
    message.error(error.message || '注册失败，请重试')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
.register-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gradient-primary);
  padding: 20px;
}

.register-container {
  background: var(--card-background);
  border-radius: 20px;
  padding: 40px;
  width: 100%;
  max-width: 450px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(45deg, transparent, rgba(131, 111, 255, 0.05), transparent);
    animation: gradientMove 10s ease infinite;
  }
}

.register-header {
  text-align: center;
  margin-bottom: 30px;
  
  h1 {
    color: var(--primary-color);
    font-size: 28px;
    margin-bottom: 10px;
    font-weight: 600;
  }
  
  p {
    color: var(--text-secondary);
    font-size: 14px;
  }
}

.register-form {
  position: relative;
  z-index: 1;
}

.form-input {
  border-radius: 12px;
  border-color: var(--border-color);
  margin-bottom: 15px;
  
  :deep(.n-input__input) {
    padding: 12px 16px;
    font-size: 16px;
  }
}

.agreement {
  display: flex;
  align-items: flex-start;
  font-size: 14px;
  color: var(--text-secondary);
  gap: 5px;
  margin-bottom: 20px;
  
  :deep(.n-checkbox) {
    margin-right: 5px;
  }
}

.agreement-link {
  color: var(--primary-color);
  text-decoration: none;
  cursor: pointer;
  
  &:hover {
    text-decoration: underline;
  }
}

.register-button {
  width: 100%;
  height: 50px;
  border-radius: 25px;
  font-size: 16px;
  font-weight: 500;
  background: var(--gradient-primary);
  border: none;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(131, 111, 255, 0.3);
  }
}

.login-link {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: var(--text-secondary);
  
  a {
    color: var(--primary-color);
    text-decoration: none;
    font-weight: 500;
    
    &:hover {
      text-decoration: underline;
    }
  }
}

@keyframes gradientMove {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@media (max-width: 480px) {
  .register-container {
    padding: 30px 20px;
  }
  
  .register-header h1 {
    font-size: 24px;
  }
  
  .agreement {
    flex-wrap: wrap;
  }
}
</style>