// 存储工具函数

/**
 * 检查浏览器是否支持localStorage
 * @returns 是否支持
 */
export const isLocalStorageSupported = (): boolean => {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
};

/**
 * 检查浏览器是否支持sessionStorage
 * @returns 是否支持
 */
export const isSessionStorageSupported = (): boolean => {
  try {
    const testKey = '__session_test__';
    sessionStorage.setItem(testKey, testKey);
    sessionStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
};

/**
 * 安全地设置localStorage
 * @param key 键名
 * @param value 值
 * @returns 是否设置成功
 */
export const setLocalStorage = (key: string, value: any): boolean => {
  if (!isLocalStorageSupported()) {
    return false;
  }
  try {
    const serializedValue = typeof value === 'object' ? JSON.stringify(value) : String(value);
    localStorage.setItem(key, serializedValue);
    return true;
  } catch (error) {
    console.error('设置localStorage失败:', error);
    return false;
  }
};

/**
 * 安全地获取localStorage
 * @param key 键名
 * @param defaultValue 默认值
 * @returns 获取的值或默认值
 */
export const getLocalStorage = <T = any>(key: string, defaultValue?: T): T | null => {
  if (!isLocalStorageSupported()) {
    return defaultValue ?? null;
  }
  try {
    const value = localStorage.getItem(key);
    if (value === null) {
      return defaultValue ?? null;
    }
    // 尝试解析JSON，如果失败则返回原始字符串
    try {
      return JSON.parse(value);
    } catch {
      return value as unknown as T;
    }
  } catch (error) {
    console.error('获取localStorage失败:', error);
    return defaultValue ?? null;
  }
};

/**
 * 安全地移除localStorage
 * @param key 键名
 * @returns 是否移除成功
 */
export const removeLocalStorage = (key: string): boolean => {
  if (!isLocalStorageSupported()) {
    return false;
  }
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('移除localStorage失败:', error);
    return false;
  }
};

/**
 * 清空所有localStorage
 * @returns 是否清空成功
 */
export const clearLocalStorage = (): boolean => {
  if (!isLocalStorageSupported()) {
    return false;
  }
  try {
    localStorage.clear();
    return true;
  } catch (error) {
    console.error('清空localStorage失败:', error);
    return false;
  }
};

/**
 * 安全地设置sessionStorage
 * @param key 键名
 * @param value 值
 * @returns 是否设置成功
 */
export const setSessionStorage = (key: string, value: any): boolean => {
  if (!isSessionStorageSupported()) {
    return false;
  }
  try {
    const serializedValue = typeof value === 'object' ? JSON.stringify(value) : String(value);
    sessionStorage.setItem(key, serializedValue);
    return true;
  } catch (error) {
    console.error('设置sessionStorage失败:', error);
    return false;
  }
};

/**
 * 安全地获取sessionStorage
 * @param key 键名
 * @param defaultValue 默认值
 * @returns 获取的值或默认值
 */
export const getSessionStorage = <T = any>(key: string, defaultValue?: T): T | null => {
  if (!isSessionStorageSupported()) {
    return defaultValue ?? null;
  }
  try {
    const value = sessionStorage.getItem(key);
    if (value === null) {
      return defaultValue ?? null;
    }
    // 尝试解析JSON，如果失败则返回原始字符串
    try {
      return JSON.parse(value);
    } catch {
      return value as unknown as T;
    }
  } catch (error) {
    console.error('获取sessionStorage失败:', error);
    return defaultValue ?? null;
  }
};

/**
 * 安全地移除sessionStorage
 * @param key 键名
 * @returns 是否移除成功
 */
export const removeSessionStorage = (key: string): boolean => {
  if (!isSessionStorageSupported()) {
    return false;
  }
  try {
    sessionStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('移除sessionStorage失败:', error);
    return false;
  }
};

/**
 * 清空所有sessionStorage
 * @returns 是否清空成功
 */
export const clearSessionStorage = (): boolean => {
  if (!isSessionStorageSupported()) {
    return false;
  }
  try {
    sessionStorage.clear();
    return true;
  } catch (error) {
    console.error('清空sessionStorage失败:', error);
    return false;
  }
};

/**
 * 设置带过期时间的localStorage
 * @param key 键名
 * @param value 值
 * @param expireTime 过期时间（毫秒）
 * @returns 是否设置成功
 */
export const setLocalStorageWithExpire = (key: string, value: any, expireTime: number): boolean => {
  if (!isLocalStorageSupported()) {
    return false;
  }
  try {
    const item = {
      value,
      expire: Date.now() + expireTime
    };
    return setLocalStorage(key, item);
  } catch (error) {
    console.error('设置带过期时间的localStorage失败:', error);
    return false;
  }
};

/**
 * 获取带过期时间的localStorage
 * @param key 键名
 * @param defaultValue 默认值
 * @returns 获取的值或默认值
 */
export const getLocalStorageWithExpire = <T = any>(key: string, defaultValue?: T): T | null => {
  if (!isLocalStorageSupported()) {
    return defaultValue ?? null;
  }
  try {
    const item = getLocalStorage(key);
    if (!item || typeof item !== 'object' || !('value' in item) || !('expire' in item)) {
      return defaultValue ?? null;
    }
    
    // 检查是否过期
    if (Date.now() > item.expire) {
      removeLocalStorage(key);
      return defaultValue ?? null;
    }
    
    return item.value as T;
  } catch (error) {
    console.error('获取带过期时间的localStorage失败:', error);
    return defaultValue ?? null;
  }
};
