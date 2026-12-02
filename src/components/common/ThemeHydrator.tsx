'use client';

import { useEffect } from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';

export function ThemeHydrator() {
  const { theme } = useDeveloperStore();

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.className = `theme-${theme || 'dark'}`;
    }
  }, [theme]);

  return null;
}
