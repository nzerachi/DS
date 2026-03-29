import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement ProgressBar
//
// Token pipeline (interactive — priority pipeline):
//   The filled track uses the priority pipeline for its fill color.
//   Call interactiveAttrs({ colorStyle, substyle, priority, theme, semantic })
//   and apply token attrs to the root wrapper.
//
// Key tokens to consume:
//   --surface-priority        filled track color
//   --border-priority         track border
//   --content-priority        label text color
//   --rounded-full            track pill shape
//   --surface-01              unfilled track background

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface ProgressBarBaseProps {
  value?:     number;
  min?:       number;
  max?:       number;
  label?:     string;
  showValue?: boolean;
  size?:      'sm' | 'base' | 'lg';
  priority?:  'primary' | 'secondary' | 'tertiary';
  theme?:     'light' | 'dark';
  semantic?:  'theme' | 'inverse';
  children?:  ReactNode;
  className?: string;
}

type ProgressBarProps = ProgressBarBaseProps & StyleContext;

export default function ProgressBar(_props: ProgressBarProps): null {
  return null;
}
