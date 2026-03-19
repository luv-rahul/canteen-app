import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { fetchStudents, createStudent as apiCreateStudent } from '../../api';
import type { Student, CreateStudentInput } from '../../types';

interface StudentsState {
  items: Student[];
  loading: boolean;
  error: string | null;
  creating: boolean;
}

const initialState: StudentsState = {
  items: [],
  loading: false,
  error: null,
  creating: false,
};

export const loadStudents = createAsyncThunk('students/loadAll', async (_, { rejectWithValue }) => {
  try {
    return await fetchStudents();
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || 'Failed to load students');
  }
});

export const addStudent = createAsyncThunk(
  'students/create',
  async (input: CreateStudentInput, { rejectWithValue }) => {
    try {
      return await apiCreateStudent(input);
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || 'Failed to create student');
    }
  }
);

const studentsSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    updateStudentSpend(state, action: PayloadAction<{ studentId: string; amount: number }>) {
      const student = state.items.find(s => s._id === action.payload.studentId);
      if (student) student.totalSpent += action.payload.amount;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(loadStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(addStudent.pending, (state) => {
        state.creating = true;
      })
      .addCase(addStudent.fulfilled, (state, action) => {
        state.creating = false;
        state.items.unshift(action.payload);
      })
      .addCase(addStudent.rejected, (state) => {
        state.creating = false;
      });
  },
});

export const { updateStudentSpend } = studentsSlice.actions;
export default studentsSlice.reducer;
