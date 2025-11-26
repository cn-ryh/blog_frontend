/**
 * API服务层统一入口
 */
import articleService from './services/article.service';
import userService from './services/user.service';
import categoryService from './services/category.service';
import tagService from './services/tag.service';
import momentService from './services/moment.service';
import commentService from './services/comment.service';
// 暂时移除不存在的aiService导入
import commonService from './services/common.service';
import { configService } from './services/configService';

/**
 * 统一API对象，方便在组件中使用
 */
const api = {
  article: articleService,
  user: userService,
  category: categoryService,
  tag: tagService,
  moment: momentService,
  comment: commentService,
  // ai: aiService, // 暂时注释，因为ai.service.ts文件不存在
  common: commonService,
  config: configService
};

/**
 * 导出axios实例
 */
import apiClient from './axios';

export { apiClient };

/**
 * 导出取消请求的方法
 */
import { cancelRequest, cancelAllRequests } from './axios';

export { cancelRequest, cancelAllRequests };

/**
 * 导出各个服务的类型定义
 */
export * from './services/article.service';
export * from './services/user.service';
export * from './services/category.service';
export * from './services/tag.service';
export * from './services/moment.service';
export * from './services/comment.service';
// export * from './services/ai.service'; // 暂时注释，因为ai.service.ts文件不存在
export * from './services/configService';
export * from './services/common.service';

/**
 * 导出单个服务实例
 */
export { articleService, userService, categoryService, tagService, momentService, commentService, commonService }; // 暂时移除aiService

/**
 * 默认导出统一API对象
 */
export default api;