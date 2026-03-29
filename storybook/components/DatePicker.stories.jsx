import React from 'react';
import DatePicker from '../../components/DatePicker';

export default {
  title: 'Molecules / Date Picker',
  component: DatePicker,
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
      Date Picker
    </h1>
    <p style={{
      margin: '0 0 2rem',
      fontFamily: 'Nunito Sans, sans-serif',
      fontSize: 'var(--text-size-base)',
      color: 'var(--content-01)',
      maxWidth: '40rem',
      lineHeight: 1.6,
    }}>
      An input component for selecting a single date using a calendar-style interface.
    </p>
    <DatePicker />
  </div>
);
