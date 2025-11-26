// 数组处理工具函数

/**
 * 数组去重
 * @param array 原始数组
 * @returns 去重后的数组
 */
export const uniqueArray = <T extends any>(array: T[]): T[] => {
  if (!Array.isArray(array)) {
    return [];
  }
  return [...new Set(array)];
};

/**
 * 根据属性对数组进行去重
 * @param array 对象数组
 * @param key 属性名
 * @returns 去重后的数组
 */
export const uniqueByKey = <T extends Record<string, any>>(array: T[], key: keyof T): T[] => {
  if (!Array.isArray(array)) {
    return [];
  }
  const seen = new Set();
  return array.filter((item) => {
    const val = item[key];
    if (seen.has(val)) {
      return false;
    }
    seen.add(val);
    return true;
  });
};

/**
 * 将数组分组成二维数组
 * @param array 原始数组
 * @param size 每组的大小
 * @returns 分组后的二维数组
 */
export const chunkArray = <T extends any>(array: T[], size: number): T[][] => {
  if (!Array.isArray(array) || size <= 0) {
    return [];
  }
  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

/**
 * 数组随机排序
 * @param array 原始数组
 * @returns 随机排序后的数组
 */
export const shuffleArray = <T extends any>(array: T[]): T[] => {
  if (!Array.isArray(array)) {
    return [];
  }
  const shuffled = [...array] as T[];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j] as T, shuffled[i] as T];
  }
  return shuffled;
};

/**
 * 获取数组中的最大值
 * @param array 数字数组
 * @returns 最大值
 */
export const maxArray = (array: number[]): number | null => {
  if (!Array.isArray(array) || array.length === 0) {
    return null;
  }
  return Math.max(...array);
};

/**
 * 获取数组中的最小值
 * @param array 数字数组
 * @returns 最小值
 */
export const minArray = (array: number[]): number | null => {
  if (!Array.isArray(array) || array.length === 0) {
    return null;
  }
  return Math.min(...array);
};

/**
 * 计算数组的总和
 * @param array 数字数组
 * @returns 总和
 */
export const sumArray = (array: number[]): number => {
  if (!Array.isArray(array)) {
    return 0;
  }
  return array.reduce((acc, current) => acc + current, 0);
};

/**
 * 计算数组的平均值
 * @param array 数字数组
 * @returns 平均值
 */
export const averageArray = (array: number[]): number | null => {
  if (!Array.isArray(array) || array.length === 0) {
    return null;
  }
  return sumArray(array) / array.length;
};

/**
 * 根据属性对数组进行排序
 * @param array 对象数组
 * @param key 属性名
 * @param ascending 是否升序
 * @returns 排序后的数组
 */
export const sortByKey = <T extends Record<string, any>>(
  array: T[],
  key: keyof T,
  ascending: boolean = true
): T[] => {
  if (!Array.isArray(array)) {
    return [];
  }
  return [...array].sort((a, b) => {
    const valueA = a[key];
    const valueB = b[key];
    if (ascending) {
      return valueA > valueB ? 1 : valueA < valueB ? -1 : 0;
    } else {
      return valueA < valueB ? 1 : valueA > valueB ? -1 : 0;
    }
  });
};

/**
 * 查找数组中第一个满足条件的元素的索引
 * @param array 数组
 * @param predicate 条件函数
 * @returns 索引，如果没有找到则返回-1
 */
export const findIndex = <T extends any>(
  array: T[],
  predicate: (item: T, index: number, arr: T[]) => boolean
): number => {
  if (!Array.isArray(array)) {
    return -1;
  }
  return array.findIndex(predicate);
};

/**
 * 从数组中移除元素
 * @param array 原始数组
 * @param index 要移除的元素索引
 * @returns 新数组
 */
export const removeElement = <T extends any>(array: T[], index: number): T[] => {
  if (!Array.isArray(array)) {
    return [];
  }
  return [...array.slice(0, index), ...array.slice(index + 1)];
};

/**
 * 合并多个数组合并去重
 * @param arrays 要合并的数组列表
 * @returns 合并去重后的数组
 */
export const mergeUnique = <T extends any>(...arrays: T[][]): T[] => {
  return uniqueArray(arrays.flat());
};
