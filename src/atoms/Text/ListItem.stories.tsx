import { AlertTriangle, CheckCircle2, Info, Sparkles } from 'lucide-react';
import { ListItem, Text, UnorderedList } from './Text';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from '../Icon';
import layoutStyles from '../../stories/StoryLayout.module.css';

const ICON_MAP = {
  none: undefined,
  CheckCircle2: <Icon icon={CheckCircle2} size="sm" tone="success" />,
  Sparkles: <Icon icon={Sparkles} size="sm" tone="accent" />,
  AlertTriangle: <Icon icon={AlertTriangle} size="sm" tone="warning" />,
  Info: <Icon icon={Info} size="sm" tone="info" />,
} as const;

const meta: Meta<typeof ListItem> = {
  title: 'Components/Text/ListItem',
  component: ListItem,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Atomic list item component (`<li>`). Supports replacing the default list bullet with a custom leading icon (`icon`) and applying a semantic color tone (`tone`).',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  args: {
    tone: 'primary',
    children: 'List item supporting custom leading icons and semantic color tones',
  },
  argTypes: {
    icon: {
      control: 'select',
      options: Object.keys(ICON_MAP),
      mapping: ICON_MAP,
      description:
        'Optional leading icon (`<Icon />`) that replaces the default list marker.',
    },
    tone: {
      control: 'select',
      options: [
        'neutral',
        'primary',
        'secondary',
        'muted',
        'accent',
        'success',
        'warning',
        'danger',
        'info',
      ],
      description: 'Semantic color tone of the list item text.',
    },
    children: {
      control: 'text',
      description: 'Text content of the list item.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ListItem>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Base interactive demonstration of `ListItem` with all controls (`icon`, `tone`, `children`).',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          ListItem — Individual list item (&lt;li&gt;)
        </Text>
        <Text variant="caption" tone="secondary">
          Rendered inside &lt;List&gt;, &lt;UnorderedList&gt;, or &lt;OrderedList&gt;.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <UnorderedList>
          <ListItem {...args} />
        </UnorderedList>
      </div>
    </div>
  ),
};

export const PropIcon: Story = {
  name: 'icon (Controls: icon, children)',
  args: {
    icon: <Icon icon={CheckCircle2} size="sm" tone="success" />,
    children: 'Verified specification item with a custom icon marker instead of a standard bullet',
  },
  parameters: {
    controls: {
      include: ['icon', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `icon` prop. Only `icon` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          icon (Controls: icon, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Select an icon in the icon control:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <UnorderedList>
          <ListItem icon={args.icon}>{args.children}</ListItem>
        </UnorderedList>
      </div>
    </div>
  ),
};

export const PropTone: Story = {
  name: 'tone (Controls: tone, children)',
  args: {
    tone: 'success',
    children: 'List item rendered with the selected semantic tone',
  },
  parameters: {
    controls: {
      include: ['tone', 'children'],
    },
    docs: {
      description: {
        story:
          'Demonstrates the `tone` prop. Only `tone` and `children` are exposed in Controls.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          tone (Controls: tone, children)
        </Text>
        <Text variant="caption" tone="secondary">
          Select semantic tone (&quot;{args.tone}&quot;) in Controls:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <UnorderedList>
          <ListItem tone={args.tone}>{args.children}</ListItem>
        </UnorderedList>
      </div>
    </div>
  ),
};
