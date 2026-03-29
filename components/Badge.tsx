import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Badge
//
// Token pipeline (uses priority pipeline for color resolution):
//   Call interactiveAttrs({ colorStyle, substyle, priority, status: 'default' })
//   and spread the result onto the root element.
//   data-status="default" keeps the badge in its resting appearance (no ring).
//
// Key tokens to consume:
//   --priority-base          background fill
//   --priority-border        border color
//   --priority-content       label color
//   --priority-border-width  border thickness
//   --rounded-full           pill shape
//   --text-size-xs/sm/base   label font size (per size prop)
//   --gap-xs/sm/md           horizontal padding (per size prop)

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface BadgeBaseProps {
  /** Text label — shown unless `dot` is true */
  label?:     string;
  /** Numeric count — shown when no label */
  count?:     number;
  priority?:  'primary' | 'secondary' | 'tertiary';
  size?:      'sm' | 'base' | 'lg';
  /** Render as a solid dot (no text) */
  dot?:       boolean;
  children?:  ReactNode;
  className?: string;
}

type BadgeProps = BadgeBaseProps & StyleContext;

export default function Badge(_props: BadgeProps): null {
  return null;
}
