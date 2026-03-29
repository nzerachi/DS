// ── components/index.ts ───────────────────────────────────────────────────────
// Barrel re-export for all design-system components and their public types.
//
// Usage:
//   import Button from '@/components/Button';
//   import { TabItem, type TokenOptions } from '@/components';
// ─────────────────────────────────────────────────────────────────────────────

// ── Shared interactive token options type ────────────────────────────────────
// All interactive components use the same interactiveAttrs pipeline.
// Import TokenOptions from here rather than from each individual component.
export type { InteractiveAttrsOptions as TokenOptions } from './interactiveAttrs';

// ── Foundations (reference implementations) ──────────────────────────────────
export { default as Icon }   from './Icon';
export { default as Button } from './Button';
export { default as Card }   from './Card';

// ── Identity & media ─────────────────────────────────────────────────────────
export { default as Avatar }       from './Avatar';
export { default as AvatarBlock }  from './AvatarBlock';
export { default as AvatarGroup }  from './AvatarGroup';
export { default as Logo }         from './Logo';

// ── Status & labelling ───────────────────────────────────────────────────────
export { default as Badge }             from './Badge';
export { default as BadgeNotification } from './BadgeNotification';
export { default as Tag }               from './Tag';
export { default as Pill }              from './Pill';

// ── Navigation & links ───────────────────────────────────────────────────────
export { default as Link }       from './Link';
export { default as Navigation } from './Navigation';
export { default as Sidebar }    from './Sidebar';
export { default as Tabs }       from './Tabs';
export { default as Pagination } from './Pagination';

export type { NavigationItem } from './Navigation';
export type { SidebarItem }    from './Sidebar';
export type { TabItem }        from './Tabs';

// ── Form controls ────────────────────────────────────────────────────────────
export { default as Checkbox }          from './Checkbox';
export { default as RadioButton }       from './RadioButton';
export { default as Switch }            from './Switch';
export { default as Slider }            from './Slider';
export { default as InteractionButton } from './InteractionButton';
export { default as TextInput }         from './TextInput';
export { default as TextArea }          from './TextArea';
export { default as SearchBar }         from './SearchBar';
export { default as DatePicker }        from './DatePicker';
export { default as Upload }            from './Upload';

// ── Selection / dropdowns ────────────────────────────────────────────────────
export { default as SingleSelect } from './SingleSelect';
export { default as Multiselect }  from './Multiselect';

// Re-export SelectOption once; both files share the same shape.
export type { SelectOption } from './SingleSelect';

// ── Data display ─────────────────────────────────────────────────────────────
export { default as Table }       from './Table';
export { default as Lists }       from './Lists';
export { default as Accordion }   from './Accordion';
export { default as ProgressBar } from './ProgressBar';

export type { TableColumn }   from './Table';
export type { ListItem }      from './Lists';
export type { AccordionItem } from './Accordion';

// ── Feedback & overlays ──────────────────────────────────────────────────────
export { default as Toast }         from './Toast';
export { default as Notifications } from './Notifications';
export { default as Dialog }        from './Dialog';
export { default as Popover }       from './Popover';
export { default as Tooltip }       from './Tooltip';

export type { NotificationItem } from './Notifications';

// ── Media & motion ───────────────────────────────────────────────────────────
export { default as Carousel } from './Carousel';

// ── Layout primitives ────────────────────────────────────────────────────────
export { default as Scrollbar }  from './Scrollbar';
export { default as ScrollArea } from './ScrollArea';
export { default as Separator }  from './Separator';

// ── Page-level layout ────────────────────────────────────────────────────────
export { default as PageLayout }    from './PageLayout';
export { default as Footer }        from './Footer';
export { default as Sections }      from './Sections';
export { default as HomePage }      from './HomePage';
export { default as DashboardPage } from './DashboardPage';
