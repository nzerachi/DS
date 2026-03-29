import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement SingleSelect
//
// Token pipeline:
//   Trigger button: interactiveAttrs({ colorStyle, substyle, priority, theme, semantic, status, size }).
//   Dropdown panel: semantic tokens (--surface-01, --border-01, --rounded-sm).
//   Option items on hover: --surface-02 / --content-02.
//
// Key tokens to consume (trigger):
//   --surface-priority        trigger background
//   --border-priority         trigger border
//   --content-priority        trigger label / chevron color
//   --priority-ring-*         focus ring
// Key tokens (dropdown panel):
//   --surface-01              panel background
//   --border-01               panel border
//   --surface-02              hovered option background
//   --content-02              option text color
//   --rounded-sm              panel border-radius

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

export interface SelectOption {
  value:     string;
  label:     string;
  disabled?: boolean;
}

interface SingleSelectBaseProps {
  options?:      SelectOption[];
  value?:        string;
  defaultValue?: string;
  placeholder?:  string;
  priority?:     'primary' | 'secondary' | 'tertiary';
  size?:         'sm' | 'base' | 'lg' | 'xl';
  disabled?:     boolean;
  /** Storybook / forced state only */
  status?:       'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:        'light' | 'dark';
  semantic?:     'theme' | 'inverse';
  onChange?:     (value: string) => void;
  children?:     ReactNode;
  className?:    string;
}

type SingleSelectProps = SingleSelectBaseProps & StyleContext;

export default function SingleSelect(_props: SingleSelectProps): null {
  return null;
}
