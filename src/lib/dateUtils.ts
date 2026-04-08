import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  format,
} from "date-fns";

export type CalendarDay = {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isHoliday?: { name: string };
};

// Holiday map (MM-DD) — Hindu festivals (2026 approximate dates) + India national days + global
// Note: Most Hindu festivals use the lunar calendar so Gregorian dates shift each year.
const HOLIDAYS: Record<string, string> = {
  // January
  "01-01": "🎊 New Year's Day",
  "01-11": "🙏 Saphala Ekadashi",
  "01-12": "🧘 National Youth Day (Vivekananda Jayanti)",
  "01-13": "🔥 Lohri",
  "01-14": "🪁 Makar Sankranti / Pongal / Uttarayan",
  "01-23": "🇮🇳 Netaji Subhas Chandra Bose Jayanti",
  "01-25": "🌕 Paush Purnima",
  "01-26": "🇮🇳 Republic Day",
  "01-29": "🕉️ Pausha Putrada Ekadashi",

  // February
  "02-06": "🌼 Vasant Panchami / Saraswati Puja",
  "02-14": "❤️ Valentine's Day / Jaya Ekadashi",
  "02-19": "⚔️ Chhatrapati Shivaji Maharaj Jayanti",
  "02-20": "🌕 Magha Purnima",
  "02-26": "🕉️ Maha Shivaratri",
  "02-28": "🔬 National Science Day",

  // March
  "03-02": "🌃 Phalguna Amavasya",
  "03-04": "🌈 Holika Dahan",
  "03-05": "🌈 Holi",
  "03-08": "👩 International Women's Day",
  "03-19": "🌸 Gudi Padwa / Ugadi / Chaitra Navratri begins",
  "03-22": "💧 World Water Day / Ram Navami",
  "03-29": "🐒 Hanuman Jayanti",

  // April
  "04-01": "🤡 April Fool's Day",
  "04-05": "📖 National Maritime Day",
  "04-13": "🌾 Baisakhi / Vaisakhi / Vishu",
  "04-14": "🌱 Dr. Ambedkar Jayanti / Tamil New Year",
  "04-22": "🌍 Earth Day",
  "04-29": "✨ Akshaya Tritiya",

  // May
  "05-01": "🛠️ International Labour Day / Maharashtra Day",
  "05-04": "⚔️ Star Wars Day",
  "05-07": "🎶 Rabindranath Tagore Jayanti",
  "05-12": "🌕 Buddha Purnima",
  "05-23": "🌊 Vat Savitri Vrat",

  // June
  "06-05": "🌿 World Environment Day",
  "06-11": "🏛️ Ganga Dussehra",
  "06-21": "🧘 International Yoga Day",
  "06-26": "🚩 Rath Yatra (Puri)",

  // July
  "07-01": "🩺 National Doctors' Day",
  "07-10": "🌕 Guru Purnima / Ashadha Purnima",
  "07-11": "🌏 World Population Day",
  "07-27": "🐍 Nag Panchami",

  // August
  "08-07": "🏹 National Handloom Day",
  "08-09": "🪢 Raksha Bandhan",
  "08-12": "🐘 World Elephant Day",
  "08-15": "🇮🇳 Independence Day",
  "08-16": "🦚 Janmashtami (Krishna Jayanti)",
  "08-17": "🦚 Nandotsav",
  "08-26": "🐘 Ganesh Chaturthi",
  "08-29": "🏑 National Sports Day (Dhyan Chand Jayanti)",

  // September
  "09-04": "🐘 Ganesh Visarjan (Anant Chaturdashi)",
  "09-05": "📚 Teachers' Day (Dr. Radhakrishnan Jayanti)",
  "09-13": "🌕 Bhadrapada Purnima",
  "09-14": "📝 Hindi Diwas",
  "09-24": "🌅 Mahalaya Amavasya / Pitru Paksha ends",
  "09-25": "📖 Antyodaya Diwas / Sharad Navratri begins",

  // October
  "10-02": "🕊️ Gandhi Jayanti",
  "10-04": "🔥 Durga Ashtami",
  "10-05": "🌺 Maha Navami",
  "10-06": "⚔️ Dussehra / Vijaya Dashami",
  "10-15": "🚀 Dr. APJ Abdul Kalam Remembrance Day",
  "10-20": "🌓 Karva Chauth",
  "10-24": "🌕 Valmiki Jayanti",
  "10-29": "🪔 Dhanteras",
  "10-30": "🌟 Diwali / Lakshmi Puja",
  "10-31": "🗻 Govardhan Puja / National Unity Day (Sardar Patel Jayanti)",

  // November
  "11-01": "👫 Bhai Dooj",
  "11-02": "☀️ Chhath Puja (Kharna)",
  "11-03": "🌅 Chhath Puja (Sanjha Arghya)",
  "11-04": "🌄 Chhath Puja (Usha Arghya)",
  "11-05": "🌕 Kartik Purnima / Dev Deepawali",
  "11-09": "🏛️ National Legal Services Day",
  "11-14": "🧒 Children's Day (Nehru Jayanti)",
  "11-19": "👩‍🦺 National Integration Day (Indira Gandhi Jayanti)",
  "11-21": "🌿 Tulsi Vivah / Dev Uthani Ekadashi",

  // December
  "12-01": "🎗️ World AIDS Day",
  "12-04": "⚓ Indian Navy Day",
  "12-05": "🌕 Margashirsha Purnima",
  "12-16": "⚔️ Vijay Diwas",
  "12-22": "📐 National Mathematics Day (Ramanujan Jayanti)",
  "12-24": "🎄 Christmas Eve",
  "12-25": "🎅 Christmas Day",
  "12-31": "🎆 New Year's Eve",
};

export function getCalendarDays(currentDate: Date): CalendarDay[] {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // week starts Monday
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: startDate, end: endDate });
  const today = new Date();

  return days.map((day) => {
    const key = format(day, "MM-dd");
    const holidayName = HOLIDAYS[key];
    return {
      date: day,
      isCurrentMonth: isSameMonth(day, monthStart),
      isToday: isSameDay(day, today),
      isHoliday: holidayName ? { name: holidayName } : undefined,
    };
  });
}
