import type { ReactNode, ChangeEventHandler } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Checkbox
//
// Token pipeline (interactive — toggle pipeline):
//   Use data-toggle="selected|unselected" based on checked state.
//   Call interactiveAttrs({ colorStyle, substyle, toggle, theme, semantic, status, size }).
//
// Key tokens to consume:
//   --surface-priority        checkbox fill when selected
//   --border-priority         outer box border color
//   --content-priority        checkmark icon color
//   --priority-ring-*         focus ring
//   --rounded-xs              border-radius for the checkbox box

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface CheckboxBaseProps {
  checked?:        boolean;
  defaultChecked?: boolean;
  label?:          string;
  size?:           'sm' | 'base' | 'lg';
  disabled?:       boolean;
  /** Storybook / forced state only */
  status?:         'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:          'light' | 'dark';
  semantic?:       'theme' | 'inverse';
  onChange?:       ChangeEventHandler<HTMLInputElement>;
  children?:       ReactNode;
  className?:      string;
}

type CheckboxProps = CheckboxBaseProps & StyleContext;

export default function Checkbox(_props: CheckboxProps): null {
  return null;
}
