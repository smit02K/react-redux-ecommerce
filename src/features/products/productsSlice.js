import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../../api/client';

export const PAGE_SIZE = 12;

// Step 4: fetch a page of products. When a category is selected we hit the
// category endpoint; otherwise the general products endpoint. Both support
// limit/skip pagination and return { products, total, skip, limit }.
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ page = 1, category = 'all' }, { rejectWithValue }) => {
    try {
      const skip = (page - 1) * PAGE_SIZE;
      const select = 'title,price,thumbnail,category,rating,stock,brand';
      const base =
        category && category !== 'all'
          ? `/products/category/${category}`
          : '/products';
      const { data } = await apiClient.get(base, {
        params: { limit: PAGE_SIZE, skip, select },
      });
      return data; // { products, total, skip, limit }
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Categories come back as objects: { slug, name, url }.
export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.get('/products/categories');
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    total: 0,
    page: 1,
    category: 'all',
    categories: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    setPage(state, action) {
      state.page = action.payload;
    },
    setCategory(state, action) {
      state.category = action.payload;
      state.page = 1; // reset to first page when filter changes
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.products;
        state.total = action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to load products';
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      });
  },
});

export const { setPage, setCategory } = productsSlice.actions;

// Selectors
export const selectProducts = (state) => state.products;
export const selectPageCount = (state) =>
  Math.max(1, Math.ceil(state.products.total / PAGE_SIZE));

export default productsSlice.reducer;
