import React, { useMemo } from 'react';
import { useTrackerState } from '../hooks/useTrackerState';
import { TOPICS_DATA } from '../data/topics';
import { ACHIEVEMENTS } from '../data/achievements';
import { format } from 'date-fns';
import { Flame, CheckCircle, TrendingUp, Target, Zap, Shield, Trophy, LayoutList, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

const QUOTES = [
  "The only way to do great work is to love what you do.",
  "Success is not final, failure is not fatal.",
  "Don't watch the clock; do what it does. Keep going.",
  "Data is the new oil. Keep drilling!",
  "Consistent action creates consistent results."
];

export default function DashboardView() {
  const { state, getStats } = useTrackerState();
  const stats = getStats();
  
  const quote = useMemo(() => {
    const today = new Date().getDay();
    return QUOTES[today % QUOTES.length];
  }, []);

  // Today's planner tasks logic
  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const todayTasks = state.dailyPlanner[todayStr] || [];
  const topTasks = todayTasks.slice(0, 3);
  const tasksCompletedToday = topTasks.filter(t => t.completed).length;

  // Next Medal Target logic
  const nextMedal = useMemo(() => {
    for (let medal of ACHIEVEMENTS) {
      if (!stats.unlockedMedals.includes(medal.id)) return medal;
    }
    return ACHIEVEMENTS[ACHIEVEMENTS.length - 1];
  }, [stats.unlockedMedals]);
  const hasAllMedals = stats.unlockedMedals.length === ACHIEVEMENTS.length;

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-10">
      
      {/* 
        ======== TOP SECTION: LEVEL & XP ========
      */}
      <div className="bg-gradient-to-r from-slate-900 to-[#1e1b4b]/40 rounded-2xl p-8 border border-slate-800 shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center gap-8 justify-between">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full filter blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

        <div className="flex items-center gap-6 z-10 w-full md:w-auto">
          <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 border border-slate-700/50 flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
            <Shield size={40} className="text-indigo-400" />
            <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-slate-900 rounded-full border-2 border-slate-700 flex items-center justify-center font-bold text-slate-100 shadow-md">
              {stats.level}
            </div>
          </div>
          <div>
            <div className="text-indigo-400 font-bold uppercase tracking-wider text-xs mb-1">Current Status</div>
            <h2 className="text-3xl font-black text-slate-100 tracking-tight">{stats.readinessStatus}</h2>
            <p className="text-slate-400 text-sm mt-1 mb-3 italic">"{quote}"</p>
          </div>
        </div>

        {/* XP Bar Component */}
        <div className="w-full md:w-1/3 z-10">
           <div className="flex justify-between items-end mb-2">
             <div className="flex items-center gap-2">
               <Zap size={18} className="text-yellow-400" />
               <span className="font-bold text-slate-200">{stats.xp} XP</span>
             </div>
             <span className="text-xs font-semibold text-slate-500">
               {stats.levelProgress.next === 'MAX' ? 'Max Level Reached!' : `Next: ${stats.levelProgress.next} XP`}
             </span>
           </div>
           
           <div className="w-full h-3.5 bg-slate-800 rounded-full overflow-hidden shadow-inner border border-slate-900">
             <div 
               className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 relative transition-all duration-1000 ease-out flex items-center justify-end pr-1"
               style={{ width: `${stats.levelProgress.percent}%` }}
             >
                <div className="w-1.5 h-1.5 bg-white rounded-full opacity-50"></div>
             </div>
           </div>
           <div className="text-right mt-1.5">
             <span className="text-xs text-slate-500 font-medium">Level {stats.level} Progress: {stats.levelProgress.percent}%</span>
           </div>
        </div>
      </div>

      {/* 
        ======== MIDDLE SECTION: METRICS & WIDGETS ========
      */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Streak & Metrics */}
        <div className="space-y-6">
          <div className="bg-card border border-slate-800 rounded-2xl p-6 flex flex-col justify-center gap-3 relative overflow-hidden group hover:border-slate-700 transition-colors">
            <Flame size={120} className="absolute -right-8 -bottom-8 text-orange-500/5 group-hover:text-orange-500/10 transition-colors pointer-events-none" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500">
                <Flame size={20} />
              </div>
              <div className="text-slate-400 text-sm font-semibold uppercase tracking-wider">Study Streak</div>
            </div>
            <div className="text-4xl font-black text-slate-100 flex items-baseline gap-2 mt-2">
              {stats.streak} <span className="text-lg text-slate-500 font-medium tracking-normal lowercase">days</span>
            </div>
          </div>

          <div className="bg-card border border-slate-800 rounded-2xl p-6 flex flex-col justify-center gap-3 relative overflow-hidden group hover:border-slate-700 transition-colors">
             <Target size={120} className="absolute -right-10 -bottom-10 text-cyan-500/5 group-hover:text-cyan-500/10 transition-colors pointer-events-none" />
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                 <Target size={20} />
               </div>
               <div className="text-slate-400 text-sm font-semibold uppercase tracking-wider">Weighted Progress</div>
             </div>
             <div className="text-4xl font-black text-slate-100 flex items-baseline gap-2 mt-2">
               {stats.weightedProgress}<span className="text-3xl text-slate-500 font-black tracking-normal">%</span>
             </div>
          </div>
        </div>

        {/* Today's 3 Tasks Widget */}
        <div className="md:col-span-2 bg-card border border-slate-800 rounded-2xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-200 flex items-center gap-2"><LayoutList size={20} className="text-emerald-400"/> Today's Top 3 Tasks</h3>
            <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-md font-semibold">
              {tasksCompletedToday} / {topTasks.length} Completed
            </span>
          </div>

          {topTasks.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500 opacity-80 gap-3 border-2 border-dashed border-slate-800 rounded-xl">
              <CheckCircle size={32} />
              <p className="text-sm font-medium">No tasks scheduled for today.</p>
            </div>
          ) : (
            <div className="space-y-3 flex-1 flex flex-col justify-center">
              {topTasks.map((t, idx) => (
                <div key={idx} className={clsx(
                  "p-4 rounded-xl border flex items-center gap-4 transition-all duration-300",
                  t.completed ? "bg-slate-800/30 border-slate-800 opacity-60" : "bg-slate-800 border-slate-700 shadow-sm"
                )}>
                  <div className={clsx(
                    "w-6 h-6 rounded flex items-center justify-center shrink-0 border",
                    t.completed ? "bg-emerald-500 border-emerald-500 text-slate-900" : "border-slate-500 text-transparent"
                  )}>
                    <CheckCircle size={14} className={t.completed ? "block" : "hidden"} />
                  </div>
                  <span className={clsx("font-medium", t.completed ? "text-slate-400 line-through" : "text-slate-200")}>{t.text}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-500 flex justify-between items-center">
            <span>Complete all 3 target planner tasks to earn +30 XP bonus today.</span>
            <span className="text-yellow-500/80 font-bold tracking-wider">+30 XP Rewards</span>
          </div>
        </div>

      </div>

      {/* 
        ======== BOTTOM SECTION: NEXT MEDAL TARGET & SECTION PROGRESS ========
      */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Next Medal Target */}
        <div className="lg:col-span-1 bg-card border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full filter blur-xl -translate-y-1/2 translate-x-1/3"></div>
          <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center gap-2"><Trophy size={18} className="text-yellow-500" /> Next Medal Target</h3>
          
          <div className="flex flex-col items-center justify-center text-center p-4 bg-slate-800/30 border border-slate-700/50 rounded-xl">
             <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4 text-slate-400 shadow-inner">
               <Trophy size={28} />
             </div>
             {hasAllMedals ? (
               <>
                 <h4 className="font-bold text-emerald-400 mb-1">Completionist!</h4>
                 <p className="text-sm text-slate-400">You've unlocked every single achievement in the game.</p>
               </>
             ) : (
               <>
                 <span className="text-xs font-bold text-yellow-500/80 mb-1 uppercase tracking-wider">{nextMedal.tier} Tier</span>
                 <h4 className="font-bold text-slate-200 mb-2 truncate w-full px-2">{nextMedal.name}</h4>
                 <p className="text-xs text-slate-400">{nextMedal.description}</p>
                 <button className="mt-5 w-full flex justify-center items-center gap-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-lg transition-colors">
                   View Requirements <ChevronRight size={14} />
                 </button>
               </>
             )}
          </div>
        </div>

        {/* Visual Progress Breakdown */}
        <div className="lg:col-span-2 bg-card border border-slate-800 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center gap-2">
             <TrendingUp size={18} className="text-primary"/> Blueprint Breakdown
          </h3>
          <div className="space-y-5">
            {[
              { id: 'python', label: 'Python', stats: stats.sectionProgress.python, color: 'bg-blue-500' },
              { id: 'mysql', label: 'MySQL', stats: stats.sectionProgress.mysql, color: 'bg-indigo-400' },
              { id: 'spark', label: 'Spark', stats: { completed: stats.sectionProgress.bigdata.sparkCompleted, total: stats.sectionProgress.bigdata.sparkTotal }, color: 'bg-cyan-400' },
              { id: 'hive', label: 'Hive', stats: { completed: stats.sectionProgress.bigdata.hiveCompleted, total: stats.sectionProgress.bigdata.hiveTotal }, color: 'bg-yellow-400' },
              { id: 'aws', label: 'AWS', stats: stats.sectionProgress.aws, color: 'bg-sky-400' }
            ].map(section => {
              const secTotal = section.stats?.total || 0;
              const secCompleted = section.stats?.completed || 0;
              const secPercent = secTotal > 0 ? Math.round((secCompleted / secTotal) * 100) : 0;
              
              return (
                <div key={section.id}>
                  <div className="flex justify-between items-end mb-1.5">
                    <span className="font-semibold text-sm text-slate-300">{section.label}</span>
                    <span className="text-xs text-slate-500 font-medium">
                       {secCompleted} / {secTotal} <span className="text-slate-400 ml-1">({secPercent}%)</span>
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800/80 rounded-full overflow-hidden border border-slate-900/50">
                    <div 
                      className={clsx("h-full relative rounded-full transition-all duration-1000 ease-out", section.color)} 
                      style={{ width: `${secPercent}%` }}
                    >
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
}
