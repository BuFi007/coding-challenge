import { addons } from 'storybook/manager-api';
import { lightTheme, darkTheme } from './theme';

// Set initial light theme
addons.setConfig({
  theme: lightTheme,
});

// Listen for theme changes from globals
addons.register('theme-manager', api => {
  // Function to update manager theme based on globals
  const updateManagerTheme = () => {
    try {
      const globals = api.getGlobals();
      const currentTheme = globals?.theme || 'light';
      const newTheme = currentTheme === 'dark' ? darkTheme : lightTheme;

      addons.setConfig({ theme: newTheme });
    } catch (error) {
      if (process.env.NODE_ENV === 'development') {
        console.warn('Cou ld not update manager theme:', error);
      }
    }
  };

  // Listen for global changes
  api.on('globalsUpdated', updateManagerTheme);

  // Set initial theme based on URL params if present
  const urlParams = new URLSearchParams(window.location.search);
  const urlGlobals = urlParams.get('globals');
  if (urlGlobals && urlGlobals.includes('theme:dark')) {
    addons.setConfig({ theme: darkTheme });
  }
});
