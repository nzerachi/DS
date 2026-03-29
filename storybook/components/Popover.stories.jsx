import React from 'react';
import Popover from '../../components/Popover';

export default {
  title: 'Molecules / Popover',
  component: Popover,
  parameters: { layout: 'fullscreen' },
};

export const Default = () => (
  <div style={{ background: 'var(--base-00)', minHeight: '100vh', padding: '3rem 2rem' }}>
    <h1 style={{
      margin: '0 0 0.75rem',
      fontFamily: 'Oswald, sans-serif',
      fontSize: 'var(--text-size-2xl)',
      fontWeight: 400,
      color: 'var(--content-02)',
      letterSpacing: '0.02em',
    }}>
      Popover
    </h1>
    <p style={{
      margin: 0,
      fontFamily: 'Nunito Sans, sans-serif',
      fontSize: 'var(--text-size-base)',
      color: 'var(--content-01)',
      maxWidth: '40rem',
      lineHeight: 1.6,
    }}>
      A floating panel that appears on demand to surface contextual content, options, or lightweight forms without interrupting flow.
    </p>
  </div>
);
