// axios 公共配置
// 基地址
axios.defaults.baseURL = 'http://geek.itheima.net'
/**
 * 目标2：设置个人信息
 * 2.1 在 utils/request.js 设置请求拦截器，统一携带 token
 * 2.2 请求个人信息并设置到页面
 */
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  token && (config.headers.Authorization = `Bearer ${token}`)
  return config;
},
  error => {
    return Promise.reject(error)
  })
axios.interceptors.response.use(response => {
  const result = response.data
  return result
}, error => {
  console.dir(error)
  if (error.response.status === 401) {
    alert('验证失败，返回登陆')
    localStorage.clear()
    location.href = '../login/index.html'
  }
  return Promise.reject(error)
})