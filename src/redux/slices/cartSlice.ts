import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import api from "../../api/Api"

interface Course {
  _id: string
  title: string
  description: string
  price: number
  originalPrice?: number
  image?: string
  duration: string
  level: string
  category: string
}

interface CartItem {
  course: Course
  addedAt: string
}

interface Cart {
  _id: string
  user: string
  items: CartItem[]
}

interface CartState {
  cart: Cart | null
  status: "idle" | "loading" | "succeeded" | "failed"
  error: string | null
}

const initialState: CartState = {
  cart: null,
  status: "idle",
  error: null,
}

export const fetchCart = createAsyncThunk("cart/fetchCart", async (_, thunkAPI) => {
  try {
    const { data } = await api.get("/cart")
    return data.cart
  } catch (error: any) {
    const message = error.response?.data?.message || "Unable to fetch cart"
    return thunkAPI.rejectWithValue(message)
  }
})

export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async (courseId: string, thunkAPI) => {
    try {
      const { data } = await api.post("/cart", { courseId })
      return data.cart
    } catch (error: any) {
      const message = error.response?.data?.message || "Unable to add to cart"
      return thunkAPI.rejectWithValue(message)
    }
  }
)

export const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async (courseId: string, thunkAPI) => {
    try {
      const { data } = await api.delete(`/cart/${courseId}`)
      return data.cart
    } catch (error: any) {
      const message = error.response?.data?.message || "Unable to remove from cart"
      return thunkAPI.rejectWithValue(message)
    }
  }
)

export const clearCart = createAsyncThunk("cart/clearCart", async (_, thunkAPI) => {
  try {
    const { data } = await api.delete("/cart")
    return data.cart
  } catch (error: any) {
    const message = error.response?.data?.message || "Unable to clear cart"
    return thunkAPI.rejectWithValue(message)
  }
})

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.cart = action.payload
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
      .addCase(addToCart.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.cart = action.payload
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
      .addCase(removeFromCart.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.cart = action.payload
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
      .addCase(clearCart.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.cart = action.payload
      })
  },
})

export default cartSlice.reducer

