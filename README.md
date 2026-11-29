# IT 运维智能工单系统前端

这是一个基于 Vue 3 的 IT 运维智能工单系统前端原型，当前重点是研究中枢仪表盘、工单总览和基础登录请求链路。

界面采用深色侧栏、暖灰白内容区和克制的暖金强调色，默认使用中文，同时支持在页面顶部切换为英文。

## 当前功能

- 工单服务台主界面：待处理数量、处理中数量、今日已解决数量。
- 近期工单列表：展示工单编号、问题描述、提交人、更新时间、优先级和处理状态。
- 工单提交入口：提供基础表单校验和演示提示，当前不会创建真实工单。
- 中英文切换：切换后界面文本同步切换。
- Axios 请求封装：统一处理 API 前缀、请求超时、Token 请求头和错误提示。
- 登录请求原型：页面加载时可使用环境变量发起测试登录请求，并保存返回的 Token。

## 技术栈

- Vue 3
- Vue Router 4
- Element Plus
- Axios
- Vite

## 本地运行

在项目目录执行：

```bash
npm install
npm run dev
```

开发服务器启动后，按终端提示访问对应地址。生产构建和本地预览命令如下：

```bash
npm run build
npm run preview
```

## 登录请求原型配置

登录原型会读取 Vite 环境变量：

```env
VITE_DEMO_USERNAME=你的测试用户名
VITE_DEMO_PASSWORD=你的测试密码
```

可以将上述内容放入本地 `.env.local` 文件。未配置这两个变量时，登录页面会跳过测试请求。

注意：所有以 `VITE_` 开头的变量都会进入前端构建产物，因此只能放测试账号，不能放生产环境密码、Token、API 密钥或其他敏感信息。`.env` 和 `.env.*` 已加入 Git 忽略规则；仅建议在需要时提交不含真实值的示例文件。

## 后端接口约定

开发环境下，前端会把 `/api` 请求代理到：

```text
http://localhost:8080
```

登录接口调用路径为：

```text
POST /api/user/login
```

登录请求体原型：

```json
{
  "username": "demo",
  "password": "demo-password"
}
```

当前前端按以下成功响应结构处理：

```json
{
  "code": 200,
  "data": {
    "token": "example-token"
  },
  "message": "登录成功"
}
```

请求封装会在后续请求中自动添加：

```text
Authorization: Bearer <token>
```

如果后端实际返回字段或接口路径不同，请同步调整 `src/api/user.js`、`src/utils/request.js` 或 `src/view/Login.vue` 中的对应约定。

## 目录说明

```text
src/
├─ api/user.js                 # 用户相关接口
├─ layout/MainLayout.vue       # 工单服务台主布局与演示数据
├─ router/index.js             # 路由配置
├─ utils/request.js            # Axios 实例、拦截器和登录状态工具
└─ view/Login.vue              # 基础登录请求原型
```

## 隐私与提交说明

- 不要提交 `.env`、`.env.local` 或任何包含真实账号、密码、Token、密钥的文件。
- `node_modules` 和 `dist` 仅用于本地依赖和构建产物，已被 Git 忽略。
- 提交代码前请检查 `git status` 和 `git diff --cached`，确认暂存区没有本地配置或敏感信息。
