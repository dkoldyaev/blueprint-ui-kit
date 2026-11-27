import { Kbd, Text } from './Text';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof Kbd> = {
  title: 'Components/Text/Kbd',
  component: Kbd,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic keyboard keycap component (`<kbd>`). Renders individual keys and keyboard shortcuts (`Ctrl + K`, `Esc`, `Enter`) with a crisp Blueprint border.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    children: 'Ctrl + K',
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'Key name or shortcut combination rendered inside `<kbd>`.',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class applied to the `<kbd>` element.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Kbd>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story: 'Base interactive demonstration of `Kbd` with all controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Kbd — Keyboard key / Shortcut (&lt;kbd&gt;)
        </Text>
        <Text variant="caption" tone="secondary">
          Semantic &lt;kbd&gt; element for visualizing hotkeys and keyboard navigation hints.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Kbd {...args} />
        </div>
      </div>
    </div>
  ),
};

export const PropChildren: Story = {
  name: 'children (Control: children)',
  args: {
    children: '⌘ + Shift + P',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `children` prop with a single `children` control.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          children (Control: children)
        </Text>
        <Text variant="caption" tone="secondary">
          Set the keycap or shortcut label in the children control:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Kbd>{args.children}</Kbd>
        </div>
      </div>
    </div>
  ),
};
