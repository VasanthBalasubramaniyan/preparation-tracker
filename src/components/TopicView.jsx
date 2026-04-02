import React, { useState } from 'react';
import { useTrackerState } from '../hooks/useTrackerState';
import { TOPICS_DATA } from '../data/topics';
import { ChevronDown, ChevronRight, CheckCircle2, Circle, Clock, Tag } from 'lucide-react';
import clsx from 'clsx';

export default function TopicView({ sectionId }) {
  const { state, updateTask } = useTrackerState();
  const [expandedModules, setExpandedModules] = useState({});

  const section = TOPICS_DATA.find(s => s.id === sectionId);
  if (!section) return null;

  const toggleModule = (modId) => {
    setExpandedModules(prev => ({
      ...prev,
      [modId]: !prev[modId]
    }));
  };

  const handleToggleTask = (taskId, currentStatus) => {
    updateTask(taskId, { completed: !currentStatus });
  };

  const handleChangeAttribute = (taskId, field, value) => {
    updateTask(taskId, { [field]: value });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-100 flex items-center gap-3">
          <span className="w-2 h-8 bg-primary rounded-full inline-block"></span>
          {section.title}
        </h2>
        <p className="text-slate-400 mt-2 ml-5">Track your progress and mastery over these topics.</p>
      </div>

      <div className="space-y-4">
        {section.modules.map(mod => {
          const isExpanded = expandedModules[mod.id] ?? true;
          const completedCount = mod.items.filter(item => state.tasks[item.id]?.completed).length;
          const isAllCompleted = completedCount === mod.items.length && mod.items.length > 0;

          return (
            <div key={mod.id} className="bg-card border border-slate-800 rounded-xl overflow-hidden shadow-sm">
              <button 
                onClick={() => toggleModule(mod.id)}
                className="w-full flex items-center justify-between p-4 bg-slate-800/20 hover:bg-slate-800/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  {isExpanded ? <ChevronDown size={20} className="text-slate-400" /> : <ChevronRight size={20} className="text-slate-400" />}
                  <h3 className="font-semibold text-lg text-slate-200">{mod.title}</h3>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className={clsx("font-medium", isAllCompleted ? "text-emerald-400" : "text-slate-400")}>
                    {completedCount} / {mod.items.length}
                  </span>
                </div>
              </button>

              {isExpanded && (
                <div className="p-2 border-t border-slate-800">
                  {mod.items.map(item => {
                    const taskState = state.tasks[item.id] || { completed: false, notes: '', timeSpent: '', difficulty: 'Medium' };
                    
                    return (
                      <div key={item.id} className={clsx("group p-4 rounded-lg my-1 hover:bg-slate-800/30 transition-colors", taskState.completed && "opacity-60")}>
                        <div className="flex items-start gap-4">
                          <button 
                            className="mt-1 flex-shrink-0 focus:outline-none"
                            onClick={() => handleToggleTask(item.id, taskState.completed)}
                          >
                            {taskState.completed 
                              ? <CheckCircle2 size={22} className="text-primary drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" /> 
                              : <Circle size={22} className="text-slate-500 hover:text-slate-300" />}
                          </button>
                          
                          <div className="flex-1 min-w-0">
                            <h4 className={clsx("font-medium text-[15px] mb-2", taskState.completed ? "text-slate-400 line-through" : "text-slate-200")}>
                              {item.title}
                            </h4>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                              {/* Notes Input */}
                              <div className="col-span-1 md:col-span-2">
                                <textarea 
                                  value={taskState.notes || ''}
                                  onChange={(e) => handleChangeAttribute(item.id, 'notes', e.target.value)}
                                  placeholder="Add notes for revision..."
                                  className="w-full bg-slate-900 border border-slate-700 rounded-md py-2 px-3 text-sm text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary min-h-[60px] resize-y"
                                />
                              </div>
                              
                              {/* Time & Difficulty */}
                              <div className="flex items-center gap-2">
                                <div className="relative w-1/2">
                                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Clock size={14} className="text-slate-500" />
                                  </div>
                                  <input 
                                    type="number" 
                                    min="0"
                                    value={taskState.timeSpent || ''}
                                    onChange={(e) => handleChangeAttribute(item.id, 'timeSpent', e.target.value)}
                                    placeholder="Mins"
                                    className="w-full bg-slate-900 border border-slate-700 rounded-md py-1.5 pl-8 pr-3 text-sm text-slate-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                                  />
                                </div>
                                <div className="relative w-1/2">
                                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Tag size={14} className="text-slate-500" />
                                  </div>
                                  <select
                                    value={taskState.difficulty || 'Medium'}
                                    onChange={(e) => handleChangeAttribute(item.id, 'difficulty', e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-md py-1.5 pl-8 pr-3 text-sm text-slate-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
                                  >
                                    <option>Easy</option>
                                    <option>Medium</option>
                                    <option>Hard</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
