import type { ReactNode } from 'react';

// TODO: Implement Footer
//
// Token pipeline (non-interactive — semantic tokens):
//   Footer shell uses surface/border semantic tokens.
//   Links and interactive elements should compose Button or Link components.
//
// Key tokens to consume:
//   --surface-01              footer background
//   --border-00               top border / divider
//   --content-02              footer text color
//   --content-01              footer link color

interface FooterProps {
  theme?:     'light' | 'dark';
  semantic?:  'theme' | 'inverse';
  children?:  ReactNode;
  className?: string;
}

export default function Footer(_props: FooterProps): null {
  return null;
}
