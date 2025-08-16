import { create, themes } from '@storybook/theming/create';

const baseTheme = {
  fontBase: '"Poppins", "Inter", "SF Pro Display", system-ui, sans-serif',
  fontCode: '"Fira Code", "SF Mono", "Monaco", monospace',

  // BUFI Brand Identity
  brandTitle: '✨ BUFI Design System',
  brandUrl: 'https://bu.finance',
  brandImage: '/BUFI-ISO.png',
  brandTarget: '_self',



  // Grid and spacing
  gridCellSize: 16,
};

const lightTheme = create({
  ...themes.light,
  ...baseTheme,
  base: 'light',

  // Primary brand colors - BUFI Purple Palette
  colorPrimary: '#6954CF', // Primary purple
  colorSecondary: '#8B7CF6', // Light purple accent

  // UI Background - Clean and modern
  appBg: '#FAFBFF', // Very light purple tint
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFFFFF',
  appBorderColor: '#E2E8F0',

  // Text colors - High contrast for accessibility
  textColor: '#1A202C', // Dark gray
  textInverseColor: '#FFFFFF',
  textMutedColor: '#64748B', // Medium gray

  // Toolbar colors - Professional look
  barTextColor: '#374151',
  barHoverColor: '#6954CF',
  barSelectedColor: '#6954CF',
  barBg: 'rgba(255, 255, 255, 0.98)',

  // Form elements - Consistent with brand
  inputBg: '#F8FAFC',
  inputBorder: '#CBD5E1',
  inputTextColor: '#1A202C',

  // Interactive elements
  buttonBg: '#6954CF',
  buttonBorder: '#6954CF',
  booleanBg: '#F8FAFC',
  booleanSelectedBg: '#6954CF',
});

const darkTheme = create({
  ...themes.dark,
  ...baseTheme,
  base: 'dark',

  // Primary brand colors - Adjusted for dark mode
  colorPrimary: '#A78BFA', // Brighter purple for dark mode
  colorSecondary: '#C4B5FD', // Even lighter accent

  // UI Background - Deep and elegant
  appBg: '#0F0F23', // Deep navy
  appContentBg: '#1A1A2E', // Slightly lighter navy
  appPreviewBg: '#FFFFFF', // Keep preview white for components
  appBorderColor: '#2D3748',

  // Text colors - Optimized for dark mode
  textColor: '#F1F5F9', // Light gray
  textInverseColor: '#1A202C',
  textMutedColor: '#94A3B8', // Medium light gray

  // Toolbar colors - Elegant dark theme
  barTextColor: '#F8FAFC',
  barHoverColor: '#A78BFA',
  barSelectedColor: '#C4B5FD',
  barBg: 'rgba(26, 26, 46, 0.98)',

  // Form elements - Dark theme optimized
  inputBg: '#2D3748',
  inputBorder: '#4A5568',
  inputTextColor: '#F1F5F9',

  // Interactive elements
  buttonBg: '#A78BFA',
  buttonBorder: '#A78BFA',
  booleanBg: '#2D3748',
  booleanSelectedBg: '#A78BFA',
});

export default lightTheme;
export { lightTheme, darkTheme };
