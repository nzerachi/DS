import type { ReactNode } from 'react';

// TODO: Implement Separator
//
// Token pipeline (non-interactive — semantic tokens):
//   A thin horizontal or vertical divider line.
//   Apply --border-02 as the fill color, --rounded-full for shape.
//
// Key tokens to consume:
//   --border-02               divider line color (default)
//   --border-01               subtle variant
//   --border-03               emphasis variant
//   --rounded-full            pill end-caps
//   --border-width-sm         default thickness

interface SeparatorProps {
  orientation?: 'horizontal' | 'vertical';
  thickness?:   string;
  children?:    ReactNode;
  className?:   string;
}

export default function Separator(_props: SeparatorProps): null {
  return null;
}
