import React from 'react';
import AvatarBlock from '../../components/AvatarBlock';

export default {
  title: 'Molecules / Avatar Block',
  component: AvatarBlock,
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
      Avatar Block
    </h1>
    <p style={{
      margin: 0,
      fontFamily: 'Nunito Sans, sans-serif',
      fontSize: 'var(--text-size-base)',
      color: 'var(--content-01)',
      maxWidth: '40rem',
      lineHeight: 1.6,
    }}>
      Combines an avatar with a user's name and an optional subtitle or metadata line, used in profiles, comments, and lists.
    </p>
  </div>
);
