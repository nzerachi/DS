import type { ReactNode } from 'react';

// TODO: Implement AvatarGroup
//
// Token pipeline (non-interactive — semantic tokens):
//   Stacked row of Avatar components with overlap.
//   Overflow counter uses surface/content tokens.
//
// Key tokens to consume:
//   --surface-00              background behind avatar stack (ring separator)
//   --border-00               ring between stacked avatars
//   --content-02              overflow count text color
//   --surface-01              overflow count bubble background

interface AvatarItem {
  src?:     string;
  alt?:     string;
  initial?: string;
}

interface AvatarGroupProps {
  avatars?:   AvatarItem[];
  max?:       number;
  size?:      'sm' | 'base' | 'lg';
  children?:  ReactNode;
  className?: string;
}

export default function AvatarGroup(_props: AvatarGroupProps): null {
  return null;
}
