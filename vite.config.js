import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // 开发环境代理：将前端 /api 请求转发到本地后端。
  // 生产环境不会读取 server.proxy，需要在部署层配置对应的 /api 转发。
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
