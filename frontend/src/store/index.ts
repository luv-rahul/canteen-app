import { configureStore } from '@reduxjs/toolkit';
import snacksReducer from './slices/snacksSlice';
import studentsReducer from './slices/studentsSlice';
import ordersReducer from './slices/ordersSlice';
import modalReducer from './slices/modalSlice';

export const store = configureStore({
  reducer: {
    snacks: snacksReducer,
    students: studentsReducer,
    orders: ordersReducer,
    modal: modalReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
