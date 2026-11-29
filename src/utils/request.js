import axios from 'axios'
import { ElMessage } from 'element-plus'

// 登录状态在浏览器本地存储中的键名；读取、保存和清除必须使用同一组常量。
const TOKEN_KEY = 'ticket_token'
const USER_KEY = 'ticket_user'

// 创建 axios 实例：所有接口统一从 /api 开始，开发环境由 Vite 代理到后端服务。
const request = axios.create({
  baseURL: '/api',
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json;charset=UTF-8',
  },
})

// 读取当前登录 Token，供请求拦截器添加 Authorization 请求头。
export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

// 保存登录状态；登录原型阶段只要求保存 Token，用户信息有返回时再一并保存。
export function saveLoginState({ token, user } = {}) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
  }

  if (user !== undefined) {
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  }
}

// 清除本地登录状态；Token 过期或退出登录时调用。
export function clearLoginState() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

// 添加请求拦截器
request.interceptors.request.use(
  (config) => {
    // 在发送请求之前做些什么：读取本地 Token 并添加认证参数。
    const token = getToken()

    // 认证参数：Bearer 后必须保留一个空格，再拼接实际 Token。
    if (token) {
      config.headers = config.headers ?? {}
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => {
    // 对请求错误做些什么：把错误继续交给调用方处理。
    return Promise.reject(error)
  },
)

// 添加响应拦截器
request.interceptors.response.use(
  (response) => {
    // 获取响应体；当前原型约定后端返回 { code, data, message }。
    const data = response.data

    // 判断响应体状态码：业务码为 200 时只把 data 交给接口调用方。
    if (data?.code === 200) {
      return data.data
    }

    // 处理错误信息：HTTP 请求成功不代表业务请求成功，因此必须显式 reject。
    const message = data?.message || '请求失败'
    ElMessage.error(message)

    const businessError = new Error(message)
    businessError.code = data?.code
    businessError.response = response
    return Promise.reject(businessError)
  },
  (error) => {
    // 获取 HTTP 状态码和失败信息；网络错误可能没有 response，所以使用可选链。
    const status = error.response?.status
    const message = error.response?.data?.message || error.message || '网络异常，请稍后再试'
    const requestUrl = error.config?.url || ''
    const isLoginRequest = requestUrl.includes('/user/login')

    // 根据状态码处理不同的错误信息：登录接口本身失败时不重复跳转登录页。
    if (status === 401 && !isLoginRequest) {
      // Token 过期或未登录，清除本地登录状态并提示用户重新登录。
      clearLoginState()
      ElMessage.error('登录已过期，请重新登录')

      import('../router').then(({ default: router }) => {
        if (router.currentRoute.value.path !== '/login') {
          router.push('/login')
        }
      })
    } else {
      // 其他 HTTP 状态码只显示一次错误提示。
      ElMessage.error(message)
    }

    // 让调用方可以通过 try/catch 感知请求失败。
    return Promise.reject(error)
  },
)

// axios 实例对外暴露，接口文件通过它发起请求。
export default request
