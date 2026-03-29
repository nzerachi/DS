import type { ReactNode, MouseEventHandler } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Dialog
//
// Token pipeline (non-interactive panel + interactive close/action buttons):
//   Dialog panel: semantic tokens (--surface-00, --border-01, --rounded-sm).
//   Backdrop: --surface-00 at reduced opacity (use color-mix or CSS opacity).
//   Close / action buttons: interactiveAttrs({ colorStyle, substyle, priority, theme, semantic }).
//
// Key tokens to consume:
//   --surface-00              dialog panel background
//   --border-01               panel border
//   --content-00              heading text
//   --content-01              body text
//   --rounded-sm              panel border-radius

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface DialogBaseProps {
  open?:        boolean;
  title?:       string;
  description?: string;
  priority?:    'primary' | 'secondary' | 'tertiary';
  theme?:       'light' | 'dark';
  semantic?:    'theme' | 'inverse';
  onClose?:     MouseEventHandler<HTMLButtonElement>;
  children?:    ReactNode;
  className?:   string;
}

type DialogProps = DialogBaseProps & StyleContext;

export default function Dialog(_props: DialogProps): null {
  return null;
}
