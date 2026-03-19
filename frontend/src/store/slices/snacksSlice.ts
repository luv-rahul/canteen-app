import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { fetchSnacks } from '../../api';
import type { Snack } from '../../types';

interface SnacksState {
  items: Snack[];
  loading: boolean;
  error: string | null;
  selectedSnack: Snack | null;
}

const initialState: SnacksState = {
  items: [],
  loading: false,
  error: null,
  selectedSnack: null,
};

export const loadSnacks = createAsyncThunk('snacks/loadAll', async (_, { rejectWithValue }) => {
  try {
    return await fetchSnacks();
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load snacks');
  }
});

const snacksSlice = createSlice({
  name: 'snacks',
  initialState,
  reducers: {
    setSelectedSnack(state, action: PayloadAction<Snack | null>) {
      state.selectedSnack = action.payload;
    },
    incrementOrdersCount(state, action: PayloadAction<{ snackId: string; qty: number }>) {
      const snack = state.items.find(s => s._id === action.payload.snackId);
      if (snack) snack.ordersCount += action.payload.qty;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadSnacks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadSnacks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(loadSnacks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedSnack, incrementOrdersCount } = snacksSlice.actions;
export default snacksSlice.reducer;
