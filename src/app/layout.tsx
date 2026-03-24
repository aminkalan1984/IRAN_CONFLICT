import type { Metadata, Viewport } from 'next';

import { Toaster } from '@/components/ui/sonner';

import { SITE_URL } from '@/features/browse/constants';
import { CookieConsentProvider } from '@/shared/components/privacy/CookieConsentProvider';

import { QueryProvider } from '@/shared/lib/query-provider';
import { ReduxProvider } from '@/shared/state/redux-provider';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'سامانه رصد گذشته',
  title: {
    default: 'سامانه رصد گذشته - داشبورد اطلاعات ژئوپلیتیک زنده',
    template: '%s | سامانه رصد گذشته',
  },
  description: 'سامانه رصد گذشته یک داشبورد اطلاعاتی متن‌باز برای ردیابی رویدادها، بازیگران، سیگنال‌ها، خلاصه‌ها و تحلیل نقشه است.',
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'سامانه رصد گذشته',
    title: 'سامانه رصد گذشته - داشبورد اطلاعات ژئوپلیتیک زنده',
    description: 'سامانه رصد گذشته یک داشبورد اطلاعاتی متن‌باز برای ردیابی رویدادها، بازیگران، سیگنال‌ها، خلاصه‌ها و تحلیل نقشه است.',
    images: [
      {
        url: '/og-image-1200x630.jpg',
        width: 1200,
        height: 630,
        alt: 'داشبورد اطلاعاتی سامانه رصد گذشته',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'سامانه رصد گذشته - داشبورد اطلاعات ژئوپلیتیک زنده',
    description: 'سامانه رصد گذشته یک داشبورد اطلاعاتی متن‌باز برای ردیابی رویدادها، بازیگران، سیگنال‌ها، خلاصه‌ها و تحلیل نقشه است.',
    images: ['/og-image-1200x630.jpg'],
  },
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="font-sans">
        <CookieConsentProvider>
          <ReduxProvider>
            <QueryProvider>
              {children}
              <Toaster theme="dark" position="bottom-left" />
            </QueryProvider>
          </ReduxProvider>
        </CookieConsentProvider>
      </body>
    </html>
  );
}
