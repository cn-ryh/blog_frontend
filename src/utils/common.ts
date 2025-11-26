// 通用工具函数

/**
 * 格式化日期
 * @param date 日期字符串或时间戳
 * @param format 格式化模板
 * @returns 格式化后的日期字符串
 */
export const formatDate = (date: string | number | Date, format: string = 'YYYY-MM-DD HH:mm:ss'): string => {
  const d = new Date(date);
  
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const seconds = String(d.getSeconds()).padStart(2, '0');
  
  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds);
};

/**
 * 格式化数字（如1000 -> 1k）
 * @param num 数字
 * @returns 格式化后的数字字符串
 */
export const formatNumber = (num: number): string => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return String(num);
};

/**
 * 生成随机ID
 * @returns 随机ID字符串
 */
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * 复制文本到剪贴板
 * @param text 要复制的文本
 * @returns Promise<boolean> 复制是否成功
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      // 降级方案
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      const result = document.execCommand('copy');
      textArea.remove();
      return result;
    }
    return true;
  } catch (error) {
    console.error('复制失败:', error);
    return false;
  }
};

/**
 * 防抖函数
 * @param func 要防抖的函数
 * @param delay 延迟时间（毫秒）
 * @returns 防抖后的函数
 */
export const debounce = <T extends (...args: any[]) => any>(func: T, delay: number): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * 节流函数
 * @param func 要节流的函数
 * @param limit 时间限制（毫秒）
 * @returns 节流后的函数
 */
export const throttle = <T extends (...args: any[]) => any>(func: T, limit: number): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

/**
 * 获取滚动进度
 * @returns 滚动进度百分比（0-100）
 */
export const getScrollProgress = (): number => {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
  const clientHeight = document.documentElement.clientHeight || window.innerHeight;
  const scrollPercentage = (scrollTop / (scrollHeight - clientHeight)) * 100;
  
  return Math.min(Math.max(scrollPercentage, 0), 100);
};

/**
 * 回到顶部
 * @param smooth 是否平滑滚动
 */
export const scrollToTop = (smooth: boolean = true): void => {
  window.scrollTo({
    top: 0,
    behavior: smooth ? 'smooth' : 'auto',
  });
};

/**
 * 检查是否是移动设备
 * @returns boolean
 */
export const isMobile = (): boolean => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

/**
 * 检查是否支持WebP格式
 * @returns Promise<boolean>
 */
export const supportWebP = (): Promise<boolean> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.height === 2);
    img.onerror = () => resolve(false);
    img.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
  });
};

/**
 * 生成社交分享链接
 * @param platform 社交平台
 * @param url 当前页面URL
 * @param title 分享标题
 * @param description 分享描述
 * @returns 分享链接
 */
export const generateShareLink = (platform: string, url: string, title: string = '', description: string = ''): string => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedDesc = encodeURIComponent(description);
  
  switch (platform) {
    case 'twitter':
      return `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
    case 'facebook':
      return `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    case 'weibo':
      return `https://service.weibo.com/share/share.php?url=${encodedUrl}&title=${encodedTitle}&pic=&appkey=`;
    case 'qq':
      return `https://connect.qq.com/widget/shareqq/index.html?url=${encodedUrl}&title=${encodedTitle}&desc=${encodedDesc}`;
    case 'telegram':
      return `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`;
    default:
      return url;
  }
};

/**
 * 打开分享链接
 * @param platform 社交平台
 * @param url 当前页面URL
 * @param title 分享标题
 * @param description 分享描述
 */
export const shareToSocial = (platform: string, url: string, title: string = '', description: string = ''): void => {
  if (platform === 'copy') {
    // 复制链接
    copyToClipboard(url).then((success) => {
      if (success) {
        alert('链接已复制到剪贴板');
      } else {
        alert('复制失败，请手动复制链接');
      }
    });
  } else {
    // 打开分享窗口
    const shareUrl = generateShareLink(platform, url, title, description);
    window.open(shareUrl, '_blank', 'width=600,height=400');
  }
};

/**
 * 计算阅读时间
 * @param text 文章内容
 * @param wordsPerMinute 每分钟阅读字数
 * @returns 阅读时间（分钟）
 */
export const calculateReadingTime = (text: string, wordsPerMinute: number = 300): number => {
  // 移除HTML标签
  const plainText = text.replace(/<[^>]+>/g, '');
  // 计算中文字符数（每个中文字符算一个词）
  const chineseChars = (plainText.match(/[\u4e00-\u9fa5]/g) || []).length;
  // 计算英文单词数（按空格分隔）
  const englishWords = plainText.replace(/[\u4e00-\u9fa5]/g, '').match(/\b\w+\b/g) || [];
  
  const totalWords = chineseChars + englishWords.length;
  return Math.ceil(totalWords / wordsPerMinute);
};

/**
 * 安全地获取嵌套对象属性
 * @param obj 对象
 * @param path 属性路径
 * @param defaultValue 默认值
 * @returns 属性值或默认值
 */
export const getNestedProperty = <T>(obj: any, path: string, defaultValue: T): T => {
  const keys = path.split('.');
  let result = obj;
  
  for (const key of keys) {
    if (result == null || typeof result !== 'object') {
      return defaultValue;
    }
    result = result[key];
  }
  
  return result === undefined ? defaultValue : result as T;
};