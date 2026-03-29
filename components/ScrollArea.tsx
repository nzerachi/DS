import type { ReactNode } from 'react';

// TODO: Implement ScrollArea
//
// Token pipeline (non-interactive — semantic tokens):
//   A scrollable container with token-styled overflow scrollbars.
//   Compose with the Scrollbar component for custom scrollbar styling.
//
// Key tokens to consume:
//   --surface-00              scroll area background
//   --border-01               optional inset border
//   --rounded-sm              container border-radius

interface ScrollAreaProps {
  height?:    string;
  maxHeight?: string;
  overflow?:  'auto' | 'scroll' | 'hidden';
  children?:  ReactNode;
  className?: string;
}

export default function ScrollArea(_props: ScrollAreaProps): null {
  return null;
}
