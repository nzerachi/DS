// ── interactiveAttrs ─────────────────────────────────────────────────────────
// Assembles the full data-* attribute set for any element that enters the
// interactive token pipeline (priority or toggle). Spread the return value
// directly onto a native element or component.
//
// Why this exists: every interactive component (Button, Tag, Pill, Link…)
// needs the same six or seven data-* attributes to wire up the CSS token chain:
//   theme → substyle → style → priority-toggle → status → semantic
// This helper is the single source of truth for that wiring. Components still
// own their own style / layout — they just call this for the token context.
//
// Storybook forced states:
//   Pass `status` only in stories. In production the CSS pseudo-classes in
//   06-status.css (:hover, :focus-visible, :active, :disabled) take over
//   automatically — no JS state needed.
// ─────────────────────────────────────────────────────────────────────────────

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

type Status = 'default' | 'hover' | 'focus' | 'active' | 'disabled';

// Priority and toggle are mutually exclusive — only one pipeline at a time.
type InteractiveMode =
  | { priority: 'primary' | 'secondary' | 'tertiary'; toggle?: never }
  | { toggle: 'selected' | 'unselected'; priority?: never };

export type InteractiveAttrsOptions = StyleContext & InteractiveMode & {
  size?:     string;
  theme?:    'light' | 'dark';
  semantic?: 'theme' | 'inverse';
  /** Storybook / forced state only. Unset in production — CSS pseudo-classes handle it. */
  status?:   Status;
};

const SUBSTYLE_ATTR: Record<string, string> = {
  grey:  'data-grey',
  cta:   'data-cta',
  alert: 'data-alert',
};

export function interactiveAttrs(opts: InteractiveAttrsOptions): Record<string, string | undefined> {
  const {
    priority,
    toggle,
    size,
    theme,
    semantic = 'theme',
    status,
  } = opts;

  const colorStyle     = opts.colorStyle ?? 'cta';
  const substyle       = opts.substyle;
  const subStyleAttr   = SUBSTYLE_ATTR[colorStyle];
  const interactiveType = priority ? 'priority' : 'toggle';

  return {
    'data-theme':        theme,
    'data-semantic':     semantic,
    'data-style':        colorStyle,
    ...(subStyleAttr && substyle ? { [subStyleAttr]: substyle } : {}),
    ...(priority ? { 'data-priority': priority } : {}),
    ...(toggle   ? { 'data-toggle':   toggle   } : {}),
    'data-interactive':  interactiveType,
    ...(size     ? { 'data-size':     size     } : {}),
    ...(status !== undefined ? { 'data-status': status } : {}),
  };
}
