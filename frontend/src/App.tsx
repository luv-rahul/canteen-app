import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import SnacksPage from './pages/SnacksPage';
import StudentsPage from './pages/StudentsPage';
import StudentDetailPage from './pages/StudentDetailPage';
import OrderModal from './components/ui/OrderModal';
import CreateStudentModal from './components/ui/CreateStudentModal';

export default function App() {
  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/snacks" replace />} />
          <Route path="/snacks" element={<SnacksPage />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/students/:id" element={<StudentDetailPage />} />
        </Routes>
      </Layout>
      <OrderModal />
      <CreateStudentModal />
    </>
  );
}
