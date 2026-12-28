import { useEffect, useState } from 'react';

const DAYS = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
};
const IST_OFFSET_MS = 330 * 60_000;

function nextSessionTimestamp(day, time) {
  const dayIndex = DAYS[String(day || '').trim().toLowerCase()];
  const match = String(time || '').match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (dayIndex === undefined || !match) return null;

  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === 'PM') hours += 12;
  const minutes = Number(match[2]);

  const istNow = new Date(Date.now() + IST_OFFSET_MS);
  const year = istNow.getUTCFullYear();
  const month = istNow.getUTCMonth();
  const date = istNow.getUTCDate();
  const currentDay = istNow.getUTCDay();
  const currentMinutes = istNow.getUTCHours() * 60 + istNow.getUTCMinutes();

  let daysAhead = (dayIndex - currentDay + 7) % 7;
  if (daysAhead === 0 && hours * 60 + minutes <= currentMinutes) daysAhead = 7;

  return Date.UTC(year, month, date + daysAhead, hours, minutes) - IST_OFFSET_MS;
}

function formatRemaining(target, now) {
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const mins = Math.floor((diff % 3_600_000) / 60_000);
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${Math.max(1, mins)}m`;
}

export default function useSessionCountdown(day, time) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const target = nextSessionTimestamp(day, time);
  return target === null ? null : formatRemaining(target, now);
}
