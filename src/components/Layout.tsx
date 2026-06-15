import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Map, Search, BarChart3, Database, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', icon: Map, label: '产业地图' },
  { to: '/search', icon: Search, label: '检索' },
  { to: '/dashboard', icon: BarChart3, label: '看板' },
];

export default function Layout() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  if (location.pathname.startsWith('/industry/')) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 h-12 sm:h-14 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 no-underline" onClick={() => setMenuOpen(false)}>
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Database size={15} className="text-white sm:size-[18px]" />
            </div>
            <span className="font-bold text-slate-800 text-sm sm:text-base">山东产业带</span>
            <span className="text-[10px] text-slate-400 hidden sm:inline ml-1">Shandong Industry Map</span>
          </NavLink>

          {/* Desktop nav */}
          <nav className="hidden sm:flex gap-1">
            {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors no-underline ${
                    isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                <Icon size={16} />{label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="sm:hidden p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {menuOpen ? <X size={20} className="text-slate-600" /> : <Menu size={20} className="text-slate-600" />}
          </button>
        </div>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <nav className="sm:hidden border-t border-slate-100 bg-white px-3 py-2 flex flex-col gap-1 animate-[slideDown_0.15s_ease-out]">
            {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors no-underline ${
                    isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:bg-slate-50'
                  }`
                }
              >
                <Icon size={17} />{label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-slate-200 py-3 sm:py-4 text-center text-[10px] sm:text-xs text-slate-400 px-2">
        数据来源：山东省商务厅、各市县政府公开数据、行业协会、权威媒体报道 · 持续更新中
      </footer>
    </div>
  );
}
