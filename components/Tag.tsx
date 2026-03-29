import type { ReactNode, MouseEventHandler } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Tag
//
// Token pipeline (interactive — priority pipeline):
//   Call interactiveAttrs({ colorStyle, substyle, priority, theme, semantic, status, size })
//   and spread onto the root element. CSS pseudo-classes drive live states.
//
// Key tokens to consume:
//   --surface-priority        background
//   --border-priority         border color
//   --content-priority        label / icon color
//   --priority-border-width   border thickness
//   --priority-ring-*         interaction ring (inset box-shadow)
//   --rounded-full            pill shape
//   --size-tags-y/x           padding (from size.css)
//   --size-tags-text          font size

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface TagBaseProps {
  label?:      string;
  priority?:   'primary' | 'secondary' | 'tertiary';
  size?:       'sm' | 'base' | 'lg' | 'xl';
  disabled?:   boolean;
  /** Storybook / forced state only */
  status?:     'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:      'light' | 'dark';
  semantic?:   'theme' | 'inverse';
  onClick?:    MouseEventHandler<HTMLButtonElement>;
  children?:   ReactNode;
  className?:  string;
}

type TagProps = TagBaseProps & StyleContext;

export default function Tag(_props: TagProps): null {
  return null;
}
