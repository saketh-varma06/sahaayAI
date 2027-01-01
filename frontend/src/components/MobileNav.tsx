import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, MessageSquare, Compass, Sparkles, LayoutDashboard } from 'lucide-react';

/**
 * Bottom navigation for phones/tablets, where the top nav links and
 * sidebar are hidden. Keeps the five main sections one tap away.
 */
export const MobileNav: React.FC = () => {
  const { currentPage, setCurrentPage, t } = useApp();

  const items = [
    { id: 'landing', label: t.nav.home, icon: Home, activeOn: ['landing'] },
    { id: 'chat', label: t.nav.chat, icon: MessageSquare, activeOn: ['chat'] },
    {
      id: 'scholarships',
      label: t.nav.scholarships,
      icon: Compass,
      activeOn: ['scholarships', 'saved', 'checklist', 'documents'],
    },
    {
      id: 'career-roadmaps',
      label: 'Learn & Path',
      icon: Sparkles,
      activeOn: ['career-roadmaps', 'after-10', 'after-12', 'learn-subjects', 'quizzes', 'learning-plan'],
    },
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard, activeOn: ['dashboard'] },
  ];

  return (
    <nav
      aria-label="Main"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = item.activeOn.includes(currentPage);
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center gap-0.5 py-2 px-1 text-[10px] font-medium leading-tight ${
                isActive ? 'text-brand-700' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-brand-600' : 'text-slate-400'}`} />
              <span className="max-w-full truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
