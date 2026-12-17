import { Code, Text } from './Text';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof Code> = {
  title: 'Components/Text/Code',
  component: Code,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic inline code component (`<code>`) styled in Blueprint technical monospace (`JetBrains Mono`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    children: 'var(--ui-grid-cell, 32px)',
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'Code snippet, token identifier, or CLI command rendered inside `<code>`.',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class applied to the `<code>` element.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Code>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story: 'Base interactive demonstration of `Code` with all controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          Code — Inline code fragment (&lt;code&gt;)
        </Text>
        <Text variant="caption" tone="secondary">
          Highlights technical identifiers, CSS tokens, and expressions in monospace font with a
          subtle border.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Code {...args} />
        </div>
      </div>
    </div>
  ),
};

export const PropChildren: Story = {
  name: 'children (Control: children)',
  args: {
    children: 'pnpm --filter @dkoldyaev/blueprint-ui-kit storybook',
  },
  parameters: {
    controls: {
      include: ['children'],
    },
    docs: {
      description: {
        story: 'Demonstrates the `children` prop with a single `children` control.',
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
          Enter a CLI command or token identifier in the children control:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <div>
          <Code>{args.children}</Code>
        </div>
      </div>
    </div>
  ),
};
