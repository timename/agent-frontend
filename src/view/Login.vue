<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { ArrowRight, Lock, UserFilled } from '@element-plus/icons-vue'
import { login } from '../api/user'
import { saveLoginState } from '../utils/request'

const router = useRouter()
const language = ref('zh')
const loading = ref(false)
const loginFormRef = ref()
const loginForm = reactive({
    username: '',
    password: '',
})

const languageOptions = [
    { label: '中', value: 'zh' },
    { label: 'EN', value: 'en' },
]

const messages = {
    zh: {
        brandCaption: 'IT 运维服务',
        brandOverline: '内部运维服务台',
        brandName: '运维服务台',
        brandDescription: '统一管理服务请求、处理进度与支持资源。',
        systemStatus: '服务台运行正常',
        brandFooter: '服务请求 / 支持流程',
        accessLabel: '安全访问',
        languageLabel: '界面语言',
        loginEyebrow: '账号访问',
        loginTitle: '欢迎回来',
        loginSubtitle: '登录后继续处理你的服务请求。',
        usernameLabel: '账号',
        usernamePlaceholder: '请输入账号',
        passwordLabel: '密码',
        passwordPlaceholder: '请输入密码',
        usernameRequired: '请输入账号',
        passwordRequired: '请输入密码',
        loginAction: '登录系统',
        loggingIn: '登录中...',
        loginNote: '登录请求将交由系统接口处理。',
        accessHelp: '如需访问权限，请联系系统管理员。',
        tokenMissing: '登录响应中未找到有效 Token，请联系管理员。',
        footerLabel: '服务台 / 访问入口',
    },
    en: {
        brandCaption: 'IT SERVICE OPERATIONS',
        brandOverline: 'INTERNAL SERVICE DESK',
        brandName: 'Service Desk',
        brandDescription: 'A focused workspace for service requests, progress and support resources.',
        systemStatus: 'Service desk operational',
        brandFooter: 'SERVICE REQUESTS / SUPPORT FLOW',
        accessLabel: 'SECURE ACCESS',
        languageLabel: 'Interface language',
        loginEyebrow: 'ACCOUNT ACCESS',
        loginTitle: 'Welcome back',
        loginSubtitle: 'Sign in to continue with your service requests.',
        usernameLabel: 'Account',
        usernamePlaceholder: 'Enter your account',
        passwordLabel: 'Password',
        passwordPlaceholder: 'Enter your password',
        usernameRequired: 'Enter your account',
        passwordRequired: 'Enter your password',
        loginAction: 'Sign in',
        loggingIn: 'Signing in...',
        loginNote: 'Your sign-in request will be handled by the service API.',
        accessHelp: 'Contact the system administrator if you need access.',
        tokenMissing: 'No valid token was returned. Please contact the administrator.',
        footerLabel: 'SERVICE DESK / ACCESS PORTAL',
    },
}

const t = computed(() => messages[language.value])
const loginRules = computed(() => ({
    username: [
        { required: true, message: t.value.usernameRequired, trigger: 'blur' },
    ],
    password: [
        { required: true, message: t.value.passwordRequired, trigger: 'blur' },
    ],
}))

// 原型阶段改为由用户主动提交登录请求，避免页面加载时自动发送测试账号。
// VITE_ 开头的变量会被打包到前端，本页面不读取它们，也不保存用户密码。
async function submitLogin() {
    if (loading.value) return

    // 账号允许用户输入前后空格，但提交前统一清理，避免把无效空格发送给后端。
    loginForm.username = loginForm.username.trim()
    const valid = await loginFormRef.value?.validate().catch(() => false)
    if (!valid) return

    loading.value = true

    try {
        // 登录接口请求：request 封装会统一处理 /api 前缀、响应状态和错误提示。
        const result = await login({
            username: loginForm.username,
            password: loginForm.password,
        })
        const token = extractToken(result)

        // 登录成功必须包含 Token；没有 Token 时不能误判为已登录并跳转首页。
        if (!token) {
            ElMessage.error(t.value.tokenMissing)
            console.warn('登录接口返回成功，但响应中没有找到 Token 字段')
            return
        }

        // 只保存接口返回的登录状态，不保存账号密码。
        saveLoginState({
            token,
            user: result?.user || result?.userInfo,
        })

        // 使用 replace 避免用户通过浏览器返回键回到已经提交过的登录页。
        await router.replace('/')
    } catch (error) {
        // request 已经负责显示统一错误提示；只记录状态码，避免把请求配置中的密码写入控制台。
        console.warn('登录接口请求失败', {
            status: error.response?.status,
            code: error.code,
        })
    } finally {
        loading.value = false
    }
}

// 当前 request 响应拦截器会把 data.data 返回给页面，因此优先读取第一层 Token 字段。
function extractToken(payload) {
    if (typeof payload === 'string') {
        return payload
    }

    return payload?.token || payload?.accessToken
}
</script>

<template>
    <main class="login-page" :lang="language === 'zh' ? 'zh-CN' : 'en'">
        <section class="brand-panel" aria-labelledby="brand-title">
            <div class="brand-panel__topline">
                <span class="brand-caption">{{ t.brandCaption }}</span>
                <span class="brand-status">
                    <span class="status-dot" aria-hidden="true"></span>
                    {{ t.systemStatus }}
                </span>
            </div>

            <div class="brand-panel__content">
                <div class="brand-mark" aria-hidden="true">
                    <span class="brand-mark__orbit brand-mark__orbit--outer"></span>
                    <span class="brand-mark__orbit brand-mark__orbit--inner"></span>
                    <span class="brand-mark__core"></span>
                </div>
                <span class="brand-overline">{{ t.brandOverline }}</span>
                <h1 id="brand-title">{{ t.brandName }}</h1>
                <p>{{ t.brandDescription }}</p>
            </div>

            <div class="brand-panel__footer">
                <span class="footer-rule" aria-hidden="true"></span>
                <span>{{ t.brandFooter }}</span>
            </div>
        </section>

        <section class="form-panel" aria-labelledby="login-title">
            <div class="form-panel__topline">
                <span class="access-label">{{ t.accessLabel }}</span>
                <el-segmented
                    v-model="language"
                    :options="languageOptions"
                    size="small"
                    class="locale-switch"
                    :aria-label="t.languageLabel"
                />
            </div>

            <div class="login-card">
                <div class="login-heading">
                    <span class="login-eyebrow">{{ t.loginEyebrow }}</span>
                    <h2 id="login-title">{{ t.loginTitle }}</h2>
                    <p>{{ t.loginSubtitle }}</p>
                </div>

                <el-form
                    ref="loginFormRef"
                    :model="loginForm"
                    :rules="loginRules"
                    label-position="top"
                    class="login-form"
                    @submit.prevent="submitLogin"
                >
                    <el-form-item prop="username" :label="t.usernameLabel">
                        <el-input
                            v-model="loginForm.username"
                            :placeholder="t.usernamePlaceholder"
                            autocomplete="username"
                            size="large"
                            clearable
                        >
                            <template #prefix>
                                <el-icon><UserFilled /></el-icon>
                            </template>
                        </el-input>
                    </el-form-item>

                    <el-form-item prop="password" :label="t.passwordLabel">
                        <el-input
                            v-model="loginForm.password"
                            type="password"
                            :placeholder="t.passwordPlaceholder"
                            autocomplete="current-password"
                            size="large"
                            show-password
                        >
                            <template #prefix>
                                <el-icon><Lock /></el-icon>
                            </template>
                        </el-input>
                    </el-form-item>

                    <el-button
                        type="primary"
                        native-type="submit"
                        class="login-button"
                        :loading="loading"
                    >
                        <span>{{ loading ? t.loggingIn : t.loginAction }}</span>
                        <el-icon v-if="!loading"><ArrowRight /></el-icon>
                    </el-button>
                </el-form>

                <div class="login-note">
                    <el-icon aria-hidden="true"><Lock /></el-icon>
                    <span>{{ t.loginNote }}</span>
                </div>
                <p class="access-help">{{ t.accessHelp }}</p>
            </div>

            <footer class="form-panel__footer">{{ t.footerLabel }}</footer>
        </section>
    </main>
</template>

<style scoped>
:global(html),
:global(body),
:global(#app) {
    min-width: 320px;
    min-height: 100%;
    margin: 0;
}

:global(body) {
    background: #f1f0eb;
}

.login-page {
    --canvas: #f1f0eb;
    --paper: #fbfaf7;
    --ink: #20272d;
    --muted: #858983;
    --line: #e2e0d8;
    --sidebar: #17222d;
    --sidebar-muted: #a3adb2;
    --amber: #b28a50;
    display: grid;
    grid-template-columns: minmax(340px, 0.88fr) minmax(430px, 1.12fr);
    min-height: 100vh;
    color: var(--ink);
    background: var(--canvas);
    font-family: Inter, "Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif;
    -webkit-font-smoothing: antialiased;
}

.brand-panel {
    position: relative;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    min-height: 100vh;
    padding: 42px clamp(34px, 6vw, 86px) 34px;
    overflow: hidden;
    color: #f4f2ec;
    background: var(--sidebar);
}

.brand-panel::after {
    position: absolute;
    right: -130px;
    bottom: -130px;
    width: 340px;
    height: 340px;
    border: 1px solid rgba(208, 174, 119, 0.16);
    border-radius: 50%;
    content: "";
}

.brand-panel__topline,
.form-panel__topline,
.brand-status,
.brand-panel__footer,
.login-note {
    display: flex;
    align-items: center;
}

.brand-panel__topline {
    justify-content: space-between;
    gap: 18px;
}

.brand-caption,
.brand-overline,
.access-label,
.login-eyebrow {
    color: var(--amber);
    font-size: 11px;
    font-weight: 650;
    letter-spacing: 0.16em;
    line-height: 1.4;
    text-transform: uppercase;
}

.brand-status {
    gap: 8px;
    color: #a3adae;
    font-size: 12px;
    white-space: nowrap;
}

.status-dot {
    display: inline-block;
    width: 7px;
    height: 7px;
    background: #879b7b;
    border-radius: 50%;
    box-shadow: 0 0 0 3px rgba(135, 155, 123, 0.12);
}

.brand-panel__content {
    position: relative;
    z-index: 1;
    max-width: 470px;
    margin: auto 0;
    padding: 72px 0 90px;
}

.brand-mark {
    position: relative;
    width: 86px;
    height: 86px;
    margin-bottom: 46px;
}

.brand-mark__orbit,
.brand-mark__core {
    position: absolute;
    display: block;
    border-radius: 50%;
}

.brand-mark__orbit {
    inset: 8px;
    border: 1px solid rgba(208, 174, 119, 0.6);
    transform: rotate(-28deg) scaleX(0.48);
}

.brand-mark__orbit--inner {
    inset: 18px;
    border-color: rgba(242, 232, 211, 0.64);
    transform: rotate(53deg) scaleX(0.58);
}

.brand-mark__core {
    top: 37px;
    left: 37px;
    width: 12px;
    height: 12px;
    background: #d0ae77;
    box-shadow: 0 0 0 7px rgba(208, 174, 119, 0.1), 0 0 24px rgba(208, 174, 119, 0.3);
}

.brand-overline {
    display: block;
    margin-bottom: 16px;
    color: #8e9a9e;
    font-size: 11px;
}

.brand-panel h1 {
    margin: 0;
    color: #f5f3ed;
    font-size: clamp(32px, 4vw, 52px);
    font-weight: 560;
    letter-spacing: 0.03em;
    line-height: 1.18;
}

.brand-panel__content p {
    max-width: 360px;
    margin: 22px 0 0;
    color: #a9b1b2;
    font-size: 15px;
    line-height: 1.9;
}

.brand-panel__footer {
    position: relative;
    z-index: 1;
    gap: 10px;
    color: #78858d;
    font-size: 10px;
    letter-spacing: 0.12em;
}

.footer-rule {
    width: 26px;
    height: 1px;
    background: #b28a50;
}

.form-panel {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    min-height: 100vh;
    padding: 38px clamp(28px, 7vw, 120px) 28px;
    background: var(--canvas);
}

.form-panel__topline {
    justify-content: space-between;
    gap: 18px;
}

.access-label {
    color: #9a927f;
    font-size: 10px;
}

.locale-switch {
    --el-segmented-bg-color: #e9e7e0;
    --el-segmented-item-selected-bg-color: #fbfaf7;
    --el-segmented-item-selected-color: #283139;
    --el-segmented-item-hover-bg-color: rgba(178, 138, 80, 0.1);
    --el-segmented-item-hover-color: #283139;
    border: 1px solid #e0ddd4;
    border-radius: 4px;
}

.login-card {
    width: min(100%, 470px);
    margin: auto;
    padding: 48px 0 42px;
}

.login-heading {
    margin-bottom: 34px;
}

.login-eyebrow {
    color: #a28b67;
    font-size: 11px;
}

.login-heading h2 {
    margin: 12px 0 0;
    color: #20282d;
    font-size: clamp(30px, 4vw, 42px);
    font-weight: 590;
    letter-spacing: 0.01em;
    line-height: 1.2;
}

.login-heading p {
    margin: 12px 0 0;
    color: #676d67;
    font-size: 15px;
    line-height: 1.7;
}

.login-form :deep(.el-form-item) {
    margin-bottom: 23px;
}

.login-form :deep(.el-form-item__label) {
    padding-bottom: 8px;
    color: #424a4d;
    font-size: 14px;
    font-weight: 600;
}

.login-form :deep(.el-input__wrapper) {
    min-height: 48px;
    box-sizing: border-box;
    padding: 1px 15px;
    background: rgba(251, 250, 247, 0.72);
    border: 1px solid #dcd9d0;
    border-radius: 3px;
    box-shadow: none;
    transition: border-color 160ms ease, box-shadow 160ms ease, background-color 160ms ease;
}

.login-form :deep(.el-input__wrapper:hover) {
    border-color: #c3b38f;
}

.login-form :deep(.el-input__wrapper.is-focus) {
    background: #fbfaf7;
    border-color: #b28a50;
    box-shadow: 0 0 0 3px rgba(178, 138, 80, 0.12);
}

.login-form :deep(.el-input__inner) {
    color: #283139;
    font-size: 15px;
}

.login-form :deep(.el-input__inner::placeholder) {
    color: #a3a49e;
}

.login-form :deep(.el-input__prefix-inner),
.login-form :deep(.el-input__suffix-inner) {
    color: #9a927f;
}

.login-form :deep(.el-form-item__error) {
    padding-top: 6px;
    color: #a87551;
    font-size: 12px;
}

.login-button {
    width: 100%;
    min-height: 50px;
    margin-top: 5px;
    padding: 0 18px;
    --el-button-bg-color: #b28a50;
    --el-button-border-color: #a77e43;
    --el-button-hover-bg-color: #9c753d;
    --el-button-hover-border-color: #926b37;
    --el-button-active-bg-color: #896532;
    --el-button-active-border-color: #805d2e;
    --el-button-text-color: #fffdf8;
    border-radius: 3px;
    font-size: 15px;
    font-weight: 650;
}

.login-button .el-icon {
    margin-left: 8px;
}

.login-note {
    gap: 8px;
    margin-top: 29px;
    color: #676d67;
    font-size: 12px;
    line-height: 1.6;
}

.login-note .el-icon {
    flex: 0 0 auto;
    color: #a28b67;
}

.access-help {
    margin: 10px 0 0;
    color: #676d67;
    font-size: 12px;
    line-height: 1.6;
}

.form-panel__footer {
    color: #676d67;
    font-size: 10px;
    letter-spacing: 0.12em;
    text-align: right;
}

@media (max-width: 900px) {
    .login-page {
        grid-template-columns: minmax(285px, 0.82fr) minmax(390px, 1.18fr);
    }

    .brand-panel {
        padding-right: 36px;
        padding-left: 36px;
    }

    .form-panel {
        padding-right: 42px;
        padding-left: 42px;
    }
}

@media (max-width: 720px) {
    .login-page {
        display: block;
    }

    .brand-panel {
        min-height: auto;
        padding: 26px 24px 34px;
    }

    .brand-panel__content {
        margin: 0;
        padding: 56px 0 48px;
    }

    .brand-mark {
        width: 68px;
        height: 68px;
        margin-bottom: 30px;
    }

    .brand-mark__core {
        top: 28px;
        left: 28px;
        width: 10px;
        height: 10px;
    }

    .brand-panel h1 {
        font-size: 34px;
    }

    .brand-panel__content p {
        margin-top: 15px;
        font-size: 14px;
    }

    .form-panel {
        min-height: auto;
        padding: 23px 24px 22px;
    }

    .login-card {
        padding: 56px 0 44px;
    }

    .form-panel__footer {
        text-align: left;
    }
}

@media (max-width: 420px) {
    .brand-panel__topline,
    .form-panel__topline {
        align-items: flex-start;
        flex-direction: column;
        gap: 12px;
    }

    .brand-status {
        font-size: 11px;
    }

    .form-panel__topline {
        align-items: center;
        flex-direction: row;
    }

    .login-card {
        padding-top: 44px;
    }
}
</style>
