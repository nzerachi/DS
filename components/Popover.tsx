import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Popover
//
// Token pipeline (non-interactive panel + interactive trigger):
//   Popover panel: semantic tokens (--surface-01, --border-01, --rounded-sm).
//   Trigger: interactiveAttrs({ colorStyle, substyle, priority, theme, semantic, status }).
//
// Key tokens to consume:
//   --surface-01              popover panel background
//   --border-01               panel border
//   --content-01              panel text
//   --rounded-sm              panel border-radius
//   --surface-priority        trigger background (via priority pipeline)

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface PopoverBaseProps {
  open?:         boolean;
  side?:         'top' | 'bottom' | 'left' | 'right';
  align?:        'start' | 'center' | 'end';
  trigger?:      ReactNode;
  priority?:     'primary' | 'secondary' | 'tertiary';
  theme?:        'light' | 'dark';
  semantic?:     'theme' | 'inverse';
  onOpenChange?: (open: boolean) => void;
  children?:     ReactNode;
  className?:    string;
}

type PopoverProps = PopoverBaseProps & StyleContext;

export default function Popover(_props: PopoverProps): null {
  return null;
}
