import React from 'react';
import { ACHIEVEMENTS, MEDAL_TIERS } from '../data/achievements';
import { useTrackerState } from '../hooks/useTrackerState';
import { Trophy, Medal, Hexagon, Zap, Cloud, Network, Database, FileCode2, Award, Server, Flame } from 'lucide-react';
import clsx from 'clsx';

const iconMap = {
  Trophy, Medal, Hexagon, Zap, Cloud, Network, Database, FileCode2, Award, Server, Flame 
};

export default function AchievementsView() {
  const { getStats } = useTrackerState();
  const stats = getStats();
  const unlocked = stats.unlockedMedals;

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <div className="mb-10 text-center mt-6">
         <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 text-primary mb-4 shadow-[0_0_30px_rgba(6,182,212,0.3)]">
           <Trophy size={32} />
         </div>
         <h2 className="text-4xl font-bold text-slate-100">Achievements Vault</h2>
         <p className="text-slate-400 mt-3 max-w-xl mx-auto">Track your milestones and unlock elite medals as you prepare for your Data Engineering interview.</p>
      </div>

      <div className="space-y-12">
        {Object.values(MEDAL_TIERS).map(tier => {
          const tierMedals = ACHIEVEMENTS.filter(m => m.tier === tier);
          if(tierMedals.length === 0) return null;
          
          return (
            <div key={tier}>
              <h3 className="text-xl font-bold text-slate-300 mb-6 flex items-center gap-3">
                <span className="h-px border-t border-slate-700 flex-1"></span>
                {tier} Tier
                <span className="h-px border-t border-slate-700 flex-1"></span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tierMedals.map(medal => {
                  const isUnlocked = unlocked.includes(medal.id);
                  const Icon = iconMap[medal.iconName] || Trophy;

                  return (
                    <div 
                      key={medal.id}
                      className={clsx(
                        "relative flex flex-col items-center text-center p-6 rounded-2xl border transition-all duration-300",
                        isUnlocked 
                          ? `bg-slate-900 shadow-[0_0_15px_rgba(0,0,0,0.5)] border-slate-700 hover:border-slate-500` 
                          : "bg-slate-900/50 border-slate-800/50 grayscale opacity-60"
                      )}
                    >
                      {isUnlocked && (
                         <div className={clsx("absolute top-0 right-0 left-0 h-1 rounded-t-2xl", medal.bgClass.replace('/10', ''))}></div>
                      )}
                      
                      <div className={clsx(
                        "w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-500",
                        isUnlocked ? `${medal.bgClass} ${medal.colorClass}` : "bg-slate-800 text-slate-500"
                      )}>
                        <Icon size={32} />
                      </div>
                      
                      <h4 className={clsx("font-bold text-lg mb-2", isUnlocked ? "text-slate-100" : "text-slate-500")}>{medal.name}</h4>
                      <p className="text-sm text-slate-400">{medal.description}</p>

                      {isUnlocked && (
                        <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400">
                          Unlocked
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
