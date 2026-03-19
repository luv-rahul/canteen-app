import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { createOrder as apiCreateOrder } from '../../api';
import type { Order, CreateOrderInput } from '../../types';

const STORAGE_KEY = 'canteen_recent_orders';

function loadFromStorage(): Order[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveToStorage(orders: Order[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders.slice(0, 50)));
  } catch {}
}

interface OrdersState {
  recentOrders: Order[];
  placing: boolean;
  error: string | null;
}

const initialState: OrdersState = {
  recentOrders: loadFromStorage(),
  placing: false,
  error: null,
};

export const placeOrder = createAsyncThunk(
  'orders/place',
  async (input: CreateOrderInput, { rejectWithValue }) => {
    try {
      return await apiCreateOrder(input);
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || 'Failed to place order');
    }
  }
);

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearOrderError(state) {
      state.error = null;
    },
    addLocalOrder(state, action: PayloadAction<Order>) {
      state.recentOrders.unshift(action.payload);
      saveToStorage(state.recentOrders);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => {
        state.placing = true;
        state.error = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.placing = false;
        state.recentOrders.unshift(action.payload);
        saveToStorage(state.recentOrders);
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.placing = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearOrderError, addLocalOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
