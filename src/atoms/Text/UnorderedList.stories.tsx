import { ListItem, Text, UnorderedList } from './Text';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';

const meta: Meta<typeof UnorderedList> = {
  title: 'Components/Text/UnorderedList',
  component: UnorderedList,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Semantic atomic unordered list component (`<ul>`). Displays bulleted collections of features, specifications, or notes.',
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
      description: 'Vertical spacing density between bulleted list items.',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class applied to the `<ul>` element.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof UnorderedList>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story: 'Base interactive demonstration of `UnorderedList` with all controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          UnorderedList — Bulleted list (&lt;ul&gt;)
        </Text>
        <Text variant="caption" tone="secondary">
          Semantic &lt;ul&gt; list supporting default bullets or custom icons inside child
          &lt;ListItem&gt; elements.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <UnorderedList {...args}>
          <ListItem>Design system architecture built on React 19 and TypeScript</ListItem>
          <ListItem>Automated component verification via Storybook and Vitest</ListItem>
          <ListItem>WCAG 2.1 AA accessibility compliance</ListItem>
        </UnorderedList>
      </div>
    </div>
  ),
};

export const PropSpacing: Story = {
  name: 'spacing (Control: spacing)',
  args: {
    spacing: 'compact',
  },
  parameters: {
    controls: {
      include: ['spacing'],
    },
    docs: {
      description: {
        story: 'Demonstrates the `spacing` prop with a single `spacing` control.',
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
          Change spacing (&quot;{args.spacing}&quot;) in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <UnorderedList spacing={args.spacing}>
          <ListItem>First unordered list item (spacing=&quot;{args.spacing}&quot;)</ListItem>
          <ListItem>Second unordered list item</ListItem>
          <ListItem>Third unordered list item</ListItem>
        </UnorderedList>
      </div>
    </div>
  ),
};
