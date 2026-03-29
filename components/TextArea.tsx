import type { ChangeEventHandler } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement TextArea
//
// Token pipeline (interactive — priority pipeline):
//   Call interactiveAttrs({ colorStyle, substyle, priority, theme, semantic, status, size })
//   and apply token attrs to the root wrapper.
//
// Key tokens to consume:
//   --surface-priority        textarea background
//   --border-priority         textarea border
//   --content-priority        textarea text and label color
//   --priority-ring-*         focus ring
//   --rounded-sm              textarea border-radius
//   --surface-01              disabled background
//   --content-02              placeholder text color

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface TextAreaBaseProps {
  value?:        string;
  defaultValue?: string;
  placeholder?:  string;
  label?:        string;
  helperText?:   string;
  rows?:         number;
  resize?:       'none' | 'vertical' | 'horizontal' | 'both';
  priority?:     'primary' | 'secondary' | 'tertiary';
  size?:         'sm' | 'base' | 'lg' | 'xl';
  disabled?:     boolean;
  readOnly?:     boolean;
  /** Storybook / forced state only */
  status?:       'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:        'light' | 'dark';
  semantic?:     'theme' | 'inverse';
  onChange?:     ChangeEventHandler<HTMLTextAreaElement>;
  className?:    string;
}

type TextAreaProps = TextAreaBaseProps & StyleContext;

export default function TextArea(_props: TextAreaProps): null {
  return null;
}
