import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient, { TOKEN_KEY } from '../../api/client';

const USER_KEY = 'ecom_user';

// Rehydrate auth state from localStorage so the session survives refreshes.
const tokenFromStorage = localStorage.getItem(TOKEN_KEY) || null;
const userFromStorage = (() => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || null;
  } catch {
    return null;
  }
})();

// Step 3: authenticate against https://dummyjson.com/auth/login.
// The API returns { accessToken, refreshToken, ...userFields }.
export const login = createAsyncThunk(
  'auth/login',
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const { data } = await apiClient.post('/auth/login', {
        username,
        password,
        expiresInMins: 60,
      });
      return data;
    } catch (err) {
      return rejectWithValue(err.message || 'Invalid username or password');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: userFromStorage,
    token: tokenFromStorage,
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        const { accessToken, ...user } = action.payload;
        state.status = 'succeeded';
        state.token = accessToken;
        state.user = user;
        // Securely persist the JWT + user profile.
        localStorage.setItem(TOKEN_KEY, accessToken);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Login failed';
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;

// Selectors
export const selectAuth = (state) => state.auth;
export const selectIsAuthenticated = (state) => Boolean(state.auth.token);

export default authSlice.reducer;
