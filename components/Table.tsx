import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Table
//
// Token pipeline (interactive rows + non-interactive structure):
//   Table shell / header: --surface-01, --border-01, --content-02.
//   Selectable rows: interactiveAttrs({ colorStyle, substyle, toggle, theme, semantic, status }).
//   Selected row: data-toggle="selected", default: data-toggle="unselected".
//   Sort controls in header: priority pipeline.
//
// Key tokens to consume:
//   --surface-00              table body row background
//   --surface-01              table header background
//   --surface-priority        selected row background
//   --border-01               column dividers / row borders
//   --content-00              header text
//   --content-01              cell text
//   --content-priority        selected row text
//   --priority-ring-*         keyboard focus ring on rows

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

export interface TableColumn<T = Record<string, unknown>> {
  key:       string;
  header:    string;
  accessor:  (row: T) => ReactNode;
  sortable?: boolean;
  width?:    string;
}

interface TableBaseProps<T = Record<string, unknown>> {
  columns?:     TableColumn<T>[];
  data?:        T[];
  selectedIds?: string[];
  selectable?:  boolean;
  sortKey?:     string;
  sortDir?:     'asc' | 'desc';
  theme?:       'light' | 'dark';
  semantic?:    'theme' | 'inverse';
  onSort?:      (key: string) => void;
  onSelect?:    (ids: string[]) => void;
  children?:    ReactNode;
  className?:   string;
}

type TableProps<T = Record<string, unknown>> = TableBaseProps<T> & StyleContext;

export default function Table<T = Record<string, unknown>>(_props: TableProps<T>): null {
  return null;
}
