import React from 'react';
import { Inbox } from 'lucide-react';
import { Button } from './Button';

export const EmptyState = ({ 
  icon: Icon = Inbox, 
  title = "No results found", 
  message = "Try adjusting your filters or search terms.", 
  action 
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white dark:bg-slate-900 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl animate-in fade-in duration-500">
      <div className="flex items-center justify-center w-16 h-16 mb-4 text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 rounded-full">
        <Icon size={32} />
      </div>
      <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
        {title}
      </h3>
      <p className="text-slate-500 dark:text-slate-400 max-w-sm mb-6">
        {message}
      </p>
      {action && (
        <Button onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
};
