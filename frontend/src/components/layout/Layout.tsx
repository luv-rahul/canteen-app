import { NavLink } from 'react-router-dom';
import { ReactNode } from 'react';

interface Props { children: ReactNode; }

const navItems = [
  { to: '/snacks', label: 'Snacks', icon: '🍔' },
  { to: '/students', label: 'Students', icon: '👨‍🎓' },
];

export default function Layout({ children }: Props) {
  return (
    <div className="min-h-screen flex bg-dark-900">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 border-r border-dark-600 flex flex-col py-6 px-4 sticky top-0 h-screen">
        {/* Logo */}
        <div className="mb-10 px-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-base">🏫</div>
            <div>
              <p className="font-display font-bold text-dark-50 text-base leading-none">Canteen</p>
              <p className="text-dark-300 text-xs mt-0.5 font-mono">by Edzy</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex flex-col gap-1 flex-1">
          <p className="label px-2 mb-2">Navigation</p>
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-display font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-orange-500/15 text-orange-400 border border-orange-500/25'
                    : 'text-dark-200 hover:text-dark-50 hover:bg-dark-700 border border-transparent'
                }`
              }
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-dark-600 pt-4 px-2">
          <p className="text-dark-300 text-xs font-mono">v1.0.0 · School Canteen</p>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto px-8 py-8 animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
}
