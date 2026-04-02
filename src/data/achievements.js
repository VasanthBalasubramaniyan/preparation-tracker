export const MEDAL_TIERS = {
  BEGINNER: 'Beginner',
  INTERMEDIATE: 'Intermediate',
  ADVANCED: 'Advanced',
  ELITE: 'Elite'
};

export const ACHIEVEMENTS = [
  // Beginner
  {
    id: 'first_step',
    tier: MEDAL_TIERS.BEGINNER,
    name: 'First Step',
    description: 'Complete your first topic.',
    iconName: 'Medal',
    colorClass: 'text-amber-600',
    bgClass: 'bg-amber-600/10',
    borderClass: 'border-amber-600/30'
  },
  {
    id: 'consistent_learner',
    tier: MEDAL_TIERS.BEGINNER,
    name: 'Consistent Learner',
    description: 'Achieve a 3-day study streak.',
    iconName: 'Flame',
    colorClass: 'text-orange-500',
    bgClass: 'bg-orange-500/10',
    borderClass: 'border-orange-500/30'
  },
  {
    id: 'python_starter',
    tier: MEDAL_TIERS.BEGINNER,
    name: 'Python Starter',
    description: 'Complete all Python topics.',
    iconName: 'FileCode2',
    colorClass: 'text-blue-500',
    bgClass: 'bg-blue-500/10',
    borderClass: 'border-blue-500/30'
  },

  // Intermediate
  {
    id: 'sql_ninja',
    tier: MEDAL_TIERS.INTERMEDIATE,
    name: 'SQL Ninja',
    description: 'Complete all MySQL topics.',
    iconName: 'Database',
    colorClass: 'text-indigo-400',
    bgClass: 'bg-indigo-400/10',
    borderClass: 'border-indigo-400/30'
  },
  {
    id: 'hive_master',
    tier: MEDAL_TIERS.INTERMEDIATE,
    name: 'Hive Master',
    description: 'Complete the entire Hive module.',
    iconName: 'Hexagon',
    colorClass: 'text-yellow-400',
    bgClass: 'bg-yellow-400/10',
    borderClass: 'border-yellow-400/30'
  },
  {
    id: 'rdd_explorer',
    tier: MEDAL_TIERS.INTERMEDIATE,
    name: 'RDD Explorer',
    description: 'Master Spark RDD transformations and actions.',
    iconName: 'Network',
    colorClass: 'text-emerald-400',
    bgClass: 'bg-emerald-400/10',
    borderClass: 'border-emerald-400/30'
  },

  // Advanced
  {
    id: 'spark_pro',
    tier: MEDAL_TIERS.ADVANCED,
    name: 'Spark Pro',
    description: 'Complete all Apache Spark topics.',
    iconName: 'Zap',
    colorClass: 'text-cyan-400',
    bgClass: 'bg-cyan-400/10',
    borderClass: 'border-cyan-400/30'
  },
  {
    id: 'big_data_engineer',
    tier: MEDAL_TIERS.ADVANCED,
    name: 'Big Data Engineer',
    description: 'Complete all Big Data Engineering modules.',
    iconName: 'Server',
    colorClass: 'text-fuchsia-500',
    bgClass: 'bg-fuchsia-500/10',
    borderClass: 'border-fuchsia-500/30'
  },
  {
    id: 'aws_explorer',
    tier: MEDAL_TIERS.ADVANCED,
    name: 'AWS Explorer',
    description: 'Log 5+ entries or complete 5 tasks in AWS Internship.',
    iconName: 'Cloud',
    colorClass: 'text-sky-400',
    bgClass: 'bg-sky-400/10',
    borderClass: 'border-sky-400/30'
  },

  // Elite
  {
    id: 'interview_ready',
    tier: MEDAL_TIERS.ELITE,
    name: 'Interview Ready',
    description: 'Reach 90% overall weighted progress.',
    iconName: 'Award',
    colorClass: 'text-violet-500',
    bgClass: 'bg-violet-500/10',
    borderClass: 'border-violet-500/30'
  },
  {
    id: 'unstoppable',
    tier: MEDAL_TIERS.ELITE,
    name: 'Unstoppable',
    description: 'Achieve a 10-day study streak.',
    iconName: 'Flame',
    colorClass: 'text-red-500',
    bgClass: 'bg-red-500/10',
    borderClass: 'border-red-500/30'
  },
  {
    id: 'project_champion',
    tier: MEDAL_TIERS.ELITE,
    name: 'Project Champion',
    description: 'Complete Spark Streaming Project with detailed notes.',
    iconName: 'Trophy',
    colorClass: 'text-yellow-300',
    bgClass: 'bg-yellow-300/10',
    borderClass: 'border-yellow-300/30'
  }
];
