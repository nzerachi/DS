import type { ReactNode } from 'react';

// TODO: Implement Logo
//
// Token pipeline (non-interactive — semantic tokens):
//   Apply brand color tokens for logo mark and wordmark.
//
// Key tokens to consume:
//   --content-priority        primary logo mark color (via brand pipeline)
//   --surface-00              background behind logo (when contained)
//   --content-00              wordmark text color

interface LogoProps {
  variant?:   'mark' | 'wordmark' | 'full';
  size?:      'sm' | 'base' | 'lg' | 'xl';
  theme?:     'light' | 'dark';
  children?:  ReactNode;
  className?: string;
}

export default function Logo(_props: LogoProps): null {
  return null;
}
