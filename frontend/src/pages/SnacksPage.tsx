import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { loadSnacks } from '../store/slices/snacksSlice';
import SnackCard from '../components/ui/SnackCard';
import Spinner from '../components/ui/Spinner';
import ErrorState from '../components/ui/ErrorState';

const categories = ['All', 'Snack', 'Meal', 'Beverage', 'Dessert'];

export default function SnacksPage() {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector(s => s.snacks);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => { dispatch(loadSnacks()); }, [dispatch]);

  const filtered = items.filter(s => {
    const matchesCat = activeCategory === 'All' || s.category === activeCategory;
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (loading) return <Spinner message="Fetching snacks…" />;
  if (error) return <ErrorState message={error} onRetry={() => dispatch(loadSnacks())} />;

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <p className="label">Menu</p>
          <h1 className="page-title">Snacks</h1>
          <p className="text-dark-300 text-sm mt-1">{items.length} items available</p>
        </div>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-300 text-sm">🔍</span>
          <input
            className="input-field pl-9 w-56"
            placeholder="Search snacks…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-7">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-xl text-sm font-display font-medium border transition-all duration-150 ${
              activeCategory === cat
                ? 'bg-orange-500 border-orange-500 text-white'
                : 'bg-dark-700 border-dark-500 text-dark-200 hover:border-dark-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-dark-300">
          <p className="text-4xl mb-3">🍽️</p>
          <p className="font-display text-dark-200">No snacks found</p>
          <p className="text-sm mt-1">Try a different filter</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((snack, i) => (
            <div key={snack._id} style={{ animationDelay: `${i * 40}ms` }}>
              <SnackCard snack={snack} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
