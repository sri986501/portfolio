'use client';

import React from 'react';
import { DevOSAppShell } from '@/components/layout/DevOSAppShell';

export default function KnowledgeGraphLayout({ children }: { children: React.ReactNode }) {
  return <DevOSAppShell>{children}</DevOSAppShell>;
}
