// Widget & layout types

export type WidgetKey =
  | 'situation' | 'latest' | 'actors' | 'signals' | 'map'
  | 'keyfacts' | 'casualties' | 'commanders' | 'predictions' | 'brief';

export type Column = {
  id: string;
  widgets: WidgetKey[];
};

export const ALL_WIDGET_KEYS: WidgetKey[] = [
  'situation', 'latest', 'actors', 'signals', 'map',
  'keyfacts', 'casualties', 'commanders', 'predictions', 'brief',
];

export const WIDGET_LABELS: Record<WidgetKey, string> = {
  situation:   'خلاصه وضعیت',
  latest:      'آخرین رویدادها',
  actors:      'موقعیت بازیگران',
  signals:     'سیگنال‌های میدانی',
  map:         'نقشه اطلاعاتی',
  keyfacts:    'نکات کلیدی',
  casualties:  'تلفات',
  commanders:  'فرماندهان',
  predictions: 'بازار پیش‌بینی',
  brief:       'خلاصه روزانه',
};

// Presets

export type PresetId = 'analyst' | 'commander' | 'executive';

export type WorkspaceLayout = { columns: Column[] };

type PresetDefinition = {
  label: string;
  description: string;
  columns: Column[];
  columnSizes: Record<string, number>;
};

export const PRESETS: Record<PresetId, PresetDefinition> = {
  analyst: {
    label: 'پیش‌فرض',
    description: 'چیدمان نقشه‌محور با جریان زنده رویدادها',
    columns: [
      { id: 'col-a', widgets: ['map'] },
      { id: 'col-b', widgets: ['latest'] },
    ],
    columnSizes: { 'col-a': 70, 'col-b': 30 },
  },
  commander: {
    label: 'چیدمان ۲',
    description: 'تمرکز عملیاتی با نقشه، تلفات و رهبران کلیدی',
    columns: [
      { id: 'col-a', widgets: ['map'] },
      { id: 'col-b', widgets: ['latest', 'casualties'] },
      { id: 'col-c', widgets: ['commanders', 'keyfacts'] },
    ],
    columnSizes: { 'col-a': 33.3, 'col-b': 33.3, 'col-c': 33.4 },
  },
  executive: {
    label: 'چیدمان ۳',
    description: 'خلاصه سطح بالا با پیش‌بینی‌ها و نکات کلیدی',
    columns: [
      { id: 'col-a', widgets: ['brief'] },
      { id: 'col-b', widgets: ['predictions', 'keyfacts'] },
      { id: 'col-c', widgets: ['situation'] },
    ],
    columnSizes: { 'col-a': 33.3, 'col-b': 33.3, 'col-c': 33.4 },
  },
};
