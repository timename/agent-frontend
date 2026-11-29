<template>
    <h1>登录界面</h1>
</template>

<script setup>
import { onMounted } from 'vue'
import { login } from '../api/user'
import { saveLoginState } from '../utils/request'

// 测试登录接口：原型阶段仍在页面加载时发起请求，账号和密码从环境变量读取，避免直接写在源码中。
// 注意：VITE_ 开头的变量会被打包到前端，不能用于存放生产环境的真实密码。
onMounted(async () => {
    const username = import.meta.env.VITE_DEMO_USERNAME
    const password = import.meta.env.VITE_DEMO_PASSWORD

    // 未配置原型账号时不发送请求；正式登录表单后续再替换这里的测试入口。
    if (!username || !password) {
        console.warn('未配置 VITE_DEMO_USERNAME / VITE_DEMO_PASSWORD，跳过登录接口测试')
        return
    }

    try {
        // 登录接口请求：request 封装会统一处理 /api 前缀、响应状态和错误提示。
        const result = await login({ username, password })
        const token = extractToken(result)

        // 原型阶段先保存常见字段名返回的 Token，供后续请求拦截器读取。
        if (token) {
            saveLoginState({
                token,
                user: result?.user || result?.userInfo,
            })
        } else {
            console.warn('登录接口返回成功，但响应中没有找到 Token 字段')
        }
    } catch (error) {
        // request 已经负责显示统一错误提示，这里只记录原型请求失败，避免重复弹窗。
        console.error('登录接口请求失败', error)
    }
})

// 从后端返回值中提取常见 Token 字段；最终字段名应以实际后端接口文档为准。
function extractToken(payload) {
    if (typeof payload === 'string') {
        return payload
    }

    return payload?.token
        || payload?.accessToken
        || payload?.data?.token
        || payload?.data?.accessToken
}
</script>
