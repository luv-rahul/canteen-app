import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Snack } from '../../types';

interface ModalState {
  orderModal: {
    open: boolean;
    snack: Snack | null;
  };
  createStudentModal: {
    open: boolean;
  };
}

const initialState: ModalState = {
  orderModal: { open: false, snack: null },
  createStudentModal: { open: false },
};

const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openOrderModal(state, action: PayloadAction<Snack>) {
      state.orderModal.open = true;
      state.orderModal.snack = action.payload;
    },
    closeOrderModal(state) {
      state.orderModal.open = false;
      state.orderModal.snack = null;
    },
    openCreateStudentModal(state) {
      state.createStudentModal.open = true;
    },
    closeCreateStudentModal(state) {
      state.createStudentModal.open = false;
    },
  },
});

export const { openOrderModal, closeOrderModal, openCreateStudentModal, closeCreateStudentModal } = modalSlice.actions;
export default modalSlice.reducer;
