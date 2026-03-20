# 🏫 School Canteen App — Edzy Frontend Screening Task

A full-stack MERN + TypeScript canteen ordering system for schools. Students can view snacks, place orders, and track their spending.

---
![alt text](image.png)
![alt text](image-1.png)

## 🛠️ Tech Stack

### Backend
| Library | Purpose |
|---|---|
| Express.js | REST API server |
| MongoDB + Mongoose | Database & ODM |
| TypeScript | Type safety |
| ts-node-dev | Dev hot-reload |

### Frontend
| Library | Purpose |
|---|---|
| React 18 + TypeScript | UI framework |
| Redux Toolkit | Global state management |
| React Router v6 | Client-side routing |
| TailwindCSS | Utility-first styling |
| React Hook Form | Form handling & validation |
| TanStack Query (React Query) | Server state / data fetching |
| Axios | HTTP client |
| React Hot Toast | Notifications |

---

## 📁 Project Structure

```
canteen-app/
├── backend/
│   ├── src/
│   │   ├── models/        # Mongoose models (Snack, Student, Order)
│   │   ├── routes/        # Express routes (snacks, students, orders)
│   │   ├── index.ts       # Entry point
│   │   └── seed.ts        # DB seed script
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/
    ├── src/
    │   ├── api/           # Axios API calls
    │   ├── components/
    │   │   ├── layout/    # Layout, Sidebar
    │   │   └── ui/        # SnackCard, StudentListItem, OrderModal, etc.
    │   ├── hooks/         # Typed Redux hooks
    │   ├── pages/         # SnacksPage, StudentsPage, StudentDetailPage
    │   ├── store/
    │   │   └── slices/    # snacksSlice, studentsSlice, ordersSlice, modalSlice
    │   ├── types/         # TypeScript interfaces
    │   ├── App.tsx
    │   └── main.tsx
    ├── tailwind.config.js
    ├── vite.config.ts
    └── package.json
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB running locally (or MongoDB Atlas URI)

---

### 1. Clone & Install

```bash
# Backend
cd canteen-app/backend
npm install

# Frontend
cd ../frontend
npm install
```

---

### 2. Configure Environment

```bash
# In backend/
cp .env.example .env
# Edit .env and set your MONGODB_URI if different
```

`.env` contents:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/canteen_db
NODE_ENV=development
```

---

### 3. Seed the Database

```bash
cd backend
npm run seed
```

This creates 10 snacks and 5 sample students.

---

### 4. Start the Backend

```bash
cd backend
npm run dev
# Server runs at http://localhost:5000
```

---

### 5. Start the Frontend

```bash
cd frontend
npm run dev
# App runs at http://localhost:5173
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/snacks` | List all available snacks |
| GET | `/snacks/:id` | Get a single snack |
| POST | `/snacks` | Create a snack |
| GET | `/students` | List all students |
| GET | `/students/:id` | Student + their orders |
| POST | `/students` | Create a student (auto-generates referral code) |
| GET | `/orders` | List all orders |
| POST | `/orders` | Place an order |

---

## 🎯 Features Implemented

- ✅ **Snacks Page** — grid view with category filter & search, order modal
- ✅ **Students Page** — list view with search, combined stats, add student
- ✅ **Student Detail Page** — profile, order history, quick order panel
- ✅ **Order Modal** — student selector, quantity picker (1–5), live total
- ✅ **Create Student Modal** — form with validation, referral code preview
- ✅ **Redux Toolkit** — snacks, students, orders, modal state slices
- ✅ **React Hook Form** — validation on all forms
- ✅ **TanStack Query** — used for student detail data fetching
- ✅ **LocalStorage persistence** — recent orders saved across sessions
- ✅ **Loading & error states** — throughout all data-fetching flows
- ✅ **Responsive layout** — sidebar + main content, mobile-friendly grid
- ✅ **Toast notifications** — success/error feedback

---

## 🗃️ Mock Data Approach

The backend uses a MongoDB seed script (`npm run seed`) to pre-populate:
- 10 snacks (Samosa, Burger, Chai, etc.) with emojis, categories, prices
- 5 students with pre-set referral codes and spend history

If MongoDB is unavailable, the Vite dev proxy can be pointed to a JSON Server instance with the same endpoint structure.
