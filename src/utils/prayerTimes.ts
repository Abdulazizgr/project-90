// Islamic Salah Prayer Times calculation utility (Addis Ababa / East Africa Time UTC+3)

export interface PrayerFeedItem {
  id: string;
  name: string;
  arabicName: string;
  time: string;
  hours: number;
  minutes: number;
  icon: string;
  routineId: string;
  rakats: number;
  description: string;
}

export const FIVE_DAILY_PRAYERS: PrayerFeedItem[] = [
  { 
    id: 'fajr', 
    name: 'Fajr', 
    arabicName: 'الفجر',
    time: '05:00 AM', 
    hours: 5, 
    minutes: 0, 
    icon: '🌅', 
    routineId: 'rt_fajr',
    rakats: 2,
    description: 'Dawn prayer & morning Quran recitation'
  },
  { 
    id: 'dhuhr', 
    name: 'Dhuhr', 
    arabicName: 'الظهر',
    time: '12:30 PM', 
    hours: 12, 
    minutes: 30, 
    icon: '☀️', 
    routineId: 'rt_dhuhr',
    rakats: 4,
    description: 'Midday prayer in congregation & Sunnah'
  },
  { 
    id: 'asr', 
    name: 'Asr', 
    arabicName: 'العصر',
    time: '03:45 PM', 
    hours: 15, 
    minutes: 45, 
    icon: '🌤️', 
    routineId: 'rt_asr',
    rakats: 4,
    description: 'Afternoon prayer & remembrance'
  },
  { 
    id: 'maghrib', 
    name: 'Maghrib', 
    arabicName: 'المغرب',
    time: '06:18 PM', 
    hours: 18, 
    minutes: 18, 
    icon: '🌇', 
    routineId: 'rt_maghrib',
    rakats: 3,
    description: 'Sunset prayer & evening Adhkar'
  },
  { 
    id: 'isha', 
    name: 'Isha', 
    arabicName: 'العشاء',
    time: '07:45 PM', 
    hours: 19, 
    minutes: 45, 
    icon: '🌙', 
    routineId: 'rt_isha',
    rakats: 4,
    description: 'Night prayer, Shaf\'a & Witr'
  }
];

export interface AdhkarFeedItem {
  id: string;
  name: string;
  arabicName: string;
  time: string;
  hours: number;
  minutes: number;
  icon: string;
  routineId: string;
  description: string;
  period: 'morning' | 'evening';
}

export const DAILY_ADHKAR_ITEMS: AdhkarFeedItem[] = [
  {
    id: 'morning_adhkar',
    name: 'Morning Adhkar',
    arabicName: 'أذكار الصباح',
    time: '05:40 AM',
    hours: 5,
    minutes: 40,
    icon: '🌅',
    routineId: 'rt_morning_adhkar',
    period: 'morning',
    description: 'Ayat al-Kursi, Mu\'awwidhat 3x, Sayyid al-Istighfar & morning protection'
  },
  {
    id: 'evening_adhkar',
    name: 'Evening Adhkar',
    arabicName: 'أذكار المساء',
    time: '04:15 PM',
    hours: 16,
    minutes: 15,
    icon: '🌇',
    routineId: 'rt_evening_adhkar',
    period: 'evening',
    description: 'Post-Asr evening supplications, Mu\'awwidhat 3x & spiritual fortress'
  }
];

export const getPrayerTimes = (date = new Date()) => {
  // Approximate standard times for display and countdown
  const baseTimes = [
    { id: 'fajr', name: 'Fajr', time: '05:00 AM', hours: 5, minutes: 0, icon: '🌅', routineId: 'rt_fajr' },
    { id: 'sunrise', name: 'Sunrise', time: '06:15 AM', hours: 6, minutes: 15, icon: '☀️', routineId: '' },
    { id: 'dhuhr', name: 'Dhuhr', time: '12:30 PM', hours: 12, minutes: 30, icon: '☀️', routineId: 'rt_dhuhr' },
    { id: 'asr', name: 'Asr', time: '03:45 PM', hours: 15, minutes: 45, icon: '🌤️', routineId: 'rt_asr' },
    { id: 'maghrib', name: 'Maghrib', time: '06:18 PM', hours: 18, minutes: 18, icon: '🌇', routineId: 'rt_maghrib' },
    { id: 'isha', name: 'Isha', time: '07:45 PM', hours: 19, minutes: 45, icon: '🌙', routineId: 'rt_isha' }
  ];

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  let nextPrayer = null;
  let minutesUntilNext = 0;

  for (let i = 0; i < baseTimes.length; i++) {
    const prayerMin = baseTimes[i].hours * 60 + baseTimes[i].minutes;
    if (prayerMin > currentMinutes) {
      nextPrayer = baseTimes[i];
      minutesUntilNext = prayerMin - currentMinutes;
      break;
    }
  }

  // If after Isha, next is tomorrow's Fajr
  if (!nextPrayer) {
    nextPrayer = baseTimes[0];
    minutesUntilNext = (24 * 60 - currentMinutes) + (baseTimes[0].hours * 60 + baseTimes[0].minutes);
  }

  const hoursUntil = Math.floor(minutesUntilNext / 60);
  const minsUntil = minutesUntilNext % 60;
  const countdownFormatted = hoursUntil > 0 ? `${hoursUntil}h ${minsUntil}m` : `${minsUntil}m`;

  return {
    prayers: baseTimes,
    fivePrayers: FIVE_DAILY_PRAYERS,
    nextPrayer,
    countdownFormatted
  };
};
