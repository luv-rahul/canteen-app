export interface Snack {
  _id: string;
  name: string;
  price: number;
  ordersCount: number;
  emoji: string;
  category: string;
  available: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Student {
  _id: string;
  name: string;
  referralCode: string;
  totalSpent: number;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  _id: string;
  studentId: string;
  snackId: string;
  snackName: string;
  snackEmoji: string;
  quantity: number;
  pricePerUnit: number;
  payableAmount: number;
  createdAt: string;
  updatedAt: string;
}

export interface StudentDetail {
  student: Student;
  orders: Order[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface CreateStudentInput {
  name: string;
}

export interface CreateOrderInput {
  studentId: string;
  snackId: string;
  quantity: number;
}
