import { useEffect, useState } from 'react';

export default function useCountdown(A) {
  let [e, t] = useState(() => Date.now());
  useEffect(() => {
    let r = setInterval(() => t(Date.now()), 1000);
    return () => clearInterval(r);
  }, []);
  let n = Math.max(0, new Date(A).getTime() - e);
  return {
    done: n <= 0,
    days: Math.floor(n / 86400000),
    hours: Math.floor(n / 3600000) % 24,
    minutes: Math.floor(n / 60000) % 60,
    seconds: Math.floor(n / 1000) % 60,
  };
}
