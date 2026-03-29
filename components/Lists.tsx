import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Lists
//
// Token pipeline (interactive — toggle pipeline for selectable items):
//   Selectable items: interactiveAttrs({ colorStyle, substyle, toggle, theme, semantic, status }).
//   Selected: data-toggle="selected", default: data-toggle="unselected".
//   List container: semantic tokens (--surface-00, --border-01).
//
// Key tokens to consume:
//   --surface-priority        selected item background
//   --content-priority        selected item text color
//   --border-priority         selected item left accent / border
//   --surface-02              hovered item background
//   --content-01              default item text
//   --border-01               item divider lines
//   --priority-ring-*         keyboard focus ring

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

export interface ListItem {
  id:        string;
  label:     string;
  meta?:     string;
  icon?:     ReactNode;
  disabled?: boolean;
}

interface ListsBaseProps {
  items?:      ListItem[];
  selectedId?: string | string[];
  multiple?:   boolean;
  theme?:      'light' | 'dark';
  semantic?:   'theme' | 'inverse';
  onSelect?:   (id: string) => void;
  children?:   ReactNode;
  className?:  string;
}

type ListsProps = ListsBaseProps & StyleContext;

export default function Lists(_props: ListsProps): null {
  return null;
}
