'use client';

import Link from 'next/link';

import { Button } from '@/components/ui/button';

import { trackNavigationClicked } from '@/shared/lib/analytics';
import { useAnalyticsLayoutMode } from '@/shared/hooks/use-analytics-layout-mode';

import { GITHUB_URL } from '@/data/external-links';

export function Hero() {
  const layoutMode = useAnalyticsLayoutMode();

  return (
    <section className="px-5 pt-16 pb-12 max-w-3xl mx-auto">
      <p className="label mb-4">اطلاعات متن‌باز</p>

      <h1 className="text-[32px] sm:text-[42px] font-bold text-[var(--t1)] leading-[1.3] tracking-tight mb-4">
        داشبورد اطلاعات زنده سامانه رصد گذشته
      </h1>

      <p className="text-[length:var(--text-subhead)] sm:text-base text-[var(--t2)] leading-[1.9] max-w-xl mb-8">
        سامانه رصد گذشته یک داشبورد اطلاعاتی متن‌باز برای ردیابی رویدادها در زمان واقعی است.
        بیش از ۳۰ منبع از رسانه‌های غربی، ایرانی، اسرائیلی، عربی، روسی و چینی
        از طریق خط پردازش هوش مصنوعی به نقشه‌های تعاملی، خلاصه‌های روزانه و
        امتیاز تشدید تبدیل می‌شوند.
      </p>

      <div className="flex items-center gap-3">
        <Button
          size="sm"
          asChild
          className="bg-[var(--blue)] text-[var(--bg-app)] font-bold hover:bg-[var(--blue-l)]"
        >
          <Link
            href="/dashboard"
            onClick={() => trackNavigationClicked({
              component: 'hero_cta',
              cta_variant: 'primary',
              destination_path: '/dashboard',
              layout_mode: layoutMode,
              pathname: '/browse',
              surface: 'browse_landing',
            })}
          >
            باز کردن داشبورد ←
          </Link>
        </Button>
        <Button
          size="sm"
          asChild
          className="bg-[var(--t1)] text-[var(--bg-app)] font-bold hover:bg-[var(--t2)]"
        >
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            مشاهده در گیت‌هاب
          </a>
        </Button>
      </div>
    </section>
  );
}
