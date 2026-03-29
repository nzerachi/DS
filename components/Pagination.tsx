import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Pagination
//
// Token pipeline (interactive — toggle pipeline for current page + priority for prev/next):
//   Current page button: data-toggle="selected" via toggle pipeline.
//   Other page buttons: data-toggle="unselected".
//   Prev/next controls: priority pipeline.
//   Call interactiveAttrs({ colorStyle, substyle, toggle or priority, theme, semantic, status })
//   per button.
//
// Key tokens to consume:
//   --surface-priority        current page button background
//   --content-priority        current page button text
//   --border-priority         current page button border
//   --priority-ring-*         focus ring on all buttons
//   --surface-01              inactive page button background
//   --content-01              inactive page button text

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface PaginationBaseProps {
  page?:       number;
  pageCount?:  number;
  perPage?:    number;
  totalItems?: number;
  showEdges?:  boolean;
  priority?:   'primary' | 'secondary' | 'tertiary';
  size?:       'sm' | 'base' | 'lg';
  theme?:      'light' | 'dark';
  semantic?:   'theme' | 'inverse';
  onChange?:   (page: number) => void;
  children?:   ReactNode;
  className?:  string;
}

type PaginationProps = PaginationBaseProps & StyleContext;

export default function Pagination(_props: PaginationProps): null {
  return null;
}
