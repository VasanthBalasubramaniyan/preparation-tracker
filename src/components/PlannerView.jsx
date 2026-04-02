import React, { useState } from 'react';
import { useTrackerState } from '../hooks/useTrackerState';
import { format, addDays, startOfWeek } from 'date-fns';
import { Plus, Check, Trash2, CheckSquare } from 'lucide-react';
import clsx from 'clsx';

export default function PlannerView() {
  const { state, addDailyTask, toggleDailyTask, deleteDailyTask } = useTrackerState();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [newTaskInput, setNewTaskInput] = useState('');

  const dateStr = format(selectedDate, 'yyyy-MM-dd');
  const dayTasks = state.dailyPlanner[dateStr] || [];

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskInput.trim()) return;
    addDailyTask(dateStr, newTaskInput.trim());
    setNewTaskInput('');
  };

  // Generate 7 days for the week selector
  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const completedCount = dayTasks.filter(t => t.completed).length;
  const totalCount = dayTasks.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-100 flex items-center gap-3">
            <span className="w-2 h-8 bg-accent rounded-full inline-block"></span>
            Daily Planner
          </h2>
          <p className="text-slate-400 mt-2 ml-5">Organize your focused deep work sessions day by day.</p>
        </div>
        
        {/* PDF Export trigger button - a bit simple for now, relying on browser window.print() */}
        <button 
          onClick={() => window.print()}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2"
        >
          Print / Export PDF
        </button>
      </div>

      <div className="bg-card border border-slate-800 rounded-xl overflow-hidden shadow-sm mb-6 print:hidden">
        <div className="grid grid-cols-7 border-b border-slate-800">
          {weekDays.map(date => {
            const isToday = format(date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
            const isSelected = format(date, 'yyyy-MM-dd') === dateStr;
            return (
              <button
                key={date.toISOString()}
                onClick={() => setSelectedDate(date)}
                className={clsx(
                  "py-4 flex flex-col items-center justify-center gap-1 transition-colors relative",
                  isSelected ? "bg-primary/10 text-primary" : "hover:bg-slate-800/50 text-slate-400"
                )}
              >
                {isSelected && <div className="absolute top-0 inset-x-0 h-0.5 bg-primary rounded-b-full"></div>}
                <span className="text-xs font-semibold uppercase tracking-wider">{format(date, 'EEE')}</span>
                <span className={clsx("text-lg font-bold w-8 h-8 flex items-center justify-center rounded-full", isToday && !isSelected && "bg-slate-800 text-slate-200", isToday && isSelected && "bg-primary text-slate-900")}>
                  {format(date, 'd')}
                </span>
              </button>
            );
          })}
        </div>
        
        <div className="p-6 bg-slate-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-slate-100 font-bold text-xl">{format(selectedDate, 'EEEE, MMMM do')}</div>
            <div className="text-sm text-slate-400 mt-1">
              {totalCount === 0 ? "No tasks planned yet." : `You have completed ${completedCount} of ${totalCount} tasks.`}
            </div>
          </div>
          
          {totalCount > 0 && (
            <div className="flex items-center gap-4">
              <div className="w-32 h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent rounded-full transition-all duration-500 ease-out" 
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
              <span className="text-sm font-bold text-slate-200">{progressPercent}%</span>
            </div>
          )}
        </div>
      </div>

      <div className="bg-card border border-slate-800 rounded-xl p-6 shadow-sm">
        <form onSubmit={handleAddTask} className="flex items-center gap-3 mb-6 print:hidden">
          <input
            type="text"
            value={newTaskInput}
            onChange={(e) => setNewTaskInput(e.target.value)}
            placeholder="Add a new task for this day..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-lg py-3 px-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-inner"
          />
          <button 
            type="submit"
            disabled={!newTaskInput.trim()}
            className="bg-primary hover:bg-cyan-400 text-slate-950 p-3 rounded-lg font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus size={20} />
          </button>
        </form>

        <div className="space-y-2">
          {dayTasks.length === 0 ? (
            <div className="text-center py-10">
              <div className="inline-flex w-16 h-16 rounded-full bg-slate-800/50 items-center justify-center text-slate-600 mb-4">
                <CheckSquare size={28} />
              </div>
              <h3 className="text-lg font-medium text-slate-300">Your day is clear</h3>
              <p className="text-slate-500 text-sm mt-1">Add tasks above to start planning your studying.</p>
            </div>
          ) : (
            dayTasks.map(task => (
              <div 
                key={task.id} 
                className={clsx(
                  "flex items-center gap-3 p-4 rounded-lg group transition-colors",
                  task.completed ? "bg-slate-800/30 opacity-60" : "bg-slate-800 hover:bg-slate-750"
                )}
              >
                <button 
                  onClick={() => toggleDailyTask(dateStr, task.id)}
                  className={clsx(
                    "flex-shrink-0 w-6 h-6 rounded border flex items-center justify-center transition-colors focus:outline-none",
                    task.completed ? "bg-primary border-primary text-slate-950" : "border-slate-600 text-transparent hover:border-slate-400"
                  )}
                >
                  <Check size={16} />
                </button>
                <span className={clsx("flex-1 text-[15px]", task.completed ? "text-slate-500 line-through" : "text-slate-200")}>
                  {task.text}
                </span>
                <button 
                  onClick={() => deleteDailyTask(dateStr, task.id)}
                  className="p-2 text-slate-600 hover:text-red-400 hover:bg-red-400/10 rounded-md opacity-0 group-hover:opacity-100 transition focus:outline-none print:hidden"
                  aria-label="Delete task"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
