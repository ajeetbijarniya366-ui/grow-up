/**
 * Central configuration for GROW UP.
 *
 * 👉 REPLACE `telegramUrl` with your real Telegram channel or invite link
 *    before publishing. Every "Join Telegram" button on the page reads
 *    from this single value.
 * 👉 REPLACE `email` with your real contact email address.
 */
export const SITE = {
  name: 'GROW UP',
  telegramUrl: 'https://t.me/+REPLACE_WITH_YOUR_TELEGRAM_INVITE',
  email: 'hello@growup.example.com',
  domain: 'https://growup.example.com',
  riskDisclaimer:
    'Stock market investments are subject to market risks. GROW UP provides educational information only and does not guarantee profits or returns. Always do your own research before making financial decisions.',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Learning', href: '#learning' },
  { label: 'Sessions', href: '#sessions' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];
