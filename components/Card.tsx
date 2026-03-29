import React from 'react';

interface CardProps {
  /** Visual style palette */
  style?: 'grey' | 'cta' | 'brand' | 'alert';
  /** Priority tier affects surface / border intensity */
  priority?: 'primary' | 'secondary' | 'tertiary';
  /** Card size */
  size?: 'sm' | 'base' | 'lg' | 'xl';
  /** Optional header image or media element */
  media?: React.ReactNode;
  /** Card title */
  title?: string;
  /** Supporting text below the title */
  description?: string;
  /** Slot for badge, tag, or pill */
  badge?: React.ReactNode;
  /** Footer slot — typically holds action buttons */
  footer?: React.ReactNode;
  /** Full custom body replacing the default title/description slot */
  children?: React.ReactNode;
  /** Whether the card has a hover/active interactive state */
  interactive?: boolean;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
  className?: string;
}

const SUBSTYLE_DEFAULT: Record<string, Record<string, string>> = {
  grey:  { 'data-grey':  'eclipse' },
  cta:   { 'data-cta':   'nebula'  },
  alert: { 'data-alert': 'error'   },
  brand: { 'data-brand': 'jupiter' },
};

const PADDING: Record<string, string> = {
  sm:   'var(--padding-sm)',
  base: 'var(--padding-base)',
  lg:   'var(--padding-md)',
  xl:   'var(--padding-md)',
};

const TITLE_SIZE: Record<string, string> = {
  sm:   'var(--text-size-sm)',
  base: 'var(--text-size-base)',
  lg:   'var(--text-size-lg)',
  xl:   'var(--text-size-xl)',
};

export default function Card({
  style = 'grey',
  priority = 'primary',
  size = 'base',
  media,
  title,
  description,
  badge,
  footer,
  children,
  interactive = false,
  onClick,
  className,
}: CardProps) {
  const [hovered, setHovered] = React.useState(false);
  const substyle = SUBSTYLE_DEFAULT[style] ?? { 'data-grey': 'eclipse' };
  const pad = PADDING[size] ?? 'var(--padding-base)';

  return (
    <div
      data-style={style}
      {...substyle}
      data-priority={priority}
      data-size={size}
      data-status={interactive && hovered ? 'hover' : 'default'}
      className={className}
      onClick={interactive ? onClick : undefined}
      onMouseEnter={interactive ? () => setHovered(true) : undefined}
      onMouseLeave={interactive ? () => setHovered(false) : undefined}
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--surface-00)',
        border: 'var(--border-width-sm) solid var(--border-01)',
        borderRadius: 'var(--rounded-md)',
        overflow: 'hidden',
        cursor: interactive ? 'pointer' : 'default',
        transition: 'box-shadow 0.15s ease, border-color 0.15s ease',
        boxShadow: interactive && hovered
          ? '0 4px 16px 0 color-mix(in srgb, var(--border-02) 30%, transparent)'
          : 'none',
      }}
    >
      {/* Media / image area */}
      {media && (
        <div style={{
          width: '100%',
          background: 'var(--surface-01)',
          flexShrink: 0,
          overflow: 'hidden',
          minHeight: size === 'sm' ? '8rem' : size === 'xl' ? '16rem' : '12rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {media}
        </div>
      )}

      {/* Body */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: pad, gap: 'var(--gap-sm)' }}>
        {badge && <div style={{ display: 'flex' }}>{badge}</div>}

        {children ?? (
          <>
            {title && (
              <h3 style={{
                margin: 0,
                fontFamily: 'Oswald, sans-serif',
                fontSize: TITLE_SIZE[size] ?? 'var(--text-size-base)',
                fontWeight: 400,
                color: 'var(--content-02)',
                letterSpacing: '0.02em',
                lineHeight: 1.25,
              }}>
                {title}
              </h3>
            )}
            {description && (
              <p style={{
                margin: 0,
                fontFamily: 'Nunito Sans, sans-serif',
                fontSize: 'var(--text-size-sm)',
                color: 'var(--content-01)',
                lineHeight: 1.6,
              }}>
                {description}
              </p>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      {footer && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--gap-sm)',
          padding: `var(--gap-sm) ${pad}`,
          borderTop: 'var(--border-width-sm) solid var(--border-00)',
          background: 'var(--surface-01)',
        }}>
          {footer}
        </div>
      )}
    </div>
  );
}
