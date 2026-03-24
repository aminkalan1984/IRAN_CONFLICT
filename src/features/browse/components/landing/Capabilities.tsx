const CAPABILITIES = [
  {
    title: 'نقشه تعاملی جنگ',
    description:
      'هر حمله هوایی، پرتاب موشک و حرکت نیرو روی نقشه ترسیم شده است. بر اساس روز، شدت یا بازیگر فیلتر کنید.',
  },
  {
    title: 'خط زمانی رویدادها',
    description:
      'حملات هوایی، اقدامات دیپلماتیک، گزارش‌های میدانی. هر رویداد بر اساس شدت با بازیگران درگیر و لینک منابع امتیازدهی شده.',
  },
  {
    title: 'خلاصه‌های اطلاعاتی هوش مصنوعی',
    description:
      'یک خط پردازش هوش مصنوعی به طور مداوم رویدادهای ورودی را پردازش کرده و گزارش وضعیت تولید می‌کند. تحولات کلیدی، ریسک‌های تشدید و تحلیل سناریو.',
  },
  {
    title: 'اطلاعات بازیگران',
    description:
      'پروفایل برای هر جناح اصلی. ایران، اسرائیل، حزب‌الله، حوثی‌ها، فرماندهی مرکزی آمریکا، ناتو و بیشتر. توانمندی‌ها، اتحادها، اقدامات اخیر و موضع فعلی.',
  },
  {
    title: 'سیگنال‌های متن‌باز',
    description:
      'پست‌های منتخب از تحلیلگران، خبرنگاران و حساب‌های رسمی. بر اساس اهمیت امتیازدهی و بر اساس روز گروه‌بندی شده.',
  },
  {
    title: 'مانیتور خبری',
    description:
      'بیش از ۳۰ فید از رویترز تا پرس‌تی‌وی. رسانه‌های غربی، ایرانی، اسرائیلی، عربی، روسی و چینی. یک مکان به جای ۳۰ تب.',
  },
  {
    title: 'امتیاز تشدید',
    description:
      'هوش مصنوعی امتیاز تشدید روزانه از ۰ تا ۱۰۰ را بر اساس شدت رویداد، فراوانی و رفتار بازیگر محاسبه می‌کند.',
  },
  {
    title: 'شاخص‌های اقتصادی',
    description:
      'قیمت نفت، نرخ ارز و داده‌های بازار مرتبط با جنگ. ردیابی تأثیر تحریم‌ها و اختلال منطقه‌ای.',
  },
] as const;

function CapabilityCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="p-4 border border-[var(--bd)] bg-[var(--bg-1)]">
      <h3 className="text-xs font-bold text-[var(--t1)] tracking-wide mb-2">
        {title}
      </h3>
      <p className="text-xs text-[var(--t2)] leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export function Capabilities() {
  return (
    <section className="px-5 py-12 max-w-3xl mx-auto">
      <h2 className="section-title mb-6">قابلیت‌های ردیابی</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {CAPABILITIES.map((cap) => (
          <CapabilityCard
            key={cap.title}
            title={cap.title}
            description={cap.description}
          />
        ))}
      </div>
    </section>
  );
}
