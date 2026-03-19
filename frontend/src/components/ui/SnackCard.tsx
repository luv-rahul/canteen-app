import { useAppDispatch } from '../../hooks/redux';
import { openOrderModal } from '../../store/slices/modalSlice';
import type { Snack } from '../../types';

interface Props { snack: Snack; }

const categoryColors: Record<string, string> = {
  Snack: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Meal: 'bg-green-500/10 text-green-400 border-green-500/20',
  Beverage: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Dessert: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
};

export default function SnackCard({ snack }: Props) {
  const dispatch = useAppDispatch();
  const colorClass = categoryColors[snack.category] || 'bg-dark-600 text-dark-200 border-dark-500';

  return (
    <div className="card-hover group flex flex-col gap-4 animate-slide-up">
      {/* Emoji + Category */}
      <div className="flex items-start justify-between">
        <div className="w-14 h-14 bg-dark-700 rounded-xl flex items-center justify-center text-3xl border border-dark-500 group-hover:border-orange-500/30 transition-all duration-200">
          {snack.emoji}
        </div>
        <span className={`badge border ${colorClass}`}>{snack.category}</span>
      </div>

      {/* Info */}
      <div className="flex-1">
        <h3 className="font-display font-semibold text-dark-50 text-base">{snack.name}</h3>
        <div className="flex items-center gap-3 mt-1.5">
          <span className="text-orange-400 font-mono font-semibold text-lg">₹{snack.price}</span>
          <span className="text-dark-300 text-xs font-mono flex items-center gap-1">
            <span>📦</span> {snack.ordersCount} orders
          </span>
        </div>
      </div>

      {/* Action */}
      <button
        className="btn-primary w-full flex items-center justify-center gap-2"
        onClick={() => dispatch(openOrderModal(snack))}
      >
        <span>Order Now</span>
        <span>→</span>
      </button>
    </div>
  );
}
