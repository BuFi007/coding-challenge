import type { Preview } from '@storybook/nextjs-vite';
import React from 'react';

import '../src/globals.css';

const preview: Preview = {
  parameters: {
    // Story ordering configuration
    options: {
      storySort: {
        order: ['Welcome', 'Components', '*'],
        method: 'alphabetical',
      },
    },
    actions: {
      argTypesRegex: '^on[A-Z].*',
      // Automatically detect action args
      handles: ['mouseover', 'click'],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
        boolean: /^is[A-Z]|^has[A-Z]|^should[A-Z]/,
      },
      expanded: true, // Expand controls by default
      sort: 'requiredFirst', // Show required controls first
    },
    docs: {
      // Automatically generate docs for all stories
      autodocs: 'tag',
      story: {
        inline: true,
        height: '600px',
      },
      canvas: {
        sourceState: 'shown', // Show source code by default
      },
    },
    // Viewport configuration for responsive testing (using built-in viewports)
    viewport: {
      defaultViewport: 'responsive',
    },
    // Background colors for testing components
    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          value: '#ffffff',
        },
        {
          name: 'dark',
          value: '#0a0a0a',
        },
        {
          name: 'gray',
          value: '#f8f9fa',
        },
        {
          name: 'blue',
          value: '#0ea5e9',
        },
      ],
      grid: {
        disable: false,
        cellSize: 8,
        opacity: 0.5,
        cellAmount: 4,
      },
    },
    // Layout configuration
    layout: 'centered', // Default layout for stories
    // Accessibility configuration
    a11y: {
      element: '#storybook-root',
      config: {
        rules: [
          // Custom accessibility rules
          {
            id: 'autocomplete-valid',
            enabled: true,
          },
          {
            id: 'button-name',
            enabled: true,
          },
          {
            id: 'color-contrast',
            enabled: true,
          },
          {
            id: 'focus-order-semantics',
            enabled: true,
          },
          {
            id: 'form-field-multiple-labels',
            enabled: true,
          },
          {
            id: 'landmark-one-main',
            enabled: false, // Often not applicable in component stories
          },
          {
            id: 'page-has-heading-one',
            enabled: false, // Often not applicable in component stories
          },
          {
            id: 'region',
            enabled: false, // Often not applicable in component stories
          },
        ],
      },
      options: {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'],
        },
      },
      manual: false,
    },
    // Test configuration for Storybook test runner
    test: {
      // Configure test runner options
      dangerouslyIgnoreUnhandledErrors: false,
      clearMocks: true,
      restoreMocks: true,
    },
  },
  // Global types for toolbar controls
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circle', // Using a simple, reliable icon
        items: [
          { value: 'light', title: 'Light Theme', right: '☀️' },
          { value: 'dark', title: 'Dark Theme', right: '🌙' },
        ],
        dynamicTitle: true,
        showName: false,
      },
    },
    locale: {
      description: 'Internationalization locale',
      defaultValue: 'en',
      toolbar: {
        title: 'Locale',
        icon: 'globe',
        items: [
          { value: 'en', title: 'English', right: '🇺🇸' },
          { value: 'es', title: 'Español', right: '🇪🇸' },
          { value: 'fr', title: 'Français', right: '🇫🇷' },
          { value: 'de', title: 'Deutsch', right: '🇩🇪' },
          { value: 'it', title: 'Italiano', right: '🇮🇹' },
          { value: 'pt', title: 'Português', right: '🇵🇹' },
          { value: 'ru', title: 'Русский', right: '🇷🇺' },
          { value: 'ja', title: '日本語', right: '🇯🇵' },
          { value: 'uk', title: 'Українська', right: '🇺🇦' },
        ],
        dynamicTitle: true,
      },
    },
    density: {
      description: 'Component density',
      defaultValue: 'default',
      toolbar: {
        title: 'Density',
        icon: 'component',
        items: [
          { value: 'compact', title: 'Compact' },
          { value: 'default', title: 'Default' },
          { value: 'comfortable', title: 'Comfortable' },
        ],
        dynamicTitle: true,
      },
    },
  },

  decorators: [
    // Theme decorator - mimicking next-themes behavior
    (Story, context) => {
      const { globals } = context;
      const theme = globals.theme || 'light';
      
      // Debug logging
      React.useEffect(() => {
        console.log('🎨 Theme changed to:', theme, 'from globals:', globals);
      }, [theme]);
      
      // Apply theme like next-themes does - to html element with class attribute
      React.useEffect(() => {
        const htmlElement = document.documentElement;
        const bodyElement = document.body;
        
        // Remove existing theme classes
        htmlElement.classList.remove('light', 'dark');
        bodyElement.classList.remove('light', 'dark');
        
        // Add current theme class (like next-themes)
        htmlElement.classList.add(theme);
        htmlElement.setAttribute('data-theme', theme);
        
        // Apply to body as well for better coverage
        bodyElement.classList.add(theme);
        bodyElement.setAttribute('data-theme', theme);
        
        // Update CSS custom properties for Storybook UI
        document.documentElement.style.setProperty('--sb-theme', theme);
        
      }, [theme]);

      // Return story wrapped in theme context
      return React.createElement(
        'div',
        {
          className: `storybook-preview ${theme}`,
          'data-theme': theme,
          style: {
            minHeight: '100vh',
            backgroundColor: 'hsl(var(--background))',
            color: 'hsl(var(--foreground))',
            transition: 'background-color 0.3s ease, color 0.3s ease',
          },
        },
        React.createElement(Story)
      );
    },
    
    // Layout decorator for consistent spacing
    (Story, context) => {
      const { globals } = context;
      const densityClass = `storybook-wrapper ${globals.density || 'default'}`;
      const padding =
        globals.density === 'compact' ? '8px' : globals.density === 'comfortable' ? '24px' : '16px';

      return React.createElement(
        'div',
        {
          className: densityClass,
          'data-testid': 'storybook-wrapper',
          style: {
            padding,
          },
        },
        React.createElement(Story)
      );
    },
  ],
  // Tags configuration
  tags: ['autodocs'],
  // Initialize globals with simple defaults
  initialGlobals: {
    theme: 'light',
    locale: 'en',
    density: 'default',
  },
};

export default preview;
