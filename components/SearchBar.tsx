import type { ChangeEventHandler, ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement SearchBar
//
// Token pipeline (interactive — priority pipeline):
//   The search input wrapper uses the priority pipeline.
//   Call interactiveAttrs({ colorStyle, substyle, priority, theme, semantic, status, size })
//   and apply token attrs to the root wrapper.
//   Search icon: --content-01. Clear and filter icon buttons: priority pipeline.
//
// Key tokens to consume:
//   --surface-priority        input background
//   --border-priority         input border
//   --content-priority        icon and active text color
//   --priority-ring-*         focus ring
//   --rounded-sm              input border-radius
//   --content-02              placeholder text color
//   --border-01               divider between input and filters button

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface SearchBarBaseProps {
  value?:          string;
  defaultValue?:   string;
  placeholder?:    string;
  showFilters?:    boolean;
  priority?:       'primary' | 'secondary' | 'tertiary';
  size?:           'sm' | 'base' | 'lg' | 'xl';
  disabled?:       boolean;
  /** Storybook / forced state only */
  status?:         'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:          'light' | 'dark';
  semantic?:       'theme' | 'inverse';
  onChange?:       ChangeEventHandler<HTMLInputElement>;
  onSearch?:       (value: string) => void;
  onClear?:        () => void;
  onFiltersClick?: () => void;
  children?:       ReactNode;
  className?:      string;
}

type SearchBarProps = SearchBarBaseProps & StyleContext;

export default function SearchBar(_props: SearchBarProps): null {
  return null;
}
