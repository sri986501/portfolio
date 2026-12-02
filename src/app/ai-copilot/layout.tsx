'use client';

import React from 'react';
import { DevOSAppShell } from '@/components/layout/DevOSAppShell';

export default function AICopilotLayout({ children }: { children: React.ReactNode }) {
  return <DevOSAppShell>{children}</DevOSAppShell>;
}
