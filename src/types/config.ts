/**
 * 系统配置接口
 */
export interface SystemConfig {
    // 站点信息
    siteInfo: {
        title: string;
        subtitle?: string;
        description?: string;
        logoUrl?: string;
        faviconUrl?: string;
        copyright?: string;
    };

    // 功能开关
    features: {
        enableComments: boolean;
        enableSocialShare: boolean;
        enableSearch: boolean;
        enableGuestView: boolean;
    };

    // 分页配置
    pagination: {
        articlePageSize: number;
        commentPageSize: number;
        momentPageSize: number;
    };

    // 其他配置项
    [key: string]: any;
}

export interface themeConfig {
    startPage: {
        backgroundImage: string;
    }
}