import type { ReactNode } from 'react';

// TODO: Implement Sections
//
// Token pipeline (non-interactive — semantic tokens):
//   Page section wrapper with configurable background and spacing.
//
// Key tokens to consume:
//   --surface-00              default section background
//   --surface-01              alternate / shaded section background
//   --border-01               optional section border
//   --content-00              section heading color
//   --content-01              section body text color

interface SectionsProps {
  variant?:   'default' | 'alternate' | 'contained';
  padding?:   'none' | 'sm' | 'base' | 'lg' | 'xl';
  theme?:     'light' | 'dark';
  semantic?:  'theme' | 'inverse';
  children?:  ReactNode;
  className?: string;
}

export default function Sections(_props: SectionsProps): null {
  return null;
}
