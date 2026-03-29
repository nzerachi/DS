import type { ReactNode, ChangeEventHandler } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement RadioButton
//
// Token pipeline (interactive — toggle pipeline):
//   Use data-toggle="selected|unselected" based on checked state.
//   Call interactiveAttrs({ colorStyle, substyle, toggle, theme, semantic, status, size }).
//
// Key tokens to consume:
//   --surface-priority        inner dot fill when selected
//   --border-priority         outer ring border color
//   --priority-ring-*         focus ring
//   --rounded-full            circular shape

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface RadioButtonBaseProps {
  checked?:   boolean;
  value?:     string;
  name?:      string;
  label?:     string;
  size?:      'sm' | 'base' | 'lg';
  disabled?:  boolean;
  /** Storybook / forced state only */
  status?:    'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:     'light' | 'dark';
  semantic?:  'theme' | 'inverse';
  onChange?:  ChangeEventHandler<HTMLInputElement>;
  children?:  ReactNode;
  className?: string;
}

type RadioButtonProps = RadioButtonBaseProps & StyleContext;

export default function RadioButton(_props: RadioButtonProps): null {
  return null;
}
