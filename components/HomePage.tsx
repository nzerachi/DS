import type { ReactNode } from 'react';

// TODO: Implement HomePage
//
// Token pipeline (non-interactive — inherits from PageLayout):
//   Composes PageLayout, Sections, and marketing/hero components.
//   Theme is set at the PageLayout root and cascades to all children.
//
// Key tokens to consume:
//   (Inherits from PageLayout — no direct token application needed)
//   --surface-00              hero / above-fold background
//   --content-00              hero heading text

interface HomePageProps {
  theme?:     'light' | 'dark';
  semantic?:  'theme' | 'inverse';
  children?:  ReactNode;
  className?: string;
}

export default function HomePage(_props: HomePageProps): null {
  return null;
}
