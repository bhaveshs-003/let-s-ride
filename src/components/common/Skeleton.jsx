import React from 'react';

export const Skeleton = ({ 
  variant = 'rect', 
  width, 
  height, 
  className = '',
  lines = 1,
  ...props 
}) => {
  const baseClasses = 'bg-secondary-200 animate-pulse rounded';

  if (variant === 'text') {
    return (
      <div className="space-y-2" {...props}>
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={`${baseClasses} h-4 ${index === lines - 1 ? 'w-3/4' : 'w-full'}`}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`${baseClasses} ${className}`}
      style={{ width, height }}
      {...props}
    />
  );
};
