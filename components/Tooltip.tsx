import type { ReactNode } from 'react';

// TODO: Implement Tooltip
//
// Token pipeline (non-interactive — inverted semantic tokens):
//   Tooltip bubble uses high-contrast inverted tokens for legibility.
//
// Key tokens to consume:
//   --surface-04              tooltip bubble background (high contrast / inverted)
//   --content-00              tooltip text (high contrast on dark surface)
//   --border-04               bubble border
//   --rounded-xs              tooltip border-radius

interface TooltipProps {
  content?:   ReactNode;
  side?:      'top' | 'bottom' | 'left' | 'right';
  delay?:     number;
  disabled?:  boolean;
  children?:  ReactNode;
  className?: string;
}

export default function Tooltip(_props: TooltipProps): null {
  return null;
}
