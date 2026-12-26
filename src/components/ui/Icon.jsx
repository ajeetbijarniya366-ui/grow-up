import {
  BookOpen,
  Brain,
  CandlestickChart,
  ChartCandlestick,
  Landmark,
  LineChart,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';

const ICONS = {
  BookOpen,
  Brain,
  CandlestickChart,
  ChartCandlestick,
  Landmark,
  LineChart,
  ShieldCheck,
  TrendingUp,
  Users,
};

export default function Icon({ name, className = 'h-6 w-6', strokeWidth = 1.8 }) {
  const Component = ICONS[name] || LineChart;
  return <Component className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
