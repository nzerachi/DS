import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Toast
//
// Token pipeline (interactive — priority pipeline with alert variants):
//   Use interactiveAttrs({ colorStyle: 'alert', substyle, priority, theme, semantic })
//   for semantic alert types (error/info/warning/success).
//   Dismiss button uses same pipeline.
//
// Key tokens to consume:
//   --surface-priority        toast background
//   --border-priority         toast border / left accent stripe
//   --content-priority        icon and text color
//   --rounded-sm              toast border-radius
//   --surface-00              neutral toast background

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface ToastBaseProps {
  title?:     string;
  message?:   ReactNode;
  duration?:  number;
  priority?:  'primary' | 'secondary' | 'tertiary';
  theme?:     'light' | 'dark';
  semantic?:  'theme' | 'inverse';
  onDismiss?: () => void;
  children?:  ReactNode;
  className?: string;
}

type ToastProps = ToastBaseProps & StyleContext;

export default function Toast(_props: ToastProps): null {
  return null;
}
