import type { ReactNode } from 'react';

// TODO: Implement PageLayout
//
// Token pipeline (non-interactive — semantic tokens):
//   Root layout shell — composes Navigation, Sidebar, main content area, and Footer.
//   Sets data-theme and data-semantic on the root element so all children inherit
//   the correct token context without each component needing to repeat it.
//
// Key tokens to consume:
//   --surface-00              page background
//   --content-00              root text color
//   (All child components inherit from root data-theme / data-semantic attrs)

interface PageLayoutProps {
  navigation?: ReactNode;
  sidebar?:    ReactNode;
  footer?:     ReactNode;
  theme?:      'light' | 'dark';
  semantic?:   'theme' | 'inverse';
  children?:   ReactNode;
  className?:  string;
}

export default function PageLayout(_props: PageLayoutProps): null {
  return null;
}
