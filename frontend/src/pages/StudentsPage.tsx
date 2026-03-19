import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { loadStudents } from '../store/slices/studentsSlice';
import { openCreateStudentModal } from '../store/slices/modalSlice';
import StudentListItem from '../components/ui/StudentListItem';
import Spinner from '../components/ui/Spinner';
import ErrorState from '../components/ui/ErrorState';

export default function StudentsPage() {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector(s => s.students);
  const [search, setSearch] = useState('');

  useEffect(() => { dispatch(loadStudents()); }, [dispatch]);

  const filtered = items.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.referralCode.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Spinner message="Fetching students…" />;
  if (error) return <ErrorState message={error} onRetry={() => dispatch(loadStudents())} />;

  const totalSpend = items.reduce((sum, s) => sum + s.totalSpent, 0);

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="label">Directory</p>
          <h1 className="page-title">Students</h1>
          <p className="text-dark-300 text-sm mt-1">{items.length} enrolled</p>
        </div>
        <button className="btn-primary flex items-center gap-2 self-start" onClick={() => dispatch(openCreateStudentModal())}>
          <span className="text-base">＋</span>
          Add Student
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="card">
          <p className="label">Total Students</p>
          <p className="font-display font-bold text-dark-50 text-3xl">{items.length}</p>
        </div>
        <div className="card">
          <p className="label">Combined Spend</p>
          <p className="font-mono font-bold text-orange-400 text-3xl">₹{totalSpend}</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-300 text-sm">🔍</span>
        <input
          className="input-field pl-9"
          placeholder="Search by name or referral code…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-dark-300">
          <p className="text-4xl mb-3">👤</p>
          <p className="font-display text-dark-200">No students found</p>
          <p className="text-sm mt-1">
            {items.length === 0 ? (
              <button className="text-orange-400 hover:underline" onClick={() => dispatch(openCreateStudentModal())}>
                Add the first student
              </button>
            ) : 'Try a different search'}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((student, i) => (
            <div key={student._id} style={{ animationDelay: `${i * 40}ms` }}>
              <StudentListItem student={student} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
