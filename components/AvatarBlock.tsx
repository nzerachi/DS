import type { ReactNode } from 'react';

// TODO: Implement AvatarBlock
//
// Token pipeline (non-interactive — semantic tokens):
//   Combines Avatar with a label/sub-label text pair.
//   Avatar uses the Avatar token pipeline. Text slots use content tokens.
//
// Key tokens to consume:
//   --content-01              primary label color
//   --content-02              secondary / sub-label color
//   --gap-sm                  gap between avatar and text block

interface AvatarBlockProps {
  src?:       string;
  alt?:       string;
  label?:     string;
  sublabel?:  string;
  size?:      'sm' | 'base' | 'lg';
  children?:  ReactNode;
  className?: string;
}

export default function AvatarBlock(_props: AvatarBlockProps): null {
  return null;
}
