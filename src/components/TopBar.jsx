import React from 'react';
import { differenceInDays } from 'date-fns';
import { Clock } from 'lucide-react';

export default function TopBar() {
  const today = new Date();
  
  // Calculate remaining days
  const interviewDate = new Date('2026-05-08');
  const internshipDate = new Date('2026-05-20');
  
  const daysToInterview = differenceInDays(interviewDate, today);
  const daysToInternshipEnd = differenceInDays(internshipDate, today);

  return (
    <header className="h-16 border-b border-slate-800 bg-background/50 backdrop-blur-md flex items-center justify-end px-6 sticky top-0 z-10">
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-end">
          <div className="text-xs text-slate-400 font-medium">Interview Prep Mode</div>
          <div className="flex items-center gap-1.5 text-accent font-bold">
            <Clock size={14} />
            <span>{Math.max(0, daysToInterview)} Days Left (May 8)</span>
          </div>
        </div>
        
        <div className="w-px h-8 bg-slate-800"></div>
        
        <div className="flex flex-col items-end">
          <div className="text-xs text-slate-400 font-medium">Internship</div>
          <div className="flex items-center gap-1.5 text-primary text-sm font-semibold">
            <span>{Math.max(0, daysToInternshipEnd)} Days Remaining (May 20)</span>
          </div>
        </div>
      </div>
    </header>
  );
}
