import preview from '../../.storybook/preview';
import { Button } from './Button';

const meta = preview.meta({
  title: 'Button',
  component: Button,
});

export const Primary = meta.story({
  args: {
    label: 'Button',
  },
});
