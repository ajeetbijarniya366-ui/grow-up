import { useEffect, useState } from 'react';

const INITIAL = { members: 0, modules: 0, sessions: 0, updates: 0, lastUpdated: null };

export default function useLiveStats() {
  const [stats, setStats] = useState(INITIAL);

  useEffect(() => {
    let active = true;
    const load = () => {
      fetch('/api/stats', { cache: 'no-store' })
        .then((response) => response.json())
        .then((data) => {
          if (active && data?.ok) setStats(data);
        })
        .catch(() => {});
    };
    load();
    const timer = window.setInterval(load, 60_000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  return stats;
}
