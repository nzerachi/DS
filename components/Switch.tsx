import type { ChangeEventHandler } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Switch
//
// Token pipeline (interactive — toggle pipeline):
//   Use data-toggle="selected|unselected" based on on/off state.
//   Call interactiveAttrs({ colorStyle, substyle, toggle, theme, semantic, status, size }).
//
// Key tokens to consume:
//   --surface-priority        track fill (on = filled, off = transparent/border)
//   --border-priority         track border color
//   --content-priority        thumb fill color
//   --priority-ring-*         focus ring
//   --rounded-full            pill track shape
//   --size-toggle-*           sizing tokens from size.css

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface SwitchBaseProps {
  checked?:        boolean;
  defaultChecked?: boolean;
  label?:          string;
  size?:           'sm' | 'base' | 'lg' | 'xl';
  disabled?:       boolean;
  /** Storybook / forced state only */
  status?:         'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:          'light' | 'dark';
  semantic?:       'theme' | 'inverse';
  onChange?:       ChangeEventHandler<HTMLInputElement>;
  className?:      string;
}

type SwitchProps = SwitchBaseProps & StyleContext;

export default function Switch(_props: SwitchProps): null {
  return null;
}
