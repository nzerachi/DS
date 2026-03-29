import React from 'react';
import { interactiveAttrs } from './interactiveAttrs';

// ── Token context ─────────────────────────────────────────────────────────────
// colorStyle + substyle are a discriminated union — substyle is scoped to the
// valid values for the chosen colorStyle. All three (theme, colorStyle, substyle)
// cascade from parent by default; only set them to override inherited context.

type StyleContext =
  | { colorStyle?: 'grey';  substyle?: 'eclipse' | 'onyx' | 'echo' }
  | { colorStyle?: 'cta';   substyle?: 'nebula'  | 'cosmic' }
  | { colorStyle?: 'alert'; substyle?: 'error'   | 'info' | 'warning' | 'success' };

// ── Props ─────────────────────────────────────────────────────────────────────

type Status = 'default' | 'hover' | 'focus' | 'active' | 'disabled';

interface ButtonBaseProps {
  text?:          string;
  priority?:      'primary' | 'secondary' | 'tertiary';
  size?:          'sm' | 'base' | 'lg' | 'xl';
  iconPlacement?: 'none' | 'left' | 'right' | 'center';
  iconType?:      React.ReactNode;
  disabled?:      boolean;
  /** Storybook / forced state only — in production, CSS pseudo-classes drive this */
  status?:        Status;
  theme?:         'light' | 'dark';
  semantic?:      'theme' | 'inverse';
  onClick?:       React.MouseEventHandler<HTMLButtonElement>;
  className?:     string;
}

type ButtonProps = ButtonBaseProps & StyleContext;

// ── Component ─────────────────────────────────────────────────────────────────

export default function Button(props: ButtonProps) {
  const {
    text          = 'Button Text',
    priority      = 'primary',
    size          = 'base',
    iconPlacement = 'none',
    iconType      = null,
    disabled      = false,
    status,
    theme,
    semantic      = 'theme',
    onClick,
    className,
  } = props;

  const colorStyle = props.colorStyle ?? 'cta';
  const substyle   = props.substyle;

  // Assemble the full data-* token pipeline via the shared helper.
  // interactiveAttrs returns all data-* attributes for priority-pipeline
  // components — theme, style, substyle, priority, interactive marker, size,
  // and (Storybook only) status.
  const tokenAttrs = interactiveAttrs({
    colorStyle,
    substyle,
    priority,
    theme,
    semantic,
    status,
    size,
  } as Parameters<typeof interactiveAttrs>[0]);

  const showLeft   = iconPlacement === 'left'   && iconType;
  const showRight  = iconPlacement === 'right'  && iconType;
  const showCenter = iconPlacement === 'center' && iconType;

  const iconSlot = iconType && (
    <span style={{
      width:          'var(--size-button-icon)',
      height:         'var(--size-button-icon)',
      display:        'flex',
      alignItems:     'center',
      justifyContent: 'center',
      flexShrink:     0,
    }}>
      {iconType}
    </span>
  );

  return (
    <button
      // ── Token pipeline — all data-* attributes from interactiveAttrs ──────
      {...tokenAttrs}
      // ── Native HTML ───────────────────────────────────────────────────────
      disabled={disabled}
      onClick={onClick}
      className={className}
      style={{
        // Layout
        display:        'inline-flex',
        alignItems:     'center',
        justifyContent: 'center',
        position:       'relative',
        gap:            'var(--gap-xs)',
        padding:        'var(--size-button-y) var(--size-button-x)',
        borderRadius:   'var(--rounded-sm)',
        whiteSpace:     'nowrap',
        cursor:         'pointer',

        // Colour — reads from semantic layer via priority pipeline
        background:  'var(--surface-priority)',
        border:      'var(--priority-border-width) solid var(--border-priority)',
        color:       'var(--content-priority)',

        // Opacity — 1 normally, 0.4 when disabled (driven by 06-status.css)
        opacity: 'var(--component-opacity)',

        // Interaction ring — two inset box-shadow layers drawn inside the button
        // boundary. Inset keeps all ring effects contained within the component.
        //
        //   Layer 1 — inner halo fill (drawn on top, from the button edge inward)
        //     spread: --priority-ring-surface-spread (4px at hover/focus/active, 0 at default)
        //     color:  --priority-ring-border
        //   Layer 2 — ring accent (drawn behind layer 1, deeper inward)
        //     spread: --priority-ring-border-spread (6px at focus/active, 0 at hover/default)
        //     color:  --priority-ring-surface
        //
        // At :hover:          Layer 1 visible (halo fill, 4px), Layer 2 hidden.
        // At :focus-visible:  Both visible — Layer 1 (4px) + Layer 2 (6px accent).
        // At :active:         Same as focus.
        //
        // Spreads are 0 at default; set non-zero by 06-status.css via
        // :hover, :focus-visible, :active pseudo-classes (or data-status override).
        boxShadow: [
          'inset 0 0 0 var(--priority-ring-surface-spread) var(--priority-ring-border)',
          'inset 0 0 0 var(--priority-ring-border-spread)  var(--priority-ring-surface)',
        ].join(', '),

        // Typography
        fontFamily:    'var(--text-family-manual-secondary, "Nunito Sans", sans-serif)',
        fontSize:      'var(--size-button-text)',
        fontWeight:    400,
        lineHeight:    1.05,
        letterSpacing: 0,

        // Reset — outline replaced by box-shadow above; :focus-visible ring
        // is therefore accessible without the browser default outline.
        outline:          'none',
        WebkitAppearance: 'none',

        // Transitions
        transition: 'background 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease, color 0.12s ease',
      } as React.CSSProperties}
    >
      {showLeft  && iconSlot}
      {showCenter ? iconSlot : (text && <span>{text}</span>)}
      {showRight && iconSlot}
    </button>
  );
}
