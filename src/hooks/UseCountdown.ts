import { useEffect, useRef, useState } from 'react';

// seconds left until endsAt , calls onEnd once when they are over
export default function useCountdown(endsAt: string | undefined, onEnd?: () => void) {
  const [now, setNow] = useState<number>(() => Date.now());
  const onEndRef = useRef(onEnd);
  const secondsLeft = endsAt ? Math.max(0, Math.ceil((new Date(endsAt).getTime() - now) / 1000)) : 0;

  useEffect(() => {
    onEndRef.current = onEnd;
  });

  useEffect(() => {
    if (!endsAt) {
      return;
    }
    const timer = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= new Date(endsAt).getTime()) {
        clearInterval(timer);
        onEndRef.current?.();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [endsAt]);

  return secondsLeft;
}
