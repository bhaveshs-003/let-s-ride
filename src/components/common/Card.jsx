import React from 'react';

export const Card = ({ 
  children, 
  className = '', 
  onClick,
  elevation = 'default',
  ...props 
}) => {
  const elevationClasses = {
    default: 'shadow-card',
    elevated: 'shadow-elevated',
    none: ''
  };

  return (
    <div
      onClick={onClick}
      className={`glass rounded-2xl ${elevationClasses[elevation]} ${onClick ? 'cursor-pointer hover:bg-white/10 transition-all active:scale-[0.98]' : ''} ${className} border border-white/5 overflow-hidden backdrop-blur-md`}
      {...props}
    >
      {children}
    </div>
  );
};
