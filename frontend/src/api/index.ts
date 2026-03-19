import axios from 'axios';
import type { ApiResponse, Snack, Student, StudentDetail, Order, CreateStudentInput, CreateOrderInput } from '../types';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export const fetchSnacks = async (): Promise<Snack[]> => {
  const { data } = await api.get<ApiResponse<Snack[]>>('/snacks');
  return data.data;
};

export const fetchStudents = async (): Promise<Student[]> => {
  const { data } = await api.get<ApiResponse<Student[]>>('/students');
  return data.data;
};

export const fetchStudentById = async (id: string): Promise<StudentDetail> => {
  const { data } = await api.get<ApiResponse<StudentDetail>>(`/students/${id}`);
  return data.data;
};

export const createStudent = async (input: CreateStudentInput): Promise<Student> => {
  const { data } = await api.post<ApiResponse<Student>>('/students', input);
  return data.data;
};

export const createOrder = async (input: CreateOrderInput): Promise<Order> => {
  const { data } = await api.post<ApiResponse<Order>>('/orders', input);
  return data.data;
};

export default api;