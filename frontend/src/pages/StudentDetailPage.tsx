import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { openOrderModal } from '../store/slices/modalSlice';
import { loadSnacks } from '../store/slices/snacksSlice';
import { fetchStudentById } from '../api';
import Spinner from '../components/ui/Spinner';
import ErrorState from '../components/ui/ErrorState';
import type { Order } from '../types';

function OrderRow({ order }: { order: Order }) {
  const date = new Date(order.createdAt).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
  return (
    <div className="flex items-center gap-4 py-3.5 border-b border-dark-600 last:border-0 animate-slide-up">
      <div className="w-10 h-10 bg-dark-700 rounded-xl flex items-center justify-center text-xl shrink-0">
        {order.snackEmoji || '🍔'}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-display font-semibold text-dark-50 text-sm truncate">{order.snackName}</p>
        <p className="text-dark-300 text-xs font-mono mt-0.5">Qty: {order.quantity} · ₹{order.pricePerUnit} each</p>
      </div>
      <div className="text-right shrink-0">
        <p className="font-mono font-bold text-orange-400 text-sm">₹{order.payableAmount}</p>
        <p className="text-dark-400 text-xs mt-0.5">{date}</p>
      </div>
    </div>
  );
}

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export default function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { items: snacks, loading: snacksLoading } = useAppSelector(s => s.snacks);
  const recentOrders = useAppSelector(s => s.orders.recentOrders);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['student', id],
    queryFn: () => fetchStudentById(id!),
    enabled: !!id,
  });

  useEffect(() => {
    if (snacks.length === 0) dispatch(loadSnacks());
  }, [dispatch, snacks.length]);

  if (isLoading) return <Spinner message="Loading student…" />;
  if (isError || !data) return <ErrorState message="Student not found" onRetry={refetch} />;

  const { student, orders } = data;

  // Merge API orders with any new local ones for this student
  const localNew = recentOrders.filter(
    o => o.studentId === student._id && !orders.find(eo => eo._id === o._id)
  );
  const allOrders = [...localNew, ...orders];

  return (
    <div className="animate-fade-in">
      {/* Back */}
      <button
        onClick={() => navigate('/students')}
        className="btn-ghost flex items-center gap-2 mb-6 -ml-2"
      >
        ← Back to Students
      </button>

      {/* Student Header */}
      <div className="card mb-6 flex flex-col sm:flex-row sm:items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-orange-500/15 border border-orange-500/25 flex items-center justify-center font-display font-bold text-xl text-orange-400 shrink-0">
          {getInitials(student.name)}
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="font-display font-bold text-dark-50 text-2xl">{student.name}</h1>
          <div className="flex flex-wrap items-center gap-3 mt-1.5">
            <span className="badge bg-dark-700 border border-dark-500 text-dark-200 font-mono">
              {student.referralCode}
            </span>
            <span className="text-dark-300 text-xs font-mono">
              Joined {new Date(student.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
            </span>
          </div>
        </div>
        <div className="text-right">
          <p className="label mb-0.5">Total Spent</p>
          <p className="font-mono font-bold text-orange-400 text-3xl">₹{student.totalSpent}</p>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card text-center">
          <p className="label mb-1">Orders</p>
          <p className="font-display font-bold text-dark-50 text-2xl">{allOrders.length}</p>
        </div>
        <div className="card text-center">
          <p className="label mb-1">Avg. Order</p>
          <p className="font-mono font-bold text-dark-50 text-2xl">
            ₹{allOrders.length > 0 ? Math.round(student.totalSpent / allOrders.length) : 0}
          </p>
        </div>
        <div className="card text-center">
          <p className="label mb-1">Fav. Snack</p>
          <p className="font-display font-bold text-dark-50 text-2xl">
            {allOrders.length > 0 ? allOrders[0].snackEmoji || '🍔' : '—'}
          </p>
        </div>
      </div>

      {/* Place New Order */}
      <div className="card mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="label mb-0.5">Quick Order</p>
            <h3 className="font-display font-semibold text-dark-50">Place a new order</h3>
          </div>
        </div>
        {snacksLoading ? (
          <div className="flex items-center gap-2 text-dark-300 text-sm">
            <div className="w-4 h-4 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
            Loading snacks…
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {snacks.map(snack => (
              <button
                key={snack._id}
                onClick={() => dispatch(openOrderModal(snack))}
                className="flex flex-col items-center gap-1.5 p-3 bg-dark-700 hover:bg-dark-600 border border-dark-500 hover:border-orange-500/40 rounded-xl transition-all duration-150 group"
              >
                <span className="text-2xl">{snack.emoji}</span>
                <span className="text-xs font-display font-medium text-dark-200 group-hover:text-dark-50 truncate w-full text-center">{snack.name}</span>
                <span className="text-xs font-mono text-orange-400">₹{snack.price}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Order History */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="label mb-0.5">History</p>
            <h3 className="font-display font-semibold text-dark-50">Past Orders</h3>
          </div>
          <span className="badge bg-dark-700 border border-dark-500 text-dark-300">
            {allOrders.length} total
          </span>
        </div>

        {allOrders.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-3xl mb-2">🧾</p>
            <p className="text-dark-300 text-sm">No orders yet</p>
          </div>
        ) : (
          <div>
            {allOrders.map((order) => (
              <OrderRow key={order._id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
