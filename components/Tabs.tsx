import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Tabs
//
// Token pipeline (interactive — toggle pipeline per tab item):
//   Active tab: data-toggle="selected", inactive tabs: data-toggle="unselected".
//   Call interactiveAttrs({ colorStyle, substyle, toggle, theme, semantic, status })
//   per tab button.
//
// Key tokens to consume:
//   --surface-priority        active tab background / indicator
//   --border-priority         active tab border / underline
//   --content-priority        active tab label color
//   --priority-ring-*         keyboard focus ring
//   --border-00               tab list bottom border
//   --surface-00              tab panel background

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

export interface TabItem {
  id:        string;
  label:     string;
  content:   ReactNode;
  disabled?: boolean;
}

interface TabsBaseProps {
  items?:           TabItem[];
  activeId?:        string;
  defaultActiveId?: string;
  /** Storybook / forced state only */
  status?:          'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:           'light' | 'dark';
  semantic?:        'theme' | 'inverse';
  onTabChange?:     (id: string) => void;
  children?:        ReactNode;
  className?:       string;
}

type TabsProps = TabsBaseProps & StyleContext;

export default function Tabs(_props: TabsProps): null {
  return null;
}
