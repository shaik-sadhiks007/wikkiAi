import axios from "axios"
import { setupInterceptors } from "./Interceptor"

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"

const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
})

setupInterceptors(api)

export default api
