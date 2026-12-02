'use client';

import React from 'react';
import { DevOSAppShell } from '@/components/layout/DevOSAppShell';

export default function TerminalRouteLayout({ children }: { children: React.ReactNode }) {
  return <DevOSAppShell>{children}</DevOSAppShell>;
}
