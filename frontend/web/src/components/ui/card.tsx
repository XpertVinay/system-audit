/**
 * @file components/ui/card.tsx
 * @description Card UI component.
 */

import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, glass = false, style, ...props }) => {
  return (
    <div
      style={{
        padding: '24px',
        borderRadius: 'var(--radius-lg)',
        background: glass ? 'rgba(30, 41, 59, 0.7)' : 'var(--color-surface-2)',
        border: '1px solid var(--color-border)',
        boxShadow: 'var(--shadow-sm)',
        backdropFilter: glass ? 'blur(12px)' : 'none',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};
