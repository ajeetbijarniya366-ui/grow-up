import { SITE } from '../config/site.js';
import publishedContent from './admin-content.json';
import {
  FAQS,
  LEARNING_MODULES,
  LEARNING_OUTCOMES,
  LIVE_SESSIONS,
  MARKET_CATEGORIES,
  MARKET_UPDATES,
  TICKER_ITEMS,
} from './content.js';

const BASE_CONTENT = {
  telegramUrl: SITE.telegramUrl,
  email: SITE.email,
  riskDisclaimer: SITE.riskDisclaimer,
  announcement: {
    enabled: false,
    text: 'New: Weekly live learning sessions are now open for all members.',
  },
  heroSubtitle:
    'Understand NIFTY, BANK NIFTY and the Stock Market with structured learning and market insights.',
  telegramCtaTitle: 'Start Your Market Learning Journey Today',
  telegramCtaDescription: 'Connect with our community and explore stock market education.',
  categories: MARKET_CATEGORIES,
  outcomes: LEARNING_OUTCOMES,
  modules: LEARNING_MODULES,
  sessions: LIVE_SESSIONS,
  faqs: FAQS,
  ticker: TICKER_ITEMS,
  updates: MARKET_UPDATES,
};

export const PUBLISHED = publishedContent && typeof publishedContent === 'object' ? publishedContent : {};
export const PUBLISHED_SNAPSHOT = JSON.stringify(PUBLISHED);

/** Built-in site content = code defaults + anything published from the admin panel. */
export const DEFAULT_CONTENT = { ...BASE_CONTENT, ...PUBLISHED };
