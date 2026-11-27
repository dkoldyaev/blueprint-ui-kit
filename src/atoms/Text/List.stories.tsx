import { List, ListItem, Text } from './Text';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';

const ALL_SPACINGS = ['compact', 'normal', 'relaxed'] as const;

const meta: Meta<typeof List> = {
  title: 'Components/Text/List',
  component: List,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Universal atomic list container (`<ul>` or `<ol>`). Supports switching between unordered and ordered lists (`ordered`) and configuring vertical item density (`spacing`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    ordered: false,
    spacing: 'normal',
  },
  argTypes: {
    ordered: {
      control: 'boolean',
      description:
        'When `true`, renders an ordered list (`<ol>`). When `false`, renders an unordered list (`<ul>`).',
    },
    spacing: {
      control: 'inline-radio',
      options: ALL_SPACINGS,
      description: 'Vertical spacing density between list items (`compact`, `normal`, `relaxed`).',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class applied to the list container.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof List>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `List` with all controls (`ordered`, `spacing`, `className`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          List — Universal list container (&lt;ul&gt; / &lt;ol&gt;)
        </Text>
        <Text variant="caption" tone="secondary">
          Container for structured checklists, specifications, and sequential steps.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <List {...args}>
          <ListItem>Dimension quantization on the 32px Blueprint Grid</ListItem>
          <ListItem>Strict TypeScript typing with zero raw CSS literals</ListItem>
          <ListItem>First-class dark and light theme parity</ListItem>
        </List>
      </div>
    </div>
  ),
};

export const PropOrdered: Story = {
  name: 'ordered (Control: ordered)',
  args: {
    ordered: true,
  },
  parameters: {
    controls: {
      include: ['ordered'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `ordered` prop with a single `ordered` control (`true` -> `<ol>`, `false` -> `<ul>`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          ordered (Control: ordered)
        </Text>
        <Text variant="caption" tone="secondary">
          Toggle ordered ({String(args.ordered)}) to switch between &lt;ol&gt; and &lt;ul&gt;:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <List ordered={args.ordered}>
          <ListItem>First architectural verification step</ListItem>
          <ListItem>Second token validation step</ListItem>
          <ListItem>Third static Storybook build step</ListItem>
        </List>
      </div>
    </div>
  ),
};

export const PropSpacing: Story = {
  name: 'spacing (Control: spacing)',
  args: {
    spacing: 'relaxed',
  },
  parameters: {
    controls: {
      include: ['spacing'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `spacing` prop with a single `spacing` control (`compact`, `normal`, `relaxed`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          spacing (Control: spacing)
        </Text>
        <Text variant="caption" tone="secondary">
          Select row density spacing (&quot;{args.spacing}&quot;) in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <List spacing={args.spacing}>
          <ListItem>Item 1 rendered with spacing=&quot;{args.spacing}&quot;</ListItem>
          <ListItem>Item 2 for evaluating vertical rhythm</ListItem>
          <ListItem>Item 3 in the list</ListItem>
        </List>
      </div>
    </div>
  ),
};
