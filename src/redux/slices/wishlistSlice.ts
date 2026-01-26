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

interface WishlistItem {
  course: Course
  addedAt: string
}

interface Wishlist {
  _id: string
  user: string
  courses: WishlistItem[]
}

interface WishlistState {
  wishlist: Wishlist | null
  status: "idle" | "loading" | "succeeded" | "failed"
  error: string | null
}

const initialState: WishlistState = {
  wishlist: null,
  status: "idle",
  error: null,
}

export const fetchWishlist = createAsyncThunk("wishlist/fetchWishlist", async (_, thunkAPI) => {
  try {
    const { data } = await api.get("/wishlist")
    return data.wishlist
  } catch (error: any) {
    const message = error.response?.data?.message || "Unable to fetch wishlist"
    return thunkAPI.rejectWithValue(message)
  }
})

export const addToWishlist = createAsyncThunk(
  "wishlist/addToWishlist",
  async (courseId: string, thunkAPI) => {
    try {
      const { data } = await api.post("/wishlist", { courseId })
      return data.wishlist
    } catch (error: any) {
      const message = error.response?.data?.message || "Unable to add to wishlist"
      return thunkAPI.rejectWithValue(message)
    }
  }
)

export const removeFromWishlist = createAsyncThunk(
  "wishlist/removeFromWishlist",
  async (courseId: string, thunkAPI) => {
    try {
      const { data } = await api.delete(`/wishlist/${courseId}`)
      return data.wishlist
    } catch (error: any) {
      const message = error.response?.data?.message || "Unable to remove from wishlist"
      return thunkAPI.rejectWithValue(message)
    }
  }
)

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.wishlist = action.payload
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
      .addCase(addToWishlist.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.wishlist = action.payload
      })
      .addCase(addToWishlist.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
      .addCase(removeFromWishlist.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(removeFromWishlist.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.wishlist = action.payload
      })
      .addCase(removeFromWishlist.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload as string
      })
  },
})

export default wishlistSlice.reducer

