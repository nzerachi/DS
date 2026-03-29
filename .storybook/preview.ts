import React from 'react';
import '../css/index.css';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import type { Preview } from '@storybook/react-vite';

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute({
      themes: {
        Dark: 'dark',
        Light: 'light',
      },
      defaultTheme: 'Dark',
      attributeName: 'data-theme',
    }),
    (Story) => React.createElement(
      'div',
      { style: { background: 'var(--base-00)', minHeight: '100vh' } },
      React.createElement(Story)
    ),
  ],
  parameters: {
    backgrounds: { disable: true },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
