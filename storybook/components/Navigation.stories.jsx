import React from 'react';
import Navigation from '../../components/Navigation';

export default {
  title: 'Organisms / Navigation',
  component: Navigation,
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
      Navigation
    </h1>
    <p style={{
      margin: 0,
      fontFamily: 'Nunito Sans, sans-serif',
      fontSize: 'var(--text-size-base)',
      color: 'var(--content-01)',
      maxWidth: '40rem',
      lineHeight: 1.6,
    }}>
      The primary top-level navigation structure for moving between major sections of the application.
    </p>
  </div>
);
