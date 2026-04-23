import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const Header = ({ 
  title = "Let's Ride", 
  showBack = false, 
  onBack,
  rightAction,
  className = ''
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  return (
    <header className={`sticky top-0 z-40 glass border-b border-white/10 safe-area-top ${className}`}>
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={handleBack}
              className="touch-target p-2 -ml-2 rounded-lg hover:bg-secondary-100 transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft size={24} className="text-white" />
            </button>
          )}
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Let's Ride" className="w-9 h-9 object-contain" />
            <span className="text-lg font-black text-white tracking-tighter uppercase">
              LET'S <span className="text-primary-400">RIDE</span>
            </span>
          </div>
        </div>
        {rightAction && (
          <div>{rightAction}</div>
        )}
      </div>
    </header>
  );
};
