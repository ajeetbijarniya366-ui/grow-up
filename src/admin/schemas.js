import { ICON_NAMES } from '../components/ui/iconNames.js';

export const ICON_OPTIONS = ICON_NAMES.map((name) => ({ value: name, label: name }));

export const ACCENT_OPTIONS = [
  { value: 'gold', label: 'Gold' },
  { value: 'green', label: 'Green' },
  { value: 'blue', label: 'Blue' },
];

export const TONE_OPTIONS = [
  { value: 'gold', label: 'Gold' },
  { value: 'green', label: 'Green' },
];

export function uid(prefix = 'item') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function linesToArray(value) {
  return String(value || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export function arrayToLines(value) {
  return Array.isArray(value) ? value.join('\n') : '';
}

export const COLLECTIONS = [
  {
    key: 'updates',
    title: 'Latest Updates & Notes',
    singular: 'Update',
    description: 'Fresh educational notes and announcements shown on the home page. Appears live as soon as you save.',
    prefix: 'update',
    itemTitle: (item) => item.title || 'Untitled update',
    itemMeta: (item) => [item.tag, item.date].filter(Boolean).join(' · '),
    create: () => ({
      id: uid('update'),
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      tag: 'MARKET NOTE',
      title: '',
      description: '',
    }),
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'tag', label: 'Tag', type: 'text', placeholder: 'MARKET NOTE' },
      { name: 'date', label: 'Date', type: 'text', placeholder: '28 Dec 2026' },
      { name: 'description', label: 'Short Summary', type: 'textarea', required: true },
    ],
  },
  {
    key: 'modules',
    title: 'Learning Modules',
    singular: 'Module',
    description: 'Cards shown in the Learning Modules section. "Learn More" opens the syllabus.',
    prefix: 'module',
    itemTitle: (item) => item.title || 'Untitled module',
    itemMeta: (item) => [item.number, item.duration].filter(Boolean).join(' · '),
    create: () => ({
      id: uid('module'),
      icon: 'BookOpen',
      number: String(Date.now()).slice(-2),
      title: '',
      description: '',
      duration: 'Self-paced',
      syllabus: [],
    }),
    fields: [
      { name: 'title', label: 'Module Title', type: 'text', required: true, placeholder: 'e.g. Options Basics' },
      { name: 'number', label: 'Display Number', type: 'text', placeholder: '07' },
      { name: 'icon', label: 'Icon', type: 'select', options: ICON_OPTIONS },
      { name: 'duration', label: 'Duration / Tag', type: 'text', placeholder: 'Self-paced' },
      { name: 'description', label: 'Short Description', type: 'textarea', required: true },
      { name: 'syllabus', label: 'Syllabus Topics (one per line)', type: 'lines' },
    ],
  },
  {
    key: 'sessions',
    title: 'Live Learning Sessions',
    singular: 'Session',
    description: 'Weekly or special live sessions shown in the Sessions section.',
    prefix: 'session',
    itemTitle: (item) => item.title || 'Untitled session',
    itemMeta: (item) => [item.day, item.time, item.badge].filter(Boolean).join(' · '),
    create: () => ({
      id: uid('session'),
      badge: 'LIVE',
      day: 'Friday',
      time: '6:30 PM IST',
      title: '',
      description: '',
      topics: [],
    }),
    fields: [
      { name: 'title', label: 'Session Title', type: 'text', required: true },
      { name: 'badge', label: 'Badge', type: 'text', placeholder: 'WEEKLY' },
      { name: 'day', label: 'Day', type: 'text', placeholder: 'Monday' },
      { name: 'time', label: 'Time', type: 'text', placeholder: '6:30 PM IST' },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'topics', label: 'Topic Tags (one per line)', type: 'lines' },
    ],
  },
  {
    key: 'faqs',
    title: 'Frequently Asked Questions',
    singular: 'FAQ',
    description: 'Questions and answers in the FAQ accordion.',
    prefix: 'faq',
    itemTitle: (item) => item.question || 'Untitled question',
    itemMeta: () => '',
    create: () => ({ question: '', answer: '' }),
    fields: [
      { name: 'question', label: 'Question', type: 'text', required: true },
      { name: 'answer', label: 'Answer', type: 'textarea', required: true },
    ],
  },
  {
    key: 'categories',
    title: 'Market Categories',
    singular: 'Category',
    description: 'The three (or more) focus cards under "What We Cover".',
    prefix: 'category',
    itemTitle: (item) => item.title || 'Untitled category',
    itemMeta: (item) => item.eyebrow || '',
    create: () => ({
      id: uid('category'),
      icon: 'LineChart',
      eyebrow: 'NEW PATH',
      title: '',
      description: '',
      highlights: [],
      accent: 'gold',
    }),
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'eyebrow', label: 'Eyebrow Label', type: 'text', placeholder: 'STAY INFORMED' },
      { name: 'icon', label: 'Icon', type: 'select', options: ICON_OPTIONS },
      { name: 'accent', label: 'Accent Color', type: 'select', options: ACCENT_OPTIONS },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'highlights', label: 'Highlights (one per line)', type: 'lines' },
    ],
  },
  {
    key: 'ticker',
    title: 'Ticker Strip',
    singular: 'Ticker Item',
    description: 'Short scrolling educational labels just below the hero.',
    prefix: 'ticker',
    itemTitle: (item) => item.symbol || 'Untitled ticker',
    itemMeta: (item) => [item.value, item.change].filter(Boolean).join(' · '),
    create: () => ({ symbol: '', value: '', change: '', tone: 'gold' }),
    fields: [
      { name: 'symbol', label: 'Symbol / Label', type: 'text', required: true, placeholder: 'NIFTY 50' },
      { name: 'value', label: 'Pill Text', type: 'text', placeholder: 'Educational View' },
      { name: 'change', label: 'Trailing Text', type: 'text', placeholder: 'Index Basics' },
      { name: 'tone', label: 'Tone', type: 'select', options: TONE_OPTIONS },
    ],
  },
];
