import React from 'react';
import Avatar from '../../components/Avatar';

export default {
  title: 'Atoms / Avatar',
  component: Avatar,
  parameters: { layout: 'centered' },
  argTypes: {
    type: {
      control: 'select',
      options: ['image', 'initial', 'icon'],
      description: 'Content displayed inside the avatar',
    },
    size: {
      control: 'select',
      options: ['sm', 'base', 'lg', 'xl'],
      description: 'Avatar size — 24 / 32 / 40 / 48px',
    },
    shape: {
      control: 'select',
      options: ['circle', 'square'],
      description: 'Border-radius shape',
    },
    style: {
      control: 'select',
      options: ['grey', 'cta', 'brand', 'alert'],
      description: 'Style token group wired to the CSS cascade',
    },
    initialLetter: {
      control: 'text',
      description: 'Up to two characters shown when type=initial',
    },
    src: {
      control: 'text',
      description: 'Image URL when type=image',
    },
    alt: {
      control: 'text',
      description: 'Alt text for the image',
    },
  },
};

// ─── Playground (interactive controls) ───────────────────────────────────────

export const Playground = {
  args: {
    type: 'initial',
    initialLetter: 'DL',
    size: 'base',
    shape: 'circle',
    style: 'cta',
    src: '',
    alt: '',
  },
};

// ─── Shared layout helpers ────────────────────────────────────────────────────

const Row = ({ children, gap = 'var(--gap-xl)' }) => (
  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap }}>
    {children}
  </div>
);

const Section = ({ title, children }) => (
  <div style={{ padding: '2rem', borderBottom: '1px solid var(--border-01)' }}>
    <h2 style={{
      margin: '0 0 1.25rem',
      fontFamily: 'Oswald, sans-serif',
      fontSize: 'var(--text-size-xs)',
      fontWeight: 400,
      color: 'var(--content-01)',
      textTransform: 'uppercase',
      letterSpacing: '0.12em',
    }}>
      {title}
    </h2>
    {children}
  </div>
);

const Label = ({ children }) => (
  <span style={{
    fontFamily: 'Nunito Sans, sans-serif',
    fontSize: 'var(--text-size-xs)',
    color: 'var(--content-01)',
  }}>
    {children}
  </span>
);

const Stack = ({ label, children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--gap-sm)' }}>
    {children}
    <Label>{label}</Label>
  </div>
);

// ─── Default (full reference page) ───────────────────────────────────────────

export const Default = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ background: 'var(--base-00)', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ padding: '3rem 2rem 2rem', borderBottom: '1px solid var(--border-01)' }}>
        <h1 style={{
          margin: '0 0 0.75rem',
          fontFamily: 'Oswald, sans-serif',
          fontSize: 'var(--text-size-2xl)',
          fontWeight: 400,
          color: 'var(--content-02)',
          letterSpacing: '0.02em',
        }}>
          Avatar
        </h1>
        <p style={{
          margin: 0,
          fontFamily: 'Nunito Sans, sans-serif',
          fontSize: 'var(--text-size-base)',
          color: 'var(--content-01)',
          maxWidth: '40rem',
          lineHeight: 1.6,
        }}>
          Displays a user's profile image, initials, or a placeholder icon.
          Supports four sizes, two shapes, and four style groups.
          All colours, sizes, and borders are wired to the design token cascade.
        </p>
      </div>

      {/* Sizes */}
      <Section title="Sizes">
        <Row gap="var(--gap-2xl)">
          {[
            { size: 'sm',   label: 'sm · 24px'  },
            { size: 'base', label: 'base · 32px' },
            { size: 'lg',   label: 'lg · 40px'  },
            { size: 'xl',   label: 'xl · 48px'  },
          ].map(({ size, label }) => (
            <Stack key={size} label={label}>
              <Avatar type="initial" initialLetter="DL" size={size} style="cta" />
            </Stack>
          ))}
        </Row>
      </Section>

      {/* Types */}
      <Section title="Types">
        <Row gap="var(--gap-2xl)">
          <Stack label="Image">
            <Avatar type="image" src="https://i.pravatar.cc/48" alt="User" size="xl" style="grey" />
          </Stack>
          <Stack label="Initial">
            <Avatar type="initial" initialLetter="DL" size="xl" style="cta" />
          </Stack>
          <Stack label="Icon">
            <Avatar type="icon" size="xl" style="grey" />
          </Stack>
        </Row>
      </Section>

      {/* Styles */}
      <Section title="Styles">
        <Row gap="var(--gap-xl)">
          {['grey', 'cta', 'brand', 'alert'].map(v => (
            <Stack key={v} label={v}>
              <Avatar type="initial" initialLetter="DL" size="lg" style={v} />
            </Stack>
          ))}
        </Row>
      </Section>

      {/* Shapes */}
      <Section title="Shapes">
        <Row gap="var(--gap-2xl)">
          {[
            { size: 'sm',   label: 'sm circle',   shape: 'circle' },
            { size: 'sm',   label: 'sm square',   shape: 'square' },
            { size: 'base', label: 'base circle',  shape: 'circle' },
            { size: 'base', label: 'base square',  shape: 'square' },
            { size: 'lg',   label: 'lg circle',   shape: 'circle' },
            { size: 'lg',   label: 'lg square',   shape: 'square' },
            { size: 'xl',   label: 'xl circle',   shape: 'circle' },
            { size: 'xl',   label: 'xl square',   shape: 'square' },
          ].map(({ size, label, shape }) => (
            <Stack key={label} label={label}>
              <Avatar type="initial" initialLetter="DL" size={size} shape={shape} style="cta" />
            </Stack>
          ))}
        </Row>
      </Section>

      {/* Styles × Shapes */}
      <Section title="Styles · circle vs square">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-xl)' }}>
          {['grey', 'cta', 'brand', 'alert'].map(v => (
            <Row key={v} gap="var(--gap-xl)">
              <div style={{
                width: '5rem',
                fontFamily: 'Nunito Sans, sans-serif',
                fontSize: 'var(--text-size-xs)',
                color: 'var(--content-01)',
                display: 'flex',
                alignItems: 'center',
              }}>
                {v}
              </div>
              <Avatar type="initial" initialLetter="DL" size="lg" shape="circle" style={v} />
              <Avatar type="initial" initialLetter="DL" size="lg" shape="square" style={v} />
              <Avatar type="icon" size="lg" shape="circle" style={v} />
              <Avatar type="icon" size="lg" shape="square" style={v} />
            </Row>
          ))}
        </div>
      </Section>

    </div>
  ),
};
