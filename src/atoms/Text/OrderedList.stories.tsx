import { ListItem, OrderedList, Text } from './Text';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof OrderedList> = {
  title: 'Components/Text/OrderedList',
  component: OrderedList,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Semantic atomic ordered list component (`<ol>`). Used for displaying numbered sequences of steps and instructions.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    spacing: 'normal',
  },
  argTypes: {
    spacing: {
      control: 'inline-radio',
      options: ['compact', 'normal', 'relaxed'],
      description: 'Vertical spacing density between ordered list items.',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class applied to the `<ol>` element.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof OrderedList>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story: 'Base interactive demonstration of `OrderedList` with all controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          OrderedList — Numbered list (&lt;ol&gt;)
        </Text>
        <Text variant="caption" tone="secondary">
          Automatically numbers child &lt;ListItem&gt; elements with Blueprint typography.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <OrderedList {...args}>
          <ListItem>Initialize the root OverlayProvider context</ListItem>
          <ListItem>Import canonical tokens.css custom properties</ListItem>
          <ListItem>Compose views from components and layouts</ListItem>
        </OrderedList>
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
          Switch spacing (&quot;{args.spacing}&quot;) in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <OrderedList spacing={args.spacing}>
          <ListItem>Step 1 (spacing=&quot;{args.spacing}&quot;)</ListItem>
          <ListItem>Step 2 — Verify contrast ratios and grid alignment</ListItem>
          <ListItem>Step 3 — Publish static documentation bundle</ListItem>
        </OrderedList>
      </div>
    </div>
  ),
};
