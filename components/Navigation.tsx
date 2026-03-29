import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Navigation
//
// Token pipeline (non-interactive shell + interactive nav items — toggle pipeline):
//   Nav bar shell: --surface-00, --border-00 (bottom divider).
//   Nav items: interactiveAttrs({ colorStyle, substyle, toggle, theme, semantic, status }).
//   Active item: data-toggle="selected", inactive: data-toggle="unselected".
//
// Key tokens to consume:
//   --surface-00              navigation bar background
//   --border-00               bottom border / divider
//   --surface-priority        active nav item indicator / background
//   --content-priority        active nav item label color
//   --content-01              inactive nav item label color
//   --priority-ring-*         keyboard focus ring

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

export interface NavigationItem {
  id:        string;
  label:     string;
  href?:     string;
  icon?:     ReactNode;
  disabled?: boolean;
}

interface NavigationBaseProps {
  items?:       NavigationItem[];
  activeId?:    string;
  orientation?: 'horizontal' | 'vertical';
  theme?:       'light' | 'dark';
  semantic?:    'theme' | 'inverse';
  onNavChange?: (id: string) => void;
  children?:    ReactNode;
  className?:   string;
}

type NavigationProps = NavigationBaseProps & StyleContext;

export default function Navigation(_props: NavigationProps): null {
  return null;
}
