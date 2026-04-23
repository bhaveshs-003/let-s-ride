import React from 'react';

export const Toggle = ({ 
  enabled, 
  onToggle, 
  label, 
  disabled = false,
  className = '' 
}) => {
  return (
    <label className={`flex items-center gap-3 cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
      <div className="relative">
        <input
          type="checkbox"
          checked={enabled}
          onChange={onToggle}
          disabled={disabled}
          className="sr-only"
        />
        <div className={`block w-12 h-7 rounded-full transition-colors ${
          enabled ? 'bg-primary-500' : 'bg-secondary-300'
        }`}></div>
        <div className={`absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition-transform ${
          enabled ? 'translate-x-5' : 'translate-x-0'
        }`}></div>
      </div>
      {label && (
        <span className="text-sm font-medium text-secondary-700">{label}</span>
      )}
    </label>
  );
};
