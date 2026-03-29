import type { ReactNode, AnchorHTMLAttributes } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Link
//
// Token pipeline (interactive — priority pipeline, tertiary by default):
//   Call interactiveAttrs({ colorStyle, substyle, priority: 'tertiary', theme, semantic, status })
//   and spread onto an <a> element.
//
// Key tokens to consume:
//   --content-priority        text color
//   --border-priority         underline / decoration color
//   --priority-ring-*         focus ring (inset box-shadow or outline)
//
// Accessibility: always render as <a> with valid href; use :focus-visible for rings.

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface LinkBaseProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'color'> {
  priority?:  'primary' | 'secondary' | 'tertiary';
  /** Storybook / forced state only */
  status?:    'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:     'light' | 'dark';
  semantic?:  'theme' | 'inverse';
  children?:  ReactNode;
  className?: string;
}

type LinkProps = LinkBaseProps & StyleContext;

export default function Link(_props: LinkProps): null {
  return null;
}
