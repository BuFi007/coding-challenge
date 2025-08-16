import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';

// Define the meta object - REQUIRED for Storybook CSF
const meta: Meta = {
  title: 'Welcome/Design System',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Welcome to the BUFI Design System 👻 a comprehensive collection of reusable components and design patterns with enhanced theming.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Welcome component definition
const Welcome: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">
      {/* Header */}
      <header className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Welcome to BUFI UI Design System
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          A comprehensive collection of reusable components and design patterns
        </p>
      </header>

      {/* Theme Demo */}
      <section className="bg-white dark:bg-gray-900 rounded-lg p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
          🎨 Enhanced Theme Switching
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          ✅ <strong>FIXED:</strong> Selected sidebar items now have perfect visibility! Click the
          theme toggle in the toolbar and notice how everything switches seamlessly, including the
          selected story in the sidebar.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-gray-200 dark:border-gray-600">
            <h3 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">
              ✨ Light Theme
            </h3>
            <p className="text-sm text-purple-700 dark:text-purple-200">
              Clean, bright interface with perfect contrast and BUFI brand colors
            </p>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-600">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">🌙 Dark Theme</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Elegant darker interface with BUFI brand colors made for Enterprise plan
            </p>
          </div>
        </div>

        {/* Branding showcase */}
        <div className="mt-6 p-4 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 rounded-lg text-white">
          <h3 className="font-semibold mb-2">🚀 Enhanced UI Kit</h3>
          <ul className="text-sm space-y-1 list-disc list-inside">
            <li>
              <a
                href="https://ui.shadcn.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                shadcn/ui
              </a>
            </li>
            <li>
              <a
                href="https://www.radix-ui.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Radix UI
              </a>
            </li>
            <li>
              <a
                href="https://tailwindcss.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Tailwind CSS 3
              </a>
            </li>
            <li>
              <a
                href="https://www.typescriptlang.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Typescript
              </a>
            </li>
            <li>
              <a
                href="https://magicui.design/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Magic UI
              </a>
            </li>
            <li>
              <a
                href="https://storybook.js.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Storybook 9
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
            <span className="text-2xl">🧩</span>
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Component Library</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Explore our comprehensive collection of UI components
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 p-6 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
            <span className="text-2xl">🎨</span>
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Design System</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Consistent design tokens and patterns
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 p-6 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm">
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4">
            <span className="text-2xl">⚡</span>
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Performance</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Optimized for speed and accessibility. Use Storybook to test components and patterns
            through this app
          </p>
        </div>
      </section>

      {/* Getting Started */}
      <section className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-6 border border-gray-200 dark:border-gray-600">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
          🚀 Getting Started
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Explore Components</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
              Browse our component library in the sidebar to see all available components and their
              variations.
            </p>
            <div className="space-y-2">
              <a
                href="/?path=/story/welcome-brand--brand-guidelines"
                className="inline-flex items-center text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-200 text-sm font-bold transition-colors"
              >
                🎨 View Brand Guidelines & Color Palette →
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-gray-900 dark:text-white">Documentation</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Each component includes comprehensive documentation, usage examples, and accessibility
              guidelines.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-600 pt-6">
        <p>Built with ❤️ by the BUFI team</p>
      </footer>
    </div>
  );
};

export const Introduction: Story = {
  name: '👋 Welcome',
  render: () => <Welcome />,
};

export const LightTheme: Story = {
  name: '☀️ Light Theme Preview',
  globals: {
    theme: 'light',
  },
  render: () => <Welcome />,
};

export const DarkTheme: Story = {
  name: '🌙 Dark Theme Preview',
  globals: {
    theme: 'dark',
  },
  render: () => <Welcome />,
};
