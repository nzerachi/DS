import type { ChangeEventHandler, ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Upload
//
// Token pipeline (interactive — priority pipeline):
//   Drag-and-drop / click-to-upload zone.
//   Call interactiveAttrs({ colorStyle, substyle, priority, theme, semantic, status })
//   and apply token attrs to the drop-zone wrapper.
//
// Key tokens to consume:
//   --surface-priority        drag-active zone fill
//   --border-priority         drop-zone border (dashed idle → solid active)
//   --content-priority        icon and label color
//   --priority-ring-*         keyboard focus ring on zone
//   --rounded-sm              zone border-radius
//   --surface-01              idle background

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface UploadBaseProps {
  accept?:    string;
  multiple?:  boolean;
  maxSize?:   number;
  priority?:  'primary' | 'secondary' | 'tertiary';
  disabled?:  boolean;
  /** Storybook / forced state only */
  status?:    'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:     'light' | 'dark';
  semantic?:  'theme' | 'inverse';
  onChange?:  ChangeEventHandler<HTMLInputElement>;
  children?:  ReactNode;
  className?: string;
}

type UploadProps = UploadBaseProps & StyleContext;

export default function Upload(_props: UploadProps): null {
  return null;
}
