import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import productsReducer from '../features/products/productsSlice';
import cartReducer from '../features/cart/cartSlice';

// Redux Toolkit's configureStore wires up the Redux DevTools and includes
// redux-thunk middleware by default, which powers the async createAsyncThunk
// calls used for authentication and product fetching.
export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    cart: cartReducer,
  },
});

export default store;
