// ── tokens.ts ─────────────────────────────────────────────────────────────────
// TypeScript constants and type aliases for every CSS custom property in the
// design-system token pipeline.  Import these to avoid magic strings when
// applying tokens in inline styles, CSS-in-JS, or component logic.
//
// Usage:
//   import { surface, border, text, dataAttr } from './tokens';
//
//   style={{ background: `var(${surface[1]})`, color: `var(${text.content[1]})` }}
//   <div {...dataAttr.theme('dark')} {...dataAttr.priority('primary')}>
//
// CSS layers:
//   01-primitives → 02-theme → 03-sub-styles → 04-style →
//   05-priority-toggle → 06-status → 07-semantic
// ─────────────────────────────────────────────────────────────────────────────

// ── TypeScript aliases for data attribute values ──────────────────────────────

export type Theme        = 'light' | 'dark';
export type Semantic     = 'theme' | 'inverse';
export type ColorStyle   = 'grey' | 'cta' | 'alert';
export type GreySubstyle  = 'eclipse' | 'onyx' | 'echo';
export type CtaSubstyle   = 'nebula' | 'cosmic';
export type AlertSubstyle = 'error' | 'info' | 'warning' | 'success';
export type Priority     = 'primary' | 'secondary' | 'tertiary';
export type Toggle       = 'selected' | 'unselected';
export type Interactive  = 'priority' | 'toggle';
export type Status       = 'default' | 'hover' | 'focus' | 'active' | 'disabled';
export type Size         = 'sm' | 'base' | 'lg' | 'xl';
export type Level        = '00' | '01' | '02' | '03' | '04';
export type Device       = 'mobile' | 'tablet' | 'laptop' | 'desktop';
export type TextFamily   = 'primary' | 'secondary' | 'wireframe';
export type TextWeight   = 'normal' | 'medium' | 'semi-bold' | 'light';
export type TextStyle    = 'none' | 'italic';
export type Placement    = 'right' | 'left' | 'center' | 'none' | 'top' | 'bottom';
export type InputType    = 'checkbox' | 'switch' | 'radio' | 'card';

// ── data-* attribute helpers ──────────────────────────────────────────────────
// Returns the correct attribute object to spread onto a React element.

export const dataAttr = {
  theme:       (v: Theme)        => ({ 'data-theme':       v }),
  semantic:    (v: Semantic)     => ({ 'data-semantic':    v }),
  style:       (v: ColorStyle)   => ({ 'data-style':       v }),
  grey:        (v: GreySubstyle)  => ({ 'data-grey':        v }),
  cta:         (v: CtaSubstyle)   => ({ 'data-cta':         v }),
  alert:       (v: AlertSubstyle) => ({ 'data-alert':       v }),
  priority:    (v: Priority)     => ({ 'data-priority':    v }),
  toggle:      (v: Toggle)       => ({ 'data-toggle':      v }),
  interactive: (v: Interactive)  => ({ 'data-interactive': v }),
  status:      (v: Status)       => ({ 'data-status':      v }),
  size:        (v: Size)         => ({ 'data-size':        v }),
  level:       (v: Level)        => ({ 'data-level':       v }),
  device:      (v: Device)       => ({ 'data-device':      v }),
  textFamily:  (v: TextFamily)   => ({ 'data-text-family': v }),
  textWeight:  (v: TextWeight)   => ({ 'data-text-weight': v }),
  textStyle:   (v: TextStyle)    => ({ 'data-text-style':  v }),
  placement:   (v: Placement)    => ({ 'data-placement':   v }),
  disabled:    (v: boolean)      => ({ 'data-disabled':    String(v) }),
  expanded:    (v: boolean)      => ({ 'data-expanded':    String(v) }),
  visibility:  (v: boolean)      => ({ 'data-visibility':  String(v) }),
  inputType:   (v: InputType)    => ({ 'data-input-type':  v }),
} as const;

// ── Semantic surface tokens ───────────────────────────────────────────────────
// Resolved by 07-semantic.css. Use these for backgrounds.

export const surface = {
  0:        '--surface-00',
  1:        '--surface-01',
  2:        '--surface-02',
  3:        '--surface-03',
  4:        '--surface-04',
  priority: '--surface-priority',
  toggle:   '--surface-toggle',
} as const;

// ── Semantic base tokens (page-level background) ──────────────────────────────

export const base = {
  0:        '--base-00',
  1:        '--base-01',
  2:        '--base-02',
  3:        '--base-03',
  4:        '--base-04',
  priority: '--base-priority',
  toggle:   '--base-toggle',
} as const;

// ── Semantic border tokens ────────────────────────────────────────────────────

export const border = {
  0:        '--border-00',
  1:        '--border-01',
  2:        '--border-02',
  3:        '--border-03',
  4:        '--border-04',
  priority: '--border-priority',
  toggle:   '--border-toggle',
} as const;

// ── Semantic content (text / icon) tokens ─────────────────────────────────────

export const content = {
  0:        '--content-00',
  1:        '--content-01',
  2:        '--content-02',
  3:        '--content-03',
  4:        '--content-04',
  priority: '--content-priority',
  toggle:   '--content-toggle',
} as const;

// ── Level tokens (surface + content pair per elevation) ───────────────────────

export const level = {
  surface: '--level-surface',
  content: '--level-content',
} as const;

// ── Interactive pipeline resolved tokens ──────────────────────────────────────
// These are the final values consumed by component CSS after the full cascade.

export const interactive = {
  base:        '--interactive-base',
  surface:     '--interactive-surface',
  border:      '--interactive-border',
  content:     '--interactive-content',
  borderWidth: '--interactive-border-width',
} as const;

// ── Priority ring tokens (keyboard focus ring) ────────────────────────────────

export const priorityRing = {
  border:        '--priority-ring-border',
  surface:       '--priority-ring-surface',
  borderSpread:  '--priority-ring-border-spread',
  surfaceSpread: '--priority-ring-surface-spread',
} as const;

// ── Overlay ───────────────────────────────────────────────────────────────────

export const overlay = {
  muted: '--overlay-muted',
} as const;

// ── Core colour passthrough tokens ────────────────────────────────────────────
// Planetary / branded colours available in semantic context.

export const coreColors = {
  jupiter: '--semantic-core-jupiter',
  saturn:  '--semantic-core-saturn',
  neptune: '--semantic-core-neptune',
  uranus:  '--semantic-core-uranus',
  cosmic:  '--semantic-core-cosmic',
  nebula:  '--semantic-core-nebula',
} as const;

// ── Spacing — border width ────────────────────────────────────────────────────

export const borderWidth = {
  none:   '--border-width-none',
  '2xs':  '--border-width-2xs',
  xs:     '--border-width-xs',
  sm:     '--border-width-sm',
  smBase: '--border-width-sm-base',
  base:   '--border-width-base',
  mdBase: '--border-width-md-base',
  md:     '--border-width-md',
  lg:     '--border-width-lg',
  xl:     '--border-width-xl',
  '2xl':  '--border-width-2xl',
  '3xl':  '--border-width-3xl',
} as const;

// ── Spacing — border radius ───────────────────────────────────────────────────

export const rounded = {
  full:  '--rounded-full',
  none:  '--rounded-none',
  '3xs': '--rounded-3xs',
  '2xs': '--rounded-2xs',
  xs:    '--rounded-xs',
  sm:    '--rounded-sm',
  base:  '--rounded-base',
  md:    '--rounded-md',
  lg:    '--rounded-lg',
  xl:    '--rounded-xl',
  '2xl': '--rounded-2xl',
  '3xl': '--rounded-3xl',
} as const;

// ── Spacing — padding ─────────────────────────────────────────────────────────

export const padding = {
  none:    '--padding-none',
  '3xs':   '--padding-3xs',
  '2_3xs': '--padding-2_3xs',
  '2xs':   '--padding-2xs',
  xs:      '--padding-xs',
  sm:      '--padding-sm',
  baseSm:  '--padding-base-sm',
  base:    '--padding-base',
  baseLg:  '--padding-base-lg',
  md:      '--padding-md',
  mdLg:    '--padding-md-lg',
  lg:      '--padding-lg',
  xl:      '--padding-xl',
  '2xl':   '--padding-2xl',
  '3xl':   '--padding-3xl',
  '4xl':   '--padding-4xl',
  '5xl':   '--padding-5xl',
  '6xl':   '--padding-6xl',
  '7xl':   '--padding-7xl',
  '8xl':   '--padding-8xl',
} as const;

// ── Spacing — gap ─────────────────────────────────────────────────────────────

export const gap = {
  negMd: '--gap-neg-md',
  negXs: '--gap-neg-xs',
  0:     '--gap-0',
  '2xs': '--gap-2xs',
  xs:    '--gap-xs',
  sm:    '--gap-sm',
  md:    '--gap-md',
  lg:    '--gap-lg',
  xl:    '--gap-xl',
  '2xl': '--gap-2xl',
  '3xl': '--gap-3xl',
  '4xl': '--gap-4xl',
  '5xl': '--gap-5xl',
  '6xl': '--gap-6xl',
  '7xl': '--gap-7xl',
  '8xl': '--gap-8xl',
  '9xl': '--gap-9xl',
} as const;

// ── Typography ────────────────────────────────────────────────────────────────

export const text = {
  // Responsive size tokens (inherit from data-device)
  size: {
    '3xs':  '--text-size-3xs',
    '2xs':  '--text-size-2xs',
    xs:     '--text-size-xs',
    sm:     '--text-size-sm',
    base:   '--text-size-base',
    lg:     '--text-size-lg',
    xl:     '--text-size-xl',
    '2xl':  '--text-size-2xl',
    '3xl':  '--text-size-3xl',
    '4xl':  '--text-size-4xl',
    '5xl':  '--text-size-5xl',
    '6xl':  '--text-size-6xl',
    '7xl':  '--text-size-7xl',
  },
  // Composed tokens (driven by data-text-family / data-text-weight / data-text-style)
  familyComposed: '--text-family-mode-family',
  weightComposed: '--text-weight-mode-weight',
  // Manual overrides (bypass data attribute cascade)
  family: {
    primary:    '--text-family-manual-primary',
    secondary:  '--text-family-manual-secondary',
    wireframes: '--text-family-manual-wireframes',
  },
  weight: {
    light:    '--text-weight-manual-light',
    normal:   '--text-weight-manual-normal',
    medium:   '--text-weight-manual-medium',
    bold:     '--text-weight-manual-bold',
  },
  style: {
    light:    '--text-style-manual-light',
    normal:   '--text-style-manual-normal',
    medium:   '--text-style-manual-medium',
    semibold: '--text-style-manual-semibold',
    bold:     '--text-style-manual-bold',
  },
  tracking: {
    tight:  '--text-tracking-tight',
    normal: '--text-tracking-normal',
    wide:   '--text-tracking-wide',
  },
  leading: {
    tight:  '--text-leading-tight',
    normal: '--text-leading-normal',
    wide:   '--text-leading-wide',
  },
} as const;

// ── Icon sizes ────────────────────────────────────────────────────────────────

export const iconSize = {
  '3xs': '--size-icon-3xs',
  '2xs': '--size-icon-2xs',
  xs:    '--size-icon-xs',
  sm:    '--size-icon-sm',
  base:  '--size-icon-base',
  md:    '--size-icon-md',
  lg:    '--size-icon-lg',
  xl:    '--size-icon-xl',
  '2xl': '--size-icon-2xl',
  '3xl': '--size-icon-3xl',
  '4xl': '--size-icon-4xl',
} as const;

// ── Component size tokens (driven by data-size) ───────────────────────────────

export const componentSize = {
  avatar:        '--size-avatar',
  avatarInitial: '--size-avatar-initial',
  buttonText:    '--size-button-text',
  buttonIcon:    '--size-button-icon',
  buttonX:       '--size-button-x',
  buttonY:       '--size-button-y',
  tagsText:      '--size-tags-text',
  tagsIcon:      '--size-tags-icon',
  tagsX:         '--size-tags-x',
  tagsY:         '--size-tags-y',
  pillText:      '--size-pill-text',
  pillIcon:      '--size-pill-icon',
  pillX:         '--size-pill-x',
  pillY:         '--size-pill-y',
} as const;

// ── Toggle / switch size tokens ───────────────────────────────────────────────

export const toggleSize = {
  size:            '--toggle-size',
  sizeX:           '--toggle-size-x',
  roundedOutside:  '--toggle-rounded-outside',
  roundedInside:   '--toggle-rounded-inside',
  paddingInside:   '--toggle-padding-inside',
  paddingOutside:  '--toggle-padding-outside',
} as const;

// ── Opacity ───────────────────────────────────────────────────────────────────

export const opacity = {
  component: '--component-opacity',
} as const;

// ── Convenience: wrap a token name for use in inline styles ──────────────────
// token(surface[1]) → 'var(--surface-01)'

export function token(varName: string): string {
  return `var(${varName})`;
}
