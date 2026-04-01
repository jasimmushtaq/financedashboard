import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Badge = ({ children, variant = 'info', className, ...props }) => {
  const variants = {
    success: 'bg-emerald-100/10 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-500/20',
    danger: 'bg-rose-100/10 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400 border-rose-500/20',
    info: 'bg-indigo-100/10 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 border-indigo-500/20',
    warning: 'bg-amber-100/10 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400 border-amber-500/20',
  };

  return (
    <span
      className={twMerge(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-200',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
