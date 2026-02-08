import { definePreview } from '@storybook/react-vite';

// This `.type()` chain causes:
// CSF Parsing error: Expected 'ObjectExpression' but found 'CallExpression' instead in 'CallExpression'.
export default definePreview({
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },

  addons: [],
}).type<{
  parameters: {
    customParam?: string;
  };
}>();
