import React from 'react';
import { LayoutDashboard, BookOpen, Database, Server, Cloud, Calendar, CheckSquare, Trophy } from 'lucide-react';
import clsx from 'clsx';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'python', label: 'Python', icon: BookOpen },
  { id: 'mysql', label: 'MySQL', icon: Database },
  { id: 'bigdata', label: 'Big Data', icon: Server },
  { id: 'aws', label: 'AWS Internship', icon: Cloud },
  { id: 'planner', label: 'Daily Planner', icon: Calendar },
];

export default function Sidebar({ currentView, setCurrentView }) {
  return (
    <div className="w-64 bg-card border-r border-slate-800 flex flex-col">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary shadow-[0_0_10px_rgba(6,182,212,0.3)]">
            <CheckSquare size={20} />
          </div>
          <h1 className="font-bold text-lg text-slate-100 leading-tight">DE Tracker</h1>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {NAV_ITEMS.map((item, i) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <React.Fragment key={item.id}>
              {i === 2 && <div className="h-px bg-slate-800 my-4 mx-2"></div>}
              {i === 6 && <div className="h-px bg-slate-800 my-4 mx-2"></div>}
              
              <button
                onClick={() => setCurrentView(item.id)}
                className={clsx(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                  isActive 
                    ? "bg-primary/10 text-accent font-bold" 
                    : item.id === 'achievements' 
                        ? "text-yellow-500 hover:bg-yellow-500/10 hover:text-yellow-400" 
                        : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                )}
              >
                <Icon size={18} className={clsx(isActive && "text-accent", !isActive && item.id === 'achievements' && "text-yellow-500")} />
                {item.label}
              </button>
            </React.Fragment>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
        Stay disciplined. Stay focused.
      </div>
    </div>
  );
}
