import { useState, useEffect } from 'react';
import { getFlatTopics, TOPICS_DATA } from '../data/topics';
import { ACHIEVEMENTS } from '../data/achievements';
import toast from 'react-hot-toast';

const initialState = {
  tasks: {}, 
  dailyPlanner: {}, 
  streak: 0,
  lastVisited: null,
  xp: 0,
  unlockedMedals: []
};

const getLevel = (xp) => {
  if (xp >= 500) return 4;
  if (xp >= 250) return 3;
  if (xp >= 100) return 2;
  return 1;
};

const getLevelProgress = (xp) => {
  if (xp < 100) return { current: xp, next: 100, percent: Math.round((xp/100)*100) };
  if (xp < 250) return { current: xp, next: 250, percent: Math.round(((xp-100)/150)*100) };
  if (xp < 500) return { current: xp, next: 500, percent: Math.round(((xp-250)/250)*100) };
  return { current: xp, next: 'MAX', percent: 100 };
};

export function useTrackerState() {
  const [state, setState] = useState(() => {
    try {
      const stored = localStorage.getItem('de_tracker_state');
      if (stored) {
        return { ...initialState, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.error("Failed to load state from localStorage");
    }
    return initialState;
  });

  // Track daily streak based on simple logic
  useEffect(() => {
    const todayStr = new Date().toDateString();
    
    if (state.lastVisited !== todayStr) {
      let newStreak = state.streak;
      if (state.lastVisited) {
        const lastVisitedDate = new Date(state.lastVisited);
        const today = new Date(todayStr);
        const diffTime = Math.abs(today - lastVisitedDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
        
        if (diffDays === 1) {
          newStreak += 1;
          awardXP(20, "Daily Streak!");
        } else if (diffDays > 1) {
          newStreak = 1; // start new streak
        }
      } else {
        newStreak = 1;
      }

      setState(prev => ({
        ...prev,
        lastVisited: todayStr,
        streak: newStreak
      }));
    }
  }, []);

  // Persist state
  useEffect(() => {
    localStorage.setItem('de_tracker_state', JSON.stringify(state));
    checkAchievements(state);
  }, [state]);

  const awardXP = (amount, reason) => {
    setState(prev => {
      const newXp = prev.xp + amount;
      toast(`+${amount} XP: ${reason}`, {
        icon: '⚡',
        style: { borderRadius: '10px', background: '#0f172a', color: '#f8fafc', border: '1px solid #1e293b' }
      });
      return { ...prev, xp: newXp };
    });
  };

  const unlockMedal = (medalId) => {
    setState(prev => {
      if (prev.unlockedMedals.includes(medalId)) return prev;
      const medal = ACHIEVEMENTS.find(m => m.id === medalId);
      if (medal) {
        toast.success(`Achievement Unlocked: ${medal.name}!`, {
          icon: '🏆',
          duration: 4000,
          style: { borderRadius: '10px', background: '#0f172a', color: '#f8fafc', border: '1px solid #06b6d4' }
        });
      }
      return { ...prev, unlockedMedals: [...prev.unlockedMedals, medalId] };
    });
  };

  const checkAchievements = (currentState) => {
    const flatTopics = getFlatTopics();
    const st = currentState || state;
    
    const checkSectionComplete = (sectionId) => {
      const items = flatTopics.filter(t => t.sectionId === sectionId);
      return items.length > 0 && items.every(t => st.tasks[t.id]?.completed);
    };

    const checkModuleComplete = (moduleId) => {
      const items = flatTopics.filter(t => t.moduleId === moduleId);
      return items.length > 0 && items.every(t => st.tasks[t.id]?.completed);
    };

    // First Step
    if (Object.values(st.tasks).some(t => t.completed)) unlockMedal('first_step');
    // Streaks
    if (st.streak >= 3) unlockMedal('consistent_learner');
    if (st.streak >= 10) unlockMedal('unstoppable');
    // Python Starter
    if (checkSectionComplete('python')) unlockMedal('python_starter');
    // SQL Ninja
    if (checkSectionComplete('mysql')) unlockMedal('sql_ninja');
    // Hive Master
    if (checkModuleComplete('bd_mod3')) unlockMedal('hive_master');
    // RDD Explorer (Assuming Spark RDD is part of bd_mod4)
    if (st.tasks['sp_rdd']?.completed) unlockMedal('rdd_explorer');
    // Spark Pro
    if (checkModuleComplete('bd_mod4')) unlockMedal('spark_pro');
    // Big Data Engineer
    if (checkSectionComplete('bigdata')) unlockMedal('big_data_engineer');
    // AWS Explorer
    if (checkSectionComplete('aws')) unlockMedal('aws_explorer');
    // Project Champion
    if (st.tasks['kf_proj']?.completed && st.tasks['kf_proj']?.notes?.length > 5) unlockMedal('project_champion');

    // Interview Ready (90% weighted progress)
    const stats = calculateStats(st);
    if (stats.weightedProgress >= 90) unlockMedal('interview_ready');
  };

  const updateTask = (taskId, updates) => {
    setState(prev => {
      const existing = prev.tasks[taskId] || { completed: false, notes: '', timeSpent: 0, difficulty: 'Medium' };
      const becomingComplete = !existing.completed && updates.completed;
      
      let newXp = prev.xp;
      if (becomingComplete) {
        newXp += 10;
        toast(`+10 XP: Topic Completed`, { icon: '⚡', style: { borderRadius: '10px', background: '#0f172a', color: '#f8fafc', border: '1px solid #1e293b' } });
      }

      const newState = {
        ...prev,
        xp: newXp,
        tasks: {
          ...prev.tasks,
          [taskId]: { ...existing, ...updates }
        }
      };

      // Check module completion bonus? Harder to easily check synchronously here without looping, 
      // but medal unlock takes care of the gamification aspect reliably.
      
      return newState;
    });
  };

  const addDailyTask = (dateStr, text) => {
    setState(prev => {
      const existingDay = prev.dailyPlanner[dateStr] || [];
      return {
        ...prev,
        dailyPlanner: {
          ...prev.dailyPlanner,
          [dateStr]: [...existingDay, { id: Date.now().toString(), text, completed: false }]
        }
      };
    });
  };

  const toggleDailyTask = (dateStr, taskId) => {
    setState(prev => {
      const existingDay = prev.dailyPlanner[dateStr] || [];
      const updatedDay = existingDay.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
      
      // Check if 3 tasks completed today
      const completedCount = updatedDay.filter(t => t.completed).length;
      if (completedCount === 3 && existingDay.filter(t => t.completed).length === 2) {
        toast(`+30 XP: Daily Target Met!`, { icon: '🎯', style: { borderRadius: '10px', background: '#0f172a', color: '#f8fafc', border: '1px solid #1e293b' } });
        return {
          ...prev,
          xp: prev.xp + 30,
          dailyPlanner: { ...prev.dailyPlanner, [dateStr]: updatedDay }
        };
      }

      return {
        ...prev,
        dailyPlanner: { ...prev.dailyPlanner, [dateStr]: updatedDay }
      };
    });
  };

  const deleteDailyTask = (dateStr, taskId) => {
    setState(prev => ({
      ...prev,
      dailyPlanner: {
        ...prev.dailyPlanner,
        [dateStr]: (prev.dailyPlanner[dateStr] || []).filter(t => t.id !== taskId)
      }
    }));
  };

  const calculateStats = (currentState) => {
    const flatTopics = getFlatTopics();
    const st = currentState;
    const total = flatTopics.length;
    const completedIds = Object.keys(st.tasks).filter(id => st.tasks[id].completed);
    const completed = completedIds.length;
    
    const sectionProgress = {
      python: { completed: 0, total: 0 },
      mysql: { completed: 0, total: 0 },
      bigdata: { completed: 0, total: 0, hiveCompleted: 0, hiveTotal: 0, sparkCompleted: 0, sparkTotal: 0 },
      aws: { completed: 0, total: 0 },
    };

    flatTopics.forEach(t => {
      if (sectionProgress[t.sectionId]) {
        sectionProgress[t.sectionId].total++;
        if (st.tasks[t.id]?.completed) sectionProgress[t.sectionId].completed++;
        
        // Track Hive individually
        if (t.moduleId === 'bd_mod3') {
           sectionProgress.bigdata.hiveTotal++;
           if (st.tasks[t.id]?.completed) sectionProgress.bigdata.hiveCompleted++;
        }
        // Track Spark individually
        if (t.moduleId === 'bd_mod4') {
           sectionProgress.bigdata.sparkTotal++;
           if (st.tasks[t.id]?.completed) sectionProgress.bigdata.sparkCompleted++;
        }
      }
    });

    // Weighted Progress logic (SQL: 30%, Spark: 30%, Hive: 15%, Python: 10%, AWS: 15%)
    const pct = (c, t) => t > 0 ? (c / t) : 0;
    
    const wSql = pct(sectionProgress.mysql.completed, sectionProgress.mysql.total) * 30;
    const wSpark = pct(sectionProgress.bigdata.sparkCompleted, sectionProgress.bigdata.sparkTotal) * 30;
    const wHive = pct(sectionProgress.bigdata.hiveCompleted, sectionProgress.bigdata.hiveTotal) * 15;
    const wPython = pct(sectionProgress.python.completed, sectionProgress.python.total) * 10;
    const wAws = pct(sectionProgress.aws.completed, sectionProgress.aws.total) * 15;

    const weightedProgress = Math.round(wSql + wSpark + wHive + wPython + wAws);

    let readinessStatus = "Beginner";
    if (weightedProgress >= 90) readinessStatus = "Interview Ready";
    else if (weightedProgress >= 70) readinessStatus = "Almost Ready";
    else if (weightedProgress >= 30) readinessStatus = "Improving";

    return { 
      total, 
      completed, 
      sectionProgress, 
      streak: st.streak,
      weightedProgress,
      readinessStatus,
      xp: st.xp,
      level: getLevel(st.xp),
      levelProgress: getLevelProgress(st.xp),
      unlockedMedals: st.unlockedMedals || []
    };
  };

  const getStats = () => calculateStats(state);

  return {
    state,
    updateTask,
    addDailyTask,
    toggleDailyTask,
    deleteDailyTask,
    getStats
  };
}
