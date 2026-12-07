import axios from 'axios'

 let apiconfig= axios.create({
  baseURL: 'https://blog-sphere-api.vercel.app/api',
  timeout: 10000, // Optional timeout in milliseconds
  headers: { 'Content-Type': 'application/json' }
});

// interceptor
apiconfig.interceptors.request.use(
  (config) => {
    // local storage token get or set header
     const token = localStorage.getItem('token')

    if (token) {
      config.headers.Authorization = `${token}`
    }
    return config  
  },
  (error) => {
    return Promise.reject(error)
  }
)





export default apiconfig