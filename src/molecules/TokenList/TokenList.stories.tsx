import { Badge, Icon, Text } from '../../atoms';
import type { Meta, StoryObj } from '@storybook/react-vite';
import layoutStyles from '../../stories/StoryLayout.module.css';
import { Tag } from 'lucide-react';
import { TokenList } from './TokenList';

const meta: Meta<typeof TokenList> = {
  title: 'Components/TokenList',
  component: TokenList,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A `TokenList` container component for rendering collections of badges, tags, and technology chips with consistent line wrapping (`flex-wrap: wrap`) and tokenized Blueprint spacing.',
      },
      source: {
        type: 'dynamic',
      },
    },
  },
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional CSS class for the token list flex container.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TokenList>;

export const Base: Story = {
  name: 'Base (All Controls)',
  parameters: {
    docs: {
      description: {
        story:
          'Interactive demonstration of `TokenList`. Groups a collection of `<Badge variant="chip">` atoms into a clean wrapped tag layout.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          TokenList — Container for chip and badge collections
        </Text>
        <Text variant="caption" tone="secondary">
          Used inside content cards, FilterBar toolbars, and the TagsList component.
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <TokenList {...args}>
          <Badge variant="chip" size="sm" tone="info">
            TypeScript
          </Badge>
          <Badge variant="chip" size="sm" tone="accent">
            React 19
          </Badge>
          <Badge variant="chip" size="sm" tone="success">
            Node.js
          </Badge>
          <Badge variant="chip" size="sm" tone="neutral">
            Storybook 10
          </Badge>
          <Badge variant="chip" size="sm" tone="warning">
            Docker
          </Badge>
        </TokenList>
      </div>
    </div>
  ),
};

export const ClassNameAndChildren: Story = {
  name: 'className & children (Control: className)',
  args: {
    className: '',
  },
  parameters: {
    controls: { include: ['className'] },
    docs: {
      description: {
        story:
          '`children` accepts any list of `<Badge>` elements (including interactive and removable tags). Only the `className` control is active.',
      },
    },
  },
  render: (args) => (
    <div className={layoutStyles.propDocBox}>
      <div className={layoutStyles.propInfoHeader}>
        <Text variant="mono-label" tone="accent">
          children &amp; className — Controls: [className]
        </Text>
        <Text variant="caption" tone="secondary">
          Example composition of removable tags with lucide-react icons inside TokenList:
        </Text>
      </div>
      <div className={layoutStyles.propPreviewArea}>
        <TokenList className={args.className}>
          <Badge
            variant="outline"
            size="xs"
            tone="neutral"
            icon={<Icon icon={Tag} size="2xs" />}
            onRemove={() => undefined}
          >
            #infrastructure
          </Badge>
          <Badge
            variant="outline"
            size="xs"
            tone="neutral"
            icon={<Icon icon={Tag} size="2xs" />}
            onRemove={() => undefined}
          >
            #multi-region
          </Badge>
          <Badge
            variant="outline"
            size="xs"
            tone="neutral"
            icon={<Icon icon={Tag} size="2xs" />}
            onRemove={() => undefined}
          >
            #high-priority
          </Badge>
        </TokenList>
      </div>
    </div>
  ),
};
