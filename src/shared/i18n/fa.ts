/**
 * Persian (Farsi) translations for سامانه رصد گذشته
 * Complete UI translation configuration
 */

export const fa = {
  // App name and branding
  appName: 'سامانه رصد گذشته',
  appNameShort: 'رصد گذشته',
  appSlogan: 'داشبورد اطلاعات ژئوپلیتیک',
  operationName: 'عملیات خشم حماسی / شیر غران',

  // Metadata
  meta: {
    title: 'سامانه رصد گذشته - داشبورد اطلاعات ژئوپلیتیک زنده',
    description: 'سامانه رصد گذشته یک داشبورد اطلاعاتی متن‌باز برای ردیابی رویدادها، بازیگران، سیگنال‌ها، خلاصه‌ها و تحلیل نقشه است.',
  },

  // Navigation
  nav: {
    overview: 'نمای کلی',
    events: 'رویدادها',
    actors: 'بازیگران',
    signals: 'سیگنال‌ها',
    brief: 'خلاصه',
    map: 'نقشه',
    data: 'داده‌ها',
    browse: 'مرور',
    api: 'رابط برنامه‌نویسی',
    settings: 'تنظیمات',
    dashboard: 'داشبورد',
    stories: 'روایت‌ها',
    more: 'بیشتر',
  },

  // Common labels
  common: {
    live: 'زنده',
    ongoing: 'در حال انجام',
    day: 'روز',
    days: 'روز',
    allDays: 'همه روزها',
    utc: 'ساعت جهانی',
    updated: 'به‌روزرسانی',
    filters: 'فیلترها',
    back: 'بازگشت',
    viewAll: 'مشاهده همه',
    search: 'جستجو',
    loading: 'در حال بارگذاری...',
    error: 'خطا',
    retry: 'تلاش مجدد',
    close: 'بستن',
    clear: 'پاک کردن',
    select: 'انتخاب',
    noResults: 'نتیجه‌ای یافت نشد',
    support: 'حمایت',
    star: 'ستاره',
    supportServerCosts: 'حمایت از هزینه سرور',
  },

  // Status labels
  status: {
    critical: 'بحرانی',
    high: 'بالا',
    standard: 'معمولی',
    low: 'پایین',
    verified: 'تأیید شده',
    unverified: 'تأیید نشده',
    breaking: 'فوری',
    ongoing: 'در حال انجام',
    active: 'فعال',
    inactive: 'غیرفعال',
  },

  // Header specific
  header: {
    intelDashboard: 'داشبورد اطلاعات',
    classification: 'غیرمحرمانه // تحلیلی',
  },

  // Dashboard/Overview
  dashboard: {
    editLayout: 'ویرایش چیدمان',
    editing: 'در حال ویرایش',
    presets: {
      default: 'پیش‌فرض',
      preset2: 'چیدمان ۲',
      preset3: 'چیدمان ۳',
      custom: 'سفارشی',
    },
    reset: 'بازنشانی',
    dragToResize: 'برای تغییر اندازه بکشید',
    widget: 'ابزارک',
    addToColumn: 'افزودن به ستون',
    newColumn: 'ستون جدید',
  },

  // Widgets
  widgets: {
    situation: 'خلاصه وضعیت',
    latest: 'آخرین رویدادها',
    actors: 'موقعیت بازیگران',
    signals: 'سیگنال‌های میدانی',
    map: 'نقشه اطلاعاتی',
    keyfacts: 'نکات کلیدی',
    casualties: 'تلفات',
    commanders: 'فرماندهان',
    predictions: 'بازار پیش‌بینی',
    brief: 'خلاصه روزانه',
  },

  // Widget links
  widgetLinks: {
    viewAll: 'مشاهده همه',
    dossiers: 'پرونده‌ها',
    allSignals: 'همه سیگنال‌ها',
    fullMap: 'نقشه کامل',
    allMarkets: 'همه بازارها',
    fullBrief: 'خلاصه کامل',
  },

  // Key Facts / Summary Bar
  keyFacts: {
    title: 'نکات کلیدی',
    operations: 'عملیات',
  },

  // Events
  events: {
    title: 'رویدادها',
    eventLog: 'گزارش رویدادها',
    eventDetail: 'جزئیات رویداد',
    report: 'گزارش',
    signals: 'سیگنال‌ها',
    backToFeed: 'بازگشت به فید',
    eventsCount: 'رویداد',
    filters: 'فیلترها',
    severity: {
      critical: 'بحرانی',
      high: 'بالا',
      standard: 'معمولی',
    },
    types: {
      airstrike: 'حمله هوایی',
      missile: 'موشک',
      drone: 'پهپاد',
      ground: 'زمینی',
      naval: 'دریایی',
      cyber: 'سایبری',
      diplomatic: 'دیپلماتیک',
      economic: 'اقتصادی',
      other: 'سایر',
    },
    verifiedOnly: 'فقط تأیید شده',
    selectEvent: 'یک رویداد انتخاب کنید',
  },

  // Actors
  actors: {
    title: 'بازیگران',
    selectActor: 'یک بازیگر انتخاب کنید',
    tabs: {
      intel: 'اطلاعات',
      signals: 'سیگنال‌ها',
      leadership: 'رهبری',
      military: 'نظامی',
    },
    activityLevel: 'سطح فعالیت',
    stance: 'موضع',
    assessment: 'ارزیابی',
    capabilities: 'توانمندی‌ها',
    alliances: 'اتحادها',
    recentActions: 'اقدامات اخیر',
  },

  // Signals
  signals: {
    title: 'سیگنال‌های میدانی',
    subtitle: 'عملیات خشم حماسی',
    curated: 'گردآوری شده',
    significance: {
      breaking: 'فوری',
      high: 'اهمیت بالا',
      standard: 'معمولی',
    },
    accountTypes: {
      military: 'نظامی',
      government: 'دولتی',
      journalist: 'خبرنگار',
      analyst: 'تحلیلگر',
      official: 'رسمی',
    },
    pharosOnly: 'فقط یادداشت‌های سامانه',
    verifiedOnly: 'فقط تأیید شده',
    noSignals: 'سیگنالی با فیلترهای فعلی یافت نشد',
    signalsCount: 'سیگنال',
    lastUpdated: 'آخرین به‌روزرسانی',
  },

  // Brief
  brief: {
    title: 'خلاصه اطلاعاتی روزانه',
    classification: 'غیرمحرمانه // تحلیلی',
    sections: {
      executiveSummary: 'خلاصه اجرایی',
      keyDevelopments: 'تحولات کلیدی',
      situationByActor: 'وضعیت بر اساس بازیگر',
      economicImpact: 'تأثیر اقتصادی',
      outlook: 'چشم‌انداز',
      sources: 'منابع',
    },
    date: 'تاریخ',
    asOf: 'تا ساعت',
    dayOfOperations: 'روز عملیات',
  },

  // Map
  map: {
    title: 'نقشه اطلاعاتی',
    filters: 'فیلترها',
    layers: 'لایه‌ها',
    timeline: 'خط زمانی',
    stories: 'روایت‌ها',
    controls: 'کنترل‌ها',
    legend: 'راهنما',
    storyDetail: 'جزئیات روایت',
    eventDetail: 'جزئیات رویداد',
  },

  // Settings
  settings: {
    title: 'تنظیمات',
    backToDashboard: 'داشبورد',
    description: 'مدیریت ترجیحات مرورگر، مقیاس رابط کاربری و رفتار اعلان‌ها.',
    appearance: {
      title: 'ظاهر',
      uiScale: 'مقیاس رابط کاربری',
      compact: 'فشرده',
      default: 'پیش‌فرض',
      large: 'بزرگ',
    },
    notifications: {
      title: 'اعلان‌ها',
      enable: 'فعال‌سازی اعلان‌ها',
      description: 'دریافت اعلان‌ها برای رویدادهای مهم',
    },
  },

  // Chat / Intel Assistant
  chat: {
    title: 'دستیار اطلاعاتی',
    placeholder: 'سوال خود را بپرسید...',
    welcome: 'دستیار اطلاعاتی سامانه رصد',
    welcomeDesc: 'درباره رویدادها، بازیگران، سیگنال‌ها یا هر اطلاعاتی در پایگاه داده سوال بپرسید.',
    loadingSession: 'در حال بارگذاری جلسه قبلی...',
    clearChat: 'پاک کردن گفتگو',
    stopGenerating: 'توقف تولید',
    send: 'ارسال',
  },

  // Browse / Landing
  browse: {
    openSourceIntel: 'اطلاعات متن‌باز',
    heroTitle: 'داشبورد اطلاعات جنگ زنده',
    heroDescription: 'سامانه رصد گذشته یک داشبورد اطلاعاتی متن‌باز برای ردیابی رویدادها در زمان واقعی است. بیش از ۳۰ منبع از رسانه‌های غربی، ایرانی، اسرائیلی، عربی، روسی و چینی از طریق خط پردازش هوش مصنوعی به نقشه‌های تعاملی، خلاصه‌های روزانه و امتیاز تشدید تبدیل می‌شوند.',
    openDashboard: 'باز کردن داشبورد',
    viewOnGithub: 'مشاهده در گیت‌هاب',
    whatYouCanTrack: 'قابلیت‌های ردیابی',
    capabilities: {
      interactiveMap: {
        title: 'نقشه تعاملی جنگ',
        description: 'هر حمله هوایی، پرتاب موشک و حرکت نیرو روی نقشه ترسیم شده است. بر اساس روز، شدت یا بازیگر فیلتر کنید.',
      },
      eventTimeline: {
        title: 'خط زمانی رویدادها',
        description: 'حملات هوایی، اقدامات دیپلماتیک، گزارش‌های میدانی. هر رویداد بر اساس شدت با بازیگران درگیر و لینک منابع امتیازدهی شده.',
      },
      aiBriefs: {
        title: 'خلاصه‌های اطلاعاتی هوش مصنوعی',
        description: 'یک خط پردازش هوش مصنوعی به طور مداوم رویدادهای ورودی را پردازش کرده و گزارش وضعیت تولید می‌کند. تحولات کلیدی، ریسک‌های تشدید و تحلیل سناریو.',
      },
      actorIntel: {
        title: 'اطلاعات بازیگران',
        description: 'پروفایل برای هر جناح اصلی. ایران، اسرائیل، حزب‌الله، حوثی‌ها، فرماندهی مرکزی آمریکا، ناتو و بیشتر. توانمندی‌ها، اتحادها، اقدامات اخیر و موضع فعلی.',
      },
      osintSignals: {
        title: 'سیگنال‌های متن‌باز',
        description: 'پست‌های منتخب از تحلیلگران، خبرنگاران و حساب‌های رسمی. بر اساس اهمیت امتیازدهی و بر اساس روز گروه‌بندی شده.',
      },
      rssMonitor: {
        title: 'مانیتور خبری',
        description: 'بیش از ۳۰ فید از رویترز تا پرس‌تی‌وی. رسانه‌های غربی، ایرانی، اسرائیلی، عربی، روسی و چینی. یک مکان به جای ۳۰ تب.',
      },
      escalationScoring: {
        title: 'امتیاز تشدید',
        description: 'هوش مصنوعی امتیاز تشدید روزانه از ۰ تا ۱۰۰ را بر اساس شدت رویداد، فراوانی و رفتار بازیگر محاسبه می‌کند.',
      },
      economicIndicators: {
        title: 'شاخص‌های اقتصادی',
        description: 'قیمت نفت، نرخ ارز و داده‌های بازار مرتبط با جنگ. ردیابی تأثیر تحریم‌ها و اختلال منطقه‌ای.',
      },
    },
    howItWorks: 'نحوه کار',
    whoItsFor: 'برای چه کسانی',
    faq: 'سوالات متداول',
    openSource: 'متن‌باز',
  },

  // Footer / Legal
  footer: {
    privacy: 'حریم خصوصی',
    cookies: 'کوکی‌ها',
    terms: 'شرایط',
    cookieSettings: 'تنظیمات کوکی',
  },

  // Time
  time: {
    justNow: 'همین الان',
    minutesAgo: 'دقیقه پیش',
    hoursAgo: 'ساعت پیش',
    daysAgo: 'روز پیش',
    weeksAgo: 'هفته پیش',
  },

  // Errors
  errors: {
    eventsNotLoaded: 'رویدادها بارگذاری نشدند.',
    signalsNotLoaded: 'سیگنال‌ها بارگذاری نشدند.',
    somethingWentWrong: 'مشکلی پیش آمد.',
    tryAgain: 'لطفاً دوباره تلاش کنید.',
  },

  // Economic
  economic: {
    title: 'شاخص‌های اقتصادی',
    oilPrice: 'قیمت نفت',
    currency: 'نرخ ارز',
    markets: 'بازارها',
  },

  // Predictions
  predictions: {
    title: 'بازار پیش‌بینی',
    probability: 'احتمال',
    volume: 'حجم',
    change: 'تغییر',
    allMarkets: 'همه بازارها',
  },

  // News/RSS
  news: {
    title: 'اخبار',
    timeline: 'خط زمانی',
    allFeeds: 'همه فیدها',
    perspectives: 'دیدگاه‌ها',
  },

  // Data section
  data: {
    title: 'داده‌ها',
    economics: 'اقتصاد',
    news: 'اخبار',
    perspectives: 'دیدگاه‌ها',
    predictions: 'پیش‌بینی‌ها',
  },
} as const;

export type TranslationKey = keyof typeof fa;
