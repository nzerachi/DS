import type { ReactNode, MouseEventHandler } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Pill
//
// Token pipeline (interactive — toggle pipeline):
//   Pill is a selection chip: use data-toggle="selected|unselected" instead of
//   data-priority. Call interactiveAttrs({ colorStyle, substyle, toggle, theme, semantic, status, size }).
//
// Key tokens to consume:
//   --surface-priority        background (resolves from toggle pipeline)
//   --border-priority         border color
//   --content-priority        label / icon color
//   --priority-ring-*         interaction ring
//   --rounded-full            pill shape
//   --size-pill-y/x           padding (from size.css)
//   --size-pill-text          font size

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface PillBaseProps {
  label?:      string;
  toggle?:     'selected' | 'unselected';
  size?:       'sm' | 'base' | 'lg' | 'xl';
  disabled?:   boolean;
  /** Storybook / forced state only */
  status?:     'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:      'light' | 'dark';
  semantic?:   'theme' | 'inverse';
  onClick?:    MouseEventHandler<HTMLButtonElement>;
  children?:   ReactNode;
  className?:  string;
}

type PillProps = PillBaseProps & StyleContext;

export default function Pill(_props: PillProps): null {
  return null;
}
