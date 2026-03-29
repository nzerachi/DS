import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Sidebar
//
// Token pipeline (non-interactive shell + interactive menu items — toggle pipeline):
//   Sidebar panel: --surface-01, --border-01 (right border).
//   Menu items: interactiveAttrs({ colorStyle, substyle, toggle, theme, semantic, status }).
//   Active item: data-toggle="selected", inactive: data-toggle="unselected".
//
// Key tokens to consume:
//   --surface-01              sidebar background
//   --border-01               panel right border
//   --surface-priority        active item background
//   --content-priority        active item label
//   --content-01              inactive item label
//   --content-02              section headings / helper text
//   --priority-ring-*         keyboard focus ring

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

export interface SidebarItem {
  id:        string;
  label:     string;
  href?:     string;
  icon?:     ReactNode;
  disabled?: boolean;
  children?: SidebarItem[];
}

interface SidebarBaseProps {
  items?:       SidebarItem[];
  activeId?:    string;
  collapsed?:   boolean;
  width?:       string;
  theme?:       'light' | 'dark';
  semantic?:    'theme' | 'inverse';
  onNavChange?: (id: string) => void;
  onCollapse?:  (collapsed: boolean) => void;
  children?:    ReactNode;
  className?:   string;
}

type SidebarProps = SidebarBaseProps & StyleContext;

export default function Sidebar(_props: SidebarProps): null {
  return null;
}
