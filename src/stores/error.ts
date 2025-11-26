import { defineStore } from 'pinia';

interface ErrorState {
  error: {
    message: string;
    code?: string;
    details?: any;
  } | null;
  isLoading: boolean;
  toastQueue: Array<{
    message: string;
    type: 'success' | 'error' | 'warning' | 'info';
    duration?: number;
  }>;
}

export const useErrorStore = defineStore('error', {
  state: (): ErrorState => ({
    error: null,
    isLoading: false,
    toastQueue: []
  }),

  getters: {
    hasError: (state) => !!state.error,
    errorMessage: (state) => state.error?.message || '',
  },

  actions: {
    // 设置错误信息
    setError(error: {
      message: string;
      code?: string;
      details?: any;
    } | null) {
      this.error = error;
    },

    // 清除错误信息
    clearError() {
      this.error = null;
    },

    // 设置加载状态
    setLoading(status: boolean) {
      this.isLoading = status;
    },

    // 添加消息提示到队列
    addToast(message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info', duration = 3000) {
      this.toastQueue.push({ message, type, duration });
    },

    // 移除第一个消息提示
    removeToast() {
      this.toastQueue.shift();
    },

    // 处理API错误
    handleApiError(error: any) {
      let errorMessage = '请求失败，请稍后重试';
      let errorCode = '';
      let errorDetails = null;

      // 根据错误类型提取信息
      if (error.response) {
        // 服务器响应了，但状态码不在2xx范围内
        const { data } = error.response;
        errorMessage = data.message || data.error || data.msg || errorMessage;
        errorCode = data.code || error.response.status.toString();
        errorDetails = data;
      } else if (error.request) {
        // 请求已发出，但没有收到响应
        errorMessage = '网络连接失败，请检查您的网络';
      } else {
        // 设置请求时触发的错误
        errorMessage = error.message || errorMessage;
      }

      this.setError({
        message: errorMessage,
        code: errorCode,
        details: errorDetails
      });

      // 添加错误提示到队列
      this.addToast(errorMessage, 'error');

      return error;
    },

    // 封装异步操作，自动处理加载状态和错误
    async wrapAsyncOperation<T>(
      operation: () => Promise<T>,
      options?: {
        showSuccess?: boolean;
        successMessage?: string;
      }
    ): Promise<T> {
      const { showSuccess = false, successMessage = '操作成功' } = options || {};
      
      this.setLoading(true);
      this.clearError();

      try {
        const result = await operation();
        
        if (showSuccess) {
          this.addToast(successMessage, 'success');
        }
        
        return result;
      } catch (error) {
        this.handleApiError(error);
        throw error;
      } finally {
        this.setLoading(false);
      }
    }
  }
});
