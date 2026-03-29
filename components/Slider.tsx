import type { ChangeEventHandler } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Slider
//
// Token pipeline (interactive — priority pipeline):
//   Call interactiveAttrs({ colorStyle, substyle, priority, theme, semantic, status, size })
//   and apply token attrs to the root wrapper.
//
// Key tokens to consume:
//   --surface-priority        filled track color
//   --border-priority         thumb border / unfilled track border
//   --content-priority        thumb fill
//   --priority-ring-*         focus ring on thumb
//   --rounded-full            thumb and track pill shape
//   --base-01                 unfilled track background

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface SliderBaseProps {
  value?:        number;
  defaultValue?: number;
  min?:          number;
  max?:          number;
  step?:         number;
  priority?:     'primary' | 'secondary' | 'tertiary';
  size?:         'sm' | 'base' | 'lg' | 'xl';
  disabled?:     boolean;
  /** Storybook / forced state only */
  status?:       'default' | 'hover' | 'focus' | 'active' | 'disabled';
  theme?:        'light' | 'dark';
  semantic?:     'theme' | 'inverse';
  onChange?:     ChangeEventHandler<HTMLInputElement>;
  className?:    string;
}

type SliderProps = SliderBaseProps & StyleContext;

export default function Slider(_props: SliderProps): null {
  return null;
}
