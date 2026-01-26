import type { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse, AxiosError } from "axios"

const authTokenKey = "authToken"

export function setupInterceptors(instance: AxiosInstance) {
  instance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem(authTokenKey)
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  instance.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError) => {
      if (error.response?.status === 401) {
        localStorage.removeItem(authTokenKey)
      }
      return Promise.reject(error)
    }
  )
}

export function persistToken(token?: string) {
  if (token) {
    localStorage.setItem(authTokenKey, token)
  } else {
    localStorage.removeItem(authTokenKey)
  }
}
