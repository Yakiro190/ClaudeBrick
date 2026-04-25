'use client';

import { ReactNode } from 'react';
import { StackProvider } from '@/components/providers/stack-provider';

export function AppProviders({ children }: { children: ReactNode }) {
  return <StackProvider>{children}</StackProvider>;
}
