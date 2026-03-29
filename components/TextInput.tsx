import type { ChangeEventHandler } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement TextInput
//
// Token pipeline (interactive — priority pipeline):
//   Call interactiveAttrs({ colorStyle, substyle, priority, theme, semantic, status, size })
//   and apply token attrs to the root wrapper.
//
// Key tokens to consume:
//   --surface-priority        input background
//   --border-priority         input border
//   --content-priority        input text and label color
//   --priority-ring-*         focus ring
//   --rounded-sm              input border-radius
//   --surface-01              disabled / read-only background
//   --content-02              placeholder text color

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface TextInputBaseProps {
  value?:        string;
  defaultValue?: string;
  placeholder?:  string;
  label?:        string;
  helperText?:   string;
  type?:         'text' | 'email' | 'password' | 'url' | 'number' | 'tel';
  priority?:     'primary' | 'secondary' | 'tertiary';
  size?:         'sm' | 'base' | 'lg' | 'xl';
  disabled?:     boolean;
  readOnly?:     boolean;
  /** Storybook / forced state only */
  status?:       'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:        'light' | 'dark';
  semantic?:     'theme' | 'inverse';
  onChange?:     ChangeEventHandler<HTMLInputElement>;
  className?:    string;
}

type TextInputProps = TextInputBaseProps & StyleContext;

export default function TextInput(_props: TextInputProps): null {
  return null;
}
