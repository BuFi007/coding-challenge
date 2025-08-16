import { dirname, join } from 'path';
import type { StorybookConfig } from '@storybook/nextjs-vite';

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that use Yarn PnP or are set up within a monorepo.
 */
function getAbsolutePath(value: string): any {
  return dirname(require.resolve(join(value, 'package.json')));
}

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  framework: {
    name: getAbsolutePath('@storybook/nextjs-vite'),
    options: {
      builder: {
        viteConfigPath: undefined, // Use default Vite config
      },
    },
  },
  docs: {
    defaultName: 'Documentation', // Default tab name for docs
  },
  typescript: {
    check: false,
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      propFilter: prop => (prop.parent ? !/node_modules/.test(prop.parent.fileName) : true),
    },
  },
  core: {
    disableTelemetry: false, // Enable telemetry for better Storybook improvements
  },
  // Enable Storybook 9 features
  features: {
    experimentalRSC: false, // React Server Components support
  },
  // Vite config optimizations for Next.js
  viteFinal: async config => {
    // Optimize build for better performance
    config.build = {
      ...config.build,
      rollupOptions: {
        ...config.build?.rollupOptions,
        output: {
          manualChunks: id => {
            // Split vendor chunks for better caching
            if (id.includes('node_modules')) {
              if (id.includes('react') || id.includes('react-dom')) {
                return 'react-vendor';
              }
              if (id.includes('lucide-react') || id.includes('@radix-ui')) {
                return 'ui-vendor';
              }
              if (id.includes('next')) {
                return 'next-vendor';
              }
              return 'vendor';
            }
          },
        },
      },
    };

    // Add aliases for better imports
    config.resolve = {
      ...config.resolve,
      alias: {
        ...config.resolve?.alias,
        '@': join(__dirname, '../src'),
      },
    };

    return config;
  },
  // Environment variables for testing
  env: config => ({
    ...config,
    STORYBOOK_TEST_RUNNER: 'true',
  }),
  // Static directories for assets
  staticDirs: ['../public'],
};

export default config;
