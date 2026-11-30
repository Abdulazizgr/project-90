// APEX OS / PERSONAL MANAGEMENT SYSTEM
// Data Models & Clean Seed Generator

export const TIMEZONE = 'Africa/Addis_Ababa';

export const getLocalDateString = (date = new Date()): string => {
  // Return YYYY-MM-DD in Africa/Addis_Ababa timezone
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date);
};

export const getLocalTimeString = (date = new Date()): string => {
  // Return hh:mm AM/PM in Africa/Addis_Ababa timezone (12-hour format)
  return new Intl.DateTimeFormat('en-US', {
    timeZone: TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).format(date);
};

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  order: number;
}

export interface RoutineStep {
  id: string;
  title: string;
  durationMinutes?: number;
}

export interface Routine {
  id: string;
  name: string;
  title?: string;
  categoryId: string;
  startTime: string; // "05:00"
  endTime: string; // "05:45"
  durationMinutes: number; // calculated automatically
  assignedDays: string[]; // ['mon', 'tue', ...] or ['daily']
  days?: string[]; // compatibility
  template?: 'gym' | 'non_gym' | 'sunday' | 'custom' | 'all';
  description?: string;
  notes?: string;
  active: boolean;
  color?: string;
  icon?: string;
  target?: string;
  steps?: RoutineStep[];
}

export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'not_started' | 'in_progress' | 'completed' | 'cancelled';

export interface Task {
  id: string;
  title: string;
  description?: string;
  categoryId: string;
  priority: TaskPriority;
  plannedDate: string; // YYYY-MM-DD
  startTime?: string; // "09:00"
  deadline?: string; // "12:00"
  status: TaskStatus;
  notes?: string;
  completedAt?: string;
  createdAt: string;
}

export interface TimeEntry {
  id: string;
  activityName: string;
  categoryId: string;
  startTime: string; // "08:30"
  endTime: string; // "12:30"
  durationMinutes: number;
  date: string; // YYYY-MM-DD
  isPlanned: boolean; // planned vs actual
  notes?: string;
  crossesMidnight?: boolean;
}

export interface DailyReflection {
  date: string; // YYYY-MM-DD
  mood: 'great' | 'good' | 'normal' | 'tough';
  q1_well: string; // What went well today?
  q2_failed: string; // What did not go as planned?
  q3_learned: string; // What did I learn?
  q4_improve: string; // What should I improve tomorrow?
  q5_priority: string; // What is tomorrow's most important priority?
  savedAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: string;
  category: string;
  categoryId?: string;
  isCustom?: boolean;
  unlockedAt?: string;
}

export interface Challenge {
  id: string;
  name: string; // e.g. "Apex OS"
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  totalDurationDays: number; // e.g. 90
  currentDay: number;
  status: 'active' | 'completed' | 'planning';
}

export type TransactionType = 'income' | 'expense';
export type ExpenseType = 'personal' | 'company';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  expenseType?: ExpenseType; // personal vs company (reimbursable)
  category: string;
  date: string; // YYYY-MM-DD
  reimbursed?: boolean; // For company expenses
  reimbursedAt?: string;
  notes?: string;
  createdAt: string;
}

export interface Profile {
  name: string;
  email: string;
  password?: string;
  avatarUrl?: string;
  challengeGoal?: string;
  timezone?: string;
  soundEnabled?: boolean;
  theme?: 'dark' | 'light';
  currency?: string;
  biometricsEnabled?: boolean;
  autoLockOnExit?: boolean;
}

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'spiritual',
    name: 'Spiritual',
    icon: '🕌',
    color: '#10b981',
    description: 'Fajr, 5 daily prayers on time, Quran recitation, and spiritual mindfulness',
    order: 1
  },
  {
    id: 'career',
    name: 'Career & RHIZAN',
    icon: '💼',
    color: '#6366f1',
    description: 'RHIZAN ERP development, deliverables, architecture, and professional work',
    order: 2
  },
  {
    id: 'learning',
    name: 'Learning',
    icon: '🧠',
    color: '#3b82f6',
    description: 'Technical learning, programming mastery, algorithms, and skill development',
    order: 3
  },
  {
    id: 'english',
    name: 'English',
    icon: '🗣️',
    color: '#06b6d4',
    description: 'Spoken English, active listening, communication fluency, and vocabulary',
    order: 4
  },
  {
    id: 'fitness',
    name: 'Fitness',
    icon: '💪',
    color: '#f59e0b',
    description: 'Gym workouts, running, walking, strength training, and physical vitality',
    order: 5
  },
  {
    id: 'personal',
    name: 'Personal',
    icon: '👤',
    color: '#a855f7',
    description: 'Reading, typing practice, personal responsibilities, and environment order',
    order: 6
  },
  {
    id: 'sleep',
    name: 'Sleep & Rest',
    icon: '🌙',
    color: '#64748b',
    description: 'Quality night sleep, physical recovery, scheduled breaks, and rest',
    order: 7
  }
];

export const calculateMinutesBetween = (startTime: string, endTime: string): number => {
  if (!startTime || !endTime) return 0;
  const [sh, sm] = startTime.split(':').map(Number);
  const [eh, em] = endTime.split(':').map(Number);
  let startMinutes = sh * 60 + sm;
  let endMinutes = eh * 60 + em;
  if (endMinutes < startMinutes) {
    // Crosses midnight (e.g. 23:00 to 06:30)
    endMinutes += 24 * 60;
  }
  return Math.max(0, endMinutes - startMinutes);
};

export const PRAYER_ROUTINES: Routine[] = [
  {
    id: 'rt_fajr',
    name: 'Fajr Prayer & Quran',
    title: 'Fajr Prayer & Quran',
    categoryId: 'spiritual',
    startTime: '05:00',
    endTime: '05:40',
    durationMinutes: 40,
    assignedDays: ['daily'],
    description: 'Fajr prayer in congregation, Sunnah, and morning Quran Tilawat',
    active: true,
    steps: [
      { id: 'st_f1', title: 'Fajr prayer with Khushu in congregation', durationMinutes: 25 },
      { id: 'st_f2', title: 'Sunnah prayer & Quran Tilawat', durationMinutes: 15 }
    ]
  },
  {
    id: 'rt_dhuhr',
    name: 'Dhuhr Prayer',
    title: 'Dhuhr Prayer',
    categoryId: 'spiritual',
    startTime: '12:30',
    endTime: '13:00',
    durationMinutes: 30,
    assignedDays: ['daily'],
    description: 'Dhuhr prayer in congregation, Sunnah prayers, and midday Dhikr',
    active: true,
    steps: [
      { id: 'st_d1', title: 'Sunnah prayers & Wudu renewal', durationMinutes: 10 },
      { id: 'st_d2', title: 'Dhuhr Salah in congregation & Dhikr', durationMinutes: 20 }
    ]
  },
  {
    id: 'rt_asr',
    name: 'Asr Prayer',
    title: 'Asr Prayer',
    categoryId: 'spiritual',
    startTime: '15:45',
    endTime: '16:15',
    durationMinutes: 30,
    assignedDays: ['daily'],
    description: 'Asr prayer on time with Khushu and congregation',
    active: true,
    steps: [
      { id: 'st_a1', title: 'Asr Salah with Khushu in congregation', durationMinutes: 20 },
      { id: 'st_a2', title: 'Post-prayer Dhikr & Istighfar', durationMinutes: 10 }
    ]
  },
  {
    id: 'rt_maghrib',
    name: 'Maghrib Prayer',
    title: 'Maghrib Prayer',
    categoryId: 'spiritual',
    startTime: '18:15',
    endTime: '18:45',
    durationMinutes: 30,
    assignedDays: ['daily'],
    description: 'Maghrib prayer at sunset, Sunnah, and congregational Salah',
    active: true,
    steps: [
      { id: 'st_m1', title: 'Maghrib Salah in congregation', durationMinutes: 20 },
      { id: 'st_m2', title: '2 Rakat Sunnah & Dhikr', durationMinutes: 10 }
    ]
  },
  {
    id: 'rt_isha',
    name: 'Isha & Witr Prayer',
    title: 'Isha & Witr Prayer',
    categoryId: 'spiritual',
    startTime: '19:45',
    endTime: '20:30',
    durationMinutes: 45,
    assignedDays: ['daily'],
    description: 'Isha prayer in congregation, Witr prayer, and nighttime contemplation',
    active: true,
    steps: [
      { id: 'st_i1', title: 'Isha Salah in congregation', durationMinutes: 25 },
      { id: 'st_i2', title: 'Shaf\'a, Witr prayer & Night Quran recitation', durationMinutes: 20 }
    ]
  }
];

export const ADHKAR_ROUTINES: Routine[] = [
  {
    id: 'rt_morning_adhkar',
    name: 'Morning Adhkar (أذكار الصباح)',
    title: 'Morning Adhkar (أذكار الصباح)',
    categoryId: 'spiritual',
    startTime: '05:40',
    endTime: '06:10',
    durationMinutes: 30,
    assignedDays: ['daily'],
    description: 'Authentic prophetic morning remembrances, Ayat al-Kursi, Mu\'awwidhat, and Sayyid al-Istighfar',
    active: true,
    steps: [
      { id: 'st_ma_1', title: 'Ayat al-Kursi & Surahs Al-Ikhlas, Al-Falaq, An-Nas (3x)', durationMinutes: 10 },
      { id: 'st_ma_2', title: 'Sayyid al-Istighfar & Asbahna wa Asbahal Mulku Lillah', durationMinutes: 10 },
      { id: 'st_ma_3', title: 'Subhanallahi wa Bihamdih (100x), La ilaha illallah & Morning Du\'as', durationMinutes: 10 }
    ]
  },
  {
    id: 'rt_evening_adhkar',
    name: 'Evening Adhkar (أذكار المساء)',
    title: 'Evening Adhkar (أذكار المساء)',
    categoryId: 'spiritual',
    startTime: '16:15',
    endTime: '16:45',
    durationMinutes: 30,
    assignedDays: ['daily'],
    description: 'Post-Asr prophetic evening supplications, spiritual protection, and evening Dhikr',
    active: true,
    steps: [
      { id: 'st_ea_1', title: 'Ayat al-Kursi & Mu\'awwidhat (Surah Ikhlas, Falaq, Nas 3x)', durationMinutes: 10 },
      { id: 'st_ea_2', title: 'Amsayna wa Amsal Mulku Lillah & Bismillahilladhi la yadurru (3x)', durationMinutes: 10 },
      { id: 'st_ea_3', title: 'Evening Istighfar, Salawat upon the Prophet & Tasbih', durationMinutes: 10 }
    ]
  }
];

export const CORE_WORK_ROUTINES: Routine[] = [
  // Monday, Wednesday, Friday (Core Work A)
  {
    id: 'rt_core_work_1_a',
    name: 'Core Work 1A',
    title: 'Core Work 1A',
    categoryId: 'career',
    startTime: '06:15',
    endTime: '12:30',
    durationMinutes: 375,
    assignedDays: ['mon', 'wed', 'fri'],
    description: 'First core work block (after Fajr till Dhuhr)',
    active: true,
    steps: [
      { id: 'st_cw1a_1', title: 'Deep focus execution & high-priority deliverables', durationMinutes: 240 },
      { id: 'st_cw1a_2', title: 'Testing, verification & documentation', durationMinutes: 135 }
    ]
  },
  {
    id: 'rt_core_work_2_a',
    name: 'Core Work 2A',
    title: 'Core Work 2A',
    categoryId: 'career',
    startTime: '13:00',
    endTime: '15:45',
    durationMinutes: 165,
    assignedDays: ['mon', 'wed', 'fri'],
    description: 'Second core work block (after Dhuhr till Asr)',
    active: true,
    steps: [
      { id: 'st_cw2a_1', title: 'Technical implementation & problem solving', durationMinutes: 120 },
      { id: 'st_cw2a_2', title: 'Code sync & status review', durationMinutes: 45 }
    ]
  },
  {
    id: 'rt_core_work_3_a',
    name: 'Core Work 3A',
    title: 'Core Work 3A',
    categoryId: 'career',
    startTime: '16:45',
    endTime: '19:45',
    durationMinutes: 180,
    assignedDays: ['mon', 'wed', 'fri'],
    description: 'Third core work block (after Asr till Isha)',
    active: true,
    steps: [
      { id: 'st_cw3a_1', title: 'Architecture, refactoring & review', durationMinutes: 120 },
      { id: 'st_cw3a_2', title: 'Day wrap-up & tomorrow alignment', durationMinutes: 60 }
    ]
  },
  // Tuesday, Thursday, Saturday (Core Work B)
  {
    id: 'rt_core_work_1_b',
    name: 'Core Work 1B',
    title: 'Core Work 1B',
    categoryId: 'career',
    startTime: '06:15',
    endTime: '12:30',
    durationMinutes: 375,
    assignedDays: ['tue', 'thu', 'sat'],
    description: 'First core work block (after Fajr till Dhuhr)',
    active: true,
    steps: [
      { id: 'st_cw1b_1', title: 'Deep focus execution & high-priority deliverables', durationMinutes: 240 },
      { id: 'st_cw1b_2', title: 'Testing, verification & documentation', durationMinutes: 135 }
    ]
  },
  {
    id: 'rt_core_work_2_b',
    name: 'Core Work 2B',
    title: 'Core Work 2B',
    categoryId: 'career',
    startTime: '13:00',
    endTime: '15:45',
    durationMinutes: 165,
    assignedDays: ['tue', 'thu', 'sat'],
    description: 'Second core work block (after Dhuhr till Asr)',
    active: true,
    steps: [
      { id: 'st_cw2b_1', title: 'Technical implementation & problem solving', durationMinutes: 120 },
      { id: 'st_cw2b_2', title: 'Code sync & status review', durationMinutes: 45 }
    ]
  },
  {
    id: 'rt_core_work_3_b',
    name: 'Core Work 3B',
    title: 'Core Work 3B',
    categoryId: 'career',
    startTime: '16:45',
    endTime: '19:45',
    durationMinutes: 180,
    assignedDays: ['tue', 'thu', 'sat'],
    description: 'Third core work block (after Asr till Isha)',
    active: true,
    steps: [
      { id: 'st_cw3b_1', title: 'Architecture, refactoring & review', durationMinutes: 120 },
      { id: 'st_cw3b_2', title: 'Day wrap-up & tomorrow alignment', durationMinutes: 60 }
    ]
  }
];

export const SPIRITUAL_DAILY_ROUTINES: Routine[] = [
  PRAYER_ROUTINES[0], // Fajr (05:00 - 05:40)
  ADHKAR_ROUTINES[0], // Morning Adhkar (05:40 - 06:10)
  PRAYER_ROUTINES[1], // Dhuhr (12:30 - 13:00)
  PRAYER_ROUTINES[2], // Asr (15:45 - 16:15)
  ADHKAR_ROUTINES[1], // Evening Adhkar (16:15 - 16:45)
  PRAYER_ROUTINES[3], // Maghrib (18:15 - 18:45)
  PRAYER_ROUTINES[4]  // Isha (19:45 - 20:30)
];

export const DEFAULT_ROUTINES: Routine[] = [
  SPIRITUAL_DAILY_ROUTINES[0], // Fajr Prayer & Quran (05:00 - 05:40, daily)
  SPIRITUAL_DAILY_ROUTINES[1], // Morning Adhkar (05:40 - 06:10, daily)
  CORE_WORK_ROUTINES[0], // Core Work 1A (06:15 - 12:30, Mon, Wed, Fri)
  CORE_WORK_ROUTINES[3], // Core Work 1B (06:15 - 12:30, Tue, Thu, Sat)
  SPIRITUAL_DAILY_ROUTINES[2], // Dhuhr Prayer (12:30 - 13:00, daily)
  {
    id: 'rt_lunch',
    name: 'Lunch & Midday Recharge',
    title: 'Lunch & Midday Recharge',
    categoryId: 'personal',
    startTime: '13:00',
    endTime: '13:30',
    durationMinutes: 30,
    assignedDays: ['daily'],
    description: 'Mindful nutritious meal and short mental break',
    active: true
  },
  CORE_WORK_ROUTINES[1], // Core Work 2A (13:00 - 15:45, Mon, Wed, Fri)
  CORE_WORK_ROUTINES[4], // Core Work 2B (13:00 - 15:45, Tue, Thu, Sat)
  SPIRITUAL_DAILY_ROUTINES[3], // Asr Prayer (15:45 - 16:15, daily)
  SPIRITUAL_DAILY_ROUTINES[4], // Evening Adhkar (16:15 - 16:45, daily)
  CORE_WORK_ROUTINES[2], // Core Work 3A (16:45 - 19:45, Mon, Wed, Fri)
  CORE_WORK_ROUTINES[5], // Core Work 3B (16:45 - 19:45, Tue, Thu, Sat)
  SPIRITUAL_DAILY_ROUTINES[5], // Maghrib Prayer (18:15 - 18:45, daily)
  SPIRITUAL_DAILY_ROUTINES[6], // Isha & Witr Prayer (19:45 - 20:30, daily)
  {
    id: 'rt_reading_reset',
    name: 'Reading & Night Reset',
    title: 'Reading & Night Reset',
    categoryId: 'personal',
    startTime: '20:30',
    endTime: '21:30',
    durationMinutes: 60,
    assignedDays: ['daily'],
    description: '20 pages non-fiction reading and tomorrow alignment',
    active: true
  },
  {
    id: 'rt_sleep',
    name: 'Night Sleep & Recovery',
    title: 'Night Sleep & Recovery',
    categoryId: 'sleep',
    startTime: '22:30',
    endTime: '05:00',
    durationMinutes: 390,
    assignedDays: ['daily'],
    description: 'Quality sleep restoration, phone charged outside bedroom',
    active: true
  },
  {
    id: 'rt_sunday_retro',
    name: 'Weekly Retrospective & Planning',
    title: 'Weekly Retrospective & Planning',
    categoryId: 'personal',
    startTime: '10:00',
    endTime: '11:30',
    durationMinutes: 90,
    assignedDays: ['sun'],
    description: 'Review weekly report, log insights, and set top priorities for upcoming week',
    active: true
  }
];

export const DEFAULT_TASKS: Task[] = [
  {
    id: 't_init_1',
    title: 'RHIZAN ERP Multi-tenant Security Audit',
    description: 'Verify role-based access control and tenant isolation on API endpoints',
    categoryId: 'career',
    priority: 'high',
    plannedDate: getLocalDateString(),
    startTime: '09:00',
    deadline: '11:00',
    status: 'in_progress',
    notes: 'Focus on middleware checks',
    createdAt: new Date().toISOString()
  },
  {
    id: 't_init_2',
    title: 'English Speaking: Record 3-minute technical summary',
    description: 'Explain distributed caching clearly without filler words',
    categoryId: 'english',
    priority: 'medium',
    plannedDate: getLocalDateString(),
    startTime: '15:30',
    deadline: '16:00',
    status: 'not_started',
    notes: 'Record via phone voice memos',
    createdAt: new Date().toISOString()
  },
  {
    id: 't_init_3',
    title: 'Review System Architecture Chapter 4',
    description: 'High-availability data pipelines and event streaming',
    categoryId: 'learning',
    priority: 'medium',
    plannedDate: getLocalDateString(),
    startTime: '14:00',
    deadline: '15:15',
    status: 'not_started',
    notes: 'Take concise bullet notes',
    createdAt: new Date().toISOString()
  }
];

export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach_3day_consistency',
    title: '3-Day Consistency',
    description: 'Complete all scheduled routines and log time for 3 consecutive days',
    icon: '🌱',
    unlocked: false,
    progress: '0 / 3 Days',
    category: 'Consistency'
  },
  {
    id: 'ach_7day_streak',
    title: '7-Day Streak',
    description: 'Maintain 7 consecutive successful days of routine and task execution',
    icon: '🔥',
    unlocked: false,
    progress: '0 / 7 Days',
    category: 'Consistency'
  },
  {
    id: 'ach_14day_commitment',
    title: '14-Day Commitment',
    description: 'Two full weeks of reliable daily execution and 24h time accounting',
    icon: '⚡',
    unlocked: false,
    progress: '0 / 14 Days',
    category: 'Discipline'
  },
  {
    id: 'ach_30day_consistency',
    title: '30-Day Master Sprint',
    description: 'Unbreakable consistency across 30 days of deliberate self-management',
    icon: '🛡️',
    unlocked: false,
    progress: '0 / 30 Days',
    category: 'Discipline'
  },
  {
    id: 'ach_spiritual_consistency',
    title: 'Spiritual Steadfastness',
    description: 'Complete all 5 daily prayers and Quran routines on time for 7 days',
    icon: '🕌',
    unlocked: false,
    progress: '0 / 7 Days',
    category: 'Spiritual',
    categoryId: 'spiritual'
  },
  {
    id: 'ach_career_execution',
    title: 'RHIZAN Engineering Sprint',
    description: 'Complete 10 high-impact Career & RHIZAN development sessions',
    icon: '💼',
    unlocked: false,
    progress: '0 / 10 Sessions',
    category: 'Career & RHIZAN',
    categoryId: 'career'
  },
  {
    id: 'ach_fitness_discipline',
    title: 'Fitness Discipline',
    description: 'Complete all 3 weekly gym workouts on Tuesday, Thursday, and Saturday',
    icon: '💪',
    unlocked: false,
    progress: '0 / 3 Workouts',
    category: 'Fitness',
    categoryId: 'fitness'
  },
  {
    id: 'ach_learning_streak',
    title: 'Learning Momentum',
    description: 'Log 5+ hours of dedicated technical learning in a single week',
    icon: '🧠',
    unlocked: false,
    progress: '0 / 5 Hours',
    category: 'Learning',
    categoryId: 'learning'
  },
  {
    id: 'ach_english_fluency',
    title: 'English Fluency Momentum',
    description: 'Log 7 consistent days of spoken English & communication practice',
    icon: '🗣️',
    unlocked: false,
    progress: '0 / 7 Days',
    category: 'English',
    categoryId: 'english'
  },
  {
    id: 'ach_personal_mastery',
    title: 'Personal Growth & Order',
    description: 'Complete 7 sessions of personal development, organization, and mindfulness',
    icon: '👤',
    unlocked: false,
    progress: '0 / 7 Sessions',
    category: 'Personal',
    categoryId: 'personal'
  },
  {
    id: 'ach_task_finisher',
    title: 'Task Finisher',
    description: 'Complete 25 planned daily tasks without procrastination',
    icon: '🎯',
    unlocked: false,
    progress: '0 / 25 Tasks',
    category: 'Milestone'
  },
  {
    id: 'ach_weekly_champion',
    title: 'Weekly Champion',
    description: 'Achieve an 85%+ overall routine & task completion rate in Sunday review',
    icon: '👑',
    unlocked: false,
    progress: '0 / 85%',
    category: 'Balance'
  }
];

export const DEFAULT_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx_init_1',
    title: 'Monthly Full-Time Payroll Salary',
    amount: 10000,
    type: 'income',
    category: 'Salary & Payroll',
    date: getLocalDateString(),
    notes: 'Direct monthly payroll deposit',
    createdAt: new Date().toISOString()
  },
  {
    id: 'tx_init_2',
    title: 'Client Lunch & Travel Expenses',
    amount: 450,
    type: 'expense',
    expenseType: 'company',
    category: 'Company Travel & Meetings',
    date: getLocalDateString(),
    reimbursed: false,
    notes: 'Pending finance team reimbursement at end of week',
    createdAt: new Date().toISOString()
  },
  {
    id: 'tx_init_3',
    title: 'Monthly High-Speed Fiber Internet',
    amount: 1200,
    type: 'expense',
    expenseType: 'personal',
    category: 'Utilities & Bills',
    date: getLocalDateString(),
    reimbursed: false,
    notes: 'Personal home utility expense',
    createdAt: new Date().toISOString()
  }
];

export const getCleanUserData = ({ name = 'Abdulaziz', email = 'abdulazizisa579@gmail.com' }: { name?: string; email?: string } = {}) => {
  const todayStr = getLocalDateString();
  const startDate = todayStr;
  const duration = 90; // Default 90-day challenge for Project 90

  // Compute end date: startDate + duration - 1
  const s = new Date(startDate);
  const e = new Date(s);
  e.setDate(s.getDate() + (duration - 1));
  const endDate = getLocalDateString(e);

  return {
    profile: {
      name: name || 'Abdulaziz',
      email: email || 'abdulazizisa579@gmail.com',
      password: 'password',
      avatarUrl: '',
      challengeGoal: 'Master daily discipline, RHIZAN engineering, and healthy life balance',
      timezone: TIMEZONE,
      soundEnabled: true,
      theme: 'dark',
      currency: 'ETB',
      biometricsEnabled: false,
      autoLockOnExit: true
    },
    challenge: {
      id: `ch_project90_${Date.now()}`,
      name: 'Project 90: Personal Management System',
      startDate: startDate,
      endDate: endDate,
      totalDurationDays: duration,
      currentDay: 1,
      status: 'active' as const
    },
    categories: DEFAULT_CATEGORIES,
    routines: DEFAULT_ROUTINES,
    tasks: DEFAULT_TASKS,
    transactions: DEFAULT_TRANSACTIONS,
    routineLogsHistory: {
      [todayStr]: {}
    },
    timeEntriesHistory: {
      [todayStr]: [] as TimeEntry[]
    },
    journalEntries: {} as Record<string, DailyReflection>,
    dayScores: {} as Record<string, number>,
    achievements: DEFAULT_ACHIEVEMENTS,
    onboardingStep: 'completed',
    showGettingStartedGuide: false
  };
};

export const getDemoData = () => getCleanUserData();
export const getInitialData = () => getCleanUserData();
