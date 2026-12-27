import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  Brain,
  CandlestickChart,
  ChartCandlestick,
  Compass,
  Flame,
  GraduationCap,
  Landmark,
  LineChart,
  Newspaper,
  PieChart,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';

const ICONS = {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  Brain,
  CandlestickChart,
  ChartCandlestick,
  Compass,
  Flame,
  GraduationCap,
  Landmark,
  LineChart,
  Newspaper,
  PieChart,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Zap,
};

export default function Icon({ name, className = 'h-6 w-6', strokeWidth = 1.8 }) {
  const Component = ICONS[name] || LineChart;
  return <Component className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
