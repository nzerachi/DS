import type { ReactNode, MouseEventHandler } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement InteractionButton
//
// Token pipeline (interactive — toggle pipeline):
//   An icon-style action button that toggles states (e.g. bookmark, like, follow).
//   Use data-toggle="selected|unselected".
//   Call interactiveAttrs({ colorStyle, substyle, toggle, theme, semantic, status, size }).
//
// Key tokens to consume:
//   --surface-priority        background fill
//   --border-priority         border color
//   --content-priority        icon color
//   --priority-ring-*         interaction ring
//   --rounded-sm              border-radius
//   --size-button-icon        icon slot dimensions (from size.css)

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface InteractionButtonBaseProps {
  toggle?:    'selected' | 'unselected';
  icon?:      ReactNode;
  size?:      'sm' | 'base' | 'lg' | 'xl';
  disabled?:  boolean;
  /** Storybook / forced state only */
  status?:    'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:     'light' | 'dark';
  semantic?:  'theme' | 'inverse';
  onClick?:   MouseEventHandler<HTMLButtonElement>;
  className?: string;
}

type InteractionButtonProps = InteractionButtonBaseProps & StyleContext;

export default function InteractionButton(_props: InteractionButtonProps): null {
  return null;
}
