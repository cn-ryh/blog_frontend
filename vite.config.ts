import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue()],
    resolve: {
        alias: {
            '@': resolve(__dirname, 'src')
        }
    },
    build: {
        rollupOptions: {
            // 确保不会将vue视为外部依赖
            external: [],
            treeshake: true,
            // MPA配置 - 虽然使用同一个index.html作为入口，但通过路由区分前台和后台
            input: {
                index: resolve(__dirname, 'index.html')
            },
            output: {
                manualChunks(id) {
                    if (id.includes('vue') || id.includes('vue-router') || id.includes('pinia')) {
                        return 'vendor';
                    }
                    if (id.includes('axios')) {
                        return 'common';
                    }
                    if (id.includes('AdminLayout')) {
                        return 'admin';
                    }
                }
            }
        }
    }
})
