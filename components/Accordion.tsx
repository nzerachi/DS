import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Accordion
//
// Token pipeline (interactive — toggle pipeline per item):
//   Each accordion trigger: interactiveAttrs({ colorStyle, substyle, toggle, theme, semantic, status }).
//   Open item: data-toggle="selected", closed: data-toggle="unselected".
//   Panel content area: --surface-01, --border-01.
//
// Key tokens to consume:
//   --surface-priority        open item trigger background
//   --border-priority         open item indicator / border
//   --content-priority        open item label color
//   --surface-01              panel / content area background
//   --border-01               item divider lines
//   --content-01              closed item label color
//   --priority-ring-*         keyboard focus ring

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

export interface AccordionItem {
  id:        string;
  label:     string;
  content:   ReactNode;
  disabled?: boolean;
}

interface AccordionBaseProps {
  items?:        AccordionItem[];
  activeId?:     string | string[];
  multiple?:     boolean;
  theme?:        'light' | 'dark';
  semantic?:     'theme' | 'inverse';
  onItemChange?: (id: string) => void;
  children?:     ReactNode;
  className?:    string;
}

type AccordionProps = AccordionBaseProps & StyleContext;

export default function Accordion(_props: AccordionProps): null {
  return null;
}
