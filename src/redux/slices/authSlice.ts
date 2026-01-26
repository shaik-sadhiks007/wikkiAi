import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit"
import api from "../../api/Api"
import { persistToken } from "../../api/Interceptor"
import {
  registerWithEmailPassword,
  loginWithEmailPassword,
  signInWithGoogle,
  sendVerificationEmail,
  getIdToken,
} from "../../firebase"

interface AuthUser {
  id: string
  name: string
  email: string
  firebaseUid?: string
}

interface AuthState {
  user: AuthUser | null
  token: string | null
  status: "idle" | "loading" | "succeeded" | "failed"
  error: string | null
  verificationLink?: string
  message?: string
}

const initialToken = localStorage.getItem("authToken")

const initialState: AuthState = {
  user: null,
  token: initialToken,
  status: "idle",
  error: null,
  verificationLink: undefined,
  message: undefined,
}

type RegisterPayload = { name: string; email: string; password: string }

export const registerUser = createAsyncThunk(
  "auth/register",
  async (payload: RegisterPayload, thunkAPI) => {
    try {
      // Register with Firebase
      const firebaseCredential = await registerWithEmailPassword(payload.email, payload.password)
      const firebaseUser = firebaseCredential.user
      
      // Send verification email
      await sendVerificationEmail(firebaseUser)
      
      // Get Firebase token
      const firebaseToken = await getIdToken(firebaseUser)
      
      // Register with backend
      const { data } = await api.post("/auth/register", {
        name: payload.name,
        email: payload.email,
        password: payload.password,
        firebaseToken,
      })
      return data
    } catch (error: any) {
      const message = error.code === "auth/email-already-in-use" 
        ? "Email already registered"
        : error.response?.data?.message || error.message || "Registration failed"
      return thunkAPI.rejectWithValue(message)
    }
  }
)

type LoginPayload = { email: string; password: string }

export const loginUser = createAsyncThunk(
  "auth/login",
  async (payload: LoginPayload, thunkAPI) => {
    try {
      // Login with Firebase
      const firebaseCredential = await loginWithEmailPassword(payload.email, payload.password)
      const firebaseUser = firebaseCredential.user
      
      // Get Firebase token
      const firebaseToken = await getIdToken(firebaseUser)
      
      // Login with backend
      const { data } = await api.post("/auth/login", {
        email: payload.email,
        password: payload.password,
        firebaseToken,
      })
      return data
    } catch (error: any) {
      let message = "Login failed"
      if (error.code === "auth/user-not-found") {
        message = "No account found with this email"
      } else if (error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
        message = "Invalid password"
      } else if (error.code === "auth/invalid-email") {
        message = "Invalid email address"
      } else {
        message = error.response?.data?.message || error.message || "Login failed"
      }
      return thunkAPI.rejectWithValue(message)
    }
  }
)

export const loginWithGoogle = createAsyncThunk(
  "auth/googleLogin",
  async (_, thunkAPI) => {
    try {
      // Sign in with Google via Firebase
      const firebaseCredential = await signInWithGoogle()
      const firebaseUser = firebaseCredential.user
      
      // Get Firebase token
      const firebaseToken = await getIdToken(firebaseUser)
      
      // Authenticate with backend
      const { data } = await api.post("/auth/google", {
        firebaseToken,
        name: firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "User",
        email: firebaseUser.email,
      })
      return data
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || "Google sign-in failed"
      return thunkAPI.rejectWithValue(message)
    }
  }
)

export const fetchProfile = createAsyncThunk("auth/profile", async (_, thunkAPI) => {
  try {
    const { data } = await api.get("/auth/profile")
    return data
  } catch (error: any) {
    const message = error.response?.data?.message || "Unable to load profile"
    return thunkAPI.rejectWithValue(message)
  }
})

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
      state.verificationLink = undefined
      persistToken(undefined)
      localStorage.removeItem("authToken")
    },
    setToken: (state, action: PayloadAction<string | null>) => {
      state.token = action.payload
      if (action.payload) {
        persistToken(action.payload)
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.status = "loading"
        state.error = null
        state.verificationLink = undefined
        state.message = undefined
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.user = action.payload.user
        state.token = action.payload.token
        state.verificationLink = action.payload.verificationLink
        state.message = action.payload.message
        if (action.payload.token) {
          persistToken(action.payload.token)
          localStorage.setItem("authToken", action.payload.token)
        }
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
      .addCase(loginUser.pending, (state) => {
        state.status = "loading"
        state.error = null
        state.message = undefined
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.user = action.payload.user
        state.token = action.payload.token
        state.message = action.payload.message
        persistToken(action.payload.token)
        localStorage.setItem("authToken", action.payload.token)
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
      .addCase(loginWithGoogle.pending, (state) => {
        state.status = "loading"
        state.error = null
        state.message = undefined
      })
      .addCase(loginWithGoogle.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.user = action.payload.user
        state.token = action.payload.token
        state.message = action.payload.message || "Login successful"
        persistToken(action.payload.token)
        localStorage.setItem("authToken", action.payload.token)
      })
      .addCase(loginWithGoogle.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
      .addCase(fetchProfile.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.user = action.payload.user
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
  },
})

export const { logout, setToken } = authSlice.actions
export default authSlice.reducer

