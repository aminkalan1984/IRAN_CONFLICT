import { publicAppUrl } from '@/shared/lib/env';

export const SITE_URL = publicAppUrl;

export const OG_IMAGE_PATH = '/og-image-1200x630.jpg';

export const BROWSE_POLL = 4 * 60_000;

export const BROWSE_SECTIONS = [
  { label: 'رویدادها', href: '/browse/events' },
  { label: 'بازیگران', href: '/browse/actors' },
  { label: 'خلاصه‌ها', href: '/browse/brief' },
  { label: 'روایت‌ها', href: '/browse/stories' },
] as const;
