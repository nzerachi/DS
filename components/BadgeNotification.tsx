import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement BadgeNotification
//
// Token pipeline (interactive — priority pipeline):
//   Small notification dot or count badge anchored to another element.
//   Call interactiveAttrs({ colorStyle, substyle, priority, theme, semantic })
//   and apply to the notification bubble element.
//
// Key tokens to consume:
//   --surface-priority        notification bubble fill
//   --content-priority        notification count text color
//   --border-priority         notification bubble border
//   --rounded-full            pill / dot shape

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

interface BadgeNotificationBaseProps {
  count?:     number;
  dot?:       boolean;
  priority?:  'primary' | 'secondary' | 'tertiary';
  theme?:     'light' | 'dark';
  semantic?:  'theme' | 'inverse';
  children?:  ReactNode;
  className?: string;
}

type BadgeNotificationProps = BadgeNotificationBaseProps & StyleContext;

export default function BadgeNotification(_props: BadgeNotificationProps): null {
  return null;
}
