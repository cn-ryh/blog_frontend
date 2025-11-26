// 工具函数统一入口文件

// 导出通用工具函数
import * as commonUtils from './common';
// 导出字符串处理工具函数
import * as stringUtils from './stringUtils';
// 导出数组处理工具函数
import * as arrayUtils from './arrayUtils';
// 导出存储工具函数
import * as storageUtils from './storageUtils';

// 导出单个常用函数（方便直接使用）
export { 
  formatDate, 
  formatNumber, 
  generateId, 
  copyToClipboard,
  debounce,
  throttle,
  getScrollProgress,
  scrollToTop,
  isMobile,
  supportWebP,
  generateShareLink,
  shareToSocial,
  calculateReadingTime,
  getNestedProperty
} from './common';

export { 
  truncateText,
  escapeHtml,
  unescapeHtml,
  camelToSnake,
  snakeToCamel,
  generateRandomString,
  capitalize,
  isEmptyString,
  formatFileSize,
  extractDomain
} from './stringUtils';

export { 
  uniqueArray,
  uniqueByKey,
  chunkArray,
  shuffleArray,
  maxArray,
  minArray,
  sumArray,
  averageArray,
  sortByKey,
  findIndex,
  removeElement,
  mergeUnique
} from './arrayUtils';

export { 
  isLocalStorageSupported,
  isSessionStorageSupported,
  setLocalStorage,
  getLocalStorage,
  removeLocalStorage,
  clearLocalStorage,
  setSessionStorage,
  getSessionStorage,
  removeSessionStorage,
  clearSessionStorage,
  setLocalStorageWithExpire,
  getLocalStorageWithExpire
} from './storageUtils';

// 导出命名空间形式的工具函数（方便分组使用）
export const utils = {
  common: commonUtils,
  string: stringUtils,
  array: arrayUtils,
  storage: storageUtils
};
