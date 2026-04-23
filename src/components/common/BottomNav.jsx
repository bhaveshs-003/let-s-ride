import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Clock, User } from 'lucide-react';

export const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/home' },
    { icon: Clock, label: 'My Rides', path: '/rides' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-white/5 safe-area-bottom pb-4 px-6">
      <div className="flex items-center justify-around py-4">
        {navItems.map(({ icon: Icon, label, path }) => {
          const isActive = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center gap-1 px-4 transition-all duration-300 ${
                isActive 
                  ? 'text-primary-400 drop-shadow-neon-small scale-110' 
                  : 'text-white/30 hover:text-white/60'
              }`}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[10px] font-bold uppercase tracking-widest ${isActive ? 'opacity-100' : 'opacity-40'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
