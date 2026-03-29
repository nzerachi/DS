import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Multiselect
//
// Token pipeline:
//   Trigger button: interactiveAttrs({ colorStyle, substyle, priority, theme, semantic, status, size }).
//   Selected option chips: interactiveAttrs({ colorStyle, substyle, toggle: 'selected', size: 'sm' }).
//   Dropdown panel + options: semantic tokens (--surface-01, --surface-02, --border-01).
//
// Key tokens to consume (trigger):
//   --surface-priority        trigger background
//   --border-priority         trigger border
//   --content-priority        trigger label color
//   --priority-ring-*         focus ring
// Key tokens (selected chips):
//   --surface-priority        chip background (selected toggle pipeline)
//   --content-priority        chip text / remove icon color
//   --rounded-full            chip pill shape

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

interface MultiselectBaseProps {
  options?:      SelectOption[];
  value?:        string[];
  defaultValue?: string[];
  placeholder?:  string;
  priority?:     'primary' | 'secondary' | 'tertiary';
  size?:         'sm' | 'base' | 'lg' | 'xl';
  disabled?:     boolean;
  /** Storybook / forced state only */
  status?:       'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:        'light' | 'dark';
  semantic?:     'theme' | 'inverse';
  onChange?:     (values: string[]) => void;
  children?:     ReactNode;
  className?:    string;
}

type MultiselectProps = MultiselectBaseProps & StyleContext;

export default function Multiselect(_props: MultiselectProps): null {
  return null;
}
