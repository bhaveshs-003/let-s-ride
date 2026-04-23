import React from 'react';
import { MapPin } from 'lucide-react';

export const MockMap = ({ 
  pickup, 
  destination, 
  showRoute = true,
  showDriver = false,
  driverPosition,
  className = ''
}) => {
  return (
    <div className={`relative w-full h-full bg-[#0a0a1a] overflow-hidden ${className}`}>
      {/* Map Background */}
      <img 
        src="/mock-map-bg.png" 
        alt="Map" 
        className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen"
      />
      
      {/* Route Line */}
      {showRoute && pickup && destination && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
            <filter id="routeGlow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <line
            x1="30%"
            y1="60%"
            x2="70%"
            y2="30%"
            stroke="url(#routeGradient)"
            strokeWidth="4"
            strokeDasharray="12,6"
            strokeLinecap="round"
            filter="url(#routeGlow)"
            fill="none"
          />
        </svg>
      )}

      {/* Pickup Pin */}
      {pickup && (
        <div 
          className="absolute"
          style={{ left: '30%', top: '60%' }}
        >
          <div className="relative transform -translate-x-1/2 -translate-y-full">
            <div className="absolute inset-0 bg-primary-400 blur-xl opacity-30 animate-pulse"></div>
            <div className="bg-primary-400 text-nebula-bg p-2 rounded-2xl shadow-neon relative z-10 border border-white/20">
              <MapPin size={24} />
            </div>
          </div>
        </div>
      )}

      {/* Destination Pin */}
      {destination && (
        <div 
          className="absolute"
          style={{ left: '70%', top: '30%' }}
        >
          <div className="relative transform -translate-x-1/2 -translate-y-full">
            <div className="absolute inset-0 bg-nebula-accent blur-xl opacity-30 animate-pulse delay-500"></div>
            <div className="bg-nebula-accent text-nebula-bg p-2 rounded-2xl shadow-neon-purple relative z-10 border border-white/20">
              <MapPin size={24} />
            </div>
          </div>
        </div>
      )}

      {/* Driver Position */}
      {showDriver && driverPosition && (
        <div 
          className="absolute transition-all duration-1000"
          style={{ 
            left: `${driverPosition.x}%`, 
            top: `${driverPosition.y}%` 
          }}
        >
          <div className="relative transform -translate-x-1/2 -translate-y-1/2">
            <div className="absolute inset-0 bg-primary-400 blur-lg opacity-40 animate-ping"></div>
            <div className="bg-white text-primary-400 p-2.5 rounded-full shadow-neon relative z-10 ring-2 ring-primary-400/50">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* Current Location Indicator */}
      {!pickup && (
        <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="w-5 h-5 bg-primary-400 rounded-full border-4 border-nebula-bg shadow-neon-small ring-4 ring-primary-400/20"></div>
            <div className="absolute inset-[-12px] w-[44px] h-[44px] border-2 border-primary-400 rounded-full animate-ping opacity-20"></div>
          </div>
        </div>
      )}
    </div>
  );
};
