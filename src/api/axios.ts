import axios from 'axios'
import type { AxiosInstance, AxiosRequestConfig, CancelTokenSource } from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '../stores/user'

// API基础URL
// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1'
const API_BASE_URL = "http://127.0.0.1:8080/api/v1"

// 创建axios实例
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 用于存储取消请求的token
const cancelTokenMap = new Map<string, CancelTokenSource>()

// 生成请求的唯一标识
const generateRequestKey = (config: AxiosRequestConfig): string => {
  const { method, url, params, data } = config
  return `${method}-${url}-${JSON.stringify(params)}-${JSON.stringify(data)}`
}

// 添加取消请求的方法
export const cancelRequest = (key: string): void => {
  if (cancelTokenMap.has(key)) {
    const cancelToken = cancelTokenMap.get(key)
    if (cancelToken) {
      cancelToken.cancel(`Request canceled: ${key}`)
      cancelTokenMap.delete(key)
    }
  }
}
// 取消所有请求
export const cancelAllRequests = (): void => {
  for (const key of cancelTokenMap.keys()) {
    cancelRequest(key)
  }
  cancelTokenMap.clear()
}

// 请求拦截器
apiClient.interceptors.request.use(
  (config) => {
    // 为请求添加取消令牌
    const requestKey = generateRequestKey(config)
    // 取消之前相同的请求
    cancelRequest(requestKey)
    
    const source = axios.CancelToken.source()
    config.cancelToken = source.token
    cancelTokenMap.set(requestKey, source)
    
    // 统一处理token
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = `Bearer ${userStore.token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
apiClient.interceptors.response.use(
  (response) => {
    // 请求完成后移除对应的取消令牌
    const requestKey = generateRequestKey(response.config)
    if (cancelTokenMap.has(requestKey)) {
      cancelTokenMap.delete(requestKey)
    }
    
    // 检查响应格式是否符合接口文档定义
    if (response.data && typeof response.data === 'object') {
      return response.data
    }
    return response.data
  },
  (error) => {
    // 如果是取消请求，不显示错误信息
    if (axios.isCancel(error)) {
      console.log('Request canceled:', error.message)
      return Promise.reject(error)
    }
    
    // 请求完成后移除对应的取消令牌
    if (error.config) {
      const requestKey = generateRequestKey(error.config)
      if (cancelTokenMap.has(requestKey)) {
        cancelTokenMap.delete(requestKey)
      }
    }
    
    const { response } = error
    
    if (response) {
      switch (response.status) {
        case 401:
          // 未授权，清除token并重定向到登录页
          const userStore = useUserStore()
          userStore.logout()
          ElMessage.error('登录已过期，请重新登录')
          break
        case 403:
          ElMessage.error('没有权限执行此操作')
          break
        case 404:
          ElMessage.error('请求的资源不存在')
          break
        case 500:
          ElMessage.error('服务器内部错误')
          break
        default:
          ElMessage.error(response.data?.message || '请求失败')
      }
    } else {
      ElMessage.error('网络错误，请检查您的网络连接')
    }
    
    return Promise.reject(error)
  }
)

// 帮助函数：获取token
export const getToken = (): string | null => {
  return localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken')
}

// 帮助函数：设置token
export const setToken = (token: string, remember: boolean = false): void => {
  if (remember) {
    localStorage.setItem('accessToken', token)
  } else {
    sessionStorage.setItem('accessToken', token)
  }
}

// 帮助函数：移除token
export const removeToken = (): void => {
  localStorage.removeItem('accessToken')
  sessionStorage.removeItem('accessToken')
}

// 导出
export default apiClient;