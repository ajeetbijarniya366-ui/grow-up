export const TICKER_ITEMS = [
  { symbol: 'NIFTY 50', value: 'Educational View', change: 'Index Basics', tone: 'gold' },
  { symbol: 'BANK NIFTY', value: 'Sector Focus', change: 'Banking Weightage', tone: 'green' },
  { symbol: 'MARKET TREND', value: 'Structure First', change: 'Higher Highs / Lows', tone: 'green' },
  { symbol: 'RISK FIRST', value: 'Capital Protection', change: 'Plan Before Entry', tone: 'gold' },
  { symbol: 'PRICE ACTION', value: 'Read the Chart', change: 'Demand & Supply', tone: 'green' },
];

export const MARKET_CATEGORIES = [
  {
    id: 'insights',
    icon: 'LineChart',
    eyebrow: 'STAY INFORMED',
    title: 'Daily Market Insights',
    description:
      'Clear, jargon-free breakdowns of what moved the market today, key levels to watch and the concepts behind the moves.',
    highlights: ['Pre-market context', 'Closing recaps', 'Concept-led notes'],
    accent: 'gold',
  },
  {
    id: 'indices',
    icon: 'TrendingUp',
    eyebrow: 'INDEX FOCUS',
    title: 'NIFTY & BANK NIFTY',
    description:
      'Understand India’s benchmark indices, their composition, sector drivers and how to read their charts with discipline.',
    highlights: ['Index structure', 'Key support & resistance', 'Volatility awareness'],
    accent: 'green',
  },
  {
    id: 'community',
    icon: 'Users',
    eyebrow: 'LEARN TOGETHER',
    title: 'Trading Education Community',
    description:
      'A focused learning community where questions are welcome, ideas are discussed and every concept is built step by step.',
    highlights: ['Peer discussion', 'Guided study path', 'Live Q&A'],
    accent: 'blue',
  },
];

export const LEARNING_OUTCOMES = [
  'Daily Stock Market Updates',
  'NIFTY & BANK NIFTY Analysis',
  'Market Trends & Trading Insights',
  'Trading Strategies & Risk Management',
  'Technical Analysis Basics',
  'Price Action Concepts',
  'Market Psychology',
  'Risk Management & Capital Protection',
];

export const LEARNING_MODULES = [
  {
    id: 'fundamentals',
    icon: 'BookOpen',
    number: '01',
    title: 'Stock Market Fundamentals',
    description:
      'Build a strong foundation: how markets work, order types, indices, market participants and the language of investing.',
    duration: 'Self-paced',
    syllabus: ['How the Indian equity market works', 'NIFTY, BANK NIFTY & SENSEX explained', 'Orders, charts & market timings', 'Investing vs. trading basics'],
  },
  {
    id: 'technical',
    icon: 'ChartCandlestick',
    number: '02',
    title: 'Technical Analysis',
    description:
      'Learn to read price charts, trends, support and resistance, moving averages and momentum indicators with clarity.',
    duration: 'Self-paced',
    syllabus: ['Trend identification', 'Support, resistance & breakouts', 'Moving averages & volume', 'Introduction to indicators'],
  },
  {
    id: 'candlestick',
    icon: 'CandlestickChart',
    number: '03',
    title: 'Candlestick Patterns',
    description:
      'Decode single and multi-candle formations and understand the market sentiment behind each pattern.',
    duration: 'Self-paced',
    syllabus: ['Anatomy of a candlestick', 'Reversal & continuation patterns', 'Body, wicks & candle size', 'Confirming with context'],
  },
  {
    id: 'indices',
    icon: 'Landmark',
    number: '04',
    title: 'NIFTY & BANK NIFTY',
    description:
      'Explore benchmark index behaviour, sector influence, weightage and how to approach index charts methodically.',
    duration: 'Guided',
    syllabus: ['Index composition & weightage', 'Banking sector drivers', 'Index levels & structure', 'Reading index volatility'],
  },
  {
    id: 'risk',
    icon: 'ShieldCheck',
    number: '05',
    title: 'Risk Management',
    description:
      'Protect your capital first. Learn position sizing, stop-loss logic, risk-reward planning and avoiding overexposure.',
    duration: 'Core module',
    syllabus: ['Risk-reward fundamentals', 'Stop-loss & invalidation', 'Position sizing basics', 'Capital protection rules'],
  },
  {
    id: 'psychology',
    icon: 'Brain',
    number: '06',
    title: 'Trading Psychology',
    description:
      'Understand emotional biases, discipline, patience and how to build a repeatable learning and review process.',
    duration: 'Core module',
    syllabus: ['Fear, greed & FOMO', 'Discipline & journaling', 'Building a process mindset', 'Handling drawdowns'],
  },
];

export const LIVE_SESSIONS = [
  {
    id: 'session-1',
    badge: 'WEEKLY',
    day: 'Monday',
    time: '6:30 PM IST',
    title: 'Market Open & Index Structure',
    description:
      'A guided walkthrough of NIFTY and BANK NIFTY structure, key levels and how to build a calm pre-market plan.',
    topics: ['Index levels', 'Trend context', 'Risk checklist'],
  },
  {
    id: 'session-2',
    badge: 'INTERACTIVE',
    day: 'Wednesday',
    time: '6:30 PM IST',
    title: 'Chart Reading & Price Action Lab',
    description:
      'Learn how to mark support, resistance and candlestick context on live charts, then ask questions in real time.',
    topics: ['Candlestick context', 'Demand & supply zones', 'Live Q&A'],
  },
  {
    id: 'session-3',
    badge: 'FOUNDATION',
    day: 'Saturday',
    time: '11:00 AM IST',
    title: 'Risk, Psychology & Weekly Review',
    description:
      'A beginner-friendly session on capital protection, position sizing and reviewing your learning journal.',
    topics: ['Capital protection', 'Trading journal', 'Discipline habits'],
  },
];

export const MARKET_UPDATES = [
  {
    id: 'update-1',
    date: '28 Dec 2026',
    tag: 'MARKET NOTE',
    title: 'Read index structure before the opening bell',
    description:
      'A calm checklist for understanding NIFTY and BANK NIFTY levels, trend context and risk first — shared with the learning community.',
  },
  {
    id: 'update-2',
    date: '22 Dec 2026',
    tag: 'LEARNING',
    title: 'Candlestick context: one candle never tells the whole story',
    description:
      'Why support, resistance and volume matter more than a single pattern, and how to build a repeatable chart-reading process.',
  },
  {
    id: 'update-3',
    date: '15 Dec 2026',
    tag: 'SESSION RECAP',
    title: 'Discipline, journaling and position sizing',
    description:
      'Key takeaways from our live educational session on protecting capital and reviewing your learning journal every week.',
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Join Our Telegram Community',
    description:
      'Connect with GROW UP on Telegram to receive educational updates, learning notes and session announcements.',
  },
  {
    step: '02',
    title: 'Explore Market Learning Resources',
    description:
      'Start with the fundamentals, then move through structured modules on charts, indices, risk and psychology.',
  },
  {
    step: '03',
    title: 'Learn, Practice and Improve Your Knowledge',
    description:
      'Review concepts regularly, join live sessions and build a disciplined, research-driven approach to the markets.',
  },
];

export const FAQS = [
  {
    question: 'What is GROW UP?',
    answer:
      'GROW UP is an educational platform dedicated to helping people understand stock market concepts, market analysis and trading fundamentals. We share structured learning material, market insights and community sessions focused on education — not investment advice.',
  },
  {
    question: 'Is this platform suitable for beginners?',
    answer:
      'Yes. Our content is designed to start from the basics and build gradually. If you are new to NIFTY, BANK NIFTY or chart reading, the fundamentals modules and beginner-friendly live sessions give you a clear starting point.',
  },
  {
    question: 'What topics will I learn?',
    answer:
      'You will learn stock market fundamentals, daily market updates, NIFTY and BANK NIFTY analysis, technical analysis basics, candlestick patterns, price action, market trends, trading psychology and risk management & capital protection.',
  },
  {
    question: 'How can I join the Telegram community?',
    answer:
      'Click any "Join Telegram" button on this page to open the GROW UP Telegram channel. Once inside, you can explore the pinned learning resources and stay updated on upcoming educational sessions.',
  },
  {
    question: 'Are live learning sessions available?',
    answer:
      'Yes. We host live educational sessions covering market structure, chart reading, risk management and psychology. Session schedules and topics are announced in the Telegram community so you can join in real time.',
  },
  {
    question: 'Does GROW UP guarantee trading profits?',
    answer:
      'No. GROW UP provides educational information only and never guarantees profits or returns. Stock market investments are subject to market risks, and every financial decision should be based on your own research and risk tolerance.',
  },
];

export const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'Last updated: December 2026',
    sections: [
      {
        heading: 'Information we collect',
        body: 'When you use our contact form, we receive the name, email address and message you choose to submit. We do not collect trading credentials or financial account details.',
      },
      {
        heading: 'How we use it',
        body: 'Your information is used only to respond to your enquiry and improve our educational content. We do not sell or rent your personal details to third parties.',
      },
      {
        heading: 'Third-party platforms',
        body: 'Joining our Telegram community takes you to Telegram, which has its own privacy policy and data practices outside our control.',
      },
      {
        heading: 'Your choices',
        body: 'You may request deletion of any contact details you have shared with us by emailing our contact address listed on this page.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    intro: 'Last updated: December 2026',
    sections: [
      {
        heading: 'Educational purpose only',
        body: 'All material published by GROW UP — including articles, charts, session recordings and community discussions — is for educational and informational purposes only.',
      },
      {
        heading: 'No investment advice',
        body: 'Nothing shared by GROW UP constitutes buy or sell recommendations, portfolio advice or a solicitation to trade. You are solely responsible for your own financial decisions.',
      },
      {
        heading: 'Community conduct',
        body: 'Members are expected to be respectful, avoid spam and refrain from posting misleading claims or promotional content in the learning community.',
      },
      {
        heading: 'Content updates',
        body: 'We may update, revise or remove learning material at any time to keep our educational resources accurate and relevant.',
      },
    ],
  },
  risk: {
    title: 'Risk Disclosure',
    intro: 'Please read carefully before making any financial decision.',
    sections: [
      {
        heading: 'Market risk',
        body: 'Stock market investments are subject to market risks. Prices can fluctuate significantly due to economic, sectoral, regulatory and global factors, and past performance is not indicative of future results.',
      },
      {
        heading: 'No guaranteed outcomes',
        body: 'GROW UP provides educational information only and does not guarantee profits or returns. Trading and investing can result in partial or complete loss of capital.',
      },
      {
        heading: 'Do your own research',
        body: 'Always do your own research, assess your risk tolerance and consult a SEBI-registered investment adviser before acting on any financial decision.',
      },
    ],
  },
};
