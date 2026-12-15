import { useEffect, useState } from 'react';

export default function useAnimatedPresence(isOpen, duration = 220) {
  const [rendered, setRendered] = useState(isOpen);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setShown(true));
      });
      return () => cancelAnimationFrame(raf);
    }

    setShown(false);
    const timer = setTimeout(() => setRendered(false), duration);
    return () => clearTimeout(timer);
  }, [isOpen, duration]);

  return { rendered, shown };
}
