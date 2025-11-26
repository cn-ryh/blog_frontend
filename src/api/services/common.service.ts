import apiClient from '../axios';

/**
 * 公共API服务
 */
const commonService = {
    /**
     * 获取字典数据
     * @param data 查询参数
     */
    getDict(data: Record<string, any>): Promise<any> {
        return apiClient({
            url: '/dict/detail',
            method: 'get',
            params: data
        });
    },

    /**
     * 获取项目配置
     */
    getProjectConfig(): Promise<any> {
        return apiClient({
            url: '/config/blog/info',
            method: 'get'
        });
    },

    /**
     * 新增博客访问量
     * @param data 查询参数（可选）
     */
    addBlogVisit(data: Record<string, any> = {}): Promise<any> {
        return apiClient({
            url: '/blog/visit/add',
            method: 'get',
            params: data
        });
    },

    /**
     * 获取博客总访问量
     */
    getBlogVisit(): Promise<any> {
        return apiClient({
            url: '/blog/visit/total',
            method: 'get'
        });
    },

    /**
     * 获取博客访问量列表
     * @param data 查询参数
     */
    getBlogVisitList(data: Record<string, any>): Promise<any> {
        return apiClient({
            url: '/log/province',
            method: 'get',
            params: data
        });
    },

    /**
     * 获取最新访问记录
     * @param data 查询参数
     */
    getLatestVisit(data: Record<string, any>): Promise<any> {
        return apiClient({
            url: '/log/list',
            method: 'get',
            params: data
        });
    },

    /**
     * 根据URL获取网站信息
     * @param url 网站URL
     */
    getWebsiteInfo(url: string): Promise<any> {
        return apiClient({
            url: `/utils/website-info?url=${encodeURIComponent(url)}`,
            method: 'get'
        });
    },

    /**
     * 获取访问信息
     */
    getVisitInfo(): Promise<any> {
        return apiClient({
            url: '/utils/visit-info',
            method: 'get'
        });
    },

    /**
     * 获取QQ信息
     * @param data QQ信息参数
     */
    getQQInfo(data: { qq: number; isAuth?: boolean }): Promise<any> {
        return apiClient({
            url: '/utils/qq-info',
            method: 'get',
            params: data
        });
    },

    /**
     * 上传文件
     * @param file 文件对象
     * @param onUploadProgress 上传进度回调
     */
    uploadFile(file: File, onUploadProgress?: (progress: number) => void): Promise<any> {
        const formData = new FormData();
        formData.append('file', file);

        return apiClient({
            url: '/upload',
            method: 'post',
            data: formData,
            headers: {
                'Content-Type': 'multipart/form-data'
            },
            onUploadProgress: (progressEvent) => {
                if (progressEvent.total && onUploadProgress) {
                    const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    onUploadProgress(progress);
                }
            }
        });
    }
};

export default commonService;
