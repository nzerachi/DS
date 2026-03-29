import type { ReactNode } from 'react';

// TODO: Implement Scrollbar
//
// Token pipeline (non-interactive — semantic tokens):
//   Apply surface/border tokens to the scrollbar track and thumb.
//   Use CSS custom properties for scrollbar styling (WebKit + scrollbar-color).
//
// Key tokens to consume:
//   --surface-01              scrollbar track background
//   --surface-02              scrollbar thumb background
//   --border-01               thumb border / hover state
//   --rounded-full            thumb pill shape

interface ScrollbarProps {
  orientation?: 'vertical' | 'horizontal' | 'both';
  size?:        'sm' | 'base' | 'lg';
  children?:    ReactNode;
  className?:   string;
}

export default function Scrollbar(_props: ScrollbarProps): null {
  return null;
}
