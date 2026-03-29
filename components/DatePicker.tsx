import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement DatePicker
//
// Token pipeline:
//   Trigger button: interactiveAttrs({ colorStyle, substyle, priority, theme, semantic, status, size }).
//   Calendar popover panel: semantic tokens (--surface-01, --border-01, --rounded-sm).
//   Selected day: priority pipeline (--surface-priority, --content-priority).
//   Today indicator / range fill: --border-priority.
//   Day hover: --surface-02.
//
// Key tokens (trigger):
//   --surface-priority        trigger button background
//   --border-priority         trigger border
//   --content-priority        trigger text and icon color
//   --priority-ring-*         focus ring
// Key tokens (calendar panel):
//   --surface-01              calendar panel background
//   --border-01               panel border
//   --surface-02              hovered day background
//   --content-01              day number text
//   --rounded-sm              panel and day border-radius

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface DatePickerBaseProps {
  value?:        Date;
  defaultValue?: Date;
  placeholder?:  string;
  mode?:         'single' | 'range';
  priority?:     'primary' | 'secondary' | 'tertiary';
  size?:         'sm' | 'base' | 'lg' | 'xl';
  disabled?:     boolean;
  /** Storybook / forced state only */
  status?:       'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:        'light' | 'dark';
  semantic?:     'theme' | 'inverse';
  onChange?:     (date: Date | undefined) => void;
  children?:     ReactNode;
  className?:    string;
}

type DatePickerProps = DatePickerBaseProps & StyleContext;

export default function DatePicker(_props: DatePickerProps): null {
  return null;
}
