import type { ReactNode } from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// TODO: Implement Notifications
//
// Token pipeline (non-interactive panel + interactive items/actions):
//   Panel: semantic tokens (--surface-01, --border-01).
//   Unread indicator dot: interactiveAttrs({ colorStyle: 'cta', substyle: 'nebula', priority: 'primary' }).
//   Row hover: --surface-02.
//   Dismiss / action buttons: priority pipeline.
//
// Key tokens to consume:
//   --surface-01              panel background
//   --surface-02              hovered notification row background
//   --border-01               row separator
//   --content-00              notification title
//   --content-02              notification timestamp / meta text
//   --surface-priority        unread dot fill

/** interactiveAttrs options — exported as a reference for the implementor. */
export type TokenOptions = Parameters<typeof interactiveAttrs>[0];

export interface NotificationItem {
  id:         string;
  title:      string;
  message?:   string;
  timestamp?: string;
  read?:      boolean;
  actions?:   ReactNode;
}

interface NotificationsProps {
  items?:     NotificationItem[];
  theme?:     'light' | 'dark';
  semantic?:  'theme' | 'inverse';
  onDismiss?: (id: string) => void;
  onClear?:   () => void;
  children?:  ReactNode;
  className?: string;
}

export default function Notifications(_props: NotificationsProps): null {
  return null;
}
