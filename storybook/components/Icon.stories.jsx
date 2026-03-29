import React, { useState, useMemo, useCallback } from 'react';
import * as PhosphorIcons from '@phosphor-icons/react';
import Icon from '../../components/Icon';

// ─── Icon catalogue ───────────────────────────────────────────────────────────

const ALL_ICONS = Object.entries(PhosphorIcons)
  .filter(([key]) => key.endsWith('Icon') && key !== 'IconContext')
  .map(([key, Component]) => ({ name: key.replace(/Icon$/, ''), Component }))
  .sort((a, b) => a.name.localeCompare(b.name));

const WEIGHTS = ['thin', 'light', 'regular', 'bold', 'fill', 'duotone'];
const SIZES   = [16, 20, 24, 32, 40, 48];

// ─── Shared styles ────────────────────────────────────────────────────────────

const controlButtonBase = {
  padding: 'var(--padding-xs) var(--padding-base)',
  borderRadius: 'var(--rounded-xs)',
  border: 'var(--border-width-sm) solid var(--border-01)',
  background: 'transparent',
  color: 'var(--content-02)',
  fontFamily: 'Nunito Sans, sans-serif',
  fontSize: 'var(--text-size-xs)',
  cursor: 'pointer',
  transition: 'background 100ms, border-color 100ms, color 100ms',
};

const controlButtonActive = {
  ...controlButtonBase,
  background: 'var(--priority-base)',
  color: 'var(--priority-content)',
  borderColor: 'transparent',
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function ControlRow({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--gap-xs)', flexWrap: 'wrap' }}>
      {children}
    </div>
  );
}

function ControlLabel({ children }) {
  return (
    <span style={{
      fontFamily: 'Nunito Sans, sans-serif',
      fontSize: 'var(--text-size-xs)',
      color: 'var(--content-01)',
      marginRight: 'var(--gap-xs)',
    }}>
      {children}
    </span>
  );
}

function IconCell({ name, Component, size, weight }) {
  const [copied, setCopied] = useState(false);

  const handleClick = useCallback(() => {
    navigator.clipboard?.writeText(name).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }, [name]);

  return (
    <button
      onClick={handleClick}
      title={`${name} · click to copy name`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--gap-sm)',
        padding: 'var(--padding-md) var(--padding-xs)',
        background: copied ? 'var(--surface-02)' : 'transparent',
        border: 'var(--border-width-sm) solid',
        borderColor: copied ? 'var(--border-02)' : 'transparent',
        borderRadius: 'var(--rounded-xs)',
        cursor: 'pointer',
        transition: 'background 100ms, border-color 100ms',
        minWidth: 0,
      }}
      onMouseEnter={e => {
        if (!copied) {
          e.currentTarget.style.background = 'var(--surface-01)';
          e.currentTarget.style.borderColor = 'var(--border-01)';
        }
      }}
      onMouseLeave={e => {
        if (!copied) {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.borderColor = 'transparent';
        }
      }}
    >
      <Component size={size} weight={weight} color="var(--content-02)" />
      <span style={{
        fontFamily: 'Nunito Sans, sans-serif',
        fontSize: 'var(--text-size-3xs)',
        color: copied ? 'var(--content-03)' : 'var(--content-01)',
        textAlign: 'center',
        wordBreak: 'break-word',
        lineHeight: 1.3,
        maxWidth: '5.5rem',
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
      }}>
        {copied ? 'Copied!' : name}
      </span>
    </button>
  );
}

// ─── Story ────────────────────────────────────────────────────────────────────

export default {
  title: 'Atoms / Icon',
  component: Icon,
  parameters: { layout: 'fullscreen' },
};

export const Default = () => {
  const [search, setSearch]   = useState('');
  const [weight, setWeight]   = useState('regular');
  const [size,   setSize]     = useState(24);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return q
      ? ALL_ICONS.filter(({ name }) => name.toLowerCase().includes(q))
      : ALL_ICONS;
  }, [search]);

  return (
    /* Provide CTA nebula context so --priority-base resolves for active buttons */
    <div
      data-style="cta"
      data-cta="nebula"
      data-priority="primary"
      data-status="default"
      style={{ background: 'var(--base-00)', minHeight: '100vh', padding: '3rem 2rem' }}
    >
      {/* Header */}
      <h1 style={{
        margin: '0 0 0.5rem',
        fontFamily: 'Oswald, sans-serif',
        fontSize: 'var(--text-size-2xl)',
        fontWeight: 400,
        color: 'var(--content-02)',
        letterSpacing: '0.02em',
      }}>
        Icon
      </h1>
      <p style={{
        margin: '0 0 2rem',
        fontFamily: 'Nunito Sans, sans-serif',
        fontSize: 'var(--text-size-base)',
        color: 'var(--content-01)',
        maxWidth: '40rem',
        lineHeight: 1.6,
      }}>
        {ALL_ICONS.length.toLocaleString()} Phosphor icons — available in six weights.
        Click any icon to copy its name.
      </p>

      {/* Controls */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--gap-xl)',
        marginBottom: 'var(--gap-3xl)',
        padding: 'var(--padding-md)',
        background: 'var(--surface-01)',
        border: 'var(--border-width-sm) solid var(--border-01)',
        borderRadius: 'var(--rounded-base)',
      }}>
        {/* Search */}
        <input
          type="text"
          placeholder="Search icons…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: '100%',
            maxWidth: '24rem',
            padding: 'var(--padding-base) var(--padding-md)',
            background: 'var(--surface-02)',
            border: 'var(--border-width-sm) solid var(--border-01)',
            borderRadius: 'var(--rounded-xs)',
            color: 'var(--content-02)',
            fontFamily: 'Nunito Sans, sans-serif',
            fontSize: 'var(--text-size-base)',
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />

        {/* Weight */}
        <ControlRow>
          <ControlLabel>Weight</ControlLabel>
          {WEIGHTS.map(w => (
            <button
              key={w}
              onClick={() => setWeight(w)}
              style={weight === w ? controlButtonActive : controlButtonBase}
            >
              {w}
            </button>
          ))}
        </ControlRow>

        {/* Size */}
        <ControlRow>
          <ControlLabel>Size</ControlLabel>
          {SIZES.map(s => (
            <button
              key={s}
              onClick={() => setSize(s)}
              style={size === s ? controlButtonActive : controlButtonBase}
            >
              {s}
            </button>
          ))}
        </ControlRow>
      </div>

      {/* Result count */}
      <p style={{
        margin: '0 0 var(--gap-xl)',
        fontFamily: 'Nunito Sans, sans-serif',
        fontSize: 'var(--text-size-xs)',
        color: 'var(--content-01)',
      }}>
        {filtered.length.toLocaleString()} {filtered.length === 1 ? 'icon' : 'icons'}
        {search ? ` matching "${search}"` : ''}
      </p>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(6rem, 1fr))',
        gap: 'var(--gap-2xs)',
      }}>
        {filtered.map(({ name, Component }) => (
          <IconCell
            key={name}
            name={name}
            Component={Component}
            size={size}
            weight={weight}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: 'var(--padding-4xl) 0',
          color: 'var(--content-01)',
          fontFamily: 'Nunito Sans, sans-serif',
          fontSize: 'var(--text-size-base)',
        }}>
          No icons found for "{search}"
        </div>
      )}
    </div>
  );
};
